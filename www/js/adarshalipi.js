/**
 * Brain Challenge — Digital Adarshalipi & Bornoporichoy + Prayers & Devi Saraswati Mantra
 * Authentic Bengali foundational learning modeled on Ishwar Chandra Vidyasagar's Bornoporichoy
 * & classic Adarshalipi, plus universal morning prayers & Saraswati Pushpanjali/Pranam mantras.
 */
(function (root) {
  'use strict';

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function jsStr(str) {
    return String(str == null ? '' : str)
      .replace(/\\/g, '\\\\').replace(/'/g, "\\'")
      .replace(/\r?\n/g, ' ');
  }

  function getLang() {
    return root.getGlobalLang ? root.getGlobalLang() : 'en';
  }

  const BN_DIGITS = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
  const HI_DIGITS = ['०', '१', '२', '३', '४', '५', '६', '७', '८', '९'];
  function toBnNum(n) { return String(n).replace(/\d/g, (d) => BN_DIGITS[Number(d)]); }
  function toHiNum(n) { return String(n).replace(/\d/g, (d) => HI_DIGITS[Number(d)]); }

  function speakText(text, langCode = 'bn-IN', opts = {}) {
    if (root.HumanVoiceEngine) {
      return root.HumanVoiceEngine.speak(text, langCode, {
        mode: opts.mode || 'rhyme',
        rate: opts.rate != null ? opts.rate : undefined,
        pitch: opts.pitch != null ? opts.pitch : 1.04,
        force: Boolean(opts.force),
        audioFile: opts.audioFile || null,
        ttsText: opts.ttsText
      });
    }
    if (root.NaturalVoiceEngine) {
      return root.NaturalVoiceEngine.speak(text, langCode, {
        mode: opts.mode || 'rhyme',
        rate: opts.rate != null ? opts.rate : undefined,
        pitch: opts.pitch != null ? opts.pitch : 1.04,
        force: Boolean(opts.force),
        ttsText: opts.ttsText
      });
    }
    if (root.VoiceEngine) {
      return root.VoiceEngine.speak(text, langCode, {
        rate: opts.rate != null ? opts.rate : 0.92,
        pitch: opts.pitch != null ? opts.pitch : 1.04,
        chime: opts.chime !== undefined ? opts.chime : 'tap',
        force: Boolean(opts.force)
      });
    }
    try {
      if ('speechSynthesis' in root) {
        root.speechSynthesis.cancel();
        const clean = (root.NaturalVoiceEngine && root.NaturalVoiceEngine.applyPhonetics)
          ? root.NaturalVoiceEngine.applyPhonetics(text, langCode)
          : String(text || '').replace(/[।॥]+/g, '. ').replace(/[“”‘’"'`,;:(){}\[\]*•#·~_|/\\^-]+/g, ' ').replace(/\s+/g, ' ').trim();
        const u = new SpeechSynthesisUtterance(clean);
        u.lang = langCode; u.rate = opts.rate || 0.92; u.pitch = opts.pitch || 1.02;
        root.speechSynthesis.speak(u);
      }
    } catch (e) {}
  }

  function badgeSvg(ch, c1 = '#f59e0b', c2 = '#ea580c') {
    const safe = esc(ch);
    const id = 'ad_' + ch.charCodeAt(0) + '_' + ch.length;
    return `<svg viewBox="0 0 64 64" class="w-12 h-12 shrink-0" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="${id}" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="${c1}"/>
          <stop offset="100%" stop-color="${c2}"/>
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="16" fill="url(#${id})"/>
      <rect x="3" y="3" width="58" height="58" rx="13" fill="none" stroke="rgba(255,255,255,0.4)" stroke-width="1.5"/>
      <text x="32" y="42" text-anchor="middle" font-size="30" font-weight="900" fill="#ffffff">${safe}</text>
    </svg>`;
  }

  /* --------------------------------------------------------------------------
   * PART 1 — স্বরবর্ণ (11) ও ব্যঞ্জনবর্ণ (39) with Multiple Illustrative Words
   * -------------------------------------------------------------------------- */
  const SWAR = [
    { ch: 'অ', name: 'স্বর অ', words: ['অজগর (Ajagar)', 'অলি (Oli)', 'অমর (Amar)'], icon: '🐍', speak: 'অ। অ-এ অজগর, অলি, অমর।' },
    { ch: 'আ', name: 'স্বর আ', words: ['আম (Mango)', 'আতা (Custard Apple)', 'আকাশ (Sky)'], icon: '🥭', speak: 'আ। আ-এ আম, আতা, আকাশ।' },
    { ch: 'ই', name: 'হ্রস্ব ই', words: ['ইঁদুর (Mouse)', 'ইলিশ (Hilsa)', 'ইট (Brick)'], icon: '🐟', speak: 'হ্রস্ব ই। ই-এ ইঁদুর, ইলিশ, ইট।' },
    { ch: 'ঈ', name: 'দীর্ঘ ঈ', words: ['ঈগল (Eagle)', 'ঈদ (Eid)', 'ঈশ্বর (God)'], icon: '🦅', speak: 'দীর্ঘ ঈ। ঈ-এ ঈগল, ঈদ, ঈশ্বর।' },
    { ch: 'উ', name: 'হ্রস্ব উ', words: ['উট (Camel)', 'উল (Wool)', 'উঠান (Courtyard)'], icon: '🐪', speak: 'হ্রস্ব উ। উ-এ উট, উল, উঠান।' },
    { ch: 'ঊ', name: 'দীর্ঘ ঊ', words: ['ঊষা (Dawn)', 'ঊর্ধ্ব (Upward)', 'ঊন (Less)'], icon: '🌅', speak: 'দীর্ঘ ঊ। ঊ-এ ঊষা, ঊর্ধ্ব।' },
    { ch: 'ঋ', name: 'ঋ', words: ['ঋষি (Sage)', 'ঋতু (Season)', 'ঋণ (Debt)'], icon: '🧘', speak: 'ঋ। ঋ-এ ঋষি, ঋতু, ঋণ।' },
    { ch: 'এ', name: 'এ', words: ['একতারা (Ektara)', 'এলাচ (Cardamom)', 'এক (One)'], icon: '🎶', speak: 'এ। এ-এ একতারা, এলাচ, এক।' },
    { ch: 'ঐ', name: 'ঐ', words: ['ঐরাবত (Airavata)', 'ঐক্য (Unity)', 'ঐতিহ্য (Heritage)'], icon: '🐘', speak: 'ঐ। ঐ-এ ঐরাবত, ঐক্য, ঐতিহ্য।' },
    { ch: 'ও', name: 'ও', words: ['ওল (Yam)', 'ওজন (Weight)', 'ওড়না (Scarf)'], icon: '⚖️', speak: 'ও। ও-এ ওল, ওজন, ওড়না।' },
    { ch: 'ঔ', name: 'ঔ', words: ['ঔষধ (Medicine)', 'ঔষধি (Herb)', 'ঔদার্য (Generosity)'], icon: '🌿', speak: 'ঔ। ঔ-এ ঔষধ, ঔষধি, ঔদার্য।' }
  ];

  const BYANJON = [
    { ch: 'ক', words: ['কমল', 'কলম', 'কাক'], icon: '🪷', speak: 'ক। ক-এ কমল, কলম, কাক।' },
    { ch: 'খ', words: ['খরগোশ', 'খাতা', 'খেলনা'], icon: '🐇', speak: 'খ। খ-এ খরগোশ, খাতা, খেলনা।' },
    { ch: 'গ', words: ['গরু', 'গাছ', 'গোলাপ'], icon: '🌹', speak: 'গ। গ-এ গরু, গাছ, গোলাপ।' },
    { ch: 'ঘ', words: ['ঘর', 'ঘড়ি', 'ঘুঘু'], icon: '🏠', speak: 'ঘ। ঘ-এ ঘর, ঘড়ি, ঘুঘু।' },
    { ch: 'ঙ', words: ['ব্যাঙ', 'রঙ', 'সং'], icon: '🐸', speak: 'উঁঅ। ব্যাঙ, রঙ।' },
    { ch: 'চ', words: ['চাঁদ', 'চশমা', 'চাবি'], icon: '🌙', speak: 'চ। চ-এ চাঁদ, চশমা, চাবি।' },
    { ch: 'ছ', words: ['ছাতা', 'ছবি', 'ছাগল'], icon: '☂️', speak: 'ছ। ছ-এ ছাতা, ছবি, ছাগল।' },
    { ch: 'জ', words: ['জল', 'জাহাজ', 'জাম'], icon: '🚢', speak: 'জ। জ-এ জল, জাহাজ, জাম।' },
    { ch: 'ঝ', words: ['ঝর্ণা', 'ঝুড়ি', 'ঝিনুক'], icon: '🧺', speak: 'ঝ। ঝ-এ ঝর্ণা, ঝুড়ি, ঝিনুক।' },
    { ch: 'ঞ', words: ['মিঞা', 'বিজ্ঞান (জ্ঞ)', 'পঞ্চ'], icon: '✨', speak: 'ইঁঅ। মিঞা, পঞ্চ।' },
    { ch: 'ট', words: ['টিয়া', 'টুপি', 'টাকা'], icon: '🦜', speak: 'ট। ট-এ টিয়া, টুপি, টাকা।' },
    { ch: 'ঠ', words: ['ঠেলাগাড়ি', 'ঠোঁট', 'ঠিক'], icon: '🛒', speak: 'ঠ। ঠ-এ ঠেলাগাড়ি, ঠোঁট, ঠিক।' },
    { ch: 'ড', words: ['ডাব', 'ডিম', 'ডানা'], icon: '🥥', speak: 'ড। ড-এ ডাব, ডিম, ডানা।' },
    { ch: 'ঢ', words: ['ঢোল', 'ঢাক', 'ঢাল'], icon: '🥁', speak: 'ঢ। ঢ-এ ঢোল, ঢাক, ঢাল।' },
    { ch: 'ণ', words: ['হরিণ', 'বাণ', 'কণা'], icon: '🦌', speak: 'মূর্ধন্য ণ। হরিণ, বাণ, কণা।' },
    { ch: 'ত', words: ['তারা', 'তালা', 'তিমি'], icon: '⭐', speak: 'ত। ত-এ তারা, তালা, তিমি।' },
    { ch: 'থ', words: ['থালা', 'থলি', 'থামা'], icon: '🍽️', speak: 'থ। থ-এ থালা, থলি।' },
    { ch: 'দ', words: ['দোয়াত', 'দই', 'দরজা'], icon: '🚪', speak: 'দ। দ-এ দোয়াত, দই, দরজা।' },
    { ch: 'ধ', words: ['ধান', 'ধনুক', 'ধরা'], icon: '🌾', speak: 'ধ। ধ-এ ধান, ধনুক, ধরা।' },
    { ch: 'ন', words: ['নৌকা', 'নদী', 'নাম'], icon: '⛵', speak: 'দন্ত্য ন। ন-এ নৌকা, নদী, নাম।' },
    { ch: 'প', words: ['পাতা', 'পাখি', 'পানি'], icon: '🍃', speak: 'প। প-এ পাতা, পাখি, পানি।' },
    { ch: 'ফ', words: ['ফুল', 'ফল', 'ফড়িং'], icon: '🌸', speak: 'ফ। ফ-এ ফুল, ফল, ফড়িং।' },
    { ch: 'ব', words: ['বই', 'বক', 'বাঘ'], icon: '📚', speak: 'ব। ব-এ বই, বক, বাঘ।' },
    { ch: 'ভ', words: ['ভালুক', 'ভাত', 'ভোর'], icon: '🐻', speak: 'ভ। ভ-এ ভালুক, ভাত, ভোর।' },
    { ch: 'ম', words: ['ময়ূর', 'মাছ', 'মা'], icon: '🦚', speak: 'ম। ম-এ ময়ূর, মাছ, মা।' },
    { ch: 'য', words: ['যাত্রা', 'যন্ত্র', 'যমুনা'], icon: '🧭', speak: 'অন্তঃস্থ য। যাত্রা, যন্ত্র।' },
    { ch: 'র', words: ['রবি', 'রাত', 'রাজহাঁস'], icon: '☀️', speak: 'র। র-এ রবি, রাত, রাজহাঁস।' },
    { ch: 'ল', words: ['লাটিম', 'লবণ', 'লেখা'], icon: '✍️', speak: 'ল। ল-এ লাটিম, লবণ, লেখা।' },
    { ch: 'শ', words: ['শাপলা', 'শীত', 'শব্দ'], icon: '🌺', speak: 'তালব্য শ। শাপলা, শীত, শব্দ।' },
    { ch: 'ষ', words: ['ষাঁড়', 'ষোল', 'বর্ষা'], icon: '🌧️', speak: 'মূর্ধন্য ষ। ষাঁড়, বর্ষা।' },
    { ch: 'স', words: ['সূর্য', 'সিংহ', 'সত্য'], icon: '🦁', speak: 'দন্ত্য স। সূর্য, সিংহ, সত্য।' },
    { ch: 'হ', words: ['হাতি', 'হাসি', 'হাত'], icon: '🐘', speak: 'হ। হ-এ হাতি, হাসি, হাত।' },
    { ch: 'ড়', words: ['গাড়ি', 'বাড়ি', 'ঘোড়া'], icon: '🚗', speak: 'ড-এ শূন্য ড়। গাড়ি, বাড়ি, ঘোড়া।' },
    { ch: 'ঢ়', words: ['আষাঢ়', 'গাঢ়', 'দৃঢ়'], icon: '☁️', speak: 'ঢ-এ শূন্য ঢ়। আষাঢ়, গাঢ়।' },
    { ch: 'য়', words: ['ময়না', 'নয়ন', 'বায়ু'], icon: '🌤️', speak: 'অন্তঃস্থ য়। ময়না, নয়ন, বায়ু।' },
    { ch: 'ৎ', words: ['মৎস্য', 'উৎসব', 'হঠাৎ'], icon: '🎉', speak: 'খণ্ড ত। মৎস্য, উৎসব, হঠাৎ।' },
    { ch: 'ং', words: ['বাংলা', 'রংধনু', 'সিংহ'], icon: '🌈', speak: 'অনুস্বার। বাংলা, রংধনু।' },
    { ch: 'ঃ', words: ['দুঃখ', 'পুনঃ', 'অতঃপর'], icon: '🙏', speak: 'বিসর্গ। দুঃখ, অতঃপর।' },
    { ch: 'ঁ', words: ['চাঁদ', 'হাঁস', 'কাঁঠাল'], icon: '🌕', speak: 'চন্দ্রবিন্দু। চাঁদ, হাঁস, কাঁঠাল।' }
  ];

  /* --------------------------------------------------------------------------
   * PART 2 — কার-চিহ্ন (10 Matras) & যুক্তাক্ষর (18 Conjunct Letters)
   * -------------------------------------------------------------------------- */
  const CONSONANT_PICK = ['ক', 'খ', 'গ', 'চ', 'জ', 'ত', 'দ', 'ন', 'প', 'ব', 'ম', 'র', 'ল', 'স', 'হ'];
  const MATRAS = [
    { sign: 'া', name: 'আ-কার', en: 'aa-kar', example: 'কাক', make: (c) => c + 'া', spell: (c) => `${c}-এ আ-কারে ${c}া` },
    { sign: 'ি', name: 'হ্রস্ব ই-কার', en: 'i-kar', example: 'কিছ', make: (c) => c + 'ি', spell: (c) => `${c}-এ হ্রস্ব ই-কারে ${c}ি` },
    { sign: 'ী', name: 'দীর্ঘ ঈ-কার', en: 'ee-kar', example: 'কীট', make: (c) => c + 'ী', spell: (c) => `${c}-এ দীর্ঘ ঈ-কারে ${c}ী` },
    { sign: 'ু', name: 'হ্রস্ব উ-কার', en: 'u-kar', example: 'কুল', make: (c) => c + 'ু', spell: (c) => `${c}-এ হ্রস্ব উ-কারে ${c}ু` },
    { sign: 'ূ', name: 'দীর্ঘ ঊ-কার', en: 'oo-kar', example: 'কূপ', make: (c) => c + 'ূ', spell: (c) => `${c}-এ দীর্ঘ ঊ-কারে ${c}ূ` },
    { sign: 'ৃ', name: 'ঋ-কার', en: 'ri-kar', example: 'কৃষক', make: (c) => c + 'ৃ', spell: (c) => `${c}-এ ঋ-কারে ${c}ৃ` },
    { sign: 'ে', name: 'এ-কার', en: 'e-kar', example: 'কেশ', make: (c) => c + 'ে', spell: (c) => `${c}-এ এ-কারে ${c}ে` },
    { sign: 'ৈ', name: 'ঐ-কার', en: 'oi-kar', example: 'কৈলাস', make: (c) => c + 'ৈ', spell: (c) => `${c}-এ ঐ-কারে ${c}ৈ` },
    { sign: 'ো', name: 'ও-কার', en: 'o-kar', example: 'কোকিল', make: (c) => c + 'ো', spell: (c) => `${c}-এ ও-কারে ${c}ো` },
    { sign: 'ৌ', name: 'ঔ-কার', en: 'ou-kar', example: 'কৌতুহল', make: (c) => c + 'ৌ', spell: (c) => `${c}-এ ঔ-কারে ${c}ৌ` }
  ];

  const JUKTAKKHOR = [
    { conj: 'ক্ষ', break: 'ক্ + ষ', words: ['ক্ষমা', 'শিক্ষা', 'অক্ষর'], speak: 'ক-এ হসন্ত যোগ ষ সমান ক্ষ। যেমন: ক্ষমা, শিক্ষা, অক্ষর।' },
    { conj: 'জ্ঞ', break: 'জ্ + ঞ', words: ['জ্ঞান', 'বিজ্ঞান', 'প্রজ্ঞা'], speak: 'জ-এ হসন্ত যোগ ঞ সমান জ্ঞ। যেমন: জ্ঞান, বিজ্ঞান, প্রজ্ঞা।' },
    { conj: 'ত্র', break: 'ত্ + র', words: ['ত্রিভুজ', 'মিত্র', 'ছাত্র'], speak: 'ত-এ হসন্ত যোগ র সমান ত্র। যেমন: ত্রিভুজ, মিত্র, ছাত্র।' },
    { conj: 'শ্র', break: 'শ্ + র', words: ['শ্রম', 'শ্রেষ্ঠ', 'শ্রদ্ধা'], speak: 'শ-এ হসন্ত যোগ র সমান শ্র। যেমন: শ্রম, শ্রেষ্ঠ, শ্রদ্ধা।' },
    { conj: 'ন্ত', break: 'ন্ + ত', words: ['শান্তি', 'বসন্ত', 'অন্তর'], speak: 'ন-এ হসন্ত যোগ ত সমান ন্ত। যেমন: শান্তি, বসন্ত, অন্তর।' },
    { conj: 'ষ্ট', break: 'ষ্ + ট', words: ['কষ্ট', 'মিষ্টি', 'বৃষ্টি'], speak: 'ষ-এ হসন্ত যোগ ট সমান ষ্ট। যেমন: কষ্ট, মিষ্টি, বৃষ্টি।' },
    { conj: 'ক্র', break: 'ক্ + র', words: ['চক্র', 'ক্রিকেট', 'বক্র'], speak: 'ক-এ হসন্ত যোগ র সমান ক্র। যেমন: চক্র, ক্রিকেট।' },
    { conj: 'প্র', break: 'প্ + র', words: ['প্রভাত', 'প্রণাম', 'প্রেম'], speak: 'প-এ হসন্ত যোগ র সমান প্র। যেমন: প্রভাত, প্রণাম, প্রেম।' },
    { conj: 'স্ত', break: 'স্ + ত', words: ['বস্তু', 'পুস্তক', 'সমস্ত'], speak: 'স-এ হসন্ত যোগ ত সমান স্ত। যেমন: বস্তু, পুস্তক, সমস্ত।' },
    { conj: 'ন্ধ', break: 'ন্ + ধ', words: ['বন্ধু', 'গন্ধ', 'সন্ধ্যা'], speak: 'ন-এ হসন্ত যোগ ধ সমান ন্ধ। যেমন: বন্ধু, গন্ধ, সন্ধ্যা।' },
    { conj: 'ম্প', break: 'ম্ + প', words: ['কম্পন', 'চম্পা', 'সম্পদ'], speak: 'ম-এ হসন্ত যোগ প সমান ম্প। যেমন: কম্পন, সম্পদ।' },
    { conj: 'ল্প', break: 'ল্ + প', words: ['গল্প', 'শিল্প', 'অল্প'], speak: 'ল-এ হসন্ত যোগ প সমান ল্প। যেমন: গল্প, শিল্প, অল্প।' },
    { conj: 'ক্ষ্ম', break: 'ক্ + ষ + ম', words: ['লক্ষ্মী', 'সূক্ষ্ম'], speak: 'ক, ষ, ও ম মিলে হয় ক্ষ্ম। যেমন: লক্ষ্মী, সূক্ষ্ম।' },
    { conj: 'দ্ব', break: 'দ্ + ব', words: ['দ্বীপ', 'দ্বিতীয়', 'বিদ্বান'], speak: 'দ-এ হসন্ত যোগ ব সমান দ্ব। যেমন: দ্বীপ, দ্বিতীয়, বিদ্বান।' },
    { conj: 'ত্ত', break: 'ত্ + ত', words: ['উত্তম', 'সত্তর', 'মত্ত'], speak: 'ত-এ হসন্ত যোগ ত সমান ত্ত। যেমন: উত্তম, সত্তর।' },
    { conj: 'গ্ন', break: 'গ্ + ন', words: ['অগ্নি', 'মগ্ন', 'ভগ্ন'], speak: 'গ-এ হসন্ত যোগ ন সমান গ্ন। যেমন: অগ্নি, মগ্ন।' },
    { conj: 'শ্চ', break: 'শ্ + চ', words: ['নিশ্চয়', 'পশ্চিম', 'আশ্চর্য'], speak: 'শ-এ হসন্ত যোগ চ সমান শ্চ। যেমন: নিশ্চয়, পশ্চিম, আশ্চর্য।' },
    { conj: 'ঞ্জ', break: 'ঞ্ + জ', words: ['অঞ্জলি', 'মঞ্জরী', 'গুঞ্জন'], speak: 'ঞ-এ হসন্ত যোগ জ সমান ঞ্জ। যেমন: অঞ্জলি, মঞ্জরী, গুঞ্জন।' }
  ];

  /* --------------------------------------------------------------------------
   * PART 2B — ENGLISH CURRICULUM (Aa–Zz + Phonics + Rhyme + 3 Words + Sight Words)
   * -------------------------------------------------------------------------- */
  const EN_ALPHA = [
    { ch: 'A', small: 'a', phonetic: '/æ/', name: 'A a', rhyme: 'A is for Apple, sweet and red', words: ['Apple', 'Ant', 'Aeroplane'], icon: '🍎' },
    { ch: 'B', small: 'b', phonetic: '/b/', name: 'B b', rhyme: 'B is for Ball, bouncing ahead', words: ['Ball', 'Bat', 'Butterfly'], icon: '⚽' },
    { ch: 'C', small: 'c', phonetic: '/k/', name: 'C c', rhyme: 'C is for Cat, soft and neat', words: ['Cat', 'Car', 'Cup'], icon: '🐱' },
    { ch: 'D', small: 'd', phonetic: '/d/', name: 'D d', rhyme: 'D is for Dog, loyal and sweet', words: ['Dog', 'Duck', 'Drum'], icon: '🐶' },
    { ch: 'E', small: 'e', phonetic: '/e/', name: 'E e', rhyme: 'E is for Elephant, gentle and tall', words: ['Elephant', 'Egg', 'Eagle'], icon: '🐘' },
    { ch: 'F', small: 'f', phonetic: '/f/', name: 'F f', rhyme: 'F is for Fish, swimming for all', words: ['Fish', 'Flower', 'Frog'], icon: '🐟' },
    { ch: 'G', small: 'g', phonetic: '/ɡ/', name: 'G g', rhyme: 'G is for Grapes, juicy and green', words: ['Grapes', 'Goat', 'Giraffe'], icon: '🍇' },
    { ch: 'H', small: 'h', phonetic: '/h/', name: 'H h', rhyme: 'H is for Horse, swift and keen', words: ['Horse', 'Hat', 'House'], icon: '🐎' },
    { ch: 'I', small: 'i', phonetic: '/ɪ/', name: 'I i', rhyme: 'I is for Ice Cream, cool and bright', words: ['Ice Cream', 'Igloo', 'Ink'], icon: '🍦' },
    { ch: 'J', small: 'j', phonetic: '/dʒ/', name: 'J j', rhyme: 'J is for Juice, fresh morning delight', words: ['Juice', 'Jar', 'Jeep'], icon: '🧃' },
    { ch: 'K', small: 'k', phonetic: '/k/', name: 'K k', rhyme: 'K is for Kite, flying so high', words: ['Kite', 'King', 'Kangaroo'], icon: '🪁' },
    { ch: 'L', small: 'l', phonetic: '/l/', name: 'L l', rhyme: 'L is for Lion, brave under sky', words: ['Lion', 'Leaf', 'Lamp'], icon: '🦁' },
    { ch: 'M', small: 'm', phonetic: '/m/', name: 'M m', rhyme: 'M is for Mango, golden and sweet', words: ['Mango', 'Moon', 'Monkey'], icon: '🥭' },
    { ch: 'N', small: 'n', phonetic: '/n/', name: 'N n', rhyme: 'N is for Nest, cozy and neat', words: ['Nest', 'Nose', 'Net'], icon: '🪺' },
    { ch: 'O', small: 'o', phonetic: '/ɒ/', name: 'O o', rhyme: 'O is for Orange, round as the sun', words: ['Orange', 'Owl', 'Ox'], icon: '🍊' },
    { ch: 'P', small: 'p', phonetic: '/p/', name: 'P p', rhyme: 'P is for Peacock, dancing for fun', words: ['Peacock', 'Parrot', 'Pen'], icon: '🦚' },
    { ch: 'Q', small: 'q', phonetic: '/kw/', name: 'Q q', rhyme: 'Q is for Queen, wearing a crown', words: ['Queen', 'Quilt', 'Quail'], icon: '👑' },
    { ch: 'R', small: 'r', phonetic: '/r/', name: 'R r', rhyme: 'R is for Rainbow, shining down', words: ['Rainbow', 'Rose', 'Rabbit'], icon: '🌈' },
    { ch: 'S', small: 's', phonetic: '/s/', name: 'S s', rhyme: 'S is for Sun, warm and bright', words: ['Sun', 'Star', 'Ship'], icon: '☀️' },
    { ch: 'T', small: 't', phonetic: '/t/', name: 'T t', rhyme: 'T is for Tiger, strong with might', words: ['Tiger', 'Tree', 'Train'], icon: '🐅' },
    { ch: 'U', small: 'u', phonetic: '/ʌ/', name: 'U u', rhyme: 'U is for Umbrella, keeping us dry', words: ['Umbrella', 'Up', 'Urn'], icon: '☂️' },
    { ch: 'V', small: 'v', phonetic: '/v/', name: 'V v', rhyme: 'V is for Violin, music floats by', words: ['Violin', 'Van', 'Vase'], icon: '🎻' },
    { ch: 'W', small: 'w', phonetic: '/w/', name: 'W w', rhyme: 'W is for Watermelon, fresh in the heat', words: ['Watermelon', 'Watch', 'Whale'], icon: '🍉' },
    { ch: 'X', small: 'x', phonetic: '/ks/', name: 'X x', rhyme: 'X is for Xylophone, musical beat', words: ['Xylophone', 'X-ray', 'Box'], icon: '🎼' },
    { ch: 'Y', small: 'y', phonetic: '/j/', name: 'Y y', rhyme: 'Y is for Yak, strong on the hill', words: ['Yak', 'Yellow', 'Yarn'], icon: '🐂' },
    { ch: 'Z', small: 'z', phonetic: '/z/', name: 'Z z', rhyme: 'Z is for Zebra, stripes neat and still', words: ['Zebra', 'Zoo', 'Zip'], icon: '🦓' }
  ];

  const EN_SIGHT_WORDS = [
    { w: 'the', ex: 'The sun is bright.' }, { w: 'and', ex: 'Cat and dog play.' }, { w: 'you', ex: 'You are so kind.' },
    { w: 'are', ex: 'We are good friends.' }, { w: 'this', ex: 'This is my book.' }, { w: 'that', ex: 'That tree is tall.' },
    { w: 'with', ex: 'Come with me now.' }, { w: 'have', ex: 'I have two pens.' }, { w: 'from', ex: 'Gift from Grandma.' },
    { w: 'they', ex: 'They sing happily.' }, { w: 'good', ex: 'Share good habits.' }, { w: 'come', ex: 'Come here, friend.' },
    { w: 'here', ex: 'Sit here gently.' }, { w: 'look', ex: 'Look at the sky.' }, { w: 'make', ex: 'Make a nice card.' },
    { w: 'play', ex: 'Play fair always.' }, { w: 'read', ex: 'Read every day.' }, { w: 'kind', ex: 'Be kind to all.' }
  ];

  /* --------------------------------------------------------------------------
   * PART 2C — HINDI CURRICULUM (स्वर अ–अः · व्यंजन क–ज्ञ · मात्राएँ व संयुक्ताक्षर)
   * -------------------------------------------------------------------------- */
  const HI_SWAR = [
    { ch: 'अ', name: 'स्वर अ', rhyme: 'अ से अनार मीठा-मीठा', words: ['अनार', 'अमरूद', 'अजगर'], icon: '🍎' },
    { ch: 'आ', name: 'स्वर आ', rhyme: 'आ से आम फलों का राजा', words: ['आम', 'आग', 'आकाश'], icon: '🥭' },
    { ch: 'इ', name: 'छोटी इ', rhyme: 'इ से इमली खट्टी-मीठी', words: ['इमली', 'इमारत', 'इंद्रधनुष'], icon: '🌿' },
    { ch: 'ई', name: 'बड़ी ई', rhyme: 'ई से ईख मीठा रसदार', words: ['ईख', 'ईद', 'ईश्वर'], icon: '🎋' },
    { ch: 'उ', name: 'छोटा उ', rhyme: 'उ से उल्लू रात को जागे', words: ['उल्लू', 'उपवन', 'उड़ान'], icon: '🦉' },
    { ch: 'ऊ', name: 'बड़ा ऊ', rhyme: 'ऊ से ऊन गरम स्वेटर', words: ['ऊन', 'ऊँट', 'ऊर्जा'], icon: '🧶' },
    { ch: 'ऋ', name: 'ऋषि ऋ', rhyme: 'ऋ से ऋषि करते ध्यान', words: ['ऋषि', 'ऋतु', 'ऋण'], icon: '🧘' },
    { ch: 'ए', name: 'स्वर ए', rhyme: 'ए से एड़ी कदम मिलाए', words: ['एड़ी', 'एकतारा', 'एक'], icon: '🎶' },
    { ch: 'ऐ', name: 'स्वर ऐ', rhyme: 'ऐ से ऐनक दादाजी की', words: ['ऐनक', 'ऐरावत', 'ऐक्य'], icon: '👓' },
    { ch: 'ओ', name: 'स्वर ओ', rhyme: 'ओ से ओखली कूटो मसाला', words: ['ओखली', 'ओस', 'ओढ़नी'], icon: '🥣' },
    { ch: 'औ', name: 'स्वर औ', rhyme: 'औ से औरत ममता की मूरत', words: ['औरत', 'औषधि', 'औज़ार'], icon: '👩' },
    { ch: 'अं', name: 'अनुस्वार अं', rhyme: 'अं से अंगूर गुच्छे में मीठे', words: ['अंगूर', 'अंडा', 'अंक'], icon: '🍇' },
    { ch: 'अः', name: 'विसर्ग अः', rhyme: 'अः खाली, बोलो प्रातः नमस्कार', words: ['प्रातः', 'नमः', 'पुनः'], icon: '🌅' }
  ];

  const HI_BYANJON = [
    { ch: 'क', rhyme: 'क से कबूतर उड़ता जाए', words: ['कबूतर', 'कमल', 'कलम'], icon: '🕊️' },
    { ch: 'ख', rhyme: 'ख से खरगोश दौड़ लगाए', words: ['खरगोश', 'खिड़की', 'खिलौना'], icon: '🐇' },
    { ch: 'ग', rhyme: 'ग से गमला फूल खिलाए', words: ['गमला', 'गाय', 'गुलाब'], icon: '🪴' },
    { ch: 'घ', rhyme: 'घ से घड़ी समय बताए', words: ['घड़ी', 'घर', 'घोड़ा'], icon: '⏰' },
    { ch: 'ङ', rhyme: 'ङ खाली, बजाओ ताली', words: ['रंग', 'गंगा', 'पतंग'], icon: '✨' },
    { ch: 'च', rhyme: 'च से चम्मच खाना खिलाए', words: ['चम्मच', 'चाँद', 'चिड़िया'], icon: '🥄' },
    { ch: 'छ', rhyme: 'छ से छतरी बारिश रोके', words: ['छतरी', 'छात्र', 'छिलका'], icon: '☂️' },
    { ch: 'ज', rhyme: 'ज से जहाज पानी में चले', words: ['जहाज', 'जल', 'जामुन'], icon: '🚢' },
    { ch: 'झ', rhyme: 'झ से झंडा सबसे प्यारा', words: ['झंडा', 'झरना', 'झूला'], icon: '🇮🇳' },
    { ch: 'ञ', rhyme: 'ञ खाली, मिलकर गाओ', words: ['पञ्च', 'चञ्चल', 'मञ्च'], icon: '🌟' },
    { ch: 'ट', rhyme: 'ट से टमाटर लाल गोल', words: ['टमाटर', 'टोपी', 'टोकरी'], icon: '🍅' },
    { ch: 'ठ', rhyme: 'ठ से ठठेरा बर्तन बनाए', words: ['ठठेरा', 'ठेला', 'ठंड'], icon: '🥣' },
    { ch: 'ड', rhyme: 'ड से डमरू बाजे डम डम', words: ['डमरू', 'डाली', 'डब्बा'], icon: '🥁' },
    { ch: 'ढ', rhyme: 'ढ से ढोलक बाजे ढम ढम', words: ['ढोलक', 'ढक्कन', 'ढाल'], icon: '🪘' },
    { ch: 'ण', rhyme: 'ण से बने सबको प्रणाम', words: ['प्रणाम', 'बाण', 'कण'], icon: '🙏' },
    { ch: 'त', rhyme: 'त से तरबूज मीठा रसीला', words: ['तरबूज', 'तारा', 'ताला'], icon: '🍉' },
    { ch: 'थ', rhyme: 'थ से थाली भोजन सजाए', words: ['थाली', 'थैला', 'थर्मस'], icon: '🍽️' },
    { ch: 'द', rhyme: 'द से दवात सुंदर लिखें', words: ['दवात', 'दीपक', 'दूध'], icon: '🖋️' },
    { ch: 'ध', rhyme: 'ध से धनुष वीर चलाए', words: ['धनुष', 'धान', 'धरती'], icon: '🏹' },
    { ch: 'न', rhyme: 'न से नल बचाओ पानी', words: ['नल', 'नदी', 'नाव'], icon: '🚰' },
    { ch: 'प', rhyme: 'प से पतंग आकाश में उड़े', words: ['पतंग', 'पेड़', 'पुस्तक'], icon: '🪁' },
    { ch: 'फ', rhyme: 'फ से फल रोज़ खाओ', words: ['फल', 'फूल', 'फव्वारा'], icon: '🍓' },
    { ch: 'ब', rhyme: 'ब से बतख तैरे पानी में', words: ['बतख', 'बंदर', 'बस्ता'], icon: '🦆' },
    { ch: 'भ', rhyme: 'भ से भालू नाचे छम छम', words: ['भालू', 'भवन', 'भारत'], icon: '🐻' },
    { ch: 'म', rhyme: 'म से मछली जल की रानी', words: ['मछली', 'मोर', 'माता'], icon: '🐟' },
    { ch: 'य', rhyme: 'य से यज्ञ शुभ हो जग', words: ['यज्ञ', 'यात्रा', 'यमुना'], icon: '🔥' },
    { ch: 'र', rhyme: 'र से रथ तेज़ चले रथ', words: ['रथ', 'रंग', 'राजा'], icon: '🛞' },
    { ch: 'ल', rhyme: 'ल से लट्टू घूमे गोल', words: ['लट्टू', 'लड़का', 'लता'], icon: '🌀' },
    { ch: 'व', rhyme: 'व से वन हरा भरा मन', words: ['वन', 'वर्षा', 'वृक्ष'], icon: '🌳' },
    { ch: 'श', rhyme: 'श से शेर जंगल का राजा', words: ['शेर', 'शंख', 'शाला'], icon: '🦁' },
    { ch: 'ष', rhyme: 'ष से षट्कोण छह कोने', words: ['षट्कोण', 'वर्षा', 'ऋषभ'], icon: '⬡' },
    { ch: 'स', rhyme: 'स से सूरज रोशनी दे', words: ['सूरज', 'सेब', 'सागर'], icon: '☀️' },
    { ch: 'ह', rhyme: 'ह से हाथी सबसे बड़ा', words: ['हाथी', 'हंस', 'हवा'], icon: '🐘' },
    { ch: 'क्ष', rhyme: 'क्ष से क्षत्रिय वीर महान', words: ['क्षत्रिय', 'क्षमा', 'कक्षा'], icon: '🛡️' },
    { ch: 'त्र', rhyme: 'त्र से त्रिशूल तीन धार', words: ['त्रिशूल', 'मित्र', 'पत्र'], icon: '🔱' },
    { ch: 'ज्ञ', rhyme: 'ज्ञ से ज्ञानी सबको प्यारा', words: ['ज्ञानी', 'ज्ञान', 'विज्ञान'], icon: '📖' }
  ];

  const HI_MATRAS = [
    { sign: 'ा', name: 'आ की मात्रा', example: 'का', word: 'काम', spell: 'क में आ की मात्रा का' },
    { sign: 'ि', name: 'छोटी इ की मात्रा', example: 'कि', word: 'किताब', spell: 'क में छोटी इ की मात्रा कि' },
    { sign: 'ी', name: 'बड़ी ई की मात्रा', example: 'की', word: 'कील', spell: 'क में बड़ी ई की मात्रा की' },
    { sign: 'ु', name: 'छोटे उ की मात्रा', example: 'कु', word: 'कुसुम', spell: 'क में छोटे उ की मात्रा कु' },
    { sign: 'ू', name: 'बड़े ऊ की मात्रा', example: 'कू', word: 'कूक', spell: 'क में बड़े ऊ की मात्रा कू' },
    { sign: 'ृ', name: 'ऋ की मात्रा', example: 'कृ', word: 'कृषि', spell: 'क में ऋ की मात्रा कृ' },
    { sign: 'े', name: 'ए की मात्रा', example: 'के', word: 'केला', spell: 'क में ए की मात्रा के' },
    { sign: 'ै', name: 'ऐ की मात्रा', example: 'कै', word: 'कैसा', spell: 'क में ऐ की मात्रा कै' },
    { sign: 'ो', name: 'ओ की मात्रा', example: 'को', word: 'कोयल', spell: 'क में ओ की मात्रा को' },
    { sign: 'ौ', name: 'औ की मात्रा', example: 'कौ', word: 'कौआ', spell: 'क में औ की मात्रा कौ' }
  ];

  const HI_SAMYUKT = [
    { conj: 'क्ष', brk: 'क् + ष', words: ['क्षमा', 'शिक्षा', 'कक्षा'], speak: 'क हलंत और ष मिलकर क्ष। जैसे क्षमा, शिक्षा।' },
    { conj: 'त्र', brk: 'त् + र', words: ['मित्र', 'पत्र', 'त्रिशूल'], speak: 'त हलंत और र मिलकर त्र। जैसे मित्र, पत्र।' },
    { conj: 'ज्ञ', brk: 'ज् + ञ', words: ['ज्ञान', 'विज्ञान', 'ज्ञानी'], speak: 'ज हलंत और ञ मिलकर ज्ञ। जैसे ज्ञान, विज्ञान।' },
    { conj: 'श्र', brk: 'श् + र', words: ['श्रम', 'श्री', 'श्रद्धा'], speak: 'श हलंत और र मिलकर श्र। जैसे श्रम, श्रद्धा।' }
  ];

  /* --------------------------------------------------------------------------
   * PART 3 — নীতিবাক্য ও ছোট পাঠ (Authentic Bornoporichoy Moral Lessons)
   * -------------------------------------------------------------------------- */
  const MORAL_LESSONS = [
    { bn: 'জল পড়ে, পাতা নড়ে।', hi: 'पानी गिरता है, पत्ते हिलते हैं।', en: 'Water falls, leaves stir.', moralBn: 'বাংলার প্রথম পাঠ্যবাক্য — মন দিয়ে প্রকৃতি দেখলে ও পড়লে জ্ঞান বাড়ে।', moralEn: 'The classic first Bornoporichoy line — observe nature closely and read with attention.', moralHi: 'प्रकृति को ध्यान से देखने और मन लगाकर पढ़ने से ज्ञान बढ़ता है।' },
    { bn: 'পথ ছাড়, জল আন।', hi: 'रास्ता छोड़ो, पानी लाओ।', en: 'Make way, bring water.', moralBn: 'ছোট ও স্পষ্ট বাক্যে শৃঙ্খলা এবং অন্যকে সাহায্য করার শিক্ষা।', moralEn: 'Clear, simple words teach discipline and helping others.', moralHi: 'स्पष्ट और छोटे वाक्य अनुशासन और सेवा सिखाते हैं।' },
    { bn: 'সদা সত্য কথা বলিবে।', hi: 'सदा सत्य बोलो।', en: 'Always speak the truth.', moralBn: 'সত্য বললে সবাই বিশ্বাস করে এবং মনে শান্তি থাকে।', moralEn: 'Truth builds trust and keeps your mind peaceful and strong.', moralHi: 'सत्य बोलने से सबका विश्वास मिलता है और मन शांत रहता है।' },
    { bn: 'গুরুজনকে ভক্তি করিবে।', hi: 'बड़ों और गुरुजनों का आदर करो।', en: 'Respect elders and teachers.', moralBn: 'মা-বাবা ও শিক্ষকদের শ্রদ্ধা করলে জীবনে সঠিক পথ পাওয়া যায়।', moralEn: 'Respecting parents and teachers guides you onto the right path.', moralHi: 'माता-पिता और गुरुओं का सम्मान जीवन को सही दिशा देता है।' },
    { bn: 'অসৎ সঙ্গ ত্যাগ করিবে।', hi: 'बुरी संगति का त्याग करो।', en: 'Avoid bad company.', moralBn: 'ভালো বন্ধু বেছে নিলে চরিত্র ও ভবিষ্যৎ সুন্দর হয়।', moralEn: 'Good friends shape strong character and a bright future.', moralHi: 'अच्छे मित्र चरित्र और भविष्य दोनों को उज्ज्वल बनाते हैं।' },
    { bn: 'কখনো কাহারও অনিষ্ট করিবে না।', hi: 'कभी किसी का बुरा मत करो।', en: 'Never harm anyone.', moralBn: 'দয়া ও সহানুভূতিই মানুষকে সত্যিকারের বড় করে তোলে।', moralEn: 'Kindness and harmlessness make a person truly great.', moralHi: 'दया और अहिंसा इंसान को सच्चा महान बनाती हैं।' },
    { bn: 'চুরি করা মহাপাপ।', hi: 'चोरी करना महापाप है।', en: 'Stealing is a grave wrong.', moralBn: 'নিজের পরিশ্রমে অর্জন করো, অন্যের জিনিস অনুমতি ছাড়া নেবে না।', moralEn: 'Earn honestly and never take what belongs to others.', moralHi: 'मेहनत की कमाई ही सच्चा धन है; किसी की वस्तु न लें।' },
    { bn: 'লেখাপড়া করিলে বিদ্বান হয়।', hi: 'पढ़ने-लिखने से मनुष्य विद्वान बनता है।', en: 'Study makes you wise.', moralBn: 'প্রতিদিন একটু করে পড়লে বড় স্বপ্ন পূরণ সহজ হয়।', moralEn: 'Daily learning builds knowledge and unlocks every dream.', moralHi: 'रोज़ थोड़ा-थोड़ा पढ़ने से बड़े से बड़ा लक्ष्य आसान हो जाता है।' },
    { bn: 'কদাচ মিথ্যা কথা বলিবে না।', hi: 'कभी झूठ मत बोलो।', en: 'Never tell a lie.', moralBn: 'একটি মিথ্যা ঢাকতে অনেক মিথ্যা বলতে হয়, তাই সত্যেই থাকো।', moralEn: 'One lie leads to many — honesty keeps life simple and brave.', moralHi: 'एक झूठ को छिपाने में सौ झूठ बोलने पड़ते हैं, इसलिए सच बोलो।' },
    { bn: 'মন দিয়া পাঠ করিবে।', hi: 'मन लगाकर पढ़ाई करो।', en: 'Study with full focus.', moralBn: 'মনোযোগ দিয়ে আধা ঘণ্টা পড়া, অমনোযোগী দুই ঘণ্টার চেয়ে ভালো।', moralEn: 'Thirty focused minutes beat two distracted hours.', moralHi: 'एकाग्र होकर थोड़ा पढ़ना भी भटके मन से बहुत बेहतर है।' },
    { bn: 'বিনয়ী ব্যক্তি সকলের প্রিয়।', hi: 'विनम्र व्यक्ति सबको प्रिय होता है।', en: 'A humble person is loved by all.', moralBn: 'নম্র ব্যবহার ও মিষ্টি কথা দিয়ে সবার মন জয় করা যায়।', moralEn: 'Gentle words and humility win every heart.', moralHi: 'नम्र स्वभाव और मीठी वाणी सबका दिल जीत लेते हैं।' },
    { bn: 'সময়ের কাজ সময়ে করিবে।', hi: 'समय का काम समय पर करो।', en: 'Do every task on time.', moralBn: 'আজকের কাজ কালকের জন্য ফেলে রেখো না।', moralEn: 'Never postpone today’s good work until tomorrow.', moralHi: 'आज का काम कल पर मत टालो।' },
    { bn: 'পরিশ্রম সৌভাগ্যের প্রসূতি।', hi: 'परिश्रम ही सौभाग्य की जननी है।', en: 'Hard work brings good fortune.', moralBn: 'সৎ চেষ্টা ও অধ্যবসায়ে যে কোনো কঠিন কাজ সহজ হয়।', moralEn: 'Steady effort turns hard goals into real success.', moralHi: 'लगातार मेहनत से कठिन काम भी सफल हो जाता है।' },
    { bn: 'অন্যের দোষ ধরিবার আগে নিজের দোষ দেখ।', hi: 'दूसरों की गलती देखने से पहले अपनी गलती सुधारो।', en: 'Look at your own faults before judging others.', moralBn: 'নিজেকে সংশোধন করলেই প্রকৃত উন্নতি হয়।', moralEn: 'Self-improvement is the highest form of wisdom.', moralHi: 'स्वयं को सुधारना ही सबसे बड़ी समझदारी है।' }
  ];

  /* --------------------------------------------------------------------------
   * PART 5 — PRAYERS & DEVI SARASWATI MANTRA (প্রার্থনা ও মন্ত্র)
   * -------------------------------------------------------------------------- */
  const PRAYERS = [
    {
      id: 'saraswati-pushpanjali',
      badge: '🪷',
      titleBn: 'দেবী সরস্বতী পুষ্পাঞ্জলি মন্ত্র',
      titleHi: 'देवी सरस्वती पुष्पांजलि मंत्र',
      titleEn: 'Devi Saraswati Pushpanjali Mantra',
      langCode: 'bn-IN',
      script: [
        'ওঁ জয় জয় দেবী চরাচর সারে,',
        'কুচযুগশোভিত মুক্তাহারে।',
        'বীণারঞ্জিত পুস্তক হস্তে,',
        'ভগবতী ভারতী দেবী নমোহস্তুতে॥',
        'নমঃ ভদ্রকাল্যৈ নমো নিত্যং সরস্বত্যৈ নমো নমঃ।',
        'বেদ-বেদাঙ্গ-বেদান্ত-বিদ্যাস্থানেভ্য এব চ॥',
        'এস সচন্দন পুষ্পবিল্বপত্রাঞ্জলি',
        'শ্রীসরস্বত্যৈ নমঃ॥'
      ],
      meaningBn: 'হে বিশ্বব্রহ্মাণ্ডের সারস্বরূপ দেবী, তোমার হাতে বীণা ও বিদ্যাগ্রন্থ, গলায় মুক্তার মালা। হে ভগবতী ভারতী, তোমাকে নিত্য প্রণাম জানাই। তুমি বেদ, বিজ্ঞান ও সকল বিদ্যার অধিষ্ঠাত্রী; চন্দন, ফুল ও বিল্বপত্র সহকারে তোমার চরণে অঞ্জলি অর্পণ করছি।',
      meaningHi: 'हे समस्त चराचर जगत की साररूपा देवी, जिनके हाथों में वीणा और पुस्तक शोभा पाती हैं, हे भगवती भारती, आपको बारम्बार नमस्कार है। आप वेद और समस्त विद्याओं की अधिष्ठात्री हैं; चंदन, पुष्प और बेलपत्र के साथ आपको पुष्पांजलि अर्पित है।',
      meaningEn: 'Salutations to Devi Saraswati, the luminous essence of the universe, adorned with a pearl garland and holding the veena and sacred book in her hands. With sandalwood, flowers, and bilva leaves, I offer humble reverence to the Goddess of all knowledge, arts, and wisdom.'
    },
    {
      id: 'saraswati-pranam',
      badge: '🙏',
      titleBn: 'দেবী সরস্বতী প্রণাম মন্ত্র',
      titleHi: 'देवी सरस्वती प्रणाम मंत्र',
      titleEn: 'Devi Saraswati Pranam Mantra',
      langCode: 'bn-IN',
      script: [
        'ওঁ সরস্বতী মহাভাগে বিদ্যে কমললোচনে।',
        'বিশ্বরূপে বিশালাক্ষী বিদ্যাং দেহি নমোহস্তুতে॥'
      ],
      meaningBn: 'হে পরম কল্যাণময়ী, পদ্মনয়না, বিশ্বরূপা, বিশালাক্ষী বিদ্যা-অধিষ্ঠাত্রী দেবী সরস্বতী — আমাকে সত্য বিদ্যা ও সদ্‌বুদ্ধি দান করো, তোমাকে প্রণাম।',
      meaningHi: 'हे महाभाग्यवती, कमल के समान नेत्रों वाली, विश्वरूपा विद्यादायिनी देवी सरस्वती — मुझे उत्तम विद्या और सद्बुद्धि प्रदान करें, आपको नमस्कार है।',
      meaningEn: 'O auspicious Goddess Saraswati, with eyes like lotus petals, embodiment of the universe and supreme knowledge — kindly bless me with true wisdom and learning. I bow before you.'
    },
    {
      id: 'itni-shakti',
      badge: '🌅',
      titleBn: 'প্রাতঃকালীন প্রার্থনা',
      titleHi: 'इतनी शक्ति हमें देना दाता',
      titleEn: 'Itni Shakti Hame Dena Data',
      langCode: 'hi-IN',
      scriptBn: [
        'ইতনি শক্তি হমে দেনা দাতা,',
        'মন কা বিশ্বাস কমজোর হো না।',
        'হম চলেঁ নেক রস্তে পে হমসে,',
        'ভুলকর ভি কোই ভুল হো না॥',
        'দূর অজ্ঞান কে হোঁ আঁধেরে,',
        'তু হমে জ্ঞান কি রোশনি দে।',
        'হর বুরাই সে বচতে রহেঁ হম,',
        'জিতনি ভি দে ভলি জিন্দেগি দে॥'
      ],
      script: [
        'इतनी शक्ति हमें देना दाता,',
        'मन का विश्वास कमज़ोर हो ना।',
        'हम चलें नेक रस्ते पे हमसे,',
        'भूलकर भी कोई भूल हो ना॥',
        'दूर अज्ञान के हों अँधेरे,',
        'तू हमें ज्ञान की रोशनी दे।',
        'हर बुराई से बचते रहें हम,',
        'जितनी भी दे भली ज़िंदगी दे॥'
      ],
      meaningBn: 'হে ঈশ্বর, আমাদের এতটাই শক্তি দাও যেন মনের বিশ্বাস কখনো দুর্বল না হয়। অজ্ঞানের অন্ধকার দূর করে জ্ঞানের আলো দাও এবং আমাদের সৎ পথে চলার ক্ষমতা দাও।',
      meaningHi: 'हे ईश्वर, हमें इतनी शक्ति दीजिए कि मन का विश्वास कभी कमजोर न हो। अज्ञान का अंधकार दूर कर ज्ञान का प्रकाश दीजिए और हमें सदैव नेक रास्ते पर चलाइए।',
      meaningEn: 'O Lord, give us enough strength that faith in our hearts never grows weak. Remove the darkness of ignorance, light our path with wisdom, and guide us always toward goodness.'
    },
    {
      id: 'thank-you-god',
      badge: '🌍',
      titleBn: 'সকালের কৃতজ্ঞতা প্রার্থনা',
      titleHi: 'प्रातः कालीन अंग्रेजी प्रार्थना',
      titleEn: 'Thank You God for the World So Sweet',
      langCode: 'en-IN',
      scriptBn: [
        'সুন্দর এই পৃথিবীর জন্য হে প্রভু প্রণাম,',
        'প্রতিদিনের অন্নের জন্য জানাই তোমায় ধন্যবাদ।',
        'পাখির মিষ্টি গানের জন্য, ফুলের সুবাস তরে,',
        'সকল আশীর্বাদের তরে প্রণাম জানাই অন্তরে।'
      ],
      script: [
        'Thank You God for the world so sweet,',
        'Thank You God for the food we eat,',
        'Thank You God for the birds that sing,',
        'Thank You God for everything.'
      ],
      meaningBn: 'হে ভগবান, এই সুন্দর পৃথিবী, আমাদের খাবার, পাখির মিষ্টি গান এবং সমস্ত আশীর্বাদের জন্য তোমাকে ধন্যবাদ।',
      meaningHi: 'हे ईश्वर, इस सुंदर संसार, हमारे भोजन, पक्षियों के गीत और हर वरदान के लिए आपका धन्यवाद।',
      meaningEn: 'A gentle morning prayer of gratitude — thanking God for the beauty of nature, our daily food, singing birds, and every blessing in life.'
    },
    {
      id: 'asato-ma',
      badge: '🪔',
      titleBn: 'শান্তি ও আলোর শ্লোক (বৃহদারণ্যক উপনিষদ)',
      titleHi: 'असतो मा सद्गमय (शांति श्लोक)',
      titleEn: 'Asato Ma Sadgamaya (Upanishadic Prayer)',
      langCode: 'hi-IN',
      scriptBn: [
        'ওঁ অসতো মা সদ্গময়।',
        'তমসো মা জ্যোতির্গময়।',
        'মৃত্যোর্মা অমৃতং গময়।',
        'ওঁ শান্তিঃ শান্তিঃ শান্তিঃ॥'
      ],
      script: [
        'ॐ असतो मा सद्गमय।',
        'तमसो मा ज्योतिर्गमय।',
        'मृत्योर्मा अमृतं गमय।',
        'ॐ शान्तिः शान्तिः शान्तिः॥'
      ],
      meaningBn: 'আমাদের অসত্য থেকে সত্যের পথে, অন্ধকার থেকে আলোর পথে এবং অজ্ঞানতার ভয় থেকে অমৃত ও শান্তির পথে নিয়ে চলো। সর্বত্র শান্তি বিরাজ করুক।',
      meaningHi: 'हमें असत्य से सत्य की ओर, अंधकार से प्रकाश की ओर और मृत्यु से अमरता की ओर ले चलो। सर्वत्र शांति हो।',
      meaningEn: 'Lead us from the unreal to the real, from darkness to light, from fear of mortality to eternal wisdom. Peace, peace, peace be everywhere.'
    }
  ];

  /* --------------------------------------------------------------------------
   * UI State & Helpers
   * -------------------------------------------------------------------------- */
  let _tab = 'varno'; // varno | matra | moral | numbers | prayers
  let _varnoSub = 'swar'; // swar | byanjon
  let _selCons = 'ক';
  let _numLang = 'bn'; // bn | en | hi
  let _numTab = 'nums'; // nums | table
  let _tableNum = 2;

  const WORLD_TABS = new Set(['animals', 'fruits', 'flowers', 'birds', 'sea', 'insects', 'vehicles', 'colors']);
  const VARNO_MODE_KEY = 'bc_varno_read_mode_v1';
  let _varnoReadMode = 'rhyme'; // 'rhyme' [DEFAULT] | 'words' | 'letter'
  let _varnoLangOverride = null; // null = follow app language | 'bn' | 'en' | 'hi'
  try {
    const savedMode = localStorage.getItem(VARNO_MODE_KEY);
    if (savedMode === 'rhyme' || savedMode === 'words' || savedMode === 'letter') _varnoReadMode = savedMode;
  } catch (e) {}
  let _autoReading = false;
  let _autoToken = 0;

  function activeVarnoLang() {
    if (_varnoLangOverride === 'bn' || _varnoLangOverride === 'en' || _varnoLangOverride === 'hi') return _varnoLangOverride;
    const g = getLang();
    return (g === 'hi' || g === 'en') ? g : 'bn';
  }

  function setVarnoLang(lang) {
    _varnoLangOverride = (lang === 'bn' || lang === 'en' || lang === 'hi') ? lang : null;
    if (root.SoundManager) root.SoundManager.click();
    if (root.UIRenderer) root.UIRenderer.renderScreen('adarshalipi');
  }

  function setVarnoReadMode(mode) {
    _varnoReadMode = (mode === 'words' || mode === 'letter') ? mode : 'rhyme';
    try { localStorage.setItem(VARNO_MODE_KEY, _varnoReadMode); } catch (e) {}
    if (root.SoundManager) root.SoundManager.click();
    if (root.UIRenderer) root.UIRenderer.renderScreen('adarshalipi');
  }

  function getRhymePhraseObj(ch) {
    const rk = root.RhythmKidsData;
    if (!rk) return null;
    const pool = [...(rk.bengaliSwar || []), ...(rk.bengaliByanjon || [])];
    return pool.find((x) => x.char === ch) || null;
  }

  function buildVarnoSpeech(it, vLang) {
    const langCode = vLang === 'en' ? 'en-IN' : vLang === 'hi' ? 'hi-IN' : 'bn-IN';
    if (!it) return { text: '', lang: langCode };
    const cleanWords = (it.words || []).map((w) => String(w).replace(/\s*\([^)]*\)/g, '').trim()).filter(Boolean);
    const letterSpoken = vLang === 'bn' ? (it.ch || it.name || '') : (it.ch || it.name || '');

    if (_varnoReadMode === 'letter') {
      return { text: letterSpoken, lang: langCode };
    }
    if (_varnoReadMode === 'words') {
      const joined = cleanWords.slice(0, 3).join(', ');
      return { text: joined ? `${letterSpoken} — ${joined}` : letterSpoken, lang: langCode };
    }
    // DEFAULT: 'rhyme' — Speak ONLY the single classic rhythmic sentence!
    if (vLang === 'bn') {
      const rkObj = getRhymePhraseObj(it.ch);
      if (rkObj && rkObj.speak) return { text: String(rkObj.speak).trim(), lang: 'bn-IN' };
      const firstW = cleanWords[0] || '';
      return { text: firstW ? `${it.ch}-এ ${firstW}` : letterSpoken, lang: 'bn-IN' };
    }
    if (vLang === 'en' || vLang === 'hi') {
      return { text: String(it.rhyme || it.ch).trim(), lang: langCode };
    }
    return { text: letterSpoken, lang: langCode };
  }

  function speakVarno(ch, letterFallback, forceLang) {
    const vLang = (forceLang === 'bn' || forceLang === 'en' || forceLang === 'hi') ? forceLang : activeVarnoLang();
    let entry = null;
    if (vLang === 'en') entry = EN_ALPHA.find((x) => x.ch === ch);
    else if (vLang === 'hi') entry = HI_SWAR.find((x) => x.ch === ch) || HI_BYANJON.find((x) => x.ch === ch);
    else entry = SWAR.find((x) => x.ch === ch) || BYANJON.find((x) => x.ch === ch);

    if (!entry) entry = { ch: ch || letterFallback || '', name: letterFallback || ch, words: [] };
    const { text, lang } = buildVarnoSpeech(entry, vLang);
    speakText(text, lang, { force: true, mode: 'rhyme' });
    if (root.LeoMascot && root.LeoMascot.setBubble) root.LeoMascot.setBubble(text);
  }

  function closeActiveView() {
    if (root.HanumanChalisa && root.HanumanChalisa.isOpen && root.HanumanChalisa.isOpen()) {
      root.HanumanChalisa.close();
      return true;
    }
    if (WORLD_TABS.has(_tab) && root.WorldCatalog && root.WorldCatalog.hasOpenDetail && root.WorldCatalog.hasOpenDetail()) {
      root.WorldCatalog.closeDetail();
      return true;
    }
    if (_tab === 'trace' || _tab === 'draw' || _tab === 'odd-one' || _tab === 'word-build') {
      stopAutoRead();
      if (root.NaturalAmbientAudio && root.NaturalAmbientAudio.stop) root.NaturalAmbientAudio.stop();
      _tab = 'varno';
      if (root.UIRenderer) root.UIRenderer.renderScreen('adarshalipi');
      return true;
    }
    return false;
  }

  function stopAutoRead() {
    _autoToken += 1;
    _autoReading = false;
    if (root.WorldCatalog && root.WorldCatalog.stopAutoRead) root.WorldCatalog.stopAutoRead();
    if (root.HumanVoiceEngine && root.HumanVoiceEngine.stop) root.HumanVoiceEngine.stop();
    if (root.NaturalVoiceEngine && root.NaturalVoiceEngine.stop) root.NaturalVoiceEngine.stop();
    if (root.VoiceEngine && root.VoiceEngine.stop) root.VoiceEngine.stop();
  }

  function setTab(t) {
    stopAutoRead();
    if (root.HanumanChalisa && t !== 'prayers') {
      if (root.HanumanChalisa.forceClose) root.HanumanChalisa.forceClose();
      else if (root.HanumanChalisa.stop) root.HanumanChalisa.stop();
    }
    _tab = t;
    if (t === 'numbers') {
      const g = getLang();
      if (g === 'hi') _numLang = 'hi';
      else if (g === 'bn') _numLang = 'bn';
      else _numLang = 'en';
    }
    if (root.SoundManager) root.SoundManager.click();
    if (root.UIRenderer) root.UIRenderer.renderScreen('adarshalipi');
  }

  function setVarnoSub(s) {
    _varnoSub = s;
    if (root.SoundManager) root.SoundManager.click();
    if (root.UIRenderer) root.UIRenderer.renderScreen('adarshalipi');
  }

  function setConsonant(c) {
    _selCons = c;
    speakText(`${c}। এখন ${c}-এর সব কার-চিহ্ন শোনো।`, 'bn-IN');
    if (root.UIRenderer) root.UIRenderer.renderScreen('adarshalipi');
  }

  function setNumLang(l) {
    _numLang = l;
    if (root.SoundManager) root.SoundManager.click();
    if (root.UIRenderer) root.UIRenderer.renderScreen('adarshalipi');
  }

  function setNumTab(nt) {
    _numTab = nt;
    if (root.SoundManager) root.SoundManager.click();
    if (root.UIRenderer) root.UIRenderer.renderScreen('adarshalipi');
  }

  function setTableNum(n) {
    _tableNum = Math.max(1, Math.min(20, Number(n) || 2));
    if (root.SoundManager) root.SoundManager.click();
    if (root.UIRenderer) root.UIRenderer.renderScreen('adarshalipi');
  }

  function openTrace(ch) {
    stopAutoRead();
    if (root.SoundManager) root.SoundManager.click();
    _tab = 'trace';
    if (root.KidsStudio && root.KidsStudio.setTraceChar) {
      root.KidsStudio.setTraceChar(ch);
      if (root.Router && root.Router.currentScreen !== 'adarshalipi') {
        root.Router.navigate('adarshalipi');
      } else if (root.UIRenderer) {
        root.UIRenderer.renderScreen('adarshalipi');
      }
      return;
    }
    if (root.UIRenderer) root.UIRenderer.renderScreen('adarshalipi');
  }

  function recitePrayer(id) {
    const p = PRAYERS.find((x) => x.id === id);
    if (!p) return;
    if (root.AchievementSystem && root.AchievementSystem.recordWin) {
      root.AchievementSystem.recordWin({ source: 'lesson', stars: 1, xp: 10, quiet: true });
    }
    const g = getLang();
    const isSaraswati = id === 'saraswati-pushpanjali' || id === 'saraswati-pranam';
    const lines = (g === 'bn' && p.scriptBn) ? p.scriptBn : p.script;
    const lc = (g === 'bn' && p.scriptBn) ? 'bn-IN' : p.langCode;
    speakText(lines.join(', । '), lc, {
      mode: 'mantra',
      rate: 0.80,
      pitch: 1.02,
      force: true,
      chime: 'fact',
      audioFile: isSaraswati ? ((root.HumanVoiceEngine && root.HumanVoiceEngine.AUDIO_FILES['saraswati-mantra']) || 'saraswati-mantra.mp3') : null
    });
  }

  function reciteTable() {
    const bnW = ['', 'এক', 'দুই', 'তিন', 'চার', 'পাঁচ', 'ছয়', 'সাত', 'আট', 'নয়', 'দশ', 'এগারো', 'বারো', 'তেরো', 'চৌদ্দ', 'পনেরো', 'ষোলো', 'সতেরো', 'আঠারো', 'উনিশ', 'বিশ'];
    const hiW = ['', 'एक', 'दो', 'तीन', 'चार', 'पाँच', 'छह', 'सात', 'आठ', 'नौ', 'दस', 'ग्यारह', 'बारह', 'तेरह', 'चौदह', 'पंद्रह', 'सोलह', 'सत्रह', 'अठारह', 'उन्नीस', 'बीस'];
    const multBn = ['', 'এক্কে', 'দুগুণে', 'তিনে', 'চারে', 'পাঁচে', 'ছয়ে', 'সাতে', 'আটে', 'নয়ে', 'দশে'];
    const multHi = ['', 'एकम', 'दूनी', 'तिया', 'चौके', 'पंजे', 'छक्के', 'सत्ते', 'अट्ठे', 'नम्मे', 'दहाई'];
    const lines = [];
    for (let i = 1; i <= 10; i++) {
      const prod = _tableNum * i;
      if (_numLang === 'bn') lines.push(`${bnW[_tableNum]} ${multBn[i]} ${prod}`);
      else if (_numLang === 'hi') lines.push(`${hiW[_tableNum]} ${multHi[i]} ${prod}`);
      else lines.push(`${_tableNum} times ${i} is ${prod}`);
    }
    const lc = _numLang === 'bn' ? 'bn-IN' : _numLang === 'hi' ? 'hi-IN' : 'en-IN';
    speakText(lines.join('। '), lc, { rate: 0.94, pitch: 0.95, force: true });
  }

  /* --------------------------------------------------------------------------
   * Section Renderers
   * -------------------------------------------------------------------------- */
  function renderVarno() {
    const vLang = activeVarnoLang();
    const g = getLang();
    const showTrans = root.RhythmKidsUI && root.RhythmKidsUI.getShowTranslations ? root.RhythmKidsUI.getShowTranslations() : false;
    const fmtWord = (w) => (vLang === 'bn' && !showTrans) ? String(w).replace(/\s*\([^)]*\)/g, '').trim() : String(w);

    const lblRhyme = vLang === 'en' ? '🎵 Rhyme Line' : vLang === 'hi' ? '🎵 लय में पाठ' : '🎵 ছন্দে পাঠ';
    const lblWords = vLang === 'en' ? '📖 Words Mode' : vLang === 'hi' ? '📖 शब्द पाठ' : '📖 শব্দ পাঠ';
    const lblLetter = vLang === 'en' ? '🔤 Letter Only' : vLang === 'hi' ? '🔤 केवल अक्षर' : '🔤 শুধু অক্ষর';
    const hearLbl = vLang === 'en' ? '🔊 Listen' : vLang === 'hi' ? '🔊 सुनें' : '🔊 শুনুন';
    const writeLbl = vLang === 'en' ? '✍️ Trace' : vLang === 'hi' ? '✍️ लिखें' : '✍️ লেখো';

    const langSwitch = `
      <div class="grid grid-cols-3 gap-1.5 rounded-2xl bg-slate-950/55 border border-white/15 p-1">
        <button type="button" onclick="Adarshalipi.setVarnoLang('bn')" class="py-1.5 rounded-xl text-[10.5px] font-black transition-all ${vLang === 'bn' ? 'bg-amber-400 text-slate-950 shadow' : 'text-amber-100/80'}">বাংলা বর্ণমালা</button>
        <button type="button" onclick="Adarshalipi.setVarnoLang('en')" class="py-1.5 rounded-xl text-[10.5px] font-black transition-all ${vLang === 'en' ? 'bg-cyan-400 text-slate-950 shadow' : 'text-cyan-100/80'}">English Aa–Zz</button>
        <button type="button" onclick="Adarshalipi.setVarnoLang('hi')" class="py-1.5 rounded-xl text-[10.5px] font-black transition-all ${vLang === 'hi' ? 'bg-orange-400 text-slate-950 shadow' : 'text-orange-100/80'}">हिन्दी वर्णमाला</button>
      </div>
    `;

    const modeSwitch = `
      <div class="grid grid-cols-3 gap-1.5 rounded-2xl bg-slate-950/65 border border-white/15 p-1">
        <button type="button" onclick="Adarshalipi.setVarnoReadMode('rhyme')" class="py-1.5 rounded-xl text-[10px] font-black transition-all ${_varnoReadMode === 'rhyme' ? 'bg-emerald-400 text-slate-950 shadow' : 'text-emerald-100/80'}">${lblRhyme}</button>
        <button type="button" onclick="Adarshalipi.setVarnoReadMode('words')" class="py-1.5 rounded-xl text-[10px] font-black transition-all ${_varnoReadMode === 'words' ? 'bg-amber-400 text-slate-950 shadow' : 'text-amber-100/80'}">${lblWords}</button>
        <button type="button" onclick="Adarshalipi.setVarnoReadMode('letter')" class="py-1.5 rounded-xl text-[10px] font-black transition-all ${_varnoReadMode === 'letter' ? 'bg-sky-400 text-slate-950 shadow' : 'text-sky-100/80'}">${lblLetter}</button>
      </div>
    `;

    if (vLang === 'en') {
      return `
        <div class="space-y-3">
          ${langSwitch}
          ${modeSwitch}
          <div class="grid grid-cols-2 gap-2.5">
            ${EN_ALPHA.map((it) => `
              <div class="glossy-3d-card rounded-2xl p-3 border border-cyan-300/25 flex flex-col gap-2">
                <div class="flex items-center gap-2.5">
                  ${badgeSvg(it.ch + it.small, '#0284c7', '#6366f1')}
                  <div class="min-w-0 flex-1">
                    <div class="text-xl leading-none">${it.icon}</div>
                    <div class="text-[10px] font-bold text-cyan-200 mt-1 truncate">Phonics: ${esc(it.phonetic)}</div>
                  </div>
                </div>
                <div class="text-[10.5px] font-bold text-emerald-200 bg-emerald-500/10 border border-emerald-400/25 rounded-lg px-2 py-1 leading-snug">${esc(it.rhyme)}</div>
                <div class="text-[10.5px] font-semibold text-white/85 leading-snug">${it.words.map((w) => esc(w)).join(' · ')}</div>
                <div class="grid grid-cols-2 gap-1.5 mt-auto">
                  <button type="button" onclick="Adarshalipi.speakVarno('${jsStr(it.ch)}','${jsStr(it.ch)}','en')" class="btn-3d py-1.5 rounded-xl bg-emerald-500/25 border border-emerald-400/45 text-[10px] font-bold text-emerald-100">${hearLbl}</button>
                  <button type="button" onclick="Adarshalipi.openTrace('${jsStr(it.ch)}')" class="btn-3d py-1.5 rounded-xl bg-amber-400/25 border border-amber-300/45 text-[10px] font-bold text-amber-100">${writeLbl}</button>
                </div>
              </div>
            `).join('')}
          </div>
          <div class="glossy-3d-card rounded-2xl p-3 border border-amber-300/30 space-y-2">
            <div class="font-display font-black text-xs text-amber-200">✨ High-Frequency Sight Words (${EN_SIGHT_WORDS.length})</div>
            <div class="flex flex-wrap gap-1.5">
              ${EN_SIGHT_WORDS.map((sw) => `
                <button type="button" onclick="Adarshalipi.speakText('${jsStr(sw.w + '. ' + sw.ex)}','en-IN',{force:true,mode:'rhyme'})" class="btn-3d px-2.5 py-1.5 rounded-xl bg-slate-900/75 border border-cyan-300/30 text-xs font-black text-white">${esc(sw.w)}</button>
              `).join('')}
            </div>
          </div>
        </div>
      `;
    }

    if (vLang === 'hi') {
      const list = _varnoSub === 'swar' ? HI_SWAR : HI_BYANJON;
      return `
        <div class="space-y-3">
          ${langSwitch}
          <div class="grid grid-cols-2 gap-2">
            <button type="button" onclick="Adarshalipi.setVarnoSub('swar')" class="btn-3d py-2.5 rounded-2xl text-xs font-black ${_varnoSub === 'swar' ? 'bg-gradient-to-r from-amber-400 to-orange-500 text-slate-950' : 'glass-card text-amber-100'}">स्वर (अ–अः · ${HI_SWAR.length})</button>
            <button type="button" onclick="Adarshalipi.setVarnoSub('byanjon')" class="btn-3d py-2.5 rounded-2xl text-xs font-black ${_varnoSub === 'byanjon' ? 'bg-gradient-to-r from-cyan-400 to-indigo-500 text-slate-950' : 'glass-card text-cyan-100'}">व्यंजन (क–ज्ञ · ${HI_BYANJON.length})</button>
          </div>
          ${modeSwitch}
          <div class="grid grid-cols-2 gap-2.5">
            ${list.map((it) => `
              <div class="glossy-3d-card rounded-2xl p-3 border border-orange-300/25 flex flex-col gap-2">
                <div class="flex items-center gap-2.5">
                  ${badgeSvg(it.ch, _varnoSub === 'swar' ? '#f97316' : '#0284c7', _varnoSub === 'swar' ? '#ea580c' : '#4f46e5')}
                  <div class="min-w-0 flex-1">
                    <div class="text-xl leading-none">${it.icon}</div>
                    <div class="text-[10px] font-bold text-amber-200 mt-1 truncate">${esc(it.name || it.ch)}</div>
                  </div>
                </div>
                <div class="text-[10.5px] font-bold text-emerald-200 bg-emerald-500/10 border border-emerald-400/25 rounded-lg px-2 py-1 leading-snug">${esc(it.rhyme)}</div>
                <div class="text-[10.5px] font-semibold text-white/85 leading-snug">${it.words.map((w) => esc(w)).join(' · ')}</div>
                <div class="grid grid-cols-2 gap-1.5 mt-auto">
                  <button type="button" onclick="Adarshalipi.speakVarno('${jsStr(it.ch)}','${jsStr(it.name || it.ch)}','hi')" class="btn-3d py-1.5 rounded-xl bg-emerald-500/25 border border-emerald-400/45 text-[10px] font-bold text-emerald-100">${hearLbl}</button>
                  <button type="button" onclick="Adarshalipi.openTrace('${jsStr(it.ch)}')" class="btn-3d py-1.5 rounded-xl bg-amber-400/25 border border-amber-300/45 text-[10px] font-bold text-amber-100">${writeLbl}</button>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      `;
    }

    const list = _varnoSub === 'swar' ? SWAR : BYANJON;
    return `
      <div class="space-y-3">
        ${langSwitch}
        <div class="grid grid-cols-2 gap-2">
          <button type="button" onclick="Adarshalipi.setVarnoSub('swar')" class="btn-3d py-2.5 rounded-2xl text-xs font-black ${_varnoSub === 'swar' ? 'bg-gradient-to-r from-amber-400 to-orange-500 text-slate-950' : 'glass-card text-amber-100'}">স্বরবর্ণ (অ–ঔ · ১১)</button>
          <button type="button" onclick="Adarshalipi.setVarnoSub('byanjon')" class="btn-3d py-2.5 rounded-2xl text-xs font-black ${_varnoSub === 'byanjon' ? 'bg-gradient-to-r from-cyan-400 to-indigo-500 text-slate-950' : 'glass-card text-cyan-100'}">ব্যঞ্জনবর্ণ (ক–ঁ · ৩৯)</button>
        </div>
        ${modeSwitch}
        <div class="grid grid-cols-2 gap-2.5">
          ${list.map((it) => {
            const rk = getRhymePhraseObj(it.ch);
            const phrase = rk && rk.word ? rk.word : '';
            const safeLetter = jsStr(it.name || it.ch);
            return `
            <div class="glossy-3d-card rounded-2xl p-3 border border-amber-300/25 flex flex-col gap-2">
              <div class="flex items-center gap-2.5">
                ${badgeSvg(it.ch, _varnoSub === 'swar' ? '#f59e0b' : '#0284c7', _varnoSub === 'swar' ? '#ea580c' : '#6366f1')}
                <div class="min-w-0 flex-1">
                  <div class="text-xl leading-none">${rk && rk.icon ? rk.icon : it.icon}</div>
                  <div class="text-[10px] font-bold text-amber-200 mt-1 truncate">${esc(it.name || it.ch)}</div>
                </div>
              </div>
              ${phrase ? `<div class="text-[10.5px] font-bold text-emerald-200 bg-emerald-500/10 border border-emerald-400/25 rounded-lg px-2 py-1 leading-snug">${esc(phrase)}</div>` : ''}
              <div class="text-[10.5px] font-semibold text-white/85 leading-snug">${it.words.map((w) => esc(fmtWord(w))).join(' · ')}</div>
              <div class="grid grid-cols-2 gap-1.5 mt-auto">
                <button type="button" onclick="Adarshalipi.speakVarno('${jsStr(it.ch)}','${safeLetter}','bn')" class="btn-3d py-1.5 rounded-xl bg-emerald-500/25 border border-emerald-400/45 text-[10px] font-bold text-emerald-100">${hearLbl}</button>
                <button type="button" onclick="Adarshalipi.openTrace('${jsStr(it.ch)}')" class="btn-3d py-1.5 rounded-xl bg-amber-400/25 border border-amber-300/45 text-[10px] font-bold text-amber-100">${writeLbl}</button>
              </div>
            </div>
          `;
          }).join('')}
        </div>
      </div>
    `;
  }

  function renderMatra() {
    const vLang = activeVarnoLang();
    if (vLang === 'hi') {
      return `
        <div class="space-y-4">
          <section class="glossy-3d-card rounded-3xl p-3.5 border border-orange-400/35 space-y-2.5">
            <div class="font-display font-black text-xs text-amber-200">🔤 हिन्दी मात्राएँ (क के साथ)</div>
            <div class="grid grid-cols-2 gap-2">
              ${HI_MATRAS.map((m) => `
                <button type="button" onclick="Adarshalipi.speakText('${jsStr(m.spell)}','hi-IN',{force:true})" class="btn-3d rounded-2xl p-3 bg-slate-900/70 border border-orange-400/30 text-left space-y-0.5">
                  <div class="flex items-center justify-between">
                    <span class="font-display font-black text-2xl text-amber-300">${esc(m.example)}</span>
                    <span class="text-[10px] px-2 py-0.5 rounded-full bg-orange-400/20 text-orange-200 font-bold">${esc(m.sign)}</span>
                  </div>
                  <div class="text-[11px] font-bold text-white">${esc(m.name)}</div>
                  <div class="text-[10px] text-amber-100/85">${esc(m.word)}</div>
                </button>
              `).join('')}
            </div>
          </section>
          <section class="glossy-3d-card rounded-3xl p-3.5 border border-fuchsia-400/35 space-y-2.5">
            <div class="font-display font-black text-xs text-fuchsia-200">🧩 संयुक्ताक्षर (क्ष, त्र, ज्ञ, श्र)</div>
            <div class="grid grid-cols-2 gap-2">
              ${HI_SAMYUKT.map((j) => `
                <button type="button" onclick="Adarshalipi.speakText('${jsStr(j.speak)}','hi-IN',{force:true})" class="btn-3d rounded-2xl p-3 bg-slate-900/70 border border-fuchsia-400/30 text-left space-y-1">
                  <div class="flex items-center justify-between">
                    <span class="font-display font-black text-3xl text-white">${esc(j.conj)}</span>
                    <span class="text-xs text-fuchsia-300">🔊</span>
                  </div>
                  <div class="text-[11px] font-black text-amber-300">${esc(j.brk)} = ${esc(j.conj)}</div>
                  <div class="text-[10px] text-slate-200">${j.words.map((w) => esc(w)).join(', ')}</div>
                </button>
              `).join('')}
            </div>
          </section>
        </div>
      `;
    }
    if (vLang === 'en') {
      return `
        <div class="space-y-3">
          <div class="glossy-3d-card rounded-3xl p-3.5 border border-cyan-400/35 space-y-2.5">
            <div class="font-display font-black text-xs text-cyan-200">✨ English Vowel Sounds & Sight Words (${EN_SIGHT_WORDS.length})</div>
            <div class="grid grid-cols-2 gap-2">
              ${EN_SIGHT_WORDS.map((sw) => `
                <button type="button" onclick="Adarshalipi.speakText('${jsStr(sw.w + '. ' + sw.ex)}','en-IN',{force:true,mode:'rhyme'})" class="btn-3d rounded-2xl p-3 bg-slate-900/70 border border-cyan-300/30 text-left space-y-0.5">
                  <div class="font-display font-black text-lg text-amber-300">${esc(sw.w)}</div>
                  <div class="text-[10.5px] text-slate-200">${esc(sw.ex)}</div>
                </button>
              `).join('')}
            </div>
          </div>
        </div>
      `;
    }
    return `
      <div class="space-y-4">
        <section class="glossy-3d-card rounded-3xl p-3.5 border border-cyan-400/35 space-y-2.5">
          <div class="font-display font-black text-xs text-cyan-200">🔤 কার-চিহ্ন ও বানান শিক্ষা (বর্ণ বেছে নাও)</div>
          <div class="flex gap-1.5 overflow-x-auto no-scrollbar pb-1">
            ${CONSONANT_PICK.map((c) => `
              <button type="button" onclick="Adarshalipi.setConsonant('${c}')" class="btn-3d w-9 h-9 rounded-xl font-black text-sm shrink-0 ${c === _selCons ? 'bg-amber-400 text-slate-950 border-2 border-white' : 'bg-white/10 text-white border border-white/15'}">${c}</button>
            `).join('')}
          </div>
          <div class="grid grid-cols-2 gap-2">
            ${MATRAS.map((m) => {
              const form = m.make(_selCons);
              const phrase = m.spell(_selCons);
              return `
                <button type="button" onclick="Adarshalipi.speakText('${jsStr(phrase)}','bn-IN',{force:true})" class="btn-3d rounded-2xl p-3 bg-slate-900/70 border border-indigo-400/35 text-left space-y-0.5">
                  <div class="flex items-center justify-between">
                    <span class="font-display font-black text-2xl text-amber-300">${esc(form)}</span>
                    <span class="text-[10px] px-2 py-0.5 rounded-full bg-cyan-400/20 text-cyan-200 font-bold">${esc(m.sign)}</span>
                  </div>
                  <div class="text-[11px] font-bold text-white">${esc(m.name)}</div>
                  <div class="text-[10px] text-indigo-200/85">${esc(phrase)}</div>
                </button>
              `;
            }).join('')}
          </div>
        </section>

        <section class="glossy-3d-card rounded-3xl p-3.5 border border-fuchsia-400/35 space-y-2.5">
          <div class="font-display font-black text-xs text-fuchsia-200">🧩 যুক্তাক্ষর বিশ্লেষণ (Conjunct Letters · ${JUKTAKKHOR.length})</div>
          <div class="grid grid-cols-2 gap-2">
            ${JUKTAKKHOR.map((j) => `
              <button type="button" onclick="Adarshalipi.speakText('${jsStr(j.speak)}','bn-IN',{force:true})" class="btn-3d rounded-2xl p-3 bg-slate-900/70 border border-fuchsia-400/30 text-left space-y-1">
                <div class="flex items-center justify-between">
                  <span class="font-display font-black text-3xl text-white">${esc(j.conj)}</span>
                  <span class="text-xs text-fuchsia-300">🔊</span>
                </div>
                <div class="text-[11px] font-black text-amber-300">${esc(j.break)} = ${esc(j.conj)}</div>
                <div class="text-[10px] text-slate-200 leading-snug">${j.words.map((w) => esc(w)).join(', ')}</div>
              </button>
            `).join('')}
          </div>
        </section>
      </div>
    `;
  }

  function renderMoral() {
    const g = getLang();
    return `
      <div class="space-y-2.5">
        <div class="glass-card rounded-2xl p-3 border border-amber-300/35 text-[11px] text-amber-100 leading-snug">
          📖 ঈশ্বরচন্দ্র বিদ্যাসাগরের <b>বর্ণপরিচয়</b> ও <b>আদর্শলিপি</b>-র চিরন্তন নীতিবাক্য ও ছোট পাঠ — ট্যাপ করে স্পষ্ট উচ্চারণে শোনো।
        </div>
        ${MORAL_LESSONS.map((m, idx) => {
          const explanation = g === 'hi' ? m.moralHi : g === 'en' ? m.moralEn : m.moralBn;
          return `
            <button type="button" onclick="Adarshalipi.speakText('${jsStr(m.bn + ' ' + m.moralBn)}','bn-IN',{force:true,rate:0.92})" class="btn-3d w-full glossy-3d-card rounded-2xl p-3.5 text-left border border-amber-300/25 space-y-1.5">
              <div class="flex items-start justify-between gap-2">
                <div class="font-display font-black text-sm text-amber-200 leading-snug">${toBnNum(idx + 1)}. ${esc(m.bn)}</div>
                <span class="text-sm shrink-0 text-emerald-300">🔊</span>
              </div>
              <div class="text-[11px] font-medium text-white/90">${esc(explanation)}</div>
              <div class="text-[10px] text-indigo-200/75">${esc(m.en)} · ${esc(m.hi)}</div>
            </button>
          `;
        }).join('')}
      </div>
    `;
  }

  function renderNumbers() {
    const lc = _numLang === 'bn' ? 'bn-IN' : _numLang === 'hi' ? 'hi-IN' : 'en-IN';
    const fmt = (n) => (_numLang === 'bn' ? toBnNum(n) : _numLang === 'hi' ? toHiNum(n) : String(n));
    return `
      <div class="space-y-3">
        <div class="grid grid-cols-3 gap-1.5">
          <button type="button" onclick="Adarshalipi.setNumLang('bn')" class="btn-3d py-2 rounded-xl text-xs font-black ${_numLang === 'bn' ? 'bg-amber-400 text-slate-950' : 'glass-card text-white'}">বাংলা ১–১০০</button>
          <button type="button" onclick="Adarshalipi.setNumLang('en')" class="btn-3d py-2 rounded-xl text-xs font-black ${_numLang === 'en' ? 'bg-cyan-400 text-slate-950' : 'glass-card text-white'}">English 1–100</button>
          <button type="button" onclick="Adarshalipi.setNumLang('hi')" class="btn-3d py-2 rounded-xl text-xs font-black ${_numLang === 'hi' ? 'bg-orange-400 text-slate-950' : 'glass-card text-white'}">हिन्दी १–१००</button>
        </div>
        <div class="grid grid-cols-2 gap-2">
          <button type="button" onclick="Adarshalipi.setNumTab('nums')" class="btn-3d py-2 rounded-xl text-xs font-bold ${_numTab === 'nums' ? 'bg-indigo-500 text-white border border-indigo-200' : 'glass-card text-indigo-200'}">🔢 শতকিয়া (1–100)</button>
          <button type="button" onclick="Adarshalipi.setNumTab('table')" class="btn-3d py-2 rounded-xl text-xs font-bold ${_numTab === 'table' ? 'bg-emerald-500 text-slate-950 border border-emerald-200' : 'glass-card text-emerald-200'}">✖️ নামতা (1–20)</button>
        </div>
        ${_numTab === 'nums' ? `
          <div class="grid grid-cols-5 gap-1.5">
            ${Array.from({ length: 100 }, (_, i) => i + 1).map((n) => `
              <button type="button" onclick="Adarshalipi.speakText('${n}','${lc}',{force:true})" class="btn-3d aspect-square rounded-xl bg-slate-900/75 border border-cyan-300/25 flex items-center justify-center font-display font-black text-sm text-white">${fmt(n)}</button>
            `).join('')}
          </div>
        ` : `
          <div class="space-y-2.5">
            <div class="flex gap-1.5 overflow-x-auto no-scrollbar pb-1">
              ${Array.from({ length: 20 }, (_, i) => i + 1).map((n) => `
                <button type="button" onclick="Adarshalipi.setTableNum(${n})" class="btn-3d w-9 h-9 rounded-xl font-black text-xs shrink-0 ${n === _tableNum ? 'bg-emerald-400 text-slate-950 border-2 border-white' : 'glass-card text-white'}">${fmt(n)}</button>
              `).join('')}
            </div>
            <div class="glossy-3d-card rounded-3xl p-4 border border-emerald-400/40 space-y-2">
              <div class="flex items-center justify-between gap-2">
                <div class="font-display font-black text-sm text-emerald-200">${_numLang === 'bn' ? `${fmt(_tableNum)}-এর ঘরের নামতা` : _numLang === 'hi' ? `${fmt(_tableNum)} का पहाड़ा` : `Table of ${fmt(_tableNum)}`}</div>
                <button type="button" onclick="Adarshalipi.reciteTable()" class="btn-3d px-3 py-1.5 rounded-xl bg-amber-400 text-slate-950 text-[10px] font-black">🎵 সব শোনো</button>
              </div>
              <div class="grid grid-cols-2 gap-1.5">
                ${Array.from({ length: 10 }, (_, i) => i + 1).map((m) => `
                  <button type="button" onclick="Adarshalipi.speakText('${_numLang === 'en' ? `${_tableNum} times ${m} is ${_tableNum * m}` : _numLang === 'hi' ? `${_tableNum} गुणा ${m} बराबर ${_tableNum * m}` : `${_tableNum} গুণ ${m} সমান ${_tableNum * m}`}','${lc}',{force:true})" class="btn-3d py-2 px-2.5 rounded-xl bg-slate-900/75 border border-white/15 flex items-center justify-between text-xs font-bold text-white tabular-nums">
                    <span>${fmt(_tableNum)} × ${fmt(m)}</span>
                    <span class="text-amber-300 font-black">= ${fmt(_tableNum * m)}</span>
                  </button>
                `).join('')}
              </div>
            </div>
          </div>
        `}
      </div>
    `;
  }

  function sharePrayer(id) {
    const g = getLang();
    const p = PRAYERS.find((x) => x.id === id);
    if (!p) return;
    const title = g === 'bn' ? p.titleBn : g === 'hi' ? p.titleHi : p.titleEn;
    const meaning = g === 'bn' ? p.meaningBn : g === 'hi' ? p.meaningHi : p.meaningEn;
    const body = `${p.script.join('\n')}\n\n${meaning}`;
    if (root.SocialPolish && root.SocialPolish.share) {
      root.SocialPolish.share({ title, text: body });
    } else if (navigator.share) {
      navigator.share({ title, text: body }).catch(() => {});
    }
  }

  function renderPrayersBody() {
    if (root.HanumanChalisa && root.HanumanChalisa.isOpen && root.HanumanChalisa.isOpen()) {
      return root.HanumanChalisa.renderScreen();
    }
    const g = getLang();
    const headerTitle = g === 'bn' ? 'প্রার্থনা, দেবী সরস্বতী মন্ত্র ও শান্তি শ্লোক' : g === 'hi' ? 'प्रार्थना, सरस्वती मंत्र व शांति श्लोक' : 'Prayers, Saraswati Mantra & Shanti Shloka';
    const headerSub = g === 'bn'
      ? 'স্পষ্ট উচ্চারণ ও সরল অর্থসহ শুনতে যে কোনো প্রার্থনায় ট্যাপ করুন।'
      : g === 'hi'
        ? 'स्पष्ट उच्चारण और सरल अर्थ के साथ सुनने के लिए किसी भी प्रार्थना पर टैप करें।'
        : 'Tap any prayer to listen slowly with clear pronunciation and simple meaning.';
    const listenLbl = g === 'bn' ? '🔊 শুনুন' : g === 'hi' ? '🔊 सुनें' : '🔊 Listen';
    const shareLbl = g === 'bn' ? '📤 শেয়ার' : g === 'hi' ? '📤 साझा करें' : '📤 Share';
    const meanLbl = g === 'bn' ? 'সরল অর্থ' : g === 'hi' ? 'सरल अर्थ' : 'Simple Meaning';
    const chalisaCard = (root.HanumanChalisa && root.HanumanChalisa.renderLauncherCard) ? root.HanumanChalisa.renderLauncherCard() : '';
    return `
      <div class="space-y-3">
        ${chalisaCard}
        <div class="glossy-3d-card rounded-2xl p-3.5 border border-amber-300/45 bg-gradient-to-r from-amber-900/40 via-indigo-950/60 to-purple-950/50 text-center space-y-1">
          <div class="text-2xl">🪷</div>
          <div class="font-display font-black text-sm text-amber-200">${esc(headerTitle)}</div>
          <div class="text-[11px] text-amber-100/85">${esc(headerSub)}</div>
        </div>
        ${PRAYERS.map((p) => {
          const title = g === 'bn' ? p.titleBn : g === 'hi' ? p.titleHi : p.titleEn;
          const meaning = g === 'bn' ? p.meaningBn : g === 'hi' ? p.meaningHi : p.meaningEn;
          return `
            <article class="glossy-3d-card rounded-3xl p-4 border border-amber-300/35 space-y-2.5">
              <div class="flex items-start justify-between gap-2 flex-wrap">
                <div class="flex items-center gap-2 min-w-0">
                  <span class="text-2xl shrink-0">${p.badge}</span>
                  <div class="min-w-0">
                    <h2 class="font-display font-black text-sm text-amber-200 leading-snug">${esc(title)}</h2>
                  </div>
                </div>
                <div class="flex items-center gap-1.5 shrink-0">
                  <button type="button" onclick="Adarshalipi.sharePrayer('${p.id}')" class="btn-3d px-2.5 py-1.5 rounded-xl bg-indigo-600/85 border border-indigo-300/40 text-white font-black text-[10px]">${shareLbl}</button>
                  <button type="button" onclick="Adarshalipi.recitePrayer('${p.id}')" class="btn-3d px-3 py-1.5 rounded-xl bg-gradient-to-r from-amber-400 to-orange-500 text-slate-950 font-black text-[10px] whitespace-nowrap">${listenLbl}</button>
                </div>
              </div>
              <div class="rounded-2xl bg-slate-950/60 border border-white/10 p-3 space-y-1 text-center">
                ${((g === 'bn' && p.scriptBn) ? p.scriptBn : p.script).map((ln) => `<div class="font-bold text-[13.5px] text-white leading-relaxed">${esc(ln)}</div>`).join('')}
              </div>
              <div class="rounded-2xl bg-indigo-950/55 border border-indigo-400/25 p-2.5 space-y-1">
                <div class="text-[10px] font-black uppercase text-cyan-200">${esc(meanLbl)}</div>
                <div class="text-[11.5px] text-indigo-50 leading-relaxed">${esc(meaning)}</div>
              </div>
            </article>
          `;
        }).join('')}
      </div>
    `;
  }

  /* --------------------------------------------------------------------------
   * PART 6 — ৭ দিনের নাম, ১২ মাসের নাম (বাংলা ও ইংরেজি), ৬ ঋতুর নাম (ষড়ঋতু)
   * -------------------------------------------------------------------------- */
  const DAYS_WEEK = [
    { bn: 'শনিবার', hi: 'शनिवार', en: 'Saturday', color: 'from-violet-600 to-indigo-700', icon: '🌙' },
    { bn: 'রবিবার', hi: 'रविवार', en: 'Sunday', color: 'from-amber-500 to-orange-600', icon: '☀️' },
    { bn: 'সোমবার', hi: 'सोमवार', en: 'Monday', color: 'from-cyan-500 to-blue-600', icon: '🌊' },
    { bn: 'মঙ্গলবার', hi: 'मंगलवार', en: 'Tuesday', color: 'from-rose-500 to-red-700', icon: '🔥' },
    { bn: 'বুধবার', hi: 'बुधवार', en: 'Wednesday', color: 'from-emerald-500 to-teal-700', icon: '🌿' },
    { bn: 'বৃহস্পতিবার', hi: 'गुरुवार', en: 'Thursday', color: 'from-yellow-500 to-amber-700', icon: '⭐' },
    { bn: 'শুক্রবার', hi: 'शुक्रवार', en: 'Friday', color: 'from-pink-500 to-fuchsia-700', icon: '🌸' }
  ];

  const MONTHS_BN = [
    { bn: 'বৈশাখ', hi: 'वैशाख', en: 'Baishakh', season: 'গ্রীষ্মকাল', seasonHi: 'ग्रीष्म ऋतु', seasonEn: 'Summer' },
    { bn: 'জ্যৈষ্ঠ', hi: 'ज्येष्ठ', en: 'Jyoishtho', season: 'গ্রীষ্মকাল', seasonHi: 'ग्रीष्म ऋतु', seasonEn: 'Summer' },
    { bn: 'আষাঢ়', hi: 'आषाढ़', en: 'Asharh', season: 'বর্ষাকাল', seasonHi: 'वर्षा ऋतु', seasonEn: 'Monsoon' },
    { bn: 'শ্রাবণ', hi: 'श्रावण', en: 'Shraban', season: 'বর্ষাকাল', seasonHi: 'वर्षा ऋतु', seasonEn: 'Monsoon' },
    { bn: 'ভাদ্র', hi: 'भाद्रपद', en: 'Bhadro', season: 'শরৎকাল', seasonHi: 'शरद ऋतु', seasonEn: 'Autumn' },
    { bn: 'আশ্বিন', hi: 'आश्विन', en: 'Ashwin', season: 'শরৎকাল', seasonHi: 'शरद ऋतु', seasonEn: 'Autumn' },
    { bn: 'কার্তিক', hi: 'कार्तिक', en: 'Kartik', season: 'হেমন্তকাল', seasonHi: 'हेमंत ऋतु', seasonEn: 'Late Autumn' },
    { bn: 'অগ্রহায়ণ', hi: 'अग्रहायण', en: 'Ogrohayon', season: 'হেমন্তকাল', seasonHi: 'हेमंत ऋतु', seasonEn: 'Late Autumn' },
    { bn: 'পৌষ', hi: 'पौष', en: 'Poush', season: 'শীতকাল', seasonHi: 'शिशिर/शीत ऋतु', seasonEn: 'Winter' },
    { bn: 'মাঘ', hi: 'माघ', en: 'Magh', season: 'শীতকাল', seasonHi: 'शीत ऋतु', seasonEn: 'Winter' },
    { bn: 'ফাল্গুন', hi: 'फाल्गुन', en: 'Falgun', season: 'বসন্তকাল', seasonHi: 'वसंत ऋतु', seasonEn: 'Spring' },
    { bn: 'চৈত্র', hi: 'चैत्र', en: 'Chaitra', season: 'বসন্তকাল', seasonHi: 'वसंत ऋतु', seasonEn: 'Spring' }
  ];

  const MONTHS_EN = [
    { en: 'January', bn: 'জানুয়ারি', hi: 'जनवरी', days: 31 },
    { en: 'February', bn: 'ফেব্রুয়ারি', hi: 'फरवरी', days: '28/29' },
    { en: 'March', bn: 'মার্চ', hi: 'मार्च', days: 31 },
    { en: 'April', bn: 'এপ্রিল', hi: 'अप्रैल', days: 30 },
    { en: 'May', bn: 'মে', hi: 'मई', days: 31 },
    { en: 'June', bn: 'জুন', hi: 'जून', days: 30 },
    { en: 'July', bn: 'জুলাই', hi: 'जुलाई', days: 31 },
    { en: 'August', bn: 'আগস্ট', hi: 'अगस्त', days: 31 },
    { en: 'September', bn: 'সেপ্টেম্বর', hi: 'सितंबर', days: 30 },
    { en: 'October', bn: 'অক্টোবর', hi: 'अक्टूबर', days: 31 },
    { en: 'November', bn: 'নভেম্বর', hi: 'नवंबर', days: 30 },
    { en: 'December', bn: 'ডিসেম্বর', hi: 'दिसंबर', days: 31 }
  ];

  const SEASONS = [
    {
      id: 'grishma', bn: 'গ্রীষ্মকাল', hi: 'ग्रीष्म ऋतु', en: 'Summer',
      monthsBn: 'বৈশাখ ও জ্যৈষ্ঠ', monthsHi: 'वैशाख और ज्येष्ठ', monthsEn: 'Baishakh & Jyoishtho',
      descBn: 'খুব রোদ ও গরম থাকে। আম, জাম, কাঁঠাল ও লিচু পাকে এবং কালবৈশাখী ঝড় হয়।',
      descHi: 'तेज़ धूप और गर्मी रहती है। आम, जामुन और लीची जैसे मीठे फल पकते हैं।',
      descEn: 'Bright sunshine and warm days. Mangoes, jackfruit, and lychees ripen.',
      svg: `<svg viewBox="0 0 80 80" class="w-16 h-16 shrink-0" xmlns="http://www.w3.org/2000/svg"><rect width="80" height="80" rx="18" fill="#7c2d12"/><circle cx="40" cy="36" r="16" fill="#facc15"/><g stroke="#fde047" stroke-width="3.5" stroke-linecap="round"><line x1="40" y1="10" x2="40" y2="16"/><line x1="40" y1="56" x2="40" y2="62"/><line x1="14" y1="36" x2="20" y2="36"/><line x1="60" y1="36" x2="66" y2="36"/><line x1="21" y1="17" x2="26" y2="22"/><line x1="54" y1="50" x2="59" y2="55"/><line x1="59" y1="17" x2="54" y2="22"/><line x1="26" y1="50" x2="21" y2="55"/></g><path d="M12 68 Q40 58 68 68 L68 78 L12 78Z" fill="#ea580c"/></svg>`
    },
    {
      id: 'barsha', bn: 'বর্ষাকাল', hi: 'वर्षा ऋतु', en: 'Monsoon',
      monthsBn: 'আষাঢ় ও শ্রাবণ', monthsHi: 'आषाढ़ और श्रावण', monthsEn: 'Asharh & Shraban',
      descBn: 'আকাশে কালো মেঘ জমে ও ঝুম বৃষ্টি নামে। কদম ফুল ফোটে ও ব্যাঙ ডাকে।',
      descHi: 'आकाश में काले बादल छाते हैं और झमाझम बारिश होती है। कदंब के फूल खिलते हैं।',
      descEn: 'Dark clouds bring refreshing rain, green fields, and blooming Kadamba flowers.',
      svg: `<svg viewBox="0 0 80 80" class="w-16 h-16 shrink-0" xmlns="http://www.w3.org/2000/svg"><rect width="80" height="80" rx="18" fill="#0c4a6e"/><path d="M22 40 C16 40 16 28 26 28 C28 18 46 16 50 26 C62 24 66 40 56 40Z" fill="#cbd5e1"/><g stroke="#38bdf8" stroke-width="3" stroke-linecap="round"><line x1="26" y1="48" x2="22" y2="62"/><line x1="40" y1="48" x2="36" y2="64"/><line x1="54" y1="48" x2="50" y2="62"/></g></svg>`
    },
    {
      id: 'sharat', bn: 'শরৎকাল', hi: 'शरद ऋतु', en: 'Autumn',
      monthsBn: 'ভাদ্র ও আশ্বিন', monthsHi: 'भाद्रपद और आश्विन', monthsEn: 'Bhadro & Ashwin',
      descBn: 'নীল আকাশে সাদা মেঘ ভাসে। নদীর ধারে কাশফুল ও উঠোনে শিউলি ফুল ফোটে।',
      descHi: 'नीले आकाश में सफेद बादल तैरते हैं। काश के फूल और पारिजात खिलते हैं।',
      descEn: 'Clear blue skies, drifting white clouds, Kash grass, and fragrant Shiuli flowers.',
      svg: `<svg viewBox="0 0 80 80" class="w-16 h-16 shrink-0" xmlns="http://www.w3.org/2000/svg"><rect width="80" height="80" rx="18" fill="#0284c7"/><path d="M18 32 C12 32 14 20 24 22 C28 14 44 16 44 26 C52 26 52 32 44 32Z" fill="#fff"/><path d="M24 72 L28 46 M40 72 L40 42 M56 72 L52 46" stroke="#15803d" stroke-width="2.5"/><ellipse cx="28" cy="44" rx="5" ry="11" fill="#f8fafc"/><ellipse cx="40" cy="40" rx="5" ry="12" fill="#f8fafc"/><ellipse cx="52" cy="44" rx="5" ry="11" fill="#f8fafc"/></svg>`
    },
    {
      id: 'hemanta', bn: 'হেমন্তকাল', hi: 'हेमंत ऋतु', en: 'Late Autumn',
      monthsBn: 'কার্তিক ও অগ্রহায়ণ', monthsHi: 'कार्तिक और अग्रहायण', monthsEn: 'Kartik & Ogrohayon',
      descBn: 'মাঠ ভরে সোনালি ধান পাকে ও নবান্ন উৎসব হয়। সকালে ঘাসের ওপর শিশির জমে।',
      descHi: 'खेतों में सुनहरा धान पकता है और सुबह हल्की ओस गिरती है।',
      descEn: 'Golden paddy harvest fills the fields and cool morning dew glistens on grass.',
      svg: `<svg viewBox="0 0 80 80" class="w-16 h-16 shrink-0" xmlns="http://www.w3.org/2000/svg"><rect width="80" height="80" rx="18" fill="#78350f"/><circle cx="58" cy="24" r="10" fill="#fde047"/><path d="M22 72 Q26 42 38 22 M40 72 Q40 44 40 20 M58 72 Q52 44 44 24" stroke="#facc15" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M12 68 L68 68 L68 78 L12 78Z" fill="#a16207"/></svg>`
    },
    {
      id: 'sheet', bn: 'শীতকাল', hi: 'शीत ऋतु', en: 'Winter',
      monthsBn: 'পৌষ ও মাঘ', monthsHi: 'पौष और माघ', monthsEn: 'Poush & Magh',
      descBn: 'কুয়াশাচ্ছন্ন মিষ্টি সকাল, খেজুরের রস ও পিঠা-পুলি। বাগানে গাঁদা ও ডালিয়া ফোটে।',
      descHi: 'ठंडी हवा और कोहरे भरी सुबह होती है। बाग में गेंदा और डहेलिया खिलते हैं।',
      descEn: 'Misty mornings, warm woolens, winter treats, and bright marigolds.',
      svg: `<svg viewBox="0 0 80 80" class="w-16 h-16 shrink-0" xmlns="http://www.w3.org/2000/svg"><rect width="80" height="80" rx="18" fill="#1e3a8a"/><g stroke="#e0f2fe" stroke-width="3.2" stroke-linecap="round"><line x1="40" y1="14" x2="40" y2="66"/><line x1="14" y1="40" x2="66" y2="40"/><line x1="22" y1="22" x2="58" y2="58"/><line x1="58" y1="22" x2="22" y2="58"/></g><circle cx="40" cy="40" r="8" fill="#bae6fd"/></svg>`
    },
    {
      id: 'basanta', bn: 'বসন্তকাল', hi: 'वसंत ऋतु', en: 'Spring',
      monthsBn: 'ফাল্গুন ও চৈত্র', monthsHi: 'फाल्गुन और चैत्र', monthsEn: 'Falgun & Chaitra',
      descBn: 'ঋতুরাজ বসন্ত! কোকিলের কুহু ডাক, পলাশ ও শিমুল ফুলে প্রকৃতি রঙিন হয়ে ওঠে।',
      descHi: 'ऋतुराज वसंत! कोयल की मधुर कूक और रंग-बिरंगे फूलों से प्रकृति खिल उठती है।',
      descEn: 'King of seasons! Cuckoos sing and vibrant flowers color every garden.',
      svg: `<svg viewBox="0 0 80 80" class="w-16 h-16 shrink-0" xmlns="http://www.w3.org/2000/svg"><rect width="80" height="80" rx="18" fill="#4c1d95"/>${[0,72,144,216,288].map((a)=>`<ellipse cx="40" cy="24" rx="9" ry="15" fill="#f472b6" transform="rotate(${a} 40 40)"/>`).join('')}<circle cx="40" cy="40" r="9" fill="#facc15"/><path d="M58 20 Q68 12 68 24 Q64 28 58 20Z" fill="#fde047"/></svg>`
    }
  ];

  let _monthSub = 'bn';
  function setMonthSub(s) {
    _monthSub = s === 'en' ? 'en' : 'bn';
    if (root.SoundManager) root.SoundManager.click();
    if (root.UIRenderer) root.UIRenderer.renderScreen('adarshalipi');
  }

  function renderDaysBody() {
    const g = getLang();
    const lc = g === 'bn' ? 'bn-IN' : g === 'hi' ? 'hi-IN' : 'en-IN';
    const hdr = g === 'bn' ? 'সপ্তাহের ৭ দিনের নাম (শনিবার – শুক্রবার)' : g === 'hi' ? 'सप्ताह के 7 दिनों के नाम' : '7 Days of the Week';
    return `
      <div class="space-y-2.5">
        <div class="glossy-3d-card rounded-2xl p-3 border border-cyan-300/40 flex items-center justify-between gap-2">
          <div class="font-display font-black text-xs text-cyan-200">📅 ${hdr}</div>
          <button type="button" onclick="Adarshalipi.speakText('${jsStr(DAYS_WEEK.map(d => g === 'bn' ? d.bn : g === 'hi' ? d.hi : d.en).join(', '))}','${lc}',{force:true,mode:'rhyme'})" class="btn-3d px-3 py-1.5 rounded-xl bg-amber-400 text-slate-950 text-[10px] font-black">🔊 ${g === 'bn' ? 'সব শোনো' : g === 'hi' ? 'सब सुनें' : 'Listen All'}</button>
        </div>
        ${DAYS_WEEK.map((d, i) => {
          const primary = g === 'bn' ? d.bn : g === 'hi' ? d.hi : d.en;
          const idxStr = g === 'bn' ? toBnNum(i + 1) : g === 'hi' ? toHiNum(i + 1) : String(i + 1);
          const speakPhrase = g === 'bn' ? `${d.bn}।` : g === 'hi' ? `${d.hi}।` : `${d.en}.`;
          return `
            <button type="button" onclick="Adarshalipi.speakText('${jsStr(speakPhrase)}','${lc}',{force:true,mode:'rhyme'})" class="btn-3d w-full rounded-2xl p-3.5 bg-gradient-to-r ${d.color} border border-white/25 flex items-center justify-between gap-3 text-left">
              <div class="flex items-center gap-3 min-w-0">
                <div class="w-10 h-10 rounded-xl bg-black/25 flex items-center justify-center text-xl shrink-0">${d.icon}</div>
                <div class="min-w-0">
                  <div class="font-display font-black text-base text-white">${idxStr}. ${esc(primary)}</div>
                  <div class="text-[11px] font-semibold text-white/85">${esc(g === 'bn' ? `${d.hi} · ${d.en}` : g === 'hi' ? `${d.bn} · ${d.en}` : `${d.bn} · ${d.hi}`)}</div>
                </div>
              </div>
              <span class="text-white text-sm shrink-0">🔊</span>
            </button>
          `;
        }).join('')}
      </div>
    `;
  }

  function renderMonthsBody() {
    const g = getLang();
    const lc = g === 'bn' ? 'bn-IN' : g === 'hi' ? 'hi-IN' : 'en-IN';
    const isBnSub = _monthSub === 'bn';
    const list = isBnSub ? MONTHS_BN : MONTHS_EN;
    return `
      <div class="space-y-3">
        <div class="grid grid-cols-2 gap-2">
          <button type="button" onclick="Adarshalipi.setMonthSub('bn')" class="btn-3d py-2.5 rounded-xl text-xs font-black ${isBnSub ? 'bg-amber-400 text-slate-950' : 'glass-card text-white'}">🗓️ ${g === 'hi' ? 'बांग्ला 12 महीने' : g === 'en' ? 'Bengali 12 Months' : 'বাংলা ১২ মাস'}</button>
          <button type="button" onclick="Adarshalipi.setMonthSub('en')" class="btn-3d py-2.5 rounded-xl text-xs font-black ${!isBnSub ? 'bg-cyan-400 text-slate-950' : 'glass-card text-white'}">📆 ${g === 'hi' ? 'अंग्रेजी 12 महीने' : g === 'en' ? 'English 12 Months' : 'ইংরেজি ১২ মাস'}</button>
        </div>
        <div class="grid grid-cols-2 gap-2">
          ${list.map((m, i) => {
            const idxStr = g === 'bn' ? toBnNum(i + 1) : g === 'hi' ? toHiNum(i + 1) : String(i + 1);
            const mainTitle = isBnSub ? (g === 'hi' ? m.hi : g === 'en' ? m.en : m.bn) : (g === 'bn' ? m.bn : g === 'hi' ? m.hi : m.en);
            const sub = isBnSub
              ? (g === 'hi' ? `${m.seasonHi} · ${m.bn}` : g === 'en' ? `${m.seasonEn} · ${m.bn}` : `${m.season} · ${m.en}`)
              : (g === 'bn' ? `${m.en} · ${toBnNum(m.days)} দিন` : g === 'hi' ? `${m.en} · ${toHiNum(m.days)} दिन` : `${m.days} days`);
            const spk = isBnSub ? (g === 'hi' ? `${m.hi}, ${m.seasonHi}` : g === 'en' ? `${m.en}, ${m.seasonEn}` : `${m.bn}। ${m.season}।`) : `${mainTitle}।`;
            return `
              <button type="button" onclick="Adarshalipi.speakText('${jsStr(spk)}','${isBnSub && g === 'bn' ? 'bn-IN' : lc}',{force:true,mode:'rhyme'})" class="btn-3d glossy-3d-card rounded-2xl p-3 text-left border border-amber-300/30 space-y-1">
                <div class="flex items-center justify-between">
                  <span class="text-[10px] font-black px-2 py-0.5 rounded-full bg-indigo-500/40 text-cyan-100">${idxStr}</span>
                  <span class="text-xs text-amber-300">🔊</span>
                </div>
                <div class="font-display font-black text-sm text-white">${esc(mainTitle)}</div>
                <div class="text-[10px] font-medium text-indigo-100/80">${esc(sub)}</div>
              </button>
            `;
          }).join('')}
        </div>
      </div>
    `;
  }

  function renderSeasonsBody() {
    const g = getLang();
    const lc = g === 'bn' ? 'bn-IN' : g === 'hi' ? 'hi-IN' : 'en-IN';
    const title = g === 'bn' ? 'বাংলাদেশের ও বাংলার ষড়ঋতু (৬ ঋতুর নাম)' : g === 'hi' ? 'भारत व बंगाल की 6 ऋतुएँ (षड्ऋतु)' : '6 Traditional Seasons (Shad-Ritu)';
    return `
      <div class="space-y-3">
        <div class="glass-card rounded-2xl p-3 border border-emerald-400/35 text-xs font-display font-black text-emerald-200 text-center">🌦️ ${title}</div>
        ${SEASONS.map((s, i) => {
          const name = g === 'bn' ? s.bn : g === 'hi' ? s.hi : s.en;
          const months = g === 'bn' ? s.monthsBn : g === 'hi' ? s.monthsHi : s.monthsEn;
          const desc = g === 'bn' ? s.descBn : g === 'hi' ? s.descHi : s.descEn;
          const idxStr = g === 'bn' ? toBnNum(i + 1) : g === 'hi' ? toHiNum(i + 1) : String(i + 1);
          return `
            <button type="button" onclick="Adarshalipi.speakText('${jsStr(`${name}। ${months}। ${desc}`)}','${lc}',{force:true,mode:'story'})" class="btn-3d w-full glossy-3d-card rounded-3xl p-3.5 border border-white/20 flex items-start gap-3 text-left">
              ${s.svg}
              <div class="min-w-0 flex-1 space-y-1">
                <div class="flex items-center justify-between gap-2">
                  <div class="font-display font-black text-sm text-amber-200">${idxStr}. ${esc(name)}</div>
                  <span class="text-xs text-cyan-300 shrink-0">🔊</span>
                </div>
                <div class="text-[10.5px] font-bold text-cyan-200">${esc(months)}</div>
                <div class="text-[11px] text-slate-100 leading-relaxed">${esc(desc)}</div>
              </div>
            </button>
          `;
        }).join('')}
      </div>
    `;
  }

  function getAutoReadItems() {
    const g = getLang();
    const lc = g === 'bn' ? 'bn-IN' : g === 'hi' ? 'hi-IN' : 'en-IN';
    if (_tab === 'varno') {
      const vLang = activeVarnoLang();
      const list = vLang === 'en' ? EN_ALPHA : vLang === 'hi' ? (_varnoSub === 'swar' ? HI_SWAR : HI_BYANJON) : (_varnoSub === 'swar' ? SWAR : BYANJON);
      return list.map((it) => {
        const built = buildVarnoSpeech(it, vLang);
        return { text: built.text, lang: built.lang, mode: 'rhyme' };
      });
    }
    if (_tab === 'matra') {
      const vLang = activeVarnoLang();
      if (vLang === 'hi') return HI_MATRAS.map((m) => ({ text: m.spell, lang: 'hi-IN', mode: 'rhyme' }));
      if (vLang === 'en') return EN_SIGHT_WORDS.map((sw) => ({ text: `${sw.w}. ${sw.ex}`, lang: 'en-IN', mode: 'rhyme' }));
      return MATRAS.map((m) => ({ text: m.spell(_selCons), lang: 'bn-IN', mode: 'rhyme' }));
    }
    if (_tab === 'days') {
      return DAYS_WEEK.map((d) => ({ text: g === 'bn' ? d.bn : g === 'hi' ? d.hi : d.en, lang: lc, mode: 'rhyme' }));
    }
    if (_tab === 'months') {
      const list = _monthSub === 'bn' ? MONTHS_BN : MONTHS_EN;
      return list.map((m) => ({
        text: _monthSub === 'bn'
          ? (g === 'hi' ? `${m.hi}, ${m.seasonHi}` : g === 'en' ? `${m.en}, ${m.seasonEn}` : `${m.bn}। ${m.season}`)
          : (g === 'bn' ? m.bn : g === 'hi' ? m.hi : m.en),
        lang: lc, mode: 'rhyme'
      }));
    }
    if (_tab === 'seasons') {
      return SEASONS.map((s) => ({
        text: g === 'bn' ? `${s.bn}। ${s.monthsBn}। ${s.descBn}` : g === 'hi' ? `${s.hi}। ${s.monthsHi}। ${s.descHi}` : `${s.en}. ${s.monthsEn}. ${s.descEn}`,
        lang: lc, mode: 'story'
      }));
    }
    if (_tab === 'moral') {
      return MORAL_LESSONS.map((m) => ({
        text: g === 'hi' ? `${m.hi}। ${m.moralHi}` : g === 'en' ? `${m.en}. ${m.moralEn}` : `${m.bn}। ${m.moralBn}`,
        lang: lc, mode: 'story'
      }));
    }
    if (_tab === 'numbers') {
      const nlc = _numLang === 'bn' ? 'bn-IN' : _numLang === 'hi' ? 'hi-IN' : 'en-IN';
      if (_numTab === 'table') {
        return Array.from({ length: 10 }, (_, i) => i + 1).map((m) => ({
          text: _numLang === 'en' ? `${_tableNum} times ${m} is ${_tableNum * m}` : _numLang === 'hi' ? `${_tableNum} गुणा ${m} बराबर ${_tableNum * m}` : `${_tableNum} গুণ ${m} সমান ${_tableNum * m}`,
          lang: nlc, mode: 'rhyme'
        }));
      }
      return Array.from({ length: 20 }, (_, i) => i + 1).map((n) => ({ text: String(n), lang: nlc, mode: 'rhyme' }));
    }
    if (_tab === 'chora') {
      const list = (root.KidsData && root.KidsData.choraNumbers) || [];
      return list.map((it) => ({ text: it.speak || it.title, lang: 'bn-IN', mode: 'rhyme' }));
    }
    if (_tab === 'prayers') {
      return PRAYERS.map((p) => ({
        text: p.script.join('। '),
        lang: p.langCode,
        mode: 'mantra',
        audioFile: (p.id === 'saraswati-pushpanjali' || p.id === 'saraswati-pranam') ? 'saraswati-mantra.mp3' : null
      }));
    }
    return [];
  }

  async function toggleAutoRead() {
    if (_autoReading) {
      stopAutoRead();
      if (root.UIRenderer && root.Router && root.Router.currentScreen === 'adarshalipi') {
        root.UIRenderer.renderScreen('adarshalipi');
      }
      return;
    }
    const items = getAutoReadItems();
    if (!items.length) return;
    _autoReading = true;
    const myToken = ++_autoToken;
    if (root.UIRenderer && root.Router && root.Router.currentScreen === 'adarshalipi') {
      root.UIRenderer.renderScreen('adarshalipi');
    }
    for (let i = 0; i < items.length; i++) {
      if (myToken !== _autoToken || !_autoReading) break;
      const it = items[i];
      await speakText(it.text, it.lang, { mode: it.mode, force: true, audioFile: it.audioFile || null });
      if (myToken !== _autoToken || !_autoReading) break;
      await new Promise((r) => setTimeout(r, 320));
    }
    if (myToken === _autoToken) {
      _autoReading = false;
      if (root.UIRenderer && root.Router && root.Router.currentScreen === 'adarshalipi') {
        root.UIRenderer.renderScreen('adarshalipi');
      }
    }
  }

  function renderChoraBody() {
    const list = (root.KidsData && root.KidsData.choraNumbers) || [
      { num: '১', title: 'একে চন্দ্র', icon: '🌙', speak: 'একে চন্দ্র' },
      { num: '২', title: 'দুইয়ে পক্ষ', icon: '🌗', speak: 'দুইয়ে পক্ষ' },
      { num: '৩', title: 'তিনে নেত্র', icon: '👁️', speak: 'তিনে নেত্র' },
      { num: '৪', title: 'চারে বেদ', icon: '📜', speak: 'চারে বেদ' },
      { num: '৫', title: 'পাঁচে পঞ্চবাণ', icon: '🏹', speak: 'পাঁচে পঞ্চবাণ' },
      { num: '৬', title: 'ছয়ে ঋতু', icon: '🌦️', speak: 'ছয়ে ঋতু' },
      { num: '৭', title: 'সাতে সমুদ্র', icon: '🌊', speak: 'সাতে সমুদ্র' },
      { num: '৮', title: 'আটে অষ্টবসু', icon: '⭐', speak: 'আটে অষ্টবসু' },
      { num: '৯', title: 'নয়ে নবগ্রহ', icon: '🪐', speak: 'নয়ে নবগ্রহ' },
      { num: '১০', title: 'দশে দিক', icon: '🧭', speak: 'দশে দিক' }
    ];
    return `
      <div class="space-y-2.5">
        <div class="glass-card rounded-2xl p-3 border border-amber-300/35 text-xs font-display font-black text-amber-200 text-center">
          🌙 একে চন্দ্র, দুইয়ে পক্ষ — ট্যাপ করে ছন্দে শোনো!
        </div>
        <div class="grid grid-cols-2 gap-2.5">
          ${list.map((it) => `
            <button type="button" onclick="Adarshalipi.speakText('${jsStr(it.speak)}','bn-IN',{force:true,mode:'rhyme'})" class="btn-3d glossy-3d-card rounded-2xl p-3.5 text-center border border-amber-300/30 space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="px-2 py-0.5 rounded-full bg-amber-400/20 text-amber-200 font-black text-xs">${esc(it.num)}</span>
                <span class="text-xs text-cyan-300">🔊</span>
              </div>
              <div class="text-3xl">${it.icon}</div>
              <div class="font-display font-black text-sm text-white">${esc(it.title)}</div>
            </button>
          `).join('')}
        </div>
      </div>
    `;
  }

  function renderScreen(initialTab = null) {
    if (initialTab) _tab = initialTab;
    const g = getLang();
    const tabs = [
      { id: 'varno', label: g === 'hi' ? 'अ क वर्णमाला' : g === 'en' ? 'Alphabet' : 'অ ক বর্ণমালা' },
      { id: 'matra', label: g === 'hi' ? 'मात्रा व संयुक्ताक्षर' : g === 'en' ? 'Matras' : 'কার ও যুক্তাক্ষর' },
      { id: 'chora', label: g === 'hi' ? '🌙 एक चंद्र छंद' : g === 'en' ? '🌙 Eke Chandra' : '🌙 একে চন্দ্র' },
      { id: 'animals', label: g === 'hi' ? '🦁 थलचर पशु' : g === 'en' ? '🦁 Land Animals' : '🦁 স্থলজ প্রাণী' },
      { id: 'fruits', label: g === 'hi' ? '🥭 फल व सब्ज़ी' : g === 'en' ? '🥭 Fruits & Veg' : '🥭 ফল ও সবজি' },
      { id: 'flowers', label: g === 'hi' ? '🌸 फूल' : g === 'en' ? '🌸 Flowers' : '🌸 ফুল' },
      { id: 'birds', label: g === 'hi' ? '🦜 पक्षी' : g === 'en' ? '🦜 Birds' : '🦜 পাখি' },
      { id: 'sea', label: g === 'hi' ? '🐬 जलचर जीव' : g === 'en' ? '🐬 Sea Creatures' : '🐬 জলজ প্রাণী' },
      { id: 'insects', label: g === 'hi' ? '🦋 कीट व सरीसृप' : g === 'en' ? '🦋 Insects' : '🦋 পোকামাকড়' },
      { id: 'vehicles', label: g === 'hi' ? '🚂 वाहन' : g === 'en' ? '🚂 Vehicles' : '🚂 যানবাহন' },
      { id: 'colors', label: g === 'hi' ? '🎨 रंग' : g === 'en' ? '🎨 Colors' : '🎨 রং' },
      { id: 'days', label: g === 'hi' ? '📅 7 दिन' : g === 'en' ? '📅 7 Days' : '📅 ৭ দিন' },
      { id: 'months', label: g === 'hi' ? '🗓️ 12 महीने' : g === 'en' ? '🗓️ 12 Months' : '🗓️ ১২ মাস' },
      { id: 'seasons', label: g === 'hi' ? '🌦️ 6 ऋतुएँ' : g === 'en' ? '🌦️ 6 Seasons' : '🌦️ ৬ ঋতু' },
      { id: 'moral', label: g === 'hi' ? 'नीति पाठ' : g === 'en' ? 'Morals' : 'নীতিবাক্য পাঠ' },
      { id: 'numbers', label: g === 'hi' ? '१–१०० व पहाड़े' : g === 'en' ? '1–100 & Tables' : '১–১০০ ও নামতা' },
      { id: 'prayers', label: g === 'hi' ? '🪷 प्रार्थना व मंत्र' : g === 'en' ? '🪷 Prayers' : '🪷 প্রার্থনা ও মন্ত্র' },
      { id: 'trace', label: g === 'hi' ? '✍️ लिखना सीखें' : g === 'en' ? '✍️ Letter Tracing' : '✍️ হাতেখড়ি' },
      { id: 'draw', label: g === 'hi' ? '🎨 चित्र व रंग' : g === 'en' ? '🎨 Draw & Color' : '🎨 আঁকা ও রঙ' },
      { id: 'odd-one', label: g === 'hi' ? '🔎 अलग पहचानो' : g === 'en' ? '🔎 Odd One Out' : '🔎 বেমানান খোঁজো' },
      { id: 'word-build', label: g === 'hi' ? '🧩 शब्द बनाओ' : g === 'en' ? '🧩 Word Builder' : '🧩 শব্দ গঠন' }
    ];
    let body = '';
    const isWorld = WORLD_TABS.has(_tab);
    const isStudioTab = _tab === 'trace' || _tab === 'draw' || _tab === 'odd-one' || _tab === 'word-build';
    const isChalisaOpen = _tab === 'prayers' && Boolean(root.HanumanChalisa && root.HanumanChalisa.isOpen && root.HanumanChalisa.isOpen());
    if (isWorld && root.WorldCatalog && root.WorldCatalog.renderCategory) {
      body = root.WorldCatalog.renderCategory(_tab);
    } else if (_tab === 'varno') body = renderVarno();
    else if (_tab === 'matra') body = renderMatra();
    else if (_tab === 'chora') body = renderChoraBody();
    else if (_tab === 'days') body = renderDaysBody();
    else if (_tab === 'months') body = renderMonthsBody();
    else if (_tab === 'seasons') body = renderSeasonsBody();
    else if (_tab === 'moral') body = renderMoral();
    else if (_tab === 'numbers') body = renderNumbers();
    else if (_tab === 'trace' && root.KidsStudio) body = root.KidsStudio.renderTracing();
    else if (_tab === 'draw' && root.KidsStudio) body = root.KidsStudio.renderDrawingStudio();
    else if (_tab === 'odd-one' && root.KidsStudio) body = root.KidsStudio.renderOddOneOut();
    else if (_tab === 'word-build' && root.KidsStudio) body = root.KidsStudio.renderWordBuilder();
    else body = renderPrayersBody();

    const modeBar = (!isWorld && !isStudioTab && !isChalisaOpen && root.HumanVoiceEngine && root.HumanVoiceEngine.renderModeBar)
      ? `<div class="px-3.5 pb-1.5 shrink-0">${root.HumanVoiceEngine.renderModeBar({
          mode: _autoReading ? 'auto' : 'self',
          isPlaying: _autoReading,
          autoJs: `Adarshalipi.toggleAutoRead()`,
          selfJs: `Adarshalipi.stopAutoRead(); UIRenderer.renderScreen('adarshalipi')`
        })}</div>`
      : '';

    const pageTitle = _tab === 'prayers'
      ? (isChalisaOpen ? 'হনুমান চালিশা' : (g === 'hi' ? 'प्रार्थना व मंत्र' : g === 'en' ? 'Prayers & Mantras' : 'প্রার্থনা ও মন্ত্র'))
      : _tab === 'trace' ? (g === 'hi' ? 'अक्षर लेखन अभ्यास' : g === 'en' ? 'Letter Tracing' : 'হাতেখড়ি ও বর্ণ লেখা')
      : _tab === 'draw' ? (g === 'hi' ? 'चित्रकारी और रंग' : g === 'en' ? 'Draw & Color Studio' : 'ছবি আঁকা ও রঙ করার খাতা')
      : _tab === 'odd-one' ? (g === 'hi' ? 'अलग तस्वीर खोजो' : g === 'en' ? 'Odd One Out' : 'বেমানান ছবি খোঁজো')
      : _tab === 'word-build' ? (g === 'hi' ? 'शब्द निर्माण' : g === 'en' ? 'Word Builder' : 'শব্দ গঠন')
      : (g === 'hi' ? 'आदर्शलिपि व वर्णपरिचय' : g === 'en' ? 'Adarshalipi & Basics' : 'আদর্শলিপি ও বর্ণপরিচয়');

    return `
      <div class="flex-1 flex flex-col overflow-hidden screen-transition">
        ${root.UIRenderer.renderTopBar({ title: pageTitle })}
        <div class="px-3 pt-2 pb-2 flex gap-1.5 overflow-x-auto no-scrollbar shrink-0">
          ${tabs.map((tb) => `
            <button type="button" onclick="Adarshalipi.setTab('${tb.id}')" class="btn-3d px-3 py-2 rounded-xl text-[11px] font-bold whitespace-nowrap shrink-0 border ${_tab === tb.id ? 'bg-amber-400 border-amber-200 text-slate-950 font-black' : 'glass-card border-white/15 text-amber-100'}">${tb.label}</button>
          `).join('')}
        </div>
        ${modeBar}
        <div class="flex-1 overflow-y-auto no-scrollbar px-3.5 pb-[84px] pt-1">
          ${body}
        </div>
      </div>
    `;
  }

  root.Adarshalipi = {
    SWAR, BYANJON, MATRAS, JUKTAKKHOR, EN_ALPHA, EN_SIGHT_WORDS, HI_SWAR, HI_BYANJON, HI_MATRAS, HI_SAMYUKT,
    MORAL_LESSONS, PRAYERS,
    DAYS_WEEK, MONTHS_BN, MONTHS_EN, SEASONS,
    WORLD_TABS: Array.from(WORLD_TABS),
    renderScreen, renderPrayersBody, renderDaysBody, renderMonthsBody, renderSeasonsBody, renderChoraBody,
    setTab, setVarnoSub, setVarnoLang, setVarnoReadMode, getVarnoReadMode: () => _varnoReadMode, speakVarno,
    setConsonant, setNumLang, setNumTab, setTableNum, setMonthSub,
    getTab: () => _tab, closeActiveView,
    openTrace, recitePrayer, reciteTable, speakText, sharePrayer, toggleAutoRead, stopAutoRead, getAutoReadItems
  };
})(window);
