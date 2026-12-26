/**
 * Brain Challenge — Dual Character System: Aunty / দিদিমা / आंटी + Growing Baby Avatar
 * Child-safe, zero static JPG/PNG images. All vector graphics are high-DPI 3D-shaded SVGs.
 *  - Child selects age group (3-5, 6-8, 9-12) and Baby Boy or Baby Girl Avatar
 *  - Health (স্বাস্থ্য), Smartness (বুদ্ধি), Growth XP & 4 visual Evolution Stages
 *  - Aunty's affectionate praise, gift chests, and playful scolding on mistakes
 *  - Reward Shop: Healthy Foods & Brain Boosters bought with earned virtual coins
 */
(function (root) {
  'use strict';

  const STORAGE_KEY = 'bc_baby_profile_v1';

  const DEFAULT_PROFILE = {
    configured: false,
    gender: 'girl', // 'boy' | 'girl'
    ageBand: '6-8', // '3-5' | '6-8' | '9-12'
    name: '',
    health: 65,     // 0..100
    smartness: 35,  // 0..100
    xp: 0,          // grows stage: 0..400+
    itemsOwned: {}, // { milk: 1, book: 2, ... }
    chestsOpened: 0,
    totalFed: 0
  };

  function getLang() {
    return root.getGlobalLang ? root.getGlobalLang() : 'en';
  }

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  const I18N = {
    en: {
      mentorName: 'Aunty / Grandma',
      screenTitle: 'Baby Avatar & Shop',
      setupTitle: 'Meet Your Learning Buddy!',
      setupSub: 'Pick your age group and a Baby Avatar who grows smarter with every lesson.',
      ageLabel: 'Age Group',
      genderLabel: 'Choose Buddy',
      boy: 'Baby Boy',
      girl: 'Baby Girl',
      namePlaceholder: 'Buddy name (optional)',
      saveBuddy: 'Start Growing Together',
      health: 'Health',
      smartness: 'Smartness',
      growth: 'Growth Stage',
      shopTitle: 'Healthy Reward Shop',
      shopSub: 'Spend earned virtual coins on healthy food & brain boosters!',
      foodsCat: 'Healthy Foods',
      boostCat: 'Brain Boosters',
      buy: 'Buy',
      notEnough: 'Play a lesson or game to earn more coins!',
      boughtMsg: (item) => `Yummy! Gave ${item} to your buddy!`,
      chestTitle: 'Gift Chest Opened!',
      chestSub: 'Aunty gifted you bonus coins for great learning!',
      stages: ['Cute Toddler', 'Preschool Star', 'Smart Explorer', 'Junior Scholar'],
      praise: [
        'Oh wonderful! Aunty is clapping for you!',
        'Brilliant job, sweetheart! Here comes a shiny reward!',
        'You made your baby buddy so proud and smart!',
        'Superb! Keep shining like a bright star!'
      ],
      scold: [
        'Oops! Pay close attention, sweetie! That one is wrong — try again!',
        'Uh-oh! Little mistake! Slow down, think carefully, and fix it!',
        'Oh dear, not quite right! Look closely and try one more time!'
      ],
      editBuddy: 'Change Buddy',
      coinsLabel: 'Coins',
      owned: 'Given'
    },
    bn: {
      mentorName: 'দিদিমা / আন্টি',
      screenTitle: 'বেবি অবতার ও শপ',
      setupTitle: 'তোমার পড়ার সঙ্গী বেছে নাও!',
      setupSub: 'বয়স এবং একটি বেবি অবতার বাছো—প্রতিটি পড়া ও খেলায় সে বড় ও বুদ্ধিমান হবে!',
      ageLabel: 'বয়স গ্রুপ',
      genderLabel: 'সঙ্গী বাছাই',
      boy: 'বেবি বয়',
      girl: 'বেবি গার্ল',
      namePlaceholder: 'সঙ্গীর নাম (ইচ্ছামতো)',
      saveBuddy: 'একসাথে বড় হওয়া শুরু করো',
      health: 'স্বাস্থ্য',
      smartness: 'বুদ্ধি',
      growth: 'গ্রোথ স্টেজ',
      shopTitle: 'হেলদি রিওয়ার্ড শপ',
      shopSub: 'অর্জিত কয়েন দিয়ে স্বাস্থ্যকর খাবার ও ব্রেন বুস্টার কেনো!',
      foodsCat: 'স্বাস্থ্যকর খাবার',
      boostCat: 'ব্রেন বুস্টার',
      buy: 'কেনো',
      notEnough: 'আরও কয়েন পেতে পড়াশোনা বা মিনি গেম খেলো!',
      boughtMsg: (item) => `বাহ! ${item} পেয়ে তোমার সঙ্গী খুব খুশি হয়েছে!`,
      chestTitle: 'গিফট চেস্ট খুলেছে!',
      chestSub: 'দারুণ পড়ার জন্য দিদিমা তোমাকে বোনাস কয়েন উপহার দিলেন!',
      stages: ['মিষ্টি টডলার', 'প্রি-স্কুল স্টার', 'স্মার্ট এক্সপ্লোরার', 'জুনিয়র স্কলার'],
      praise: [
        'বাহ! অসাধারণ হয়েছে সোনা! দিদিমা হাততালি দিচ্ছে!',
        'একদম ঠিক! তুমি তো খুব লক্ষ্মী ও বুদ্ধিমান!',
        'সাবাশ! তোমার বেবি অবতার খুব খুশি ও স্মার্ট হলো!',
        'দারুণ! এভাবেই প্রতিদিন একটু একটু করে এগিয়ে চলো!'
      ],
      scold: [
        'উঁহু! মনোযোগ দাও সোনা, ভুল হচ্ছে তো! আবার ঠিক করে করো!',
        'আরে! একটু ভুল হয়ে গেল! তাড়াহুড়ো না করে ভেবে ঠিক করো!',
        'ওহো! ঠিক হয়নি লক্ষ্মী! মন দিয়ে দেখে আরেকবার চেষ্টা করো!'
      ],
      editBuddy: 'অবতার বদলাও',
      coinsLabel: 'কয়েন',
      owned: 'দেওয়া হয়েছে'
    },
    hi: {
      mentorName: 'आंटी / दादी माँ',
      screenTitle: 'बेबी अवतार और शॉप',
      setupTitle: 'अपना पढ़ाई का साथी चुनें!',
      setupSub: 'अपनी उम्र और बेबी अवतार चुनें—हर पाठ और गेम के साथ वह स्मार्ट और बड़ा होगा!',
      ageLabel: 'उम्र समूह',
      genderLabel: 'साथी चुनें',
      boy: 'बेबी बॉय',
      girl: 'बेबी गर्ल',
      namePlaceholder: 'साथी का नाम (वैकल्पिक)',
      saveBuddy: 'साथ मिलकर आगे बढ़ें',
      health: 'स्वास्थ्य',
      smartness: 'बुद्धि',
      growth: 'ग्रोथ स्टेज',
      shopTitle: 'हेल्दी रिवॉर्ड शॉप',
      shopSub: 'कमाए गए कॉइन से सेहतमंद खाना और ब्रेन बूस्टर खरीदें!',
      foodsCat: 'सेहतमंद खाना',
      boostCat: 'ब्रेन बूस्टर',
      buy: 'खरीदें',
      notEnough: 'और कॉइन कमाने के लिए पाठ पढ़ें या मिनी गेम खेलें!',
      boughtMsg: (item) => `वाह! ${item} पाकर आपका साथी बहुत खुश हुआ!`,
      chestTitle: 'गिफ्ट चेस्ट खुल गया!',
      chestSub: 'शानदार पढ़ाई के लिए आंटी ने बोनस कॉइन दिए!',
      stages: ['प्यारा टॉडलर', 'प्री-स्कूल स्टार', 'स्मार्ट एक्सप्लोरर', 'जूनियर स्कॉलर'],
      praise: [
        'वाह! बहुत बढ़िया बेटा! आंटी तुम्हारे लिए ताली बजा रही हैं!',
        'बिल्कुल सही! तुम तो बहुत होशियार हो!',
        'शाबाश! तुम्हारा बेबी अवतार और स्मार्ट हो गया!',
        'शानदार! ऐसे ही चमकते रहो!'
      ],
      scold: [
        'अरे! ध्यान दो बेटा, गलती हो रही है! फिर से ठीक करके करो!',
        'उफ़! छोटा सा गलत हो गया! धीरे सोचो और सही जवाब दो!',
        'ओहो! अभी सही नहीं है प्यारे! ध्यान से देखो और दोबारा कोशिश करो!'
      ],
      editBuddy: 'अवतार बदलें',
      coinsLabel: 'कॉइन',
      owned: 'दिया गया'
    }
  };

  function tr() {
    return I18N[getLang()] || I18N.en;
  }

  const SHOP_ITEMS = [
    // Healthy Foods
    { id: 'milk', cat: 'food', icon: '🥛', cost: 15, health: 12, smart: 3, xp: 10, en: 'Fresh Milk', bn: 'তাজা দুধ', hi: 'ताज़ा दूध', color: 'from-sky-300 to-blue-500' },
    { id: 'apple', cat: 'food', icon: '🍎', cost: 18, health: 15, smart: 4, xp: 12, en: 'Red Apple', bn: 'লাল আপেল', hi: 'लाल सेब', color: 'from-rose-400 to-red-600' },
    { id: 'banana', cat: 'food', icon: '🍌', cost: 12, health: 10, smart: 2, xp: 8, en: 'Sweet Banana', bn: 'মিষ্টি কলা', hi: 'मीठा केला', color: 'from-yellow-300 to-amber-500' },
    { id: 'bowl', cat: 'food', icon: '🥗', cost: 24, health: 18, smart: 6, xp: 16, en: 'Veggie Bowl', bn: 'সবজি বাটি', hi: 'सब्ज़ी कटोरी', color: 'from-emerald-400 to-green-600' },
    { id: 'nuts', cat: 'food', icon: '🥜', cost: 22, health: 10, smart: 12, xp: 14, en: 'Brain Almonds', bn: 'বাদাম ও পুষ্টি', hi: 'ब्रेन बादाम', color: 'from-amber-400 to-orange-600' },
    // Brain Boosters
    { id: 'book', cat: 'boost', icon: '📚', cost: 25, health: 2, smart: 16, xp: 20, en: 'Story Book', bn: 'গল্পের বই', hi: 'कहानी की किताब', color: 'from-indigo-400 to-violet-600' },
    { id: 'pencil', cat: 'boost', icon: '✏️', cost: 20, health: 0, smart: 14, xp: 15, en: 'Magic Pencil', bn: 'ম্যাজিক পেন্সিল', hi: 'जादुई पेंसिल', color: 'from-amber-300 to-pink-500' },
    { id: 'globe', cat: 'boost', icon: '🌍', cost: 35, health: 2, smart: 22, xp: 28, en: 'World Globe', bn: 'বিশ্ব গ্লোব', hi: 'विश्व ग्लोब', color: 'from-cyan-400 to-blue-600' },
    { id: 'abacus', cat: 'boost', icon: '🧮', cost: 30, health: 0, smart: 18, xp: 24, en: 'Math Abacus', bn: 'গণিত অ্যাবাকাস', hi: 'गणित अबेकस', color: 'from-fuchsia-400 to-purple-600' },
    { id: 'telescope', cat: 'boost', icon: '🔭', cost: 45, health: 4, smart: 26, xp: 35, en: 'Star Telescope', bn: 'টেলিস্কোপ', hi: 'स्टार दूरबीन', color: 'from-teal-300 to-sky-700' }
  ];

  function loadProfile() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return { ...DEFAULT_PROFILE, ...JSON.parse(raw) };
    } catch (e) {}
    return { ...DEFAULT_PROFILE, itemsOwned: {} };
  }

  let _profile = loadProfile();
  let _uid = 0;

  function saveProfile() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(_profile)); } catch (e) {}
  }

  function getStageInfo() {
    const xp = _profile.xp || 0;
    const t = tr();
    if (xp >= 280) return { stage: 4, label: t.stages[3], nextXp: 400, pct: Math.min(100, Math.round(((xp - 280) / 120) * 100)) };
    if (xp >= 150) return { stage: 3, label: t.stages[2], nextXp: 280, pct: Math.round(((xp - 150) / 130) * 100) };
    if (xp >= 60)  return { stage: 2, label: t.stages[1], nextXp: 150, pct: Math.round(((xp - 60) / 90) * 100) };
    return { stage: 1, label: t.stages[0], nextXp: 60, pct: Math.round((xp / 60) * 100) };
  }

  function renderBabySvg(sizePx = 92, mood = 'happy', genderOverride = null, stageOverride = null) {
    const g = genderOverride || _profile.gender || 'girl';
    const stage = stageOverride || getStageInfo().stage;
    const id = `bb${++_uid}`;
    const isBoy = g === 'boy';
    const shirtTop = stage >= 4 ? '#1E3A8A' : isBoy ? '#38BDF8' : '#F472B6';
    const shirtBot = stage >= 4 ? '#0F172A' : isBoy ? '#0284C7' : '#BE185D';
    const bgTop = isBoy ? '#DBEAFE' : '#FCE7F3';
    const bgBot = stage >= 4 ? '#4C1D95' : isBoy ? '#0369A1' : '#9D174D';
    const blush = mood === 'oops' ? '#FCA5A5' : '#FB7185';
    const mouthPath = mood === 'oops'
      ? 'M97 123 Q110 115 123 123'
      : mood === 'wow'
        ? 'M102 117 Q110 132 118 117 Q110 114 102 117 Z'
        : 'M94 116 Q110 131 126 116';

    return `
      <svg viewBox="0 0 220 220" width="${sizePx}" height="${sizePx}" class="block select-none" role="img" aria-label="Baby Avatar">
        <defs>
          <radialGradient id="${id}_bg" cx="50%" cy="35%" r="72%">
            <stop offset="0%" stop-color="${bgTop}" />
            <stop offset="100%" stop-color="${bgBot}" />
          </radialGradient>
          <radialGradient id="${id}_skin" cx="44%" cy="32%" r="68%">
            <stop offset="0%" stop-color="#FFE7D1" />
            <stop offset="65%" stop-color="#F6BE95" />
            <stop offset="100%" stop-color="#D99062" />
          </radialGradient>
          <radialGradient id="${id}_hair" cx="42%" cy="28%" r="70%">
            <stop offset="0%" stop-color="#57321A" />
            <stop offset="60%" stop-color="#2E190C" />
            <stop offset="100%" stop-color="#170C05" />
          </radialGradient>
          <linearGradient id="${id}_shirt" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="${shirtTop}" />
            <stop offset="100%" stop-color="${shirtBot}" />
          </linearGradient>
          <clipPath id="${id}_clip"><rect x="0" y="0" width="220" height="220" rx="28"/></clipPath>
        </defs>
        <g clip-path="url(#${id}_clip)">
          <rect width="220" height="220" fill="url(#${id}_bg)"/>
          <circle cx="110" cy="110" r="88" fill="rgba(255,255,255,0.22)"/>
          <!-- Sparkles for higher growth stages -->
          ${stage >= 2 ? `<text x="26" y="46" font-size="18">⭐</text><text x="176" y="50" font-size="16">✨</text>` : ''}
          ${stage >= 3 ? `<text x="24" y="138" font-size="16">📘</text><text x="178" y="140" font-size="16">🌟</text>` : ''}

          <!-- Shoulders / Outfit -->
          <path d="M52 220 C56 168 78 148 110 148 C142 148 164 168 168 220 Z" fill="url(#${id}_shirt)" stroke="rgba(255,255,255,0.35)" stroke-width="2"/>
          <!-- Collar / Scholar Tie -->
          <path d="M90 150 L110 174 L130 150" fill="#FFFFFF" opacity="0.9"/>
          ${stage >= 3 ? `<path d="M107 162 L113 162 L116 196 L110 206 L104 196 Z" fill="#FACC15" stroke="#B45309" stroke-width="1"/>` : ''}
          ${stage >= 4 ? `<circle cx="136" cy="182" r="10" fill="#FACC15" stroke="#92400E" stroke-width="1.5"/><text x="136" y="186" font-size="11" text-anchor="middle">★</text>` : ''}

          <!-- Cute Ears -->
          <circle cx="56" cy="96" r="16" fill="url(#${id}_skin)"/>
          <circle cx="164" cy="96" r="16" fill="url(#${id}_skin)"/>
          <circle cx="56" cy="96" r="8" fill="#F29E84" opacity="0.55"/>
          <circle cx="164" cy="96" r="8" fill="#F29E84" opacity="0.55"/>

          <!-- Girl Pigtails behind head -->
          ${!isBoy ? `
            <circle cx="58" cy="70" r="22" fill="url(#${id}_hair)"/>
            <circle cx="162" cy="70" r="22" fill="url(#${id}_hair)"/>
            <circle cx="67" cy="64" r="6" fill="#FDE047" stroke="#EC4899" stroke-width="2"/>
            <circle cx="153" cy="64" r="6" fill="#FDE047" stroke="#EC4899" stroke-width="2"/>
          ` : ''}

          <!-- Head -->
          <ellipse cx="110" cy="98" rx="58" ry="56" fill="url(#${id}_skin)"/>

          <!-- Hair Cap -->
          ${isBoy ? `
            <path d="M53 88 C52 46 82 34 114 36 C144 38 168 54 167 88 C156 66 138 58 118 64 C96 58 72 64 53 88 Z" fill="url(#${id}_hair)"/>
            <path d="M98 40 Q108 22 122 38" fill="none" stroke="#2E190C" stroke-width="9" stroke-linecap="round"/>
          ` : `
            <path d="M52 90 C52 46 82 34 110 34 C140 34 168 48 168 90 C150 64 134 62 110 66 C86 62 70 64 52 90 Z" fill="url(#${id}_hair)"/>
          `}

          <!-- Scholar Graduation Cap at Stage 4 -->
          ${stage >= 4 ? `
            <polygon points="110,10 176,34 110,56 44,34" fill="#1E293B" stroke="#FACC15" stroke-width="2.5"/>
            <rect x="78" y="42" width="64" height="14" rx="4" fill="#0F172A"/>
            <path d="M168 37 L168 68" stroke="#FACC15" stroke-width="3"/>
            <circle cx="168" cy="70" r="5" fill="#FDE047"/>
          ` : ''}

          <!-- Smart Glasses at Stage 3+ -->
          ${stage >= 3 ? `
            <circle cx="88" cy="96" r="16" fill="rgba(255,255,255,0.22)" stroke="#334155" stroke-width="3"/>
            <circle cx="132" cy="96" r="16" fill="rgba(255,255,255,0.22)" stroke="#334155" stroke-width="3"/>
            <line x1="104" y1="96" x2="116" y2="96" stroke="#334155" stroke-width="3"/>
          ` : ''}

          <!-- Eyes -->
          <ellipse cx="88" cy="96" rx="9" ry="11" fill="#1E293B"/>
          <ellipse cx="132" cy="96" rx="9" ry="11" fill="#1E293B"/>
          <circle cx="91" cy="92" r="3.4" fill="#FFFFFF"/>
          <circle cx="135" cy="92" r="3.4" fill="#FFFFFF"/>
          <circle cx="85" cy="100" r="1.4" fill="#FFFFFF" opacity="0.8"/>
          <circle cx="129" cy="100" r="1.4" fill="#FFFFFF" opacity="0.8"/>

          <!-- Eyebrows -->
          <path d="${mood === 'oops' ? 'M76 80 Q88 74 98 82' : 'M76 79 Q88 72 99 78'}" fill="none" stroke="#3B2314" stroke-width="3" stroke-linecap="round"/>
          <path d="${mood === 'oops' ? 'M122 82 Q132 74 144 80' : 'M121 78 Q132 72 144 79'}" fill="none" stroke="#3B2314" stroke-width="3" stroke-linecap="round"/>

          <!-- Rosy Cheeks -->
          <ellipse cx="72" cy="112" rx="11" ry="6.5" fill="${blush}" opacity="0.45"/>
          <ellipse cx="148" cy="112" rx="11" ry="6.5" fill="${blush}" opacity="0.45"/>

          <!-- Cute Nose -->
          <ellipse cx="110" cy="108" rx="4" ry="3" fill="#D98A5F"/>

          <!-- Mouth -->
          <path d="${mouthPath}" fill="${mood === 'wow' ? '#BE123C' : 'none'}" stroke="#7F1D1D" stroke-width="3.6" stroke-linecap="round"/>
        </g>
      </svg>
    `;
  }

  function gainGrowth({ health = 0, smartness = 0, xp = 0, silent = false } = {}) {
    const prevStage = getStageInfo().stage;
    _profile.health = Math.max(0, Math.min(100, (_profile.health || 0) + health));
    _profile.smartness = Math.max(0, Math.min(100, (_profile.smartness || 0) + smartness));
    _profile.xp = Math.max(0, (_profile.xp || 0) + xp);
    saveProfile();
    const nextStage = getStageInfo().stage;
    if (!silent && nextStage > prevStage && root.UIRenderer) {
      const info = getStageInfo();
      root.UIRenderer.showToast(`🎉 Baby Evolved: ${info.label}!`, '🌟', 'border-amber-400');
      if (root.SoundManager && root.SoundManager.celebrate) root.SoundManager.celebrate();
    }
    return { evolved: nextStage > prevStage, stage: nextStage };
  }

  function auntyPraise(speak = true) {
    const list = tr().praise;
    const msg = list[Math.floor(Math.random() * list.length)];
    if (root.LeoMascot) root.LeoMascot.reactCelebrate(msg);
    if (speak && root.VoiceEngine && root.VoiceEngine.isEnabled()) {
      root.VoiceEngine.speak(msg, null, { rate: 0.90, pitch: 1.05, preserveMood: true, chime: 'celebrate' });
    }
    return msg;
  }

  function auntyScold(customMsg = null, speak = true) {
    const list = tr().scold;
    const msg = customMsg || list[Math.floor(Math.random() * list.length)];
    if (root.LeoMascot) root.LeoMascot.reactWrong(msg);
    if (speak && root.VoiceEngine && root.VoiceEngine.isEnabled()) {
      root.VoiceEngine.speak(msg, null, { rate: 0.92, pitch: 1.08, preserveMood: true, chime: 'retry' });
    }
    return msg;
  }

  async function openGiftChest(bonusCoins = 10, reason = 'Learning Gift Chest') {
    _profile.chestsOpened = (_profile.chestsOpened || 0) + 1;
    saveProfile();
    if (root.FirebaseBackend && root.FirebaseBackend.awardCoinsSecurely) {
      await root.FirebaseBackend.awardCoinsSecurely(bonusCoins, reason, false, bonusCoins * 5);
    } else if (root.StateStore) {
      root.StateStore.addCoinsLocal(bonusCoins, reason);
    }
    gainGrowth({ health: 4, smartness: 6, xp: 15 });
    if (root.SoundManager && root.SoundManager.celebrate) root.SoundManager.celebrate();
    const t = tr();
    const modal = document.getElementById('modal-container');
    if (modal) {
      modal.innerHTML = `
        <div class="fixed inset-0 z-[90] flex items-center justify-center bg-black/70 backdrop-blur-sm p-5">
          <div class="glossy-3d-card max-w-[330px] w-full rounded-3xl p-6 text-center space-y-3 border-2 border-amber-300">
            <div class="text-6xl animate-bounce">🎁</div>
            <h3 class="font-display font-black text-lg text-amber-300">${esc(t.chestTitle)}</h3>
            <p class="text-xs text-purple-100 leading-relaxed">${esc(t.chestSub)}</p>
            <div class="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-amber-400/20 border border-amber-300 text-amber-200 font-display font-black text-xl">
              +${bonusCoins} 🪙
            </div>
            <div class="text-[11px] text-emerald-300 font-bold">+4 ${esc(t.health)} · +6 ${esc(t.smartness)} · +15 XP</div>
            <button onclick="UIRenderer.closeModal()" class="btn-3d btn-3d-gold w-full py-3 rounded-2xl font-display font-black text-xs text-void">Yay! Awesome!</button>
          </div>
        </div>
      `;
    }
  }

  async function buyItem(itemId) {
    const item = SHOP_ITEMS.find((x) => x.id === itemId);
    if (!item) return;
    const t = tr();
    const coins = (root.StateStore && root.StateStore.state && root.StateStore.state.player.coins) || 0;
    if (coins < item.cost) {
      if (root.SoundManager) root.SoundManager.incorrect();
      auntyScold(t.notEnough, true);
      if (root.UIRenderer) root.UIRenderer.showToast(t.notEnough, '🪙', 'border-rose-400');
      return;
    }
    const lang = getLang();
    const itemName = item[lang] || item.en;
    const spendCost = Math.max(0, Math.floor(item.cost));
    if (root.StateStore) root.StateStore.addCoinsLocal(-spendCost, `Baby Shop: ${item.en}`);
    if (root.FirebaseBackend && root.FirebaseBackend.db && root.FirebaseBackend.uid && root.firebase && root.firebase.firestore) {
      try {
        await root.FirebaseBackend.db.collection('users').doc(root.FirebaseBackend.uid).update({
          coins: root.firebase.firestore.FieldValue.increment(-spendCost),
          lastCoinUpdate: root.firebase.firestore.FieldValue.serverTimestamp()
        });
      } catch (e) {}
    }
    _profile.itemsOwned[item.id] = (_profile.itemsOwned[item.id] || 0) + 1;
    _profile.totalFed = (_profile.totalFed || 0) + 1;
    gainGrowth({ health: item.health, smartness: item.smart, xp: item.xp });
    if (root.SoundManager) root.SoundManager.coin();
    const msg = t.boughtMsg(itemName);
    if (root.UIRenderer) {
      root.UIRenderer.showToast(msg, item.icon, 'border-emerald-400');
      root.UIRenderer.renderScreen('baby-hub');
    }
    auntyPraise(true);
  }

  function saveSetup(gender, ageBand, nameInput) {
    _profile.gender = gender === 'boy' ? 'boy' : 'girl';
    _profile.ageBand = ['3-5', '6-8', '9-12'].includes(ageBand) ? ageBand : '6-8';
    _profile.name = String(nameInput || '').trim().slice(0, 16);
    _profile.configured = true;
    saveProfile();
    if (root.SoundManager) root.SoundManager.correct();
    if (root.UIRenderer) {
      root.UIRenderer.renderScreen('baby-hub');
      root.UIRenderer.showToast('Buddy ready to learn!', '🎉', 'border-amber-300');
    }
    auntyPraise(true);
  }

  function openEditMode() {
    _profile.configured = false;
    saveProfile();
    if (root.UIRenderer) root.UIRenderer.renderScreen('baby-hub');
  }

  function renderHomeMiniCard() {
    const t = tr();
    const st = getStageInfo();
    const name = _profile.name || (_profile.gender === 'boy' ? t.boy : t.girl);
    return `
      <button onclick="SoundManager.click(); Router.navigate('baby-hub')" class="btn-3d glossy-3d-card w-full rounded-3xl p-3 flex items-center gap-3 text-left border-amber-300/60">
        <div class="w-[62px] h-[62px] rounded-2xl overflow-hidden border-2 border-amber-300 shrink-0 shadow-lg">
          ${renderBabySvg(62, 'happy')}
        </div>
        <div class="flex-1 min-w-0">
          <div class="flex items-center justify-between gap-2">
            <div class="font-display font-black text-xs text-white truncate">${esc(name)}</div>
            <span class="text-[10px] font-bold text-amber-200 whitespace-nowrap">${esc(_profile.ageBand)} yrs · Lv.${st.stage}</span>
          </div>
          <div class="text-[10px] text-purple-100/90 truncate">${esc(st.label)}</div>
          <div class="grid grid-cols-2 gap-2 mt-1.5">
            <div>
              <div class="flex justify-between text-[9px] font-bold text-rose-200"><span>❤️ ${esc(t.health)}</span><span class="tabular-nums">${_profile.health}%</span></div>
              <div class="h-1.5 rounded-full bg-black/40 overflow-hidden"><div class="h-full bg-gradient-to-r from-rose-400 to-emerald-400" style="width:${_profile.health}%"></div></div>
            </div>
            <div>
              <div class="flex justify-between text-[9px] font-bold text-cyan-200"><span>🧠 ${esc(t.smartness)}</span><span class="tabular-nums">${_profile.smartness}%</span></div>
              <div class="h-1.5 rounded-full bg-black/40 overflow-hidden"><div class="h-full bg-gradient-to-r from-cyan-400 to-amber-300" style="width:${_profile.smartness}%"></div></div>
            </div>
          </div>
        </div>
      </button>
    `;
  }

  let _draftGender = _profile.gender;
  let _draftAge = _profile.ageBand;

  function selectDraftGender(g) {
    _draftGender = g;
    document.querySelectorAll('[data-draft-gender]').forEach((btn) => {
      const active = btn.dataset.draftGender === g;
      btn.className = active
        ? 'btn-3d glossy-3d-card rounded-2xl p-3 flex flex-col items-center gap-1.5 border-2 border-amber-300 ring-2 ring-amber-300/60'
        : 'btn-3d glass-card rounded-2xl p-3 flex flex-col items-center gap-1.5 opacity-75';
    });
  }

  function selectDraftAge(a) {
    _draftAge = a;
    document.querySelectorAll('[data-draft-age]').forEach((btn) => {
      const active = btn.dataset.draftAge === a;
      btn.className = active
        ? 'btn-3d py-2.5 rounded-xl font-display font-black text-xs bg-amber-400 text-slate-950 border-2 border-amber-100'
        : 'btn-3d py-2.5 rounded-xl font-bold text-xs glass-card text-purple-100';
    });
  }

  function renderHubScreen() {
    const t = tr();
    const lang = getLang();
    const st = getStageInfo();
    const coins = (root.StateStore && root.StateStore.state && root.StateStore.state.player.coins) || 0;

    if (!_profile.configured) {
      _draftGender = _profile.gender || 'girl';
      _draftAge = _profile.ageBand || '6-8';
      return `
        <div class="flex-1 flex flex-col overflow-hidden screen-transition">
          ${root.UIRenderer.renderTopBar({ title: t.screenTitle })}
          <div class="flex-1 overflow-y-auto no-scrollbar px-4 pb-[84px] space-y-4">
            ${root.LeoMascot ? root.LeoMascot.renderBanner({ compact: true, bubble: t.setupSub }) : ''}
            <section class="glossy-3d-card rounded-3xl p-4 space-y-4">
              <div class="text-center">
                <h2 class="font-display font-black text-base text-amber-200">${esc(t.setupTitle)}</h2>
                <p class="text-[11px] text-purple-100/85 mt-1">${esc(t.setupSub)}</p>
              </div>
              <div>
                <div class="text-xs font-bold text-cyan-200 mb-2">${esc(t.genderLabel)}</div>
                <div class="grid grid-cols-2 gap-3">
                  <button type="button" data-draft-gender="girl" onclick="SoundManager.click(); BabyAvatarSystem.selectDraftGender('girl')" class="btn-3d ${_draftGender === 'girl' ? 'glossy-3d-card border-2 border-amber-300 ring-2 ring-amber-300/60' : 'glass-card opacity-75'} rounded-2xl p-3 flex flex-col items-center gap-1.5">
                    ${renderBabySvg(86, 'happy', 'girl', 1)}
                    <span class="font-bold text-xs text-white">${esc(t.girl)}</span>
                  </button>
                  <button type="button" data-draft-gender="boy" onclick="SoundManager.click(); BabyAvatarSystem.selectDraftGender('boy')" class="btn-3d ${_draftGender === 'boy' ? 'glossy-3d-card border-2 border-amber-300 ring-2 ring-amber-300/60' : 'glass-card opacity-75'} rounded-2xl p-3 flex flex-col items-center gap-1.5">
                    ${renderBabySvg(86, 'happy', 'boy', 1)}
                    <span class="font-bold text-xs text-white">${esc(t.boy)}</span>
                  </button>
                </div>
              </div>
              <div>
                <div class="text-xs font-bold text-cyan-200 mb-2">${esc(t.ageLabel)}</div>
                <div class="grid grid-cols-3 gap-2">
                  ${['3-5', '6-8', '9-12'].map((band) => `
                    <button type="button" data-draft-age="${band}" onclick="SoundManager.click(); BabyAvatarSystem.selectDraftAge('${band}')" class="btn-3d py-2.5 rounded-xl text-xs ${_draftAge === band ? 'font-display font-black bg-amber-400 text-slate-950 border-2 border-amber-100' : 'font-bold glass-card text-purple-100'}">${band} yrs</button>
                  `).join('')}
                </div>
              </div>
              <input id="baby-name-input" type="text" maxlength="16" value="${esc(_profile.name)}" placeholder="${esc(t.namePlaceholder)}" class="w-full rounded-xl bg-black/40 border border-white/25 px-3.5 py-2.5 text-sm font-bold text-white text-center" />
              <button type="button" onclick="BabyAvatarSystem.saveSetup(BabyAvatarSystem.getDraftGender(), BabyAvatarSystem.getDraftAge(), document.getElementById('baby-name-input').value)" class="btn-3d btn-3d-gold w-full py-3.5 rounded-2xl font-display font-black text-xs text-void">${esc(t.saveBuddy)} ✨</button>
            </section>
          </div>
        </div>
      `;
    }

    const displayName = _profile.name || (_profile.gender === 'boy' ? t.boy : t.girl);
    const foods = SHOP_ITEMS.filter((i) => i.cat === 'food');
    const boosts = SHOP_ITEMS.filter((i) => i.cat === 'boost');

    const renderCard = (item) => {
      const title = item[lang] || item.en;
      const owned = _profile.itemsOwned[item.id] || 0;
      const canBuy = coins >= item.cost;
      return `
        <div class="glossy-3d-card rounded-2xl p-2.5 flex flex-col justify-between gap-2 text-center">
          <div class="w-12 h-12 mx-auto rounded-2xl bg-gradient-to-br ${item.color} flex items-center justify-center text-2xl shadow-lg border border-white/40">${item.icon}</div>
          <div>
            <div class="font-bold text-xs text-white truncate">${esc(title)}</div>
            <div class="text-[10px] text-emerald-200 tabular-nums">${item.health ? `❤️+${item.health}` : ''}${item.health && item.smart ? ' · ' : ''}${item.smart ? `🧠+${item.smart}` : ''}</div>
            ${owned ? `<div class="text-[9px] text-amber-200/90">${esc(t.owned)}: ${owned}</div>` : ''}
          </div>
          <button type="button" onclick="BabyAvatarSystem.buyItem('${item.id}')" class="btn-3d w-full py-2 rounded-xl font-display font-black text-[11px] ${canBuy ? 'btn-3d-gold text-void' : 'bg-white/10 text-slate-300 border border-white/15'}">${esc(t.buy)} · ${item.cost} 🪙</button>
        </div>
      `;
    };

    return `
      <div class="flex-1 flex flex-col overflow-hidden screen-transition">
        ${root.UIRenderer.renderTopBar({ title: t.screenTitle })}
        <div class="flex-1 overflow-y-auto no-scrollbar px-4 pb-[84px] space-y-3.5">
          ${root.LeoMascot ? root.LeoMascot.renderBanner({ compact: true }) : ''}

          <section class="glossy-3d-card rounded-3xl p-4 space-y-3 border-amber-300/60">
            <div class="flex items-center gap-3.5">
              <div class="w-[96px] h-[96px] rounded-3xl overflow-hidden border-2 border-amber-300 shadow-xl shrink-0">
                ${renderBabySvg(96, _profile.health >= 50 ? 'happy' : 'wow')}
              </div>
              <div class="flex-1 min-w-0 space-y-1.5">
                <div class="flex items-center justify-between gap-1">
                  <h2 class="font-display font-black text-base text-white truncate">${esc(displayName)}</h2>
                  <button type="button" onclick="BabyAvatarSystem.openEditMode()" class="text-[10px] font-bold text-amber-200 underline whitespace-nowrap">${esc(t.editBuddy)}</button>
                </div>
                <div class="text-[11px] font-bold text-cyan-200">${esc(st.label)} · Stage ${st.stage}/4 · ${_profile.ageBand} yrs</div>
                <div>
                  <div class="flex justify-between text-[10px] font-bold text-rose-200"><span>❤️ ${esc(t.health)}</span><span class="tabular-nums">${_profile.health}%</span></div>
                  <div class="h-2 rounded-full bg-black/45 overflow-hidden"><div class="h-full bg-gradient-to-r from-rose-500 via-amber-400 to-emerald-400 transition-all" style="width:${_profile.health}%"></div></div>
                </div>
                <div>
                  <div class="flex justify-between text-[10px] font-bold text-cyan-200"><span>🧠 ${esc(t.smartness)}</span><span class="tabular-nums">${_profile.smartness}%</span></div>
                  <div class="h-2 rounded-full bg-black/45 overflow-hidden"><div class="h-full bg-gradient-to-r from-sky-400 via-violet-400 to-amber-300 transition-all" style="width:${_profile.smartness}%"></div></div>
                </div>
                <div>
                  <div class="flex justify-between text-[10px] font-bold text-amber-200"><span>🌟 ${esc(t.growth)}</span><span class="tabular-nums">${_profile.xp} XP (${st.pct}%)</span></div>
                  <div class="h-1.5 rounded-full bg-black/45 overflow-hidden"><div class="h-full bg-gradient-to-r from-amber-300 to-pink-400" style="width:${st.pct}%"></div></div>
                </div>
              </div>
            </div>
          </section>

          <section class="space-y-2">
            <div>
              <h3 class="font-display font-black text-sm text-amber-200">🛍️ ${esc(t.shopTitle)}</h3>
              <p class="text-[11px] text-purple-200/85">${esc(t.shopSub)}</p>
            </div>
            <div class="text-xs font-bold text-emerald-300 pt-1">${esc(t.foodsCat)}</div>
            <div class="grid grid-cols-2 gap-2.5">${foods.map(renderCard).join('')}</div>
            <div class="text-xs font-bold text-cyan-300 pt-2">${esc(t.boostCat)}</div>
            <div class="grid grid-cols-2 gap-2.5">${boosts.map(renderCard).join('')}</div>
          </section>
        </div>
      </div>
    `;
  }

  root.BabyAvatarSystem = {
    SHOP_ITEMS,
    getProfile: () => ({ ..._profile }),
    getStageInfo,
    gainGrowth,
    auntyPraise,
    auntyScold,
    openGiftChest,
    buyItem,
    saveSetup,
    openEditMode,
    selectDraftGender,
    selectDraftAge,
    getDraftGender: () => _draftGender,
    getDraftAge: () => _draftAge,
    renderBabySvg,
    renderHomeMiniCard,
    renderHubScreen
  };
})(window);
