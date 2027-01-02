/**
 * Brain Challenge — HumanVoiceEngine
 * Authoritative Human-Like Neural Voice + Local MP3 Priority + IndexedDB Audio Cache
 *
 * Playback Priority:
 *  1. Local original MP3 in www/audio/{audioFile} (e.g., jana-gana-mana.mp3, vande-mataram.mp3,
 *     dhanadhanya.mp3, adarsha-chhele.mp3, aam-pata.mp3, chhoto-nadi.mp3, saraswati-mantra.mp3)
 *  2. IndexedDB ('VoiceAudioCache') offline cached MP3 blob (replays 100% offline!)
 *  3. Edge-TTS Neural Voice synthesis (bn-IN-TanishaaNeural / hi-IN-SwaraNeural / en-IN-NeerjaNeural)
 *     via optional Settings Server URL (bc_edge_tts_url_v1)
 *  4. Reverent device voice fallback with phrase-by-phrase pauses at commas (,) & dandas (।),
 *     rate 0.85 for anthems/mantras, 0.90 for rhymes, pitch 1.04, and exact Bengali pronunciation protection.
 */
(function (root) {
  'use strict';

  const DB_NAME = 'VoiceAudioCache';
  const DB_STORE = 'clips';
  const ENDPOINT_KEY = 'bc_edge_tts_url_v1';
  const VOICE_MAP = {
    'bn-IN': 'bn-IN-TanishaaNeural',
    'hi-IN': 'hi-IN-SwaraNeural',
    'en-IN': 'en-IN-NeerjaNeural'
  };

  let _token = 0;
  let _activeAudio = null;
  let _activeObjUrl = null;
  let _activeAbort = null;
  let _dbPromise = null;
  let _missingLocalCache = {};
  let _readingMode = 'self'; // 'auto' | 'self'
  let _onDuckChange = null;

  function setDuckListener(fn) { _onDuckChange = typeof fn === 'function' ? fn : null; }
  function emitDuck(active) {
    try { if (_onDuckChange) _onDuckChange(Boolean(active)); } catch (e) {}
    try { if (root.EpicMusicEngine && root.EpicMusicEngine.setDuck) root.EpicMusicEngine.setDuck(Boolean(active)); } catch (e) {}
    try { if (root.NaturalAmbientAudio && root.NaturalAmbientAudio.setDuck) root.NaturalAmbientAudio.setDuck(Boolean(active)); } catch (e) {}
  }

  // ---- IndexedDB Offline MP3 Blob Cache ----
  function openDb() {
    if (_dbPromise) return _dbPromise;
    _dbPromise = new Promise((resolve) => {
      try {
        if (!('indexedDB' in root)) return resolve(null);
        const req = root.indexedDB.open(DB_NAME, 1);
        req.onupgradeneeded = () => {
          const db = req.result;
          if (!db.objectStoreNames.contains(DB_STORE)) db.createObjectStore(DB_STORE);
        };
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => resolve(null);
      } catch (e) { resolve(null); }
    });
    return _dbPromise;
  }

  async function idbGet(key) {
    const db = await openDb();
    if (!db) return null;
    return new Promise((resolve) => {
      try {
        const tx = db.transaction(DB_STORE, 'readonly');
        const req = tx.objectStore(DB_STORE).get(key);
        req.onsuccess = () => resolve(req.result || null);
        req.onerror = () => resolve(null);
      } catch (e) { resolve(null); }
    });
  }

  async function idbPut(key, blob) {
    const db = await openDb();
    if (!db || !blob) return false;
    return new Promise((resolve) => {
      try {
        const tx = db.transaction(DB_STORE, 'readwrite');
        tx.objectStore(DB_STORE).put(blob, key);
        tx.oncomplete = () => resolve(true);
        tx.onerror = () => resolve(false);
      } catch (e) { resolve(false); }
    });
  }

  async function idbClear() {
    const db = await openDb();
    if (!db) return false;
    return new Promise((resolve) => {
      try {
        const tx = db.transaction(DB_STORE, 'readwrite');
        tx.objectStore(DB_STORE).clear();
        tx.oncomplete = () => resolve(true);
        tx.onerror = () => resolve(false);
      } catch (e) { resolve(false); }
    });
  }

  function getEndpoint() {
    try { return String(localStorage.getItem(ENDPOINT_KEY) || '').trim().replace(/\/+$/, ''); } catch (e) { return ''; }
  }

  function setEndpoint(url) {
    try {
      const clean = String(url || '').trim().replace(/\/+$/, '');
      if (clean && /^https?:\/\//i.test(clean)) { localStorage.setItem(ENDPOINT_KEY, clean); return clean; }
      if (!clean) { localStorage.removeItem(ENDPOINT_KEY); return ''; }
    } catch (e) {}
    return '';
  }

  function normalizeLangCode(hint) {
    const raw = String(hint || '').toLowerCase();
    if (raw.startsWith('bn') || raw.includes('bengali') || raw.includes('বাংলা')) return 'bn-IN';
    if (raw.startsWith('hi') || raw.includes('hindi') || raw.includes('हिन्दी') || raw.includes('हिंदी')) return 'hi-IN';
    if (raw.startsWith('en') || raw.includes('english')) return 'en-IN';
    const g = root.getGlobalLang ? root.getGlobalLang() : 'en';
    return g === 'bn' ? 'bn-IN' : g === 'hi' ? 'hi-IN' : 'en-IN';
  }

  // Exact Bengali / Hindi / English pronunciation protection
  function applyExactPhonetics(raw, langCode = 'bn-IN') {
    let s = String(raw || '')
      .replace(/<[^>]*>/g, ' ')
      .replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/gu, ' ')
      .trim();

    if (langCode.startsWith('bn')) {
      s = s
        .replace(/SI\s*একক/g, 'এস আই একক')
        .replace(/\bSI\b/g, 'এস আই')
        .replace(/SpO2/gi, 'এস পি ও টু')
        .replace(/\bpH\b/g, 'পি এইচ')
        .replace(/\bBMI\b/g, 'বি এম আই')
        .replace(/\bBP\b/g, 'বি পি')
        .replace(/\bUPI\b/gi, 'ইউ পি আই')
        .replace(/\bOTP\b/gi, 'ও টি পি')
        .replace(/\bRBI\b/gi, 'আর বি আই')
        .replace(/\bISRO\b/gi, 'ইসরো')
        .replace(/\bNASA\b/gi, 'নাসা')
        .replace(/\bGPS\b/gi, 'জি পি এস')
        .replace(/\bPDF\b/gi, 'পি ডি এফ')
        .replace(/\bMRP\b/gi, 'এম আর পি')
        .replace(/\bAI\b/g, 'এ আই')
        .replace(/\bEV\b/g, 'ই ভি')
        .replace(/ভেজে\s*ভরা\s*মন/g, 'তেজে ভরা মন')
        .replace(/তেজে\s*ভরা\s*মন/g, 'তেজে ভরা মন')
        .replace(/চড়ক\s*ঘোড়া/g, 'চড়বো ঘোড়া')
        .replace(/চড়ব\s*ঘোড়া/g, 'চড়বো ঘোড়া')
        .replace(/মারব\s*চাবুক/g, 'মারবো চাবুক')
        .replace(/জ্\s*\+\s*ঞ\s*=\s*জ্ঞ/g, 'বর্গীয় জ এবং ইঁয় যুক্ত হয়ে হয় জ্ঞ. ')
        .replace(/ক্\s*\+\s*ষ\s*=\s*ক্ষ/g, 'ক এবং মূর্ধন্য ষ যুক্ত হয়ে হয় ক্ষ. ')
        .replace(/(^|\s)ওঁ(?=\s|$|[.,।॥!?])/g, '$1ওম্')
        .replace(/নমঃ(?=\s|$|[.,।॥!?])/g, 'নমহ্')
        .replace(/পুনঃ(?=\s|$|[.,।॥!?])/g, 'পুনহ্')
        .replace(/প্রাতঃ(?=\s|$|[.,।॥!?])/g, 'প্রাতহ্')
        .replace(/অন্তঃকরণ/g, 'অন্তহ্ করণ')
        .replace(/দুঃখ/g, 'দুখ্খো')
        .replace(/নিঃশব্দ/g, 'নিশব্দ')
        .replace(/([\u0980-\u09FF])ঃ(?=\s|$|[.,।॥!?])/g, '$1হ্')
        .replace(/বেদ-বেদান্ত-বেদাঙ্গ/g, 'বেদ বেদান্ত বেদাঙ্গ')
        .replace(/মাতরম্/g, 'মাতরম')
        .replace(/পুষ্পভরা/g, 'পুষ্প ভরা');
      if (root.NaturalVoiceEngine && root.NaturalVoiceEngine.applyPhonetics) {
        return root.NaturalVoiceEngine.applyPhonetics(s, langCode);
      }
    } else if (root.NaturalVoiceEngine && root.NaturalVoiceEngine.applyPhonetics) {
      return root.NaturalVoiceEngine.applyPhonetics(s, langCode);
    }

    // Replace danda/double-danda with natural pause ". " and strip all punctuation names
    s = s
      .replace(/[।॥]+/g, '. ')
      .replace(/[“”‘’"'`]/g, '')
      .replace(/[(){}\[\]]/g, ' ')
      .replace(/[*•#·~_|/\\^]+/g, ' ')
      .replace(/[,;:]+/g, ' ')
      .replace(/\s*[-–—]+\s*/g, ' ')
      .replace(/[?？!]+/g, '. ')
      .replace(/\.{2,}/g, '. ')
      .replace(/\s+\.\s+/g, '. ')
      .replace(/\s+/g, ' ')
      .trim();
    return s;
  }

  function hashKey(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return 'v_' + (h >>> 0).toString(36) + '_' + str.length;
  }

  function getPace(mode, userRate) {
    const m = String(mode || 'normal').toLowerCase();
    const rawUser = (typeof userRate === 'number' && isFinite(userRate)) ? Math.max(0.7, Math.min(1.4, userRate)) : 0.92;
    const scale = rawUser / 0.92;
    if (m === 'mantra' || m === 'prayer') return { rate: Math.max(0.72, Math.min(1.28, 0.88 * scale)), pitch: 1.01, pauseComma: 260, pauseMajor: 520 };
    if (m === 'anthem') return { rate: Math.max(0.72, Math.min(1.30, 0.90 * scale)), pitch: 1.02, pauseComma: 240, pauseMajor: 460 };
    if (m === 'rhyme' || m === 'poem' || m === 'story') return { rate: Math.max(0.72, Math.min(1.32, 0.92 * scale)), pitch: 1.02, pauseComma: 190, pauseMajor: 340 };
    return { rate: rawUser, pitch: 1.01, pauseComma: 140, pauseMajor: 240 };
  }

  function playHtmlAudioSrc(src, vol, myToken, onTime) {
    if (myToken !== _token) return Promise.resolve(false);
    return new Promise((resolve) => {
      try {
        const audio = new Audio(src);
        audio.volume = Math.max(0, Math.min(1, vol));
        _activeAudio = audio;
        emitDuck(true);
        const done = (ok) => {
          if (_activeAudio === audio) _activeAudio = null;
          emitDuck(false);
          resolve(ok);
        };
        if (onTime) audio.ontimeupdate = () => onTime(audio.currentTime, audio.duration || 0);
        audio.onended = () => done(true);
        audio.onerror = () => done(false);
        const p = audio.play();
        if (p && p.catch) p.catch(() => done(false));
      } catch (e) { emitDuck(false); resolve(false); }
    });
  }

  async function tryLocalAudio(audioFile, vol, myToken, onTime) {
    if (!audioFile) return false;
    const cleanPath = audioFile.startsWith('audio/') ? audioFile : `audio/${audioFile}`;
    if (_missingLocalCache[cleanPath]) return false;
    try {
      const check = await fetch(cleanPath, { method: 'HEAD' });
      if (!check.ok || myToken !== _token) {
        _missingLocalCache[cleanPath] = true;
        return false;
      }
      return await playHtmlAudioSrc(cleanPath, vol, myToken, onTime);
    } catch (e) {
      _missingLocalCache[cleanPath] = true;
      return false;
    }
  }

  async function tryNeuralWithIdb(text, langCode, pace, vol, myToken) {
    const voice = VOICE_MAP[langCode] || VOICE_MAP['en-IN'];
    const ratePct = `${pace.rate >= 1 ? '+' : ''}${Math.round((pace.rate - 1) * 100)}%`;
    const pitchHz = `${pace.pitch >= 1 ? '+' : ''}${Math.round((pace.pitch - 1) * 50)}Hz`;
    const cacheKey = hashKey(`${voice}|${ratePct}|${pitchHz}|${text}`);

    // 1. Check IndexedDB offline MP3 cache first
    const cachedBlob = await idbGet(cacheKey);
    if (cachedBlob && cachedBlob.size > 200 && myToken === _token) {
      const url = URL.createObjectURL(cachedBlob);
      _activeObjUrl = url;
      const ok = await playHtmlAudioSrc(url, vol, myToken);
      if (_activeObjUrl === url) { try { URL.revokeObjectURL(url); } catch (e) {} _activeObjUrl = null; }
      if (ok) return true;
    }

    // 2. Try Edge-TTS server endpoint if configured
    const endpoint = getEndpoint();
    if (!endpoint || (typeof navigator !== 'undefined' && navigator.onLine === false)) return false;

    const ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
    _activeAbort = ctrl;
    const tid = setTimeout(() => { if (ctrl) try { ctrl.abort(); } catch (e) {} }, 6000);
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
      await idbPut(cacheKey, blob);
      const url = URL.createObjectURL(blob);
      _activeObjUrl = url;
      const ok = await playHtmlAudioSrc(url, vol, myToken);
      if (_activeObjUrl === url) { try { URL.revokeObjectURL(url); } catch (e) {} _activeObjUrl = null; }
      return ok;
    } catch (e) {
      return false;
    } finally {
      clearTimeout(tid);
      if (_activeAbort === ctrl) _activeAbort = null;
    }
  }

  function stop() {
    _token += 1;
    if (_activeAbort) { try { _activeAbort.abort(); } catch (e) {} _activeAbort = null; }
    if (_activeAudio) {
      try { _activeAudio.pause(); _activeAudio.currentTime = 0; _activeAudio.src = ''; } catch (e) {}
      _activeAudio = null;
    }
    if (_activeObjUrl) { try { URL.revokeObjectURL(_activeObjUrl); } catch (e) {} _activeObjUrl = null; }
    emitDuck(false);
    try {
      if (root.NaturalVoiceEngine && root.NaturalVoiceEngine.stop) root.NaturalVoiceEngine.stop();
    } catch (e) {}
    try {
      if (root.Capacitor && root.Capacitor.Plugins && root.Capacitor.Plugins.TextToSpeech) {
        root.Capacitor.Plugins.TextToSpeech.stop().catch(() => {});
      }
    } catch (e) {}
    try { if ('speechSynthesis' in root) root.speechSynthesis.cancel(); } catch (e) {}
  }

  async function speak(rawText, langHint, opts = {}) {
    const settings = (root.StateStore && root.StateStore.state && root.StateStore.state.settings) || {};
    if (!opts.force && settings.voiceEnabled === false) return false;
    if (!opts.keepQueue) stop();
    const myToken = _token;
    const langCode = normalizeLangCode(langHint);
    const vol = typeof settings.ttsVolume === 'number' ? settings.ttsVolume : 1.0;
    const pace = getPace(opts.mode || 'normal', opts.rate != null ? opts.rate : settings.ttsRate);
    if (opts.rate != null) pace.rate = opts.rate;
    if (opts.pitch != null) pace.pitch = opts.pitch;

    // 1. Original local MP3 in www/audio/
    if (opts.audioFile) {
      const okLocal = await tryLocalAudio(opts.audioFile, vol, myToken, opts.onTime);
      if (okLocal || myToken !== _token) return okLocal;
    }

    const text = applyExactPhonetics(opts.ttsText || rawText, langCode);
    if (!text) return false;

    // 2. IndexedDB VoiceAudioCache + Edge-TTS Neural Voice
    const okNeural = await tryNeuralWithIdb(text, langCode, pace, vol, myToken);
    if (okNeural || myToken !== _token) return okNeural;

    // 3. Reverent device voice fallback with phrase pauses
    emitDuck(true);
    try {
      if (root.NaturalVoiceEngine && root.NaturalVoiceEngine.speak) {
        const res = await root.NaturalVoiceEngine.speak(text, langCode, {
          force: true,
          mode: opts.mode || 'normal',
          rate: pace.rate,
          pitch: pace.pitch,
          keepQueue: true
        });
        emitDuck(false);
        return res;
      }
    } catch (e) {}
    emitDuck(false);
    return false;
  }

  function getReadingMode() { return _readingMode; }
  function setReadingMode(m) {
    _readingMode = m === 'auto' ? 'auto' : 'self';
    if (_readingMode === 'self') stop();
    return _readingMode;
  }

  // Dual Reading Mode Toggle Bar ("ছন্দে অটো-পড়া" + "নিজে পড়া")
  function renderModeBar({ mode, autoJs, selfJs, isPlaying = false }) {
    const g = root.getGlobalLang ? root.getGlobalLang() : 'en';
    const cur = mode || _readingMode;
    const autoLbl = g === 'bn'
      ? (isPlaying ? '⏹ থামান' : '▶️ ছন্দে অটো-পড়া')
      : g === 'hi'
        ? (isPlaying ? '⏹ रोकें' : '▶️ लय में ऑटो-पठन')
        : (isPlaying ? '⏹ Stop' : '▶️ Auto-Read');
    const selfLbl = g === 'bn' ? '👆 নিজে পড়া' : g === 'hi' ? '👆 स्वयं पढ़ें' : '👆 Self-Read';
    return `
      <div class="grid grid-cols-2 gap-2 shrink-0">
        <button type="button" onclick="${autoJs}" class="btn-3d py-2 px-2.5 rounded-2xl text-[11px] font-black border flex items-center justify-center gap-1 ${cur === 'auto' || isPlaying ? 'bg-gradient-to-r from-amber-400 to-orange-500 text-slate-950 border-amber-200' : 'glass-card text-amber-100 border-amber-300/35'}">${autoLbl}</button>
        <button type="button" onclick="${selfJs}" class="btn-3d py-2 px-2.5 rounded-2xl text-[11px] font-black border flex items-center justify-center gap-1 ${cur === 'self' && !isPlaying ? 'bg-cyan-400 text-slate-950 border-cyan-200' : 'glass-card text-cyan-100 border-cyan-300/35'}">${selfLbl}</button>
      </div>
    `;
  }

  async function clearCache() {
    _missingLocalCache = {};
    await idbClear();
    if (root.NaturalVoiceEngine && root.NaturalVoiceEngine.clearCache) {
      await root.NaturalVoiceEngine.clearCache();
    }
    return true;
  }

  // Known local MP3 mapping for anthems, poems & Saraswati Mantra
  const AUDIO_FILES = {
    'bn-jana-gana-mana': 'jana-gana-mana.mp3',
    'bn-vande-mataram': 'vande-mataram.mp3',
    'bn-dhonodhanyo': 'dhanadhanya.mp3',
    'bn-adarsho-chele': 'adarsha-chhele.mp3',
    'bn-aam-pata': 'aam-pata.mp3',
    'bn-amader-choto-nodi': 'chhoto-nadi.mp3',
    'saraswati-mantra': 'saraswati-mantra.mp3'
  };

  function getVoiceRate() {
    const s = (root.StateStore && root.StateStore.state && root.StateStore.state.settings) || {};
    return typeof s.ttsRate === 'number' && isFinite(s.ttsRate) ? Math.max(0.7, Math.min(1.4, s.ttsRate)) : 1.05;
  }

  function setVoiceRate(r) {
    const clamped = Math.max(0.7, Math.min(1.4, Number(r) || 1.05));
    try {
      if (root.StateStore && root.StateStore.state && root.StateStore.state.settings) {
        root.StateStore.state.settings.ttsRate = clamped;
        if (root.StateStore.save) root.StateStore.save();
      }
    } catch (e) {}
    return clamped;
  }

  function getBgVolume() {
    try {
      const raw = localStorage.getItem('bc_epic_music_vol_v1');
      if (raw !== null) {
        const v = Number(raw);
        if (isFinite(v)) return Math.max(0, Math.min(1, v));
      }
    } catch (e) {}
    return 0.45;
  }

  function setBgVolume(v) {
    const clamped = Math.max(0, Math.min(1, Number(v)));
    try { localStorage.setItem('bc_epic_music_vol_v1', String(clamped)); } catch (e) {}
    try { if (root.EpicMusicEngine && root.EpicMusicEngine.setVolume) root.EpicMusicEngine.setVolume(clamped); } catch (e) {}
    try { if (root.NaturalAmbientAudio && root.NaturalAmbientAudio.setVolume) root.NaturalAmbientAudio.setVolume(clamped, 'general'); } catch (e) {}
    return clamped;
  }

  function renderSpeedVolumeBar(idPrefix = 'hve') {
    const g = root.getGlobalLang ? root.getGlobalLang() : 'en';
    const rate = getVoiceRate();
    const bgPct = Math.round(getBgVolume() * 100);
    const spdLbl = g === 'bn' ? 'কণ্ঠ গতি' : g === 'hi' ? 'आवाज़ गति' : 'Voice Speed';
    const bgLbl = g === 'bn' ? 'ব্যাকগ্রাউন্ড' : g === 'hi' ? 'संगीत वॉल्यूम' : 'BG Music';
    return `
      <div class="rounded-2xl bg-slate-950/55 border border-white/15 px-3 py-2 grid grid-cols-2 gap-3 shrink-0">
        <label class="space-y-1 block">
          <div class="flex justify-between text-[10px] font-bold text-emerald-200"><span>${spdLbl}</span><span id="${idPrefix}-spd-lbl" class="tabular-nums">${rate.toFixed(2)}×</span></div>
          <input type="range" min="70" max="140" step="5" value="${Math.round(rate * 100)}" oninput="const v=(this.value/100); HumanVoiceEngine.setVoiceRate(v); const el=document.getElementById('${idPrefix}-spd-lbl'); if(el) el.textContent=v.toFixed(2)+'×';" class="w-full accent-emerald-400 h-1.5" />
        </label>
        <label class="space-y-1 block">
          <div class="flex justify-between text-[10px] font-bold text-amber-200"><span>${bgLbl}</span><span id="${idPrefix}-bg-lbl" class="tabular-nums">${bgPct}%</span></div>
          <input type="range" min="0" max="100" step="5" value="${bgPct}" oninput="const v=(this.value/100); HumanVoiceEngine.setBgVolume(v); const el=document.getElementById('${idPrefix}-bg-lbl'); if(el) el.textContent=this.value+'%';" class="w-full accent-amber-400 h-1.5" />
        </label>
      </div>
    `;
  }

  root.HumanVoiceEngine = {
    DB_NAME,
    VOICE_MAP,
    AUDIO_FILES,
    getEndpoint,
    setEndpoint,
    applyExactPhonetics,
    speak,
    stop,
    clearCache,
    getReadingMode,
    setReadingMode,
    getVoiceRate,
    setVoiceRate,
    getBgVolume,
    setBgVolume,
    renderModeBar,
    renderSpeedVolumeBar,
    setDuckListener
  };
})(window);
