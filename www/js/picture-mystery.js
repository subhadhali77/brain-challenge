/**
 * Brain Challenge — 25th Game: ছবি দেখে চেনা (Real Picture Mystery Challenge)
 * - Uses verified Wikipedia REST API / Wikimedia Commons real photographs with localStorage caching
 * - Graceful offline / loading fallback cards (never broken image icons)
 * - Deterministic Level 1 (fixed 10 questions on every replay); Level 2, 3, 4, 5+ unlock fresh non-repeating sets
 * - Mixed categories: PMs & Presidents of India & World, Historical Leaders & Scientists, Wild Animals & Birds, Famous Landmarks
 */
(function (root) {
  'use strict';

  const CACHE_KEY = 'bc_pic_mystery_urls_v1';
  const PROG_KEY = 'bc_pic_mystery_prog_v1';

  let _urlCache = {};
  const _inFlight = {};
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    if (raw) _urlCache = JSON.parse(raw) || {};
  } catch (e) { _urlCache = {}; }

  function saveUrlCache() {
    try { localStorage.setItem(CACHE_KEY, JSON.stringify(_urlCache)); } catch (e) {}
  }

  function loadProg() {
    try {
      const p = JSON.parse(localStorage.getItem(PROG_KEY) || '{}');
      return { unlocked: Math.max(1, Number(p.unlocked) || 1), stars: p.stars || {} };
    } catch (e) { return { unlocked: 1, stars: {} }; }
  }
  function saveProg(p) {
    try { localStorage.setItem(PROG_KEY, JSON.stringify(p)); } catch (e) {}
  }

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function getLang() {
    return root.getGlobalLang ? root.getGlobalLang() : 'en';
  }

  // 60 Verified Real-Photo Items (10 per level across Levels 1–6, strictly non-repeating)
  const ITEMS = [
    // --- LEVEL 1 (Fixed classic set: always identical when replaying Level 1) ---
    { id: 'pm_01', lv: 1, cat: 'leader', wiki: 'Mahatma_Gandhi', icon: '🕊️', en: 'Mahatma Gandhi', bn: 'মহাত্মা গান্ধী', hi: 'महात्मा गांधी', hintBn: 'ভারতের জাতির জনক ও অহিংস আন্দোলনের নেতা', hintEn: 'Father of the Nation in India' },
    { id: 'pm_02', lv: 1, cat: 'landmark', wiki: 'Taj_Mahal', icon: '🕌', en: 'Taj Mahal', bn: 'তাজমহল', hi: 'ताजमहल', hintBn: 'আগ্রায় যমুনার তীরে শ্বেতপাথরের বিশ্ববিখ্যাত সৌধ', hintEn: 'White marble monument in Agra' },
    { id: 'pm_03', lv: 1, cat: 'animal', wiki: 'Tiger', icon: '🐅', en: 'Royal Bengal Tiger', bn: 'রয়্যাল বেঙ্গল টাইগার', hi: 'रॉयल बंगाल टाइगर', hintBn: 'ভারতের জাতীয় পশু ও সুন্দরবনের রাজা', hintEn: 'National animal of India' },
    { id: 'pm_04', lv: 1, cat: 'leader', wiki: 'Rabindranath_Tagore', icon: '📜', en: 'Rabindranath Tagore', bn: 'রবীন্দ্রনাথ ঠাকুর', hi: 'रवींद्रनाथ टैगोर', hintBn: 'গীতাঞ্জলির জন্য নোবেলজয়ী বিশ্বকবি', hintEn: 'First Asian Nobel laureate in Literature' },
    { id: 'pm_05', lv: 1, cat: 'leader', wiki: 'Jawaharlal_Nehru', icon: '🌹', en: 'Jawaharlal Nehru', bn: 'জওহরলাল নেহরু', hi: 'जवाहरलाल नेहरू', hintBn: 'স্বাধীন ভারতের প্রথম প্রধানমন্ত্রী', hintEn: 'First Prime Minister of India' },
    { id: 'pm_06', lv: 1, cat: 'leader', wiki: 'A._P._J._Abdul_Kalam', icon: '🚀', en: 'Dr. A. P. J. Abdul Kalam', bn: 'ড. এ. পি. জে. আব্দুল কালাম', hi: 'डॉ. ए. पी. जे. अब्दुल कलाम', hintBn: 'ভারতের "মিসাইল ম্যান" ও একাদশ রাষ্ট্রপতি', hintEn: 'Missile Man of India & 11th President' },
    { id: 'pm_07', lv: 1, cat: 'landmark', wiki: 'Eiffel_Tower', icon: '🗼', en: 'Eiffel Tower', bn: 'আইফেল টাওয়ার', hi: 'एफिल टॉवर', hintBn: 'ফ্রান্সের প্যারিসে অবস্থিত বিখ্যাত লোহার মিনার', hintEn: 'Iconic iron tower in Paris, France' },
    { id: 'pm_08', lv: 1, cat: 'animal', wiki: 'Indian_peafowl', icon: '🦚', en: 'Indian Peacock', bn: 'ময়ূর', hi: 'मोर', hintBn: 'ভারতের জাতীয় পাখি, বর্ণিল পেখম মেলে নাচে', hintEn: 'National bird of India' },
    { id: 'pm_09', lv: 1, cat: 'leader', wiki: 'Subhas_Chandra_Bose', icon: '🎖️', en: 'Netaji Subhas Chandra Bose', bn: 'নেতাজি সুভাষচন্দ্র বসু', hi: 'नेताजी सुभाष चंद्र बोस', hintBn: 'আজাদ হিন্দ ফৌজের সর্বাধিনায়ক', hintEn: 'Leader of the Indian National Army' },
    { id: 'pm_10', lv: 1, cat: 'leader', wiki: 'Narendra_Modi', icon: '🇮🇳', en: 'Narendra Modi', bn: 'নরেন্দ্র মোদি', hi: 'नरेंद्र मोदी', hintBn: '২০১৪ সাল থেকে ভারতের প্রধানমন্ত্রী', hintEn: 'Prime Minister of India since 2014' },

    // --- LEVEL 2 ---
    { id: 'pm_11', lv: 2, cat: 'leader', wiki: 'Swami_Vivekananda', icon: '🙏', en: 'Swami Vivekananda', bn: 'স্বামী বিবেকানন্দ', hi: 'स्वामी विवेकानंद', hintBn: '১৮৯৩ সালে শিকাগো ধর্ম মহাসভায় ঐতিহাসিক ভাষণ দেন', hintEn: 'Iconic 1893 Chicago Parliament speaker' },
    { id: 'pm_12', lv: 2, cat: 'leader', wiki: 'Droupadi_Murmu', icon: '🏛️', en: 'Droupadi Murmu', bn: 'দ্রৌপদী মুর্মু', hi: 'द्रौपदी मुर्मू', hintBn: '২০২২ সালে নির্বাচিত ভারতের ১৫তম রাষ্ট্রপতি', hintEn: '15th President of India' },
    { id: 'pm_13', lv: 2, cat: 'leader', wiki: 'Albert_Einstein', icon: '⚛️', en: 'Albert Einstein', bn: 'আলবার্ট আইনস্টাইন', hi: 'अल्बर्ट आइंस्टीन', hintBn: 'আপেক্ষিকতা তত্ত্বের জনক ও নোবেলজয়ী বিজ্ঞানী', hintEn: 'Physicist known for E=mc²' },
    { id: 'pm_14', lv: 2, cat: 'landmark', wiki: 'India_Gate', icon: '⛩️', en: 'India Gate', bn: 'ইন্ডিয়া গেট', hi: 'इंडिया गेट', hintBn: 'নয়াদিল্লির বিখ্যাত যুদ্ধস্মারক তোরণ', hintEn: 'War memorial arch in New Delhi' },
    { id: 'pm_15', lv: 2, cat: 'animal', wiki: 'Lion', icon: '🦁', en: 'Lion', bn: 'সিংহ', hi: 'शेर', hintBn: 'গুজরাটের গির অরণ্যে দেখা যায় এশীয় সিংহ', hintEn: 'Known as the King of the Jungle' },
    { id: 'pm_16', lv: 2, cat: 'leader', wiki: 'B._R._Ambedkar', icon: '📘', en: 'Dr. B. R. Ambedkar', bn: 'ড. বি. আর. আম্বেদকর', hi: 'डॉ. बी. आर. अंबेडकर', hintBn: 'ভারতের সংবিধানের প্রধান স্থপতি', hintEn: 'Principal architect of India’s Constitution' },
    { id: 'pm_17', lv: 2, cat: 'leader', wiki: 'Indira_Gandhi', icon: '🇮🇳', en: 'Indira Gandhi', bn: 'ইন্দিরা গান্ধী', hi: 'इंदिरा गांधी', hintBn: 'ভারতের প্রথম মহিলা প্রধানমন্ত্রী', hintEn: 'First female Prime Minister of India' },
    { id: 'pm_18', lv: 2, cat: 'landmark', wiki: 'Statue_of_Liberty', icon: '🗽', en: 'Statue of Liberty', bn: 'স্ট্যাচু অফ লিবার্টি', hi: 'स्टैच्यू ऑफ लिबर्टी', hintBn: 'নিউ ইয়র্কে অবস্থিত স্বাধীনতার প্রতীক মূর্তি', hintEn: 'Gift from France in New York Harbor' },
    { id: 'pm_19', lv: 2, cat: 'leader', wiki: 'C._V._Raman', icon: '🔬', en: 'C. V. Raman', bn: 'সি. ভি. রমন', hi: 'सी. वी. रमन', hintBn: 'রমন এফেক্টের জন্য পদার্থবিদ্যায় নোবেলজয়ী', hintEn: 'Nobel laureate for the Raman Effect' },
    { id: 'pm_20', lv: 2, cat: 'animal', wiki: 'Indian_elephant', icon: '🐘', en: 'Indian Elephant', bn: 'ভারতীয় হাতি', hi: 'भारतीय हाथी', hintBn: 'স্থলভাগের সবচেয়ে বড় স্তন্যপায়ী প্রাণীদের একটি', hintEn: 'Largest land mammal in Asia' },

    // --- LEVEL 3 ---
    { id: 'pm_21', lv: 3, cat: 'leader', wiki: 'Rajendra_Prasad', icon: '🏛️', en: 'Dr. Rajendra Prasad', bn: 'ড. রাজেন্দ্র প্রসাদ', hi: 'डॉ. राजेंद्र प्रसाद', hintBn: 'স্বাধীন ভারতের প্রথম রাষ্ট্রপতি', hintEn: 'First President of India' },
    { id: 'pm_22', lv: 3, cat: 'leader', wiki: 'Sardar_Vallabhbhai_Patel', icon: '🗿', en: 'Sardar Vallabhbhai Patel', bn: 'সর্দার বল্লভভাই প্যাটেল', hi: 'सरदार वल्लभभाई पटेल', hintBn: 'ভারতের লৌহমানব ও প্রথম উপ-প্রধানমন্ত্রী', hintEn: 'Iron Man of India' },
    { id: 'pm_23', lv: 3, cat: 'landmark', wiki: 'Victoria_Memorial,_Kolkata', icon: '🏰', en: 'Victoria Memorial', bn: 'ভিক্টোরিয়া মেমোরিয়াল', hi: 'विक्टोरिया मेमोरियल', hintBn: 'কলকাতার ঐতিহাসিক শ্বেতপাথরের স্মৃতিসৌধ', hintEn: 'Marble museum landmark in Kolkata' },
    { id: 'pm_24', lv: 3, cat: 'leader', wiki: 'Nelson_Mandela', icon: '🌍', en: 'Nelson Mandela', bn: 'নেলসন ম্যান্ডেলা', hi: 'नेल्सन मंडेला', hintBn: 'দক্ষিণ আফ্রিকার প্রথম কৃষ্ণাঙ্গ রাষ্ট্রপতি', hintEn: 'Anti-apartheid leader & South African President' },
    { id: 'pm_25', lv: 3, cat: 'leader', wiki: 'Isaac_Newton', icon: '🍎', en: 'Isaac Newton', bn: 'আইজ্যাক নিউটন', hi: 'आइज़ैक न्यूटन', hintBn: 'মহাকর্ষ সূত্র ও গতির সূত্রের আবিষ্কারক', hintEn: 'Scientist behind the laws of gravity' },
    { id: 'pm_26', lv: 3, cat: 'animal', wiki: 'Giant_panda', icon: '🐼', en: 'Giant Panda', bn: 'জায়ান্ট পান্ডা', hi: 'विशाल पांडा', hintBn: 'বাঁশ খেতে ভালোবাসে সাদা-কালো ভালুক', hintEn: 'Bamboo-loving bear native to China' },
    { id: 'pm_27', lv: 3, cat: 'leader', wiki: 'Atal_Bihari_Vajpayee', icon: '🇮🇳', en: 'Atal Bihari Vajpayee', bn: 'অটল বিহারী বাজপেয়ী', hi: 'अटल बिहारी वाजपेयी', hintBn: 'কবি ও তিনবারের ভারতের প্রধানমন্ত্রী', hintEn: 'Poet-statesman & former Indian PM' },
    { id: 'pm_28', lv: 3, cat: 'landmark', wiki: 'Howrah_Bridge', icon: '🌉', en: 'Howrah Bridge', bn: 'হাওড়া ব্রিজ (রবীন্দ্র সেতু)', hi: 'हावड़ा ब्रिज', hintBn: 'হুগলি নদীর ওপর কলকাতার বিখ্যাত ক্যান্টিলিভার সেতু', hintEn: 'Cantilever bridge across Hooghly River' },
    { id: 'pm_29', lv: 3, cat: 'leader', wiki: 'Abraham_Lincoln', icon: '🎩', en: 'Abraham Lincoln', bn: 'আব্রাহাম লিংকন', hi: 'अब्राहम लिंकन', hintBn: 'আমেরিকার ১৬তম রাষ্ট্রপতি, দাসপ্রথা বিলুপ্ত করেন', hintEn: '16th President of the United States' },
    { id: 'pm_30', lv: 3, cat: 'leader', wiki: 'Marie_Curie', icon: '⚗️', en: 'Marie Curie', bn: 'মেরি কুরি', hi: 'मैरी क्यूरी', hintBn: 'দুটি ভিন্ন বিষয়ে নোবেলজয়ী প্রথম বিজ্ঞানী', hintEn: 'Winner of two Nobel Prizes in science' },

    // --- LEVEL 4 ---
    { id: 'pm_31', lv: 4, cat: 'leader', wiki: 'Sarvepalli_Radhakrishnan', icon: '📚', en: 'Dr. S. Radhakrishnan', bn: 'ড. সর্বপল্লী রাধাকৃষ্ণণ', hi: 'डॉ. सर्वपल्ली राधाकृष्णन', hintBn: 'যাঁর জন্মদিনে ভারতে শিক্ষক দিবস পালিত হয়', hintEn: '2nd President honored on Teachers’ Day' },
    { id: 'pm_32', lv: 4, cat: 'leader', wiki: 'Manmohan_Singh', icon: '📘', en: 'Dr. Manmohan Singh', bn: 'ড. মনমোহন সিং', hi: 'डॉ. मनमोहन सिंह', hintBn: 'অর্থনীতিবিদ ও ২০০৪–২০১৪ ভারতের প্রধানমন্ত্রী', hintEn: 'Economist & PM of India (2004–2014)' },
    { id: 'pm_33', lv: 4, cat: 'landmark', wiki: 'Qutb_Minar', icon: '🗼', en: 'Qutb Minar', bn: 'কুতুব মিনার', hi: 'क़ुतुब मीनार', hintBn: 'দিল্লিতে অবস্থিত বিশ্বের উচ্চতম ইটের মিনার', hintEn: 'Tallest brick minaret in the world' },
    { id: 'pm_34', lv: 4, cat: 'leader', wiki: 'Jagadish_Chandra_Bose', icon: '🌿', en: 'Jagadish Chandra Bose', bn: 'জগদীশচন্দ্র বসু', hi: 'जगदीश चंद्र बोस', hintBn: 'উদ্ভিদের প্রাণ ও বেতার তরঙ্গের গবেষক', hintEn: 'Pioneer of radio & plant science' },
    { id: 'pm_35', lv: 4, cat: 'animal', wiki: 'Snow_leopard', icon: '🐆', en: 'Snow Leopard', bn: 'তুষার চিতা', hi: 'हिम तेंदुआ', hintBn: 'হিমালয়ের উচ্চ বরফাচ্ছন্ন অঞ্চলে বাস করে', hintEn: 'Ghost of the high Himalayas' },
    { id: 'pm_36', lv: 4, cat: 'leader', wiki: 'Barack_Obama', icon: '🇺🇸', en: 'Barack Obama', bn: 'বারাক ওবামা', hi: 'बराक ओबामा', hintBn: 'আমেরিকার ৪৪তম রাষ্ট্রপতি ও নোবেল শান্তিজয়ী', hintEn: '44th President of the United States' },
    { id: 'pm_37', lv: 4, cat: 'landmark', wiki: 'Red_Fort', icon: '🏰', en: 'Red Fort', bn: 'লালকেল্লা', hi: 'लाल क़िला', hintBn: 'স্বাধীনতা দিবসে প্রধানমন্ত্রী যেখানে পতাকা তোলেন', hintEn: 'Historic Mughal fort in Delhi' },
    { id: 'pm_38', lv: 4, cat: 'leader', wiki: 'Bhagat_Singh', icon: '🔥', en: 'Shaheed Bhagat Singh', bn: 'শহীদ ভগৎ সিং', hi: 'शहीद भगत सिंह', hintBn: 'ভারতের স্বাধীনতা সংগ্রামের তরুণ বিপ্লবী', hintEn: 'Young revolutionary of India’s freedom struggle' },
    { id: 'pm_39', lv: 4, cat: 'animal', wiki: 'Common_kingfisher', icon: '🐦', en: 'Kingfisher', bn: 'মাছরাঙা', hi: 'किंगफ़िशर', hintBn: 'নীল-কমলা পালকের ছোট পাখি, জলে ঝাঁপিয়ে মাছ ধরে', hintEn: 'Vibrant bird that dives for fish' },
    { id: 'pm_40', lv: 4, cat: 'leader', wiki: 'Pranab_Mukherjee', icon: '🏛️', en: 'Pranab Mukherjee', bn: 'প্রণব মুখোপাধ্যায়', hi: 'प्रणब मुखर्जी', hintBn: 'বাঙালি রাষ্ট্রনায়ক ও ভারতের ১৩তম রাষ্ট্রপতি', hintEn: '13th President of India' },

    // --- LEVEL 5 ---
    { id: 'pm_41', lv: 5, cat: 'landmark', wiki: 'Colosseum', icon: '🏟️', en: 'Colosseum', bn: 'কলোসিয়াম', hi: 'कोलोसियम', hintBn: 'ইতালির রোমে অবস্থিত প্রাচীন অ্যাম্পিথিয়েটার', hintEn: 'Ancient amphitheatre in Rome' },
    { id: 'pm_42', lv: 5, cat: 'leader', wiki: 'Homi_J._Bhabha', icon: '⚛️', en: 'Homi J. Bhabha', bn: 'হোমি জাহাঙ্গীর ভাবা', hi: 'होमी जहाँगीर भाभा', hintBn: 'ভারতের পারমাণবিক কর্মসূচির জনক', hintEn: 'Father of India’s nuclear programme' },
    { id: 'pm_43', lv: 5, cat: 'leader', wiki: 'Emmanuel_Macron', icon: '🇫🇷', en: 'Emmanuel Macron', bn: 'ইমানুয়েল ম্যাক্রোঁ', hi: 'इमैनुएल मैक्रों', hintBn: 'ফ্রান্সের রাষ্ট্রপতি', hintEn: 'President of France' },
    { id: 'pm_44', lv: 5, cat: 'landmark', wiki: 'Gateway_of_India', icon: '⛩️', en: 'Gateway of India', bn: 'গেটওয়ে অফ ইন্ডিয়া', hi: 'गेटवे ऑफ इंडिया', hintBn: 'মুম্বাইয়ে আরব সাগরের তীরে ঐতিহাসিক তোরণ', hintEn: 'Waterfront arch monument in Mumbai' },
    { id: 'pm_45', lv: 5, cat: 'animal', wiki: 'Great_hornbill', icon: '🦜', en: 'Great Hornbill', bn: 'ধনেশ পাখি', hi: 'ग्रेट हॉर्नबिल', hintBn: 'বড় বাঁকানো ঠোঁটের জন্য বিখ্যাত বনবাসী পাখি', hintEn: 'Large forest bird with a curved casque' },
    { id: 'pm_46', lv: 5, cat: 'leader', wiki: 'Vikram_Sarabhai', icon: '🛰️', en: 'Vikram Sarabhai', bn: 'বিক্রম সারাভাই', hi: 'विक्रम साराभाई', hintBn: 'ভারতের মহাকাশ গবেষণা সংস্থা ইসরোর জনক', hintEn: 'Father of India’s space programme' },
    { id: 'pm_47', lv: 5, cat: 'landmark', wiki: 'Great_Wall_of_China', icon: '🧱', en: 'Great Wall of China', bn: 'চীনের মহাপ্রাচীর', hi: 'चीन की महान दीवार', hintBn: 'হাজার হাজার মাইল দীর্ঘ প্রাচীন দুর্গ প্রাচীর', hintEn: 'Ancient defensive wall across northern China' },
    { id: 'pm_48', lv: 5, cat: 'leader', wiki: 'Nikola_Tesla', icon: '⚡', en: 'Nikola Tesla', bn: 'নিকোলা টেসলা', hi: 'निकोला टेस्ला', hintBn: 'এসি বিদ্যুতের অগ্রদূত ও উদ্ভাবক', hintEn: 'Inventor who pioneered alternating current' },
    { id: 'pm_49', lv: 5, cat: 'animal', wiki: 'Cheetah', icon: '🐆', en: 'Cheetah', bn: 'চিতা', hi: 'चीता', hintBn: 'স্থলভাগের সবচেয়ে দ্রুতগামী প্রাণী', hintEn: 'Fastest land animal on Earth' },
    { id: 'pm_50', lv: 5, cat: 'leader', wiki: 'Keir_Starmer', icon: '🇬🇧', en: 'Keir Starmer', bn: 'কিয়ার স্টার্মার', hi: 'कियर स्टार्मर', hintBn: 'যুক্তরাজ্যের (ব্রিটেন) প্রধানমন্ত্রী', hintEn: 'Prime Minister of the United Kingdom' },

    // --- LEVEL 6 ---
    { id: 'pm_51', lv: 6, cat: 'landmark', wiki: 'Pyramids_of_Giza', icon: '🔺', en: 'Pyramids of Giza', bn: 'গিজার পিরামিড', hi: 'गीज़ा के पिरामिड', hintBn: 'মিশরের প্রাচীন ফারাওদের সমাধিসৌধ', hintEn: 'Ancient stone wonders in Egypt' },
    { id: 'pm_52', lv: 6, cat: 'leader', wiki: 'Satyendra_Nath_Bose', icon: '🔢', en: 'Satyendra Nath Bose', bn: 'সত্যেন্দ্রনাথ বসু', hi: 'सत्येंद्र नाथ बोस', hintBn: '"বোসন" কণার নাম যাঁর নামে রাখা হয়েছে', hintEn: 'Indian physicist behind Boson particles' },
    { id: 'pm_53', lv: 6, cat: 'landmark', wiki: 'Machu_Picchu', icon: '⛰️', en: 'Machu Picchu', bn: 'মাচু পিচু', hi: 'माचू पिच्चू', hintBn: 'পেরুর আন্দিজ পর্বতে প্রাচীন ইনকা নগরী', hintEn: 'Ancient Inca citadel in Peru' },
    { id: 'pm_54', lv: 6, cat: 'animal', wiki: 'Polar_bear', icon: '🐻‍❄️', en: 'Polar Bear', bn: 'মেরু ভালুক', hi: 'ध्रुवीय भालू', hintBn: 'সুমেরুর বরফে বসবাসকারী সাদা ভালুক', hintEn: 'Arctic bear adapted to sea ice' },
    { id: 'pm_55', lv: 6, cat: 'leader', wiki: 'Vladimir_Putin', icon: '🌍', en: 'Vladimir Putin', bn: 'ভ্লাদিমির পুতিন', hi: 'व्लादिमीर पुतिन', hintBn: 'রাশিয়ার রাষ্ট্রপতি', hintEn: 'President of Russia' },
    { id: 'pm_56', lv: 6, cat: 'landmark', wiki: 'Burj_Khalifa', icon: '🏙️', en: 'Burj Khalifa', bn: 'বুর্জ খলিফা', hi: 'बुर्ज ख़लीफ़ा', hintBn: 'দুবাইয়ে অবস্থিত বিশ্বের উচ্চতম অট্টালিকা', hintEn: 'World’s tallest skyscraper in Dubai' },
    { id: 'pm_57', lv: 6, cat: 'leader', wiki: 'Xi_Jinping', icon: '🌍', en: 'Xi Jinping', bn: 'শি জিনপিং', hi: 'शी जिनपिंग', hintBn: 'চীনের রাষ্ট্রপতি', hintEn: 'President of China' },
    { id: 'pm_58', lv: 6, cat: 'animal', wiki: 'Flamingo', icon: '🦩', en: 'Flamingo', bn: 'ফ্ল্যামিঙ্গো', hi: 'फ़्लेमिंगो', hintBn: 'গোলাপি পালকের লম্বা পা-ওয়ালা জলচর পাখি', hintEn: 'Pink wading bird known for standing on one leg' },
    { id: 'pm_59', lv: 6, cat: 'leader', wiki: 'Lal_Bahadur_Shastri', icon: '🌾', en: 'Lal Bahadur Shastri', bn: 'লাল বাহাদুর শাস্ত্রী', hi: 'लाल बहादुर शास्त्री', hintBn: '"জয় জওয়ান, জয় কিষাণ" স্লোগানের প্রবক্তা', hintEn: '2nd PM of India, “Jai Jawan Jai Kisan”' },
    { id: 'pm_60', lv: 6, cat: 'leader', wiki: 'Sarojini_Naidu', icon: '🎵', en: 'Sarojini Naidu', bn: 'সরোজিনী নাইডু', hi: 'सरोजिनी नायडू', hintBn: '"ভারতের নাইটিঙ্গেল" নামে খ্যাত কবি ও নেত্রী', hintEn: 'Nightingale of India & freedom leader' }
  ];

  const MAX_LV = 6;

  let _st = {
    view: 'play', // 'levels' | 'play' | 'done'
    level: 1,
    questions: [],
    idx: 0,
    score: 0,
    picked: -1,
    answered: false,
    photoUrl: '',
    loadingPhoto: false
  };

  function seededHash(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  function deterministicShuffle(arr, seedStr) {
    const out = arr.slice();
    let s = seededHash(seedStr) || 1;
    for (let i = out.length - 1; i > 0; i--) {
      s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
      const j = s % (i + 1);
      const tmp = out[i]; out[i] = out[j]; out[j] = tmp;
    }
    return out;
  }

  function buildLevelQuestions(lv) {
    const clampedLv = ((Math.max(1, Math.floor(lv)) - 1) % MAX_LV) + 1;
    const block = ITEMS.filter((x) => x.lv === clampedLv);
    // Level 1 is strictly deterministic fixed order so replaying Level 1 always gives the exact same 10 items
    const ordered = clampedLv === 1 ? block.slice() : deterministicShuffle(block, `pic_lv_${lv}`);
    return ordered.map((item) => {
      const sameCat = ITEMS.filter((x) => x.id !== item.id && x.cat === item.cat);
      const distractors = deterministicShuffle(sameCat, `dist_${lv}_${item.id}`).slice(0, 3);
      const options = deterministicShuffle([item, ...distractors], `opt_${lv}_${item.id}`);
      const answer = options.findIndex((o) => o.id === item.id);
      return { item, options, answer };
    });
  }

  function svgInitials(item) {
    const txt = (item && item.en ? item.en : '?').slice(0, 2).toUpperCase();
    const icon = (item && item.icon) || '📸';
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="240" height="160" viewBox="0 0 240 160"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#1e293b"/><stop offset="100%" stop-color="#312e81"/></linearGradient></defs><rect width="240" height="160" rx="20" fill="url(#g)"/><text x="120" y="76" font-size="44" text-anchor="middle">${icon}</text><text x="120" y="122" font-family="Arial,sans-serif" font-size="24" font-weight="900" text-anchor="middle" fill="#7dd3fc">${txt}</text></svg>`;
    return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  }

  async function fetchPhotoUrl(wikiTitle) {
    if (!wikiTitle) return '';
    // Skip any cached SVG logo URL so landmarks like Eiffel Tower always fetch a real photo
    if (_urlCache[wikiTitle] && !/\.svg(\?|$)/i.test(_urlCache[wikiTitle])) return _urlCache[wikiTitle];
    if (_inFlight[wikiTitle]) return _inFlight[wikiTitle];
    if (typeof navigator !== 'undefined' && navigator.onLine === false) return '';
    const api = `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(wikiTitle)}`;
    _inFlight[wikiTitle] = (async () => {
      try {
        const res = await fetch(api, { headers: { Accept: 'application/json' } });
        if (!res.ok) return '';
        const data = await res.json();
        const cand = [
          data && data.originalimage && data.originalimage.source,
          data && data.thumbnail && data.thumbnail.source
        ].filter((u) => u && /^https:\/\//i.test(u));
        const photo = cand.find((u) => !/\.svg(\?|$)/i.test(u)) || '';
        if (photo) {
          _urlCache[wikiTitle] = photo;
          saveUrlCache();
          return photo;
        }
        return '';
      } catch (e) {
        return '';
      } finally {
        delete _inFlight[wikiTitle];
      }
    })();
    return _inFlight[wikiTitle];
  }

  function hydrateCurrentPhoto() {
    const q = _st.questions[_st.idx];
    if (!q) return;
    const cached = _urlCache[q.item.wiki] || '';
    _st.photoUrl = cached;
    if (cached) {
      updatePhotoDom(cached, q.item);
      return;
    }
    _st.loadingPhoto = true;
    fetchPhotoUrl(q.item.wiki).then((url) => {
      _st.loadingPhoto = false;
      const nowQ = _st.questions[_st.idx];
      if (!nowQ || nowQ.item.wiki !== q.item.wiki) return;
      _st.photoUrl = url;
      if (url) updatePhotoDom(url, nowQ.item);
    });
  }

  function updatePhotoDom(url, item) {
    const img = document.getElementById('pm-real-img');
    const fb = document.getElementById('pm-fallback-card');
    if (!img) return;
    img.onload = () => {
      img.classList.remove('opacity-0');
      img.classList.add('opacity-100');
      if (fb) fb.classList.add('opacity-0');
    };
    img.onerror = () => {
      img.src = svgInitials(item);
      img.classList.remove('opacity-0');
      img.classList.add('opacity-100');
      if (fb) fb.classList.add('opacity-0');
    };
    img.alt = item ? item.en : 'Mystery photo';
    img.src = url;
  }

  function preloadNext() {
    const nxt = _st.questions[_st.idx + 1];
    if (nxt && !_urlCache[nxt.item.wiki]) fetchPhotoUrl(nxt.item.wiki);
  }

  function init(levelNum) {
    const prog = loadProg();
    const lv = Math.max(1, Math.floor(Number(levelNum) || prog.unlocked || 1));
    _st = {
      view: 'play',
      level: lv,
      questions: buildLevelQuestions(lv),
      idx: 0,
      score: 0,
      picked: -1,
      answered: false,
      photoUrl: '',
      loadingPhoto: false
    };
    hydrateCurrentPhoto();
    preloadNext();
    setTimeout(() => { speakHint(true); }, 320);
  }

  function showLevels() {
    _st.view = 'levels';
    redraw();
  }

  function startLevel(lv) {
    if (root.SoundManager) root.SoundManager.click();
    init(lv);
    redraw();
  }

  function redraw() {
    if (root.UIRenderer && root.Router && root.Router.currentScreen === 'arcade-play') {
      root.UIRenderer.renderScreen('arcade-play', { gameId: 'picture-mystery' });
    }
  }

  function pick(optIdx) {
    if (_st.answered || _st.view !== 'play') return;
    const q = _st.questions[_st.idx];
    if (!q) return;
    _st.picked = optIdx;
    _st.answered = true;
    const ok = optIdx === q.answer;
    if (ok) {
      _st.score += 1;
      if (root.CrystalArcadePlus && root.CrystalArcadePlus.CrystalAudio) {
        root.CrystalArcadePlus.CrystalAudio.playCrystalArpeggio();
      } else if (root.SoundManager) root.SoundManager.playTone(784, 0.14, 'sine', 0);
    } else if (root.SoundManager) {
      root.SoundManager.playTone(220, 0.16, 'triangle', 0);
    }
    const label = getLang() === 'bn' ? q.item.bn : getLang() === 'hi' ? q.item.hi : q.item.en;
    const bnPronoun = q.item.cat === 'leader' ? 'ইনি' : q.item.cat === 'landmark' ? 'এই স্থানটি' : 'এটি';
    if (root.VoiceEngine && root.VoiceEngine.speak) {
      root.VoiceEngine.speak(
        ok ? (getLang() === 'bn' ? `সঠিক! ${bnPronoun} ${label}` : `Correct! ${label}`)
           : (getLang() === 'bn' ? `সঠিক উত্তর: ${bnPronoun} ${label}` : `It is ${label}`),
        getLang() === 'bn' ? 'bn-IN' : getLang() === 'hi' ? 'hi-IN' : 'en-IN',
        { chime: null }
      );
    }
    redraw();
  }

  function nextQuestion() {
    if (_st.idx + 1 >= _st.questions.length) {
      _st.view = 'done';
      const stars = _st.score >= 9 ? 3 : _st.score >= 6 ? 2 : _st.score >= 3 ? 1 : 0;
      const prog = loadProg();
      prog.stars[_st.level] = Math.max(prog.stars[_st.level] || 0, stars);
      if (stars >= 1 && _st.level >= prog.unlocked && _st.level < MAX_LV) {
        prog.unlocked = _st.level + 1;
      }
      saveProg(prog);
      if (stars > 0 && root.AchievementSystem && root.AchievementSystem.recordWin) {
        root.AchievementSystem.recordWin({ source: 'arcade', stars, xp: 20 + _st.score * 3 });
      }
      if (root.AchievementSystem && root.AchievementSystem.spawnConfetti && stars >= 2) {
        root.AchievementSystem.spawnConfetti(28);
      }
      redraw();
      return;
    }
    _st.idx += 1;
    _st.picked = -1;
    _st.answered = false;
    hydrateCurrentPhoto();
    preloadNext();
    redraw();
    setTimeout(() => { speakHint(true); }, 320);
  }

  function speakHint(auto = false) {
    const q = _st.questions[_st.idx];
    if (!q || !root.VoiceEngine) return;
    const g = getLang();
    const txt = g === 'bn' ? q.item.hintBn : q.item.hintEn;
    root.VoiceEngine.speak(txt, g === 'bn' ? 'bn-IN' : g === 'hi' ? 'hi-IN' : 'en-IN', { chime: auto ? null : 'tap', force: !auto });
  }

  function render() {
    const g = getLang();
    const prog = loadProg();
    const title = g === 'bn' ? 'ছবি দেখে চেনা' : g === 'hi' ? 'तस्वीर पहचानो' : 'Picture Mystery';

    const header = (rightHtml = '') => `
      <header class="flex items-center justify-between gap-2 px-3 pt-3 pb-2 shrink-0 bg-slate-950/70 backdrop-blur-md border-b border-white/10">
        <div class="flex items-center gap-1.5 shrink-0">
          <button type="button" onclick="if(window.SoundManager)SoundManager.click(); ArcadeGames.openHub()" class="btn-3d w-9 h-9 rounded-xl glass-card flex items-center justify-center text-white text-base">←</button>
          <button type="button" onclick="if(window.SoundManager)SoundManager.click(); Router.navigate('home')" class="btn-3d w-9 h-9 rounded-xl glass-card flex items-center justify-center text-white text-sm">🏠</button>
        </div>
        <div class="min-w-0 text-center flex-1">
          <h1 class="font-display font-black text-[13px] text-white truncate">📸 ${esc(title)}</h1>
          <div class="text-[10px] font-bold text-amber-300 tabular-nums">Lv ${_st.level} / ${MAX_LV}</div>
        </div>
        <div class="shrink-0">${rightHtml}</div>
      </header>
    `;

    if (_st.view === 'levels') {
      return `
        ${header('')}
        <div class="flex-1 overflow-y-auto no-scrollbar px-4 pb-[88px] pt-3 space-y-3">
          <div class="glossy-3d-card rounded-2xl p-3 text-center text-[11px] font-bold text-cyan-100 border border-cyan-400/35">
            ${g === 'bn' ? 'প্রতিটি লেভেলে ১০টি করে আসল ছবি — লেভেল ১ ফিক্সড, পরের লেভেলে নতুন ছবি!' : '10 real photos per level — Level 1 fixed, higher levels unlock new photos!'}
          </div>
          <div class="grid grid-cols-2 gap-3">
            ${Array.from({ length: MAX_LV }, (_, i) => i + 1).map((lv) => {
              const unlocked = lv <= prog.unlocked;
              const st = prog.stars[lv] || 0;
              return unlocked ? `
                <button type="button" onclick="PictureMystery.startLevel(${lv})" class="btn-3d glossy-3d-card rounded-2xl p-4 text-center border border-amber-300/45 space-y-1">
                  <div class="font-display font-black text-2xl text-white">${lv}</div>
                  <div class="text-sm text-amber-300">${'★'.repeat(st)}${'☆'.repeat(3 - st)}</div>
                  <div class="text-[10px] font-bold text-cyan-200">${lv === 1 ? 'Fixed Set (10)' : 'New Photos (10)'}</div>
                </button>
              ` : `
                <div class="glass-card rounded-2xl p-4 text-center opacity-45 space-y-1">
                  <div class="text-2xl">🔒</div>
                  <div class="font-display font-bold text-xs text-slate-300">Level ${lv}</div>
                </div>
              `;
            }).join('')}
          </div>
        </div>
      `;
    }

    if (_st.view === 'done') {
      const stars = _st.score >= 9 ? 3 : _st.score >= 6 ? 2 : _st.score >= 3 ? 1 : 0;
      const canNext = _st.level < MAX_LV && stars >= 1;
      return `
        ${header(`<button type="button" onclick="PictureMystery.showLevels()" class="px-2.5 py-1 rounded-xl glass-card text-[10px] font-black text-cyan-200">Levels</button>`)}
        <div class="flex-1 overflow-y-auto no-scrollbar px-4 pb-[88px] pt-6">
          <div class="glossy-3d-card rounded-3xl p-6 text-center space-y-4 border border-amber-300/50">
            <div class="text-5xl">${stars >= 2 ? '🏆' : stars === 1 ? '🎉' : '💪'}</div>
            <div class="font-display font-black text-xl text-white">${g === 'bn' ? 'লেভেল সম্পন্ন!' : 'Stage Complete!'}</div>
            <div class="text-3xl text-amber-300">${'★'.repeat(stars)}${'☆'.repeat(3 - stars)}</div>
            <div class="text-sm font-black text-cyan-200 tabular-nums">${_st.score} / ${_st.questions.length} ${g === 'bn' ? 'সঠিক উত্তর' : 'Correct'}</div>
            <div class="grid grid-cols-2 gap-2.5 pt-2">
              <button type="button" onclick="PictureMystery.startLevel(${_st.level})" class="btn-3d glass-card py-3 rounded-2xl font-black text-xs text-white">🔄 ${g === 'bn' ? 'আবার খেলো' : 'Replay Lv ' + _st.level}</button>
              ${canNext ? `<button type="button" onclick="PictureMystery.startLevel(${_st.level + 1})" class="btn-3d btn-3d-gold py-3 rounded-2xl font-black text-xs text-slate-950">Lv ${_st.level + 1} ➔</button>` : `<button type="button" onclick="PictureMystery.showLevels()" class="btn-3d btn-3d-cyan py-3 rounded-2xl font-black text-xs text-slate-950">📋 Levels</button>`}
            </div>
          </div>
        </div>
      `;
    }

    const q = _st.questions[_st.idx];
    if (!q) { init(1); return render(); }
    const catLabel = q.item.cat === 'leader' ? (g === 'bn' ? 'নেতা / বিজ্ঞানী' : 'Leader / Scientist')
      : q.item.cat === 'landmark' ? (g === 'bn' ? 'বিখ্যাত স্থান' : 'Landmark')
      : (g === 'bn' ? 'প্রাণী / পাখি' : 'Animal / Bird');
    const cachedUrl = _urlCache[q.item.wiki] || '';
    const hintText = g === 'bn' ? q.item.hintBn : q.item.hintEn;
    setTimeout(() => { if (cachedUrl) updatePhotoDom(cachedUrl, q.item); else hydrateCurrentPhoto(); }, 30);

    return `
      ${header(`<button type="button" onclick="PictureMystery.showLevels()" class="px-2.5 py-1 rounded-xl glass-card text-[10px] font-black text-amber-200 border border-amber-300/35">Lv ${_st.level}</button>`)}
      <div class="flex-1 overflow-y-auto no-scrollbar px-3.5 pb-[88px] pt-2.5 space-y-2.5">
        <div class="flex items-center justify-between text-[11px] font-black px-1">
          <span class="text-cyan-200 tabular-nums">${_st.idx + 1} / ${_st.questions.length} · ${esc(catLabel)}</span>
          <span class="text-amber-300 tabular-nums">🏆 ${_st.score}</span>
        </div>

        <div class="relative mx-auto rounded-3xl overflow-hidden border-2 border-cyan-300/50 bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 shadow-2xl" style="height:220px;max-width:340px;">
          <div id="pm-fallback-card" class="absolute inset-0 flex flex-col items-center justify-center p-4 text-center transition-opacity duration-300 ${cachedUrl ? 'opacity-0' : 'opacity-100'}">
            <div class="text-6xl mb-2">${q.item.icon}</div>
            <div class="text-[11px] font-bold text-cyan-200/90">${esc(catLabel)}</div>
            <div class="text-[10px] text-slate-300/80 mt-1">${g === 'bn' ? 'আসল ছবি লোড হচ্ছে…' : 'Loading real photo…'}</div>
          </div>
          <img id="pm-real-img" src="${cachedUrl ? esc(cachedUrl) : ''}" alt="${esc(q.item.en)}" class="relative z-10 w-full h-full object-contain bg-slate-950/60 transition-opacity duration-300 opacity-0" />
        </div>

        <button type="button" onclick="PictureMystery.speakHint()" class="w-full glass-card rounded-2xl px-3 py-2 flex items-center justify-between gap-2 text-left border border-amber-300/30">
          <span class="text-[11.5px] font-bold text-amber-100 leading-snug">💡 ${esc(hintText)}</span>
          <span class="text-amber-300 shrink-0">🔊</span>
        </button>

        <div class="grid grid-cols-2 gap-2">
          ${q.options.map((opt, oi) => {
            const label = g === 'bn' ? opt.bn : g === 'hi' ? opt.hi : opt.en;
            let cls = 'glass-card border-white/20 text-white';
            if (_st.answered) {
              if (oi === q.answer) cls = 'bg-emerald-500/35 border-emerald-300 text-emerald-100';
              else if (oi === _st.picked) cls = 'bg-rose-500/35 border-rose-300 text-rose-100';
              else cls = 'glass-card border-white/10 text-slate-400 opacity-60';
            }
            return `<button type="button" ${_st.answered ? 'disabled' : ''} onclick="PictureMystery.pick(${oi})" class="btn-3d rounded-2xl p-3 border text-center font-display font-black text-xs leading-snug min-h-[54px] flex items-center justify-center ${cls}">${esc(label)}</button>`;
          }).join('')}
        </div>

        ${_st.answered ? `
          <button type="button" onclick="PictureMystery.nextQuestion()" class="btn-3d btn-3d-gold w-full py-3 rounded-2xl font-display font-black text-sm text-slate-950">
            ${_st.idx + 1 >= _st.questions.length ? (g === 'bn' ? 'ফলাফল দেখুন 🏆' : 'See Results 🏆') : (g === 'bn' ? 'পরবর্তী ছবি ➔' : 'Next Photo ➔')}
          </button>
        ` : ''}
      </div>
    `;
  }

  root.PictureMystery = {
    ITEMS,
    MAX_LV,
    init,
    startLevel,
    showLevels,
    pick,
    nextQuestion,
    speakHint,
    render,
    buildLevelQuestions
  };
})(window);
