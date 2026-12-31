/**
 * Brain Challenge — NaturalVoiceEngine (Hybrid Neural Edge-TTS + Offline Cache + Smart Phonetic Engine)
 * 1. Optional Render Edge-TTS server synthesis:
 *      bn-IN -> bn-IN-TanishaaNeural
 *      hi-IN -> hi-IN-SwaraNeural
 *      en-IN -> en-IN-NeerjaNeural
 *    Cached inside CacheStorage ('bc-natural-voice-v1') so repeated plays work 100% offline.
 * 2. High-precision built-in fallback using best device Google/Neural voice with
 *    phrase-by-phrase chunking, natural breath pauses at commas (,) and dandas (।),
 *    and reverent pacing (rate 0.86 for anthems/mantras, 0.92 for rhymes/stories, pitch 1.04).
 * 3. Instant audio stop across <audio>, speechSynthesis, fetch AbortController, and Capacitor TTS.
 */
(function (root) {
  'use strict';

  const ENDPOINT_KEY = 'bc_edge_tts_url_v1';
  const CACHE_NAME = 'bc-natural-voice-v1';

  const VOICE_MAP = {
    'bn-IN': 'bn-IN-TanishaaNeural',
    'hi-IN': 'hi-IN-SwaraNeural',
    'en-IN': 'en-IN-NeerjaNeural'
  };

  let _token = 0;
  let _activeAudio = null;
  let _activeAbort = null;
  let _activeObjUrl = null;
  let _cachedVoices = [];

  function refreshVoices() {
    try {
      if ('speechSynthesis' in root && root.speechSynthesis.getVoices) {
        const v = root.speechSynthesis.getVoices();
        if (v && v.length) _cachedVoices = v;
      }
    } catch (e) {}
  }
  if ('speechSynthesis' in root) {
    refreshVoices();
    try { root.speechSynthesis.onvoiceschanged = refreshVoices; } catch (e) {}
  }

  function getEndpoint() {
    try {
      return String(localStorage.getItem(ENDPOINT_KEY) || '').trim().replace(/\/+$/, '');
    } catch (e) {
      return '';
    }
  }

  function setEndpoint(url) {
    try {
      const clean = String(url || '').trim().replace(/\/+$/, '');
      if (clean && /^https?:\/\//i.test(clean)) {
        localStorage.setItem(ENDPOINT_KEY, clean);
        return clean;
      }
      if (!clean) {
        localStorage.removeItem(ENDPOINT_KEY);
        return '';
      }
    } catch (e) {}
    return '';
  }

  function normalizeLangCode(hint) {
    const raw = String(hint || '').toLowerCase();
    if (raw.startsWith('bn') || raw.includes('bengali') || raw.includes('বাংলা')) return 'bn-IN';
    if (raw.startsWith('hi') || raw.includes('hindi') || raw.includes('हिन्दी') || raw.includes('हिंदी')) return 'hi-IN';
    if (raw.startsWith('en') || raw.includes('english')) return 'en-IN';
    if (hint === true) return 'bn-IN';
    if (hint === false) return 'en-IN';
    const g = root.getGlobalLang ? root.getGlobalLang() : 'en';
    return g === 'bn' ? 'bn-IN' : g === 'hi' ? 'hi-IN' : 'en-IN';
  }

  function pickNeuralVoice(langCode) {
    return VOICE_MAP[langCode] || VOICE_MAP['en-IN'];
  }

  // Phonetic Pronunciation Maps so Sanskrit/Bengali hymns, Bornoporichoy & Quiz acronyms sound natural
  const BN_ACRONYMS = [
    [/\bSI\s*একক/g, 'এস-আই একক'],
    [/\bSI\b/g, 'এস-আই'],
    [/\bSpO2\b/gi, 'এস-পি-ও-টু'],
    [/\bpH\b/g, 'পি-এইচ'],
    [/\bBMI\b/g, 'বি-এম-আই'],
    [/\bBP\b/g, 'বি-পি'],
    [/\bUPI\b/gi, 'ইউ-পি-আই'],
    [/\bOTP\b/gi, 'ও-টি-পি'],
    [/\bATM\b/gi, 'এ-টি-এম'],
    [/\bPIN\b/g, 'পিন'],
    [/\bKYC\b/gi, 'কে-ওয়াই-সি'],
    [/\bRBI\b/gi, 'আর-বি-আই'],
    [/\bISRO\b/gi, 'ইসরো'],
    [/\bNASA\b/gi, 'নাসা'],
    [/\bUNESCO\b/gi, 'ইউনেস্কো'],
    [/\bUNICEF\b/gi, 'ইউনিসেফ'],
    [/\bWHO\b/g, 'হু'],
    [/\bGPS\b/gi, 'জি-পি-এস'],
    [/\bCPU\b/gi, 'সি-পি-ইউ'],
    [/\bRAM\b/gi, 'র‍্যাম'],
    [/\bLED\b/gi, 'এল-ই-ডি'],
    [/\bLCD\b/gi, 'এল-সি-ডি'],
    [/\bDNA\b/gi, 'ডি-এন-এ'],
    [/\bRNA\b/gi, 'আর-এন-এ'],
    [/\bMRI\b/gi, 'এম-আর-আই'],
    [/\bPDF\b/gi, 'পি-ডি-এফ'],
    [/\bUSB\b/gi, 'ইউ-এস-বি'],
    [/\bSIM\b/gi, 'সিম'],
    [/\bSMS\b/gi, 'এস-এম-এস'],
    [/\bMRP\b/gi, 'এম-আর-পি'],
    [/\b2FA\b/gi, 'টু-ফ্যাক্টর অথেনটিকেশন'],
    [/\bEV\b/g, 'ই-ভি'],
    [/\bAI\b/g, 'এ-আই'],
    [/\bGDP\b/gi, 'জি-ডি-পি'],
    [/\bCO2\b/gi, 'কার্বন ডাই অক্সাইড'],
    [/\bO2\b/g, 'অক্সিজেন'],
    [/\bH2O\b/gi, 'এইচ-টু-ও'],
    [/\bWBC\b/g, 'ডব্লিউ-বি-সি'],
    [/\bRBC\b/g, 'আর-বি-সি'],
    // Bengali Bornoporichoy & Sanskrit clarity cues
    [/জ্\s*\+\s*ঞ\s*=\s*জ্ঞ/g, 'বর্গীয় জ এবং ইঁয়, যুক্ত হয়ে হয় জ্ঞ।'],
    [/ক্\s*\+\s*ষ\s*=\s*ক্ষ/g, 'ক এবং মূর্ধন্য ষ, যুক্ত হয়ে হয় ক্ষ।'],
    [/মাতরম্/g, 'মাতরম'],
    [/সুজলাং/g, 'সুজলাং'],
    [/সুফলাং/g, 'সুফলাং'],
    [/পুষ্পভরা/g, 'পুষ্প ভরা'],
    [/অধিনায়ক/g, 'অধিনায়ক'],
    [/বিধাতা/g, 'বিধাতা'],
    [/নমস্তে/g, 'নমস্তে'],
    [/বন্দে/g, 'বন্দে']
  ];

  const HI_ACRONYMS = [
    [/\bSI\s*इकाई/g, 'एस-आई इकाई'],
    [/\bSI\b/g, 'एस-आई'],
    [/\bSpO2\b/gi, 'एस-पी-ओ-टू'],
    [/\bpH\b/g, 'पी-एच'],
    [/\bBMI\b/g, 'बी-एम-आई'],
    [/\bBP\b/g, 'बी-पी'],
    [/\bUPI\b/gi, 'यू-पी-आई'],
    [/\bOTP\b/gi, 'ओ-टी-पी'],
    [/\bATM\b/gi, 'ए-टी-एम'],
    [/\bRBI\b/gi, 'आर-बी-आई'],
    [/\bISRO\b/gi, 'इसरो'],
    [/\bNASA\b/gi, 'नासा'],
    [/\bGPS\b/gi, 'जी-पी-एस'],
    [/\bCPU\b/gi, 'सी-पी-यू'],
    [/\bLED\b/gi, 'एल-ई-डी'],
    [/\bDNA\b/gi, 'डी-एन-ए'],
    [/\bPDF\b/gi, 'पी-डी-एफ'],
    [/\bMRP\b/gi, 'एम-आर-पी'],
    [/\bEV\b/g, 'ई-वी'],
    [/\bAI\b/g, 'ए-आई']
  ];

  const EN_ACRONYMS = [
    [/\bSI\b/g, 'S I'],
    [/\bSpO2\b/gi, 'S P O 2'],
    [/\bISRO\b/gi, 'Iss-ro'],
    [/\bNASA\b/gi, 'Naa-sa'],
    [/\bUNESCO\b/gi, 'You-ness-co'],
    [/\bUNICEF\b/gi, 'You-nee-seff'],
    [/\bUPI\b/gi, 'U P I'],
    [/\bOTP\b/gi, 'O T P'],
    [/\bRBI\b/gi, 'R B I'],
    [/\bBMI\b/gi, 'B M I'],
    [/\bDNA\b/gi, 'D N A'],
    [/\bRNA\b/gi, 'R N A'],
    [/\bGPS\b/gi, 'G P S'],
    [/\bLED\b/gi, 'L E D'],
    [/\bPDF\b/gi, 'P D F'],
    [/\bMRP\b/gi, 'M R P'],
    [/\bEV\b/g, 'E V'],
    [/\bAI\b/g, 'A I'],
    [/\bBP\b/g, 'B P']
  ];

  function sanitizePunctuationForTTS(raw, langCode = 'en-IN') {
    let s = String(raw || '')
      .replace(/<[^>]*>/g, ' ')
      .replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/gu, ' ');

    if (/^bn|^hi/i.test(langCode)) {
      // Authentic Sanskrit/Bengali phonetic cues applied ONLY to hidden TTS string (display stays 100% original)
      s = s
        .replace(/(^|\s)ওঁ(?=\s|$|[.,।॥!?])/g, '$1ওম্')
        .replace(/নমঃ(?=\s|$|[.,।॥!?])/g, 'নমহ্')
        .replace(/পুনঃ(?=\s|$|[.,।॥!?])/g, 'পুনহ্')
        .replace(/প্রাতঃ(?=\s|$|[.,।॥!?])/g, 'প্রাতহ্')
        .replace(/অন্তঃকরণ/g, 'অন্তহ্ করণ')
        .replace(/দুঃখ/g, 'দুখ্খো')
        .replace(/নিঃশব্দ/g, 'নিশব্দ')
        .replace(/([\u0980-\u09FF])ঃ(?=\s|$|[.,।॥!?])/g, '$1হ্')
        .replace(/বেদ-বেদান্ত-বেদাঙ্গ/g, 'বেদ বেদান্ত বেদাঙ্গ');
    }

    s = s
      // Replace Bengali danda / double danda with natural pause period so TTS never says "দাঁড়ি"
      .replace(/[।॥]+/g, '. ')
      // Strip all punctuation names TTS might read aloud
      .replace(/[“”‘’"'`]/g, '')
      .replace(/[(){}\[\]]/g, ' ')
      .replace(/[*•#·~_|/\\^]+/g, ' ')
      .replace(/[,;:]+/g, ' ')
      .replace(/\s*[-–—]+\s*/g, ' ')
      .replace(/[?？]+/g, '. ')
      .replace(/!+/g, '. ')
      .replace(/\.{2,}/g, '. ')
      .replace(/\s+\.\s+/g, '. ')
      .replace(/\s+/g, ' ')
      .trim();
    if (s && !/[.]$/.test(s) && /^bn|^hi/i.test(langCode)) {
      s = s.replace(/\s*[.,;:]+$/, '');
    }
    return s;
  }

  function applyPhonetics(raw, langCode = 'en-IN') {
    let s = String(raw || '')
      .replace(/<[^>]*>/g, ' ')
      .replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/gu, ' ')
      .trim();

    const rules = langCode.startsWith('bn') ? BN_ACRONYMS : langCode.startsWith('hi') ? HI_ACRONYMS : EN_ACRONYMS;
    for (const [re, rep] of rules) {
      s = s.replace(re, rep);
    }
    // Strip hyphens inside Bengali acronym replacements too and clean all punctuation
    return sanitizePunctuationForTTS(s, langCode);
  }

  function getPaceConfig(mode, userRate) {
    const m = String(mode || 'normal').toLowerCase();
    if (m === 'anthem' || m === 'mantra' || m === 'prayer') {
      return { rate: 0.90, pitch: 1.02, commaPauseMs: 220, sentencePauseMs: 420 };
    }
    if (m === 'rhyme' || m === 'story' || m === 'poem') {
      return { rate: 0.92, pitch: 1.02, commaPauseMs: 180, sentencePauseMs: 320 };
    }
    const r = typeof userRate === 'number' && userRate >= 0.7 && userRate <= 1.3 ? userRate : 0.92;
    return { rate: r, pitch: 1.01, commaPauseMs: 140, sentencePauseMs: 240 };
  }

  // Split into natural breath phrases respecting commas, semicolons, dandas, and periods
  function chunkIntoPhrases(text, maxLen = 110) {
    const cleaned = String(text || '').replace(/\s+/g, ' ').trim();
    if (!cleaned) return [];
    const tokens = cleaned.split(/(?<=[।.!?,;:—])\s+/);
    const out = [];
    for (const rawPart of tokens) {
      const p = rawPart.trim();
      if (!p) continue;
      if (p.length <= maxLen) {
        const isMajor = /[।.!?]$/.test(p);
        out.push({ text: p, majorPause: isMajor });
      } else {
        let cur = '';
        for (const w of p.split(' ')) {
          if ((cur + ' ' + w).trim().length <= maxLen) {
            cur = (cur + ' ' + w).trim();
          } else {
            if (cur) out.push({ text: cur, majorPause: false });
            cur = w;
          }
        }
        if (cur) out.push({ text: cur, majorPause: /[।.!?]$/.test(cur) });
      }
    }
    return out.length ? out : [{ text: cleaned, majorPause: true }];
  }

  function pickBestNativeVoice(langCode) {
    refreshVoices();
    if (!_cachedVoices.length) return null;
    const target = String(langCode || 'en-IN').toLowerCase();
    const prefix = target.slice(0, 2);
    const matches = _cachedVoices.filter((v) => {
      const vl = (v.lang || '').toLowerCase();
      return vl === target || vl.startsWith(prefix);
    });
    if (!matches.length) return null;
    const rank = (v) => {
      const vl = (v.lang || '').toLowerCase();
      const vn = (v.name || '').toLowerCase();
      let sc = 0;
      if (vl === target) sc += 120;
      else if (prefix === 'bn' && (vl === 'bn-in' || vl === 'bn-bd')) sc += 110;
      else if (vl.startsWith(prefix)) sc += 60;
      if (vn.includes('tanishaa') || vn.includes('swara') || vn.includes('neerja')) sc += 95;
      if (vn.includes('natural') || vn.includes('neural')) sc += 65;
      if (vn.includes('wavenet') || vn.includes('enhanced') || vn.includes('premium')) sc += 45;
      if (vn.includes('google')) sc += 38;
      if (vn.includes('female') || vn.includes('india')) sc += 12;
      if (v.localService === false || vn.includes('online')) sc += 16;
      return sc;
    };
    return matches.slice().sort((a, b) => rank(b) - rank(a))[0];
  }

  async function hashCacheKey(str) {
    try {
      let h = 2166136261;
      for (let i = 0; i < str.length; i++) {
        h ^= str.charCodeAt(i);
        h = Math.imul(h, 16777619);
      }
      return 'https://bc-tts-cache.local/' + (h >>> 0).toString(36) + '-' + str.length;
    } catch (e) {
      return 'https://bc-tts-cache.local/item';
    }
  }

  async function playBlobAudio(blob, volume, myToken) {
    if (myToken !== _token) return false;
    return new Promise((resolve) => {
      try {
        const url = URL.createObjectURL(blob);
        _activeObjUrl = url;
        const audio = new Audio(url);
        audio.volume = Math.max(0, Math.min(1, volume));
        _activeAudio = audio;
        const done = (ok) => {
          try {
            if (_activeAudio === audio) _activeAudio = null;
            if (_activeObjUrl === url) { URL.revokeObjectURL(url); _activeObjUrl = null; }
          } catch (e) {}
          resolve(ok);
        };
        audio.onended = () => done(true);
        audio.onerror = () => done(false);
        const p = audio.play();
        if (p && p.catch) p.catch(() => done(false));
      } catch (e) {
        resolve(false);
      }
    });
  }

  async function tryNeuralEndpoint(text, langCode, pace, volume, myToken) {
    const endpoint = getEndpoint();
    if (!endpoint) return false;
    const voice = pickNeuralVoice(langCode);
    const ratePct = `${pace.rate >= 1 ? '+' : ''}${Math.round((pace.rate - 1) * 100)}%`;
    const pitchHz = `${pace.pitch >= 1 ? '+' : ''}${Math.round((pace.pitch - 1) * 50)}Hz`;
    const cacheKeyUrl = await hashCacheKey(`${endpoint}|${voice}|${ratePct}|${pitchHz}|${text}`);

    // 1. Offline-first CacheStorage hit
    if ('caches' in root) {
      try {
        const cache = await caches.open(CACHE_NAME);
        const cached = await cache.match(cacheKeyUrl);
        if (cached) {
          const blob = await cached.blob();
          if (blob && blob.size > 200) {
            return await playBlobAudio(blob, volume, myToken);
          }
        }
      } catch (e) {}
    }

    if (typeof navigator !== 'undefined' && navigator.onLine === false) return false;

    // 2. Fetch from user-configured Render Edge-TTS server (POST JSON, then GET fallback)
    const ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
    _activeAbort = ctrl;
    const timeoutId = setTimeout(() => { if (ctrl) try { ctrl.abort(); } catch (e) {} }, 6500);
    try {
      let res = await fetch(`${endpoint}/tts`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text, voice, rate: ratePct, pitch: pitchHz }),
        signal: ctrl ? ctrl.signal : undefined
      });
      if (!res.ok) {
        const qs = new URLSearchParams({ text, voice, rate: ratePct, pitch: pitchHz }).toString();
        res = await fetch(`${endpoint}?${qs}`, { signal: ctrl ? ctrl.signal : undefined });
      }
      if (!res.ok) return false;
      const blob = await res.blob();
      if (!blob || blob.size < 200 || myToken !== _token) return false;
      if ('caches' in root) {
        try {
          const cache = await caches.open(CACHE_NAME);
          await cache.put(cacheKeyUrl, new Response(blob.slice(0), { headers: { 'Content-Type': blob.type || 'audio/mpeg' } }));
        } catch (e) {}
      }
      return await playBlobAudio(blob, volume, myToken);
    } catch (e) {
      return false;
    } finally {
      clearTimeout(timeoutId);
      if (_activeAbort === ctrl) _activeAbort = null;
    }
  }

  function pauseMs(ms, myToken) {
    return new Promise((resolve) => {
      if (myToken !== _token || ms <= 0) return resolve();
      setTimeout(resolve, ms);
    });
  }

  async function speakNativeFallback(text, langCode, pace, volume, myToken) {
    const phrases = chunkIntoPhrases(text, 110);

    // A. Capacitor Native Android TTS (phrase-by-phrase with natural breath pauses)
    try {
      if (root.Capacitor && root.Capacitor.Plugins && root.Capacitor.Plugins.TextToSpeech) {
        const TTS = root.Capacitor.Plugins.TextToSpeech;
        await TTS.stop().catch(() => {});
        for (const ph of phrases) {
          if (myToken !== _token) break;
          await TTS.speak({
            text: ph.text,
            lang: langCode,
            rate: pace.rate,
            pitch: pace.pitch,
            volume: Math.max(0, Math.min(1, volume)),
            category: 'ambient'
          });
          if (myToken !== _token) break;
          await pauseMs(ph.majorPause ? pace.sentencePauseMs : pace.commaPauseMs, myToken);
        }
        return true;
      }
    } catch (e) {}

    // B. Web SpeechSynthesis with best Neural/Google bn-IN / hi-IN / en-IN voice
    if (!('speechSynthesis' in root) || typeof SpeechSynthesisUtterance === 'undefined') return false;
    try { root.speechSynthesis.cancel(); } catch (e) {}
    const bestVoice = pickBestNativeVoice(langCode);

    for (const ph of phrases) {
      if (myToken !== _token) break;
      await new Promise((resolve) => {
        let done = false;
        const finish = () => {
          if (done) return;
          done = true;
          clearTimeout(timer);
          resolve(true);
        };
        const timer = setTimeout(finish, Math.min(28000, Math.max(3500, ph.text.length * 190)));
        try {
          const u = new SpeechSynthesisUtterance(ph.text);
          u.lang = langCode;
          if (bestVoice) u.voice = bestVoice;
          u.rate = pace.rate;
          u.pitch = pace.pitch;
          u.volume = Math.max(0, Math.min(1, volume));
          u.onend = finish;
          u.onerror = finish;
          root.speechSynthesis.speak(u);
        } catch (e) {
          finish();
        }
      });
      if (myToken !== _token) break;
      await pauseMs(ph.majorPause ? pace.sentencePauseMs : pace.commaPauseMs, myToken);
    }
    return true;
  }

  function stop() {
    _token += 1;
    if (_activeAbort) {
      try { _activeAbort.abort(); } catch (e) {}
      _activeAbort = null;
    }
    if (_activeAudio) {
      try {
        _activeAudio.pause();
        _activeAudio.currentTime = 0;
        _activeAudio.src = '';
      } catch (e) {}
      _activeAudio = null;
    }
    if (_activeObjUrl) {
      try { URL.revokeObjectURL(_activeObjUrl); } catch (e) {}
      _activeObjUrl = null;
    }
    try {
      if (root.Capacitor && root.Capacitor.Plugins && root.Capacitor.Plugins.TextToSpeech) {
        root.Capacitor.Plugins.TextToSpeech.stop().catch(() => {});
      }
    } catch (e) {}
    try {
      if ('speechSynthesis' in root) root.speechSynthesis.cancel();
    } catch (e) {}
  }

  async function speak(rawText, langHint, opts = {}) {
    const sourceText = opts.ttsText || rawText;
    if (!sourceText) return false;
    const settings = (root.StateStore && root.StateStore.state && root.StateStore.state.settings) || {};
    if (!opts.force && settings.voiceEnabled === false) return false;

    if (!opts.keepQueue) stop();
    const myToken = _token;
    const langCode = normalizeLangCode(langHint);
    const cleaned = applyPhonetics(sourceText, langCode);
    if (!cleaned) return false;

    const pace = getPaceConfig(opts.mode || 'normal', opts.rate != null ? opts.rate : settings.ttsRate);
    if (opts.rate != null) pace.rate = opts.rate;
    if (opts.pitch != null) pace.pitch = opts.pitch;
    const vol = typeof settings.ttsVolume === 'number' ? settings.ttsVolume : 1.0;

    // 1. Try Edge-TTS neural endpoint (with offline CacheStorage)
    const okNeural = await tryNeuralEndpoint(cleaned, langCode, pace, vol, myToken);
    if (okNeural || myToken !== _token) return okNeural;

    // 2. High-precision built-in device fallback with breath pauses
    return await speakNativeFallback(cleaned, langCode, pace, vol, myToken);
  }

  async function clearCache() {
    try {
      if ('caches' in root) {
        await caches.delete(CACHE_NAME);
      }
      return true;
    } catch (e) {
      return false;
    }
  }

  async function getCacheCount() {
    try {
      if (!('caches' in root)) return 0;
      const cache = await caches.open(CACHE_NAME);
      const keys = await cache.keys();
      return keys.length;
    } catch (e) {
      return 0;
    }
  }

  function renderSettingsPanel() {
    const cur = getEndpoint();
    const g = root.getGlobalLang ? root.getGlobalLang() : 'en';
    const title = g === 'bn' ? '🎙️ ন্যাচারাল নিউরাল ভয়েস (ঐচ্ছিক Render Edge-TTS)' : g === 'hi' ? '🎙️ नेचुरल न्यूरल वॉइस (वैकल्पिक Render Edge-TTS)' : '🎙️ Natural Neural Voice (Optional Edge-TTS)';
    const hint = g === 'bn'
      ? 'সার্ভার URL দিলে তানিশা (বাংলা), স্বরা (হিন্দি) ও নীরজা (ইংরেজি) কণ্ঠে অফলাইন ক্যাশসহ শোনা যাবে। খালি রাখলে ডিভাইসের সেরা ভয়েস ব্যবহার হবে।'
      : g === 'hi'
        ? 'URL जोड़ने पर स्वरा (हिन्दी), तनिषा (बांग्ला) व नीरजा (इंग्लिश) आवाज़ ऑफ़लाइन कैश के साथ चलेंगी।'
        : 'Optional Edge-TTS server URL enables Tanishaa (bn-IN), Swara (hi-IN), and Neerja (en-IN) with offline caching. Leave empty to use your best device voice.';
    return `
      <div class="glass-card rounded-2xl p-3.5 space-y-2 border border-cyan-400/35">
        <div class="text-xs font-display font-black text-cyan-200">${title}</div>
        <div class="text-[10.5px] text-indigo-100/80 leading-relaxed">${hint}</div>
        <div class="flex gap-2">
          <input id="edge-tts-url-inp" type="url" value="${cur.replace(/"/g, '&quot;')}" placeholder="https://your-edge-tts.onrender.com" class="flex-1 min-w-0 bg-void/80 border border-white/25 rounded-xl px-2.5 py-2 text-[11px] text-white focus:outline-none focus:border-cyan-300" />
          <button type="button" onclick="NaturalVoiceEngine.saveFromUI()" class="btn-3d px-3 py-2 rounded-xl bg-cyan-400 text-void text-[10px] font-black shrink-0">${g === 'bn' ? 'সেভ' : g === 'hi' ? 'सेव' : 'Save'}</button>
        </div>
        <div class="flex items-center justify-between gap-2 pt-0.5">
          <button type="button" onclick="NaturalVoiceEngine.testVoice()" class="btn-3d px-3 py-1.5 rounded-xl bg-amber-400/20 border border-amber-300/50 text-amber-200 text-[10px] font-bold">▶ ${g === 'bn' ? 'ভয়েস পরীক্ষা' : g === 'hi' ? 'आवाज़ टेस्ट' : 'Test Voice'}</button>
          <button type="button" onclick="NaturalVoiceEngine.clearCacheFromUI()" class="btn-3d px-3 py-1.5 rounded-xl bg-white/10 border border-white/20 text-slate-200 text-[10px] font-bold">🧹 ${g === 'bn' ? 'অডিও ক্যাশ মুছুন' : g === 'hi' ? 'ऑडियो कैश साफ करें' : 'Clear Cache'}</button>
        </div>
      </div>
    `;
  }

  function saveFromUI() {
    const inp = document.getElementById('edge-tts-url-inp');
    const saved = setEndpoint(inp ? inp.value : '');
    if (root.UIRenderer && root.UIRenderer.showToast) {
      root.UIRenderer.showToast(
        saved ? 'Neural Edge-TTS endpoint saved!' : 'Using built-in device natural voice.',
        '🎙️',
        'border-cyan-400'
      );
    }
  }

  function testVoice() {
    const g = root.getGlobalLang ? root.getGlobalLang() : 'en';
    const sample = g === 'bn'
      ? 'নমস্কার। আমি আপনার মধুর ও স্পষ্ট বাংলা শিক্ষিকা।'
      : g === 'hi'
        ? 'नमस्कार। मैं आपकी स्पष्ट और मधुर हिन्दी शिक्षिका हूँ।'
        : 'Welcome! Your clear and natural voice engine is ready.';
    speak(sample, g === 'bn' ? 'bn-IN' : g === 'hi' ? 'hi-IN' : 'en-IN', { mode: 'rhyme', force: true });
  }

  async function clearCacheFromUI() {
    if (root.HumanVoiceEngine && root.HumanVoiceEngine.clearCache) {
      await root.HumanVoiceEngine.clearCache();
    } else {
      await clearCache();
    }
    if (root.UIRenderer && root.UIRenderer.showToast) {
      root.UIRenderer.showToast('Offline voice cache cleared.', '🧹', 'border-amber-400');
    }
  }

  root.NaturalVoiceEngine = {
    VOICE_MAP,
    CACHE_NAME,
    getEndpoint,
    setEndpoint,
    pickNeuralVoice,
    applyPhonetics,
    chunkIntoPhrases,
    speak,
    stop,
    clearCache,
    getCacheCount,
    renderSettingsPanel,
    saveFromUI,
    testVoice,
    clearCacheFromUI
  };
})(window);
