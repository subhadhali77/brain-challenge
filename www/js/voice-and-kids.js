/**
 * Brain Challenge — Natural Voice Engine & 19-Tab Kids Learning System
 * Features:
 *  - Clean, modern Obsidian & Nebula tip banner (zero cartoon mascots)
 *  - Natural, clear adult voice pacing (rate: 0.98, pitch: 0.96) across bn-IN, hi-IN, en-IN
 *  - Complete Bengali (incl. corrected ড/ঢ/স + ড়/ঢ়/ৎ/ং/ঃ/ঁ), Hindi & English Phonics
 *  - 26–30+ illustrated items each for Animals, Fruits & Vegetables, Birds & Insects, Vehicles, Colors
 *  - Dynamic trilingual tab ordering & primary-first cards with toggleable translations
 */
(function (root) {
  'use strict';

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function jsStr(str) {
    return String(str == null ? '' : str)
      .replace(/\\/g, '\\\\')
      .replace(/'/g, "\\'")
      .replace(/\n/g, ' ')
      .replace(/\r/g, '');
  }

  function getGlobalLang() {
    try {
      const s = root.StateStore && root.StateStore.state && root.StateStore.state.settings;
      const v = (s && s.language) || 'English';
      if (v.includes('বাংলা')) return 'bn';
      if (v.includes('हिन्दी') || v.includes('हिंदी')) return 'hi';
      return 'en';
    } catch (e) {
      return 'en';
    }
  }

  function langCodeFromKey(key) {
    if (key === 'bn' || key === 'bn-IN' || key === true) return 'bn-IN';
    if (key === 'hi' || key === 'hi-IN') return 'hi-IN';
    if (key === 'en' || key === 'en-IN' || key === false) return 'en-IN';
    const g = getGlobalLang();
    return g === 'bn' ? 'bn-IN' : g === 'hi' ? 'hi-IN' : 'en-IN';
  }

  function keyFromLangCode(code) {
    const c = String(code || '').toLowerCase();
    if (c.startsWith('bn')) return 'bn';
    if (c.startsWith('hi')) return 'hi';
    return 'en';
  }

  /* --------------------------------------------------------------------------
   * Strict Trilingual UI Dictionary for Kids Learning & LEO Mascot
   * -------------------------------------------------------------------------- */
  const KidsLocale = {
    en: {
      leoName: 'Brain Coach',
      idle: 'Tap any card to hear clear pronunciation and learn faster!',
      quizIdle: 'Read carefully and pick the best answer!',
      correct: ['Correct! Great job!', 'Spot on! Brilliant answer!', 'Awesome work! Keep it up!', 'Nailed it! Well done!'],
      wrong: ['Not quite! Try again!', 'Good attempt! Check the right answer!'],
      tracePrompt: (ch) => `Draw "${ch}" completely, then tap Check!`,
      traceDone: (ch) => `Great job! You wrote "${ch}" cleanly!`,
      traceRetry: 'Almost there! Cover all the dotted checkpoints!',
      traceMode: 'Trace',
      lookMode: 'Look & Draw',
      checkDone: 'Check / Done',
      eraser: 'Erase',
      replay: 'Show',
      refLabel: 'Reference',
      meaningsLabel: 'Meanings',
      otherLangs: 'More Languages',
      singAll: 'Sing All',
      singAllRange: (a, b) => `Sing All ${a}–${b}`,
      stop: 'Stop',
      listen: 'Listen',
      takeQuiz: 'Finish Reading? Take Mini Quiz',
      prev: 'Prev',
      more: 'More',
      reset: 'Clear',
      next: 'Next',
      tabSwar: 'Bengali Vowels',
      tabByanjon: 'Bengali Consonants',
      tabChora: 'Bengali Rhyme',
      tabHiSwar: 'Hindi Vowels',
      tabHiVyanjan: 'Hindi Consonants',
      tabEnPhonics: 'A–Z Phonics',
      tabNumbers: 'Numbers',
      tabNamta: 'Tables 1–20',
      tabAnimals: 'Animals',
      tabFruitsVeg: 'Fruits & Veg',
      tabBirdsInsects: 'Birds',
      tabSea: 'Sea Creatures',
      tabInsects: 'Insects & Reptiles',
      tabVehicles: 'Vehicles',
      tabColors: 'Colors',
      tabTracing: 'Trace',
      tabBalloon: 'Balloons',
      tabShadow: 'Shadow',
      tabOdd: 'Odd One',
      tabCounting: 'Count',
      tabWord: 'Build Word',
      balloonPrompt: (ch) => `Pop the balloon for ${ch}`,
      shadowPrompt: 'Whose shadow is this? Tap below:',
      oddPrompt: 'Which one does not belong? Tap it:',
      countPrompt: 'Count them all! What is the total?',
      wordPrompt: 'Arrange the unique letters to build the word:',
      tableTitle: (n) => `Table of ${n}`,
      tableSongTitle: (n) => `Table of ${n} Song`,
      numbersTitle: (a, b) => `Numbers ${a}–${b}`,
      reciteSwar: 'Bengali Vowels Rhyme',
      reciteByanjon: 'Bengali Consonants Rhyme',
      reciteChora: 'Bengali Number Rhyme',
      reciteHiSwar: 'Hindi Vowels Rhyme',
      reciteHiVyanjan: 'Hindi Consonants Rhyme',
      recitePhonics: 'English Phonics A–Z',
      animalsTitle: 'Animals (30)',
      fruitsTitle: 'Fruits & Vegetables (30)',
      birdsTitle: 'Birds & Insects (26)',
      vehiclesTitle: 'Vehicles (26)',
      colorsTitle: 'Colors (26)',
      tapToHear: 'Tap'
    },
    bn: {
      leoName: 'ব্রেন কোচ',
      idle: 'যেকোনো কার্ডে ট্যাপ করো এবং স্পষ্ট উচ্চারণ শুনে শেখো!',
      quizIdle: 'মন দিয়ে প্রশ্ন পড়ো এবং সঠিক উত্তর বেছে নাও!',
      correct: ['সঠিক উত্তর! দারুণ!', 'একদম ঠিক! অসাধারণ!', 'সাবাশ! দারুণ হয়েছে!', 'চমৎকার! এভাবেই এগিয়ে চলো!'],
      wrong: ['ভুল হয়েছে, আরেকবার চেষ্টা করো!', 'কাছাকাছি গিয়েছিলে! সঠিক উত্তরটি দেখে নাও!'],
      tracePrompt: (ch) => `পুরো "${ch}" এঁকে "হয়ে গেছে" বোতামে ট্যাপ করো!`,
      traceDone: (ch) => `দারুণ! "${ch}" লেখা একদম সুন্দর হয়েছে!`,
      traceRetry: 'আরেকটু বাকি আছে! মাত্রা ও সব দাগ ভালো করে ভরে নাও!',
      traceMode: 'দাগ টানো',
      lookMode: 'দেখে আঁকো',
      checkDone: 'হয়ে গেছে',
      eraser: 'ইরেজার',
      replay: 'দেখাও',
      refLabel: 'নমুনা',
      meaningsLabel: 'অন্য ভাষা',
      otherLangs: 'অন্যান্য ভাষা',
      singAll: 'ছন্দে সব শুনুন',
      singAllRange: (a, b) => `সব শুনুন ${a}–${b}`,
      stop: 'থামান',
      listen: 'শুনুন',
      takeQuiz: 'পড়া শেষ? মিনি কুইজ দাও',
      prev: 'আগে',
      more: 'আরও',
      reset: 'মুছুন',
      next: 'পরে',
      tabSwar: 'অ আ ই ঈ',
      tabByanjon: 'ক খ গ ঘ',
      tabChora: 'একে চন্দ্র',
      tabHiSwar: 'হিন্দি স্বর',
      tabHiVyanjan: 'হিন্দি ব্যঞ্জন',
      tabEnPhonics: 'ইংরেজি A–Z',
      tabNumbers: '১ ২ ৩...∞',
      tabNamta: 'নামতা ১–২০',
      tabAnimals: 'প্রাণী',
      tabFruitsVeg: 'ফল ও সবজি',
      tabBirdsInsects: 'পাখি',
      tabSea: 'জলজ প্রাণী',
      tabInsects: 'পোকামাকড় ও সরীসৃপ',
      tabVehicles: 'যানবাহন',
      tabColors: 'রঙ',
      tabTracing: 'আঁকা ও লেখা',
      tabBalloon: 'বেলুন',
      tabShadow: 'ছায়া',
      tabOdd: 'আলাদা কোনটি',
      tabCounting: 'গণনা',
      tabWord: 'শব্দ গঠন',
      balloonPrompt: (ch) => `${ch} বেলুনটি ফাটাও`,
      shadowPrompt: 'এই কালো ছায়াটি কার? নিচে ট্যাপ করো:',
      oddPrompt: '৪টি ছবির মধ্যে কোনটি আলাদা? ট্যাপ করো:',
      countPrompt: 'সবগুলো গুনে বলো মোট কয়টি হলো?',
      wordPrompt: 'সঠিক অক্ষর সাজিয়ে শব্দটি বানাও:',
      tableTitle: (n) => `${n}-এর ঘরের নামতা`,
      tableSongTitle: (n) => `${n}-এর নামতা ছন্দ`,
      numbersTitle: (a, b) => `সংখ্যা ${a}–${b}`,
      reciteSwar: 'স্বরবর্ণ ছন্দ',
      reciteByanjon: 'ব্যঞ্জনবর্ণ ছন্দ',
      reciteChora: 'একে চন্দ্র ছড়া',
      reciteHiSwar: 'হিন্দি স্বরবর্ণ',
      reciteHiVyanjan: 'হিন্দি ব্যঞ্জনবর্ণ',
      recitePhonics: 'ইংরেজি ফোনিক্স A–Z',
      animalsTitle: 'প্রাণীজগৎ (৩০টি)',
      fruitsTitle: 'ফল ও সবজি (৩০টি)',
      birdsTitle: 'পাখি ও পোকামাকড় (২৬টি)',
      vehiclesTitle: 'যানবাহন (২৬টি)',
      colorsTitle: 'রঙের জগৎ (২৬টি)',
      tapToHear: 'শুনুন'
    },
    hi: {
      leoName: 'ब्रेन कोच',
      idle: 'किसी भी कार्ड पर टैप करें और स्पष्ट उच्चारण सुनकर सीखें!',
      quizIdle: 'सवाल ध्यान से पढ़ें और सही उत्तर चुनें!',
      correct: ['सही जवाब! बहुत बढ़िया!', 'बिल्कुल सही! शानदार!', 'शाबाश! कमाल कर दिया!', 'लाजवाब! ऐसे ही आगे बढ़ो!'],
      wrong: ['गलत जवाब! फिर से कोशिश करें!', 'अच्छा प्रयास! सही उत्तर देखें!'],
      tracePrompt: (ch) => `पूरा "${ch}" लिखकर "हो गया" बटन दबाओ!`,
      traceDone: (ch) => `शानदार! तुमने "${ch}" बहुत साफ लिखा!`,
      traceRetry: 'थोड़ा और बाकी है! ऊपर की रेखा और सभी बिंदु पूरे करो!',
      traceMode: 'ट्रेस करो',
      lookMode: 'देखकर बनाओ',
      checkDone: 'हो गया',
      eraser: 'रबड़',
      replay: 'दिखाओ',
      refLabel: 'नमूना',
      meaningsLabel: 'अन्य भाषा',
      otherLangs: 'अन्य भाषाएँ',
      singAll: 'सब एक साथ सुनो',
      singAllRange: (a, b) => `सब सुनाओ ${a}–${b}`,
      stop: 'रोको',
      listen: 'सुनो',
      takeQuiz: 'पढ़ाई पूरी? मिनी क्विज़ दो',
      prev: 'पीछे',
      more: 'और',
      reset: 'साफ़ करें',
      next: 'आगे',
      tabSwar: 'बंगाली स्वर',
      tabByanjon: 'बंगाली व्यंजन',
      tabChora: 'बंगाली कविता',
      tabHiSwar: 'अ आ इ ई (स्वर)',
      tabHiVyanjan: 'क ख ग घ (व्यंजन)',
      tabEnPhonics: 'अंग्रेजी A–Z',
      tabNumbers: 'गिनती 1–∞',
      tabNamta: 'पहाड़े 1–20',
      tabAnimals: 'जानवर',
      tabFruitsVeg: 'फल और सब्ज़ियाँ',
      tabBirdsInsects: 'पक्षी',
      tabSea: 'समुद्री जीव',
      tabInsects: 'कीट और सरीसृप',
      tabVehicles: 'वाहन',
      tabColors: 'रंग',
      tabTracing: 'लिखना सीखो',
      tabBalloon: 'गुब्बारे',
      tabShadow: 'परछाई',
      tabOdd: 'अलग चुनें',
      tabCounting: 'गिनती खेल',
      tabWord: 'शब्द बनाओ',
      balloonPrompt: (ch) => `${ch} वाला गुब्बारा फोड़ो`,
      shadowPrompt: 'यह परछाई किसकी है? नीचे टैप करो:',
      oddPrompt: 'इन चारों में अलग कौन सा है? टैप करो:',
      countPrompt: 'सबको गिनकर सही संख्या चुनें:',
      wordPrompt: 'अक्षरों को जोड़कर सही शब्द बनाओ:',
      tableTitle: (n) => `${n} का पहाड़ा`,
      tableSongTitle: (n) => `${n} के पहाड़े की धुन`,
      numbersTitle: (a, b) => `गिनती ${a}–${b}`,
      reciteSwar: 'बंगाली स्वर कविता',
      reciteByanjon: 'बंगाली व्यंजन कविता',
      reciteChora: 'बंगाली संख्या कविता',
      reciteHiSwar: 'हिंदी स्वर गीत',
      reciteHiVyanjan: 'हिंदी व्यंजन गीत',
      recitePhonics: 'अंग्रेजी फोनिक्स A–Z',
      animalsTitle: 'जानवर (30)',
      fruitsTitle: 'फल और सब्ज़ियाँ (30)',
      birdsTitle: 'पक्षी और कीट (26)',
      vehiclesTitle: 'वाहन (26)',
      colorsTitle: 'रंग (26)',
      tapToHear: 'सुनो'
    }
  };

  function kt(lang) {
    return KidsLocale[lang || getGlobalLang()] || KidsLocale.en;
  }

  /* --------------------------------------------------------------------------
   * Clean Status & Tip Banner Controller (legacy LeoMascot export preserved)
   * Zero cartoon mascots — renders a sleek Obsidian & Nebula spark badge strip
   * -------------------------------------------------------------------------- */
  let _leoBubble = '';
  let _coachState = 'IDLE';

  function sparkBadgeSvg(sizePx = 44) {
    return `<svg width="${sizePx}" height="${sizePx}" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="bcCoachGrad" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#38bdf8"/>
          <stop offset="50%" stop-color="#6366f1"/>
          <stop offset="100%" stop-color="#a855f7"/>
        </linearGradient>
      </defs>
      <rect width="48" height="48" rx="14" fill="url(#bcCoachGrad)"/>
      <path d="M24 9L27.9 19.6L39 21.1L30.8 28.4L33 39L24 33.4L15 39L17.2 28.4L9 21.1L20.1 19.6L24 9Z" fill="#fde047" stroke="#ffffff" stroke-width="1.5" stroke-linejoin="round"/>
    </svg>`;
  }

  const LEO_IMAGES = {
    IDLE: 'assets/mascot/leo_idle.jpg',
    HAPPY: 'assets/mascot/leo_happy.jpg',
    SPEAKING: 'assets/mascot/leo_talking.jpg',
    LISTENING_TRACING: 'assets/mascot/leo_idle.jpg',
    CELEBRATING: 'assets/mascot/leo_celebrate.jpg',
    CELEBRATE: 'assets/mascot/leo_celebrate.jpg',
    ENCOURAGING_RETRY: 'assets/mascot/leo_encourage.jpg'
  };

  function getLeoImgForState(st) {
    const key = String(st || _coachState || 'IDLE').toUpperCase();
    return LEO_IMAGES[key] || LEO_IMAGES.IDLE;
  }

  function syncLeoDomImages(st) {
    if (typeof document === 'undefined' || !document.querySelectorAll) return;
    const src = getLeoImgForState(st);
    document.querySelectorAll('[data-leo-img]').forEach((img) => {
      if (img.getAttribute('src') !== src) img.setAttribute('src', src);
    });
  }

  const LeoMascot = {
    STATES: {
      IDLE: 'IDLE',
      HAPPY: 'HAPPY',
      SPEAKING: 'SPEAKING',
      LISTENING_TRACING: 'LISTENING_TRACING',
      CELEBRATING: 'CELEBRATING',
      ENCOURAGING_RETRY: 'ENCOURAGING_RETRY'
    },

    IMAGES: LEO_IMAGES,

    getImage(state = null) { return getLeoImgForState(state); },

    getState() { return _coachState; },

    getBubble() {
      if (_leoBubble) return _leoBubble;
      return kt().idle;
    },

    setBubble(text) {
      _leoBubble = String(text || '').trim();
      document.querySelectorAll('[data-leo-bubble]').forEach((el) => {
        el.textContent = _leoBubble || kt().idle;
      });
    },

    setState(state, bubbleText = null) {
      _coachState = String(state || 'IDLE').toUpperCase();
      if (bubbleText) this.setBubble(bubbleText);
      syncLeoDomImages(_coachState);
      const isGood = _coachState === 'CELEBRATING' || _coachState === 'CELEBRATE' || _coachState === 'HAPPY';
      if (isGood && root.AchievementSystem && root.AchievementSystem.spawnConfetti) {
        root.AchievementSystem.spawnConfetti(22);
      }
    },

    startLipSync(bubbleText = null) {
      if (bubbleText) this.setBubble(bubbleText);
      _coachState = 'SPEAKING';
      syncLeoDomImages('SPEAKING');
    },

    notifyBoundary() {},

    stopLipSync(restoreState = 'IDLE') {
      if (restoreState && String(restoreState).toUpperCase() !== 'KEEP') {
        _coachState = String(restoreState).toUpperCase();
        syncLeoDomImages(_coachState);
      }
    },

    reactCorrect(customMsg) {
      const pool = kt().correct;
      const msg = customMsg || pool[Math.floor(Math.random() * pool.length)];
      this.setState('CELEBRATING', msg);
      return msg;
    },

    reactHappy(customMsg) {
      const pool = kt().correct;
      const msg = customMsg || pool[Math.floor(Math.random() * pool.length)];
      this.setState('HAPPY', msg);
      return msg;
    },

    reactWrong(customMsg) {
      const pool = kt().wrong;
      const msg = customMsg || pool[Math.floor(Math.random() * pool.length)];
      this.setState('ENCOURAGING_RETRY', msg);
      return msg;
    },

    reactListening(customMsg) {
      this.setState('LISTENING_TRACING', customMsg || null);
    },

    reactCelebrate(customMsg) {
      this.setState('CELEBRATING', customMsg || kt().correct[0]);
    },

    spawnBurst() {
      if (root.AchievementSystem && root.AchievementSystem.spawnConfetti) {
        root.AchievementSystem.spawnConfetti(28);
      }
    },

    tapGreet() {
      const msg = kt().idle;
      this.setBubble(msg);
      this.setState('HAPPY', msg);
      if (root.VoiceEngine && root.VoiceEngine.isEnabled()) {
        root.VoiceEngine.speak(msg, null, { chime: 'tap', haptic: true, preserveMood: true });
      }
    },

    renderRig(sizePx = 56) {
      const src = getLeoImgForState(_coachState);
      return `<div class="relative shrink-0 rounded-2xl overflow-hidden shadow-md border border-amber-300/50 bg-slate-900 flex items-center justify-center" style="width:${sizePx}px;height:${sizePx}px;"><img data-leo-img="1" src="${src}" alt="Leo" class="w-full h-full object-cover" loading="eager" decoding="async" /></div>`;
    },

    renderBanner(opts = {}) {
      const compact = Boolean(opts.compact);
      const loc = kt();
      const text = opts.bubble || _leoBubble || (compact ? loc.quizIdle : loc.idle);
      const px = compact ? 42 : 48;

      return `
        <section class="relative mx-3 mb-2 rounded-2xl p-2.5 flex items-center gap-2.5 bg-slate-900/75 backdrop-blur-md border border-indigo-400/35 shadow-lg shrink-0 z-20">
          <button type="button" onclick="LeoMascot.tapGreet()" aria-label="${esc(loc.leoName)}" class="rounded-xl overflow-hidden shrink-0 shadow border border-amber-300/45 focus:outline-none" style="width:${px}px;height:${px}px;">
            <img data-leo-img="1" src="${getLeoImgForState(_coachState)}" alt="${esc(loc.leoName)}" class="w-full h-full object-cover" loading="eager" decoding="async" />
          </button>
          <div class="flex-1 min-w-0">
            <div class="flex items-center justify-between gap-1.5 mb-0.5">
              <span class="font-display font-bold text-[11px] tracking-wide text-indigo-200 truncate">${esc(loc.leoName)}</span>
              ${opts.showLangSwitch !== false ? `
                <button type="button" onclick="SoundManager.click(); Router.navigate('lang-gate', { fromSwitch: true })" class="px-2 py-0.5 rounded-lg bg-indigo-500/30 border border-indigo-300/40 text-indigo-100 font-bold text-[10px] whitespace-nowrap shrink-0">
                  ${getGlobalLang() === 'bn' ? 'বাংলা' : getGlobalLang() === 'hi' ? 'हिंदी' : 'EN'}
                </button>
              ` : ''}
            </div>
            <div data-leo-bubble="1" class="text-[11.5px] font-medium text-slate-100/95 leading-snug line-clamp-2">${esc(text)}</div>
          </div>
        </section>
      `;
    }
  };

  /* --------------------------------------------------------------------------
   * Neural & Natural Voice Engine (Zero Truncation, Exact Cadence Tuning)
   * -------------------------------------------------------------------------- */
  let _reciteToken = 0;
  let _speakToken = 0;
  let _isReciting = false;
  let _cachedVoices = [];

  function refreshVoices() {
    try {
      if ('speechSynthesis' in root && root.speechSynthesis.getVoices) {
        const v = root.speechSynthesis.getVoices();
        if (v && v.length) _cachedVoices = v;
      }
    } catch (e) {}
  }
  if (typeof root !== 'undefined' && 'speechSynthesis' in root) {
    refreshVoices();
    try { root.speechSynthesis.onvoiceschanged = refreshVoices; } catch (e) {}
  }

  /* --------------------------------------------------------------------------
   * Natural, Clear Adult Voice Engine (rate: 0.98, pitch: 0.96)
   * Prefers high-quality Neural/Natural/WaveNet voices across bn-IN, hi-IN, en-IN.
   * -------------------------------------------------------------------------- */
  const NATURAL_VOICE_PATTERNS = [
    'natural', 'neural', 'wavenet', 'enhanced', 'premium', 'google',
    'neerja', 'prabhat', 'swara', 'madhur', 'tanishaa', 'bashkar', 'aria', 'guy', 'jenny'
  ];

  function pickNaturalVoice(langCode) {
    refreshVoices();
    if (!_cachedVoices.length) return { voice: null };
    const target = String(langCode || 'en-IN').toLowerCase();
    const prefix = target.slice(0, 2);

    const matching = _cachedVoices.filter((v) => {
      const vl = (v.lang || '').toLowerCase();
      return vl === target || vl.startsWith(prefix);
    });
    if (!matching.length) return { voice: null };

    const score = (v) => {
      const vl = (v.lang || '').toLowerCase();
      const vn = (v.name || '').toLowerCase();
      let s = 0;
      if (vl === target) s += 100;
      else if (vl.startsWith(prefix)) s += 55;
      if (NATURAL_VOICE_PATTERNS.some((p) => vn.includes(p))) s += 50;
      if (vn.includes('natural') || vn.includes('neural')) s += 45;
      if (vn.includes('wavenet') || vn.includes('enhanced') || vn.includes('premium')) s += 30;
      if (vn.includes('google')) s += 24;
      if (vn.includes('microsoft')) s += 18;
      if (v.localService === false || vn.includes('online')) s += 15;
      return s;
    };

    let best = matching[0];
    let bestScore = -9999;
    for (const v of matching) {
      const sc = score(v);
      if (sc > bestScore) { bestScore = sc; best = v; }
    }
    return { voice: best };
  }

  function splitLongText(text, maxLen = 200) {
    const clean = String(text || '').replace(/\s+/g, ' ').trim();
    if (clean.length <= maxLen) return [clean];
    const parts = clean.split(/(?<=[।.!?])\s+/);
    const chunks = [];
    let cur = '';
    for (const p of parts) {
      if ((cur + ' ' + p).trim().length <= maxLen) {
        cur = (cur + ' ' + p).trim();
      } else {
        if (cur) chunks.push(cur);
        cur = p;
      }
    }
    if (cur) chunks.push(cur);
    return chunks.length ? chunks : [clean];
  }

  const TTS_ACRONYMS = [
    [/\bGSLV\s*Mk[-\s]*III\b/gi, 'G S L V Mark 3'],
    [/\bLVM[-\s]*3\b/gi, 'L V M 3'],
    [/\bISRO\b/gi, 'Iss-ro'],
    [/\bNASA\b/gi, 'Naa-sa'],
    [/\bUNESCO\b/gi, 'You-ness-co'],
    [/\bUNICEF\b/gi, 'You-nee-seff'],
    [/\bDNA\b/gi, 'D N A'],
    [/\bRNA\b/gi, 'R N A'],
    [/\bCPU\b/gi, 'C P U'],
    [/\bRAM\b/gi, 'R A M'],
    [/\bGDP\b/gi, 'G D P'],
    [/\bWHO\b/g, 'W H O'],
    [/\bRBI\b/gi, 'R B I'],
    [/\bUPI\b/gi, 'U P I'],
    [/\bGPS\b/gi, 'G P S'],
    [/\bLED\b/gi, 'L E D'],
    [/\bMRI\b/gi, 'M R I'],
    [/\bHTML\b/gi, 'H T M L'],
    [/\bPDF\b/gi, 'P D F'],
    [/\bUSB\b/gi, 'U S B'],
    [/\bOTP\b/gi, 'O T P'],
    [/\bATM\b/gi, 'A T M'],
    [/\bSIM\b/gi, 'S I M'],
    [/\bSMS\b/gi, 'S M S'],
    [/\bCEO\b/gi, 'C E O'],
    [/\bAI\b/g, 'A I'],
    [/\bEV\b/g, 'E V'],
    [/\bPM\b/g, 'P M'],
    [/\bCM\b/g, 'C M'],
    [/\bUK\b/g, 'U K'],
    [/\bUSA\b/g, 'U S A']
  ];

  function sanitizeForNaturalTTS(raw, langCode = 'en-IN') {
    if (root.NaturalVoiceEngine && root.NaturalVoiceEngine.applyPhonetics) {
      return root.NaturalVoiceEngine.applyPhonetics(raw, langCode);
    }
    let s = String(raw || '')
      .replace(/<[^>]*>/g, ' ')
      .replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/gu, ' ')
      .replace(/(^|\s)ওঁ(?=\s|$|[.,।॥!?])/g, '$1ওম্')
      .replace(/নমঃ(?=\s|$|[.,।॥!?])/g, 'নমহ্')
      .replace(/পুনঃ(?=\s|$|[.,।॥!?])/g, 'পুনহ্')
      .replace(/প্রাতঃ(?=\s|$|[.,।॥!?])/g, 'প্রাতহ্')
      .replace(/দুঃখ/g, 'দুখ্খো')
      .replace(/ডঃ\s*/g, 'ডক্টর ')
      .replace(/মোঃ\s*/g, 'মোহাম্মদ ')
      .replace(/খ্রিঃ\s*/g, 'খ্রিস্টাব্দ ')
      .replace(/ইংঃ?\s*(?=\d|\s|$)/g, 'ইংরেজি ')
      .replace(/মরাঠা/g, 'মারাঠা')
      .replace(/দ্রাবিড়/g, 'দ্রাবিড়্')
      .replace(/উৎকল/g, 'উৎকল্')
      .replace(/([\u0980-\u09FF])ঃ(?=\s|$|[.,।॥!?])/g, '$1হ্')
      .replace(/বেদ-বেদান্ত-বেদাঙ্গ/g, 'বেদ বেদান্ত বেদাঙ্গ')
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
    for (const [re, rep] of TTS_ACRONYMS) {
      s = s.replace(re, rep);
    }
    return s.replace(/\s+/g, ' ').trim();
  }

  const VoiceEngine = {
    sanitizeText: sanitizeForNaturalTTS,
    isEnabled() {
      try {
        const s = root.StateStore && root.StateStore.state && root.StateStore.state.settings;
        return !s || s.voiceEnabled !== false;
      } catch (e) {
        return true;
      }
    },

    toggle() {
      try {
        const st = root.StateStore && root.StateStore.state;
        if (!st) return true;
        if (!st.settings) st.settings = {};
        st.settings.voiceEnabled = st.settings.voiceEnabled === false ? true : false;
        root.StateStore.save();
        const enabled = st.settings.voiceEnabled;
        if (!enabled) {
          this.stop();
        } else {
          this.chime('happy');
          const lc = langCodeFromKey();
          const msg = lc === 'bn-IN' ? 'ভয়েস রিডার চালু হয়েছে!' : lc === 'hi-IN' ? 'वॉइस रीडर चालू हो गया है!' : 'Voice reader turned on!';
          this.speak(msg, lc, { rhythm: true, force: false });
        }
        this.syncToggleButtons();
        if (root.UIRenderer && root.UIRenderer.showToast) {
          root.UIRenderer.showToast(
            enabled ? '🔊 ON' : '🔇 OFF',
            enabled ? '🎙️' : '🔇',
            enabled ? 'border-emerald-400' : 'border-white/25'
          );
        }
        return enabled;
      } catch (e) {
        return true;
      }
    },

    syncToggleButtons() {
      const enabled = this.isEnabled();
      document.querySelectorAll('[data-voice-toggle]').forEach((btn) => {
        btn.setAttribute('aria-pressed', enabled ? 'true' : 'false');
        btn.className = btn.dataset.compact === '1'
          ? `btn-3d px-2.5 py-1.5 rounded-full text-[10px] font-display font-bold flex items-center gap-1 border shrink-0 ${enabled ? 'bg-emerald-500/20 border-emerald-400/60 text-emerald-200' : 'bg-white/10 border-white/20 text-slate-300'}`
          : `btn-3d px-3 py-1.5 rounded-full text-[11px] font-bold flex items-center gap-1 border shrink-0 ${enabled ? 'bg-emerald-500/20 border-emerald-400/60 text-emerald-200' : 'bg-white/10 border-white/20 text-slate-300'}`;
        btn.innerHTML = enabled ? '<span>🔊</span><span>ON</span>' : '<span>🔇</span><span>OFF</span>';
      });
    },

    renderToggleBtn(compact = false) {
      const enabled = this.isEnabled();
      const cls = compact
        ? `btn-3d px-2.5 py-1.5 rounded-full text-[10px] font-display font-bold flex items-center gap-1 border shrink-0 ${enabled ? 'bg-emerald-500/20 border-emerald-400/60 text-emerald-200' : 'bg-white/10 border-white/20 text-slate-300'}`
        : `btn-3d px-3 py-1.5 rounded-full text-[11px] font-bold flex items-center gap-1 border shrink-0 ${enabled ? 'bg-emerald-500/20 border-emerald-400/60 text-emerald-200' : 'bg-white/10 border-white/20 text-slate-300'}`;
      return `<button type="button" data-voice-toggle="1" data-compact="${compact ? '1' : '0'}" aria-pressed="${enabled ? 'true' : 'false'}" onclick="VoiceEngine.toggle()" class="${cls}">${enabled ? '<span>🔊</span><span>ON</span>' : '<span>🔇</span><span>OFF</span>'}</button>`;
    },

    // Warm Web Audio API cartoon mentor chimes (low-pass filtered, cozy marimba timbre)
    chime(style = 'tap') {
      try {
        const s = (root.StateStore && root.StateStore.state && root.StateStore.state.settings) || {};
        if (s.soundEnabled === false) return;
        if (style === 'tap' && s.uiClicksEnabled === false) return;
        if (style !== 'tap' && s.chimesEnabled === false) return;
        const sfxVol = typeof s.sfxVolume === 'number' ? Math.max(0, Math.min(1, s.sfxVolume)) : 0.85;
        if (sfxVol <= 0.01) return;

        const AudioCtx = root.AudioContext || root.webkitAudioContext;
        if (!AudioCtx) return;
        if (!root.__leoAudioCtx) root.__leoAudioCtx = new AudioCtx();
        const ctx = root.__leoAudioCtx;
        if (ctx.state === 'suspended') ctx.resume().catch(() => {});

        const playWarmNote = (freq, startDelay, dur, vol = 0.08) => {
          const scaledVol = Math.max(0.0002, vol * sfxVol);
          const t0 = ctx.currentTime + startDelay;
          const osc = ctx.createOscillator();
          const filter = ctx.createBiquadFilter();
          const gain = ctx.createGain();
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(freq, t0);
          filter.type = 'lowpass';
          filter.frequency.setValueAtTime(1650, t0);
          filter.Q.setValueAtTime(1.1, t0);
          gain.gain.setValueAtTime(0.0001, t0);
          gain.gain.exponentialRampToValueAtTime(scaledVol, t0 + 0.015);
          gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
          osc.connect(filter);
          filter.connect(gain);
          gain.connect(ctx.destination);
          osc.start(t0);
          osc.stop(t0 + dur + 0.03);
        };

        if (style === 'rhythm') {
          playWarmNote(392.0, 0, 0.14, 0.08);   // G4
          playWarmNote(523.25, 0.07, 0.18, 0.09); // C5
        } else if (style === 'happy' || style === 'celebrate') {
          playWarmNote(523.25, 0, 0.12, 0.08);
          playWarmNote(659.25, 0.07, 0.14, 0.08);
          playWarmNote(783.99, 0.14, 0.22, 0.09);
        } else if (style === 'retry') {
          playWarmNote(329.63, 0, 0.14, 0.07);   // gentle E4
          playWarmNote(293.66, 0.10, 0.18, 0.06); // soft D4
        } else if (style === 'fact') {
          playWarmNote(440.0, 0, 0.12, 0.07);
          playWarmNote(587.33, 0.08, 0.18, 0.08);
        } else {
          playWarmNote(493.88, 0, 0.08, 0.06);
        }
      } catch (e) {}
    },

    stop() {
      _reciteToken += 1;
      _speakToken += 1;
      _isReciting = false;
      LeoMascot.stopLipSync('idle');
      if (root.HumanVoiceEngine && root.HumanVoiceEngine.stop) {
        root.HumanVoiceEngine.stop();
      }
      if (root.NaturalVoiceEngine && root.NaturalVoiceEngine.stop) {
        root.NaturalVoiceEngine.stop();
      }
      try {
        if (root.Capacitor && root.Capacitor.Plugins && root.Capacitor.Plugins.TextToSpeech) {
          root.Capacitor.Plugins.TextToSpeech.stop().catch(() => {});
        }
      } catch (e) {}
      try {
        if ('speechSynthesis' in root) root.speechSynthesis.cancel();
      } catch (e) {}
      const btn = document.getElementById('kids-recite-btn');
      if (btn && btn.dataset.idleLabel) btn.textContent = btn.dataset.idleLabel;
    },

    async speak(text, langHint, opts = {}) {
      if (!text) return false;
      const force = Boolean(opts.force);
      const displayBubble = opts.bubble !== false ? String(opts.bubbleText || text).replace(/<[^>]*>/g, ' ').trim() : null;

      if (!force && !this.isEnabled()) {
        if (displayBubble) LeoMascot.setBubble(displayBubble);
        this.chime('tap');
        return false;
      }

      const mySpeak = ++_speakToken;
      const langCode = langCodeFromKey(langHint);
      const audioPrefs = (root.StateStore && root.StateStore.state && root.StateStore.state.settings) || {};
      const defaultRate = /^bn/i.test(langCode) ? 0.92 : 0.95;
      const userRate = typeof audioPrefs.ttsRate === 'number' ? audioPrefs.ttsRate : defaultRate;
      const ttsVol = typeof audioPrefs.ttsVolume === 'number' ? Math.max(0, Math.min(1, audioPrefs.ttsVolume)) : 1.0;
      // Calm, natural adult voice pacing across bn-IN, bn-BD, hi-IN, en-IN
      const baseRate = opts.rate != null ? opts.rate : userRate;
      const basePitch = opts.pitch != null ? opts.pitch : 0.98;

      const cleanText = sanitizeForNaturalTTS(text, langCode);

      if (!cleanText) return false;

      if (opts.chime !== false) this.chime(opts.rhythm ? 'rhythm' : (opts.chime || 'tap'));
      if (root.HapticManager && opts.haptic !== false) root.HapticManager.trigger(10);

      // Mouth/jaw lip-sync runs independently of facial expression mood (CELEBRATING / ENCOURAGING_RETRY)
      const keepMood = opts.preserveMood === true;
      if (displayBubble) LeoMascot.setBubble(displayBubble);
      if (!keepMood) LeoMascot.setState('SPEAKING');
      LeoMascot.startLipSync(null, cleanText);

      const finish = () => {
        if (mySpeak === _speakToken) {
          LeoMascot.stopLipSync(keepMood ? 'KEEP' : 'IDLE');
        }
      };

      // 1. Native Android Capacitor TextToSpeech (clean full phrase, no cut-off)
      try {
        if (root.Capacitor && root.Capacitor.Plugins && root.Capacitor.Plugins.TextToSpeech) {
          const TTS = root.Capacitor.Plugins.TextToSpeech;
          if (!opts.keepQueue) await TTS.stop().catch(() => {});
          if (mySpeak !== _speakToken) return false;
          const chunks = splitLongText(cleanText, 240);
          for (const chunk of chunks) {
            if (mySpeak !== _speakToken) break;
            LeoMascot.startLipSync(null, chunk);
            await TTS.speak({
              text: chunk,
              lang: langCode,
              rate: baseRate,
              pitch: basePitch,
              volume: ttsVol,
              category: 'ambient'
            });
          }
          finish();
          return true;
        }
      } catch (e) {}

      // 2. Web SpeechSynthesis with natural adult voice
      const chunks = splitLongText(cleanText, 200);
      const picked = pickNaturalVoice(langCode);
      const voice = picked.voice;

      if (!('speechSynthesis' in root) || typeof SpeechSynthesisUtterance === 'undefined') {
        await new Promise((r) => setTimeout(r, Math.min(2800, Math.max(900, cleanText.length * 48))));
        finish();
        return false;
      }

      if (!opts.keepQueue) {
        try { root.speechSynthesis.cancel(); } catch (e) {}
      }

      for (const chunk of chunks) {
        if (mySpeak !== _speakToken) break;
        await new Promise((resolve) => {
          let done = false;
          let keepAlive = null;
          const cleanup = (ok) => {
            if (done) return;
            done = true;
            if (keepAlive) clearInterval(keepAlive);
            clearTimeout(timer);
            resolve(ok);
          };
          const timer = setTimeout(() => cleanup(true), Math.min(42000, Math.max(5000, chunk.length * 185)));
          try {
            const utter = new SpeechSynthesisUtterance(chunk);
            utter.lang = langCode;
            utter.rate = baseRate;
            utter.pitch = basePitch;
            utter.volume = ttsVol;
            if (voice) utter.voice = voice;
            utter.onstart = () => {
              if (mySpeak === _speakToken) LeoMascot.startLipSync(null, chunk);
            };
            utter.onboundary = (ev) => {
              if (mySpeak === _speakToken && ev && typeof ev.charIndex === 'number') {
                LeoMascot.notifyBoundary(ev.charIndex, chunk);
              }
            };
            utter.onend = () => cleanup(true);
            utter.onerror = () => cleanup(false);
            keepAlive = setInterval(() => {
              try { if (root.speechSynthesis.paused) root.speechSynthesis.resume(); } catch (e) {}
            }, 4500);
            root.speechSynthesis.speak(utter);
          } catch (e) {
            cleanup(false);
          }
        });
      }

      finish();
      return true;
    },

    getSelectedVoiceInfo(langHint) {
      const lc = langCodeFromKey(langHint);
      const picked = pickNaturalVoice(lc);
      return {
        lang: lc,
        name: picked.voice ? picked.voice.name : null
      };
    },

    async reciteSequence(items, langHint) {
      const loc = kt();
      const btn = document.getElementById('kids-recite-btn');
      const idleLabel = (btn && btn.dataset.idleLabel) || `🎵 ${loc.singAll}`;

      if (_isReciting) {
        this.stop();
        if (btn) btn.textContent = idleLabel;
        return;
      }
      if (!this.isEnabled()) {
        this.toggle();
      }

      const myToken = ++_reciteToken;
      _isReciting = true;
      if (btn) btn.textContent = `⏹ ${loc.stop}`;

      for (let i = 0; i < items.length; i++) {
        if (myToken !== _reciteToken || !this.isEnabled()) break;
        const item = items[i];
        const card = item.id ? document.getElementById(item.id) : null;
        if (card) {
          card.classList.remove('kids-tap-glow');
          void card.offsetWidth;
          card.classList.add('kids-tap-glow');
          try { card.scrollIntoView({ behavior: 'smooth', block: 'center' }); } catch (e) {}
        }
        await this.speak(item.text, item.lang || langHint, {
          rhythm: true,
          force: false,
          chime: i === 0 ? 'rhythm' : false,
          haptic: false
        });
        if (myToken !== _reciteToken) break;
        await new Promise((r) => setTimeout(r, 280));
      }

      if (myToken === _reciteToken) {
        _isReciting = false;
        LeoMascot.stopLipSync('idle');
        const b = document.getElementById('kids-recite-btn');
        if (b) b.textContent = idleLabel;
      }
    },

    isReciting() { return _isReciting; }
  };

  /* --------------------------------------------------------------------------
   * Rhythmic Math Tables Helper (1–20 in Bengali, Hindi & English)
   * -------------------------------------------------------------------------- */
  const BN_NUM_WORDS = [
    'শূন্য', 'এক', 'দুই', 'তিন', 'চার', 'পাঁচ', 'ছয়', 'সাত', 'আট', 'নয়', 'দশ',
    'এগারো', 'বারো', 'তেরো', 'চৌদ্দ', 'পনেরো', 'ষোলো', 'সতেরো', 'আঠারো', 'উনিশ', 'বিশ'
  ];
  const BN_MULT_WORDS = {
    1: 'এক্কে', 2: 'দুগুণে', 3: 'তিনে', 4: 'চারে', 5: 'পাঁচে',
    6: 'ছয়ে', 7: 'সাতে', 8: 'আটে', 9: 'নয়ে', 10: 'দশে'
  };
  const HI_NUM_WORDS = [
    'शून्य', 'एक', 'दो', 'तीन', 'चार', 'पाँच', 'छह', 'सात', 'आठ', 'नौ', 'दस',
    'ग्यारह', 'बारह', 'तेरह', 'चौदह', 'पंद्रह', 'सोलह', 'सत्रह', 'अठारह', 'उन्नीस', 'बीस'
  ];
  const HI_MULT_WORDS = {
    1: 'एकम', 2: 'दूनी', 3: 'तिया', 4: 'चौके', 5: 'पंजे',
    6: 'छक्के', 7: 'सत्ते', 8: 'अट्ठे', 9: 'नम्मे', 10: 'दहाई'
  };

  function toBnDigits(n) {
    const map = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
    return String(n).replace(/\d/g, (d) => map[Number(d)]);
  }

  function formatTablePhrase(base, mult, langKey) {
    const prod = base * mult;
    if (langKey === 'bn') {
      return `${BN_NUM_WORDS[base] || base} ${BN_MULT_WORDS[mult] || mult}, ${prod}!`;
    }
    if (langKey === 'hi') {
      return `${HI_NUM_WORDS[base] || base} ${HI_MULT_WORDS[mult] || mult}, ${prod}!`;
    }
    return `${base} times ${mult} is ${prod}!`;
  }

  /* --------------------------------------------------------------------------
   * Complete Corrected Bengali Alphabets (Swar 11 + Byanjon 39 incl. ড/ঢ/স/ড়/ঢ়/ৎ/ং/ঃ/ঁ)
   * -------------------------------------------------------------------------- */
  const bengaliSwar = [
    { char: 'অ', word: 'অজগর আসছে তেড়ে', icon: '🐍', speak: 'অ-এ অজগর আসছে তেড়ে' },
    { char: 'আ', word: 'আমটি আমি খাব পেড়ে', icon: '🥭', speak: 'আ-এ আমটি আমি খাব পেড়ে' },
    { char: 'ই', word: 'ইঁদুর ছানা ভয়ে মরে', icon: '🐁', speak: 'হ্রস্ব ই-এ ইঁদুর ছানা ভয়ে মরে' },
    { char: 'ঈ', word: 'ঈগল পাখি পাছে ধরে', icon: '🦅', speak: 'দীর্ঘ ঈ-এ ঈগল পাখি পাছে ধরে' },
    { char: 'উ', word: 'উট চলেছে মুখটি তুলে', icon: '🐪', speak: 'হ্রস্ব উ-এ উট চলেছে মুখটি তুলে' },
    { char: 'ঊ', word: 'ঊষা হাসে পূব আকাশে', icon: '🌅', speak: 'দীর্ঘ ঊ-এ ঊষা হাসে পূব আকাশে' },
    { char: 'ঋ', word: 'ঋষি মশাই বসেন পূজায়', icon: '🧘', speak: 'ঋ-এ ঋষি মশাই বসেন পূজায়' },
    { char: 'এ', word: 'এক্কা গাড়ি খুব ছুটেছে', icon: '🐎', speak: 'এ-এ এক্কা গাড়ি খুব ছুটেছে' },
    { char: 'ঐ', word: 'ঐ দেখ ভাই চাঁদ উঠেছে', icon: '🌙', speak: 'ঐ-এ ঐ দেখ ভাই চাঁদ উঠেছে' },
    { char: 'ও', word: 'ওল খেও না ধরবে গলা', icon: '🥔', speak: 'ও-এ ওল খেও না ধরবে গলা' },
    { char: 'ঔ', word: 'ঔষধ খেতে মিছে বলা', icon: '💊', speak: 'ঔ-এ ঔষধ খেতে মিছে বলা' }
  ];

  const bengaliByanjon = [
    { char: 'ক', word: 'কাকাতুয়া মাথায় ঝুঁটি', icon: '🦜', speak: 'ক-এ কাকাতুয়া মাথায় ঝুঁটি' },
    { char: 'খ', word: 'খরগোশটি পালায় ছুটি', icon: '🐇', speak: 'খ-এ খরগোশটি পালায় ছুটি' },
    { char: 'গ', word: 'গরু বাছুর দাঁড়িয়ে আছে', icon: '🐄', speak: 'গ-এ গরু বাছুর দাঁড়িয়ে আছে' },
    { char: 'ঘ', word: 'ঘুঘু পাখি ডাকছে গাছে', icon: '🕊️', speak: 'ঘ-এ ঘুঘু পাখি ডাকছে গাছে' },
    { char: 'ঙ', word: 'ব্যাঙ ডাকে ঘ্যাঙর ঘ্যাঙ', icon: '🐸', speak: 'উঁঅ-এ ব্যাঙ ডাকে ঘ্যাঙর ঘ্যাঙ' },
    { char: 'চ', word: 'চিতাবাঘের সরু ঠ্যাং', icon: '🐆', speak: 'চ-এ চিতাবাঘের সরু ঠ্যাং' },
    { char: 'ছ', word: 'ছাগল ছানা লাফিয়ে চলে', icon: '🐐', speak: 'ছ-এ ছাগল ছানা লাফিয়ে চলে' },
    { char: 'জ', word: 'জাহাজ ভাসে সাগর জলে', icon: '🚢', speak: 'জ-এ জাহাজ ভাসে সাগর জলে' },
    { char: 'ঝ', word: 'ঝাড়ু হাতে এলো কানাই', icon: '🧹', speak: 'ঝ-এ ঝাড়ু হাতে এলো কানাই' },
    { char: 'ঞ', word: 'মিঁউ ডাকে বিড়াল ছানা', icon: '🐈', speak: 'ইঁঅ-এ মিঁউ ডাকে বিড়াল ছানা' },
    { char: 'ট', word: 'টিয়া পাখির ঠোঁটটি লাল', icon: '🦜', speak: 'ট-এ টিয়া পাখির ঠোঁটটি লাল' },
    { char: 'ঠ', word: 'ঠাকুরদাদার শুকনো গাল', icon: '👴', speak: 'ঠ-এ ঠাকুরদাদার শুকনো গাল' },
    { char: 'ড', word: 'ডুলি চড়ে বউ যায়', icon: '🎎', speak: 'ড-এ ডুলি চড়ে বউ যায়' },
    { char: 'ঢ', word: 'ঢোল বাজিয়ে ঢুলি যায়', icon: '🥁', speak: 'ঢ-এ ঢোল বাজিয়ে ঢুলি যায়' },
    { char: 'ণ', word: 'মূর্ধন্য ণ থাকে নাকের পরে', icon: '👃', speak: 'মূর্ধন্য ণ থাকে নাকের পরে' },
    { char: 'ত', word: 'তিমি আপন শিকার ধরে', icon: '🐋', speak: 'ত-এ তিমি আপন শিকার ধরে' },
    { char: 'থ', word: 'থালা ভরা আছে মিঠাই', icon: '🍬', speak: 'থ-এ থালা ভরা আছে মিঠাই' },
    { char: 'দ', word: 'দোয়াত আছে কালি নাই', icon: '🖋️', speak: 'দ-এ দোয়াত আছে কালি নাই' },
    { char: 'ধ', word: 'ধোপা কেমন কাপড় কাচে', icon: '👕', speak: 'ধ-এ ধোপা কেমন কাপড় কাচে' },
    { char: 'ন', word: 'নৌকা চলে নদীর বুকে', icon: '⛵', speak: 'দন্ত্য ন-এ নৌকা চলে নদীর বুকে' },
    { char: 'প', word: 'পাখির বাসা হাওয়ায় নড়ে', icon: '🪺', speak: 'প-এ পাখির বাসা হাওয়ায় নড়ে' },
    { char: 'ফ', word: 'ফোয়ারা হতে জল পড়ে', icon: '⛲', speak: 'ফ-এ ফোয়ারা হতে জল পড়ে' },
    { char: 'ব', word: 'বুলবুলিটির মুখটি কালো', icon: '🐦', speak: 'ব-এ বুলবুলিটির মুখটি কালো' },
    { char: 'ভ', word: 'ভালুক জানে নাচতে ভালো', icon: '🐻', speak: 'ভ-এ ভালুক জানে নাচতে ভালো' },
    { char: 'ম', word: 'ময়ূর নাচে পেখম ধরে', icon: '🦚', speak: 'ম-এ ময়ূর নাচে পেখম ধরে' },
    { char: 'য', word: 'যাঁতা ঘোরে হাতের জোরে', icon: '🎡', speak: 'অন্তঃস্থ য-এ যাঁতা ঘোরে হাতের জোরে' },
    { char: 'র', word: 'রাজহাঁসটির গলা সরু', icon: '🦢', speak: 'র-এ রাজহাঁসটির গলা সরু' },
    { char: 'ল', word: 'লাঠির চোটে পালায় গরু', icon: '🦯', speak: 'ল-এ লাঠির চোটে পালায় গরু' },
    { char: 'শ', word: 'শকুন পাখি আকাশে ওড়ে', icon: '🦅', speak: 'তালব্য শ-এ শকুন পাখি আকাশে ওড়ে' },
    { char: 'ষ', word: 'ষাঁড় ছুটেছে পুকুর পাড়ে', icon: '🐂', speak: 'মূর্ধন্য ষ-এ ষাঁড় ছুটেছে পুকুর পাড়ে' },
    { char: 'স', word: 'সিংহ মামা কেশর দোলায়', icon: '🦁', speak: 'স-এ সিংহ মামা কেশর দোলায়' },
    { char: 'হ', word: 'হাসি মুখটি দেখতে বেশ', icon: '😊', speak: 'হ-এ হাসি মুখটি দেখতে বেশ' },
    { char: 'ড়', word: 'গাড়ি চলে ঝমঝমিয়ে', icon: '🚗', speak: 'ড-এ শূন্য ড়, গাড়ি চলে ঝমঝমিয়ে' },
    { char: 'ঢ়', word: 'আষাঢ় মাসে বৃষ্টি ঝরে', icon: '🌧️', speak: 'ঢ-এ শূন্য ঢ়, আষাঢ় মাসে বৃষ্টি ঝরে' },
    { char: 'য়', word: 'ময়না পাখি মিষ্টি ডাকে', icon: '🦜', speak: 'অন্তঃস্থ য়, ময়না পাখি মিষ্টি ডাকে' },
    { char: 'ৎ', word: 'মৎস্য সাঁতার কাটে জলে', icon: '🐟', speak: 'খণ্ড ত-এ মৎস্য সাঁতার কাটে জলে' },
    { char: 'ং', word: 'বাংলা ভাষা সবার প্রিয়', icon: '📚', speak: 'অনুস্বার, বাংলা ভাষা সবার প্রিয়' },
    { char: 'ঃ', word: 'দুঃখ ভুলে হাসো সবাই', icon: '🌈', speak: 'বিসর্গ, দুঃখ ভুলে হাসো সবাই' },
    { char: 'ঁ', word: 'চাঁদ উঠেছে নীল আকাশে', icon: '🌕', speak: 'চন্দ্রবিন্দু, চাঁদ উঠেছে নীল আকাশে' }
  ];

  /* --------------------------------------------------------------------------
   * Hindi Varnamala (Swar 13 + Vyanjan 33)
   * -------------------------------------------------------------------------- */
  const hindiSwar = [
    { char: 'अ', word: 'अनार मीठा लाल', icon: '🍎', speak: 'अ से अनार, मीठा लाल' },
    { char: 'आ', word: 'आम फलों का राजा', icon: '🥭', speak: 'आ से आम, फलों का राजा' },
    { char: 'इ', word: 'इमली खट्टी मीठी', icon: '🌿', speak: 'छोटी इ से इमली, खट्टी मीठी' },
    { char: 'ई', word: 'ईख खेत में खड़ी', icon: '🎋', speak: 'बड़ी ई से ईख, खेत में खड़ी' },
    { char: 'उ', word: 'उल्लू रात को जागे', icon: '🦉', speak: 'छोटे उ से उल्लू, रात को जागे' },
    { char: 'ऊ', word: 'ऊन गरम स्वेटर', icon: '🧶', speak: 'बड़े ऊ से ऊन, गरम स्वेटर' },
    { char: 'ऋ', word: 'ऋषि करते ध्यान', icon: '🧘', speak: 'ऋ से ऋषि, करते ध्यान' },
    { char: 'ए', word: 'एड़ी कदम मिलाए', icon: '🦶', speak: 'ए से एड़ी, कदम मिलाए' },
    { char: 'ऐ', word: 'ऐनक दादाजी की', icon: '👓', speak: 'ऐ से ऐनक, दादाजी की' },
    { char: 'ओ', word: 'ओखली कूटो मसाला', icon: '🥣', speak: 'ओ से ओखली, कूटो मसाला' },
    { char: 'औ', word: 'औरत ममता की मूरत', icon: '👩', speak: 'औ से औरत, सबसे प्यारी' },
    { char: 'अं', word: 'अंगूर गुच्छे में मीठे', icon: '🍇', speak: 'अं से अंगूर, गुच्छे में मीठे' },
    { char: 'अः', word: 'अः माने प्रातः काल', icon: '🌅', speak: 'अः खाली, बोलो प्रातः काल नमस्कार' }
  ];

  const hindiVyanjan = [
    { char: 'क', word: 'कबूतर उड़ता जाए', icon: '🕊️', speak: 'क से कबूतर, उड़ता जाए' },
    { char: 'ख', word: 'खरगोश दौड़ लगाए', icon: '🐇', speak: 'ख से खरगोश, दौड़ लगाए' },
    { char: 'ग', word: 'गमला फूल खिलाए', icon: '🪴', speak: 'ग से गमला, फूल खिलाए' },
    { char: 'घ', word: 'घड़ी समय बताए', icon: '⏰', speak: 'घ से घड़ी, समय बताए' },
    { char: 'ङ', word: 'ङ अक्षर खाली है', icon: '✨', speak: 'ङ खाली है, बजाओ ताली' },
    { char: 'च', word: 'चमचा खाना खिलाए', icon: '🥄', speak: 'च से चमचा, खाना खिलाए' },
    { char: 'छ', word: 'छतरी बारिश रोके', icon: '☂️', speak: 'छ से छतरी, बारिश रोके' },
    { char: 'ज', word: 'जहाज पानी में चले', icon: '🚢', speak: 'ज से जहाज, पानी में चले' },
    { char: 'झ', word: 'झंडा सबसे प्यारा', icon: '🚩', speak: 'झ से झंडा, सबसे प्यारा' },
    { char: 'ञ', word: 'ञ अक्षर खाली है', icon: '🌟', speak: 'ञ खाली है, सब गाओ मिलकर' },
    { char: 'ट', word: 'टमाटर लाल गोल', icon: '🍅', speak: 'ट से टमाटर, लाल गोल' },
    { char: 'ठ', word: 'ठठेरा बर्तन बनाए', icon: '🥣', speak: 'ठ से ठठेरा, बर्तन बनाए' },
    { char: 'ड', word: 'डमरू बाजे डम डम', icon: '🥁', speak: 'ड से डमरू, बाजे डम डम' },
    { char: 'ढ', word: 'ढोलक बाजे ढम ढम', icon: '🪘', speak: 'ढ से ढोलक, बाजे ढम ढम' },
    { char: 'ण', word: 'ण से बने प्रणाम', icon: '🙏', speak: 'ण खाली है, सबको प्रणाम' },
    { char: 'त', word: 'तरबूज मीठा रसीला', icon: '🍉', speak: 'त से तरबूज, मीठा रसीला' },
    { char: 'थ', word: 'थाली में लड्डू मीठे', icon: '🍽️', speak: 'थ से थाली, भोजन सजाए' },
    { char: 'द', word: 'दवात में नीली स्याही', icon: '🖋️', speak: 'द से दवात, सुंदर लिखें' },
    { char: 'ध', word: 'धनुष बाण की शान', icon: '🏹', speak: 'ध से धनुष, वीर चलाए' },
    { char: 'न', word: 'नल से आता पानी', icon: '🚰', speak: 'न से नल, बचाओ पानी' },
    { char: 'प', word: 'पतंग आकाश में उड़े', icon: '🪁', speak: 'प से पतंग, आकाश में उड़े' },
    { char: 'फ', word: 'फल खाओ सेहत बनाओ', icon: '🍓', speak: 'फ से फल, रोज़ खाओ फल' },
    { char: 'ब', word: 'बतख तैरे पानी में', icon: '🦆', speak: 'ब से बतख, तैरे पानी में' },
    { char: 'भ', word: 'भालू नाचे छम छम', icon: '🐻', speak: 'भ से भालू, नाचे छम छम' },
    { char: 'म', word: 'मछली जल की रानी', icon: '🐟', speak: 'म से मछली, जल की रानी' },
    { char: 'य', word: 'यज्ञ से उठे धुआँ', icon: '🔥', speak: 'य से यज्ञ, शुभ हो सारा जग' },
    { char: 'र', word: 'रथ चले तेज़ रफ़्तार', icon: '🛞', speak: 'र से रथ, तेज़ चले रथ' },
    { char: 'ल', word: 'लट्टू घूमे गोल गोल', icon: '🌀', speak: 'ल से लट्टू, घूमे गोल गोल' },
    { char: 'व', word: 'वन में हरियाली छाई', icon: '🌳', speak: 'व से वन, हरा भरा मन' },
    { char: 'श', word: 'शेर जंगल का राजा', icon: '🦁', speak: 'श से शेर, जंगल का राजा' },
    { char: 'ष', word: 'षट्कोण के छह कोने', icon: '⬡', speak: 'ष से षट्कोण, छह सुंदर कोने' },
    { char: 'स', word: 'सूरज दे उजाला', icon: '☀️', speak: 'स से सूरज, रोशनी फैलाए' },
    { char: 'ह', word: 'हाथी सबसे बड़ा साथी', icon: '🐘', speak: 'ह से हाथी, सबसे बड़ा साथी' }
  ];

  /* --------------------------------------------------------------------------
   * Complete English Phonics A–Z (Full crisp natural phrase per card)
   * -------------------------------------------------------------------------- */
  const englishPhonics = [
    { char: 'A', word: 'Apple - crunchy and red!', icon: '🍎', speak: 'A for Apple - crunchy and red!' },
    { char: 'B', word: 'Ball - bounce it high!', icon: '⚽', speak: 'B for Ball - bounce it high!' },
    { char: 'C', word: 'Cat - says meow meow!', icon: '🐱', speak: 'C for Cat - says meow meow!' },
    { char: 'D', word: 'Dog - loyal and friendly!', icon: '🐶', speak: 'D for Dog - loyal and friendly!' },
    { char: 'E', word: 'Elephant - big and gentle!', icon: '🐘', speak: 'E for Elephant - big and gentle!' },
    { char: 'F', word: 'Fish - swims in the blue sea!', icon: '🐟', speak: 'F for Fish - swims in the blue sea!' },
    { char: 'G', word: 'Grapes - sweet little bunch!', icon: '🍇', speak: 'G for Grapes - sweet little bunch!' },
    { char: 'H', word: 'Horse - runs super fast!', icon: '🐎', speak: 'H for Horse - runs super fast!' },
    { char: 'I', word: 'Ice Cream - cool and yummy!', icon: '🍦', speak: 'I for Ice Cream - cool and yummy!' },
    { char: 'J', word: 'Juice - fresh and healthy!', icon: '🧃', speak: 'J for Juice - fresh and healthy!' },
    { char: 'K', word: 'Kite - flies in the sky!', icon: '🪁', speak: 'K for Kite - flies in the sky!' },
    { char: 'L', word: 'Lion - king of the jungle!', icon: '🦁', speak: 'L for Lion - king of the jungle!' },
    { char: 'M', word: 'Mango - sweet king of fruits!', icon: '🥭', speak: 'M for Mango - sweet king of fruits!' },
    { char: 'N', word: 'Nest - cozy bird home!', icon: '🪺', speak: 'N for Nest - cozy bird home!' },
    { char: 'O', word: 'Orange - full of vitamin C!', icon: '🍊', speak: 'O for Orange - full of vitamin C!' },
    { char: 'P', word: 'Peacock - dances in the rain!', icon: '🦚', speak: 'P for Peacock - dances in the rain!' },
    { char: 'Q', word: 'Queen - wears a gold crown!', icon: '👑', speak: 'Q for Queen - wears a gold crown!' },
    { char: 'R', word: 'Rainbow - seven bright colors!', icon: '🌈', speak: 'R for Rainbow - seven bright colors!' },
    { char: 'S', word: 'Sun - gives warm light!', icon: '☀️', speak: 'S for Sun - gives warm light!' },
    { char: 'T', word: 'Tiger - brave and striped!', icon: '🐅', speak: 'T for Tiger - brave and striped!' },
    { char: 'U', word: 'Umbrella - stops the rain!', icon: '☂️', speak: 'U for Umbrella - stops the rain!' },
    { char: 'V', word: 'Violin - plays sweet music!', icon: '🎻', speak: 'V for Violin - plays sweet music!' },
    { char: 'W', word: 'Watermelon - juicy and sweet!', icon: '🍉', speak: 'W for Watermelon - juicy and sweet!' },
    { char: 'X', word: 'Xylophone - musical bars!', icon: '🎼', speak: 'X for Xylophone - musical bars!' },
    { char: 'Y', word: 'Yak - lives on snowy hills!', icon: '🐂', speak: 'Y for Yak - lives on snowy hills!' },
    { char: 'Z', word: 'Zebra - black and white stripes!', icon: '🦓', speak: 'Z for Zebra - black and white stripes!' }
  ];

  /* --------------------------------------------------------------------------
   * MASSIVE CONTENT EXPANSION: 26–30 Items Per Category (Strict Single-Lang Cards!)
   * -------------------------------------------------------------------------- */
  const animalsList = [
    { icon: '🦁', en: 'Lion', bn: 'সিংহ', hi: 'शेर', speakEn: 'Lion, the brave king of the jungle!', speakBn: 'সিংহ, বনের রাজা, জোরে গর্জন করে!', speakHi: 'शेर, जंगल का राजा, ज़ोर से दहाड़ता है!' },
    { icon: '🐅', en: 'Tiger', bn: 'বাঘ', hi: 'बाघ', speakEn: 'Tiger, the national animal of India!', speakBn: 'বাঘ, ভারতের জাতীয় পশু রয়্যাল বেঙ্গল টাইগার!', speakHi: 'बाघ, भारत का राष्ट्रीय पशु है!' },
    { icon: '🐘', en: 'Elephant', bn: 'হাতি', hi: 'हाथी', speakEn: 'Elephant, biggest land animal with a long trunk!', speakBn: 'হাতি, লম্বা শুঁড়ওয়ালা সবচেয়ে বড় স্থলচর প্রাণী!', speakHi: 'हाथी, लंबी सूंड वाला सबसे बड़ा जानवर!' },
    { icon: '🦒', en: 'Giraffe', bn: 'জিরাফ', hi: 'जिराफ़', speakEn: 'Giraffe, tallest animal with a very long neck!', speakBn: 'জিরাফ, লম্বা গলাওয়ালা সবচেয়ে উঁচু প্রাণী!', speakHi: 'जिराफ़, सबसे ऊँचा और लंबी गर्दन वाला जानवर!' },
    { icon: '🦓', en: 'Zebra', bn: 'জেব্রা', hi: 'ज़ेब्रा', speakEn: 'Zebra, has black and white stripes!', speakBn: 'জেব্রা, গায়ে সাদা কালো ডোরাকাটা দাগ!', speakHi: 'ज़ेब्रा, शरीर पर काली सफ़ेद धारियाँ!' },
    { icon: '🦘', en: 'Kangaroo', bn: 'ক্যাঙ্গারু', hi: 'कंगारू', speakEn: 'Kangaroo, hops high with a baby in its pouch!', speakBn: 'ক্যাঙ্গারু, পেটের থলিতে বাচ্চা নিয়ে লাফায়!', speakHi: 'कंगारू, थैली में बच्चा लेकर उछलता है!' },
    { icon: '🐻', en: 'Bear', bn: 'ভালুক', hi: 'भालू', speakEn: 'Bear, furry forest friend that loves honey!', speakBn: 'ভালুক, লোমশ শরীর আর মধু খেতে ভালোবাসে!', speakHi: 'भालू, शहद का बहुत शौक़ीन है!' },
    { icon: '🦊', en: 'Fox', bn: 'শিয়াল', hi: 'लोमड़ी', speakEn: 'Fox, clever animal with a bushy tail!', speakBn: 'শিয়াল, খুব চালাক আর ঝোপালো লেজওয়ালা!', speakHi: 'लोमड़ी, बहुत चतुर और प्यारी पूंछ वाली!' },
    { icon: '🐺', en: 'Wolf', bn: 'নেকড়ে', hi: 'भेड़िया', speakEn: 'Wolf, lives in packs and howls at the moon!', speakBn: 'নেকড়ে, দল বেঁধে থাকে আর চাঁদের দিকে ডাকে!', speakHi: 'भेड़िया, झुंड में रहने वाला बहादुर जानवर!' },
    { icon: '🦌', en: 'Deer', bn: 'হরিণ', hi: 'हिरण', speakEn: 'Deer, runs gracefully through green forests!', speakBn: 'হরিণ, খুব সুন্দর আর দ্রুত দৌড়াতে পারে!', speakHi: 'हिरण, जंगल में बहुत तेज़ दौड़ता है!' },
    { icon: '🐇', en: 'Rabbit', bn: 'খরগোশ', hi: 'खरगोश', speakEn: 'Rabbit, hops softly and loves carrots!', speakBn: 'খরগোশ, লাফিয়ে চলে আর গাজর খায়!', speakHi: 'खरगोश, मुलायम और गाजर खाने वाला!' },
    { icon: '🐒', en: 'Monkey', bn: 'বানর', hi: 'बंदर', speakEn: 'Monkey, swings on trees and loves bananas!', speakBn: 'বানর, গাছে লাফায় আর কলা খায়!', speakHi: 'बंदर, पेड़ पर कूदता है और केला खाता है!' },
    { icon: '🐼', en: 'Panda', bn: 'পান্ডা', hi: 'पांडा', speakEn: 'Panda, cute black and white bear eating bamboo!', speakBn: 'পান্ডা, বাঁশ খেতে ভালোবাসে সাদা কালো ভালুক!', speakHi: 'पांडा, बाँस खाने वाला प्यारा भालू!' },
    { icon: '🐨', en: 'Koala', bn: 'কোয়ালা', hi: 'कोआला', speakEn: 'Koala, sleeps peacefully on eucalyptus trees!', speakBn: 'কোয়ালা, গাছের ডালে ঘুমোতে ভালোবাসে!', speakHi: 'कोआला, पेड़ पर आराम करने वाला प्यारा जीव!' },
    { icon: '🦛', en: 'Hippo', bn: 'জলহস্তী', hi: 'दरियाई घोड़ा', speakEn: 'Hippopotamus, stays cool inside rivers!', speakBn: 'জলহস্তী, বেশিরভাগ সময় জলে থাকে!', speakHi: 'दरियाई घोड़ा, नदी के पानी में ठंडा रहता है!' },
    { icon: '🦏', en: 'Rhino', bn: 'গণ্ডার', hi: 'गैंडा', speakEn: 'Rhinoceros, strong animal with a horn on its nose!', speakBn: 'গণ্ডার, নাকের ওপর শক্ত খড়্গ আছে!', speakHi: 'गैंडा, नाक पर मज़बूत सींग वाला!' },
    { icon: '🐊', en: 'Crocodile', bn: 'কুমির', hi: 'मगरमच्छ', speakEn: 'Crocodile, lives in rivers with strong jaws!', speakBn: 'কুমির, নদীতে থাকে আর খুব শক্ত চোয়াল!', speakHi: 'मगरमच्छ, नदी में रहने वाला मज़बूत जीव!' },
    { icon: '🐆', en: 'Leopard', bn: 'চিতাবাঘ', hi: 'तेंदुआ', speakEn: 'Leopard, fast spotted cat climbing trees!', speakBn: 'চিতাবাঘ, গায়ে ছোপ ছোপ দাগ আর গাছে চড়তে পারে!', speakHi: 'तेंदुआ, तेज़ और धब्बों वाला!' },
    { icon: '🐪', en: 'Camel', bn: 'উট', hi: 'ऊँट', speakEn: 'Camel, the ship of the desert!', speakBn: 'উট, মরুভূমির জাহাজ বলা হয়!', speakHi: 'ऊँट, रेगिस्तान का जहाज़ कहलाता है!' },
    { icon: '🐎', en: 'Horse', bn: 'ঘোড়া', hi: 'घोड़ा', speakEn: 'Horse, gallops fast and loves open fields!', speakBn: 'ঘোড়া, খুব দ্রুত দৌড়াতে পারে!', speakHi: 'घोड़ा, हवा से भी तेज़ दौड़ता है!' },
    { icon: '🐄', en: 'Cow', bn: 'গরু', hi: 'गाय', speakEn: 'Cow, says moo and gives us milk!', speakBn: 'গরু, হাম্বা ডাকে, আমাদের দুধ দেয়!', speakHi: 'गाय, हमें पौष्टिक दूध देती है!' },
    { icon: '🐐', en: 'Goat', bn: 'ছাগল', hi: 'बकरी', speakEn: 'Goat, climbs hills and loves green leaves!', speakBn: 'ছাগল, সবুজ পাতা খেতে ভালোবাসে!', speakHi: 'बकरी, हरी पत्तियाँ खाती है!' },
    { icon: '🐑', en: 'Sheep', bn: 'ভেড়া', hi: 'भेड़', speakEn: 'Sheep, gives us warm soft wool!', speakBn: 'ভেড়া, আমাদের গরম পশম দেয়!', speakHi: 'भेड़, हमें गरम ऊन देती है!' },
    { icon: '🐕', en: 'Dog', bn: 'কুকুর', hi: 'कुत्ता', speakEn: 'Dog, loyal friend that says woof woof!', speakBn: 'কুকুর, আমাদের বিশ্বস্ত বন্ধু!', speakHi: 'कुत्ता, सबसे वफ़ादार दोस्त है!' },
    { icon: '🐈', en: 'Cat', bn: 'বিড়াল', hi: 'बिल्ली', speakEn: 'Cat, soft paws and says meow meow!', speakBn: 'বিড়াল, মিঁউ মিঁউ ডাকে, খুব আদুরে!', speakHi: 'बिल्ली, म्याऊँ म्याऊँ करती है!' },
    { icon: '🐖', en: 'Pig', bn: 'শূকর', hi: 'सुअर', speakEn: 'Pig, pink farm animal that says oink!', speakBn: 'শূকর, খামারের একটি প্রাণী!', speakHi: 'सुअर, खेत में रहने वाला जानवर!' },
    { icon: '🐬', en: 'Dolphin', bn: 'ডলফিন', hi: 'डॉल्फिन', speakEn: 'Dolphin, super smart friend of the ocean!', speakBn: 'ডলফিন, খুব বুদ্ধিমান জলজ প্রাণী!', speakHi: 'डॉल्फिन, बहुत समझदार समुद्री जीव!' },
    { icon: '🐋', en: 'Whale', bn: 'তিমি', hi: 'व्हेल', speakEn: 'Whale, largest animal in the whole world!', speakBn: 'তিমি, পৃথিবীর সবচেয়ে বড় প্রাণী!', speakHi: 'व्हेल, दुनिया का सबसे बड़ा जीव!' },
    { icon: '🐙', en: 'Octopus', bn: 'অক্টোপাস', hi: 'ऑक्टोपस', speakEn: 'Octopus, sea animal with eight clever arms!', speakBn: 'অক্টোপাস, আটটি শুঁড়ওয়ালা সাগরের প্রাণী!', speakHi: 'ऑक्टोपस, आठ भुजाओं वाला समुद्री जीव!' },
    { icon: '🐢', en: 'Turtle', bn: 'কচ্ছপ', hi: 'कछुआ', speakEn: 'Turtle, carries its safe shell home everywhere!', speakBn: 'কচ্ছপ, পিঠে শক্ত খোলস নিয়ে ধীরে চলে!', speakHi: 'कछुआ, अपनी पीठ पर घर लेकर चलता है!' }
  ];

  const fruitsVegList = [
    { icon: '🥭', en: 'Mango', bn: 'আম', hi: 'आम', speakEn: 'Mango, sweet golden king of fruits!', speakBn: 'আম, মিষ্টি ফলের রাজা!', speakHi: 'आम, मीठा फलों का राजा!' },
    { icon: '🍎', en: 'Apple', bn: 'আপেল', hi: 'सेब', speakEn: 'Apple, red and crunchy every day!', speakBn: 'আপেল, লাল টুকটুকে, শরীর ভালো রাখে!', speakHi: 'सेब, लाल और मीठा, सेहत बनाए!' },
    { icon: '🍌', en: 'Banana', bn: 'কলা', hi: 'केला', speakEn: 'Banana, gives quick energy to play!', speakBn: 'কলা, হলুদ আর নরম, শক্তি দেয়!', speakHi: 'केला, तुरंत ताकत देता है!' },
    { icon: '🍇', en: 'Grapes', bn: 'আঙুর', hi: 'अंगूर', speakEn: 'Grapes, tiny sweet pearls in a bunch!', speakBn: 'আঙুর, থোকায় থোকায় মিষ্টি ফল!', speakHi: 'अंगूर, गुच्छे में मीठे दाने!' },
    { icon: '🍉', en: 'Watermelon', bn: 'তরমুজ', hi: 'तरबूज', speakEn: 'Watermelon, cool and juicy in summer!', speakBn: 'তরমুজ, গরমে ঠান্ডা আর রসালো ফল!', speakHi: 'तरबूज, गर्मी में ठंडा और रसीला!' },
    { icon: '🍈', en: 'Guava', bn: 'পেয়ারা', hi: 'अमरूद', speakEn: 'Guava, green outside and crisp inside!', speakBn: 'পেয়ারা, ভিটামিন সি-তে ভরপুর ফল!', speakHi: 'अमरूद, हरा और सेहतमंद फल!' },
    { icon: '🍊', en: 'Orange', bn: 'কমলালেবু', hi: 'संतरा', speakEn: 'Orange, tangy and full of vitamin C!', speakBn: 'কমলালেবু, টক-মিষ্টি রসালো ফল!', speakHi: 'संतरा, विटामिन सी से भरपूर!' },
    { icon: '🍍', en: 'Pineapple', bn: 'আনারস', hi: 'अनानास', speakEn: 'Pineapple, wears a spiky green crown!', speakBn: 'আনারস, মাথায় সবুজ মুকুট পরা ফল!', speakHi: 'अनानास, मीठा खट्टा रसीला फल!' },
    { icon: '🍓', en: 'Strawberry', bn: 'স্ট্রবেরি', hi: 'स्ट्रॉबेरी', speakEn: 'Strawberry, bright red and super yummy!', speakBn: 'স্ট্রবেরি, লাল রঙের খুব সুন্দর ফল!', speakHi: 'स्ट्रॉबेरी, लाल और बहुत स्वादिष्ट!' },
    { icon: '🥭', en: 'Papaya', bn: 'পেঁপে', hi: 'पपीता', speakEn: 'Papaya, soft orange fruit good for tummy!', speakBn: 'পেঁপে, হজমের জন্য খুব উপকারী!', speakHi: 'पपीता, पेट के लिए बहुत अच्छा फल!' },
    { icon: '🍎', en: 'Pomegranate', bn: 'বেদানা', hi: 'अनार', speakEn: 'Pomegranate, packed with ruby red seeds!', speakBn: 'বেদানা, লাল দানায় ভরা পুষ্টিকর ফল!', speakHi: 'अनार, लाल दानों से भरा फल!' },
    { icon: '🍐', en: 'Pear', bn: 'নাশপাতি', hi: 'नाशपाती', speakEn: 'Pear, sweet green bell-shaped fruit!', speakBn: 'নাশপাতি, হালকা মিষ্টি রসালো ফল!', speakHi: 'नाशपाती, मीठा और कुरकुरा फल!' },
    { icon: '🍑', en: 'Peach', bn: 'পিচ ফল', hi: 'आड़ू', speakEn: 'Peach, fuzzy soft summer delight!', speakBn: 'পিচ ফল, নরম আর মিষ্টি স্বাদ!', speakHi: 'आड़ू, मुलायम और मीठा फल!' },
    { icon: '🍒', en: 'Cherry', bn: 'চেরি', hi: 'चेरी', speakEn: 'Cherry, tiny bright red twin berries!', speakBn: 'চেরি, ছোট ছোট লাল মিষ্টি ফল!', speakHi: 'चेरी, छोटी लाल चमकदार चेरी!' },
    { icon: '🥥', en: 'Coconut', bn: 'নারকেল', hi: 'नारियल', speakEn: 'Coconut, sweet water inside a hard shell!', speakBn: 'নারকেল, ভেতরে মিষ্টি ডাবের জল!', speakHi: 'नारियल, अंदर मीठा ठंडा पानी!' },
    { icon: '🍋', en: 'Lemon', bn: 'লেবু', hi: 'नींबू', speakEn: 'Lemon, sour yellow fruit for fresh drink!', speakBn: 'লেবু, গরমে শরবতের সেরা ফল!', speakHi: 'नींबू, खट्टा और ताज़गी भरा!' },
    { icon: '🥝', en: 'Kiwi', bn: 'কিউই', hi: 'कीवी', speakEn: 'Kiwi, fuzzy brown outside and bright green inside!', speakBn: 'কিউই, ভেতরে সবুজ আর খুব পুষ্টিকর!', speakHi: 'कीवी, हरा और विटामिन से भरपूर!' },
    { icon: '🫐', en: 'Blueberry', bn: 'ব্লুবেরি', hi: 'ब्लूबेरी', speakEn: 'Blueberry, tiny blue berries good for brain!', speakBn: 'ব্লুবেরি, মস্তিষ্কের জন্য খুব উপকারী!', speakHi: 'ब्लूबेरी, दिमाग़ के लिए फायदेमंद!' },
    { icon: '🥑', en: 'Avocado', bn: 'অ্যাভোকাডো', hi: 'एवोकाडो', speakEn: 'Avocado, creamy green super fruit!', speakBn: 'অ্যাভোকাডো, নরম সবুজ পুষ্টিকর ফল!', speakHi: 'एवोकाडो, मलाईदार और पौष्टिक!' },
    { icon: '🫒', en: 'Olive', bn: 'জলপাই', hi: 'जैतून', speakEn: 'Olive, small green fruit full of good oil!', speakBn: 'জলপাই, টক-মিষ্টি আচারের ফল!', speakHi: 'जैतून, छोटे हरे सेहतमंद फल!' },
    { icon: '🥕', en: 'Carrot', bn: 'গাজর', hi: 'गाजर', speakEn: 'Carrot, orange veggie great for your eyes!', speakBn: 'গাজর, চোখের জ্যোতি বাড়ায়!', speakHi: 'गाजर, आँखों के लिए बहुत अच्छी!' },
    { icon: '🥔', en: 'Potato', bn: 'আলু', hi: 'आलू', speakEn: 'Potato, favorite golden vegetable everywhere!', speakBn: 'আলু, সবার প্রিয় সবজি!', speakHi: 'आलू, सबका प्यारा और ताकतवर!' },
    { icon: '🍅', en: 'Tomato', bn: 'টমেটো', hi: 'टमाटर', speakEn: 'Tomato, juicy red fruit eaten as veggie!', speakBn: 'টমেটো, লাল টুকটুকে রসালো সবজি!', speakHi: 'टमाटर, लाल गोल रसीला टमाटर!' },
    { icon: '🍆', en: 'Brinjal', bn: 'বেগুন', hi: 'बैंगन', speakEn: 'Brinjal, shiny purple king of vegetables!', speakBn: 'বেগুন, বেগুনি রঙের চমৎকার সবজি!', speakHi: 'बैंगन, बैंगनी सब्ज़ियों का राजा!' },
    { icon: '🧅', en: 'Onion', bn: 'পেঁয়াজ', hi: 'प्याज', speakEn: 'Onion, layered veggie in every kitchen!', speakBn: 'পেঁয়াজ, রান্নায় স্বাদ বাড়ায়!', speakHi: 'प्याज, खाने का स्वाद बढ़ाता है!' },
    { icon: '🥦', en: 'Broccoli', bn: 'ব্রকলি', hi: 'ब्रोकोली', speakEn: 'Broccoli, looks like a tiny green tree!', speakBn: 'ব্রকলি, দেখতে ছোট্ট সবুজ গাছের মতো!', speakHi: 'ब्रोकोली, छोटे हरे पेड़ जैसी सब्ज़ी!' },
    { icon: '🌽', en: 'Corn', bn: 'ভুট্টা', hi: 'मक्का', speakEn: 'Corn, golden kernels that make popcorn!', speakBn: 'ভুট্টা, সোনালি দানায় পপকর্ন হয়!', speakHi: 'मक्का, जिससे बनता है पॉपकॉर्न!' },
    { icon: '🌶️', en: 'Chili', bn: 'লঙ্কা', hi: 'मिर्च', speakEn: 'Chili, spicy little red or green pepper!', speakBn: 'লঙ্কা, ঝাল ঝাল সবজি!', speakHi: 'मिर्च, तीखी हरी और लाल मिर्च!' },
    { icon: '🎃', en: 'Pumpkin', bn: 'কুমড়ো', hi: 'कद्दू', speakEn: 'Pumpkin, big round orange vegetable!', speakBn: 'কুমড়ো, বড় গোল কমলা রঙের সবজি!', speakHi: 'कद्दू, बड़ा गोल नारंगी कद्दू!' },
    { icon: '🥒', en: 'Cucumber', bn: 'শসা', hi: 'खीरा', speakEn: 'Cucumber, cool crunchy green salad veggie!', speakBn: 'শসা, গরমে খুব ঠান্ডা আর উপকারী!', speakHi: 'खीरा, गर्मी में ठंडा और ताज़ा!' }
  ];

  const birdsInsectsList = [
    { icon: '🦚', en: 'Peacock', bn: 'ময়ূর', hi: 'मोर', speakEn: 'Peacock, dances beautifully in the rain!', speakBn: 'ময়ূর, ভারতের জাতীয় পাখি, বৃষ্টিতে নাচে!', speakHi: 'मोर, भारत का राष्ट्रीय पक्षी!' },
    { icon: '🦅', en: 'Eagle', bn: 'ঈগল', hi: 'गरुड़', speakEn: 'Eagle, soars high with sharp eyes!', speakBn: 'ঈগল, উঁচু আকাশে ওড়ে তীক্ষ্ণ চোখে!', speakHi: 'गरुड़, ऊँचे आसमान में उड़ता है!' },
    { icon: '🦉', en: 'Owl', bn: 'প্যাঁচা', hi: 'उल्लू', speakEn: 'Owl, wise bird awake at night!', speakBn: 'প্যাঁচা, রাতের বেলা জেগে থাকে!', speakHi: 'उल्लू, रात में जागने वाला पक्षी!' },
    { icon: '🦜', en: 'Parrot', bn: 'টিয়া পাখি', hi: 'तोता', speakEn: 'Parrot, bright green bird that copies words!', speakBn: 'টিয়া পাখি, মানুষের মতো কথা বলতে পারে!', speakHi: 'तोता, हरा प्यारा बातूनी पक्षी!' },
    { icon: '🐦', en: 'Sparrow', bn: 'চড়ুই', hi: 'गौरैया', speakEn: 'Sparrow, tiny cheerful chirp near homes!', speakBn: 'চড়ুই, ঘরের পাশে কিচিরমিচির করে!', speakHi: 'गौरैया, छोटी प्यारी चिड़िया!' },
    { icon: '🐦‍⬛', en: 'Crow', bn: 'কাক', hi: 'कौआ', speakEn: 'Crow, clever black bird that says caw caw!', speakBn: 'কাক, খুব বুদ্ধিমান পাখি, কা কা ডাকে!', speakHi: 'कौआ, चतुर काला पक्षी!' },
    { icon: '🕊️', en: 'Pigeon', bn: 'পায়রা', hi: 'कबूतर', speakEn: 'Pigeon, peaceful bird that coos softly!', speakBn: 'পায়রা, শান্তির প্রতীক সুন্দর পাখি!', speakHi: 'कबूतर, शांति का प्यारा पक्षी!' },
    { icon: '🦆', en: 'Duck', bn: 'হাঁস', hi: 'बत्तख', speakEn: 'Duck, swims and says quack quack!', speakBn: 'হাঁস, জলে সাঁতার কাটে, প্যাক প্যাক ডাকে!', speakHi: 'बत्तख, पानी में तैरती है!' },
    { icon: '🦢', en: 'Swan', bn: 'রাজহাঁস', hi: 'हंस', speakEn: 'Swan, graceful white bird on calm lakes!', speakBn: 'রাজহাঁস, সাদা সুন্দর গলার পাখি!', speakHi: 'हंस, सफ़ेद और सुंदर पक्षी!' },
    { icon: '🦩', en: 'Flamingo', bn: 'ফ্লেমিঙ্গো', hi: 'राजहंस (फ़्लेमिंगो)', speakEn: 'Flamingo, tall pink bird standing on one leg!', speakBn: 'ফ্লেমিঙ্গো, গোলাপি রঙের লম্বা পাখি!', speakHi: 'फ़्लेमिंगो, गुलाबी सुंदर पक्षी!' },
    { icon: '🐧', en: 'Penguin', bn: 'পেঙ্গুইন', hi: 'पेंगुइन', speakEn: 'Penguin, cute icy bird that loves swimming!', speakBn: 'পেঙ্গুইন, বরফের দেশে থাকে, খুব ভালো সাঁতারু!', speakHi: 'पेंगुइन, बर्फ़ में रहने वाला पक्षी!' },
    { icon: '🐓', en: 'Rooster', bn: 'মোরগ', hi: 'मुर्गा', speakEn: 'Rooster, wakes us up every morning!', speakBn: 'মোরগ, ভোরে কুক্কুরুকু ডাকে!', speakHi: 'मुर्गा, सुबह हमें जगाता है!' },
    { icon: '🐔', en: 'Hen', bn: 'মুরগি', hi: 'मुर्गी', speakEn: 'Hen, farm bird that gives us eggs!', speakBn: 'মুরগি, আমাদের পুষ্টিকর ডিম দেয়!', speakHi: 'मुर्गी, हमें अंडे देती है!' },
    { icon: '🦃', en: 'Turkey', bn: 'টার্কি পাখি', hi: 'टर्की', speakEn: 'Turkey, big farm bird with fanned tail!', speakBn: 'টার্কি, বড় পেখমওয়ালা পাখি!', speakHi: 'टर्की, बड़ा सुंदर पक्षी!' },
    { icon: '🪶', en: 'Kingfisher', bn: 'মাছরাঙা', hi: 'किंगफ़िशर', speakEn: 'Kingfisher, dives fast to catch tiny fish!', speakBn: 'মাছরাঙা, রঙিন পালকের মাছ শিকারি পাখি!', speakHi: 'किंगफ़िशर, रंगीन तेज़ पक्षी!' },
    { icon: '🦇', en: 'Bat', bn: 'বাদুড়', hi: 'चमगादड़', speakEn: 'Bat, flies swiftly under the night sky!', speakBn: 'বাদুড়, রাতে আকাশে ওড়ে!', speakHi: 'चमगादड़, रात में उड़ने वाला जीव!' },
    { icon: '🦋', en: 'Butterfly', bn: 'প্রজাপতি', hi: 'तितली', speakEn: 'Butterfly, colorful wings sipping flower nectar!', speakBn: 'প্রজাপতি, রঙিন ডানায় ফুলে ফুলে ওড়ে!', speakHi: 'तितली, रंग-बिरंगे पंखों वाली रानी!' },
    { icon: '🐝', en: 'Honeybee', bn: 'মৌমাছি', hi: 'मधुमक्खी', speakEn: 'Honeybee, buzzes gently and makes sweet honey!', speakBn: 'মৌমাছি, ফুল থেকে মিষ্টি মধু বানায়!', speakHi: 'मधुमक्खी, मीठा शहद बनाती है!' },
    { icon: '🐜', en: 'Ant', bn: 'পিঁপড়ে', hi: 'चींटी', speakEn: 'Ant, tiny hardworking team builder!', speakBn: 'পিঁপড়ে, ছোট্ট হলেও খুব পরিশ্রমী!', speakHi: 'चींटी, छोटी मगर बहुत मेहनती!' },
    { icon: '🐞', en: 'Ladybug', bn: 'লেডিবাগ', hi: 'लेडीबग', speakEn: 'Ladybug, cute red beetle with black dots!', speakBn: 'লেডিবাগ, লাল রঙের কালো ফোঁটাওয়ালা পোকা!', speakHi: 'लेडीबग, लाल रंग का प्यारा कीट!' },
    { icon: '🦟', en: 'Mosquito', bn: 'মশা', hi: 'मच्छर', speakEn: 'Mosquito, tiny buzzing insect near water!', speakBn: 'মশা, ভনভন করে ওড়ে, দূরে থাকো!', speakHi: 'मच्छर, भिनभिनाने वाला कीट!' },
    { icon: '🦗', en: 'Grasshopper', bn: 'ঘাসফড়িং', hi: 'टिड्डा', speakEn: 'Grasshopper, jumps far across green grass!', speakBn: 'ঘাসফড়িং, সবুজ ঘাসে লাফিয়ে বেড়ায়!', speakHi: 'टिड्डा, हरी घास में ऊँचा कूदता है!' },
    { icon: '🕷️', en: 'Spider', bn: 'মাকড়সা', hi: 'मकड़ी', speakEn: 'Spider, weaves silky webs with eight legs!', speakBn: 'মাকড়সা, আট পায়ে সুন্দর জাল বোনে!', speakHi: 'मकड़ी, आठ पैरों से जाला बुनती है!' },
    { icon: '🐛', en: 'Caterpillar', bn: 'শুঁয়োপোকা', hi: 'इल्ली', speakEn: 'Caterpillar, grows into a pretty butterfly!', speakBn: 'শুঁয়োপোকা, বড় হয়ে প্রজাপতি হয়!', speakHi: 'इल्ली, बड़ी होकर तितली बनती है!' },
    { icon: '🪲', en: 'Beetle', bn: 'গুবরে পোকা', hi: 'भृंग', speakEn: 'Beetle, shiny insect with strong wings!', speakBn: 'গুবরে পোকা, চকচকে শক্ত খোলসওয়ালা পোকা!', speakHi: 'भृंग, चमकदार मज़बूत कीट!' },
    { icon: '🪰', en: 'Firefly', bn: 'জোনাকি', hi: 'जुगनू', speakEn: 'Firefly, glows like a tiny star at night!', speakBn: 'জোনাকি, রাতে ছোট্ট তারার মতো জ্বলে!', speakHi: 'जुगनू, रात में तारे जैसा चमकता है!' }
  ];

  const vehiclesList = [
    { icon: '🚗', en: 'Car', bn: 'গাড়ি', hi: 'कार', speakEn: 'Car, four wheels driving on the road!', speakBn: 'গাড়ি, চার চাকায় রাস্তায় চলে!', speakHi: 'कार, चार पहियों वाली गाड़ी!' },
    { icon: '🚌', en: 'Bus', bn: 'বাস', hi: 'बस', speakEn: 'Bus, carries many friends together!', speakBn: 'বাস, অনেক যাত্রী নিয়ে একসাথে চলে!', speakHi: 'बस, बहुत से लोगों को साथ ले जाती है!' },
    { icon: '🚂', en: 'Train', bn: 'রেলগাড়ি', hi: 'ट्रेन', speakEn: 'Train, chug chug along iron tracks!', speakBn: 'রেলগাড়ি, ঝকঝক করে লাইনের ওপর চলে!', speakHi: 'ट्रेन, छुक-छुक पटरी पर चलती है!' },
    { icon: '✈️', en: 'Airplane', bn: 'উড়োজাহাজ', hi: 'हवाई जहाज़', speakEn: 'Airplane, flies high above the clouds!', speakBn: 'উড়োজাহাজ, মেঘের ওপরে আকাশে ওড়ে!', speakHi: 'हवाई जहाज़, बादलों से ऊपर उड़ता है!' },
    { icon: '🚁', en: 'Helicopter', bn: 'হেলিকপ্টার', hi: 'हेलीकॉप्टर', speakEn: 'Helicopter, spinning blades lift straight up!', speakBn: 'হেলিকপ্টার, মাথার পাখা ঘুরিয়ে আকাশে ওঠে!', speakHi: 'हेलीकॉप्टर, ऊपर से सीधा उड़ता है!' },
    { icon: '🚢', en: 'Ship', bn: 'জাহাজ', hi: 'जहाज़', speakEn: 'Ship, huge vessel sailing across the ocean!', speakBn: 'জাহাজ, বিশাল সাগরের ওপর ভেসে চলে!', speakHi: 'जहाज़, बड़े समुद्र में तैरता है!' },
    { icon: '⛵', en: 'Sailboat', bn: 'পালতোলা নৌকা', hi: 'नाव', speakEn: 'Sailboat, glides softly with the wind!', speakBn: 'নৌকা, বাতাসের টানে নদীতে ভেসে চলে!', speakHi: 'नाव, हवा के साथ नदी में तैरती है!' },
    { icon: '🚲', en: 'Bicycle', bn: 'সাইকেল', hi: 'साइकिल', speakEn: 'Bicycle, pedal fun and healthy ride!', speakBn: 'সাইকেল, প্যাডেল চালিয়ে মজার ভ্রমণ!', speakHi: 'साइकिल, पैडल मारकर चलती है!' },
    { icon: '🏍️', en: 'Motorcycle', bn: 'মোটরসাইকেল', hi: 'मोटरसाइकिल', speakEn: 'Motorcycle, fast two-wheeler on the road!', speakBn: 'মোটরসাইকেল, দুই চাকার দ্রুত গাড়ি!', speakHi: 'मोटरसाइकिल, दो पहियों की तेज़ सवारी!' },
    { icon: '🛵', en: 'Scooter', bn: 'স্কুটার', hi: 'स्कूटर', speakEn: 'Scooter, easy ride for city streets!', speakBn: 'স্কুটার, শহরে চলার সহজ বাহন!', speakHi: 'स्कूटर, शहर की आसान सवारी!' },
    { icon: '🚚', en: 'Truck', bn: 'ট্রাক', hi: 'ट्रक', speakEn: 'Truck, carries heavy goods far away!', speakBn: 'ট্রাক, ভারী মালপত্র এক জায়গা থেকে অন্য জায়গায় নেয়!', speakHi: 'ट्रक, भारी सामान ले जाता है!' },
    { icon: '🚑', en: 'Ambulance', bn: 'অ্যাম্বুলেন্স', hi: 'एम्बुलेंस', speakEn: 'Ambulance, rushes sick people safely to hospital!', speakBn: 'অ্যাম্বুলেন্স, অসুস্থ মানুষকে দ্রুত হাসপাতালে নেয়!', speakHi: 'एम्बुलेंस, बीमारों को अस्पताल पहुँचाती है!' },
    { icon: '🚒', en: 'Fire Engine', bn: 'দমকল গাড়ি', hi: 'दमकल', speakEn: 'Fire engine, sprays water to put out fires!', speakBn: 'দমকল গাড়ি, জল ছিটিয়ে আগুন নেভায়!', speakHi: 'दमकल, पानी से आग बुझाती है!' },
    { icon: '🚓', en: 'Police Car', bn: 'পুলিশ গাড়ি', hi: 'पुलिस कार', speakEn: 'Police car, keeps everyone safe!', speakBn: 'পুলিশ গাড়ি, সবাইকে নিরাপদ রাখে!', speakHi: 'पुलिस कार, सबकी सुरक्षा करती है!' },
    { icon: '🚕', en: 'Taxi', bn: 'ট্যাক্সি', hi: 'टैक्सी', speakEn: 'Taxi, yellow cab ready to take you home!', speakBn: 'ট্যাক্সি, শহরের চেনা হলুদ গাড়ি!', speakHi: 'टैक्सी, पीली गाड़ी जो घर पहुँचाती है!' },
    { icon: '🚜', en: 'Tractor', bn: 'ট্রাক্টর', hi: 'ट्रैक्टर', speakEn: 'Tractor, helps farmers grow yummy food!', speakBn: 'ট্রাক্টর, কৃষক বন্ধুদের জমি চাষে সাহায্য করে!', speakHi: 'ट्रैक्टर, किसानों का मज़बूत साथी!' },
    { icon: '🚀', en: 'Rocket', bn: 'রকেট', hi: 'रॉकेट', speakEn: 'Rocket, zooms all the way into space!', speakBn: 'রকেট, দ্রুত মহাকাশে পাড়ি দেয়!', speakHi: 'रॉकेट, सीधा अंतरिक्ष में जाता है!' },
    { icon: '🚇', en: 'Metro Train', bn: 'মেট্রো রেল', hi: 'मेट्रो ट्रेन', speakEn: 'Metro train, fast underground city train!', speakBn: 'মেট্রো রেল, মাটির নিচ দিয়ে খুব দ্রুত চলে!', speakHi: 'मेट्रो ट्रेन, तेज़ शहर वाली रेल!' },
    { icon: '🚐', en: 'Van', bn: 'ভ্যান', hi: 'वैन', speakEn: 'Van, roomy car for family trips!', speakBn: 'ভ্যান, পরিবার ও স্কুলের সবার বাহন!', speakHi: 'वैन, परिवार और बच्चों की सवारी!' },
    { icon: '🛺', en: 'Auto Rickshaw', bn: 'অটো রিকশা', hi: 'ऑटो रिक्शा', speakEn: 'Auto rickshaw, cute three-wheeler ride!', speakBn: 'অটো রিকশা, তিন চাকার জনপ্রিয় বাহন!', speakHi: 'ऑटो रिक्शा, तीन पहियों वाली सवारी!' },
    { icon: '🚤', en: 'Speedboat', bn: 'স্পিডবোট', hi: 'स्पीडबोट', speakEn: 'Speedboat, zooms across sparkling waves!', speakBn: 'স্পিডবোট, জলের ওপর খুব দ্রুত ছোটে!', speakHi: 'स्पीडबोट, पानी पर तेज़ भागती है!' },
    { icon: '🛶', en: 'Canoe', bn: 'ডিঙি নৌকা', hi: 'डोंगी', speakEn: 'Canoe, paddled gently through quiet rivers!', speakBn: 'ডিঙি নৌকা, দাঁড় বেয়ে শান্ত নদীতে চলে!', speakHi: 'डोंगी, चप्पू से चलने वाली नाव!' },
    { icon: '🚡', en: 'Cable Car', bn: 'কেবল কার', hi: 'केबल कार', speakEn: 'Cable car, glides high over mountain tops!', speakBn: 'কেবল কার, পাহাড়ের ওপর তারে ঝুলে চলে!', speakHi: 'केबल कार, पहाड़ों के ऊपर चलती है!' },
    { icon: '🚜', en: 'Bulldozer', bn: 'বুলডোজার', hi: 'बुलडोज़र', speakEn: 'Bulldozer, strong builder moving heavy rocks!', speakBn: 'বুলডোজার, মাটি ও পাথর সরায়!', speakHi: 'बुलडोज़र, भारी मिट्टी हटाता है!' },
    { icon: '🛸', en: 'Submarine', bn: 'ডুবোজাহাজ', hi: 'पनडुब्बी', speakEn: 'Submarine, travels deep under the sea!', speakBn: 'ডুবোজাহাজ, সমুদ্রের গভীর জলের নিচে চলে!', speakHi: 'पनडुब्बी, समुद्र के अंदर चलती है!' },
    { icon: '🎈', en: 'Air Balloon', bn: 'হট এয়ার বেলুন', hi: 'हवाई गुब्बारा', speakEn: 'Hot air balloon, floats gently in the bright sky!', speakBn: 'হট এয়ার বেলুন, আকাশে ধীরে ভেসে বেড়ায়!', speakHi: 'हवाई गुब्बारा, आकाश में धीरे तैरता है!' }
  ];

  const colorsList = [
    { hex: '#EF4444', en: 'Red', bn: 'লাল', hi: 'लाल', speakEn: 'Red, bright like an apple!', speakBn: 'লাল, পাকা আপেলের মতো রঙ!', speakHi: 'लाल, सेब जैसा चमकदार रंग!' },
    { hex: '#3B82F6', en: 'Blue', bn: 'নীল', hi: 'नीला', speakEn: 'Blue, calm like the wide sky!', speakBn: 'নীল, বিশাল আকাশের মতো রঙ!', speakHi: 'नीला, खुले आसमान जैसा रंग!' },
    { hex: '#22C55E', en: 'Green', bn: 'সবুজ', hi: 'हरा', speakEn: 'Green, fresh like garden leaves!', speakBn: 'সবুজ, সতেজ গাছের পাতার রঙ!', speakHi: 'हरा, ताज़ी पत्तियों जैसा रंग!' },
    { hex: '#EAB308', en: 'Yellow', bn: 'হলুদ', hi: 'पीला', speakEn: 'Yellow, bright like the happy sun!', speakBn: 'হলুদ, উজ্জ্বল সূর্যের মতো রঙ!', speakHi: 'पीला, सूरज जैसा चमकता रंग!' },
    { hex: '#F97316', en: 'Orange', bn: 'কমলা', hi: 'नारंगी', speakEn: 'Orange, cheerful like a juicy orange!', speakBn: 'কমলা, মিষ্টি কমলালেবুর মতো রঙ!', speakHi: 'नारंगी, संतरे जैसा प्यारा रंग!' },
    { hex: '#A855F7', en: 'Purple', bn: 'বেগুনি', hi: 'बैंगनी', speakEn: 'Purple, royal like shiny grapes!', speakBn: 'বেগুনি, বেগুনের মতো সুন্দর রঙ!', speakHi: 'बैंगनी, बैंगन और अंगूर जैसा रंग!' },
    { hex: '#EC4899', en: 'Pink', bn: 'গোলাপি', hi: 'गुलाबी', speakEn: 'Pink, sweet like lotus petals!', speakBn: 'গোলাপি, পদ্ম ফুলের মতো মিষ্টি রঙ!', speakHi: 'गुलाबी, गुलाब की पंखुड़ी जैसा रंग!' },
    { hex: '#92400E', en: 'Brown', bn: 'বাদামি', hi: 'भूरा', speakEn: 'Brown, warm like chocolate and tree bark!', speakBn: 'বাদামি, চকোলেট আর কাঠের রঙ!', speakHi: 'भूरा, चॉकलेट और पेड़ जैसा रंग!' },
    { hex: '#111827', en: 'Black', bn: 'কালো', hi: 'काला', speakEn: 'Black, deep like the starry night sky!', speakBn: 'কালো, রাতের আকাশের মতো রঙ!', speakHi: 'काला, रात के आसमान जैसा रंग!' },
    { hex: '#F8FAFC', en: 'White', bn: 'সাদা', hi: 'सफ़ेद', speakEn: 'White, pure like fluffy clouds!', speakBn: 'সাদা, তুলোর মতো মেঘের রঙ!', speakHi: 'सफ़ेद, बादलों और दूध जैसा रंग!' },
    { hex: '#6B7280', en: 'Grey', bn: 'ধূসর', hi: 'स्लेटी', speakEn: 'Grey, soft like a rain cloud!', speakBn: 'ধূসর, বৃষ্টির মেঘের মতো রঙ!', speakHi: 'स्लेटी, बारिश के बादल जैसा रंग!' },
    { hex: '#38BDF8', en: 'Sky Blue', bn: 'আকাশি', hi: 'आसमानी', speakEn: 'Sky blue, bright like a sunny morning!', speakBn: 'আকাশি, রোদেলা সকালের আকাশ!', speakHi: 'आसमानी, सुबह के आकाश जैसा रंग!' },
    { hex: '#1E3A8A', en: 'Navy Blue', bn: 'গাঢ় নীল', hi: 'गहरा नीला', speakEn: 'Navy blue, deep like the evening sky!', speakBn: 'গাঢ় নীল, সন্ধ্যার আকাশের মতো সুন্দর রঙ!', speakHi: 'गहरा नीला, शाम के आसमान जैसा रंग!' },
    { hex: '#FFD700', en: 'Golden', bn: 'সোনালি', hi: 'सुनहरा', speakEn: 'Golden, sparkling like a bright star!', speakBn: 'সোনালি, ঝকঝকে তারার মতো রঙ!', speakHi: 'सुनहरा, चमकते तारे जैसा रंग!' },
    { hex: '#CBD5E1', en: 'Silver', bn: 'রুপোলি', hi: 'चाँदी जैसा', speakEn: 'Silver, shiny like the gentle moon!', speakBn: 'রুপোলি, চাঁদের আলোর মতো রঙ!', speakHi: 'चाँदी जैसा, चंदा मामा जैसा चमकदार!' },
    { hex: '#7F1D1D', en: 'Maroon', bn: 'মেরুন', hi: 'मैरून', speakEn: 'Maroon, rich dark red color!', speakBn: 'মেরুন, গাঢ় লালচে সুন্দর রঙ!', speakHi: 'मैरून, गहरा लाल रंग!' },
    { hex: '#7C3AED', en: 'Violet', bn: 'ভায়োলেট', hi: 'जामुनी', speakEn: 'Violet, soft shade of the rainbow!', speakBn: 'ভায়োলেট, রামধনুর প্রথম রঙ!', speakHi: 'जामुनी, इंद्रधनुष का रंग!' },
    { hex: '#D946EF', en: 'Magenta', bn: 'ম্যাজেন্টা', hi: 'मजेंटा', speakEn: 'Magenta, lively bright pink-purple!', speakBn: 'ম্যাজেন্টা, উজ্জ্বল গোলাপি-বেগুনি রঙ!', speakHi: 'मजेंटा, चमकदार गुलाबी रंग!' },
    { hex: '#06B6D4', en: 'Cyan', bn: 'সায়ান', hi: 'सियान', speakEn: 'Cyan, sparkling crystal water color!', speakBn: 'সায়ান, স্বচ্ছ নীলচে জলের রঙ!', speakHi: 'सियान, चमकते पानी जैसा रंग!' },
    { hex: '#0D9488', en: 'Teal', bn: 'টিল', hi: 'टील', speakEn: 'Teal, calm blend of blue and green!', speakBn: 'টিল, নীল আর সবুজের শান্ত মিশ্রণ!', speakHi: 'टील, नीले और हरे का मेल!' },
    { hex: '#4338CA', en: 'Indigo', bn: 'ইন্ডিগো', hi: 'नील', speakEn: 'Indigo, deep twilight rainbow shade!', speakBn: 'ইন্ডিগো, রামধনুর গাঢ় নীল রঙ!', speakHi: 'नील, इंद्रधनुष का गहरा नीला रंग!' },
    { hex: '#84CC16', en: 'Lime Green', bn: 'টিয়া সবুজ', hi: 'हल्का हरा', speakEn: 'Lime green, zesty fresh leaf color!', speakBn: 'টিয়া সবুজ, টিয়া পাখির ডানার রঙ!', speakHi: 'हल्का हरा, तोते के पंखों जैसा रंग!' },
    { hex: '#FDBA74', en: 'Peach', bn: 'পিচ রঙ', hi: 'पीच', speakEn: 'Peach, gentle warm sunset glow!', speakBn: 'পিচ রঙ, নরম কমলা-গোলাপি আভা!', speakHi: 'पीच, कोमल हल्का नारंगी रंग!' },
    { hex: '#FEF3C7', en: 'Cream', bn: 'ক্রিম রঙ', hi: 'क्रीम', speakEn: 'Cream, soft like sweet vanilla ice cream!', speakBn: 'ক্রিম রঙ, মিষ্টি আইসক্রিমের মতো!', speakHi: 'क्रीम, आइसक्रीम जैसा कोमल रंग!' },
    { hex: '#65A30D', en: 'Olive', bn: 'জলপাই রঙ', hi: 'जैतून हरा', speakEn: 'Olive green, earthy forest shade!', speakBn: 'জলপাই রঙ, শান্ত সবুজ আভা!', speakHi: 'जैतून हरा, जंगल जैसा रंग!' },
    { hex: '#FB7185', en: 'Coral', bn: 'প্রবাল রঙ', hi: 'मूंगा', speakEn: 'Coral, bright cheerful sea shade!', speakBn: 'প্রবাল রঙ, উজ্জ্বল সাগরের রঙ!', speakHi: 'मूंगा, समुद्री सुंदर रंग!' }
  ];

  /* --------------------------------------------------------------------------
   * Localized Word Puzzles & Tracing Character Sets (Zero Duplicate Options!)
   * -------------------------------------------------------------------------- */
  const wordPuzzlesByLang = {
    bn: {
      extraPool: ['ক', 'খ', 'গ', 'চ', 'ট', 'ড', 'ত', 'দ', 'ন', 'প', 'ব', 'ভ', 'ম', 'র', 'ল', 'শ', 'স', 'হ'],
      items: [
        { icon: '🥭', word: 'আম', letters: ['আ', 'ম'] },
        { icon: '🏠', word: 'ঘর', letters: ['ঘ', 'র'] },
        { icon: '💧', word: 'জল', letters: ['জ', 'ল'] },
        { icon: '🌸', word: 'ফুল', letters: ['ফু', 'ল'] },
        { icon: '🐘', word: 'হাতি', letters: ['হা', 'তি'] },
        { icon: '🐟', word: 'মাছ', letters: ['মা', 'ছ'] },
        { icon: '🌙', word: 'চাঁদ', letters: ['চাঁ', 'দ'] },
        { icon: '🐅', word: 'বাঘ', letters: ['বা', 'ঘ'] },
        { icon: '🐦', word: 'পাখি', letters: ['পা', 'খি'] },
        { icon: '📚', word: 'বই', letters: ['ব', 'ই'] }
      ]
    },
    hi: {
      extraPool: ['क', 'ख', 'ग', 'च', 'ट', 'त', 'द', 'न', 'प', 'फ', 'ब', 'म', 'र', 'ल', 'श', 'स', 'ह'],
      items: [
        { icon: '🥭', word: 'आम', letters: ['आ', 'म'] },
        { icon: '🏠', word: 'घर', letters: ['घ', 'र'] },
        { icon: '💧', word: 'जल', letters: ['ज', 'ल'] },
        { icon: '🌸', word: 'फूल', letters: ['फू', 'ल'] },
        { icon: '🍎', word: 'फल', letters: ['फ', 'ल'] },
        { icon: '🐟', word: 'मछली', letters: ['म', 'छ', 'ली'] },
        { icon: '🌙', word: 'चाँद', letters: ['चाँ', 'द'] },
        { icon: '🐅', word: 'बाघ', letters: ['बा', 'घ'] },
        { icon: '🚂', word: 'रथ', letters: ['र', 'थ'] },
        { icon: '☀️', word: 'वन', letters: ['व', 'न'] }
      ]
    },
    en: {
      extraPool: ['B', 'D', 'F', 'G', 'H', 'J', 'K', 'M', 'P', 'R', 'S', 'T', 'V', 'W', 'Z'],
      items: [
        { icon: '🐱', word: 'CAT', letters: ['C', 'A', 'T'] },
        { icon: '🐶', word: 'DOG', letters: ['D', 'O', 'G'] },
        { icon: '☀️', word: 'SUN', letters: ['S', 'U', 'N'] },
        { icon: '🦇', word: 'BAT', letters: ['B', 'A', 'T'] },
        { icon: '🚌', word: 'BUS', letters: ['B', 'U', 'S'] },
        { icon: '🎩', word: 'HAT', letters: ['H', 'A', 'T'] },
        { icon: '🐟', word: 'FIN', letters: ['F', 'I', 'N'] },
        { icon: '🐜', word: 'ANT', letters: ['A', 'N', 'T'] },
        { icon: '🦊', word: 'FOX', letters: ['F', 'O', 'X'] },
        { icon: '🐮', word: 'COW', letters: ['C', 'O', 'W'] }
      ]
    }
  };

  const traceCharsByLang = {
    bn: [...bengaliSwar.map((x) => x.char), ...bengaliByanjon.map((x) => x.char), '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯', '১০'],
    hi: [...hindiSwar.map((x) => x.char), ...hindiVyanjan.map((x) => x.char), '१', '२', '३', '४', '५'],
    en: englishPhonics.map((x) => x.char).concat(['1', '2', '3', '4', '5', '6', '7', '8', '9', '0'])
  };

  function getTraceMeta(ch, langKey) {
    const k = langKey || getGlobalLang();
    if (k === 'bn') {
      const m = [...bengaliSwar, ...bengaliByanjon].find((x) => x.char === ch);
      if (m) return m;
    } else if (k === 'hi') {
      const m = [...hindiSwar, ...hindiVyanjan].find((x) => x.char === ch);
      if (m) return m;
    } else {
      const m = englishPhonics.find((x) => x.char === ch);
      if (m) return m;
    }
    return { char: ch, word: ch, icon: '✏️', speak: ch };
  }

  function getTracePhrase(ch, langKey) {
    return getTraceMeta(ch, langKey).speak;
  }

  const RhythmKidsData = {
    bengaliSwar,
    bengaliByanjon,
    hindiSwar,
    hindiVyanjan,
    englishPhonics,
    animalsList,
    fruitsVegList,
    birdsInsectsList,
    vehiclesList,
    colorsList,
    wordPuzzlesByLang,
    traceCharsByLang,
    getTraceMeta,
    getTracePhrase,
    formatTablePhrase,
    toBnDigits
  };

  /* --------------------------------------------------------------------------
   * Strict Single-Language Kids Learning UI Renderer
   * -------------------------------------------------------------------------- */
  const RhythmKidsUI = {
    renderReciteBar(items, langCode, title, customBtnLabel) {
      root.__rhythmReciteItems = items;
      root.__rhythmReciteLang = langCode;
      const loc = kt();
      const idleLabel = `🎵 ${customBtnLabel || loc.singAll}`;
      return `
        <div class="glass-card rounded-2xl p-2.5 border border-amber-400/45 flex items-center justify-between gap-2 mb-3">
          <div class="text-[11px] font-bold text-amber-200 truncate">🎵 ${esc(title)}</div>
          <button type="button" id="kids-recite-btn" data-idle-label="${esc(idleLabel)}" onclick="VoiceEngine.reciteSequence(window.__rhythmReciteItems, window.__rhythmReciteLang)" class="btn-3d px-3 py-1.5 rounded-xl bg-gradient-to-r from-amber-400 to-orange-500 text-void text-[10px] font-display font-black whitespace-nowrap shrink-0">
            ${VoiceEngine.isReciting() ? `⏹ ${esc(loc.stop)}` : esc(idleLabel)}
          </button>
        </div>
      `;
    },

    renderBengaliTab(kind = 'swar') {
      const loc = kt();
      const items = kind === 'swar' ? bengaliSwar : bengaliByanjon;
      const reciteList = items.map((it, i) => ({ id: `bn-${kind}-${i}`, text: it.speak, lang: 'bn-IN' }));
      return `
        ${this.renderReciteBar(reciteList, 'bn-IN', kind === 'swar' ? loc.reciteSwar : loc.reciteByanjon)}
        <div class="grid grid-cols-2 gap-2.5">
          ${items.map((it, i) => `
            <button type="button" id="bn-${kind}-${i}" onclick="KidsEngine.tapCard(this, '${jsStr(it.speak)}', 'bn-IN')" class="btn-3d glass-card rounded-2xl p-3.5 border border-electricCyan/35 flex flex-col items-center text-center">
              <div class="flex items-center justify-between w-full">
                <span class="text-2xl">${it.icon}</span>
                <span class="text-xs text-electricCyan">🔊</span>
              </div>
              <div class="font-display font-black text-4xl text-royalGold my-1">${esc(it.char)}</div>
              <div class="text-xs font-bold text-white leading-snug">${esc(it.word)}</div>
            </button>
          `).join('')}
        </div>
      `;
    },

    renderHindiTab(kind = 'swar') {
      const loc = kt();
      const items = kind === 'swar' ? hindiSwar : hindiVyanjan;
      const reciteList = items.map((it, i) => ({ id: `hi-card-${kind}-${i}`, text: it.speak, lang: 'hi-IN' }));
      return `
        ${this.renderReciteBar(reciteList, 'hi-IN', kind === 'swar' ? loc.reciteHiSwar : loc.reciteHiVyanjan)}
        <div class="flex gap-2 mb-2.5">
          <button type="button" onclick="KidsEngine.switchTab('hi_swar')" class="flex-1 py-2 rounded-xl text-[11px] font-bold ${kind === 'swar' ? 'bg-orange-400 text-void' : 'glass-card text-orange-200'}">अ–अः</button>
          <button type="button" onclick="KidsEngine.switchTab('hi_vyanjan')" class="flex-1 py-2 rounded-xl text-[11px] font-bold ${kind === 'vyanjan' ? 'bg-orange-400 text-void' : 'glass-card text-orange-200'}">क–ह</button>
        </div>
        <div class="grid grid-cols-2 gap-2.5">
          ${items.map((it, i) => `
            <button type="button" id="hi-card-${kind}-${i}" onclick="KidsEngine.tapCard(this, '${jsStr(it.speak)}', 'hi-IN')" class="btn-3d glass-card rounded-2xl p-3.5 border border-orange-400/35 flex flex-col items-center text-center">
              <div class="flex items-center justify-between w-full">
                <span class="text-2xl">${it.icon}</span>
                <span class="text-xs text-orange-300">🔊</span>
              </div>
              <div class="font-display font-black text-4xl text-amber-300 my-1">${esc(it.char)}</div>
              <div class="text-xs font-bold text-white leading-snug">${esc(it.word)}</div>
            </button>
          `).join('')}
        </div>
      `;
    },

    renderEnglishPhonicsTab() {
      const loc = kt();
      const reciteList = englishPhonics.map((it, i) => ({ id: `en-abc-${i}`, text: it.speak, lang: 'en-IN' }));
      return `
        ${this.renderReciteBar(reciteList, 'en-IN', loc.recitePhonics)}
        <div class="grid grid-cols-2 gap-2.5">
          ${englishPhonics.map((it, i) => `
            <button type="button" id="en-abc-${i}" onclick="KidsEngine.tapCard(this, '${jsStr(it.speak)}', 'en-IN')" class="btn-3d glass-card rounded-2xl p-3.5 border border-sky-400/35 flex flex-col items-center text-center">
              <div class="flex items-center justify-between w-full">
                <span class="text-2xl">${it.icon}</span>
                <span class="text-xs text-sky-300">🔊</span>
              </div>
              <div class="font-display font-black text-4xl text-electricCyan my-1">${esc(it.char)}</div>
              <div class="text-xs font-bold text-white leading-snug">${esc(it.word)}</div>
            </button>
          `).join('')}
        </div>
      `;
    },

    getPrimaryAlphabetTab(langKey) {
      const k = langKey || getGlobalLang();
      if (k === 'hi') return 'hi_swar';
      if (k === 'en') return 'en_phonics';
      return 'swar';
    },

    getShowTranslations() {
      try {
        const v = root.localStorage && root.localStorage.getItem('bc_show_translations');
        if (v === '1' || v === 'true') return true;
        return false; // Default OFF for strict single-language purity
      } catch (e) {
        return false;
      }
    },

    toggleTranslations() {
      const next = !this.getShowTranslations();
      try {
        if (root.localStorage) root.localStorage.setItem('bc_show_translations', next ? '1' : '0');
      } catch (e) {}
      if (root.SoundManager && root.SoundManager.click) root.SoundManager.click();
      if (root.UIRenderer && root.UIRenderer.renderScreen) {
        root.UIRenderer.renderScreen('kids-arena');
      }
      return next;
    },

    /**
     * Reorders Kids Learning tabs dynamically so the selected global language
     * alphabet ALWAYS comes FIRST, core activities follow, and other-language
     * alphabets appear cleanly at the END as optional secondary tabs.
     */
    getOrderedKidsTabs(langKey) {
      const g = langKey || getGlobalLang();
      const loc = kt(g);
      const bnTabs = [
        { id: 'swar', label: loc.tabSwar },
        { id: 'byanjon', label: loc.tabByanjon },
        { id: 'chora', label: loc.tabChora }
      ];
      const hiTabs = [
        { id: 'hi_swar', label: loc.tabHiSwar },
        { id: 'hi_vyanjan', label: loc.tabHiVyanjan }
      ];
      const enTabs = [
        { id: 'en_phonics', label: loc.tabEnPhonics }
      ];
      const coreTabs = [
        { id: 'numbers', label: loc.tabNumbers },
        { id: 'namta', label: loc.tabNamta },
        { id: 'animals', label: loc.tabAnimals },
        { id: 'fruits', label: loc.tabFruitsVeg },
        { id: 'flowers', label: g === 'bn' ? '🌸 ফুল' : g === 'hi' ? '🌸 फूल' : '🌸 Flowers' },
        { id: 'birds', label: loc.tabBirdsInsects },
        { id: 'sea', label: loc.tabSea },
        { id: 'insects', label: loc.tabInsects },
        { id: 'vehicles', label: loc.tabVehicles },
        { id: 'colors', label: loc.tabColors },
        { id: 'tracing', label: loc.tabTracing },
        { id: 'balloon', label: loc.tabBalloon },
        { id: 'shadow', label: loc.tabShadow },
        { id: 'odd', label: loc.tabOdd },
        { id: 'counting', label: loc.tabCounting },
        { id: 'word', label: loc.tabWord }
      ];

      if (g === 'hi') {
        return { primary: hiTabs, core: coreTabs, secondary: [...enTabs, ...bnTabs] };
      }
      if (g === 'en') {
        return { primary: enTabs, core: coreTabs, secondary: [...hiTabs, ...bnTabs] };
      }
      return { primary: bnTabs, core: coreTabs, secondary: [...hiTabs, ...enTabs] };
    },

    /**
     * Primary-first card display for Animals (30), Fruits & Veg (30),
     * Birds & Insects (26), Vehicles (26), and Colors (26):
     * Selected language word prominently on top + optional small translations
     * in the other two languages underneath (toggleable, saved in localStorage).
     */
    renderWorldTab(kind = 'animals') {
      if (root.WorldCatalog && typeof root.WorldCatalog.renderCategory === 'function') {
        return root.WorldCatalog.renderCategory(kind);
      }
      const g = getGlobalLang();
      const loc = kt(g);
      const showSub = this.getShowTranslations();
      const langCode = g === 'bn' ? 'bn-IN' : g === 'hi' ? 'hi-IN' : 'en-IN';
      let items = animalsList;
      let title = loc.animalsTitle;
      if (kind === 'fruits') { items = fruitsVegList; title = loc.fruitsTitle; }
      else if (kind === 'birds') { items = birdsInsectsList; title = loc.birdsTitle; }
      else if (kind === 'vehicles') { items = vehiclesList; title = loc.vehiclesTitle; }
      else if (kind === 'colors') { items = colorsList; title = loc.colorsTitle; }

      const reciteList = items.map((it, i) => ({
        id: `world-${kind}-${i}`,
        text: g === 'bn' ? it.speakBn : g === 'hi' ? it.speakHi : it.speakEn,
        lang: langCode
      }));

      return `
        ${this.renderReciteBar(reciteList, langCode, title)}
        <div class="flex justify-end mb-2">
          <button type="button" onclick="RhythmKidsUI.toggleTranslations()" class="px-2.5 py-1 rounded-full text-[10px] font-bold border transition ${showSub ? 'bg-amber-400/20 border-amber-300/60 text-amber-200' : 'bg-white/10 border-white/20 text-slate-300'}">
            🌐 ${esc(loc.meaningsLabel)}: ${showSub ? 'ON' : 'OFF'}
          </button>
        </div>
        <div class="grid grid-cols-2 gap-2.5">
          ${items.map((it, i) => {
            const label = g === 'bn' ? it.bn : g === 'hi' ? it.hi : it.en;
            const speakTxt = g === 'bn' ? it.speakBn : g === 'hi' ? it.speakHi : it.speakEn;
            const otherLine = g === 'bn'
              ? `${it.en} · ${it.hi}`
              : g === 'hi'
                ? `${it.en} · ${it.bn}`
                : `${it.bn} · ${it.hi}`;
            const visual = kind === 'colors'
              ? `<div class="w-16 h-16 rounded-2xl border-2 border-white/80 shadow-lg my-1.5" style="background:${it.hex};"></div>`
              : `<div class="text-5xl my-1.5">${it.icon}</div>`;
            return `
              <button type="button" id="world-${kind}-${i}" onclick="KidsEngine.tapCard(this, '${jsStr(speakTxt)}', '${langCode}')" class="btn-3d glass-card rounded-2xl p-3.5 border border-emerald-400/30 flex flex-col items-center text-center">
                <div class="flex justify-end w-full">
                  <span class="text-xs text-emerald-300">🔊</span>
                </div>
                ${visual}
                <div class="text-sm font-black text-white leading-snug">${esc(label)}</div>
                ${showSub ? `<div class="text-[10px] font-semibold text-amber-200/80 leading-tight mt-0.5 truncate max-w-full">${esc(otherLine)}</div>` : ''}
              </button>
            `;
          }).join('')}
        </div>
      `;
    }
  };

  root.KidsLocale = KidsLocale;
  root.kt = kt;
  root.getGlobalLang = getGlobalLang;
  root.LeoMascot = LeoMascot;
  root.VoiceEngine = VoiceEngine;
  root.RhythmKidsData = RhythmKidsData;
  root.RhythmKidsUI = RhythmKidsUI;
})(window);
