/**
 * Brain Challenge — Animated Trilingual Rhymes & Poems Studio
 * 23 Complete Poems across Bengali (9), English (8), and Hindi (6),
 * ordered progressively from Level 1 (Early Kids) to Level 3 (Junior & Patriotic).
 * Features live DPR-scaled 60fps Canvas scenes + procedural Web Audio SFX
 * synchronized with line-by-line natural TTS recitation.
 */
(function (root) {
  'use strict';

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  /* --------------------------------------------------------------------------
   * Complete Trilingual Rhymes & Poems Library (Ordered Level 1 -> Level 3)
   * -------------------------------------------------------------------------- */
  const POEMS = [
    // ================= BENGALI (32 FULL UNIQUE POEMS) =================
    {
      id: 'bn-aam-pata', lang: 'bn', level: 1, scene: 'mango-horse', ambient: 'none', sfx: 'birds', icon: '🐎',
      title: 'আম পাতা জোড়া জোড়া', author: 'প্রচলিত ছড়া',
      lines: [
        'আম পাতা জোড়া জোড়া,',
        'মারব চাবুক চড়ব ঘোড়া।',
        'ওরে বুবু সরে দাঁড়া,',
        'আসছে আমার পাগলা ঘোড়া।',
        'পাগলা ঘোড়া ক্ষেপেছে,',
        'চাবুক ছুঁড়ে মেরেছে।'
      ]
    },
    {
      id: 'bn-ata-gache', lang: 'bn', level: 1, scene: 'ata-dalim', ambient: 'parrot-bee', sfx: 'birds', icon: '🦜',
      title: 'আতা গাছে তোতা পাখি', author: 'প্রচলিত ছড়া',
      lines: [
        'আতা গাছে তোতা পাখি,',
        'ডালিম গাছে মৌ।',
        'এত ডাকি তবু কথা',
        'কও না কেন বউ?'
      ]
    },
    {
      id: 'bn-chand-mama', lang: 'bn', level: 1, scene: 'moon', ambient: 'lullaby', sfx: 'twinkle', icon: '🌙',
      title: 'আয় আয় চাঁদ মামা', author: 'প্রচলিত ছড়া',
      lines: [
        'আয় আয় চাঁদ মামা টিপ দিয়ে যা,',
        'চাঁদের কপালে চাঁদ টিপ দিয়ে যা।',
        'ধান ভানলে কুঁড়ো দেব,',
        'মাছ কাটলে মুড়ো দেব।',
        'কালো গাইয়ের দুধ দেব,',
        'দুধ খাবার বাটি দেব।',
        'চাঁদের কপালে চাঁদ টিপ দিয়ে যা।'
      ]
    },
    {
      id: 'bn-khokon', lang: 'bn', level: 1, scene: 'khokon-river', ambient: 'river', sfx: 'water', icon: '🚣',
      title: 'খোকন খোকন ডাক পাড়ি', author: 'প্রচলিত ছড়া',
      lines: [
        'খোকন খোকন ডাক পাড়ি,',
        'খোকন মোদের কার বাড়ি?',
        'আয় রে খোকন ঘরে আয়,',
        'দুধ-মাখা ভাত কাকে খায়।',
        'খোকন গেল মাছ ধরতে',
        'ক্ষীর নদীর কূলে,',
        'ছিপ নিয়ে গেল কোলা ব্যাঙে',
        'মাছ নিয়ে গেল চিলে।'
      ]
    },
    {
      id: 'bn-hatti', lang: 'bn', level: 1, scene: 'hatti', ambient: 'none', sfx: 'twinkle', icon: '🥚',
      title: 'হাট্টিমাটিম টিম', author: 'রোকনুজ্জামান খান',
      lines: [
        'হাট্টিমাটিম টিম,',
        'তারা মাঠে পাড়ে ডিম।',
        'তাদের খাড়া দুটো শিং,',
        'তারা হাট্টিমাটিম টিম।',
        'তারা হেসে খেলে যায়,',
        'আর গান গেয়ে যায়।',
        'তারা হাট্টিমাটিম টিম!'
      ]
    },
    {
      id: 'bn-aay-brishti', lang: 'bn', level: 1, scene: 'rain-thunder', ambient: 'rain', sfx: 'water', icon: '🌧️',
      title: 'আয় বৃষ্টি ঝেঁপে', author: 'প্রচলিত ছড়া',
      lines: [
        'আয় বৃষ্টি ঝেঁপে,',
        'ধান দেব মেপে।',
        'লেবুর পাতায় করমচা,',
        'যা রে বৃষ্টি ঝরে যা।',
        'কাঁঠাল তলায় ব্যাঙ ডাকে,',
        'কদম ফুলে মেঘ হাঁকে।',
        'আয় বৃষ্টি ঝেঁপে,',
        'ধান দেব মেপে।'
      ]
    },
    {
      id: 'bn-o-ajogor', lang: 'bn', level: 1, scene: 'ajogor-story', ambient: 'none', sfx: 'birds', icon: '🐍',
      title: 'অ-এ অজগর আসছে তেড়ে', author: 'প্রচলিত ছড়া',
      lines: [
        'অ-এ অজগর আসছে তেড়ে,',
        'আ-এ আমটি আমি খাব পেড়ে।',
        'ই-এ ইঁদুর ছানা ভয়ে মরে,',
        'ঈ-এ ঈগল পাখি পাছে ধরে।',
        'উ-এ উট চলেছে মুখটি তুলে,',
        'ঊ-এ ঊর্মি দোলে সাগর কূলে।',
        'ঋ-এ ঋষি মশাই বসেন পূজায়,',
        'এ-এ একতারাটি বাজান দয়াল।'
      ]
    },
    {
      id: 'bn-ko-kakatuar', lang: 'bn', level: 1, scene: 'cockatoo-tree', ambient: 'none', sfx: 'birds', icon: '🦜',
      title: 'ক-এ কাকাতুয়ার মাথায় ঝুঁটি', author: 'প্রচলিত ছড়া',
      lines: [
        'ক-এ কাকাতুয়ার মাথায় ঝুঁটি,',
        'খ-এ খ্যাঁকশিয়াল পালায় ছুটি।',
        'গ-এ গরু বাছুর দাঁড়িয়ে আছে,',
        'ঘ-এ ঘুঘু পাখি ডাকছে গাছে।',
        'ঙ-এ নৌকা মাঝি ব্যাঙ,',
        'চ-এ চিতা বাঘের সরু ঠ্যাং।',
        'ছ-এ ছাগল ছানা লাফিয়ে চলে,',
        'জ-এ জাহাজ ভাসে সাগর জলে।'
      ]
    },
    {
      id: 'bn-chand-utheche', lang: 'bn', level: 1, scene: 'moon-kadamba', ambient: 'lullaby', sfx: 'twinkle', icon: '🌕',
      title: 'চাঁদ উঠেছে ফুল ফুটেছে', author: 'প্রচলিত ছড়া',
      lines: [
        'চাঁদ উঠেছে ফুল ফুটেছে,',
        'কদম তলায় কে?',
        'হাতি নাচছে ঘোড়া নাচছে,',
        'সোনামণির বে।',
        'হাততালি দাও সবাই মিলে,',
        'মধুর বাঁশি বাজে।',
        'জ্যোৎস্না মাখা রাতের আলোয়',
        'খুশির পরশ সাজে।'
      ]
    },
    {
      id: 'bn-tai-tai', lang: 'bn', level: 1, scene: 'mama-bari', ambient: 'none', sfx: 'birds', icon: '🏡',
      title: 'তাই তাই তাই, মামা বাড়ি যাই', author: 'প্রচলিত ছড়া',
      lines: [
        'তাই তাই তাই,',
        'মামা বাড়ি যাই।',
        'মামী দিল দুধ-ভাত,',
        'দুয়ারে বসে খাই।',
        'মামা দিল লাল জামা,',
        'হাতে দিল বাঁশি।',
        'মামার বাড়ির মিষ্টি আদর',
        'খুব যে ভালোবাসি।'
      ]
    },
    {
      id: 'bn-dol-dol-duluni', lang: 'bn', level: 1, scene: 'swing-cradle', ambient: 'lullaby', sfx: 'twinkle', icon: '🎀',
      title: 'দোল দোল দুলুনি', author: 'প্রচলিত ছড়া',
      lines: [
        'দোল দোল দুলুনি,',
        'রাঙা মাথায় চিরুনি।',
        'বর আসবে এখনি,',
        'নিয়ে যাবে তখনি।',
        'কেঁদো না আর খুকু মণি,',
        'হাসো মিষ্টি মুখ,',
        'সোনালি রোদ খেলছে ঘরে,',
        'ভরবে তোমার বুক।'
      ]
    },
    {
      id: 'bn-noton-noton', lang: 'bn', level: 1, scene: 'pigeons-river', ambient: 'birds', sfx: 'birds', icon: '🕊️',
      title: 'নোটন নোটন পায়রাগুলি', author: 'প্রচলিত ছড়া',
      lines: [
        'নোটন নোটন পায়রাগুলি',
        'ঝোটন বেঁধেছে।',
        'ওপারেতে ছেলেমেয়ে',
        'নাইতে নেমেছে।',
        'দুই ধারে দুই রুই কাতলা',
        'ভেসে উঠেছে।',
        'কে দেখেছে, কে দেখেছে?',
        'দাদা দেখেছে!'
      ]
    },
    {
      id: 'bn-ghumpari', lang: 'bn', level: 1, scene: 'lullaby-night', ambient: 'lullaby', sfx: 'night', icon: '😴',
      title: 'ঘুমপাড়ানি মাসি-পিসি', author: 'প্রচলিত ছড়া',
      lines: [
        'ঘুমপাড়ানি মাসি-পিসি,',
        'মোদের বাড়ি এসো।',
        'খাট নেই পালং নেই,',
        'খোকার চোখে বোসো।',
        'বাটা ভরা পান দেব,',
        'গাল ভরে খেও।',
        'খোকার চোখে ঘুম নেই,',
        'ঘুম দিয়ে যেও।'
      ]
    },
    {
      id: 'bn-choto-khoka', lang: 'bn', level: 1, scene: 'khoka-study', ambient: 'none', sfx: 'twinkle', icon: '📖',
      title: 'ছোট খোকা বলে অ আ', author: 'রবীন্দ্রনাথ ঠাকুর',
      lines: [
        'ছোট খোকা বলে অ আ,',
        'শেখেনি সে কথা কওয়া।',
        'হ্রস্ব-ই দীর্ঘ-ই',
        'বসে খায় ক্ষীর খই।',
        'হ্রস্ব-উ দীর্ঘ-উ',
        'ডাক ছাড়ে ঘেউ ঘেউ।',
        'ঘন মেঘ বলে ঋ,',
        'দিন বড় বিচ্ছিরি।'
      ]
    },
    {
      id: 'bn-mojar-desh', lang: 'bn', level: 1, scene: 'wonderland', ambient: 'none', sfx: 'twinkle', icon: '🌈',
      title: 'মজার দেশ', author: 'যোগীন্দ্রনাথ সরকার',
      lines: [
        'এক যে আছে মজার দেশ,',
        'সব রকমে ভালো—',
        'রাত্তিরেতে বেজায় রোদ,',
        'দিনে চাঁদের আলো।',
        'আকাশ সেথা সবুজ বরণ,',
        'গাছের পাতা নীল,',
        'ডাঙ্গায় চরে রুই কাতলা,',
        'জলের মাঝে চিল!'
      ]
    },
    {
      id: 'bn-khoka-jabe', lang: 'bn', level: 1, scene: 'river-boat', ambient: 'river', sfx: 'water', icon: '⛵',
      title: 'খোকা যাবে মাছ ধরতে', author: 'যোগীন্দ্রনাথ সরকার',
      lines: [
        'খোকা যাবে মাছ ধরতে,',
        'নাও ভেসেছে জলে।',
        'পালের নাওয়ের ছইয়ের নিচে',
        'মৃদুমন্দ বাতাস চলে।',
        'লাল গামছা মাথায় বেঁধে',
        'বসে আছে মাঝি,',
        'রুপালি মাছ উঠবে জালে',
        'ধরতে খোকা রাজি!'
      ]
    },
    {
      id: 'bn-panta-buri', lang: 'bn', level: 1, scene: 'village-courtyard', ambient: 'none', sfx: 'birds', icon: '🍲',
      title: 'পান্তা বুড়ি', author: 'যোগীন্দ্রনাথ সরকার',
      lines: [
        'পান্তা বুড়ি পান্তা বুড়ি,',
        'গল্প শোনার আসর জুড়ি।',
        'চোর আসে তার পান্তা খেতে,',
        'বুদ্ধি খাটায় বুড়ি জেগে।',
        'খুশির ছলে নাচে বুড়ি,',
        'ছোটদের দেয় মিষ্টি মুড়ি।'
      ]
    },
    {
      id: 'bn-adarsho-chele', lang: 'bn', level: 2, scene: 'dawn-prayer', ambient: 'birds', sfx: 'birds', icon: '🌅',
      title: 'আদর্শ ছেলে', author: 'কুসুমকুমারী দাশ',
      lines: [
        'আমাদের দেশে হবে সেই ছেলে কবে,',
        'কথায় না বড় হয়ে কাজে বড় হবে।',
        'মুখে হাসি, বুকে বল, তেজে ভরা মন,',
        'মানুষ হইতে হবে — এই তার পণ।',
        'সকালে উঠিয়া আমি মনে মনে বলি,',
        'সারাদিন আমি যেন ভালো হয়ে চলি।',
        'আদেশ করেন যাহা মোর গুরুজনে,',
        'আমি যেন সেই কাজ করি ভালো মনে।',
        'ভাই-বোন সকলেরে যেন ভালোবাসি,',
        'এক সাথে থাকি যেন সবে মিলেমিশি।',
        'ভালো ছেলেদের সাথে মিশে করি খেলা,',
        'পাঠের সময় যেন নাহি করি হেলা।',
        'সুখী যেন নাহি হই আর কারও দুখে,',
        'মিছে কথা কভু যেন নাহি আসে মুখে।'
      ]
    },
    {
      id: 'bn-amader-choto-nodi', lang: 'bn', level: 2, scene: 'river', ambient: 'river', sfx: 'water', icon: '🏞️',
      title: 'আমাদের ছোট নদী', author: 'রবীন্দ্রনাথ ঠাকুর',
      lines: [
        'আমাদের ছোট নদী চলে আঁকে বাঁকে,',
        'বৈশাখ মাসে তার হাঁটু জল থাকে।',
        'পার হয়ে যায় গরু, পার হয় গাড়ি,',
        'দুই ধার উঁচু তার, ঢালু তার পাড়ি।',
        'চিক চিক করে বালি, কোথা নাই কাদা,',
        'এক ধারে কাশবন ফুলে ফুলে সাদা।',
        'কিচিমিচি করে সেথা শালিকের ঝাঁক,',
        'রাতে ওঠে থেকে থেকে শেয়ালের হাঁক।',
        'তীরে তীরে ছেলেমেয়ে নাহিবার কালে,',
        'গামছায় জল ভরি গায়ে তারা ঢালে।',
        'আষাঢ়ে বাদল নামে, নদী ভরো ভরো,',
        'মাতিয়া ছুটিয়া চলে ধারা খরতর।'
      ]
    },
    {
      id: 'bn-talgach', lang: 'bn', level: 2, scene: 'talgach', ambient: 'palm-rustle', sfx: 'birds', icon: '🌴',
      title: 'তালগাছ', author: 'রবীন্দ্রনাথ ঠাকুর',
      lines: [
        'তালগাছ এক পায়ে দাঁড়িয়ে,',
        'সব গাছ ছাড়িয়ে,',
        'উঁকি মারে আকাশে।',
        'মনে সাধ কালো মেঘ ফুঁড়ে যায়,',
        'একেবারে উড়ে যায়,',
        'কোথা পাবে পাখা সে!',
        'তাই তো সে ঠিক তার মাথাতে,',
        'গোল গোল পাতাতে,',
        'ইচ্ছাটি মেলে তার—',
        'মনে মনে ভাবে বুঝি ডানা এই,',
        'উড়ে যেতে মানা নেই,',
        'বাসাখানি ফেলে তার।',
        'সারাদিন ঝরঝর থরথর,',
        'কাঁপে পাতা-পত্তর,',
        'ওড়ে যেন ভাবনা—',
        'মনে করে বুঝি এই উড়ে যাই,',
        'যেথা খুশি ঘুরে যাই,',
        'কেহ তারে রোধে না।',
        'তারপরে হাওয়া যেই নেমে যায়,',
        'পাতা-কাঁপা থেমে যায়,',
        'ফিরে আসে মনটি—',
        'যেন তারি মা যে হয় মাটি তার,',
        'ভালো লাগে আরবার,',
        'পৃথিবীর কোণটি।'
      ]
    },
    {
      id: 'bn-brishti-pore', lang: 'bn', level: 2, scene: 'rain-thunder', ambient: 'rain', sfx: 'water', icon: '⛈️',
      title: 'বৃষ্টি পড়ে টাপুর টুপুর', author: 'রবীন্দ্রনাথ ঠাকুর',
      lines: [
        'দিনের আলো নিভে এল সূর্যি ডোবে ডোবে,',
        'আকাশ ঘিরে মেঘ জুটেছে চাঁদের লোভে লোভে।',
        'মেঘের উপর মেঘ করেছে, রঙের উপর রঙ,',
        'মন্দিরেতে কাঁসর ঘণ্টা বাজল ঠং ঠং।',
        'ওপারেতে বৃষ্টি এল, ঝাপসা গাছপালা,',
        'এপারেতে মেঘের মাথায় একশো মানিক জ্বালা।',
        'বাদলা হাওয়ায় মনে পড়ে ছেলেবেলার গান—',
        'বৃষ্টি পড়ে টাপুর টুপুর নদেয় এল বান।'
      ]
    },
    {
      id: 'bn-birpurush', lang: 'bn', level: 2, scene: 'hero-palanquin', ambient: 'none', sfx: 'march', icon: '⚔️',
      title: 'বীরপুরুষ', author: 'রবীন্দ্রনাথ ঠাকুর',
      lines: [
        'মনে করো যেন বিদেশ ঘুরে,',
        'মাকে নিয়ে যাচ্ছি অনেক দূরে।',
        'তুমি যাচ্ছ পালকিতে মা চড়ে,',
        'দরজা দুটো একটুকু ফাঁক করে—',
        'আমি যাচ্ছি রাঙা ঘোড়ার পরে,',
        'টগবগিয়ে তোমার পাশে পাশে।',
        'রাস্তা থেকে ঘোড়ার খুরে খুরে,',
        'রাঙা ধুলোয় মেঘ উড়িয়ে আসে।',
        'মা, তুমি ভয় করো না আমি আছি,',
        'তোমার পাশে শক্ত হয়ে বাঁচি।'
      ]
    },
    {
      id: 'bn-prabhati', lang: 'bn', level: 2, scene: 'dawn-birds', ambient: 'birds', sfx: 'birds', icon: '🌄',
      title: 'প্রভাতী (ভোর হলো দোর খোলো)', author: 'কাজী নজরুল ইসলাম',
      lines: [
        'ভোর হলো দোর খোলো খুকুমণি ওঠো রে!',
        'ওই ডাকে জুঁই-শাখে ফুল-খুকী ছোটো রে!',
        'খুকুমণি ওঠো রে!',
        'রবি মামা দেয় হামা গায়ে রাঙা জামা ওই,',
        'দারোয়ান গায় গান শোনো ওই ‘রামা হোই’।',
        'খোলো হাল-খাতা খোলো,',
        'আলো এল বলো বলো,',
        'ওঠো ওঠো খুকুমণি, হেসে ওঠো ছোটো রে!'
      ]
    },
    {
      id: 'bn-kathbirali', lang: 'bn', level: 2, scene: 'squirrel-guava', ambient: 'birds', sfx: 'birds', icon: '🐿️',
      title: 'কাঠবিড়ালি! কাঠবিড়ালি!', author: 'কাজী নজরুল ইসলাম',
      lines: [
        'কাঠবিড়ালি! কাঠবিড়ালি! পেয়ারা তুমি খাও?',
        'গুড়-মুড়ি খাও? দুধ-ভাত খাও? বাতাবি নেবু? লাউ?',
        'বেড়াল-বাচ্চা? কুকুর-ছানা? তাও?—',
        'ডাইনি তুমি হোঁৎকা পেটুক, খাও একা পাও যেথা যেটুক!',
        'বাতাবি-নেবু সকলগুলো একলা খেলে ডুবিয়ে নুলো!',
        'তবে যে ভারি ল্যাজ উঁচিয়ে পুটুস পাটুস চাও?',
        'ছোঁড়া পেয়ারা দাও না একটু, ভুলে ওসব যাও!'
      ]
    },
    {
      id: 'bn-lichu-chor', lang: 'bn', level: 2, scene: 'lichu-garden', ambient: 'birds', sfx: 'birds', icon: '🍒',
      title: 'লিচু চোর', author: 'কাজী নজরুল ইসলাম',
      lines: [
        'বাবুদের তাল-পুকুরে,',
        'হাবুদের ডাল-কুকুরে,',
        'সে কি বাস করলে তাড়া,',
        'বলি থাম একটু দাঁড়া।',
        'পুকুরে ওঁচা ডুবায়,',
        'গোটা দুই লিচু চিবায়,',
        'মালী কয় ‘খোকা রে, থামো,',
        'আর না গাছপাকা আমো।’'
      ]
    },
    {
      id: 'bn-sobar-ami-chatro', lang: 'bn', level: 2, scene: 'nature-teacher', ambient: 'none', sfx: 'birds', icon: '🌍',
      title: 'সবার আমি ছাত্র', author: 'সুনির্মল বসু',
      lines: [
        'আকাশ আমায় শিক্ষা দিল',
        'উদার হতে ভাই রে,',
        'কর্মী হবার মন্ত্র আমি',
        'বায়ুর কাছে পাই রে।',
        'পাহাড় শিখায় তাহার সমান—',
        'হই যেন ভাই মৌন-মহান,',
        'খোলা মাঠের উপদেশে—',
        'দিল-খোলা হই তাই রে।',
        'সূর্য আমায় মন্ত্রণা দেয়',
        'আপন তেজে জ্বলতে,',
        'চাঁদ শিখাল হাসতে মিঠে,',
        'মধুর কথা বলতে।'
      ]
    },
    {
      id: 'bn-sokale-uthiya', lang: 'bn', level: 2, scene: 'dawn-prayer', ambient: 'birds', sfx: 'birds', icon: '🙏',
      title: 'সকালে উঠিয়া আমি মনে মনে বলি', author: 'মদনমোহন তর্কালঙ্কার',
      lines: [
        'সকালে উঠিয়া আমি মনে মনে বলি,',
        'সারাদিন আমি যেন ভালো হয়ে চলি।',
        'আদেশ করেন যাহা মোর গুরুজনে,',
        'আমি যেন সেই কাজ করি ভালো মনে।',
        'ভাই-বোন সকলেরে যেন ভালোবাসি,',
        'এক সাথে থাকি যেন সবে মিলেমিশি।',
        'ভালো ছেলেদের সাথে মিশে করি খেলা,',
        'পাঠের সময় যেন নাহি করি হেলা।'
      ]
    },
    {
      id: 'bn-pakhi-sob', lang: 'bn', level: 2, scene: 'dawn-birds', ambient: 'birds', sfx: 'birds', icon: '🐦',
      title: 'পাখী সব করে রব', author: 'মদনমোহন তর্কালঙ্কার',
      lines: [
        'পাখী সব করে রব রাতি পোহাইল।',
        'কাননে কুসুমকলি সকলি ফুটিল।',
        'রাখাল গরুর পাল লয়ে যায় মাঠে।',
        'শিশুগণ দেয় মন নিজ নিজ পাঠে।',
        'ফুটিল মালতী ফুল সৌরভ ছুটিল।',
        'পরিমল লোভে অলি আসিয়া জুটিল।'
      ]
    },
    {
      id: 'bn-kajla-didi', lang: 'bn', level: 2, scene: 'lantern', ambient: 'lullaby', sfx: 'night', icon: '🪔',
      title: 'কাজলা দিদি', author: 'যতীন্দ্রমোহন বাগচী',
      lines: [
        'বাঁশ বাগানের মাথার ওপর চাঁদ উঠেছে ওই,',
        'মাগো আমার শোলোক-বলা কাজলা দিদি কই?',
        'পুকুর ধারে, নেবুর তলে থোকায় থোকায় জোনাক জ্বলে,',
        'ফুলের গন্ধে ঘুম আসে না, একলা জেগে রই —',
        'মাগো আমার কোলের কাছে কাজলা দিদি কই?',
        'সেদিন হতে দিদিকে আর কেনই বা না ডাকো,',
        'দিদির কথায় আঁচল দিয়ে মুখটি কেন ঢাকো?'
      ]
    },
    {
      id: 'bn-dhonodhanyo', lang: 'bn', level: 3, scene: 'flag', ambient: 'patriotic', sfx: 'march', voiceMode: 'anthem', icon: '🇮🇳',
      title: 'ধনধান্য পুষ্পভরা', author: 'দ্বিজেন্দ্রলাল রায়',
      lines: [
        'ধনধান্য পুষ্পভরা আমাদের এই বসুন্ধরা,',
        'তাহার মাঝে আছে দেশ এক — সকল দেশের সেরা।',
        'ও সে স্বপ্ন দিয়ে তৈরি সে দেশ স্মৃতি দিয়ে ঘেরা,',
        'এমন দেশটি কোথাও খুঁজে পাবে নাকো তুমি —',
        'সকল দেশের রানি সে যে আমার জন্মভূমি।',
        'চন্দ্র সূর্য গ্রহ তারা, কোথায় উজল এমন ধারা,',
        'কোথায় এমন খেলে তড়িৎ এমন কালো মেঘে।',
        'তার পাখির ডাকে ঘুমিয়ে উঠি, পাখির ডাকে জেগে,',
        'এমন দেশটি কোথাও খুঁজে পাবে নাকো তুমি —',
        'সকল দেশের রানি সে যে আমার জন্মভূমি।',
        'এত স্নিগ্ধ নদী কাহার, কোথায় এমন ধুম্র পাহাড়,',
        'কোথায় এমন হরিৎ ক্ষেত্র আকাশতলে মেশে।',
        'এমন ধানের ওপর ঢেউ খেলে যায় বাতাস কাহার দেশে?',
        'এমন দেশটি কোথাও খুঁজে পাবে নাকো তুমি —',
        'সকল দেশের রানি সে যে আমার জন্মভূমি।',
        'পুষ্পে পুষ্পে ভরা শাখী, কুঞ্জে কুঞ্জে গাহে পাখি,',
        'গুঞ্জরিয়া আসে অলি পুঞ্জে পুঞ্জে ধেয়ে।',
        'তারা ফুলের ওপর ঘুমিয়ে পড়ে ফুলের মধু খেয়ে।',
        'এমন দেশটি কোথাও খুঁজে পাবে নাকো তুমি —',
        'সকল দেশের রানি সে যে আমার জন্মভূমি।',
        'ভায়ের মায়ের এত স্নেহ কোথায় গেলে পাবে কেহ,',
        'ওমা তোমার চরণ দুটি বক্ষে আমার ধরি।',
        'আমার এই দেশেতে জন্ম যেন এই দেশেতে মরি —',
        'এমন দেশটি কোথাও খুঁজে পাবে নাকো তুমি,',
        'সকল দেশের রানি সে যে আমার জন্মভূমি।'
      ]
    },
    {
      id: 'bn-jana-gana-mana', lang: 'bn', level: 3, scene: 'flag', ambient: 'patriotic', sfx: 'march', voiceMode: 'anthem', icon: '🇮🇳',
      title: 'জনগণমন-অধিনায়ক জয় হে', author: 'রবীন্দ্রনাথ ঠাকুর',
      lines: [
        'জনগণমন-অধিনায়ক জয় হে ভারতভাগ্যবিধাতা!',
        'পঞ্জাব সিন্ধু গুজরাট মরাঠা দ্রাবিড় উৎকল বঙ্গ,',
        'বিন্ধ্য হিমাচল যমুনা গঙ্গা উচ্ছলজলধিতরঙ্গ,',
        'তব শুভ নামে জাগে, তব শুভ আশিষ মাগে,',
        'গাহে তব জয়গাথা।',
        'জনগণমঙ্গলদায়ক জয় হে ভারতভাগ্যবিধাতা!',
        'জয় হে, জয় হে, জয় হে, জয় জয় জয় জয় হে॥'
      ]
    },
    {
      id: 'bn-vande-mataram', lang: 'bn', level: 3, scene: 'flag', ambient: 'patriotic', sfx: 'march', voiceMode: 'anthem', icon: '🪷',
      title: 'বন্দে মাতরম্', author: 'বঙ্কিমচন্দ্র চট্টোপাধ্যায়',
      lines: [
        'বন্দে মাতরম্! বন্দে মাতরম্!',
        'সুজলাং সুফলাং মলয়জশীতলাম্,',
        'শস্যশ্যামলাং মাতরম্!',
        'বন্দে মাতরম্॥',
        'শুভ্রজ্যোৎস্নাপুলকিতযামিনীম্,',
        'ফুল্লকুসুমিতদ্রুমদলশোভিনীম্,',
        'সুহাসিনীং সুমধুরভাষিণীম্,',
        'সুখদাং বরদাং মাতরম্!',
        'বন্দে মাতরম্॥',
        'সপ্তকোটিকণ্ঠকলকলনিনাদকরালে,',
        'দ্বিসপ্তকোটিভুজৈর্ধৃতখরকরবালে,',
        'কে বলে মা তুমি অবলে!',
        'বহুবলধারিণীং নমামি তারিণীম্,',
        'রিপুদলবারিণীং মাতরম্!',
        'বন্দে মাতরম্॥',
        'তুমি বিদ্যা তুমি ধর্ম, তুমি হৃদি তুমি মর্ম,',
        'ত্বং হি প্রাণাঃ শরীরে!',
        'বাহুতে তুমি মা শক্তি, হৃদয়ে তুমি মা ভক্তি,',
        'তোমারই প্রতিমা গড়ি মন্দিরে-মন্দিরে!',
        'বন্দে মাতরম্॥',
        'ত্বং হি দুর্গা দশপ্রহরণধারিণী,',
        'কমলা কমলদলবিহারিণী,',
        'বাণী বিদ্যাদায়িনী নমামি ত্বাম্,',
        'নমামি কমলাম্ অমলাং অতুলাম্,',
        'সুজলাং সুফলাং মাতরম্!',
        'বন্দে মাতরম্॥',
        'শ্যামলাং সরলাং সুস্মিতাং ভূষিতাম্,',
        'ধরণীং ভরণীং মাতরম্!',
        'বন্দে মাতরম্! বন্দে মাতরম্॥'
      ]
    },
    {
      id: 'bn-purano-sei-diner', lang: 'bn', level: 3, scene: 'lantern', ambient: 'none', sfx: 'twinkle', voiceMode: 'poem', icon: '🎶',
      title: 'পুরানো সেই দিনের কথা', author: 'রবীন্দ্রনাথ ঠাকুর',
      lines: [
        'পুরানো সেই দিনের কথা ভুলবি কি রে হায়।',
        'ও সেই চোখের দেখা, প্রাণের কথা, সে কি ভোলা যায়।',
        'আয় আর একটিবার আয় রে সখা, প্রাণের মাঝে আয়।',
        'মোরা সুখের দুখের কথা কব, প্রাণ জুড়াবে তায়।',
        'মোরা ভোরের বেলা ফুল তুলেছি, দুলেছি দোলায়—',
        'বাজিয়ে বাঁশি গান গেয়েছি বকুলের তলায়।',
        'হায় মাঝে হল ছাড়াছাড়ি, গেলেম কে কোথায়—',
        'আবার দেখা যদি হল, সখা, প্রাণের মাঝে আয়॥'
      ]
    },
    {
      id: 'bn-phule-phule-dhole', lang: 'bn', level: 3, scene: 'nature-teacher', ambient: 'birds', sfx: 'birds', voiceMode: 'poem', icon: '🌸',
      title: 'ফুলে ফুলে ঢোলে ঢোলে', author: 'রবীন্দ্রনাথ ঠাকুর',
      lines: [
        'ফুলে ফুলে ঢোলে ঢোলে বহে কিবা মৃদু বায়,',
        'তটিনী হিল্লোল তুলে কল্লোলে চলিয়া যায়।',
        'পিক কুহু কুহু ডাকে, যেন কি বলিতে চায়—',
        'ভ্রমর গুন গুন গায়, মধু খায়, ভুলে যায়।',
        'আহা মরি মরি! ফুল ফুটাইছে তরু-লতা-ডালে,',
        'প্রভাতে সুহাসিনী উষা হাসে বনমাঝে।',
        'নবীন পাতাতে রোদ পড়িয়া ঝিকমিক করে,',
        'মনের আনন্দে পাখি গাহে গান ঘরে ঘরে॥'
      ]
    },

    // ================= ENGLISH (8 FULL RHYMES) =================
    {
      id: 'en-twinkle', lang: 'en', level: 1, scene: 'twinkle', ambient: 'lullaby', sfx: 'twinkle', icon: '⭐',
      title: 'Twinkle, Twinkle, Little Star', author: 'Jane Taylor',
      lines: [
        'Twinkle, twinkle, little star,',
        'How I wonder what you are!',
        'Up above the world so high,',
        'Like a diamond in the sky.',
        'When the blazing sun is gone,',
        'When he nothing shines upon,',
        'Then you show your little light,',
        'Twinkle, twinkle, all the night.'
      ]
    },
    {
      id: 'en-johny', lang: 'en', level: 1, scene: 'morning', ambient: 'none', sfx: 'twinkle', icon: '🍭',
      title: 'Johny Johny Yes Papa', author: 'Traditional Nursery Rhyme',
      lines: [
        'Johny, Johny,',
        'Yes, Papa?',
        'Eating sugar?',
        'No, Papa!',
        'Telling lies?',
        'No, Papa!',
        'Open your mouth!',
        'Ha, ha, ha!'
      ]
    },
    {
      id: 'en-baa-baa', lang: 'en', level: 1, scene: 'sheep', ambient: 'none', sfx: 'birds', icon: '🐑',
      title: 'Baa, Baa, Black Sheep', author: 'Traditional Nursery Rhyme',
      lines: [
        'Baa, baa, black sheep, have you any wool?',
        'Yes sir, yes sir, three bags full!',
        'One for the master,',
        'And one for the dame,',
        'And one for the little boy',
        'Who lives down the lane.'
      ]
    },
    {
      id: 'en-humpty', lang: 'en', level: 1, scene: 'wall', ambient: 'none', sfx: 'march', icon: '🏰',
      title: 'Humpty Dumpty', author: 'Traditional Nursery Rhyme',
      lines: [
        'Humpty Dumpty sat on a wall,',
        'Humpty Dumpty had a great fall.',
        'All the king’s horses and all the king’s men',
        'Couldn’t put Humpty together again.'
      ]
    },
    {
      id: 'en-jack-jill', lang: 'en', level: 1, scene: 'hill', ambient: 'river', sfx: 'water', icon: '⛰️',
      title: 'Jack and Jill', author: 'Traditional Nursery Rhyme',
      lines: [
        'Jack and Jill went up the hill',
        'To fetch a pail of water.',
        'Jack fell down and broke his crown,',
        'And Jill came tumbling after.',
        'Up Jack got, and home did trot,',
        'As fast as he could caper,',
        'To old Dame Dob, who patched his nob',
        'With vinegar and brown paper.'
      ]
    },
    {
      id: 'en-macdonald', lang: 'en', level: 2, scene: 'farm', ambient: 'none', sfx: 'birds', icon: '🐄',
      title: 'Old MacDonald Had a Farm', author: 'Traditional Song',
      lines: [
        'Old MacDonald had a farm, E-I-E-I-O!',
        'And on his farm he had a cow, E-I-E-I-O!',
        'With a moo-moo here, and a moo-moo there,',
        'Here a moo, there a moo, everywhere a moo-moo!',
        'Old MacDonald had a farm, E-I-E-I-O!',
        'And on his farm he had a duck, E-I-E-I-O!',
        'With a quack-quack here, and a quack-quack there,',
        'Old MacDonald had a farm, E-I-E-I-O!'
      ]
    },
    {
      id: 'en-wheels-bus', lang: 'en', level: 2, scene: 'bus', ambient: 'none', sfx: 'march', icon: '🚌',
      title: 'Wheels on the Bus', author: 'Traditional Song',
      lines: [
        'The wheels on the bus go round and round,',
        'Round and round, round and round.',
        'The wheels on the bus go round and round,',
        'All through the town!',
        'The wipers on the bus go swish, swish, swish,',
        'The horn on the bus goes beep, beep, beep,',
        'The children on the bus go bounce, bounce, bounce,',
        'All through the town!'
      ]
    },
    {
      id: 'en-jingle-bells', lang: 'en', level: 3, scene: 'snow', ambient: 'chimes', sfx: 'bells', icon: '🔔',
      title: 'Jingle Bells, Jingle Bells', author: 'James Lord Pierpont',
      lines: [
        'Dashing through the snow,',
        'In a one-horse open sleigh,',
        'O’er the fields we go,',
        'Laughing all the way!',
        'Jingle bells, jingle bells,',
        'Jingle all the way!',
        'Oh what fun it is to ride',
        'In a one-horse open sleigh!'
      ]
    },

    // ================= HINDI (6 BALGEET & POEMS) =================
    {
      id: 'hi-machli', lang: 'hi', level: 1, scene: 'fish', ambient: 'river', sfx: 'bubbles', icon: '🐠',
      title: 'मछली जल की रानी है', author: 'बालगीत',
      lines: [
        'मछली जल की रानी है,',
        'जीवन उसका पानी है।',
        'हाथ लगाओ तो डर जाएगी,',
        'बाहर निकालो तो मर जाएगी।',
        'पानी में डालो तो तैर जाएगी,',
        'खुश होकर सब को हँसाएगी!'
      ]
    },
    {
      id: 'hi-chanda-mama', lang: 'hi', level: 1, scene: 'moon', ambient: 'lullaby', sfx: 'twinkle', icon: '🌕',
      title: 'चंदा मामा दूर के', author: 'बालगीत',
      lines: [
        'चंदा मामा दूर के,',
        'पुए पकाएँ बूर के।',
        'आप खाएँ थाली में,',
        'मुन्ने को दें प्याली में।',
        'प्याली गई टूट,',
        'मुन्ना गया रूठ!',
        'लाएँगे नई प्यालियाँ,',
        'बजा-बजा के तालियाँ।'
      ]
    },
    {
      id: 'hi-ek-do-teen', lang: 'hi', level: 1, scene: 'morning', ambient: 'none', sfx: 'march', icon: '🔢',
      title: 'एक दो तीन चार', author: 'बालगीत',
      lines: [
        'एक, दो, तीन, चार,',
        'आज छुट्टी का है वार।',
        'पाँच, छह, सात, आठ,',
        'याद करूंगा सारा पाठ।',
        'नौ और दस मिलकर बोलो,',
        'किताबें सारी जल्दी खोलो!'
      ]
    },
    {
      id: 'hi-titli-udi', lang: 'hi', level: 2, scene: 'butterfly', ambient: 'none', sfx: 'birds', icon: '🦋',
      title: 'तितली उड़ी', author: 'बालगीत',
      lines: [
        'तितली उड़ी, उड़ के चली,',
        'फूल ने कहा — आजा मेरे पास!',
        'तितली बोली — मैं हूँ उदास,',
        'फिर मुस्कुराई और नाचने लगी,',
        'रंग-बिरंगे पंख फैलाकर,',
        'बाग में उड़ती, गाती चली!'
      ]
    },
    {
      id: 'hi-nani-morni', lang: 'hi', level: 2, scene: 'parrot-tree', ambient: 'none', sfx: 'birds', icon: '🦚',
      title: 'नानी तेरी मोरनी को', author: 'योगेश',
      lines: [
        'नानी तेरी मोरनी को मोर ले गए,',
        'बाकी जो बचा था काले चोर ले गए।',
        'खाके पीके मोटे होके चोर बैठे रेल में,',
        'चोरों वाला डिब्बा कटके पहुँचा सीधा जेल में।',
        'अच्छी नानी प्यारी नानी, रूसा-रूसी छोड़ दे,',
        'जल्दी से एक पैसा दे दे, तू कंजूसी छोड़ दे!'
      ]
    },
    {
      id: 'hi-hum-honge', lang: 'hi', level: 3, scene: 'flag', ambient: 'patriotic', sfx: 'march', icon: '🌟',
      title: 'हम होंगे कामयाब', author: 'गिरिजाकुमार माथुर',
      lines: [
        'हम होंगे कामयाब, हम होंगे कामयाब,',
        'हम होंगे कामयाब एक दिन।',
        'हो हो मन में है विश्वास, पूरा है विश्वास,',
        'हम होंगे कामयाब एक दिन।',
        'होगी शांति चारों ओर एक दिन,',
        'हम चलेंगे साथ-साथ एक दिन।'
      ]
    }
  ];

  /* --------------------------------------------------------------------------
   * State & Procedural Web Audio SFX Engine
   * -------------------------------------------------------------------------- */
  let _filterLang = null; // null => auto-match active global language ('bn' | 'hi' | 'en')
  let _activeId = null;
  let _lineIdx = -1;
  let _isPlaying = false;
  let _playToken = 0;
  let _rafId = null;
  let _sfxTimer = null;
  let _sfxOn = true;

  function audioSettings() {
    try {
      const s = root.StateStore && root.StateStore.state && root.StateStore.state.settings;
      if (!s) return { enabled: true, vol: 0.7 };
      return { enabled: s.soundEnabled !== false, vol: typeof s.sfxVolume === 'number' ? s.sfxVolume : 0.7 };
    } catch (e) {
      return { enabled: true, vol: 0.7 };
    }
  }

  /* --------------------------------------------------------------------------
   * Karaoke-Style Lyric-to-Song Sync & CustomSongAudio (IndexedDB)
   * Direct www/audio/*.mp3 links for APK packaging (zero blocking HEAD fetch).
   * -------------------------------------------------------------------------- */
  const EMBEDDED_MP3 = {
    'bn-jana-gana-mana': 'audio/jana-gana-mana.mp3',
    'bn-vande-mataram': 'audio/vande-mataram.mp3',
    'bn-dhonodhanyo': 'audio/dhanadhanya.mp3'
  };
  const SYNC_LS_KEY = 'bc_lyric_sync_v1';
  const CUSTOM_LYRICS_LS_KEY = 'bc_custom_lyrics_v1';
  let _syncMap = {}; // { [poemId]: number[] (seconds) }
  let _customLyricsMap = {}; // { [poemId]: { [idx]: string } }
  let _syncAdjustMode = false;
  let _editingLineIdx = -1;
  let _songDuration = 0;

  try {
    const rawSync = localStorage.getItem(SYNC_LS_KEY);
    if (rawSync) _syncMap = JSON.parse(rawSync) || {};
  } catch (e) { _syncMap = {}; }

  try {
    const rawLy = localStorage.getItem(CUSTOM_LYRICS_LS_KEY);
    if (rawLy) _customLyricsMap = JSON.parse(rawLy) || {};
  } catch (e) { _customLyricsMap = {}; }

  function saveSyncMap() {
    try { localStorage.setItem(SYNC_LS_KEY, JSON.stringify(_syncMap)); } catch (e) {}
  }

  function saveCustomLyricsMap() {
    try { localStorage.setItem(CUSTOM_LYRICS_LS_KEY, JSON.stringify(_customLyricsMap)); } catch (e) {}
  }

  function getLines(poem) {
    if (!poem || !Array.isArray(poem.lines)) return [];
    const overrides = _customLyricsMap[poem.id];
    if (!overrides) return poem.lines;
    return poem.lines.map((ln, i) => (typeof overrides[i] === 'string' && overrides[i].trim() ? overrides[i] : ln));
  }

  function getEmbeddedMp3(id) {
    if (EMBEDDED_MP3[id]) return EMBEDDED_MP3[id];
    const mapped = root.HumanVoiceEngine && root.HumanVoiceEngine.AUDIO_FILES ? root.HumanVoiceEngine.AUDIO_FILES[id] : null;
    if (!mapped) return null;
    return mapped.startsWith('audio/') ? mapped : `audio/${mapped}`;
  }

  function fmtTime(sec) {
    const s = Math.max(0, Math.floor(Number(sec) || 0));
    return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
  }

  // Weighted proportional timestamps based on line character length (fallback when custom timings are unset)
  function getLineTimestamps(poem, duration) {
    if (!poem || !poem.lines || !poem.lines.length) return [];
    const saved = _syncMap[poem.id];
    if (Array.isArray(saved) && saved.length === poem.lines.length && saved.some((v) => typeof v === 'number' && v >= 0)) {
      return saved.map((v, i) => (typeof v === 'number' && isFinite(v) && v >= 0 ? v : i * 2));
    }
    const dur = duration && isFinite(duration) && duration > 0 ? duration : poem.lines.length * 4;
    const weights = poem.lines.map((ln) => Math.max(8, String(ln || '').trim().length));
    const totalW = weights.reduce((a, b) => a + b, 0) || 1;
    let acc = 0;
    return weights.map((w) => {
      const t = (acc / totalW) * dur;
      acc += w;
      return Number(t.toFixed(2));
    });
  }

  function findActiveLineAt(poem, currentTime, duration) {
    const times = getLineTimestamps(poem, duration);
    if (!times.length) return -1;
    let active = 0;
    for (let i = 0; i < times.length; i++) {
      if (currentTime + 0.08 >= times[i]) active = i;
    }
    return Math.min(poem.lines.length - 1, active);
  }

  function updateTimeBadges(poem) {
    if (!poem) return;
    const times = getLineTimestamps(poem, _songDuration);
    document.querySelectorAll('[data-sync-ts]').forEach((el) => {
      const i = Number(el.getAttribute('data-sync-ts'));
      if (_syncAdjustMode) {
        const hasCustom = Array.isArray(_syncMap[poem.id]) && typeof _syncMap[poem.id][i] === 'number';
        el.textContent = fmtTime(times[i] || 0);
        el.className = `ml-2 text-[10px] font-mono px-1.5 py-0.5 rounded-md ${hasCustom ? 'bg-emerald-400/30 text-emerald-200 border border-emerald-300/50' : 'bg-white/10 text-amber-200/85'}`;
      } else {
        el.textContent = '';
        el.className = 'hidden';
      }
    });
  }

  function updateProgressUI(cur, dur) {
    const bar = document.getElementById('rhyme-seek-bar');
    const lbl = document.getElementById('rhyme-time-label');
    if (bar && dur > 0) {
      bar.max = String(dur.toFixed(2));
      bar.value = String(Math.min(dur, Math.max(0, cur)).toFixed(2));
    }
    if (lbl) lbl.textContent = `${fmtTime(cur)} / ${fmtTime(dur)}`;
  }

  function seekToPercent(val) {
    if (!_songAudioEl || !_songAudioEl.duration) return;
    const t = Math.max(0, Math.min(_songAudioEl.duration, Number(val) || 0));
    try { _songAudioEl.currentTime = t; } catch (e) {}
    const poem = POEMS.find((x) => x.id === _activeId);
    if (poem) {
      const idx = findActiveLineAt(poem, t, _songAudioEl.duration);
      _lineIdx = idx;
      highlightLine(idx);
      updateProgressUI(t, _songAudioEl.duration);
    }
  }

  function toggleSyncAdjust() {
    _syncAdjustMode = !_syncAdjustMode;
    _editingLineIdx = -1;
    if (root.SoundManager) root.SoundManager.click();
    if (root.UIRenderer && root.Router && root.Router.currentScreen === 'rhymes-studio') {
      root.UIRenderer.renderScreen('rhymes-studio');
    }
    const p = POEMS.find((x) => x.id === _activeId);
    if (p) setTimeout(() => { updateTimeBadges(p); startSceneCanvas(p); }, 40);
  }

  function resetSyncTimes(id) {
    delete _syncMap[id];
    delete _customLyricsMap[id];
    _editingLineIdx = -1;
    saveSyncMap();
    saveCustomLyricsMap();
    if (root.UIRenderer && root.Router && root.Router.currentScreen === 'rhymes-studio') {
      root.UIRenderer.renderScreen('rhymes-studio');
    }
    const p = POEMS.find((x) => x.id === id);
    if (p) setTimeout(() => { updateTimeBadges(p); startSceneCanvas(p); }, 40);
    if (root.UIRenderer && root.UIRenderer.showToast) {
      root.UIRenderer.showToast('⏱️ ডিফল্ট লিরিক ও টাইমিং রিসেট হয়েছে।', '✅', 'border-cyan-300');
    }
  }

  function nudgeLineTime(id, idx, delta) {
    const poem = POEMS.find((x) => x.id === id);
    if (!poem) return false;
    if (!Array.isArray(_syncMap[id]) || _syncMap[id].length !== poem.lines.length) {
      _syncMap[id] = getLineTimestamps(poem, _songDuration);
    }
    const next = Math.max(0, Number((Number(_syncMap[id][idx] || 0) + Number(delta || 0)).toFixed(2)));
    _syncMap[id][idx] = next;
    saveSyncMap();
    updateTimeBadges(poem);
    return true;
  }

  function openLineEdit(idx) {
    _editingLineIdx = _editingLineIdx === idx ? -1 : idx;
    if (root.UIRenderer && root.Router && root.Router.currentScreen === 'rhymes-studio') {
      root.UIRenderer.renderScreen('rhymes-studio');
    }
    const p = POEMS.find((x) => x.id === _activeId);
    if (p) setTimeout(() => {
      startSceneCanvas(p);
      const inp = document.getElementById(`rhyme-edit-inp-${idx}`);
      if (inp) { inp.focus(); try { inp.select(); } catch (e) {} }
    }, 40);
  }

  function editLineText(id, idx, newText) {
    const poem = POEMS.find((x) => x.id === id);
    if (!poem || idx < 0 || idx >= poem.lines.length) return false;
    const clean = String(newText == null ? '' : newText).trim();
    if (!_customLyricsMap[id]) _customLyricsMap[id] = {};
    if (!clean || clean === poem.lines[idx]) {
      delete _customLyricsMap[id][idx];
      if (!Object.keys(_customLyricsMap[id]).length) delete _customLyricsMap[id];
    } else {
      _customLyricsMap[id][idx] = clean;
    }
    saveCustomLyricsMap();
    _editingLineIdx = -1;
    if (root.UIRenderer && root.Router && root.Router.currentScreen === 'rhymes-studio') {
      root.UIRenderer.renderScreen('rhymes-studio');
    }
    setTimeout(() => startSceneCanvas(poem), 40);
    if (root.UIRenderer && root.UIRenderer.showToast) {
      root.UIRenderer.showToast(`✏️ লাইন ${idx + 1} আপডেট হয়েছে`, '✅', 'border-emerald-400');
    }
    return true;
  }

  function stampLineTime(id, idx) {
    const poem = POEMS.find((x) => x.id === id);
    if (!poem) return false;
    const cur = _songAudioEl ? Number(_songAudioEl.currentTime || 0) : 0;
    if (!Array.isArray(_syncMap[id]) || _syncMap[id].length !== poem.lines.length) {
      _syncMap[id] = getLineTimestamps(poem, _songDuration);
    }
    _syncMap[id][idx] = Number(cur.toFixed(2));
    saveSyncMap();
    _lineIdx = idx;
    highlightLine(idx);
    updateTimeBadges(poem);
    if (root.UIRenderer && root.UIRenderer.showToast) {
      root.UIRenderer.showToast(`⏱️ লাইন ${idx + 1} → ${fmtTime(cur)} সেভ হয়েছে`, '✅', 'border-emerald-400');
    }
    return true;
  }

  const CUSTOM_DB = 'CustomSongAudio';
  const CUSTOM_STORE = 'songs';
  let _customDbP = null;
  let _songAudioEl = null;
  let _songObjUrl = null;
  let _customFlags = {};

  function openSongDb() {
    if (_customDbP) return _customDbP;
    _customDbP = new Promise((resolve) => {
      try {
        if (typeof indexedDB === 'undefined') return resolve(null);
        const req = indexedDB.open(CUSTOM_DB, 1);
        req.onupgradeneeded = () => {
          const db = req.result;
          if (!db.objectStoreNames.contains(CUSTOM_STORE)) db.createObjectStore(CUSTOM_STORE);
        };
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => resolve(null);
      } catch (e) { resolve(null); }
    });
    return _customDbP;
  }

  async function saveCustomSong(id, blob) {
    const db = await openSongDb();
    if (!db) return false;
    return new Promise((resolve) => {
      try {
        const tx = db.transaction(CUSTOM_STORE, 'readwrite');
        tx.objectStore(CUSTOM_STORE).put(blob, id);
        tx.oncomplete = () => { _customFlags[id] = true; resolve(true); };
        tx.onerror = () => resolve(false);
      } catch (e) { resolve(false); }
    });
  }

  async function getCustomSong(id) {
    const db = await openSongDb();
    if (!db) return null;
    return new Promise((resolve) => {
      try {
        const tx = db.transaction(CUSTOM_STORE, 'readonly');
        const req = tx.objectStore(CUSTOM_STORE).get(id);
        req.onsuccess = () => {
          const b = req.result || null;
          _customFlags[id] = Boolean(b);
          resolve(b);
        };
        req.onerror = () => resolve(null);
      } catch (e) { resolve(null); }
    });
  }

  async function removeCustomSong(id) {
    const db = await openSongDb();
    if (!db) return false;
    return new Promise((resolve) => {
      try {
        const tx = db.transaction(CUSTOM_STORE, 'readwrite');
        tx.objectStore(CUSTOM_STORE).delete(id);
        tx.oncomplete = () => { delete _customFlags[id]; resolve(true); };
        tx.onerror = () => resolve(false);
      } catch (e) { resolve(false); }
    });
  }

  function pickCustomAudio(id) {
    try {
      const inp = document.createElement('input');
      inp.type = 'file';
      inp.accept = 'audio/*,.mp3,.m4a,.wav,.ogg';
      inp.onchange = async () => {
        const file = inp.files && inp.files[0];
        if (!file) return;
        const ok = await saveCustomSong(id, file);
        if (ok && root.UIRenderer && root.UIRenderer.showToast) {
          root.UIRenderer.showToast('🎵 অরিজিনাল অডিও সেভ হয়েছে!', '✅', 'border-emerald-400');
        }
        if (root.UIRenderer && root.Router && root.Router.currentScreen === 'rhymes-studio') {
          root.UIRenderer.renderScreen('rhymes-studio');
        }
      };
      inp.click();
    } catch (e) {}
  }

  async function clearCustomAudio(id) {
    stop();
    await removeCustomSong(id);
    if (root.UIRenderer && root.UIRenderer.showToast) {
      root.UIRenderer.showToast('অডিও সরানো হয়েছে।', '🗑️', 'border-amber-300');
    }
    if (root.UIRenderer && root.Router && root.Router.currentScreen === 'rhymes-studio') {
      root.UIRenderer.renderScreen('rhymes-studio');
    }
  }

  function stopHtmlAudio() {
    if (_songAudioEl) {
      try { _songAudioEl.pause(); _songAudioEl.currentTime = 0; _songAudioEl.src = ''; } catch (e) {}
      _songAudioEl = null;
    }
    if (_songObjUrl) {
      try { URL.revokeObjectURL(_songObjUrl); } catch (e) {}
      _songObjUrl = null;
    }
    const barWrap = document.getElementById('rhyme-seek-wrap');
    if (barWrap) barWrap.classList.add('hidden');
    const pb = document.getElementById('rhyme-pause-btn');
    if (pb) pb.classList.add('hidden');
  }

  function pauseResumeSong() {
    if (!_songAudioEl) return;
    if (_songAudioEl.paused) {
      _songAudioEl.play().catch(() => {});
    } else {
      _songAudioEl.pause();
    }
    const pb = document.getElementById('rhyme-pause-btn');
    if (pb) pb.textContent = _songAudioEl.paused ? '▶ চালু' : '⏸ বিরতি';
  }

  function stop() {
    _playToken += 1;
    _isPlaying = false;
    stopHtmlAudio();
    if (_rafId) { cancelAnimationFrame(_rafId); _rafId = null; }
    if (root.HumanVoiceEngine) root.HumanVoiceEngine.stop();
    if (root.NaturalVoiceEngine) root.NaturalVoiceEngine.stop();
    if (root.VoiceEngine) root.VoiceEngine.stop();
    highlightLine(-1);
    const b = document.getElementById('rhyme-play-btn');
    if (b) b.textContent = uiText('recite');
  }

  function toggleSfx() { /* synthetic oscillator SFX permanently removed */ }

  /* --------------------------------------------------------------------------
   * Live 60fps Canvas Scene Renderer Matched to Every Poem
   * -------------------------------------------------------------------------- */
  function startSceneCanvas(poem) {
    if (_rafId) { cancelAnimationFrame(_rafId); _rafId = null; }
    const cvs = document.getElementById('rhyme-canvas');
    if (!cvs || !poem) return;
    const dpr = Math.min(2, root.devicePixelRatio || 1);
    const rect = cvs.getBoundingClientRect();
    const W = Math.max(280, Math.round(rect.width || 340));
    const H = Math.max(175, Math.round(rect.height || 195));
    cvs.width = W * dpr; cvs.height = H * dpr;
    const ctx = cvs.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const sc = poem.scene;
    const pts = Array.from({ length: 28 }, (_, i) => ({ x: Math.random() * W, y: Math.random() * H, s: 1.5 + Math.random() * 2.5, sp: 18 + Math.random() * 35, ph: i * 0.7 }));

    function draw(now) {
      if (!_activeId || _activeId !== poem.id) return;
      const t = now * 0.001;

      if (sc === 'river' || sc === 'lantern') {
        const isNight = sc === 'lantern';
        const sky = ctx.createLinearGradient(0, 0, 0, H);
        sky.addColorStop(0, isNight ? '#0b1026' : '#38bdf8');
        sky.addColorStop(0.55, isNight ? '#1e1b4b' : '#bae6fd');
        sky.addColorStop(1, isNight ? '#0f172a' : '#0284c7');
        ctx.fillStyle = sky; ctx.fillRect(0, 0, W, H);

        if (isNight) {
          // Moonlit bamboo grove (বাঁশবাগান) & glowing animated fireflies (জোনাকি) for কাজলা দিদি
          ctx.fillStyle = 'rgba(254,249,195,0.18)';
          ctx.beginPath(); ctx.arc(W * 0.78, 42, 34, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = '#fef08a';
          ctx.beginPath(); ctx.arc(W * 0.78, 42, 20, 0, Math.PI * 2); ctx.fill();
          // Ground bank
          ctx.fillStyle = '#052e16';
          ctx.fillRect(0, H * 0.76, W, H * 0.24);
          // Bamboo grove stalks + swaying leaves (বাঁশবাগান)
          [0.08, 0.16, 0.24, 0.86, 0.93].forEach((bxFrac, bi) => {
            const bx = W * bxFrac;
            const sw = Math.sin(t * 1.3 + bi * 1.4) * 5;
            ctx.strokeStyle = bi % 2 === 0 ? '#14532d' : '#166534';
            ctx.lineWidth = bi === 1 || bi === 3 ? 7 : 5;
            ctx.beginPath(); ctx.moveTo(bx, H * 0.84); ctx.quadraticCurveTo(bx + sw * 0.5, H * 0.44, bx + sw, 0); ctx.stroke();
            ctx.strokeStyle = 'rgba(134,239,172,0.45)'; ctx.lineWidth = 1.5;
            [0.2, 0.38, 0.56, 0.72].forEach((ny) => {
              const nx = bx + sw * (1 - ny);
              ctx.beginPath(); ctx.moveTo(nx - 4, H * ny); ctx.lineTo(nx + 4, H * ny); ctx.stroke();
              // Bamboo leaf sprays
              ctx.fillStyle = '#15803d';
              ctx.beginPath(); ctx.ellipse(nx + (bi < 3 ? 11 : -11), H * ny - 3, 10, 3, bi < 3 ? -0.35 : 0.35, 0, Math.PI * 2); ctx.fill();
            });
          });
          // Glowing fireflies
          pts.slice(0, 16).forEach((p) => {
            const fx = (p.x + Math.sin(t * 1.1 + p.ph) * 20 + W) % W;
            const fy = H * 0.32 + Math.cos(t * 0.9 + p.ph) * 42;
            const a = 0.35 + 0.65 * Math.abs(Math.sin(t * 2.2 + p.ph));
            ctx.fillStyle = `rgba(253,224,71,${(a * 0.35).toFixed(2)})`;
            ctx.beginPath(); ctx.arc(fx, fy, 7, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = `rgba(254,249,195,${a.toFixed(2)})`;
            ctx.beginPath(); ctx.arc(fx, fy, 2.6, 0, Math.PI * 2); ctx.fill();
          });
          // Subtle warm cottage lantern on left bank
          ctx.fillStyle = '#451a03'; ctx.fillRect(W * 0.44, H * 0.62, 16, 18);
          ctx.fillStyle = '#fde047'; ctx.beginPath(); ctx.arc(W * 0.44 + 8, H * 0.71, 6, 0, Math.PI * 2); ctx.fill();
        } else {
          // Flowing blue river & swaying white kash flowers
          ctx.fillStyle = '#fde047';
          ctx.beginPath(); ctx.arc(W * 0.16, 38, 18, 0, Math.PI * 2); ctx.fill();
          // Green bank
          ctx.fillStyle = '#15803d';
          ctx.fillRect(0, H * 0.48, W, H * 0.18);
          // River waves
          ctx.fillStyle = '#0369a1';
          ctx.fillRect(0, H * 0.60, W, H * 0.40);
          ctx.strokeStyle = 'rgba(224,242,254,0.65)'; ctx.lineWidth = 2;
          for (let r = 0; r < 4; r++) {
            ctx.beginPath();
            const ry = H * 0.66 + r * 16;
            for (let x = 0; x <= W; x += 12) {
              const y = ry + Math.sin(x * 0.04 + t * 2.5 + r) * 4;
              if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
            }
            ctx.stroke();
          }
          // Swaying Kash flowers
          for (let i = 0; i < 8; i++) {
            const bx = 24 + i * (W / 8);
            const sway = Math.sin(t * 2.1 + i) * 7;
            ctx.strokeStyle = '#14532d'; ctx.lineWidth = 2;
            ctx.beginPath(); ctx.moveTo(bx, H * 0.56); ctx.quadraticCurveTo(bx + sway * 0.5, H * 0.42, bx + sway, H * 0.34); ctx.stroke();
            ctx.fillStyle = '#f8fafc';
            ctx.beginPath(); ctx.ellipse(bx + sway, H * 0.32, 4, 11, sway * 0.03, 0, Math.PI * 2); ctx.fill();
          }
          // Gentle paper boat
          const btx = ((t * 28) % (W + 80)) - 40;
          const bty = H * 0.72 + Math.sin(t * 3) * 3;
          ctx.fillStyle = '#f59e0b';
          ctx.beginPath(); ctx.moveTo(btx - 20, bty); ctx.lineTo(btx + 20, bty); ctx.lineTo(btx + 12, bty + 10); ctx.lineTo(btx - 12, bty + 10); ctx.closePath(); ctx.fill();
          ctx.fillStyle = '#ffffff';
          ctx.beginPath(); ctx.moveTo(btx, bty); ctx.lineTo(btx, bty - 20); ctx.lineTo(btx + 14, bty - 5); ctx.closePath(); ctx.fill();
        }
      } else if (sc === 'mango-horse') {
        // Distinct scene: paired swinging green mango leaves + animated galloping pony across bright sunlit meadow
        const sky = ctx.createLinearGradient(0, 0, 0, H);
        sky.addColorStop(0, '#0284c7'); sky.addColorStop(0.65, '#bae6fd'); sky.addColorStop(1, '#fef9c3');
        ctx.fillStyle = sky; ctx.fillRect(0, 0, W, H);
        // Sun
        ctx.fillStyle = '#fde047'; ctx.beginPath(); ctx.arc(W * 0.84, 36, 20, 0, Math.PI * 2); ctx.fill();
        // Top mango branch with paired green leaves (আম পাতা জোড়া জোড়া)
        ctx.strokeStyle = '#78350f'; ctx.lineWidth = 5;
        ctx.beginPath(); ctx.moveTo(0, 14); ctx.quadraticCurveTo(W * 0.42, 26, W * 0.72, 16); ctx.stroke();
        [0.14, 0.30, 0.46, 0.60].forEach((frac, idx) => {
          const lx = W * frac;
          const sw = Math.sin(t * 2.2 + idx) * 0.14;
          [-0.45, 0.45].forEach((ang) => {
            ctx.save();
            ctx.translate(lx, 20);
            ctx.rotate(ang + sw);
            ctx.fillStyle = ang < 0 ? '#16a34a' : '#22c55e';
            ctx.beginPath(); ctx.ellipse(0, 18, 6.5, 18, 0, 0, Math.PI * 2); ctx.fill();
            ctx.strokeStyle = '#bbf7d0'; ctx.lineWidth = 1;
            ctx.beginPath(); ctx.moveTo(0, 2); ctx.lineTo(0, 32); ctx.stroke();
            ctx.restore();
          });
        });
        // Meadow ground
        ctx.fillStyle = '#15803d'; ctx.fillRect(0, H * 0.72, W, H * 0.28);
        ctx.fillStyle = '#22c55e'; ctx.fillRect(0, H * 0.72, W, 8);
        // Cute animated galloping horse silhouette
        const hx = ((t * 72) % (W + 100)) - 50;
        const bounce = Math.abs(Math.sin(t * 8)) * 9;
        const hy = H * 0.62 - bounce;
        const legSwing = Math.sin(t * 8) * 10;
        ctx.fillStyle = '#92400e';
        // Legs
        ctx.strokeStyle = '#78350f'; ctx.lineWidth = 4.5; ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(hx - 14, hy + 8); ctx.lineTo(hx - 18 - legSwing, hy + 26);
        ctx.moveTo(hx - 8, hy + 8); ctx.lineTo(hx - 8 + legSwing * 0.6, hy + 26);
        ctx.moveTo(hx + 12, hy + 8); ctx.lineTo(hx + 16 + legSwing, hy + 26);
        ctx.moveTo(hx + 18, hy + 8); ctx.lineTo(hx + 18 - legSwing * 0.6, hy + 26);
        ctx.stroke();
        // Flowing tail
        ctx.strokeStyle = '#451a03'; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.moveTo(hx - 20, hy); ctx.quadraticCurveTo(hx - 34, hy + 2 + Math.sin(t * 10) * 6, hx - 38, hy + 14); ctx.stroke();
        // Body
        ctx.beginPath(); ctx.ellipse(hx, hy, 22, 11, 0, 0, Math.PI * 2); ctx.fill();
        // Neck & Head
        ctx.beginPath(); ctx.ellipse(hx + 19, hy - 13, 8, 12, 0.45, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.ellipse(hx + 28, hy - 20, 10, 6, 0.25, 0, Math.PI * 2); ctx.fill();
        // Ears & Eye
        ctx.beginPath(); ctx.moveTo(hx + 22, hy - 25); ctx.lineTo(hx + 25, hy - 33); ctx.lineTo(hx + 28, hy - 25); ctx.fill();
        ctx.fillStyle = '#0f172a'; ctx.beginPath(); ctx.arc(hx + 30, hy - 21, 1.8, 0, Math.PI * 2); ctx.fill();
        // Little dust puffs
        ctx.fillStyle = 'rgba(255,255,255,0.55)';
        ctx.beginPath(); ctx.arc(hx - 28, H * 0.75, 4 + Math.sin(t * 10) * 2, 0, Math.PI * 2); ctx.fill();
      } else if (sc === 'parrot-tree' || sc === 'mango' || sc === 'butterfly') {
        const sky = ctx.createLinearGradient(0, 0, 0, H);
        sky.addColorStop(0, '#0ea5e9'); sky.addColorStop(1, '#dcfce7');
        ctx.fillStyle = sky; ctx.fillRect(0, 0, W, H);
        // Sun
        ctx.fillStyle = '#fde047'; ctx.beginPath(); ctx.arc(W - 44, 38, 20, 0, Math.PI * 2); ctx.fill();
        // Ground
        ctx.fillStyle = '#22c55e'; ctx.fillRect(0, H * 0.76, W, H * 0.24);
        // Tree trunk & canopy
        ctx.fillStyle = '#78350f'; ctx.fillRect(W * 0.20, H * 0.44, 22, H * 0.36);
        const sway = Math.sin(t * 1.8) * 3;
        ctx.fillStyle = '#16a34a';
        ctx.beginPath(); ctx.arc(W * 0.23 + sway, H * 0.38, 42, 0, Math.PI * 2); ctx.arc(W * 0.30 + sway, H * 0.42, 30, 0, Math.PI * 2); ctx.arc(W * 0.16 + sway, H * 0.44, 28, 0, Math.PI * 2); ctx.fill();
        // Mangoes or flowers
        for (let i = 0; i < 4; i++) {
          ctx.fillStyle = sc === 'butterfly' ? '#f43f5e' : '#facc15';
          ctx.beginPath(); ctx.arc(W * 0.17 + i * 16 + sway, H * 0.36 + (i % 2) * 14, 6, 0, Math.PI * 2); ctx.fill();
        }
        // Flying parrot / butterfly / bee
        const px = ((t * 60) % (W + 60)) - 30;
        const py = H * 0.28 + Math.sin(t * 4) * 18;
        const flap = Math.sin(t * 14) * 10;
        ctx.fillStyle = sc === 'butterfly' ? '#d946ef' : '#22c55e';
        ctx.beginPath(); ctx.ellipse(px, py, 14, 7, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = sc === 'butterfly' ? '#facc15' : '#ef4444';
        ctx.beginPath(); ctx.ellipse(px - 4, py - 8 + flap * 0.5, 10, 6, -0.4, 0, Math.PI * 2); ctx.fill();
        // Buzzing bee
        const bx = W * 0.65 + Math.cos(t * 3.1) * 30;
        const by = H * 0.52 + Math.sin(t * 4.5) * 16;
        ctx.fillStyle = '#facc15'; ctx.beginPath(); ctx.ellipse(bx, by, 7, 5, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#111827'; ctx.fillRect(bx - 2, by - 5, 3, 10);
      } else if (sc === 'twinkle' || sc === 'moon') {
        const sky = ctx.createLinearGradient(0, 0, 0, H);
        sky.addColorStop(0, '#020617'); sky.addColorStop(1, '#1e1b4b');
        ctx.fillStyle = sky; ctx.fillRect(0, 0, W, H);
        // Glowing crescent moon
        ctx.fillStyle = '#fef08a'; ctx.beginPath(); ctx.arc(W * 0.76, 50, 24, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#090d2a'; ctx.beginPath(); ctx.arc(W * 0.79, 44, 21, 0, Math.PI * 2); ctx.fill();
        // Twinkling diamond stars
        pts.forEach((p) => {
          const a = 0.25 + 0.75 * Math.abs(Math.sin(t * 2.4 + p.ph));
          ctx.fillStyle = `rgba(253,224,71,${a.toFixed(2)})`;
          const r = p.s * (0.8 + a * 0.9);
          ctx.beginPath();
          ctx.moveTo(p.x, p.y - r * 2); ctx.lineTo(p.x + r * 0.6, p.y - r * 0.6);
          ctx.lineTo(p.x + r * 2, p.y); ctx.lineTo(p.x + r * 0.6, p.y + r * 0.6);
          ctx.lineTo(p.x, p.y + r * 2); ctx.lineTo(p.x - r * 0.6, p.y + r * 0.6);
          ctx.lineTo(p.x - r * 2, p.y); ctx.lineTo(p.x - r * 0.6, p.y - r * 0.6);
          ctx.closePath(); ctx.fill();
        });
      } else if (sc === 'snow') {
        const sky = ctx.createLinearGradient(0, 0, 0, H);
        sky.addColorStop(0, '#0f172a'); sky.addColorStop(1, '#334155');
        ctx.fillStyle = sky; ctx.fillRect(0, 0, W, H);
        ctx.fillStyle = '#f8fafc'; ctx.fillRect(0, H * 0.78, W, H * 0.22);
        // Falling snowflakes
        ctx.fillStyle = 'rgba(255,255,255,0.9)';
        pts.forEach((p) => {
          const sy = (p.y + t * p.sp) % H;
          const sx = (p.x + Math.sin(t * 1.5 + p.ph) * 14 + W) % W;
          ctx.beginPath(); ctx.arc(sx, sy, p.s * 0.9, 0, Math.PI * 2); ctx.fill();
        });
        // Red sleigh gliding across snow
        const slx = ((t * 48) % (W + 90)) - 45;
        ctx.fillStyle = '#dc2626';
        ctx.fillRect(slx - 24, H * 0.68, 48, 16);
        ctx.strokeStyle = '#fde047'; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(slx - 30, H * 0.80); ctx.lineTo(slx + 30, H * 0.80); ctx.stroke();
      } else if (sc === 'fish') {
        const sea = ctx.createLinearGradient(0, 0, 0, H);
        sea.addColorStop(0, '#06b6d4'); sea.addColorStop(1, '#1e3a8a');
        ctx.fillStyle = sea; ctx.fillRect(0, 0, W, H);
        // Bubbles
        ctx.strokeStyle = 'rgba(255,255,255,0.6)'; ctx.lineWidth = 1.5;
        pts.slice(0, 14).forEach((p) => {
          const by = H - ((p.y + t * p.sp * 1.1) % H);
          ctx.beginPath(); ctx.arc(p.x, by, p.s + 1, 0, Math.PI * 2); ctx.stroke();
        });
        // Swimming colorful fish
        [{ c: '#f97316', y: 0.35, s: 1.0 }, { c: '#facc15', y: 0.56, s: 0.8 }, { c: '#ec4899', y: 0.72, s: 0.9 }].forEach((f, i) => {
          const fx = ((t * 46 * f.s + i * 110) % (W + 70)) - 35;
          const fy = H * f.y + Math.sin(t * 3 + i) * 9;
          ctx.fillStyle = f.c;
          ctx.beginPath(); ctx.ellipse(fx, fy, 20 * f.s, 11 * f.s, 0, 0, Math.PI * 2); ctx.fill();
          ctx.beginPath(); ctx.moveTo(fx - 18 * f.s, fy); ctx.lineTo(fx - 30 * f.s, fy - 10 * f.s); ctx.lineTo(fx - 30 * f.s, fy + 10 * f.s); ctx.closePath(); ctx.fill();
          ctx.fillStyle = '#0f172a'; ctx.beginPath(); ctx.arc(fx + 10 * f.s, fy - 2, 2.5, 0, Math.PI * 2); ctx.fill();
        });
      } else if (sc === 'bus') {
        const sky = ctx.createLinearGradient(0, 0, 0, H);
        sky.addColorStop(0, '#38bdf8'); sky.addColorStop(1, '#e0f2fe');
        ctx.fillStyle = sky; ctx.fillRect(0, 0, W, H);
        ctx.fillStyle = '#334155'; ctx.fillRect(0, H * 0.74, W, H * 0.26);
        // Rolling yellow bus
        const bx = ((t * 58) % (W + 120)) - 60;
        const by = H * 0.44 + Math.sin(t * 9) * 2;
        ctx.fillStyle = '#facc15'; ctx.fillRect(bx - 48, by, 96, 48);
        ctx.fillStyle = '#38bdf8';
        for (let w = 0; w < 4; w++) ctx.fillRect(bx - 40 + w * 22, by + 10, 16, 16);
        [bx - 26, bx + 26].forEach((wx) => {
          ctx.fillStyle = '#0f172a'; ctx.beginPath(); ctx.arc(wx, by + 50, 12, 0, Math.PI * 2); ctx.fill();
          ctx.strokeStyle = '#cbd5e1'; ctx.lineWidth = 2;
          ctx.beginPath(); ctx.moveTo(wx + Math.cos(t * 8) * 9, by + 50 + Math.sin(t * 8) * 9); ctx.lineTo(wx - Math.cos(t * 8) * 9, by + 50 - Math.sin(t * 8) * 9); ctx.stroke();
        });
      } else if (sc === 'khokon-river') {
        // Distinct Khokon scene: river, wooden boat, swimming boal fish & flying kite (চিল) in the sky
        const sky = ctx.createLinearGradient(0, 0, 0, H);
        sky.addColorStop(0, '#0ea5e9'); sky.addColorStop(0.56, '#bae6fd'); sky.addColorStop(1, '#0284c7');
        ctx.fillStyle = sky; ctx.fillRect(0, 0, W, H);
        // Sun & gliding kite / chil (চিল)
        ctx.fillStyle = '#fde047'; ctx.beginPath(); ctx.arc(W * 0.85, 34, 18, 0, Math.PI * 2); ctx.fill();
        const kx = ((t * 42) % (W + 70)) - 35;
        const ky = 36 + Math.sin(t * 2.6) * 10;
        const kFlap = Math.sin(t * 8) * 6;
        ctx.strokeStyle = '#78350f'; ctx.lineWidth = 3; ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(kx - 18, ky + kFlap); ctx.quadraticCurveTo(kx - 6, ky - 10, kx, ky);
        ctx.quadraticCurveTo(kx + 6, ky - 10, kx + 18, ky + kFlap);
        ctx.stroke();
        // Distant bank
        ctx.fillStyle = '#15803d'; ctx.fillRect(0, H * 0.50, W, H * 0.10);
        // River waves
        ctx.fillStyle = '#0369a1'; ctx.fillRect(0, H * 0.58, W, H * 0.42);
        ctx.strokeStyle = 'rgba(255,255,255,0.45)'; ctx.lineWidth = 1.6;
        for (let r = 0; r < 3; r++) {
          ctx.beginPath();
          const ry = H * 0.66 + r * 18;
          for (let x = 0; x <= W; x += 12) {
            const y = ry + Math.sin(x * 0.04 + t * 2.4 + r) * 3.5;
            if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
          }
          ctx.stroke();
        }
        // Swimming Boal fish in the river
        const fx = ((t * 50) % (W + 90)) - 45;
        const fy = H * 0.84 + Math.sin(t * 3.5) * 6;
        ctx.fillStyle = '#94a3b8';
        ctx.beginPath(); ctx.ellipse(fx, fy, 24, 9, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#64748b';
        ctx.beginPath(); ctx.moveTo(fx - 22, fy); ctx.lineTo(fx - 34, fy - 8); ctx.lineTo(fx - 34, fy + 8); ctx.closePath(); ctx.fill();
        // Whiskers of boal fish
        ctx.strokeStyle = '#334155'; ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.moveTo(fx + 22, fy); ctx.lineTo(fx + 32, fy - 5); ctx.moveTo(fx + 22, fy + 2); ctx.lineTo(fx + 32, fy + 7); ctx.stroke();
        ctx.fillStyle = '#0f172a'; ctx.beginPath(); ctx.arc(fx + 14, fy - 2, 2, 0, Math.PI * 2); ctx.fill();
        // Wooden boat gliding with bamboo fishing rod
        const btx = ((t * 28 + 120) % (W + 90)) - 45;
        const bty = H * 0.62 + Math.sin(t * 3) * 3;
        ctx.fillStyle = '#78350f';
        ctx.beginPath(); ctx.moveTo(btx - 28, bty); ctx.lineTo(btx + 28, bty); ctx.lineTo(btx + 18, bty + 12); ctx.lineTo(btx - 18, bty + 12); ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#f8fafc'; ctx.beginPath(); ctx.arc(btx - 4, bty - 10, 6, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#f59e0b'; ctx.fillRect(btx - 10, bty - 5, 12, 8);
        ctx.strokeStyle = '#fde047'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(btx + 4, bty - 4); ctx.lineTo(btx + 28, bty - 24); ctx.stroke();
        ctx.strokeStyle = 'rgba(255,255,255,0.7)'; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(btx + 28, bty - 24); ctx.lineTo(btx + 28, bty + 18); ctx.stroke();
      } else if (sc === 'hatti') {
        // Distinct Hattimatim Tim scene: sunlit meadow, TWO eggs (দুটি ডিম) & TWO upright horns (খাড়া দুটো শিং)
        const sky = ctx.createLinearGradient(0, 0, 0, H);
        sky.addColorStop(0, '#38bdf8'); sky.addColorStop(0.68, '#fef9c3'); sky.addColorStop(1, '#dcfce7');
        ctx.fillStyle = sky; ctx.fillRect(0, 0, W, H);
        ctx.fillStyle = '#fde047'; ctx.beginPath(); ctx.arc(W * 0.16, 36, 20, 0, Math.PI * 2); ctx.fill();
        // Field
        ctx.fillStyle = '#15803d'; ctx.fillRect(0, H * 0.66, W, H * 0.34);
        ctx.fillStyle = '#22c55e'; ctx.fillRect(0, H * 0.66, W, 10);
        // Cute Hattimatim creature with TWO UPRIGHT HORNS (খাড়া দুটো শিং)
        const hx = W * 0.36;
        const bounce = Math.abs(Math.sin(t * 3.5)) * 10;
        const hy = H * 0.56 - bounce;
        // Two upright horns!
        ctx.strokeStyle = '#fef08a'; ctx.lineWidth = 5; ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(hx - 12, hy - 22); ctx.lineTo(hx - 16, hy - 48 + Math.sin(t * 4) * 2);
        ctx.moveTo(hx + 12, hy - 22); ctx.lineTo(hx + 16, hy - 48 - Math.sin(t * 4) * 2);
        ctx.stroke();
        // Horn tips
        ctx.fillStyle = '#f97316';
        ctx.beginPath(); ctx.arc(hx - 16, hy - 48, 4, 0, Math.PI * 2); ctx.arc(hx + 16, hy - 48, 4, 0, Math.PI * 2); ctx.fill();
        // Body
        ctx.fillStyle = '#a855f7';
        ctx.beginPath(); ctx.ellipse(hx, hy, 28, 25, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#e9d5ff';
        ctx.beginPath(); ctx.ellipse(hx, hy + 5, 16, 14, 0, 0, Math.PI * 2); ctx.fill();
        // Smiling eyes & cheeks
        ctx.fillStyle = '#0f172a';
        ctx.beginPath(); ctx.arc(hx - 9, hy - 7, 3, 0, Math.PI * 2); ctx.arc(hx + 9, hy - 7, 3, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 2.2;
        ctx.beginPath(); ctx.arc(hx, hy - 2, 7, 0.2, Math.PI - 0.2); ctx.stroke();
        // Nest with TWO clearly visible WHITE EGGS (দুটি ডিম)
        const nx = W * 0.68, ny = H * 0.72;
        ctx.fillStyle = '#92400e';
        ctx.beginPath(); ctx.ellipse(nx, ny + 8, 36, 12, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.beginPath(); ctx.ellipse(nx - 14, ny - 2, 12, 16, -0.15, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.ellipse(nx + 14, ny - 2, 12, 16, 0.15, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#cbd5e1'; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.ellipse(nx - 14, ny - 2, 12, 16, -0.15, 0, Math.PI * 2); ctx.stroke();
        ctx.beginPath(); ctx.ellipse(nx + 14, ny - 2, 12, 16, 0.15, 0, Math.PI * 2); ctx.stroke();
      } else if (sc === 'ata-dalim') {
        // Dedicated "আতা গাছে তোতা পাখি, ডালিম গাছে মউ" scene:
        // Left: Green Parrot perched on custard-apple (আতা) branch. Right: Golden Honeycomb + buzzing Honeybees on pomegranate (ডালিম) branch.
        const sky = ctx.createLinearGradient(0, 0, 0, H);
        sky.addColorStop(0, '#0ea5e9'); sky.addColorStop(0.65, '#bae6fd'); sky.addColorStop(1, '#dcfce7');
        ctx.fillStyle = sky; ctx.fillRect(0, 0, W, H);
        ctx.fillStyle = '#fde047'; ctx.beginPath(); ctx.arc(W * 0.5, 32, 18, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#15803d'; ctx.fillRect(0, H * 0.80, W, H * 0.20);
        // Left branch (Ata / Custard Apple tree)
        ctx.strokeStyle = '#78350f'; ctx.lineWidth = 7; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(0, H * 0.52); ctx.quadraticCurveTo(W * 0.22, H * 0.44, W * 0.42, H * 0.50); ctx.stroke();
        // Bumpy green Custard Apple (আতা) hanging beneath branch
        const ax = W * 0.14, ay = H * 0.62;
        ctx.fillStyle = '#4d7c0f'; ctx.beginPath(); ctx.arc(ax, ay, 15, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#84cc16';
        [[-7,-6],[0,-9],[7,-6],[-9,2],[0,0],[9,2],[-5,9],[5,9]].forEach(([dx,dy]) => {
          ctx.beginPath(); ctx.arc(ax + dx, ay + dy, 5.2, 0, Math.PI * 2); ctx.fill();
        });
        // Clear perched GREEN PARROT (তোতা পাখি) with red curved beak, collar & long tail
        const px = W * 0.28, py = H * 0.40, nod = Math.sin(t * 2.8) * 2.5;
        ctx.fillStyle = '#15803d';
        ctx.beginPath(); ctx.moveTo(px - 6, py + 12); ctx.lineTo(px - 18, py + 44); ctx.lineTo(px - 4, py + 36); ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#22c55e';
        ctx.beginPath(); ctx.ellipse(px, py + 4, 13, 18, 0.18, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#16a34a';
        ctx.beginPath(); ctx.ellipse(px - 3, py + 6, 8, 12, 0.25, 0, Math.PI * 2); ctx.fill();
        // Red neck ring
        ctx.strokeStyle = '#ef4444'; ctx.lineWidth = 2.6;
        ctx.beginPath(); ctx.arc(px + 6, py - 10 + nod * 0.4, 9, 0.3, Math.PI - 0.1); ctx.stroke();
        // Head + eye + curved red beak
        ctx.fillStyle = '#4ade80';
        ctx.beginPath(); ctx.arc(px + 7, py - 14 + nod, 10, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#0f172a';
        ctx.beginPath(); ctx.arc(px + 10, py - 16 + nod, 2.2, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#ef4444';
        ctx.beginPath(); ctx.moveTo(px + 16, py - 16 + nod); ctx.quadraticCurveTo(px + 25, py - 14 + nod, px + 21, py - 5 + nod); ctx.quadraticCurveTo(px + 17, py - 10 + nod, px + 14, py - 10 + nod); ctx.closePath(); ctx.fill();
        // Right branch (Dalim / Pomegranate tree)
        ctx.strokeStyle = '#78350f'; ctx.lineWidth = 7;
        ctx.beginPath(); ctx.moveTo(W, H * 0.48); ctx.quadraticCurveTo(W * 0.78, H * 0.40, W * 0.56, H * 0.46); ctx.stroke();
        // Ruby Pomegranates (ডালিম) with crown calyx
        [[W * 0.85, H * 0.57], [W * 0.62, H * 0.56]].forEach(([dx, dy]) => {
          ctx.fillStyle = '#be123c'; ctx.beginPath(); ctx.arc(dx, dy, 13, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = '#e11d48'; ctx.beginPath(); ctx.arc(dx - 3, dy - 3, 5, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = '#9f1239';
          ctx.beginPath(); ctx.moveTo(dx - 5, dy + 11); ctx.lineTo(dx - 3, dy + 17); ctx.lineTo(dx, dy + 13); ctx.lineTo(dx + 3, dy + 17); ctx.lineTo(dx + 5, dy + 11); ctx.closePath(); ctx.fill();
        });
        // Golden hexagonal HONEYCOMB (মৌচাক) hanging cleanly on the right branch
        const hx = W * 0.74, hy = H * 0.61;
        ctx.fillStyle = '#b45309';
        ctx.beginPath(); ctx.ellipse(hx, hy, 22, 26, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#f59e0b';
        ctx.beginPath(); ctx.ellipse(hx, hy - 1, 18, 22, 0, 0, Math.PI * 2); ctx.fill();
        // Honeycomb hex cells pattern
        ctx.fillStyle = '#78350f';
        for (let row = -2; row <= 2; row++) {
          for (let col = -1; col <= 1; col++) {
            const cx = hx + col * 9 + (row % 2 === 0 ? 0 : 4.5);
            const cy = hy + row * 7.2;
            if (Math.hypot(cx - hx, cy - hy) < 15) {
              ctx.beginPath(); ctx.arc(cx, cy, 2.7, 0, Math.PI * 2); ctx.fill();
            }
          }
        }
        // Buzzing golden-black honeybees (মৌমাছি) around honeycomb
        for (let b = 0; b < 4; b++) {
          const ang = t * (2.6 + b * 0.4) + b * 1.57;
          const bx = hx + Math.cos(ang) * (27 + (b % 2) * 8);
          const by = hy + Math.sin(ang * 1.3) * 18;
          ctx.fillStyle = 'rgba(255,255,255,0.85)';
          const wFl = Math.sin(t * 28 + b) * 3;
          ctx.beginPath(); ctx.ellipse(bx - 2, by - 5 + wFl * 0.4, 5, 3, -0.4, 0, Math.PI * 2); ctx.ellipse(bx + 2, by - 5 - wFl * 0.4, 5, 3, 0.4, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = '#facc15'; ctx.beginPath(); ctx.ellipse(bx, by, 6, 4, 0, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = '#18181b'; ctx.fillRect(bx - 2, by - 3.5, 2.2, 7); ctx.fillRect(bx + 1.5, by - 3.5, 2, 7);
        }
      } else if (sc === 'ajogor-story') {
        // Line-by-line animated scene for "অ-এ অজগর আসছে তেড়ে" up to "এ-এ একতারাটি বাজান দয়াল"
        const step = Math.max(0, Math.min(7, _lineIdx >= 0 ? _lineIdx : 0));
        const sky = ctx.createLinearGradient(0, 0, 0, H);
        if (step === 4) { sky.addColorStop(0, '#f59e0b'); sky.addColorStop(1, '#fef3c7'); }
        else if (step === 5) { sky.addColorStop(0, '#0284c7'); sky.addColorStop(1, '#bae6fd'); }
        else if (step === 6 || step === 7) { sky.addColorStop(0, '#ea580c'); sky.addColorStop(0.55, '#fde68a'); sky.addColorStop(1, '#fef3c7'); }
        else { sky.addColorStop(0, '#38bdf8'); sky.addColorStop(1, '#dcfce7'); }
        ctx.fillStyle = sky; ctx.fillRect(0, 0, W, H);
        // Letter badge top-left
        const letters = ['অ','আ','ই','ঈ','উ','ঊ','ঋ','এ'];
        ctx.fillStyle = 'rgba(15,23,42,0.78)';
        ctx.beginPath(); ctx.roundRect ? ctx.roundRect(12, 12, 42, 42, 12) : ctx.rect(12, 12, 42, 42); ctx.fill();
        ctx.fillStyle = '#fde047'; ctx.font = 'bold 26px sans-serif'; ctx.textAlign = 'center';
        ctx.fillText(letters[step], 33, 42);
        if (step === 0) {
          // অ: Slithering python (অজগর) across green grass
          ctx.fillStyle = '#15803d'; ctx.fillRect(0, H * 0.72, W, H * 0.28);
          ctx.strokeStyle = '#365314'; ctx.lineWidth = 14; ctx.lineCap = 'round';
          ctx.beginPath();
          for (let x = 25; x <= W - 55; x += 8) {
            const y = H * 0.72 + Math.sin(x * 0.055 - t * 3.5) * 14;
            if (x === 25) ctx.moveTo(x, y); else ctx.lineTo(x, y);
          }
          ctx.stroke();
          ctx.strokeStyle = '#a3e635'; ctx.lineWidth = 5; ctx.setLineDash([7, 9]); ctx.stroke(); ctx.setLineDash([]);
          const hx = W - 50, hy = H * 0.72 + Math.sin((W - 55) * 0.055 - t * 3.5) * 14;
          ctx.fillStyle = '#4d7c0f'; ctx.beginPath(); ctx.ellipse(hx, hy, 14, 10, 0, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = '#fef08a'; ctx.beginPath(); ctx.arc(hx + 6, hy - 3, 2.5, 0, Math.PI * 2); ctx.fill();
          ctx.strokeStyle = '#ef4444'; ctx.lineWidth = 2;
          ctx.beginPath(); ctx.moveTo(hx + 13, hy + 1); ctx.lineTo(hx + 24 + Math.sin(t * 14) * 4, hy + 1); ctx.stroke();
        } else if (step === 1) {
          // আ: Mango picking (আমটি আমি খাব পেড়ে)
          ctx.fillStyle = '#15803d'; ctx.fillRect(0, H * 0.78, W, H * 0.22);
          ctx.fillStyle = '#78350f'; ctx.fillRect(W * 0.22, H * 0.38, 22, H * 0.44);
          ctx.fillStyle = '#16a34a'; ctx.beginPath(); ctx.arc(W * 0.26, H * 0.34, 48, 0, Math.PI * 2); ctx.fill();
          [[0.18,0.38],[0.30,0.30],[0.35,0.42]].forEach(([fx,fy],i) => {
            ctx.fillStyle = '#f59e0b'; ctx.beginPath(); ctx.ellipse(W * fx, H * fy + Math.sin(t * 2 + i) * 3, 10, 14, 0.2, 0, Math.PI * 2); ctx.fill();
          });
          // Reaching hand picking mango
          const rx = W * 0.62 - Math.abs(Math.sin(t * 2)) * 22, ry = H * 0.56 - Math.abs(Math.sin(t * 2)) * 12;
          ctx.strokeStyle = '#92400e'; ctx.lineWidth = 10; ctx.lineCap = 'round';
          ctx.beginPath(); ctx.moveTo(W * 0.85, H * 0.82); ctx.lineTo(rx, ry); ctx.stroke();
          ctx.fillStyle = '#fb923c'; ctx.beginPath(); ctx.arc(rx, ry, 10, 0, Math.PI * 2); ctx.fill();
        } else if (step === 2) {
          // ই: Little mouse (ইঁদুর ছানা)
          ctx.fillStyle = '#92400e'; ctx.fillRect(0, H * 0.74, W, H * 0.26);
          const mx = W * 0.5 + Math.sin(t * 3) * 36, my = H * 0.66;
          ctx.strokeStyle = '#f472b6'; ctx.lineWidth = 3;
          ctx.beginPath(); ctx.moveTo(mx - 24, my + 4); ctx.quadraticCurveTo(mx - 48, my - 10 + Math.sin(t * 8) * 6, mx - 58, my + 6); ctx.stroke();
          ctx.fillStyle = '#94a3b8'; ctx.beginPath(); ctx.ellipse(mx, my, 24, 15, 0, 0, Math.PI * 2); ctx.fill();
          ctx.beginPath(); ctx.arc(mx + 14, my - 14, 9, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = '#fbcfe8'; ctx.beginPath(); ctx.arc(mx + 14, my - 14, 5, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = '#0f172a'; ctx.beginPath(); ctx.arc(mx + 16, my - 2, 2.5, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = '#f43f5e'; ctx.beginPath(); ctx.arc(mx + 25, my + 2, 3, 0, Math.PI * 2); ctx.fill();
        } else if (step === 3) {
          // ঈ: Soaring Eagle (ঈগল পাখি)
          const ex = W * 0.5 + Math.sin(t * 1.4) * 36, ey = H * 0.44 + Math.cos(t * 2) * 14, fl = Math.sin(t * 6) * 14;
          ctx.fillStyle = '#78350f';
          ctx.beginPath(); ctx.moveTo(ex, ey); ctx.quadraticCurveTo(ex - 42, ey - 30 + fl, ex - 76, ey - 8 + fl); ctx.quadraticCurveTo(ex - 36, ey + 10, ex, ey + 12); ctx.fill();
          ctx.beginPath(); ctx.moveTo(ex, ey); ctx.quadraticCurveTo(ex + 42, ey - 30 + fl, ex + 76, ey - 8 + fl); ctx.quadraticCurveTo(ex + 36, ey + 10, ex, ey + 12); ctx.fill();
          ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(ex, ey - 6, 13, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = '#facc15'; ctx.beginPath(); ctx.moveTo(ex + 10, ey - 8); ctx.lineTo(ex + 22, ey - 4); ctx.lineTo(ex + 10, ey); ctx.closePath(); ctx.fill();
          ctx.fillStyle = '#0f172a'; ctx.beginPath(); ctx.arc(ex + 4, ey - 8, 2, 0, Math.PI * 2); ctx.fill();
        } else if (step === 4) {
          // উ: Camel in desert (উট চলেছে মুখটি তুলে)
          ctx.fillStyle = '#d97706'; ctx.beginPath(); ctx.arc(W * 0.3, H * 1.2, H * 0.65, Math.PI, 0); ctx.fill();
          ctx.fillStyle = '#b45309'; ctx.beginPath(); ctx.arc(W * 0.8, H * 1.2, H * 0.62, Math.PI, 0); ctx.fill();
          const cx = ((t * 28) % (W + 100)) - 50, cy = H * 0.60;
          ctx.fillStyle = '#92400e';
          ctx.beginPath(); ctx.ellipse(cx, cy, 28, 16, 0, 0, Math.PI * 2); ctx.fill();
          ctx.beginPath(); ctx.arc(cx - 4, cy - 12, 13, Math.PI, 0); ctx.fill(); // hump
          ctx.strokeStyle = '#92400e'; ctx.lineWidth = 7; ctx.lineCap = 'round';
          ctx.beginPath(); ctx.moveTo(cx + 22, cy - 4); ctx.quadraticCurveTo(cx + 34, cy - 28, cx + 30, cy - 34); ctx.stroke();
          ctx.fillStyle = '#78350f'; ctx.beginPath(); ctx.ellipse(cx + 35, cy - 36, 10, 6, 0, 0, Math.PI * 2); ctx.fill();
          const ls = Math.sin(t * 5) * 6;
          ctx.lineWidth = 5;
          ctx.beginPath(); ctx.moveTo(cx - 18, cy + 12); ctx.lineTo(cx - 18 + ls, cy + 36); ctx.moveTo(cx + 16, cy + 12); ctx.lineTo(cx + 16 - ls, cy + 36); ctx.stroke();
        } else if (step === 5) {
          // ঊ: Rolling ocean waves (ঊর্মি দোলে সাগর কূলে)
          ctx.fillStyle = '#fde047'; ctx.beginPath(); ctx.arc(W * 0.78, 38, 22, 0, Math.PI * 2); ctx.fill();
          for (let r = 0; r < 4; r++) {
            ctx.fillStyle = r % 2 === 0 ? '#0369a1' : '#0284c7';
            ctx.beginPath(); ctx.moveTo(0, H);
            for (let x = 0; x <= W; x += 10) {
              ctx.lineTo(x, H * (0.48 + r * 0.12) + Math.sin(x * 0.035 + t * (2.6 + r * 0.3) + r) * 10);
            }
            ctx.lineTo(W, H); ctx.closePath(); ctx.fill();
          }
          ctx.fillStyle = '#f59e0b'; ctx.fillRect(0, H * 0.88, W, H * 0.12);
        } else if (step === 6) {
          // ঋ: Meditating Rishi (ঋষি মশাই বসেন পূজায়) beneath calm tree with golden aura
          ctx.fillStyle = '#15803d'; ctx.fillRect(0, H * 0.78, W, H * 0.22);
          // Peaceful aura halo
          const ag = ctx.createRadialGradient(W * 0.5, H * 0.52, 8, W * 0.5, H * 0.52, 62 + Math.sin(t * 2) * 5);
          ag.addColorStop(0, 'rgba(253,224,71,0.58)'); ag.addColorStop(1, 'rgba(253,224,71,0)');
          ctx.fillStyle = ag; ctx.beginPath(); ctx.arc(W * 0.5, H * 0.52, 68, 0, Math.PI * 2); ctx.fill();
          // Seated Rishi silhouette in saffron robe
          ctx.fillStyle = '#ea580c';
          ctx.beginPath(); ctx.ellipse(W * 0.5, H * 0.72, 34, 15, 0, 0, Math.PI * 2); ctx.fill();
          ctx.beginPath(); ctx.moveTo(W * 0.5 - 22, H * 0.70); ctx.lineTo(W * 0.5 - 10, H * 0.44); ctx.lineTo(W * 0.5 + 10, H * 0.44); ctx.lineTo(W * 0.5 + 22, H * 0.70); ctx.closePath(); ctx.fill();
          ctx.fillStyle = '#fde68a'; ctx.beginPath(); ctx.arc(W * 0.5, H * 0.36, 13, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = '#1c1917'; ctx.beginPath(); ctx.arc(W * 0.5, H * 0.24, 7, 0, Math.PI * 2); ctx.fill(); // topknot
          ctx.fillStyle = '#f8fafc'; ctx.beginPath(); ctx.ellipse(W * 0.5, H * 0.45, 9, 11, 0, 0, Math.PI * 2); ctx.fill(); // beard
          // Small glowing diya in front
          ctx.fillStyle = '#b45309'; ctx.beginPath(); ctx.ellipse(W * 0.5, H * 0.86, 12, 5, 0, 0, Math.PI); ctx.fill();
          ctx.fillStyle = '#fef08a'; ctx.beginPath(); ctx.arc(W * 0.5, H * 0.82, 4 + Math.sin(t * 9), 0, Math.PI * 2); ctx.fill();
        } else {
          // এ: Bengali Baul playing traditional Ektara (একতারাটি বাজান দয়াল)
          ctx.fillStyle = '#15803d'; ctx.fillRect(0, H * 0.78, W, H * 0.22);
          // Warm Baul figure on left
          ctx.fillStyle = '#c2410c';
          ctx.beginPath(); ctx.moveTo(W * 0.32, H * 0.80); ctx.lineTo(W * 0.38, H * 0.46); ctx.lineTo(W * 0.48, H * 0.46); ctx.lineTo(W * 0.54, H * 0.80); ctx.closePath(); ctx.fill();
          ctx.fillStyle = '#fde68a'; ctx.beginPath(); ctx.arc(W * 0.43, H * 0.37, 13, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = '#ea580c'; ctx.beginPath(); ctx.arc(W * 0.43, H * 0.33, 13, Math.PI, 0); ctx.fill(); // turban
          // Prominent Ektara (একতারা) with vibrating string!
          const ex = W * 0.60, ey = H * 0.56;
          ctx.strokeStyle = '#78350f'; ctx.lineWidth = 4;
          ctx.beginPath(); ctx.moveTo(ex - 9, ey + 14); ctx.lineTo(ex - 3, ey - 58); ctx.moveTo(ex + 9, ey + 14); ctx.lineTo(ex + 3, ey - 58); ctx.stroke();
          // Gourd resonator body
          ctx.fillStyle = '#b45309'; ctx.strokeStyle = '#fef3c7'; ctx.lineWidth = 2;
          ctx.beginPath(); ctx.ellipse(ex, ey + 18, 22, 18, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          // Vibrating Ektara single string
          ctx.strokeStyle = '#fef08a'; ctx.lineWidth = 2;
          ctx.beginPath(); ctx.moveTo(ex, ey - 54); ctx.quadraticCurveTo(ex + Math.sin(t * 42) * 5, ey - 18, ex, ey + 18); ctx.stroke();
          // Sound wave ripples from Ektara
          const rr = (t * 36) % 44;
          ctx.strokeStyle = `rgba(253,224,71,${(1 - rr / 44).toFixed(2)})`; ctx.lineWidth = 2;
          ctx.beginPath(); ctx.arc(ex, ey + 4, 14 + rr, -0.7, 0.7); ctx.stroke();
          ctx.font = '22px serif'; ctx.fillText('🎶', ex + 42, ey - 24 + Math.sin(t * 4) * 5);
        }
      } else if (sc === 'flag') {
        // Respectful, dignified Indian National Flag (Tiranga) — bright sky-blue & golden sunrise over lush green fields
        const sky = ctx.createLinearGradient(0, 0, 0, H);
        sky.addColorStop(0, '#0284c7');
        sky.addColorStop(0.45, '#7dd3fc');
        sky.addColorStop(0.72, '#fef08a');
        sky.addColorStop(0.84, '#fed7aa');
        sky.addColorStop(1, '#15803d');
        ctx.fillStyle = sky; ctx.fillRect(0, 0, W, H);
        // Warm bright golden sunrise glow over horizon
        const rg = ctx.createRadialGradient(W * 0.5, H * 0.78, 8, W * 0.5, H * 0.78, 130);
        rg.addColorStop(0, 'rgba(254,240,138,0.85)'); rg.addColorStop(0.45, 'rgba(251,191,36,0.35)'); rg.addColorStop(1, 'rgba(251,146,60,0)');
        ctx.fillStyle = rg; ctx.fillRect(0, 0, W, H);
        // Lush green fields at bottom
        ctx.fillStyle = '#15803d'; ctx.fillRect(0, H * 0.78, W, H * 0.22);
        // 3:2 exact proportion flag sizing
        const fh = Math.min(108, H * 0.56);
        const fw = fh * 1.5; // exact 3:2 ratio
        const fx = (W - fw) * 0.5 + 8;
        const fy = (H - fh) * 0.42 - 8;
        // Clean pole
        ctx.fillStyle = '#cbd5e1'; ctx.fillRect(fx - 7, fy - 12, 6, H - (fy - 12));
        ctx.fillStyle = '#facc15'; ctx.beginPath(); ctx.arc(fx - 4, fy - 14, 5, 0, Math.PI * 2); ctx.fill();
        const bandH = fh / 3;
        const bands = ['#FF9933', '#FFFFFF', '#138808'];
        const waveAt = (x) => Math.sin(((x - fx) / fw) * Math.PI * 2 - t * 2.6) * 3.0 * ((x - fx) / fw);
        bands.forEach((col, idx) => {
          ctx.fillStyle = col;
          ctx.beginPath();
          const y0 = fy + idx * bandH;
          ctx.moveTo(fx, y0 + waveAt(fx));
          for (let x = fx; x <= fx + fw; x += 6) ctx.lineTo(x, y0 + waveAt(x));
          for (let x = fx + fw; x >= fx; x -= 6) ctx.lineTo(x, y0 + bandH + waveAt(x));
          ctx.closePath(); ctx.fill();
        });
        // 24-spoke Navy Blue (#000080) Ashoka Chakra centered in white band
        const cx = fx + fw * 0.5;
        const cy = fy + bandH * 1.5 + waveAt(cx);
        const rOuter = bandH * 0.42;
        const rInner = rOuter * 0.16;
        ctx.strokeStyle = '#000080'; ctx.lineWidth = 2.0;
        ctx.beginPath(); ctx.arc(cx, cy, rOuter, 0, Math.PI * 2); ctx.stroke();
        ctx.fillStyle = '#000080';
        ctx.beginPath(); ctx.arc(cx, cy, rInner, 0, Math.PI * 2); ctx.fill();
        ctx.lineWidth = 1.05;
        for (let i = 0; i < 24; i++) {
          const ang = (i * Math.PI * 2) / 24;
          ctx.beginPath();
          ctx.moveTo(cx + Math.cos(ang) * rInner, cy + Math.sin(ang) * rInner);
          ctx.lineTo(cx + Math.cos(ang) * rOuter, cy + Math.sin(ang) * rOuter);
          ctx.stroke();
        }
        // Subtle border around flag
        ctx.strokeStyle = 'rgba(255,255,255,0.22)'; ctx.lineWidth = 0.8;
        ctx.beginPath();
        ctx.moveTo(fx, fy + waveAt(fx));
        for (let x = fx; x <= fx + fw; x += 8) ctx.lineTo(x, fy + waveAt(x));
        for (let x = fx + fw; x >= fx; x -= 8) ctx.lineTo(x, fy + fh + waveAt(x));
        ctx.closePath(); ctx.stroke();
        // Dignified blooming Lotus silhouette for Vande Mataram
        if (poem.id === 'bn-vande-mataram') {
          const lx = W * 0.84, ly = H * 0.87;
          ctx.fillStyle = '#f472b6';
          [-0.55, -0.25, 0, 0.25, 0.55].forEach((a) => {
            ctx.save(); ctx.translate(lx, ly); ctx.rotate(a);
            ctx.beginPath(); ctx.ellipse(0, -10, 5, 11, 0, 0, Math.PI * 2); ctx.fill();
            ctx.restore();
          });
          ctx.fillStyle = '#fde047'; ctx.beginPath(); ctx.arc(lx, ly - 5, 4, 0, Math.PI * 2); ctx.fill();
        }
      } else if (sc === 'rain-thunder') {
        // Monsoon clouds, falling rain streaks, gentle distant lightning, water ripples & bobbing paper boat
        const flash = Math.sin(t * 0.7) > 0.985 ? 0.35 : 0;
        const sky = ctx.createLinearGradient(0, 0, 0, H);
        sky.addColorStop(0, flash ? '#475569' : '#0f172a');
        sky.addColorStop(0.65, '#1e3a5f');
        sky.addColorStop(1, '#0c4a6e');
        ctx.fillStyle = sky; ctx.fillRect(0, 0, W, H);
        // Dark fluffy rain clouds
        ctx.fillStyle = '#334155';
        const cdx = Math.sin(t * 0.4) * 14;
        [[0.22, 28, 36], [0.46, 24, 42], [0.74, 30, 38]].forEach(([fx, fy, r]) => {
          ctx.beginPath(); ctx.arc(W * fx + cdx, fy, r, 0, Math.PI * 2); ctx.arc(W * fx + 26 + cdx, fy + 6, r * 0.75, 0, Math.PI * 2); ctx.fill();
        });
        // Falling rain
        ctx.strokeStyle = 'rgba(186,230,253,0.72)'; ctx.lineWidth = 1.6;
        pts.forEach((p) => {
          const rx = (p.x - t * 22 + W * 4) % W;
          const ry = (p.y + t * 210) % H;
          ctx.beginPath(); ctx.moveTo(rx, ry); ctx.lineTo(rx - 4, ry + 13); ctx.stroke();
        });
        // Calm water bank & rain ripples
        ctx.fillStyle = '#14532d'; ctx.fillRect(0, H * 0.68, W, H * 0.08);
        ctx.fillStyle = '#0369a1'; ctx.fillRect(0, H * 0.74, W, H * 0.26);
        ctx.strokeStyle = 'rgba(224,242,254,0.6)'; ctx.lineWidth = 1.3;
        const rr = ((t * 28) % 34);
        ctx.beginPath(); ctx.ellipse(W * 0.32, H * 0.88, rr + 6, rr * 0.28 + 2, 0, 0, Math.PI * 2); ctx.stroke();
        // Gentle folded white PAPER BOAT (কাগজের নৌকা) bobbing on water
        const bx = ((t * 24) % (W + 80)) - 40, by = H * 0.82 + Math.sin(t * 2.8) * 3.5;
        ctx.fillStyle = '#f8fafc'; ctx.strokeStyle = '#cbd5e1'; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(bx - 22, by); ctx.lineTo(bx + 22, by); ctx.lineTo(bx + 13, by + 10); ctx.lineTo(bx - 13, by + 10); ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(bx - 11, by); ctx.lineTo(bx, by - 16); ctx.lineTo(bx + 11, by); ctx.closePath(); ctx.fill(); ctx.stroke();
        if (flash) { ctx.fillStyle = 'rgba(254,249,195,0.28)'; ctx.fillRect(0, 0, W, H); }
      } else if (sc === 'talgach') {
        // Rabindranath Tagore's iconic tall palm tree swaying in the breeze against blue sky & drifting clouds
        const sky = ctx.createLinearGradient(0, 0, 0, H);
        sky.addColorStop(0, '#0284c7'); sky.addColorStop(0.65, '#7dd3fc'); sky.addColorStop(1, '#dcfce7');
        ctx.fillStyle = sky; ctx.fillRect(0, 0, W, H);
        // Drifting fluffy white clouds
        ctx.fillStyle = 'rgba(255,255,255,0.9)';
        [[0.15, 34, 1.0], [0.68, 52, 0.85]].forEach(([bx, by, scx], idx) => {
          const cx = ((W * bx + t * 14 * (idx + 1)) % (W + 100)) - 50;
          ctx.beginPath(); ctx.ellipse(cx, by, 30 * scx, 12 * scx, 0, 0, Math.PI * 2); ctx.ellipse(cx + 18, by - 5, 20 * scx, 10 * scx, 0, 0, Math.PI * 2); ctx.fill();
        });
        // Small ground & short trees
        ctx.fillStyle = '#15803d'; ctx.fillRect(0, H * 0.78, W, H * 0.22);
        [0.18, 0.28, 0.76, 0.86].forEach((fx) => {
          ctx.fillStyle = '#166534'; ctx.beginPath(); ctx.arc(W * fx, H * 0.76, 18, 0, Math.PI * 2); ctx.fill();
        });
        // Tall swaying Tal-gach standing on one leg above all other trees
        const sway = Math.sin(t * 1.9) * 14;
        const tx = W * 0.5, tyTop = H * 0.24;
        ctx.strokeStyle = '#78350f'; ctx.lineWidth = 10; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(tx, H * 0.82); ctx.quadraticCurveTo(tx + sway * 0.4, H * 0.52, tx + sway, tyTop); ctx.stroke();
        // Palm fronds fluttering like wings
        const headX = tx + sway, headY = tyTop;
        [-1.3, -0.75, -0.25, 0.3, 0.85, 1.35].forEach((ang, idx) => {
          const fsw = Math.sin(t * 2.8 + idx) * 0.14;
          ctx.save(); ctx.translate(headX, headY); ctx.rotate(ang + fsw);
          ctx.fillStyle = idx % 2 === 0 ? '#15803d' : '#16a34a';
          ctx.beginPath(); ctx.ellipse(0, -24, 9, 26, 0, 0, Math.PI * 2); ctx.fill();
          ctx.restore();
        });
        // Flying white birds above
        for (let b = 0; b < 3; b++) {
          const bx = ((t * (28 + b * 7) + b * 90) % (W + 40)) - 20;
          const by = 28 + b * 14 + Math.sin(t * 3 + b) * 4;
          const fl = Math.sin(t * 9 + b) * 4;
          ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 1.6;
          ctx.beginPath(); ctx.moveTo(bx - 7, by + fl); ctx.quadraticCurveTo(bx - 2, by - 3, bx, by); ctx.quadraticCurveTo(bx + 2, by - 3, bx + 7, by + fl); ctx.stroke();
        }
      } else if (sc === 'moon-kadamba' || sc === 'lullaby-night') {
        const sky = ctx.createLinearGradient(0, 0, 0, H);
        sky.addColorStop(0, '#020617'); sky.addColorStop(0.6, '#1e1b4b'); sky.addColorStop(1, '#0f172a');
        ctx.fillStyle = sky; ctx.fillRect(0, 0, W, H);
        // Full glowing moon
        const mg = ctx.createRadialGradient(W * 0.74, 48, 8, W * 0.74, 48, 56);
        mg.addColorStop(0, 'rgba(254,240,138,0.95)'); mg.addColorStop(1, 'rgba(254,240,138,0)');
        ctx.fillStyle = mg; ctx.beginPath(); ctx.arc(W * 0.74, 48, 56, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#fef9c3'; ctx.beginPath(); ctx.arc(W * 0.74, 48, 22, 0, Math.PI * 2); ctx.fill();
        // Stars & drifting fireflies
        pts.forEach((p, idx) => {
          const a = 0.25 + 0.75 * Math.abs(Math.sin(t * 2.1 + p.ph));
          ctx.fillStyle = idx < 14 ? `rgba(253,224,71,${a.toFixed(2)})` : `rgba(255,255,255,${(a * 0.8).toFixed(2)})`;
          ctx.beginPath(); ctx.arc(idx < 14 ? (p.x + Math.sin(t + p.ph) * 14 + W) % W : p.x, idx < 14 ? H * 0.62 + Math.cos(t * 0.8 + p.ph) * 28 : p.y * 0.6, idx < 14 ? 2.8 : 1.6, 0, Math.PI * 2); ctx.fill();
        });
        ctx.fillStyle = '#064e3b'; ctx.fillRect(0, H * 0.76, W, H * 0.24);
        if (sc === 'moon-kadamba') {
          // Blooming golden Kadamba flowers
          ctx.fillStyle = '#78350f'; ctx.fillRect(W * 0.2, H * 0.45, 14, H * 0.36);
          ctx.fillStyle = '#14532d'; ctx.beginPath(); ctx.arc(W * 0.22, H * 0.42, 34, 0, Math.PI * 2); ctx.fill();
          [[0.16, 0.38], [0.26, 0.35], [0.22, 0.47]].forEach(([fx, fy]) => {
            ctx.fillStyle = '#facc15'; ctx.beginPath(); ctx.arc(W * fx, H * fy, 7, 0, Math.PI * 2); ctx.fill();
          });
        } else {
          // Sleeping cozy cradle moon icon
          ctx.font = '40px serif'; ctx.textAlign = 'center';
          ctx.fillText('🛏️', W * 0.32, H * 0.78 + Math.sin(t * 1.4) * 3);
        }
      } else if (sc === 'cockatoo-tree') {
        // White Cockatoo with raised yellow crest (ঝুঁটি) perched on branch (NOT green parrot!)
        const sky = ctx.createLinearGradient(0, 0, 0, H);
        sky.addColorStop(0, '#38bdf8'); sky.addColorStop(0.7, '#bae6fd'); sky.addColorStop(1, '#dcfce7');
        ctx.fillStyle = sky; ctx.fillRect(0, 0, W, H);
        ctx.fillStyle = '#fde047'; ctx.beginPath(); ctx.arc(W * 0.85, 34, 18, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#15803d'; ctx.fillRect(0, H * 0.80, W, H * 0.20);
        // Diagonal leafy branch
        ctx.strokeStyle = '#78350f'; ctx.lineWidth = 10; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(0, H * 0.60); ctx.quadraticCurveTo(W * 0.45, H * 0.56, W * 0.84, H * 0.64); ctx.stroke();
        // Green leaves along branch
        ctx.fillStyle = '#16a34a';
        [[0.14, 0.55], [0.22, 0.62], [0.72, 0.58], [0.80, 0.63]].forEach(([lx, ly]) => {
          ctx.beginPath(); ctx.ellipse(W * lx, H * ly, 14, 6, Math.sin(t * 2 + lx * 8) * 0.15, 0, Math.PI * 2); ctx.fill();
        });
        // White Cockatoo body perched on branch
        const cx = W * 0.49, cy = H * 0.46 + Math.sin(t * 2.8) * 2.5;
        ctx.save(); ctx.translate(cx, cy);
        // Tail feathers
        ctx.fillStyle = '#e2e8f0';
        ctx.beginPath(); ctx.moveTo(-16, 14); ctx.lineTo(-34, 42); ctx.lineTo(-10, 26); ctx.closePath(); ctx.fill();
        // Body (pure snow white)
        ctx.fillStyle = '#ffffff'; ctx.strokeStyle = '#cbd5e1'; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.ellipse(0, 6, 22, 28, 0.15, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        // Wing fold
        ctx.fillStyle = '#f1f5f9';
        ctx.beginPath(); ctx.ellipse(-7, 8, 12, 20, 0.25, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        // Head
        ctx.fillStyle = '#ffffff';
        ctx.beginPath(); ctx.arc(10, -22, 16, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        // Iconic Raised Yellow Crest (ঝুঁটি) bobbing playfully!
        const crestBob = Math.sin(t * 4.2) * 0.12;
        ctx.save(); ctx.translate(6, -34); ctx.rotate(-0.2 + crestBob);
        ctx.fillStyle = '#facc15'; ctx.strokeStyle = '#eab308'; ctx.lineWidth = 1;
        [-12, -4, 4, 12].forEach((dx, ci) => {
          ctx.beginPath(); ctx.moveTo(0, 4); ctx.quadraticCurveTo(dx - 5, -20 - ci * 2, dx + 6, -26 + ci * 2); ctx.quadraticCurveTo(dx + 2, -10, 2, 4); ctx.closePath(); ctx.fill(); ctx.stroke();
        });
        ctx.restore();
        // Dark curved beak & eye
        ctx.fillStyle = '#1e293b';
        ctx.beginPath(); ctx.moveTo(22, -24); ctx.quadraticCurveTo(36, -22, 30, -11); ctx.quadraticCurveTo(25, -16, 21, -18); ctx.closePath(); ctx.fill();
        ctx.beginPath(); ctx.arc(15, -25, 3, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(16, -26, 1, 0, Math.PI * 2); ctx.fill();
        // Cute pale yellow cheek
        ctx.fillStyle = 'rgba(253,224,71,0.6)'; ctx.beginPath(); ctx.arc(16, -18, 4, 0, Math.PI * 2); ctx.fill();
        // Feet gripping branch
        ctx.strokeStyle = '#475569'; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(-4, 30); ctx.lineTo(-4, 38); ctx.moveTo(8, 30); ctx.lineTo(8, 38); ctx.stroke();
        ctx.restore();
      } else if (sc === 'lichu-garden') {
        // Lush lychee tree with bright red-pink clustered lychees + naughty boy + gardener
        const sky = ctx.createLinearGradient(0, 0, 0, H);
        sky.addColorStop(0, '#38bdf8'); sky.addColorStop(0.68, '#bae6fd'); sky.addColorStop(1, '#dcfce7');
        ctx.fillStyle = sky; ctx.fillRect(0, 0, W, H);
        ctx.fillStyle = '#fde047'; ctx.beginPath(); ctx.arc(W * 0.86, 32, 18, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#15803d'; ctx.fillRect(0, H * 0.74, W, H * 0.26);
        const sw = Math.sin(t * 1.9) * 3.5;
        // Lychee tree trunk & wide green canopy
        ctx.fillStyle = '#78350f'; ctx.fillRect(W * 0.28, H * 0.38, 22, H * 0.40);
        ctx.fillStyle = '#15803d';
        ctx.beginPath(); ctx.arc(W * 0.31 + sw, H * 0.32, 46, 0, Math.PI * 2); ctx.arc(W * 0.19 + sw, H * 0.38, 30, 0, Math.PI * 2); ctx.arc(W * 0.43 + sw, H * 0.38, 32, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#16a34a';
        ctx.beginPath(); ctx.arc(W * 0.31 + sw, H * 0.26, 32, 0, Math.PI * 2); ctx.fill();
        // Bright red-pink lychee clusters (লিচুর থোকা)
        [[0.18, 0.36], [0.27, 0.28], [0.35, 0.35], [0.43, 0.39], [0.24, 0.44]].forEach(([gx, gy], ci) => {
          const cx = W * gx + sw, cy = H * gy + Math.sin(t * 2.5 + ci) * 1.8;
          [[-5, 0], [5, 0], [0, 6], [-3, 9], [4, 8]].forEach(([ox, oy]) => {
            ctx.fillStyle = '#e11d48'; ctx.beginPath(); ctx.arc(cx + ox, cy + oy, 5.2, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = '#fda4af'; ctx.beginPath(); ctx.arc(cx + ox - 1.5, cy + oy - 1.5, 1.5, 0, Math.PI * 2); ctx.fill();
          });
        });
        // Naughty boy reaching up & gardener waving gently
        const hop = Math.abs(Math.sin(t * 3.4)) * 9;
        ctx.font = '34px serif'; ctx.textAlign = 'center';
        ctx.fillText('🧒', W * 0.50, H * 0.72 - hop);
        ctx.fillText('👨‍🌾', W * 0.76, H * 0.74);
        ctx.font = '18px serif';
        ctx.fillText('🧺', W * 0.58, H * 0.76);
      } else if (sc === 'squirrel-guava') {
        // Striped squirrel perched on guava tree eating green-pink guava (পেয়ারা গাছ)
        const sky = ctx.createLinearGradient(0, 0, 0, H);
        sky.addColorStop(0, '#0ea5e9'); sky.addColorStop(0.7, '#bae6fd'); sky.addColorStop(1, '#dcfce7');
        ctx.fillStyle = sky; ctx.fillRect(0, 0, W, H);
        ctx.fillStyle = '#fde047'; ctx.beginPath(); ctx.arc(W * 0.84, 34, 18, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#15803d'; ctx.fillRect(0, H * 0.78, W, H * 0.22);
        const sw = Math.sin(t * 1.7) * 3;
        // Guava tree trunk & branches
        ctx.fillStyle = '#92400e'; ctx.fillRect(W * 0.22, H * 0.40, 20, H * 0.42);
        ctx.strokeStyle = '#92400e'; ctx.lineWidth = 9; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(W * 0.26, H * 0.46); ctx.quadraticCurveTo(W * 0.50, H * 0.42, W * 0.72, H * 0.49); ctx.stroke();
        ctx.fillStyle = '#16a34a';
        ctx.beginPath(); ctx.arc(W * 0.24 + sw, H * 0.32, 42, 0, Math.PI * 2); ctx.arc(W * 0.38 + sw, H * 0.36, 30, 0, Math.PI * 2); ctx.fill();
        // Green guavas with pink centers peeking on branch
        [[0.18, 0.35], [0.30, 0.31], [0.40, 0.39], [0.68, 0.44]].forEach(([gx, gy]) => {
          ctx.fillStyle = '#84cc16'; ctx.beginPath(); ctx.arc(W * gx + sw, H * gy, 9, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = '#65a30d'; ctx.fillRect(W * gx + sw - 1.5, H * gy - 12, 3, 4);
        });
        // Striped squirrel eating guava on the right branch
        const sx = W * 0.58, sy = H * 0.40 + Math.sin(t * 3.5) * 2;
        ctx.save(); ctx.translate(sx, sy);
        // Fluffy curved tail
        ctx.fillStyle = '#b45309';
        ctx.beginPath(); ctx.ellipse(-18, -8, 10, 22, -0.5, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#fde68a';
        ctx.beginPath(); ctx.ellipse(-20, -10, 4, 15, -0.5, 0, Math.PI * 2); ctx.fill();
        // Body + 3 classic dark stripes
        ctx.fillStyle = '#d97706';
        ctx.beginPath(); ctx.ellipse(0, 6, 15, 18, 0.2, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#451a03'; ctx.lineWidth = 2;
        [-4, 1, 6].forEach((ox) => {
          ctx.beginPath(); ctx.moveTo(ox - 5, -6); ctx.quadraticCurveTo(ox - 10, 8, ox - 3, 18); ctx.stroke();
        });
        // Head + ears + eye
        ctx.fillStyle = '#d97706'; ctx.beginPath(); ctx.arc(10, -10, 10, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.ellipse(7, -20, 3, 5, -0.2, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#0f172a'; ctx.beginPath(); ctx.arc(14, -12, 2.2, 0, Math.PI * 2); ctx.fill();
        // Guava held in paws (pink bite mark!)
        ctx.fillStyle = '#84cc16'; ctx.beginPath(); ctx.arc(20, -1, 7, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#fb7185'; ctx.beginPath(); ctx.arc(18, -2, 3.2, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      } else if (sc === 'jungle-ajogor') {
        const sky = ctx.createLinearGradient(0, 0, 0, H);
        sky.addColorStop(0, '#0ea5e9'); sky.addColorStop(0.7, '#bae6fd'); sky.addColorStop(1, '#dcfce7');
        ctx.fillStyle = sky; ctx.fillRect(0, 0, W, H);
        ctx.fillStyle = '#fde047'; ctx.beginPath(); ctx.arc(W * 0.85, 34, 18, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#15803d'; ctx.fillRect(0, H * 0.74, W, H * 0.26);
        const sw = Math.sin(t * 1.8) * 4;
        ctx.fillStyle = '#78350f'; ctx.fillRect(W * 0.22, H * 0.42, 18, H * 0.36);
        ctx.fillStyle = '#16a34a';
        ctx.beginPath(); ctx.arc(W * 0.25 + sw, H * 0.36, 40, 0, Math.PI * 2); ctx.arc(W * 0.34 + sw, H * 0.42, 28, 0, Math.PI * 2); ctx.fill();
        ctx.font = '44px serif'; ctx.textAlign = 'center';
        const hop = Math.abs(Math.sin(t * 3.1)) * 10;
        ctx.fillText(poem.icon, W * 0.64, H * 0.70 - hop);
      } else if (sc === 'river-boat' || sc === 'pigeons-river') {
        const sky = ctx.createLinearGradient(0, 0, 0, H);
        sky.addColorStop(0, '#38bdf8'); sky.addColorStop(0.55, '#e0f2fe'); sky.addColorStop(1, '#0284c7');
        ctx.fillStyle = sky; ctx.fillRect(0, 0, W, H);
        ctx.fillStyle = '#facc15'; ctx.beginPath(); ctx.arc(W * 0.16, 36, 18, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#15803d'; ctx.fillRect(0, H * 0.50, W, H * 0.12);
        ctx.fillStyle = '#0369a1'; ctx.fillRect(0, H * 0.60, W, H * 0.40);
        // Waves
        ctx.strokeStyle = 'rgba(224,242,254,0.6)'; ctx.lineWidth = 2;
        for (let r = 0; r < 3; r++) {
          ctx.beginPath();
          for (let x = 0; x <= W; x += 12) {
            const y = H * 0.68 + r * 18 + Math.sin(x * 0.04 + t * 2.5 + r) * 4;
            if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
          }
          ctx.stroke();
        }
        // Bobbing sailboat
        const bx = ((t * 32) % (W + 90)) - 45, by = H * 0.66 + Math.sin(t * 2.8) * 3;
        ctx.fillStyle = '#92400e';
        ctx.beginPath(); ctx.moveTo(bx - 28, by); ctx.lineTo(bx + 28, by); ctx.lineTo(bx + 18, by + 12); ctx.lineTo(bx - 18, by + 12); ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(bx, by - 30); ctx.lineTo(bx + 20, by - 8); ctx.closePath(); ctx.fill();
        if (sc === 'pigeons-river') {
          for (let i = 0; i < 3; i++) {
            ctx.font = '24px serif'; ctx.textAlign = 'center';
            ctx.fillText('🕊️', ((t * 38 + i * 95) % (W + 40)) - 20, 42 + i * 16 + Math.sin(t * 3 + i) * 6);
          }
        }
      } else if (sc === 'dawn-birds' || sc === 'dawn-prayer') {
        // Golden sunrise horizon with warm rays, flying morning birds & blooming flowers
        const sky = ctx.createLinearGradient(0, 0, 0, H);
        sky.addColorStop(0, '#f97316'); sky.addColorStop(0.45, '#fde047'); sky.addColorStop(1, '#fef9c3');
        ctx.fillStyle = sky; ctx.fillRect(0, 0, W, H);
        // Rising sun
        const sy = H * 0.56 - Math.sin(t * 0.8) * 8;
        ctx.fillStyle = '#fff7ed'; ctx.beginPath(); ctx.arc(W * 0.5, sy, 32, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#15803d'; ctx.fillRect(0, H * 0.66, W, H * 0.34);
        // Morning birds soaring
        for (let b = 0; b < 5; b++) {
          const bx = ((t * (26 + b * 6) + b * 68) % (W + 40)) - 20;
          const by = 28 + b * 14 + Math.sin(t * 3.5 + b) * 5;
          const fl = Math.sin(t * 10 + b) * 4;
          ctx.strokeStyle = '#7c2d12'; ctx.lineWidth = 2;
          ctx.beginPath(); ctx.moveTo(bx - 8, by + fl); ctx.quadraticCurveTo(bx - 2, by - 4, bx, by); ctx.quadraticCurveTo(bx + 2, by - 4, bx + 8, by + fl); ctx.stroke();
        }
        // Blooming lotus/garden flowers
        [0.18, 0.36, 0.66, 0.84].forEach((fx, i) => {
          ctx.font = '24px serif'; ctx.textAlign = 'center';
          ctx.fillText(i % 2 === 0 ? '🌸' : '🌼', W * fx, H * 0.84 + Math.sin(t * 2 + i) * 2);
        });
        ctx.font = '38px serif'; ctx.textAlign = 'center';
        ctx.fillText(poem.icon, W * 0.5, H * 0.78);
      } else if (sc === 'swing-cradle') {
        // Warm shaded Bengali veranda / tree cradle (দোলনা) with gentle pendulum lullaby motion — NO snow/red ribbon!
        const bg = ctx.createLinearGradient(0, 0, 0, H);
        bg.addColorStop(0, '#312e81'); bg.addColorStop(0.55, '#6d28d9'); bg.addColorStop(1, '#f59e0b');
        ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
        // Soft evening veranda roof beam & warm hanging lantern
        ctx.fillStyle = '#451a03'; ctx.fillRect(0, 0, W, 22);
        ctx.fillStyle = '#78350f'; ctx.fillRect(W * 0.06, 22, 16, H); ctx.fillRect(W * 0.88, 22, 16, H);
        ctx.fillStyle = '#292524'; ctx.fillRect(0, H * 0.82, W, H * 0.18);
        // Warm glowing lantern (left)
        ctx.fillStyle = 'rgba(253,224,71,0.22)'; ctx.beginPath(); ctx.arc(W * 0.22, 54, 24, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#92400e'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(W * 0.22, 22); ctx.lineTo(W * 0.22, 42); ctx.stroke();
        ctx.fillStyle = '#fde047'; ctx.beginPath(); ctx.arc(W * 0.22, 54, 8, 0, Math.PI * 2); ctx.fill();
        // Swinging wooden baby cradle (দোলনা) suspended from beam
        const angle = Math.sin(t * 1.9) * 0.16;
        ctx.save(); ctx.translate(W * 0.5, 22); ctx.rotate(angle);
        ctx.strokeStyle = '#d97706'; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(-28, 0); ctx.lineTo(-34, H * 0.44); ctx.moveTo(28, 0); ctx.lineTo(34, H * 0.44); ctx.stroke();
        // Cradle wooden basket
        ctx.fillStyle = '#92400e'; ctx.strokeStyle = '#fef3c7'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(-44, H * 0.44); ctx.lineTo(44, H * 0.44); ctx.quadraticCurveTo(38, H * 0.62, 0, H * 0.62); ctx.quadraticCurveTo(-38, H * 0.62, -44, H * 0.44); ctx.closePath(); ctx.fill(); ctx.stroke();
        // Cozy baby blanket & pillow
        ctx.fillStyle = '#fbcfe8'; ctx.beginPath(); ctx.ellipse(0, H * 0.46, 30, 8, 0, 0, Math.PI * 2); ctx.fill();
        ctx.font = '26px serif'; ctx.textAlign = 'center'; ctx.fillText('👶', 0, H * 0.46);
        ctx.restore();
      } else if (sc === 'mama-bari') {
        // Sunny rural Bengali courtyard (মামাবাড়ি) with mango trees & thatched veranda — NO snow!
        const sky = ctx.createLinearGradient(0, 0, 0, H);
        sky.addColorStop(0, '#0ea5e9'); sky.addColorStop(0.62, '#bae6fd'); sky.addColorStop(1, '#fef08a');
        ctx.fillStyle = sky; ctx.fillRect(0, 0, W, H);
        ctx.fillStyle = '#facc15'; ctx.beginPath(); ctx.arc(W * 0.84, 34, 20, 0, Math.PI * 2); ctx.fill();
        // Warm sunny green yard & mud path
        ctx.fillStyle = '#15803d'; ctx.fillRect(0, H * 0.68, W, H * 0.32);
        ctx.fillStyle = '#eab308'; ctx.fillRect(W * 0.34, H * 0.72, W * 0.32, H * 0.28);
        // Classic village house with terracotta roof
        ctx.fillStyle = '#fef3c7'; ctx.fillRect(W * 0.30, H * 0.44, W * 0.40, H * 0.28);
        ctx.fillStyle = '#b45309';
        ctx.beginPath(); ctx.moveTo(W * 0.24, H * 0.46); ctx.lineTo(W * 0.50, H * 0.26); ctx.lineTo(W * 0.76, H * 0.46); ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#78350f'; ctx.fillRect(W * 0.46, H * 0.55, 24, H * 0.17);
        // Mango trees on both sides with golden mangoes
        [0.14, 0.86].forEach((tx, ti) => {
          ctx.fillStyle = '#78350f'; ctx.fillRect(W * tx - 7, H * 0.46, 14, H * 0.28);
          ctx.fillStyle = '#16a34a'; ctx.beginPath(); ctx.arc(W * tx, H * 0.40, 32, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = '#f59e0b';
          [[-10, -4], [8, 2], [0, 12]].forEach(([mx, my]) => {
            ctx.beginPath(); ctx.ellipse(W * tx + mx, H * 0.40 + my, 4.5, 6, 0.2, 0, Math.PI * 2); ctx.fill();
          });
        });
        // Happy kid hopping in courtyard
        ctx.font = '30px serif'; ctx.textAlign = 'center';
        ctx.fillText('🧒', W * 0.50, H * 0.84 - Math.abs(Math.sin(t * 3.2)) * 8);
      } else if (sc === 'wonderland') {
        // Playful whimsical wonderland (মজার দেশ) with colorful hills, smiling sun-moon & floating clouds
        const sky = ctx.createLinearGradient(0, 0, 0, H);
        sky.addColorStop(0, '#ec4899'); sky.addColorStop(0.5, '#a855f7'); sky.addColorStop(1, '#38bdf8');
        ctx.fillStyle = sky; ctx.fillRect(0, 0, W, H);
        // Rainbow arch
        ['#ef4444', '#f59e0b', '#fde047', '#22c55e', '#3b82f6'].forEach((col, ri) => {
          ctx.strokeStyle = col; ctx.lineWidth = 6;
          ctx.beginPath(); ctx.arc(W * 0.5, H * 0.78, 86 - ri * 7, Math.PI, 0); ctx.stroke();
        });
        // Whimsical candy hills
        ctx.fillStyle = '#14b8a6'; ctx.beginPath(); ctx.arc(W * 0.24, H * 1.04, H * 0.52, Math.PI, 0); ctx.fill();
        ctx.fillStyle = '#f472b6'; ctx.beginPath(); ctx.arc(W * 0.78, H * 1.04, H * 0.56, Math.PI, 0); ctx.fill();
        // Playful floating upside-down wonderland icons
        const items = [['🐟', 0.22, 0.28], ['🕊️', 0.76, 0.24], ['🎈', 0.50, 0.22], ['⭐', 0.14, 0.52], ['🌈', 0.84, 0.54]];
        ctx.font = '26px serif'; ctx.textAlign = 'center';
        items.forEach(([ic, ix, iy], ii) => {
          ctx.fillText(ic, W * ix + Math.sin(t * 2 + ii) * 8, H * iy + Math.cos(t * 2.4 + ii) * 6);
        });
        ctx.font = '44px serif';
        ctx.fillText('🎭', W * 0.5, H * 0.68 + Math.sin(t * 3) * 8);
      } else if (sc === 'khoka-study') {
        // ছোট খোকা বলে অ আ — cozy night lamp study desk with floating Bengali letters অ, আ, ই, ঈ
        const sky = ctx.createLinearGradient(0, 0, 0, H);
        sky.addColorStop(0, '#1e3a8a'); sky.addColorStop(1, '#3b82f6');
        ctx.fillStyle = sky; ctx.fillRect(0, 0, W, H);
        ctx.fillStyle = '#fde68a'; ctx.beginPath(); ctx.arc(W * 0.82, 34, 22, 0, Math.PI * 2); ctx.fill();
        // Desk
        ctx.fillStyle = '#78350f'; ctx.fillRect(0, H * 0.72, W, H * 0.28);
        ctx.fillStyle = '#fef3c7'; ctx.fillRect(W * 0.30, H * 0.65, W * 0.40, 14);
        // Floating letters
        ['অ', 'আ', 'ই', 'ঈ', 'ক'].forEach((ch, idx) => {
          ctx.fillStyle = idx % 2 ? '#fde047' : '#ffffff';
          ctx.font = 'bold 26px "Hind Siliguri", sans-serif'; ctx.textAlign = 'center';
          ctx.fillText(ch, W * (0.16 + idx * 0.17), H * 0.32 + Math.sin(t * 2.4 + idx) * 10);
        });
        ctx.font = '40px serif'; ctx.textAlign = 'center';
        ctx.fillText('👦', W * 0.5, H * 0.64);
      } else if (sc === 'hero-palanquin') {
        // বীরপুরুষ — warm sunset road with moving royal palanquin, mother & brave boy guardian
        const sky = ctx.createLinearGradient(0, 0, 0, H);
        sky.addColorStop(0, '#9a3412'); sky.addColorStop(0.6, '#f97316'); sky.addColorStop(1, '#fde047');
        ctx.fillStyle = sky; ctx.fillRect(0, 0, W, H);
        ctx.fillStyle = '#fef08a'; ctx.beginPath(); ctx.arc(W * 0.76, H * 0.34, 24, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#451a03'; ctx.fillRect(0, H * 0.74, W, H * 0.26);
        const px = ((t * 28) % (W + 100)) - 50;
        // Palanquin box & pole
        ctx.fillStyle = '#7c2d12'; ctx.fillRect(px - 34, H * 0.56, 68, 6);
        ctx.fillStyle = '#dc2626'; ctx.fillRect(px - 20, H * 0.44, 40, 26);
        ctx.strokeStyle = '#fde047'; ctx.lineWidth = 2; ctx.strokeRect(px - 20, H * 0.44, 40, 26);
        ctx.font = '24px serif'; ctx.textAlign = 'center';
        ctx.fillText('👩', px, H * 0.64);
        ctx.fillText('🐎', px + 48, H * 0.72 - Math.abs(Math.sin(t * 6)) * 4);
      } else if (sc === 'nature-teacher') {
        // সবার আমি ছাত্র / ফুলে ফুলে ঢোলে ঢোলে — blooming garden, sky, mountains, river & open book
        const sky = ctx.createLinearGradient(0, 0, 0, H);
        sky.addColorStop(0, '#0284c7'); sky.addColorStop(0.55, '#bae6fd'); sky.addColorStop(1, '#86efac');
        ctx.fillStyle = sky; ctx.fillRect(0, 0, W, H);
        // Mountain peaks
        ctx.fillStyle = '#475569';
        ctx.beginPath(); ctx.moveTo(0, H * 0.68); ctx.lineTo(W * 0.26, H * 0.30); ctx.lineTo(W * 0.54, H * 0.68); ctx.fill();
        ctx.fillStyle = '#334155';
        ctx.beginPath(); ctx.moveTo(W * 0.36, H * 0.68); ctx.lineTo(W * 0.68, H * 0.26); ctx.lineTo(W, H * 0.68); ctx.fill();
        // Flowing river
        ctx.fillStyle = '#38bdf8'; ctx.fillRect(0, H * 0.68, W, H * 0.14);
        // Swaying blooming flowers
        ctx.font = '24px serif'; ctx.textAlign = 'center';
        ['🌸', '🌺', '🌼', '🌷', '🌸'].forEach((fl, fi) => {
          ctx.fillText(fl, W * (0.12 + fi * 0.19) + Math.sin(t * 2.2 + fi) * 5, H * 0.86);
        });
        ctx.font = '34px serif'; ctx.fillText('📖', W * 0.5, H * 0.58 + Math.sin(t * 2) * 5);
      } else if (sc === 'village-courtyard') {
        // পান্তা বুড়ি — rustic Bengal village hut with thatched roof & earthen panta pot
        const sky = ctx.createLinearGradient(0, 0, 0, H);
        sky.addColorStop(0, '#f59e0b'); sky.addColorStop(1, '#fef3c7');
        ctx.fillStyle = sky; ctx.fillRect(0, 0, W, H);
        ctx.fillStyle = '#15803d'; ctx.fillRect(0, H * 0.72, W, H * 0.28);
        // Village mud hut
        ctx.fillStyle = '#fde68a'; ctx.fillRect(W * 0.14, H * 0.44, W * 0.38, H * 0.30);
        ctx.fillStyle = '#92400e';
        ctx.beginPath(); ctx.moveTo(W * 0.08, H * 0.46); ctx.lineTo(W * 0.33, H * 0.22); ctx.lineTo(W * 0.58, H * 0.46); ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#451a03'; ctx.fillRect(W * 0.28, H * 0.56, 22, H * 0.18);
        // Earthen pot (হাঁড়ি)
        ctx.fillStyle = '#b45309'; ctx.beginPath(); ctx.ellipse(W * 0.72, H * 0.70, 24, 18, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#e0f2fe'; ctx.beginPath(); ctx.ellipse(W * 0.72, H * 0.59, 18, 6, 0, 0, Math.PI * 2); ctx.fill();
        ctx.font = '32px serif'; ctx.textAlign = 'center';
        ctx.fillText('👵', W * 0.62, H * 0.62 + Math.sin(t * 2) * 3);
        ctx.fillText('🍚', W * 0.72, H * 0.54);
      } else {
        // Morning / Meadow / Farm / Sheep / Wall / Hill / Hatti cheerful sunlit landscape
        const sky = ctx.createLinearGradient(0, 0, 0, H);
        sky.addColorStop(0, '#38bdf8'); sky.addColorStop(1, '#fef9c3');
        ctx.fillStyle = sky; ctx.fillRect(0, 0, W, H);
        // Rising golden sun
        ctx.fillStyle = '#facc15'; ctx.beginPath(); ctx.arc(W * 0.5, H * 0.36 + Math.sin(t) * 6, 26, 0, Math.PI * 2); ctx.fill();
        // Rolling hills
        ctx.fillStyle = '#22c55e';
        ctx.beginPath(); ctx.arc(W * 0.25, H * 1.02, H * 0.56, Math.PI, 0); ctx.fill();
        ctx.fillStyle = '#16a34a';
        ctx.beginPath(); ctx.arc(W * 0.78, H * 1.06, H * 0.62, Math.PI, 0); ctx.fill();
        // Drifting clouds
        ctx.fillStyle = 'rgba(255,255,255,0.85)';
        const cx = ((t * 20) % (W + 80)) - 40;
        ctx.beginPath(); ctx.ellipse(cx, 38, 28, 12, 0, 0, Math.PI * 2); ctx.ellipse(cx + 18, 34, 18, 10, 0, 0, Math.PI * 2); ctx.fill();
        // Center poem emblem bouncing gently
        ctx.font = '46px serif'; ctx.textAlign = 'center';
        ctx.fillText(poem.icon, W * 0.5, H * 0.72 + Math.sin(t * 2.8) * 6);
      }

      _rafId = requestAnimationFrame(draw);
    }
    _rafId = requestAnimationFrame(draw);
  }

  /* --------------------------------------------------------------------------
   * Synchronized Line-by-Line Recitation
   * -------------------------------------------------------------------------- */
  function getLang() {
    return root.getGlobalLang ? root.getGlobalLang() : 'en';
  }

  function uiText(key) {
    const g = getLang();
    const map = {
      recite: { bn: '▶️ আবৃত্তি শুনুন', hi: '▶️ कविता सुनें', en: '▶️ Recite' },
      replay: { bn: '▶️ আবার শুনুন', hi: '▶️ फिर सुनें', en: '▶️ Replay' },
      stop: { bn: '⏹ থামান', hi: '⏹ रोकें', en: '⏹ Stop' },
      sfxOn: { bn: '🎵 শব্দ চালু', hi: '🎵 ध्वनि चालू', en: '🎵 SFX ON' },
      sfxOff: { bn: '🔇 শব্দ বন্ধ', hi: '🔇 ध्वनि बंद', en: '🔇 SFX OFF' },
      share: { bn: '📤 শেয়ার', hi: '📤 साझा करें', en: '📤 Share' },
      done: { bn: '🎉 কবিতা সম্পূর্ণ হয়েছে! +১ স্টার ও +১৫ আইকিউ XP', hi: '🎉 कविता पूर्ण हुई! +1 स्टार व +15 आईक्यू XP', en: '🎉 Poem Complete! +1 Star & +15 IQ XP' },
      hdrTitle: { bn: 'ছড়া, কবিতা ও জাতীয় সংগীত', hi: 'कविताएँ, बालगीत व राष्ट्रगान', en: 'Rhymes, Poems & Anthems' },
      lv1: { bn: '🌱 স্তর ১ — ছোটদের ছড়া', hi: '🌱 स्तर 1 — बालगीत', en: '🌱 Level 1 — Early Kids Rhymes' },
      lv2: { bn: '🌿 স্তর ২ — পাঠ্য ও আদর্শ কবিতা', hi: '🌿 स्तर 2 — आदर्श कविताएँ', en: '🌿 Level 2 — Growing Readers' },
      lv3: { bn: '🇮🇳 স্তর ৩ — জাতীয় সংগীত ও চিরায়ত কবিতা', hi: '🇮🇳 स्तर 3 — राष्ट्रगान व कालजयी गीत', en: '🇮🇳 Level 3 — National Songs & Classics' },
      all: { bn: 'সব', hi: 'सभी', en: 'All' }
    };
    return (map[key] && (map[key][g] || map[key].en)) || '';
  }

  function sharePoem(id) {
    const p = POEMS.find((x) => x.id === id);
    if (!p) return;
    const text = `${p.author}\n\n${getLines(p).join('\n')}`;
    if (root.SocialPolish && root.SocialPolish.share) {
      root.SocialPolish.share({ title: p.title, text });
    } else if (navigator.share) {
      navigator.share({ title: p.title, text }).catch(() => {});
    }
  }

  function playHtmlTrack(src, poem, myTok, startAtSec) {
    return new Promise((resolve) => {
      try {
        stopHtmlAudio();
        const a = new Audio(src);
        a.preload = 'auto';
        a.volume = 1.0;
        _songAudioEl = a;
        let settled = false;
        const done = (ok) => {
          if (settled) return;
          settled = true;
          stopHtmlAudio();
          resolve(ok);
        };
        const syncTick = () => {
          if (myTok !== _playToken || !_songAudioEl) return;
          const dur = Number(a.duration) || _songDuration || 0;
          if (dur > 0) _songDuration = dur;
          const cur = Number(a.currentTime) || 0;
          updateProgressUI(cur, dur);
          if (dur > 0 || Array.isArray(_syncMap[poem.id])) {
            const idx = findActiveLineAt(poem, cur, dur);
            if (idx !== _lineIdx) { _lineIdx = idx; highlightLine(idx); }
          }
        };
        a.onloadedmetadata = () => {
          if (myTok !== _playToken) return;
          if (isFinite(a.duration) && a.duration > 0) {
            _songDuration = a.duration;
            updateProgressUI(a.currentTime || 0, a.duration);
            updateTimeBadges(poem);
          }
          if (typeof startAtSec === 'number' && startAtSec > 0 && a.duration) {
            try { a.currentTime = Math.min(a.duration - 0.1, Math.max(0, startAtSec)); } catch (e) {}
          }
          const barWrap = document.getElementById('rhyme-seek-wrap');
          if (barWrap) barWrap.classList.remove('hidden');
        };
        a.ontimeupdate = syncTick;
        a.onended = () => done(true);
        a.onerror = () => done(false);
        const pr = a.play();
        if (pr && pr.catch) pr.catch(() => done(false));
      } catch (e) { resolve(false); }
    });
  }

  async function recitePoem(id, startAtSec) {
    const poem = POEMS.find((x) => x.id === id);
    if (!poem) return;
    if (_isPlaying && typeof startAtSec !== 'number') {
      stop();
      return;
    }
    if (_isPlaying) stop();
    const myTok = ++_playToken;
    _isPlaying = true;
    const b = document.getElementById('rhyme-play-btn');
    if (b) b.textContent = uiText('stop');

    const finishSuccess = () => {
      if (myTok !== _playToken) return;
      _isPlaying = false;
      _lineIdx = -1;
      highlightLine(-1);
      if (root.AchievementSystem) root.AchievementSystem.recordWin({ source: 'lesson', stars: 1, xp: 15, quiet: true });
      if (root.SoundManager && root.SoundManager.celebrate) root.SoundManager.celebrate();
      if (root.UIRenderer) root.UIRenderer.showToast(uiText('done'), '🎵', 'border-amber-300');
      const btn = document.getElementById('rhyme-play-btn');
      if (btn) btn.textContent = uiText('replay');
      const pb = document.getElementById('rhyme-pause-btn');
      if (pb) pb.classList.add('hidden');
    };

    // 1. User-picked original MP3 stored in IndexedDB (CustomSongAudio)
    const customBlob = await getCustomSong(poem.id);
    if (customBlob && myTok === _playToken) {
      const objUrl = URL.createObjectURL(customBlob);
      _songObjUrl = objUrl;
      const pb = document.getElementById('rhyme-pause-btn');
      if (pb) { pb.classList.remove('hidden'); pb.textContent = '⏸ বিরতি'; }
      const ok = await playHtmlTrack(objUrl, poem, myTok, startAtSec);
      if (pb) pb.classList.add('hidden');
      if (ok) { finishSuccess(); return; }
    }

    // 2. Direct linked local MP3 in www/audio/ (works cleanly in APK packaging without blocking HEAD fetch)
    const localMp3 = getEmbeddedMp3(poem.id);
    if (localMp3 && myTok === _playToken) {
      const pb = document.getElementById('rhyme-pause-btn');
      if (pb) { pb.classList.remove('hidden'); pb.textContent = '⏸ বিরতি'; }
      const ok = await playHtmlTrack(localMp3, poem, myTok, startAtSec);
      if (pb) pb.classList.add('hidden');
      if (ok) { finishSuccess(); return; }
    }

    // 3. Clean human voice recitation fallback (NO synthetic beeps/oscillators)
    const lc = poem.lang === 'bn' ? 'bn-IN' : poem.lang === 'hi' ? 'hi-IN' : 'en-IN';
    const vMode = poem.voiceMode === 'anthem' ? 'anthem' : 'rhyme';
    const rate = vMode === 'anthem' ? 0.85 : 0.90;
    const lines = getLines(poem);
    for (let i = 0; i < lines.length; i++) {
      if (myTok !== _playToken) break;
      _lineIdx = i;
      highlightLine(i);
      if (root.HumanVoiceEngine) {
        await root.HumanVoiceEngine.speak(lines[i], lc, { force: true, mode: vMode, rate, pitch: 1.04 });
      } else if (root.NaturalVoiceEngine) {
        await root.NaturalVoiceEngine.speak(lines[i], lc, { force: true, mode: vMode, rate, pitch: 1.04 });
      } else if (root.VoiceEngine) {
        await root.VoiceEngine.speak(lines[i], lc, { force: true, rate, pitch: 1.04, chime: false, haptic: false });
      } else {
        await new Promise((r) => setTimeout(r, 1700));
      }
      if (myTok !== _playToken) break;
      await new Promise((r) => setTimeout(r, vMode === 'anthem' ? 420 : 280));
    }
    finishSuccess();
  }

  function highlightLine(idx) {
    if (_activeId === 'bn-o-ajogor' && idx === 7 && root.NaturalAmbientAudio && root.NaturalAmbientAudio.playEktaraPluck) {
      root.NaturalAmbientAudio.playEktaraPluck();
    }
    document.querySelectorAll('[data-rhyme-line]').forEach((el) => {
      const i = Number(el.getAttribute('data-rhyme-line'));
      const modeCls = _syncAdjustMode ? 'flex-col gap-1.5' : 'items-center justify-center';
      if (i === idx) {
        el.className = `w-full flex ${modeCls} rounded-xl px-3 py-2 bg-amber-400/30 border border-amber-300 text-amber-100 font-black text-sm transition-all scale-[1.02]`;
        try { el.scrollIntoView({ behavior: 'smooth', block: 'center' }); } catch (e) {}
      } else {
        el.className = `w-full flex ${modeCls} rounded-xl px-3 py-1.5 text-white/90 font-semibold text-sm transition-all hover:bg-white/10`;
      }
    });
  }

  function openPoem(id) {
    stop();
    _activeId = id;
    _lineIdx = -1;
    _editingLineIdx = -1;
    _songDuration = 0;
    getCustomSong(id).then(() => {});
    if (root.SoundManager) root.SoundManager.click();
    const p = POEMS.find((x) => x.id === id);
    if (p && root.NaturalAmbientAudio && root.NaturalAmbientAudio.play) {
      root.NaturalAmbientAudio.play(p.ambient || 'none', 'general');
    }
    if (root.UIRenderer) root.UIRenderer.renderScreen('rhymes-studio');
    if (p) {
      setTimeout(() => startSceneCanvas(p), 50);
    }
  }

  function backToList() {
    stop();
    if (root.NaturalAmbientAudio && root.NaturalAmbientAudio.stop) root.NaturalAmbientAudio.stop();
    _activeId = null;
    if (root.SoundManager) root.SoundManager.click();
    if (root.UIRenderer) root.UIRenderer.renderScreen('rhymes-studio');
  }

  function closeActiveView() {
    if (_activeId) {
      backToList();
      return true;
    }
    return false;
  }

  function setFilterLang(l) {
    _filterLang = l;
    if (root.SoundManager) root.SoundManager.click();
    if (root.UIRenderer) root.UIRenderer.renderScreen('rhymes-studio');
  }

  function renderScreen() {
    const g = getLang();
    if (_activeId) {
      const p = POEMS.find((x) => x.id === _activeId);
      if (p) {
        setTimeout(() => startSceneCanvas(p), 50);
        const lvBadge = p.level === 1
          ? (g === 'bn' ? 'স্তর ১' : g === 'hi' ? 'स्तर 1' : 'Level 1')
          : p.level === 2
            ? (g === 'bn' ? 'স্তর ২' : g === 'hi' ? 'स्तर 2' : 'Level 2')
            : (g === 'bn' ? 'স্তর ৩ · জাতীয়/চিরায়ত' : g === 'hi' ? 'स्तर 3 · राष्ट्रीय/कालजयी' : 'Level 3 · Classic');
        return `
          <div class="flex-1 flex flex-col overflow-hidden screen-transition">
            <header class="flex items-center justify-between gap-2 px-3 pt-3 pb-2 shrink-0 bg-slate-950/60 backdrop-blur-md border-b border-white/10">
              <div class="flex items-center gap-1.5 min-w-0">
                <button type="button" onclick="RhymesStudio.backToList()" class="btn-3d w-9 h-9 rounded-xl glass-card flex items-center justify-center text-white shrink-0">←</button>
                <button type="button" onclick="RhymesStudio.stop(); Router.navigate('home')" class="btn-3d w-9 h-9 rounded-xl glass-card flex items-center justify-center text-white text-sm shrink-0">🏠</button>
                <h1 class="font-display font-black text-xs text-white truncate ml-0.5">${esc(p.title)}</h1>
              </div>
              <button type="button" onclick="RhymesStudio.stop()" class="btn-3d px-2.5 py-1.5 rounded-xl bg-rose-500/20 border border-rose-300/45 text-[10px] font-black text-rose-200 shrink-0">${g === 'bn' ? '⏹ থামান' : g === 'hi' ? '⏹ रोकें' : '⏹ Stop'}</button>
            </header>
            <div class="flex-1 overflow-y-auto no-scrollbar px-3.5 pb-[84px] pt-2.5 space-y-3">
              <div class="rounded-3xl overflow-hidden border-2 border-cyan-300/45 shadow-2xl bg-slate-950">
                <canvas id="rhyme-canvas" class="w-full block" style="height:190px;"></canvas>
              </div>
              ${root.NaturalAmbientAudio && root.NaturalAmbientAudio.renderMiniControl
                ? root.NaturalAmbientAudio.renderMiniControl('general', p.ambient || 'none', `UIRenderer.renderScreen('rhymes-studio')`)
                : ''}
              ${root.HumanVoiceEngine && root.HumanVoiceEngine.renderSpeedVolumeBar ? root.HumanVoiceEngine.renderSpeedVolumeBar('rhyme') : ''}
              <div class="flex items-center justify-between gap-2 flex-wrap">
                <div class="min-w-0">
                  <div class="font-display font-black text-sm text-amber-200">${p.icon} ${esc(p.title)}</div>
                  <div class="text-[10px] text-indigo-200">${esc(p.author)} · ${esc(lvBadge)}</div>
                </div>
                <div class="flex items-center gap-1.5 shrink-0 flex-wrap">
                  <button id="rhyme-pause-btn" type="button" onclick="RhymesStudio.pauseResumeSong()" class="hidden btn-3d px-2.5 py-2 rounded-xl bg-cyan-500/25 border border-cyan-300/45 font-black text-[10.5px] text-cyan-100">⏸ বিরতি</button>
                  <button type="button" onclick="RhymesStudio.sharePoem('${p.id}')" class="btn-3d px-3 py-2 rounded-xl bg-indigo-600/85 border border-indigo-300/40 font-black text-[11px] text-white">${uiText('share')}</button>
                  <button id="rhyme-play-btn" type="button" onclick="RhymesStudio.recitePoem('${p.id}')" class="btn-3d btn-3d-gold px-3.5 py-2 rounded-xl font-display font-black text-[11px] text-slate-950">${uiText('recite')}</button>
                </div>
              </div>
              <div id="rhyme-seek-wrap" class="${_songAudioEl && _songDuration > 0 ? '' : 'hidden'} rounded-2xl bg-slate-900/70 border border-white/15 px-3 py-2 flex items-center gap-2">
                <input id="rhyme-seek-bar" type="range" min="0" max="${_songDuration || 100}" value="0" step="0.1" oninput="RhymesStudio.seekToPercent(this.value)" class="flex-1 accent-amber-400 h-1.5" />
                <span id="rhyme-time-label" class="text-[10px] font-mono text-amber-200 tabular-nums shrink-0">0:00 / ${fmtTime(_songDuration)}</span>
              </div>
              <div class="rounded-2xl bg-slate-900/70 border border-white/15 px-3 py-2 flex items-center gap-2.5">
                <button id="rhyme-mute-btn" type="button" onclick="RhymesStudio.toggleMuteSong()" class="btn-3d px-2.5 py-1.5 rounded-xl bg-white/10 border border-white/20 text-[11px] font-black text-white shrink-0">🔊 মিউট</button>
                <input id="rhyme-vol-bar" type="range" min="0" max="100" step="5" value="85" aria-label="Song Volume" oninput="RhymesStudio.setSongVolume(this.value/100)" class="flex-1 accent-cyan-400 h-1.5" />
                <span id="rhyme-vol-lbl" class="text-[10px] font-mono text-cyan-200 tabular-nums shrink-0">85%</span>
              </div>
              <div class="flex items-center gap-2">
                <button type="button" onclick="RhymesStudio.pickCustomAudio('${p.id}')" class="btn-3d flex-1 py-2 px-3 rounded-xl bg-amber-400/15 border border-amber-300/45 text-[10.5px] font-black text-amber-200">${_customFlags[p.id] ? (g === 'bn' ? '🎵 ফোন থেকে অডিও পরিবর্তন করুন' : g === 'hi' ? '🎵 फ़ोन से ऑडियो बदलें' : '🎵 Change Audio from Device') : (g === 'bn' ? '🎵 ফোন থেকে অডিও সেট করুন (Select Audio from Device)' : g === 'hi' ? '🎵 फ़ोन से ऑडियो सेट करें (Select Audio from Device)' : '🎵 Select Audio from Device')}</button>
                ${_customFlags[p.id] ? `<button type="button" onclick="RhymesStudio.clearCustomAudio('${p.id}')" class="btn-3d px-3 py-2 rounded-xl bg-rose-500/20 border border-rose-400/40 text-[10.5px] font-black text-rose-200">🗑️</button>` : ''}
              </div>
              <div class="flex items-center justify-between gap-2 flex-wrap">
                <button type="button" onclick="RhymesStudio.toggleSyncAdjust()" class="px-2.5 py-1 rounded-full text-[9.5px] font-bold border transition-all ${_syncAdjustMode ? 'bg-emerald-400/25 border-emerald-300 text-emerald-200' : 'bg-white/5 border-white/15 text-slate-300'}">${_syncAdjustMode ? '⏱️ লিরিক অ্যাডজাস্ট ও নতুন লাইন: চালু' : '⏱️ লিরিক অ্যাডজাস্ট / কাস্টম লাইন'}</button>
                ${_syncAdjustMode ? `<button type="button" onclick="RhymesStudio.resetSyncTimes('${p.id}')" class="px-2.5 py-1 rounded-full text-[9.5px] font-bold bg-rose-500/15 border border-rose-300/35 text-rose-200">↺ রিসেট</button>` : ''}
              </div>
              ${root.HumanVoiceEngine && root.HumanVoiceEngine.renderModeBar ? root.HumanVoiceEngine.renderModeBar({
                mode: _isPlaying ? 'auto' : 'self',
                isPlaying: _isPlaying,
                autoJs: `RhymesStudio.recitePoem('${p.id}')`,
                selfJs: `RhymesStudio.stop(); RhymesStudio.highlightLine(-1);`
              }) : ''}
              <div class="glossy-3d-card rounded-3xl p-4 space-y-1.5 text-center border border-white/20">
                ${getLines(p).map((ln, idx) => {
                  const times = getLineTimestamps(p, _songDuration);
                  const hasCustom = Array.isArray(_syncMap[p.id]) && typeof _syncMap[p.id][idx] === 'number';
                  if (!_syncAdjustMode) {
                    return `<button type="button" data-rhyme-line="${idx}" onclick="RhymesStudio.speakLine('${p.id}', ${idx})" class="w-full flex items-center justify-center rounded-xl px-3 py-1.5 text-white/90 font-semibold text-sm transition-all hover:bg-white/10"><span>${esc(ln)}</span><span data-sync-ts="${idx}" class="hidden"></span></button>`;
                  }
                  const isEditing = _editingLineIdx === idx;
                  return `
                    <div data-rhyme-line="${idx}" class="w-full flex flex-col gap-1.5 rounded-xl px-3 py-1.5 text-white/90 font-semibold text-sm transition-all hover:bg-white/10">
                      <div class="flex items-center justify-between gap-2 flex-wrap">
                        <span role="button" tabindex="0" onclick="RhymesStudio.speakLine('${p.id}', ${idx})" class="flex-1 text-left cursor-pointer">${esc(ln)}</span>
                        <div class="flex items-center gap-1 shrink-0">
                          <span data-sync-ts="${idx}" class="text-[10px] font-mono px-1.5 py-0.5 rounded-md ${hasCustom ? 'bg-emerald-400/30 text-emerald-200 border border-emerald-300/50' : 'bg-white/10 text-amber-200/85'}">${fmtTime(times[idx] || 0)}</span>
                          <button type="button" onclick="RhymesStudio.nudgeLineTime('${p.id}', ${idx}, -0.5)" class="px-1.5 py-0.5 rounded-md bg-white/10 border border-white/20 text-[10px] font-black text-cyan-200">−.5</button>
                          <button type="button" onclick="RhymesStudio.nudgeLineTime('${p.id}', ${idx}, 0.5)" class="px-1.5 py-0.5 rounded-md bg-white/10 border border-white/20 text-[10px] font-black text-cyan-200">+.5</button>
                          <button type="button" onclick="RhymesStudio.openLineEdit(${idx})" class="px-1.5 py-0.5 rounded-md bg-amber-400/20 border border-amber-300/40 text-[10px] font-black text-amber-200">✏️</button>
                        </div>
                      </div>
                      ${isEditing ? `
                        <div class="flex items-center gap-1.5">
                          <input id="rhyme-edit-inp-${idx}" type="text" value="${esc(ln)}" onkeydown="if(event.key==='Enter')RhymesStudio.editLineText('${p.id}',${idx},this.value)" class="flex-1 rounded-lg bg-slate-950/80 border border-cyan-300/50 px-2.5 py-1.5 text-xs text-white" />
                          <button type="button" onclick="RhymesStudio.editLineText('${p.id}', ${idx}, document.getElementById('rhyme-edit-inp-${idx}').value)" class="px-2.5 py-1.5 rounded-lg bg-emerald-400 text-slate-950 text-[10px] font-black">✓</button>
                          <button type="button" onclick="RhymesStudio.openLineEdit(-1)" class="px-2 py-1.5 rounded-lg bg-white/10 text-slate-200 text-[10px] font-black">✕</button>
                        </div>
                      ` : ''}
                    </div>
                  `;
                }).join('')}
              </div>
            </div>
          </div>
        `;
      }
    }

    const activeFilter = _filterLang || (g === 'bn' || g === 'hi' || g === 'en' ? g : 'all');
    const bnCnt = POEMS.filter((p) => p.lang === 'bn').length;
    const enCnt = POEMS.filter((p) => p.lang === 'en').length;
    const hiCnt = POEMS.filter((p) => p.lang === 'hi').length;
    const filtered = POEMS.filter((p) => activeFilter === 'all' || p.lang === activeFilter);
    const levels = [
      { lv: 1, label: uiText('lv1') },
      { lv: 2, label: uiText('lv2') },
      { lv: 3, label: uiText('lv3') }
    ];
    return `
      <div class="flex-1 flex flex-col overflow-hidden screen-transition">
        ${root.UIRenderer.renderTopBar({ title: uiText('hdrTitle') })}
        <div class="px-3 pt-2 pb-2 flex gap-1.5 overflow-x-auto no-scrollbar shrink-0">
          ${[['all', `${uiText('all')} (${POEMS.length})`], ['bn', `বাংলা (${bnCnt})`], ['en', `English (${enCnt})`], ['hi', `हिन्दी (${hiCnt})`]].map(([k, lbl]) => `
            <button type="button" onclick="RhymesStudio.setFilterLang('${k}')" class="btn-3d px-3 py-2 rounded-xl text-[11px] font-bold whitespace-nowrap shrink-0 ${activeFilter === k ? 'bg-cyan-400 text-slate-950 font-black' : 'glass-card text-white'}">${lbl}</button>
          `).join('')}
        </div>
        <div class="flex-1 overflow-y-auto no-scrollbar px-3.5 pb-[84px] space-y-4">
          ${levels.map(({ lv, label }) => {
            const grp = filtered.filter((p) => p.level === lv);
            if (!grp.length) return '';
            return `
              <section class="space-y-2">
                <h2 class="font-display font-black text-xs text-amber-200 tracking-wide">${label}</h2>
                <div class="grid grid-cols-2 gap-2.5">
                  ${grp.map((p) => `
                    <button type="button" onclick="RhymesStudio.openPoem('${p.id}')" class="btn-3d glossy-3d-card rounded-2xl p-3 text-left flex flex-col gap-1.5 border border-white/20">
                      <div class="flex items-center justify-between">
                        <span class="text-2xl">${p.icon}</span>
                        <span class="text-[9px] font-black uppercase px-2 py-0.5 rounded-full bg-indigo-500/35 text-cyan-100">${p.lang === 'bn' ? 'বাংলা' : p.lang === 'hi' ? 'हिन्दी' : 'EN'}</span>
                      </div>
                      <div class="font-display font-black text-xs text-white leading-snug">${esc(p.title)}</div>
                      <div class="text-[10px] text-indigo-200/80 truncate">${esc(p.author)}</div>
                    </button>
                  `).join('')}
                </div>
              </section>
            `;
          }).join('')}
        </div>
      </div>
    `;
  }

  function speakLine(id, idx) {
    const p = POEMS.find((x) => x.id === id);
    const lines = getLines(p);
    if (!p || !lines[idx]) return;
    // If Sync-Adjust mode is ON while audio is loaded/playing, stamp current playback timestamp for this line
    if (_syncAdjustMode && _songAudioEl) {
      stampLineTime(id, idx);
      return;
    }
    // If real MP3 audio is currently loaded, jump directly to that line's timestamp!
    if (_songAudioEl && (isFinite(_songAudioEl.duration) && _songAudioEl.duration > 0 || Array.isArray(_syncMap[id]))) {
      const times = getLineTimestamps(p, _songAudioEl.duration || _songDuration);
      const target = Math.max(0, Number(times[idx] || 0));
      try {
        _songAudioEl.currentTime = _songAudioEl.duration ? Math.min(_songAudioEl.duration - 0.1, target) : target;
        if (_songAudioEl.paused) _songAudioEl.play().catch(() => {});
      } catch (e) {}
      _lineIdx = idx;
      highlightLine(idx);
      updateProgressUI(target, _songAudioEl.duration || _songDuration);
      return;
    }
    // If this song has a linked MP3 (embedded or custom), start playback right from this line's timestamp
    if (getEmbeddedMp3(id) || _customFlags[id]) {
      const times = getLineTimestamps(p, _songDuration);
      const target = Math.max(0, Number(times[idx] || 0));
      recitePoem(id, target);
      _lineIdx = idx;
      highlightLine(idx);
      return;
    }
    _playToken += 1;
    _isPlaying = false;
    highlightLine(idx);
    const lc = p.lang === 'bn' ? 'bn-IN' : p.lang === 'hi' ? 'hi-IN' : 'en-IN';
    const mode = p.voiceMode === 'anthem' ? 'anthem' : 'rhyme';
    if (root.HumanVoiceEngine) {
      root.HumanVoiceEngine.speak(lines[idx], lc, { force: true, mode, pitch: 1.04 });
    } else if (root.NaturalVoiceEngine) {
      root.NaturalVoiceEngine.speak(lines[idx], lc, { force: true, mode, pitch: 1.04 });
    }
  }

  let _songVol = 0.85;
  let _songMuted = false;
  function setSongVolume(v) {
    _songVol = Math.max(0, Math.min(1, Number(v)));
    if (_songVol > 0) _songMuted = false;
    if (_songAudioEl) { try { _songAudioEl.volume = _songMuted ? 0 : _songVol; } catch (e) {} }
    try {
      if (root.StateStore && root.StateStore.state && root.StateStore.state.settings) {
        root.StateStore.state.settings.ttsVolume = _songMuted ? 0 : _songVol;
      }
    } catch (e) {}
    const lbl = document.getElementById('rhyme-vol-lbl');
    if (lbl) lbl.textContent = `${Math.round((_songMuted ? 0 : _songVol) * 100)}%`;
    const btn = document.getElementById('rhyme-mute-btn');
    if (btn) btn.textContent = _songMuted || _songVol === 0 ? '🔇 আনমিউট' : '🔊 মিউট';
  }
  function toggleMuteSong() {
    _songMuted = !_songMuted;
    if (_songAudioEl) { try { _songAudioEl.volume = _songMuted ? 0 : _songVol; } catch (e) {} }
    try {
      if (root.StateStore && root.StateStore.state && root.StateStore.state.settings) {
        root.StateStore.state.settings.ttsVolume = _songMuted ? 0 : _songVol;
      }
    } catch (e) {}
    const btn = document.getElementById('rhyme-mute-btn');
    if (btn) btn.textContent = _songMuted ? '🔇 আনমিউট' : '🔊 মিউট';
    const lbl = document.getElementById('rhyme-vol-lbl');
    if (lbl) lbl.textContent = `${_songMuted ? 0 : Math.round(_songVol * 100)}%`;
  }
  function suspendAudio() {
    if (_songAudioEl && !_songAudioEl.paused) {
      try { _songAudioEl.pause(); } catch (e) {}
    }
  }
  function resumeAudio() {
    if (_songAudioEl && _songAudioEl.paused && _isPlaying && !_songMuted) {
      try { _songAudioEl.play().catch(() => {}); } catch (e) {}
    }
  }

  root.RhymesStudio = {
    POEMS,
    EMBEDDED_MP3,
    renderScreen,
    openPoem,
    backToList,
    closeActiveView,
    setFilterLang,
    recitePoem,
    speakLine,
    highlightLine,
    getLineTimestamps,
    findActiveLineAt,
    seekToPercent,
    toggleSyncAdjust,
    resetSyncTimes,
    stampLineTime,
    nudgeLineTime,
    openLineEdit,
    editLineText,
    getLines,
    sharePoem,
    pickCustomAudio,
    clearCustomAudio,
    pauseResumeSong,
    setSongVolume,
    toggleMuteSong,
    suspendAudio,
    resumeAudio,
    toggleSfx,
    stop
  };
})(window);
