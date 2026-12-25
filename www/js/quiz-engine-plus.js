/**
 * Brain Challenge — Expanded 2026 Competitive Exam & Unlimited Quiz Engine
 *
 * Features:
 *  - High-value trilingual (EN / BN / HI) banks:
 *      * 2026 Current Affairs & Global Updates (ca2026)
 *      * Indian History, Geography & Polity (india_polity)
 *      * General Science & Space Tech (science_space)
 *      * Logical Reasoning & Number Series (reasoning)
 *      * Word & Spelling Challenges (word_spelling)
 *      * Unlimited Speed Math (math)
 *  - Zero-server-cost Dynamic Procedural Generators (Math, Number Series, Logic, Word/Spelling)
 *  - Optional Cloud Firestore live question sync (`quiz_questions` collection)
 *  - Strict zero-repeat tracking (`answeredQuestionIds`) for every NEW level
 */
(function (root) {
  'use strict';

  const LIVE_CACHE_KEY = 'bc_live_questions_v1';
  const PRACTICE_WIN_COINS = 5;

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function rand(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  function pick(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  function shuffleOptions(correctVal, distractors) {
    const corrStr = String(correctVal);
    const set = new Set([corrStr]);
    for (const d of distractors) {
      if (d != null && String(d) !== corrStr && set.size < 4) set.add(String(d));
    }
    let guard = 0;
    while (set.size < 4 && guard < 40) {
      guard++;
      const num = Number(correctVal);
      if (Number.isFinite(num)) {
        set.add(String(num + rand(-18, 28) || num + guard));
      } else {
        set.add(corrStr + ' ' + guard);
      }
    }
    const arr = Array.from(set).sort(() => Math.random() - 0.5);
    return { options: arr, answer: arr.indexOf(corrStr) };
  }

  const extraCategories = [
    { id: 'ca2026', name: '2026 Current Affairs', bn: '২০২৬ সাম্প্রতিক জ্ঞান', hi: '2026 समसामयिकी', count: 'LIVE+', color: 'from-rose-500 to-fuchsia-700', icon: '📰' },
    { id: 'india_polity', name: 'India: History & Polity', bn: 'ভারত: ইতিহাস ও সংবিধান', hi: 'भारत: इतिहास व राजव्यवस्था', count: '100+', color: 'from-orange-500 to-amber-700', icon: '🇮🇳' },
    { id: 'science_space', name: 'Science & Space Tech', bn: 'বিজ্ঞান ও মহাকাশ প্রযুক্তি', hi: 'विज्ञान व अंतरिक्ष तकनीक', count: '100+', color: 'from-cyan-400 to-indigo-700', icon: '🛰️' },
    { id: 'reasoning', name: 'Logical Reasoning', bn: 'যুক্তি ও নম্বর সিরিজ', hi: 'तर्कशक्ति व सीरीज़', count: '∞', color: 'from-violet-500 to-purple-800', icon: '🧠' },
    { id: 'word_spelling', name: 'Word & Spelling', bn: 'শব্দ ও বানান চ্যালেঞ্জ', hi: 'शब्द व वर्तनी चुनौती', count: '∞', color: 'from-emerald-400 to-teal-700', icon: '🔤' }
  ];

  // Curated high-importance banks with stable IDs and 1-line "Did You Know?" facts
  const curatedBank = {
    ca2026: [
      { id: 'ca26_01', q: 'Which North American nations co-host the 2026 FIFA World Cup?', q_bn: '২০২৬ ফিফা বিশ্বকাপ কোন দেশগুলো যৌথভাবে আয়োজন করছে?', q_hi: '2026 फीफा विश्व कप की संयुक्त मेज़बानी कौन से देश कर रहे हैं?', options: ['USA, Canada & Mexico', 'Brazil & Argentina', 'Spain & Portugal', 'Japan & Korea'], options_bn: ['আমেরিকা, কানাডা ও মেক্সিকো', 'ব্রাজিল ও আর্জেন্টিনা', 'স্পেন ও পর্তুগাল', 'জাপান ও কোরিয়া'], options_hi: ['अमेरिका, कनाडा और मेक्सिको', 'ब्राज़ील और अर्जेंटीना', 'स्पेन और पुर्तगाल', 'जापान और कोरिया'], answer: 0, exp: 'Did You Know? 2026 is the first World Cup featuring 48 teams across 3 host countries.', exp_bn: 'জানেন কি? ২০২৬ বিশ্বকাপে প্রথমবার ৪৮টি দল অংশগ্রহণ করছে।', exp_hi: 'क्या आप जानते हैं? 2026 विश्व कप में पहली बार 48 टीमें खेल रही हैं।' },
      { id: 'ca26_02', q: 'Which cities host the 2026 Winter Olympic Games?', q_bn: '২০২৬ শীতকালীন অলিম্পিক কোথায় অনুষ্ঠিত হচ্ছে?', q_hi: '2026 शीतकालीन ओलंपिक की मेज़बानी कौन से शहर कर रहे हैं?', options: ['Oslo & Bergen', 'Milano & Cortina', 'Zurich & Geneva', 'Sapporo & Nagano'], options_bn: ['অসলো ও বার্গেন', 'মিলানো ও কর্টিনা', 'জুরিখ ও জেনেভা', 'সাপোরো ও নাগানো'], options_hi: ['ओस्लो और बर्गन', 'मिलानो और कॉर्टिना', 'ज़्यूरिख और जिनेवा', 'सापोरो और नागानो'], answer: 1, exp: 'Did You Know? Italy hosts the Winter Olympics for the 3rd time with Milano–Cortina 2026.', exp_bn: 'জানেন কি? ইতালি এই নিয়ে তৃতীয়বার শীতকালীন অলিম্পিক আয়োজন করছে।', exp_hi: 'क्या आप जानते हैं? इटली तीसरी बार शीतकालीन ओलंपिक की मेज़बानी कर रहा है।' },
      { id: 'ca26_03', q: 'What is the name of India’s human spaceflight programme?', q_bn: 'ভারতের মানববাহী মহাকাশ অভিযানের নাম কী?', q_hi: 'भारत के मानव अंतरिक्ष उड़ान मिशन का नाम क्या है?', options: ['Chandrayaan', 'Gaganyaan', 'Aditya', 'Mangalyaan'], options_bn: ['চন্দ্রযান', 'গগনযান', 'আদিত্য', 'মঙ্গলযান'], options_hi: ['चंद्रयान', 'गगनयान', 'आदित्य', 'मंगलयान'], answer: 1, exp: 'Did You Know? Gaganyaan aims to send Indian astronauts (Gaganyatris) to low Earth orbit.', exp_bn: 'জানেন কি? গগনযান অভিযানে ভারতীয় নভোচারীদের পৃথিবীর নিম্ন কক্ষপথে পাঠানো হবে।', exp_hi: 'क्या आप जानते हैं? गगनयान का उद्देश्य भारतीय अंतरिक्ष यात्रियों को पृथ्वी की निचली कक्षा में भेजना है।' },
      { id: 'ca26_04', q: 'Which city hosts the 2026 Asian Games?', q_bn: '২০২৬ এশিয়ান গেমস কোন শহরে অনুষ্ঠিত হচ্ছে?', q_hi: '2026 एशियाई खेल किस शहर में आयोजित किए जा रहे हैं?', options: ['Doha', 'Aichi–Nagoya', 'Jakarta', 'New Delhi'], options_bn: ['দোহা', 'আইচি-নাগোয়া', 'জাকার্তা', 'নয়াদিল্লি'], options_hi: ['दोहा', 'आइची-नागोया', 'जकार्ता', 'नई दिल्ली'], answer: 1, exp: 'Did You Know? Aichi–Nagoya, Japan hosts the 20th Asian Games in 2026.', exp_bn: 'জানেন কি? জাপানের আইচি-নাগোয়া ২০তম এশিয়ান গেমসের আয়োজক।', exp_hi: 'क्या आप जानते हैं? जापान का आइची-नागोया 20वें एशियाई खेलों की मेज़बानी कर रहा है।' },
      { id: 'ca26_05', q: 'Which country held the G20 Presidency in 2025 before the 2026 cycle?', q_bn: '২০২৬-এর আগে ২০২৫ সালে জি-২০ সভাপতিত্ব কোন দেশ করেছিল?', q_hi: '2026 चक्र से पहले 2025 में G20 की अध्यक्षता किस देश ने की?', options: ['Brazil', 'South Africa', 'India', 'France'], options_bn: ['ব্রাজিল', 'দক্ষিণ আফ্রিকা', 'ভারত', 'ফ্রান্স'], options_hi: ['ब्राज़ील', 'दक्षिण अफ्रीका', 'भारत', 'फ्रांस'], answer: 1, exp: 'Did You Know? South Africa hosted the first-ever G20 summit on African soil in 2025.', exp_bn: 'জানেন কি? দক্ষিণ আফ্রিকা আফ্রিকা মহাদেশে প্রথম জি-২০ সম্মেলন আয়োজন করেছিল।', exp_hi: 'क्या आप जानते हैं? दक्षिण अफ्रीका ने अफ्रीकी महाद्वीप पर पहला G20 शिखर सम्मेलन आयोजित किया।' },
      { id: 'ca26_06', q: 'Which country holds the G20 Presidency in 2026?', q_bn: '২০২৬ সালে জি-২০ (G20)-এর সভাপতিত্ব কোন দেশ করছে?', q_hi: '2026 में G20 की अध्यक्षता कौन सा देश कर रहा है?', options: ['United States', 'Germany', 'Japan', 'Australia'], options_bn: ['যুক্তরাষ্ট্র (USA)', 'জার্মানি', 'জাপান', 'অস্ট্রেলিয়া'], options_hi: ['संयुक्त राज्य अमेरिका', 'जर्मनी', 'जापान', 'ऑस्ट्रेलिया'], answer: 0, exp: 'Did You Know? The G20 Presidency rotates annually among member economies.', exp_bn: 'জানেন কি? জি-২০ সভাপতিত্ব প্রতি বছর সদস্য দেশগুলোর মধ্যে আবর্তিত হয়।', exp_hi: 'क्या आप जानते हैं? G20 की अध्यक्षता प्रतिवर्ष सदस्य देशों के बीच बदलती रहती है।' },
      { id: 'ca26_07', q: 'What does India’s DPI (Digital Public Infrastructure) flagship payment system stand for?', q_bn: 'ভারতের জনপ্রিয় ডিজিটাল পেমেন্ট ব্যবস্থা UPI-এর পূর্ণরূপ কী?', q_hi: 'भारत की लोकप्रिय भुगतान प्रणाली UPI का पूरा नाम क्या है?', options: ['Unified Payments Interface', 'Universal Pay India', 'Ultra Payment ID', 'United Postal Index'], options_bn: ['ইউনিফায়েড পেমেন্টস ইন্টারফেস', 'ইউনিভার্সাল পে ইন্ডিয়া', 'আল্ট্রা পেমেন্ট আইডি', 'ইউনাইটেড পোস্টাল ইনডেক্স'], options_hi: ['यूनिफाइड पेमेंट्स इंटरफेस', 'यूनिवर्सल पे इंडिया', 'अल्ट्रा पेमेंट आईडी', 'यूनाइटेड पोस्टल इंडेक्स'], answer: 0, exp: 'Did You Know? UPI processes billions of instant mobile payments every single month.', exp_bn: 'জানেন কি? UPI প্রতি মাসে কোটি কোটি তাৎক্ষণিক ডিজিটাল লেনদেন সম্পন্ন করে।', exp_hi: 'क्या आप जानते हैं? UPI हर महीने अरबों त्वरित मोबाइल भुगतान संसाधित करता है।' },
      { id: 'ca26_08', q: 'Which renewable energy source leads India’s rapid clean-power growth?', q_bn: 'ভারতের দ্রুত বর্ধনশীল পরিচ্ছন্ন শক্তির শীর্ষ উৎস কোনটি?', q_hi: 'भारत में तेज़ी से बढ़ती स्वच्छ ऊर्जा का प्रमुख स्रोत कौन सा है?', options: ['Solar Power', 'Coal', 'Tidal Gas', 'Peat'], options_bn: ['সৌর শক্তি (Solar Power)', 'কয়লা', 'জোয়ার গ্যাস', 'পিট'], options_hi: ['सौर ऊर्जा', 'कोयला', 'ज्वारीय गैस', 'पीट'], answer: 0, exp: 'Did You Know? India aims for 500 GW of non-fossil power capacity by 2030.', exp_bn: 'জানেন কি? ২০৩০ সালের মধ্যে ভারত ৫০০ গিগাওয়াট অ-জীবাশ্ম শক্তির লক্ষ্য রেখেছে।', exp_hi: 'क्या आप जानते हैं? भारत ने 2030 तक 500 गीगावाट गैर-जीवाश्म ऊर्जा का लक्ष्य रखा है।' },
      { id: 'ca26_09', q: 'Which country hosts the 2026 Commonwealth Games?', q_bn: '২০২৬ কমনওয়েলথ গেমস কোন শহর আয়োজন করছে?', q_hi: '2026 राष्ट्रमंडल खेल किस शहर में आयोजित किए जा रहे हैं?', options: ['London', 'Glasgow', 'Mumbai', 'Sydney'], options_bn: ['লন্ডন', 'গ্লাসগো', 'মুম্বই', 'সিডনি'], options_hi: ['लंदन', 'ग्लासगो', 'मुंबई', 'सिडनी'], answer: 1, exp: 'Did You Know? Glasgow, Scotland stepped in to host a streamlined 2026 Commonwealth Games.', exp_bn: 'জানেন কি? স্কটল্যান্ডের গ্লাসগো ২০২৬ কমনওয়েলথ গেমস আয়োজন করছে।', exp_hi: 'क्या आप जानते हैं? स्कॉटलैंड का ग्लासगो 2026 राष्ट्रमंडल खेलों की मेज़बानी कर रहा है।' },
      { id: 'ca26_10', q: 'Which mission placed India on the lunar South Pole region in 2023, inspiring follow-on lunar missions?', q_bn: 'কোন ভারতীয় মিশন চাঁদের দক্ষিণ মেরু অঞ্চলে সফল অবতরণ করে ইতিহাস গড়েছে?', q_hi: 'किस भारतीय मिशन ने चंद्रमा के दक्षिणी ध्रुव क्षेत्र में सफल लैंडिंग की?', options: ['Chandrayaan-1', 'Chandrayaan-2', 'Chandrayaan-3', 'Astrosat'], options_bn: ['চন্দ্রযান-১', 'চন্দ্রযান-২', 'চন্দ্রযান-৩', 'অ্যাস্ট্রোস্যাট'], options_hi: ['चंद्रयान-1', 'चंद्रयान-2', 'चंद्रयान-3', 'एस्ट्रोसैट'], answer: 2, exp: 'Did You Know? Vikram lander touched down on August 23, now celebrated as National Space Day in India.', exp_bn: 'জানেন কি? ২৩ আগস্ট ভারতে জাতীয় মহাকাশ দিবস হিসেবে পালিত হয়।', exp_hi: 'क्या आप जानते हैं? भारत में 23 अगस्त को राष्ट्रीय अंतरिक्ष दिवस के रूप में मनाया जाता है।' },
      { id: 'ca26_11', q: 'What is the full form of COP in UN Climate Summits?', q_bn: 'জাতিসংঘের জলবায়ু সম্মেলনে "COP"-এর পূর্ণরূপ কী?', q_hi: 'संयुक्त राष्ट्र जलवायु शिखर सम्मेलन में "COP" का पूर्ण रूप क्या है?', options: ['Conference of the Parties', 'Committee on Pollution', 'Council of Planets', 'Climate Office Plan'], options_bn: ['কনফারেন্স অফ দ্য পার্টিজ', 'কমিটি অন পলিউশন', 'কাউন্সিল অফ প্ল্যানেটস', 'ক্লাইমেট অফিস প্ল্যান'], options_hi: ['कॉन्फ्रेंस ऑफ द पार्टीज', 'कमेटी ऑन पॉल्यूशन', 'काउंसिल ऑफ प्लैनेट्स', 'क्लाइमेट ऑफिस प्लान'], answer: 0, exp: 'Did You Know? Countries meet annually at COP to track global climate action targets.', exp_bn: 'জানেন কি? জলবায়ু পরিবর্তনের বিরুদ্ধে বিশ্ব নেতারা প্রতি বছর COP-এ মিলিত হন।', exp_hi: 'क्या आप जानते हैं? जलवायु कार्रवाई के लक्ष्यों पर देश हर साल COP में चर्चा करते हैं।' },
      { id: 'ca26_12', q: 'Which solar observatory satellite did ISRO launch to study the Sun?', q_bn: 'সূর্যকে পর্যবেক্ষণের জন্য ইসরো (ISRO) কোন মহাকাশযান পাঠিয়েছে?', q_hi: 'सूर्य के अध्ययन के लिए इसरो ने कौन सा उपग्रह लॉन्च किया?', options: ['Aditya-L1', 'Surya-X', 'Bhaskara-3', 'Kalam-1'], options_bn: ['আদিত্য-L1', 'সূর্য-X', 'ভাস্কর-৩', 'কালাম-১'], options_hi: ['आदित्य-L1', 'सूर्य-X', 'भास्कर-3', 'कलाम-1'], answer: 0, exp: 'Did You Know? Aditya-L1 orbits Lagrange Point 1, ~1.5 million km from Earth.', exp_bn: 'জানেন কি? আদিত্য-L1 পৃথিবী থেকে প্রায় ১৫ লক্ষ কিমি দূরে L1 বিন্দুতে অবস্থিত।', exp_hi: 'क्या आप जानते हैं? आदित्य-L1 पृथ्वी से लगभग 15 लाख किमी दूर L1 बिंदु पर स्थित है।' },
      { id: 'ca26_13', q: 'Which global organization maintains the World Heritage Sites list?', q_bn: 'কোন আন্তর্জাতিক সংস্থা "বিশ্ব ঐতিহ্যবাহী স্থান" (World Heritage Sites) তালিকা তৈরি করে?', q_hi: 'कौन सा वैश्विक संगठन विश्व धरोहर स्थलों की सूची जारी करता है?', options: ['WHO', 'UNESCO', 'IMF', 'NATO'], options_bn: ['WHO', 'UNESCO', 'IMF', 'NATO'], options_hi: ['WHO', 'UNESCO', 'IMF', 'NATO'], answer: 1, exp: 'Did You Know? India has over 40 UNESCO World Heritage Sites including Santiniketan and the Taj Mahal.', exp_bn: 'জানেন কি? শান্তিনিকেতন ও তাজমহলসহ ভারতে ৪০টির বেশি ইউনেস্কো ঐতিহ্যবাহী স্থান রয়েছে।', exp_hi: 'क्या आप जानते हैं? भारत में ताजमहल और शांतिनिकेतन सहित 40 से अधिक यूनेस्को स्थल हैं।' },
      { id: 'ca26_14', q: 'Which AI safety metric checks whether a model hallucinates false facts?', q_bn: 'AI মডেল ভুল তথ্য তৈরি করছে কি না তা যাচাই করতে কী পরীক্ষা করা হয়?', q_hi: 'AI मॉडल गलत तथ्य न बनाए, इसके लिए किसकी जांच की जाती है?', options: ['Factuality / Grounding', 'Pixel Density', 'Disk Speed', 'Font Weight'], options_bn: ['ফ্যাকচুয়ালিটি / গ্রাউন্ডিং', 'পিক্সেল ডেনসিটি', 'ডিস্ক স্পিড', 'ফন্ট ওয়েট'], options_hi: ['तथ्यात्मकता / ग्राउंडिंग', 'पिक्सेल घनत्व', 'डिस्क गति', 'फ़ॉन्ट आकार'], answer: 0, exp: 'Did You Know? Grounding connects AI answers to verified sources to reduce errors.', exp_bn: 'জানেন কি? গ্রাউন্ডিং যাচাইকৃত তথ্যের মাধ্যমে AI-এর ভুল কমিয়ে দেয়।', exp_hi: 'क्या आप जानते हैं? ग्राउंडिंग AI के उत्तरों को प्रमाणित स्रोतों से जोड़ती है।' },
      { id: 'ca26_15', q: 'Where is the headquarters of the International Solar Alliance (ISA)?', q_bn: 'আন্তর্জাতিক সৌর জোট (ISA)-এর সদর দপ্তর কোথায়?', q_hi: 'अंतर्राष्ट्रीय सौर गठबंधन (ISA) का मुख्यालय कहाँ है?', options: ['Paris', 'Gurugram, India', 'Geneva', 'Nairobi'], options_bn: ['প্যারিস', 'গুরুগ্রাম, ভারত', 'জেনেভা', 'নাইরোবি'], options_hi: ['पेरिस', 'गुरुग्राम, भारत', 'जिनेवा', 'नैरोबी'], answer: 1, exp: 'Did You Know? ISA is the first treaty-based global organization headquartered in India.', exp_bn: 'জানেন কি? ভারতের গুরুগ্রামে অবস্থিত ISA প্রথম আন্তর্জাতিক চুক্তিভিত্তিক সংস্থা।', exp_hi: 'क्या आप जानते हैं? गुरुग्राम में स्थित ISA भारत में मुख्यालय वाला पहला अंतर्राष्ट्रीय संगठन है।' }
    ],

    india_polity: [
      { id: 'ip_01', q: 'Which Article of the Indian Constitution guarantees Right to Equality?', q_bn: 'ভারতীয় সংবিধানের কোন অনুচ্ছেদে সমতার অধিকারের নিশ্চয়তা দেওয়া হয়েছে?', q_hi: 'भारतीय संविधान का कौन सा अनुच्छेद समानता के अधिकार की गारंटी देता है?', options: ['Article 14', 'Article 19', 'Article 21', 'Article 32'], options_bn: ['অনুচ্ছেদ ১৪', 'অনুচ্ছেদ ১৯', 'অনুচ্ছেদ ২১', 'অনুচ্ছেদ ৩২'], options_hi: ['अनुच्छेद 14', 'अनुच्छेद 19', 'अनुच्छेद 21', 'अनुच्छेद 32'], answer: 0, exp: 'Did You Know? Article 14 ensures equality before the law for every person in India.', exp_bn: 'জানেন কি? অনুচ্ছেদ ১৪ অনুযায়ী আইনের চোখে সবাই সমান।', exp_hi: 'क्या आप जानते हैं? अनुच्छेद 14 कानून के समक्ष सभी नागरिकों को समानता देता है।' },
      { id: 'ip_02', q: 'Who is known as the "Iron Man of India"?', q_bn: '"ভারতের লৌহমানব" নামে কে পরিচিত?', q_hi: '"भारत के लौह पुरुष" के रूप में किसे जाना जाता है?', options: ['Mahatma Gandhi', 'Sardar Vallabhbhai Patel', 'Bhagat Singh', 'Dr. Rajendra Prasad'], options_bn: ['মহাত্মা গান্ধী', 'সর্দার বল্লভভাই প্যাটেল', 'ভগৎ সিং', 'ডঃ রাজেন্দ্র প্রসাদ'], options_hi: ['महात्मा गांधी', 'सरदार वल्लभभाई पटेल', 'भगत सिंह', 'डॉ. राजेंद्र प्रसाद'], answer: 1, exp: 'Did You Know? Sardar Patel united over 560 princely states into modern India.', exp_bn: 'জানেন কি? সর্দার প্যাটেল ৫৬০টির বেশি দেশীয় রাজ্যকে ভারতের সাথে যুক্ত করেছিলেন।', exp_hi: 'क्या आप जानते हैं? सरदार पटेल ने 560 से अधिक रियासतों का भारत में एकीकरण किया।' },
      { id: 'ip_03', q: 'Which is the longest river flowing entirely within India?', q_bn: 'ভারতের দীর্ঘতম নদী কোনটি?', q_hi: 'भारत की सबसे लंबी नदी कौन सी है?', options: ['Yamuna', 'Ganga', 'Godavari', 'Kaveri'], options_bn: ['যমুনা', 'গঙ্গা', 'গোদাবরী', 'কাবেরী'], options_hi: ['यमुना', 'गंगा', 'गोदावरी', 'कावेरी'], answer: 1, exp: 'Did You Know? The Ganga flows about 2,525 km from Gangotri to the Bay of Bengal.', exp_bn: 'জানেন কি? গঙ্গা নদী গঙ্গোত্রী থেকে বঙ্গোপসাগর পর্যন্ত প্রায় ২,৫২৫ কিমি প্রবাহিত।', exp_hi: 'क्या आप जानते हैं? गंगा नदी लगभग 2,525 किमी की यात्रा कर बंगाल की खाड़ी में मिलती है।' },
      { id: 'ip_04', q: 'Which Article did Dr. B.R. Ambedkar call the "Heart and Soul" of the Constitution?', q_bn: 'ডঃ বি.আর. আম্বেদকর কোন অনুচ্ছেদকে সংবিধানের "হৃদয় ও আত্মা" বলেছিলেন?', q_hi: 'डॉ. बी.आर. अंबेडकर ने किस अनुच्छेद को संविधान का "हृदय और आत्मा" कहा?', options: ['Article 14', 'Article 21', 'Article 32', 'Article 51A'], options_bn: ['অনুচ্ছেদ ১৪', 'অনুচ্ছেদ ২১', 'অনুচ্ছেদ ৩২', 'অনুচ্ছেদ ৫১A'], options_hi: ['अनुच्छेद 14', 'अनुच्छेद 21', 'अनुच्छेद 32', 'अनुच्छेद 51A'], answer: 2, exp: 'Did You Know? Article 32 lets citizens move the Supreme Court to protect Fundamental Rights.', exp_bn: 'জানেন কি? অনুচ্ছেদ ৩২-এর মাধ্যমে নাগরিকরা সরাসরি সুপ্রিম কোর্টে আবেদন করতে পারেন।', exp_hi: 'क्या आप जानते हैं? अनुच्छेद 32 मौलिक अधिकारों की रक्षा के लिए सर्वोच्च न्यायालय जाने का अधिकार देता है।' },
      { id: 'ip_05', q: 'What is the Upper House of the Indian Parliament called?', q_bn: 'ভারতীয় সংসদের উচ্চকক্ষের নাম কী?', q_hi: 'भारतीय संसद के उच्च सदन को क्या कहा जाता है?', options: ['Lok Sabha', 'Rajya Sabha', 'Vidhan Sabha', 'Gram Sabha'], options_bn: ['লোকসভা', 'রাজ্যসভা', 'বিধানসভা', 'গ্রামসভা'], options_hi: ['लोकसभा', 'राज्यसभा', 'विधानसभा', 'ग्रामसभा'], answer: 1, exp: 'Did You Know? Rajya Sabha is a permanent house — one-third of its members retire every 2 years.', exp_bn: 'জানেন কি? রাজ্যসভা একটি স্থায়ী কক্ষ, যা কখনোই পুরোপুরি ভেঙে যায় না।', exp_hi: 'क्या आप जानते हैं? राज्यसभा एक स्थायी सदन है, जिसे भंग नहीं किया जा सकता।' },
      { id: 'ip_06', q: 'Which Indian state has the longest coastline?', q_bn: 'ভারতের কোন রাজ্যের উপকূলরেখা সবচেয়ে দীর্ঘ?', q_hi: 'भारत के किस राज्य की तटरेखा सबसे लंबी है?', options: ['Kerala', 'Tamil Nadu', 'Gujarat', 'Maharashtra'], options_bn: ['কেরালা', 'তামিলনাড়ু', 'গুজরাট', 'মহারাষ্ট্র'], options_hi: ['केरल', 'तमिलनाडु', 'गुजरात', 'महाराष्ट्र'], answer: 2, exp: 'Did You Know? Gujarat’s coastline stretches roughly 1,600 km along the Arabian Sea.', exp_bn: 'জানেন কি? গুজরাটের উপকূলরেখা প্রায় ১,৬০০ কিমি দীর্ঘ।', exp_hi: 'क्या आप जानते हैं? गुजरात की तटरेखा लगभग 1,600 किमी लंबी है।' },
      { id: 'ip_07', q: 'When was the Constitution of India adopted?', q_bn: 'ভারতীয় সংবিধান কবে গৃহীত হয়েছিল?', q_hi: 'भारतीय संविधान को कब अपनाया गया था?', options: ['15 Aug 1947', '26 Nov 1949', '26 Jan 1950', '2 Oct 1948'], options_bn: ['১৫ আগস্ট ১৯৪৭', '২৬ নভেম্বর ১৯৪৯', '২৬ জানুয়ারি ১৯৫০', '২ অক্টোবর ১৯৪৮'], options_hi: ['15 अगस्त 1947', '26 नवंबर 1949', '26 जनवरी 1950', '2 अक्टूबर 1948'], answer: 1, exp: 'Did You Know? It was adopted on 26 Nov 1949 (Constitution Day) and enforced on 26 Jan 1950.', exp_bn: 'জানেন কি? ২৬ নভেম্বর ১৯৪৯ গৃহীত হয় এবং ২৬ জানুয়ারি ১৯৫০ কার্যকর হয়।', exp_hi: 'क्या आप जानते हैं? 26 नवंबर को संविधान दिवस और 26 जनवरी को गणतंत्र दिवस मनाया जाता है।' },
      { id: 'ip_08', q: 'Who founded the Maurya Empire in ancient India?', q_bn: 'প্রাচীন ভারতে মৌর্য সাম্রাজ্যের প্রতিষ্ঠাতা কে ছিলেন?', q_hi: 'प्राचीन भारत में मौर्य साम्राज्य की स्थापना किसने की?', options: ['Ashoka', 'Chandragupta Maurya', 'Harshavardhana', 'Samudragupta'], options_bn: ['অশোক', 'চন্দ্রগুপ্ত মৌর্য', 'হর্ষবর্ধন', 'সমুদ্রগুপ্ত'], options_hi: ['अशोक', 'चंद्रगुप्त मौर्य', 'हर्षवर्धन', 'समुद्रगुप्त'], answer: 1, exp: 'Did You Know? Chandragupta Maurya founded the empire in 321 BCE guided by Chanakya.', exp_bn: 'জানেন কি? চাণক্যের সহায়তায় চন্দ্রগুপ্ত মৌর্য খ্রিস্টপূর্ব ৩২১ সালে সাম্রাজ্য গড়ে তোলেন।', exp_hi: 'क्या आप जानते हैं? चाणक्य के मार्गदर्शन में चंद्रगुप्त मौर्य ने 321 ईसा पूर्व में स्थापना की।' },
      { id: 'ip_09', q: 'Which pass connects Srinagar to Leh in the Himalayas?', q_bn: 'হিমালয়ের কোন গিরিপথ শ্রীনগর ও লেহ-কে যুক্ত করে?', q_hi: 'कौन सा दर्रा श्रीनगर को लेह से जोड़ता है?', options: ['Nathu La', 'Zoji La', 'Khyber Pass', 'Palghat'], options_bn: ['নাথু লা', 'জোজি লা', 'খাইবার পাস', 'পালঘাট'], options_hi: ['नाथू ला', 'ज़ोजी ला', 'खैबर दर्रा', 'पालघाट'], answer: 1, exp: 'Did You Know? Zoji La lies at an altitude of about 3,528 meters in Ladakh.', exp_bn: 'জানেন কি? জোজি লা গিরিপথটি সমুদ্রপৃষ্ঠ থেকে প্রায় ৩,৫২৮ মিটার উঁচুতে অবস্থিত।', exp_hi: 'क्या आप जानते हैं? ज़ोजी ला दर्रा लगभग 3,528 मीटर की ऊंचाई पर स्थित है।' },
      { id: 'ip_10', q: 'What is the minimum age to contest a Lok Sabha election in India?', q_bn: 'ভারতে লোকসভা নির্বাচনে প্রতিদ্বন্দ্বিতার ন্যূনতম বয়স কত?', q_hi: 'भारत में लोकसभा चुनाव लड़ने की न्यूनतम आयु कितनी है?', options: ['18 years', '21 years', '25 years', '30 years'], options_bn: ['১৮ বছর', '২১ বছর', '২৫ বছর', '৩০ বছর'], options_hi: ['18 वर्ष', '21 वर्ष', '25 वर्ष', '30 वर्ष'], answer: 2, exp: 'Did You Know? Voting starts at 18, Lok Sabha at 25, and Rajya Sabha at 30 years.', exp_bn: 'জানেন কি? ভোট ১৮ বছরে, লোকসভা ২৫ বছরে ও রাজ্যসভা ৩০ বছরে।', exp_hi: 'क्या आप जानते हैं? मतदान 18 वर्ष, लोकसभा 25 वर्ष और राज्यसभा 30 वर्ष की आयु में।' },
      { id: 'ip_11', q: 'Which movement was launched by Mahatma Gandhi in August 1942?', q_bn: '১৯৪২ সালের আগস্টে মহাত্মা গান্ধী কোন আন্দোলন শুরু করেন?', q_hi: 'अगस्त 1942 में महात्मा गांधी ने कौन सा आंदोलन शुरू किया?', options: ['Non-Cooperation', 'Quit India Movement', 'Swadeshi', 'Champaran'], options_bn: ['অসহযোগ আন্দোলন', 'ভারত ছাড়ো আন্দোলন', 'স্বদেশী', 'চম্পারণ'], options_hi: ['असहयोग आंदोलन', 'भारत छोड़ो आंदोलन', 'स्वदेशी', 'चंपारण'], answer: 1, exp: 'Did You Know? Gandhiji gave the historic call "Do or Die" during Quit India 1942.', exp_bn: 'জানেন কি? ভারত ছাড়ো আন্দোলনে গান্ধীজি "করেঙ্গে ইয়া মরেঙ্গে" ডাক দেন।', exp_hi: 'क्या आप जानते हैं? इस आंदोलन में गांधीजी ने "करो या मरो" का नारा दिया।' },
      { id: 'ip_12', q: 'Which river is known as the "Sorrow of Bihar"?', q_bn: 'কোন নদীকে "বিহারের দুঃখ" বলা হয়?', q_hi: 'किस नदी को "बिहार का शोक" कहा जाता है?', options: ['Son', 'Kosi', 'Damodar', 'Gomti'], options_bn: ['শোন', 'কোশী', 'দামোদর', 'গোমতী'], options_hi: ['सोन', 'कोसी', 'दामोदर', 'गोमती'], answer: 1, exp: 'Did You Know? The Kosi River frequently shifts its course, causing seasonal floods.', exp_bn: 'জানেন কি? কোশী নদী বারবার গতিপথ পরিবর্তন করায় বিহারে বন্যা দেখা দেয়।', exp_hi: 'क्या आप जानते हैं? कोसी नदी बार-बार अपना रास्ता बदलने के कारण बाढ़ लाती है।' }
    ],

    science_space: [
      { id: 'ss_01', q: 'What is the SI unit of electric current?', q_bn: 'তড়িৎ প্রবাহের SI একক কী?', q_hi: 'विद्युत धारा का SI मात्रक क्या है?', options: ['Volt', 'Ohm', 'Ampere', 'Watt'], options_bn: ['ভোল্ট', 'ওহম', 'অ্যাম্পিয়ার', 'ওয়াট'], options_hi: ['वोल्ट', 'ओम', 'एम्पीयर', 'वाट'], answer: 2, exp: 'Did You Know? The Ampere is named after French physicist André-Marie Ampère.', exp_bn: 'জানেন কি? ফরাসি বিজ্ঞানী অ্যাম্পিয়ারের নামানুসারে এই একক রাখা হয়েছে।', exp_hi: 'क्या आप जानते हैं? एम्पीयर नाम फ्रांसीसी वैज्ञानिक आंद्रे-मैरी एम्पीयर के नाम पर है।' },
      { id: 'ss_02', q: 'Which planet has the largest number of known moons in our Solar System?', q_bn: 'সৌরজগতের কোন গ্রহের সর্বাধিক উপগ্রহ রয়েছে?', q_hi: 'सौरमंडल में सबसे अधिक चंद्रमा वाला ग्रह कौन सा है?', options: ['Jupiter', 'Saturn', 'Uranus', 'Neptune'], options_bn: ['বৃহস্পতি', 'শনি', 'ইউরেনাস', 'নেপচুন'], options_hi: ['बृहस्पति', 'शनि', 'यूरेनस', 'नेपच्यून'], answer: 1, exp: 'Did You Know? Saturn leads with over 140 confirmed moons, including giant Titan.', exp_bn: 'জানেন কি? টাইটানসহ শনি গ্রহের ১৪০টিরও বেশি উপগ্রহ আবিষ্কৃত হয়েছে।', exp_hi: 'क्या आप जानते हैं? शनि के 140 से अधिक ज्ञात उपग्रह हैं, जिनमें टाइटन प्रमुख है।' },
      { id: 'ss_03', q: 'Which part of the human brain controls balance and posture?', q_bn: 'মানব মস্তিষ্কের কোন অংশ দেহের ভারসাম্য রক্ষা করে?', q_hi: 'मानव मस्तिष्क का कौन सा भाग शरीर का संतुलन नियंत्रित करता है?', options: ['Cerebrum', 'Cerebellum', 'Medulla', 'Thalamus'], options_bn: ['সেরিব্রাম', 'সেরিবেলাম', 'মেডুলা', 'থ্যালামাস'], options_hi: ['सेरिब्रम', 'सेरिबेलम', 'मेडुला', 'थैलेमस'], answer: 1, exp: 'Did You Know? The cerebellum sits at the back of the head and coordinates smooth movement.', exp_bn: 'জানেন কি? সেরিবেলাম হাঁটা, দৌড়ানো ও ভারসাম্য রক্ষায় সাহায্য করে।', exp_hi: 'क्या आप जानते हैं? सेरिबेलम चलने और संतुलन बनाने में मदद करता है।' },
      { id: 'ss_04', q: 'What is the full form of ISRO?', q_bn: 'ISRO-এর পূর্ণরূপ কী?', q_hi: 'ISRO का पूर्ण रूप क्या है?', options: ['Indian Space Research Organisation', 'International Space Rocket Office', 'India Satellite Radar Order', 'Integrated Space Rail Org'], options_bn: ['ইন্ডিয়ান স্পেস রিসার্চ অর্গানাইজেশন', 'ইন্টারন্যাশনাল স্পেস রকেট অফিস', 'ইন্ডিয়া স্যাটেলাইট রাডার অর্ডার', 'ইন্টিগ্রেটেড স্পেস রেল অর্গ'], options_hi: ['भारतीय अंतरिक्ष अनुसंधान संगठन', 'अंतर्राष्ट्रीय अंतरिक्ष रॉकेट कार्यालय', 'इंडिया सैटेलाइट रडार ऑर्डर', 'इंटीग्रेटेड स्पेस रेल ऑर्ग'], answer: 0, exp: 'Did You Know? ISRO was founded in 1969 with headquarters in Bengaluru.', exp_bn: 'জানেন কি? ইসরো ১৯৬৯ সালে প্রতিষ্ঠিত হয়; এর সদর দপ্তর বেঙ্গালুরুতে।', exp_hi: 'क्या आप जानते हैं? इसरो की स्थापना 1969 में हुई थी और इसका मुख्यालय बेंगलुरु में है।' },
      { id: 'ss_05', q: 'Which powerful space telescope succeeded Hubble to observe deep galaxies?', q_bn: 'হাবল টেলিস্কোপের পর কোন শক্তিশালী টেলিস্কোপ গভীর মহাকাশ পর্যবেক্ষণ করছে?', q_hi: 'हबल के बाद कौन सी शक्तिशाली दूरबीन गहरे अंतरिक्ष का अध्ययन कर रही है?', options: ['Kepler', 'James Webb (JWST)', 'Voyager', 'Pioneer'], options_bn: ['কেপলার', 'জেমস ওয়েব (JWST)', 'ভয়েজার', 'পায়োনিয়ার'], options_hi: ['केपलर', 'जेम्स वेब (JWST)', 'वोयाजर', 'पायनियर'], answer: 1, exp: 'Did You Know? James Webb uses gold-coated hexagonal mirrors to capture infrared light.', exp_bn: 'জানেন কি? জেমস ওয়েব টেলিস্কোপে সোনার প্রলেপ দেওয়া ষড়ভুজাকার আয়না রয়েছে।', exp_hi: 'क्या आप जानते हैं? जेम्स वेब दूरबीन में सोने की परत चढ़े दर्पण लगे हैं।' },
      { id: 'ss_06', q: 'What is the basic unit of a quantum computer called?', q_bn: 'কোয়ান্টাম কম্পিউটারের মৌলিক একককে কী বলা হয়?', q_hi: 'क्वांटम कंप्यूटर की मूल इकाई क्या कहलाती है?', options: ['Bit', 'Byte', 'Qubit', 'Pixel'], options_bn: ['বিট', 'বাইট', 'কিউবিট (Qubit)', 'পিক্সেল'], options_hi: ['बिट', 'बाइट', 'क्यूबिट (Qubit)', 'पिक्सेल'], answer: 2, exp: 'Did You Know? A qubit can represent 0 and 1 at the same time via superposition.', exp_bn: 'জানেন কি? সুপারপজিশনের কারণে একটি কিউবিট একসাথে ০ ও ১ হতে পারে।', exp_hi: 'क्या आप जानते हैं? सुपरपोज़िशन से क्यूबिट एक साथ 0 और 1 दोनों अवस्था में रह सकता है।' },
      { id: 'ss_07', q: 'Which gas is commonly known as "Laughing Gas"?', q_bn: 'কোন গ্যাস "লাফিং গ্যাস" নামে পরিচিত?', q_hi: 'किस गैस को "लाफिंग गैस" कहा जाता है?', options: ['Methane', 'Nitrous Oxide', 'Carbon Monoxide', 'Helium'], options_bn: ['মিথেন', 'নাইট্রাস অক্সাইড', 'কার্বন মনোক্সাইড', 'হিলিয়াম'], options_hi: ['मीथेन', 'नाइट्रस ऑक्साइड', 'कार्बन मोनोऑक्साइड', 'हीलियम'], answer: 1, exp: 'Did You Know? Nitrous oxide (N₂O) is safely used by dentists for mild sedation.', exp_bn: 'জানেন কি? নাইট্রাস অক্সাইড (N₂O) দন্ত চিকিৎসায় ব্যবহৃত হয়।', exp_hi: 'क्या आप जानते हैं? नाइट्रस ऑक्साइड (N₂O) का उपयोग दंत चिकित्सा में भी होता है।' },
      { id: 'ss_08', q: 'Which acid is found naturally in lemons and oranges?', q_bn: 'লেবু ও কমলালেবুতে কোন অ্যাসিড থাকে?', q_hi: 'नींबू और संतरे में कौन सा अम्ल पाया जाता है?', options: ['Lactic Acid', 'Citric Acid', 'Formic Acid', 'Acetic Acid'], options_bn: ['ল্যাকটিক অ্যাসিড', 'সাইট্রিক অ্যাসিড', 'ফর্মিক অ্যাসিড', 'অ্যাসিটিক অ্যাসিড'], options_hi: ['लैक्टिक अम्ल', 'सिट्रिक अम्ल', 'फॉर्मिक अम्ल', 'एसिटिक अम्ल'], answer: 1, exp: 'Did You Know? Citric acid gives citrus fruits their bright tangy taste.', exp_bn: 'জানেন কি? সাইট্রিক অ্যাসিডের কারণেই লেবু টক স্বাদের হয়।', exp_hi: 'क्या आप जानते हैं? सिट्रिक अम्ल के कारण ही नींबू और संतरा खट्टे होते हैं।' },
      { id: 'ss_09', q: 'Which rocket is known as ISRO’s "Bahubali" heavy-lift launcher?', q_bn: 'ইসরোর কোন রকেটটিকে "বাহুবলী" হেভি-লিফট লঞ্চার বলা হয়?', q_hi: 'इसरो के किस रॉकेट को "बाहुबली" कहा जाता है?', options: ['PSLV', 'LVM3 (GSLV Mk-III)', 'SLV-3', 'SSLV'], options_bn: ['PSLV', 'LVM3 (GSLV Mk-III)', 'SLV-3', 'SSLV'], options_hi: ['PSLV', 'LVM3 (GSLV Mk-III)', 'SLV-3', 'SSLV'], answer: 1, exp: 'Did You Know? LVM3 launched Chandrayaan-3 and is rated for human Gaganyaan flights.', exp_bn: 'জানেন কি? LVM3 রকেটটি চন্দ্রযান-৩ উৎক্ষেপণ করেছিল।', exp_hi: 'क्या आप जानते हैं? LVM3 ने ही चंद्रयान-3 को अंतरिक्ष में लॉन्च किया था।' },
      { id: 'ss_10', q: 'What is the chemical symbol for Iron?', q_bn: 'লোহা (Iron)-এর রাসায়নিক সংকেত কী?', q_hi: 'लोहा (Iron) का रासायनिक प्रतीक क्या है?', options: ['Ir', 'Fe', 'In', 'I'], options_bn: ['Ir', 'Fe', 'In', 'I'], options_hi: ['Ir', 'Fe', 'In', 'I'], answer: 1, exp: 'Did You Know? "Fe" comes from the Latin word Ferrum meaning iron.', exp_bn: 'জানেন কি? লাতিন শব্দ Ferrum থেকে লোহার সংকেত Fe এসেছে।', exp_hi: 'क्या आप जानते हैं? लैटिन शब्द Ferrum से लोहे का प्रतीक Fe लिया गया है।' }
    ],

    reasoning: [
      { id: 'rs_01', q: 'Book is to Reading as Fork is to ... ?', q_bn: 'বই : পড়া :: কাঁটাচামচ : ?', q_hi: 'किताब : पढ़ना :: कांटा : ?', options: ['Drawing', 'Eating', 'Sleeping', 'Running'], options_bn: ['আঁকা', 'খাওয়া', 'ঘুমানো', 'দৌড়ানো'], options_hi: ['चित्रकारी', 'खाना', 'सोना', 'दौड़ना'], answer: 1, exp: 'Did You Know? Analogies test how two pairs share the same tool-to-action relationship.', exp_bn: 'জানেন কি? বই দিয়ে পড়া হয়, আর কাঁটাচামচ দিয়ে খাওয়া হয়।', exp_hi: 'क्या आप जानते हैं? जिस प्रकार किताब पढ़ने के लिए है, उसी प्रकार कांटा खाने के लिए है।' },
      { id: 'rs_02', q: 'Find the odd one out: Apple, Mango, Carrot, Banana', q_bn: 'কোনটি আলাদা: আপেল, আম, গাজর, কলা', q_hi: 'भिन्न चुनें: सेब, आम, गाजर, केला', options: ['Apple', 'Mango', 'Carrot', 'Banana'], options_bn: ['আপেল', 'আম', 'গাজর', 'কলা'], options_hi: ['सेब', 'आम', 'गाजर', 'केला'], answer: 2, exp: 'Did You Know? Carrot is a root vegetable, while the other three are fruits.', exp_bn: 'জানেন কি? গাজর একটি সবজি, বাকি তিনটি ফল।', exp_hi: 'क्या आप जानते हैं? गाजर सब्ज़ी है, जबकि बाकी तीन फल हैं।' },
      { id: 'rs_03', q: 'If CAT = 3120, what is the alphabetical code for DOG?', q_bn: 'যদি CAT = 3120 হয়, তবে DOG-এর কোড কী?', q_hi: 'यदि CAT = 3120 है, तो DOG का कोड क्या होगा?', options: ['4157', '4147', '4167', '3157'], options_bn: ['4157', '4147', '4167', '3157'], options_hi: ['4157', '4147', '4167', '3157'], answer: 0, exp: 'Did You Know? D=4, O=15, G=7 — placing them together gives 4157.', exp_bn: 'জানেন কি? D=৪, O=১৫, G=৭, তাই উত্তর ৪১৫৭।', exp_hi: 'क्या आप जानते हैं? D=4, O=15, G=7, इसलिए उत्तर 4157 है।' },
      { id: 'rs_04', q: 'A clock shows 3:00. What is the angle between the hour and minute hands?', q_bn: 'ঘড়িতে ৩:০০ বাজলে ঘণ্টা ও মিনিটের কাঁটার মধ্যে কোণ কত?', q_hi: 'घड़ी में 3:00 बजने पर घंटे और मिनट की सुई के बीच का कोण कितना होगा?', options: ['45°', '60°', '90°', '120°'], options_bn: ['৪৫°', '৬০°', '৯০°', '১২০°'], options_hi: ['45°', '60°', '90°', '120°'], answer: 2, exp: 'Did You Know? Each hour mark equals 30°, so 3 × 30° = 90° right angle.', exp_bn: 'জানেন কি? প্রতি ঘণ্টা ৩০°, তাই ৩ × ৩০° = ৯০° সমকোণ।', exp_hi: 'क्या आप जानते हैं? प्रत्येक घंटा 30° के बराबर होता है, इसलिए 3 × 30° = 90°।' },
      { id: 'rs_05', q: 'You face North, turn 90° right, then 180° around. Which direction do you face now?', q_bn: 'আপনি উত্তর দিকে মুখ করে আছেন। ডানদিকে ৯০° ঘুরে আবার ১৮০° ঘুরলে কোন দিকে মুখ থাকবে?', q_hi: 'आप उत्तर की ओर मुख करके खड़े हैं। 90° दाएं मुड़ें, फिर 180° मुड़ें। अब मुख किस दिशा में होगा?', options: ['North', 'East', 'West', 'South'], options_bn: ['উত্তর', 'পূর্ব', 'পশ্চিম', 'দক্ষিণ'], options_hi: ['उत्तर', 'पूर्व', 'पश्चिम', 'दक्षिण'], answer: 2, exp: 'Did You Know? North → right is East → opposite of East (180°) is West.', exp_bn: 'জানেন কি? উত্তরের ডানে পূর্ব, তার বিপরীতে ১৮০° হলো পশ্চিম।', exp_hi: 'क्या आप जानते हैं? उत्तर से दाएं पूर्व, और पूर्व के विपरीत पश्चिम है।' }
    ]
  };

  /* --------------------------------------------------------------------------
   * Dynamic Procedural Question Generators (UNLIMITED, Zero Server Cost)
   * -------------------------------------------------------------------------- */
  const WORD_POOL = [
    { word: 'PLANET', clue: 'Orbits around a star', bn: 'নক্ষত্রকে প্রদক্ষিণ করে', hi: 'तारे की परिक्रमा करता है' },
    { word: 'GALAXY', clue: 'Huge system of stars', bn: 'অগণিত নক্ষত্রের জগত', hi: 'तारों का विशाल समूह' },
    { word: 'ROCKET', clue: 'Flies satellites to space', bn: 'মহাকাশে যান পাঠায়', hi: 'अंतरिक्ष में जाने वाला यान' },
    { word: 'GARDEN', clue: 'Place with flowers and plants', bn: 'ফুল ও গাছের বাগান', hi: 'फूलों और पौधों की जगह' },
    { word: 'SCHOOL', clue: 'Place where students learn', bn: 'পড়াশোনার জায়গা', hi: 'पढ़ने की जगह' },
    { word: 'MARKET', clue: 'Where people buy goods', bn: 'কেনাকাটার জায়গা', hi: 'खरीदारी की जगह' },
    { word: 'SILVER', clue: 'Shiny grey precious metal', bn: 'চকচকে মূল্যবান ধাতু', hi: 'चमकदार धातु' },
    { word: 'BRIDGE', clue: 'Connects two riverbanks', bn: 'নদীর দুই পাড় জোড়ে', hi: 'दो किनारों को जोड़ता है' },
    { word: 'DOCTOR', clue: 'Treats sick patients', bn: 'রোগীদের চিকিৎসা করেন', hi: 'मरीज़ों का इलाज करते हैं' },
    { word: 'JUNGLE', clue: 'Dense forest with wild animals', bn: 'ঘন বনজঙ্গল', hi: 'घना जंगल' },
    { word: 'WINDOW', clue: 'Lets light into a room', bn: 'ঘরে আলো-বাতাস আনে', hi: 'कमरे में रोशनी लाती है' },
    { word: 'CAMERA', clue: 'Captures photographs', bn: 'ছবি তোলার যন্ত্র', hi: 'तस्वीर खींचने का यंत्र' },
    { word: 'MONKEY', clue: 'Clever animal that climbs trees', bn: 'গাছে চড়ে লাফানো প্রাণী', hi: 'पेड़ पर चढ़ने वाला जीव' },
    { word: 'ORANGE', clue: 'Citrus fruit rich in Vitamin C', bn: 'ভিটামিন সি যুক্ত ফল', hi: 'विटामिन सी से भरपूर फल' },
    { word: 'PENCIL', clue: 'Used to write and erase', bn: 'লেখার কাজে ব্যবহৃত', hi: 'लिखने के काम आती है' }
  ];

  const SYNONYMS = [
    { w: 'HAPPY', s: 'Joyful', d: ['Angry', 'Tiny', 'Slow'] },
    { w: 'BRAVE', s: 'Courageous', d: ['Timid', 'Lazy', 'Weak'] },
    { w: 'FAST', s: 'Rapid', d: ['Late', 'Quiet', 'Cold'] },
    { w: 'SMART', s: 'Clever', d: ['Dull', 'Heavy', 'Loud'] },
    { w: 'BEGIN', s: 'Start', d: ['Finish', 'Hide', 'Break'] },
    { w: 'HUGE', s: 'Enormous', d: ['Small', 'Empty', 'Thin'] },
    { w: 'SILENT', s: 'Quiet', d: ['Noisy', 'Bright', 'Fast'] },
    { w: 'KIND', s: 'Gentle', d: ['Cruel', 'Hard', 'Sour'] },
    { w: 'CLEAN', s: 'Spotless', d: ['Muddy', 'Old', 'Dry'] },
    { w: 'PROTECT', s: 'Guard', d: ['Forget', 'Drop', 'Harm'] }
  ];

  function genProceduralMath(level = 1, lang = 'en') {
    const type = rand(1, 8);
    const scale = Math.min(9, Math.max(1, Math.ceil(level / 2)));
    const seedId = `pm_${level}_${type}_${Date.now().toString(36)}_${rand(100, 9999)}`;
    const isBn = lang === 'bn';
    const isHi = lang === 'hi';

    if (type === 1) {
      const a = rand(4 * scale, 14 * scale), b = rand(3, 12), c = rand(5, 35);
      const ans = a * b + c;
      const { options, answer } = shuffleOptions(ans, [ans + b, ans - a, a * (b + c)]);
      return {
        id: seedId,
        q: isBn ? `সমাধান করো: ${a} × ${b} + ${c} = ?` : isHi ? `हल करें: ${a} × ${b} + ${c} = ?` : `Solve: ${a} × ${b} + ${c} = ?`,
        options, answer,
        exp: isBn ? `BODMAS অনুযায়ী ${a} × ${b} = ${a * b}, যোগ ${c} = ${ans}।` : isHi ? `BODMAS से ${a} × ${b} = ${a * b}, + ${c} = ${ans}.` : `Did You Know? Multiply first (${a} × ${b} = ${a * b}), then add ${c} = ${ans}.`
      };
    }
    if (type === 2) {
      const start = rand(2, 25), step = rand(3, 8 * scale);
      const seq = [start, start + step, start + step * 2, start + step * 3];
      const ans = start + step * 4;
      const { options, answer } = shuffleOptions(ans, [ans + step, ans - 2, ans + 1]);
      return {
        id: seedId,
        q: isBn ? `পরবর্তী সংখ্যাটি কী: ${seq.join(', ')}, ?` : isHi ? `अगली संख्या क्या है: ${seq.join(', ')}, ?` : `Next in series: ${seq.join(', ')}, ?`,
        options, answer,
        exp: isBn ? `প্রতিবার +${step} বাড়ছে, তাই উত্তর ${ans}।` : isHi ? `हर बार +${step} बढ़ रहा है, उत्तर ${ans}.` : `Did You Know? An arithmetic series adds +${step} each step → ${ans}.`
      };
    }
    if (type === 3) {
      const pct = pick([10, 15, 20, 25, 30, 40, 50]), base = rand(2, 16) * 20;
      const ans = (pct * base) / 100;
      const { options, answer } = shuffleOptions(ans, [ans + 10, ans - 5, base / 10]);
      return {
        id: seedId,
        q: isBn ? `${base}-এর ${pct}% কত?` : isHi ? `${base} का ${pct}% कितना है?` : `What is ${pct}% of ${base}?`,
        options, answer,
        exp: isBn ? `(${pct} × ${base}) ÷ 100 = ${ans}।` : isHi ? `(${pct} × ${base}) ÷ 100 = ${ans}.` : `Did You Know? ${pct}% means ${pct}/100, so (${pct} × ${base}) ÷ 100 = ${ans}.`
      };
    }
    if (type === 4) {
      const n = rand(6, 18 + scale * 2), add = rand(5, 30), ans = n + add;
      const { options, answer } = shuffleOptions(ans, [ans + 2, ans - 3, n * 2]);
      return {
        id: seedId,
        q: isBn ? `√${n * n} + ${add} = ?` : isHi ? `√${n * n} + ${add} = ?` : `What is √${n * n} + ${add}?`,
        options, answer,
        exp: isBn ? `√${n * n} = ${n}, যোগ ${add} = ${ans}।` : isHi ? `√${n * n} = ${n}, + ${add} = ${ans}.` : `Did You Know? Since ${n}² = ${n * n}, √${n * n} = ${n}, plus ${add} = ${ans}.`
      };
    }
    if (type === 5) {
      const mult = rand(2, 4), start = rand(2, 6);
      const seq = [start, start * mult, start * mult * mult];
      const ans = start * Math.pow(mult, 3);
      const { options, answer } = shuffleOptions(ans, [ans + mult, ans * 2, ans - start]);
      return {
        id: seedId,
        q: isBn ? `লজিক প্যাটার্ন: ${seq.join(', ')}, ?` : isHi ? `लॉजिक पैटर्न: ${seq.join(', ')}, ?` : `Geometric series: ${seq.join(', ')}, ?`,
        options, answer,
        exp: isBn ? `প্রতিবার ×${mult} গুণ হচ্ছে, উত্তর ${ans}।` : isHi ? `हर बार ×${mult} गुणा हो रहा है, उत्तर ${ans}.` : `Did You Know? Each term multiplies by ${mult}, giving ${ans}.`
      };
    }
    if (type === 6) {
      const speed = rand(4, 12) * 5, hours = rand(2, 6), ans = speed * hours;
      const { options, answer } = shuffleOptions(ans, [ans + speed, ans - 20, speed + hours]);
      return {
        id: seedId,
        q: isBn ? `একটি ট্রেন ${speed} কিমি/ঘণ্টা বেগে ${hours} ঘণ্টায় কত দূর যাবে?` : isHi ? `एक ट्रेन ${speed} किमी/घंटा की गति से ${hours} घंटे में कितनी दूर जाएगी?` : `A train moves at ${speed} km/h for ${hours} hours. Distance (km)?`,
        options, answer,
        exp: isBn ? `দূরত্ব = গতি × সময় = ${speed} × ${hours} = ${ans} কিমি।` : isHi ? `दूरी = गति × समय = ${speed} × ${hours} = ${ans} किमी।` : `Did You Know? Distance = Speed × Time (${speed} × ${hours} = ${ans} km).`
      };
    }
    if (type === 7) {
      const a = rand(1, 5), b = rand(2, 6), mult = rand(4, 12), ans = a * mult + b * mult;
      const { options, answer } = shuffleOptions(ans, [ans + mult, (a + b) * (mult - 1), a * b * mult]);
      return {
        id: seedId,
        q: isBn ? `অনুপাত ${a}:${b}, মোট ${ans} হলে প্রথম অংশটি কত?` : isHi ? `अनुपात ${a}:${b}, कुल ${ans} हो तो पहला भाग क्या है?` : `Divide ${ans} in ratio ${a}:${b}. What is the first share?`,
        options: shuffleOptions(a * mult, [b * mult, a * mult + 4, mult]).options,
        answer: 0,
        exp: ''
      };
    }
    const x = rand(5, 25), y = rand(10, 40), total = 3 * x + y;
    const { options, answer } = shuffleOptions(x, [x + 2, x - 1, x + 5]);
    return {
      id: seedId,
      q: isBn ? `যদি 3x + ${y} = ${total} হয়, তবে x = ?` : isHi ? `यदि 3x + ${y} = ${total} है, तो x = ?` : `If 3x + ${y} = ${total}, then x = ?`,
      options, answer,
      exp: isBn ? `3x = ${total - y}, তাই x = ${x}।` : isHi ? `3x = ${total - y}, इसलिए x = ${x}.` : `Did You Know? Subtract ${y} first: 3x = ${total - y}, divide by 3 → x = ${x}.`
    };
  }

  function genProceduralMathClean(level = 1, lang = 'en') {
    const res = genProceduralMath(level, lang);
    // Fix type 7 ratio answer index properly
    if (!res.exp) {
      const a = rand(1, 5), b = rand(2, 6), mult = rand(4, 12), total = (a + b) * mult, ans = a * mult;
      const sh = shuffleOptions(ans, [b * mult, ans + 5, mult]);
      const isBn = lang === 'bn', isHi = lang === 'hi';
      return {
        id: `pm_rat_${level}_${Date.now().toString(36)}_${rand(100, 9999)}`,
        q: isBn ? `${total}-কে ${a}:${b} অনুপাতে ভাগ করলে প্রথম ভাগ কত?` : isHi ? `${total} को ${a}:${b} अनुपात में बाँटें तो पहला भाग क्या होगा?` : `Split ${total} in ratio ${a}:${b}. What is the first share?`,
        options: sh.options,
        answer: sh.answer,
        exp: isBn ? `মোট অংশ ${a + b}, তাই (${a} ÷ ${a + b}) × ${total} = ${ans}।` : isHi ? `कुल भाग ${a + b}, इसलिए (${a} ÷ ${a + b}) × ${total} = ${ans}.` : `Did You Know? Sum of ratio parts is ${a + b}, so ${a}×(${total}/${a + b}) = ${ans}.`
      };
    }
    return res;
  }

  function genProceduralReasoning(level = 1, lang = 'en') {
    const isBn = lang === 'bn', isHi = lang === 'hi';
    const mode = rand(1, 4);
    const seedId = `pr_${level}_${mode}_${Date.now().toString(36)}_${rand(100, 9999)}`;

    if (mode === 1) {
      // Quadratic / square series: n^2 + offset
      const start = rand(1, 4 + Math.min(4, level));
      const off = rand(0, 5);
      const seq = [0, 1, 2, 3].map((i) => (start + i) * (start + i) + off);
      const ans = (start + 4) * (start + 4) + off;
      const sh = shuffleOptions(ans, [ans + 2, ans - 3, ans + (start + 4)]);
      return {
        id: seedId,
        q: isBn ? `নম্বর সিরিজটি পূরণ করো: ${seq.join(', ')}, ?` : isHi ? `संख्या श्रृंखला पूरी करें: ${seq.join(', ')}, ?` : `Complete the pattern: ${seq.join(', ')}, ?`,
        options: sh.options, answer: sh.answer,
        exp: isBn ? `প্রতিটি পদ বর্গ সংখ্যা + ${off} প্যাটার্নে রয়েছে।` : isHi ? `प्रत्येक पद (n² + ${off}) पैटर्न में है।` : `Did You Know? Each term follows n² + ${off}, so the next is ${ans}.`
      };
    }
    if (mode === 2) {
      // Alternating difference series
      const a = rand(3, 15), d1 = rand(2, 6), d2 = rand(7, 12);
      const seq = [a, a + d1, a + d1 + d2, a + d1 * 2 + d2];
      const ans = a + d1 * 2 + d2 * 2;
      const sh = shuffleOptions(ans, [ans + d1, ans - d1, ans + 3]);
      return {
        id: seedId,
        q: isBn ? `প্যাটার্ন খুঁজে বের করো: ${seq.join(', ')}, ?` : isHi ? `पैटर्न पहचानें: ${seq.join(', ')}, ?` : `Find the next number: ${seq.join(', ')}, ?`,
        options: sh.options, answer: sh.answer,
        exp: isBn ? `যোগফল পর্যায়ক্রমে +${d1}, +${d2} করে বাড়ছে।` : isHi ? `अंतर बारी-बारी से +${d1} और +${d2} है।` : `Did You Know? The differences alternate +${d1}, +${d2}, giving ${ans}.`
      };
    }
    if (mode === 3) {
      // Letter shift code (+shift)
      const shift = rand(1, 3);
      const bases = ['A', 'C', 'E', 'B', 'D', 'F'];
      const startCode = pick(bases).charCodeAt(0);
      const seq = [0, 1, 2, 3].map((i) => String.fromCharCode(startCode + i * shift));
      const ans = String.fromCharCode(startCode + 4 * shift);
      const sh = shuffleOptions(ans, [
        String.fromCharCode(startCode + 4 * shift + 1),
        String.fromCharCode(startCode + 4 * shift - 1),
        String.fromCharCode(startCode + 5 * shift)
      ]);
      return {
        id: seedId,
        q: isBn ? `বর্ণের সিরিজটি সম্পূর্ণ করো: ${seq.join(', ')}, ?` : isHi ? `अक्षर श्रृंखला पूरी करें: ${seq.join(', ')}, ?` : `Letter series: ${seq.join(', ')}, ?`,
        options: sh.options, answer: sh.answer,
        exp: isBn ? `প্রতিটি বর্ণ +${shift} ঘর এগিয়ে যাচ্ছে।` : isHi ? `हर अक्षर +${shift} स्थान आगे बढ़ रहा है।` : `Did You Know? Each letter skips forward by +${shift} positions → ${ans}.`
      };
    }
    // Multiplication minus offset logic
    const n = rand(3, 8), m = rand(2, 4), k = rand(1, 3);
    const ans = n * m - k;
    const sample1 = 2 * m - k, sample2 = 4 * m - k;
    const sh = shuffleOptions(ans, [ans + m, ans + k, n * m + k]);
    return {
      id: seedId,
      q: isBn ? `যদি 2 → ${sample1} এবং 4 → ${sample2} হয়, তবে ${n} → ?` : isHi ? `यदि 2 → ${sample1} और 4 → ${sample2} हो, तो ${n} → ?` : `If 2 → ${sample1} and 4 → ${sample2}, then ${n} → ?`,
      options: sh.options, answer: sh.answer,
      exp: isBn ? `নিয়ম: (সংখ্যা × ${m}) − ${k} = ${ans}।` : isHi ? `नियम: (संख्या × ${m}) − ${k} = ${ans}.` : `Did You Know? Rule is (n × ${m}) − ${k}, so ${n} gives ${ans}.`
    };
  }

  function genProceduralWord(level = 1, lang = 'en') {
    const isBn = lang === 'bn', isHi = lang === 'hi';
    const mode = rand(1, 3);
    const seedId = `pw_${level}_${mode}_${Date.now().toString(36)}_${rand(100, 9999)}`;

    if (mode === 1) {
      // Missing letter spelling
      const item = pick(WORD_POOL);
      const pos = rand(1, item.word.length - 2);
      const missing = item.word[pos];
      const masked = item.word.slice(0, pos) + '_' + item.word.slice(pos + 1);
      const alpha = 'AEIOURSTLNMPBCDG';
      const dist = [];
      for (const ch of alpha) if (ch !== missing && dist.length < 3) dist.push(ch);
      const sh = shuffleOptions(missing, dist);
      const clue = isBn ? item.bn : isHi ? item.hi : item.clue;
      return {
        id: seedId,
        q: isBn ? `শূন্যস্থান পূরণ করো: ${masked} (${clue})` : isHi ? `सही अक्षर भरें: ${masked} (${clue})` : `Fill the missing letter: ${masked} (${clue})`,
        options: sh.options, answer: sh.answer,
        exp: isBn ? `সঠিক বানান: ${item.word} (${item.bn})।` : isHi ? `सही वर्तनी: ${item.word} (${item.hi})।` : `Did You Know? "${item.word}" means: ${item.clue}.`
      };
    }
    if (mode === 2) {
      // Synonym challenge
      const syn = pick(SYNONYMS);
      const sh = shuffleOptions(syn.s, syn.d);
      return {
        id: seedId,
        q: isBn ? `"${syn.w}" শব্দের সমার্থক (Synonym) কোনটি?` : isHi ? `"${syn.w}" का समानार्थी शब्द चुनें:` : `Pick the closest synonym for "${syn.w}":`,
        options: sh.options, answer: sh.answer,
        exp: isBn ? `"${syn.w}" এবং "${syn.s}"-এর অর্থ একই।` : isHi ? `"${syn.w}" और "${syn.s}" का अर्थ समान है।` : `Did You Know? "${syn.s}" is a strong synonym for "${syn.w}".`
      };
    }
    // Unscrambled word puzzle
    const item = pick(WORD_POOL);
    let scr = item.word.split('').sort(() => Math.random() - 0.5).join('');
    if (scr === item.word) scr = item.word.split('').reverse().join('');
    const dist = WORD_POOL.filter((x) => x.word !== item.word).sort(() => Math.random() - 0.5).slice(0, 3).map((x) => x.word);
    const sh = shuffleOptions(item.word, dist);
    const clue = isBn ? item.bn : isHi ? item.hi : item.clue;
    return {
      id: seedId,
      q: isBn ? `সাজিয়ে সঠিক শব্দ বানাও: "${scr}" (${clue})` : isHi ? `सही शब्द बनाएं: "${scr}" (${clue})` : `Unscramble the letters: "${scr}" (${clue})`,
      options: sh.options, answer: sh.answer,
      exp: isBn ? `সঠিক শব্দ হলো ${item.word} (${item.bn})।` : isHi ? `सही शब्द है ${item.word} (${item.hi})।` : `Did You Know? Unscrambling "${scr}" spells "${item.word}"!`
    };
  }

  /* --------------------------------------------------------------------------
   * Live Cloud Firestore Question Sync (`quiz_questions` collection)
   * -------------------------------------------------------------------------- */
  let _liveBank = {};

  function loadLiveCache() {
    try {
      const raw = localStorage.getItem(LIVE_CACHE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object') _liveBank = parsed;
      }
    } catch (e) {}
  }

  function validateLiveDoc(id, d) {
    if (!d || typeof d !== 'object') return null;
    if (!d.q || !Array.isArray(d.options) || d.options.length !== 4) return null;
    const ans = Number(d.answer);
    if (!Number.isInteger(ans) || ans < 0 || ans > 3) return null;
    return {
      id: `live_${String(id).slice(0, 40)}`,
      category: String(d.category || 'ca2026').slice(0, 24),
      q: String(d.q).slice(0, 260),
      q_bn: d.q_bn ? String(d.q_bn).slice(0, 260) : '',
      q_hi: d.q_hi ? String(d.q_hi).slice(0, 260) : '',
      options: d.options.map((o) => String(o).slice(0, 90)),
      options_bn: Array.isArray(d.options_bn) && d.options_bn.length === 4 ? d.options_bn.map((o) => String(o).slice(0, 90)) : null,
      options_hi: Array.isArray(d.options_hi) && d.options_hi.length === 4 ? d.options_hi.map((o) => String(o).slice(0, 90)) : null,
      answer: ans,
      exp: d.exp ? String(d.exp).slice(0, 240) : 'Great learning fact!',
      exp_bn: d.exp_bn ? String(d.exp_bn).slice(0, 240) : '',
      exp_hi: d.exp_hi ? String(d.exp_hi).slice(0, 240) : ''
    };
  }

  async function syncLiveQuestions() {
    loadLiveCache();
    try {
      const fb = root.FirebaseBackend;
      if (!fb || !fb.db || !fb.uid) return 0;
      const snap = await fb.db.collection('quiz_questions').where('active', '==', true).limit(120).get();
      const grouped = {};
      let count = 0;
      snap.forEach((doc) => {
        const clean = validateLiveDoc(doc.id, doc.data());
        if (!clean) return;
        if (!grouped[clean.category]) grouped[clean.category] = [];
        grouped[clean.category].push(clean);
        count++;
      });
      if (count > 0) {
        _liveBank = grouped;
        try { localStorage.setItem(LIVE_CACHE_KEY, JSON.stringify(grouped)); } catch (e) {}
      }
      return count;
    } catch (e) {
      return 0;
    }
  }

  function localizeItem(item, lang, fallbackId) {
    const q = lang === 'bn' ? (item.q_bn || item.q) : lang === 'hi' ? (item.q_hi || item.q) : item.q;
    const opts = lang === 'bn' ? (item.options_bn || item.options) : lang === 'hi' ? (item.options_hi || item.options) : item.options;
    const exp = lang === 'bn' ? (item.exp_bn || item.exp) : lang === 'hi' ? (item.exp_hi || item.exp) : item.exp;
    return {
      id: item.id || fallbackId,
      q: esc(q),
      qRaw: q,
      options: opts.map((o) => esc(o)),
      optionsRaw: opts,
      answer: item.answer,
      exp: esc(exp || ''),
      expRaw: exp || ''
    };
  }

  function getLangKey() {
    const l = (root.StateStore && root.StateStore.state && root.StateStore.state.settings && root.StateStore.state.settings.language) || 'English';
    if (l.includes('বাংলা')) return 'bn';
    if (l.includes('हिन्दी')) return 'hi';
    return 'en';
  }

  function getCombinedPool(categoryId) {
    const builtIn = (root.GameData && root.GameData.sampleQuestions && root.GameData.sampleQuestions[categoryId]) || [];
    const extra = curatedBank[categoryId] || [];
    const live = _liveBank[categoryId] || [];
    // Ensure every built-in question has a deterministic stable ID
    const normalizedBuiltIn = builtIn.map((item, idx) => ({
      ...item,
      id: item.id || `${categoryId}_b_${idx}`
    }));
    const seen = new Set();
    const out = [];
    [...live, ...extra, ...normalizedBuiltIn].forEach((q) => {
      if (!seen.has(q.id)) {
        seen.add(q.id);
        out.push(q);
      }
    });
    return out;
  }

  /**
   * Builds a 5-question level set:
   *  - On NEW levels (not previously completed), strictly filters out answeredQuestionIds
   *    and supplements with unlimited procedural questions so every new level is 100% fresh!
   *  - On REPLAY levels, allows practice questions from the full category pool.
   */
  function buildLevelQuestions(categoryId, level, isReplay = false) {
    const lang = getLangKey();
    const st = root.StateStore && root.StateStore.state;
    const answeredMap = (st && st.answeredQuestionIds) || {};
    const seenSet = new Set(Array.isArray(answeredMap[categoryId]) ? answeredMap[categoryId] : []);
    const count = 5;

    if (categoryId === 'math') {
      return Array.from({ length: count }, () => genProceduralMathClean(level, lang));
    }
    if (categoryId === 'word_spelling') {
      return Array.from({ length: count }, () => genProceduralWord(level, lang));
    }
    if (categoryId === 'reasoning' && !isReplay) {
      const pool = getCombinedPool('reasoning').filter((q) => !seenSet.has(q.id)).sort(() => Math.random() - 0.5);
      const selected = pool.slice(0, Math.min(2, pool.length)).map((q) => localizeItem(q, lang, q.id));
      while (selected.length < count) {
        selected.push(genProceduralReasoning(level, lang));
      }
      return selected;
    }

    const pool = getCombinedPool(categoryId);
    const unseen = pool.filter((q) => !seenSet.has(q.id)).sort(() => Math.random() - 0.5);

    if (isReplay) {
      // Practice replay: mix of category pool + procedural bonus if needed
      const shuffled = pool.slice().sort(() => Math.random() - 0.5);
      const out = shuffled.slice(0, count).map((q) => localizeItem(q, lang, q.id));
      while (out.length < count) out.push(genProceduralMathClean(level, lang));
      return out;
    }

    // Strict zero-repeat for NEW levels
    const picked = unseen.slice(0, count).map((q) => localizeItem(q, lang, q.id));
    if (picked.length < count) {
      // Fill remainder from other unseen high-value GK categories before falling back to procedural!
      const crossCats = ['ca2026', 'india_polity', 'science_space', 'gk', 'science', 'history', 'geography', 'tech'];
      const globalSeen = new Set(Object.values(answeredMap).flat());
      picked.forEach((p) => globalSeen.add(p.id));
      for (const cc of crossCats) {
        if (picked.length >= count) break;
        const extraPool = getCombinedPool(cc).filter((q) => !globalSeen.has(q.id)).sort(() => Math.random() - 0.5);
        for (const item of extraPool) {
          if (picked.length >= count) break;
          globalSeen.add(item.id);
          picked.push(localizeItem(item, lang, item.id));
        }
      }
    }
    // Unlimited procedural fallback guarantees 100% fresh unseen questions forever
    while (picked.length < count) {
      const gen = (picked.length % 2 === 0)
        ? genProceduralReasoning(level, lang)
        : genProceduralMathClean(level, lang);
      picked.push(gen);
    }
    return picked;
  }

  /**
   * Records answered question IDs locally + syncs to Cloud Firestore users/{uid}.
   */
  function markQuestionsAnswered(categoryId, questionIds) {
    try {
      const st = root.StateStore && root.StateStore.state;
      if (!st || !Array.isArray(questionIds) || !questionIds.length) return;
      if (!st.answeredQuestionIds || typeof st.answeredQuestionIds !== 'object') {
        st.answeredQuestionIds = {};
      }
      const existing = Array.isArray(st.answeredQuestionIds[categoryId]) ? st.answeredQuestionIds[categoryId] : [];
      const merged = Array.from(new Set([...existing, ...questionIds.filter((id) => typeof id === 'string' && !id.startsWith('pm_') && !id.startsWith('pr_') && !id.startsWith('pw_'))]));
      // Keep list compact for Firestore quota
      st.answeredQuestionIds[categoryId] = merged.slice(-250);
      root.StateStore.save();

      // Build capped flat snapshot for Firestore sync
      const flat = Array.from(new Set(Object.values(st.answeredQuestionIds).flat())).slice(-400);
      const fb = root.FirebaseBackend;
      if (fb && fb.db && fb.uid) {
        fb.db.collection('users').doc(fb.uid).update({
          answeredQuestionIds: flat
        }).catch(() => {});
      }
    } catch (e) {}
  }

  function hydrateAnsweredFromServer(list) {
    try {
      if (!Array.isArray(list) || !list.length) return;
      const st = root.StateStore && root.StateStore.state;
      if (!st) return;
      if (!st.answeredQuestionIds || typeof st.answeredQuestionIds !== 'object') {
        st.answeredQuestionIds = {};
      }
      list.forEach((id) => {
        if (typeof id !== 'string') return;
        const prefix = id.split('_')[0];
        const catMap = { ca26: 'ca2026', ip: 'india_polity', ss: 'science_space', rs: 'reasoning' };
        const cat = catMap[prefix] || prefix;
        if (!st.answeredQuestionIds[cat]) st.answeredQuestionIds[cat] = [];
        if (!st.answeredQuestionIds[cat].includes(id)) st.answeredQuestionIds[cat].push(id);
      });
      root.StateStore.save();
    } catch (e) {}
  }

  /**
   * Builds a 15-question Timed Competitive Exam Mock Test across key subjects.
   */
  function buildCompetitiveMockTest() {
    const lang = getLangKey();
    const out = [];
    const pull = (cat, n, label) => {
      const pool = getCombinedPool(cat).sort(() => Math.random() - 0.5).slice(0, n);
      pool.forEach((item) => {
        const loc = localizeItem(item, lang, item.id);
        out.push({ ...loc, subjectLabel: label, speak: loc.qRaw });
      });
    };
    pull('ca2026', 4, '2026 Current Affairs');
    pull('india_polity', 4, 'History & Polity');
    pull('science_space', 3, 'Science & Space');
    for (let i = 0; i < 2; i++) {
      const q = genProceduralMathClean(3, lang);
      out.push({ ...q, qRaw: q.q, expRaw: q.exp, subjectLabel: 'Speed Math', speak: q.q });
    }
    for (let i = 0; i < 2; i++) {
      const q = genProceduralReasoning(3, lang);
      out.push({ ...q, qRaw: q.q, expRaw: q.exp, subjectLabel: 'Logical Reasoning', speak: q.q });
    }
    return out;
  }

  loadLiveCache();

  root.QuizPlusData = {
    extraCategories,
    curatedBank,
    PRACTICE_WIN_COINS
  };

  root.QuizPlusEngine = {
    PRACTICE_WIN_COINS,
    getLangKey,
    getCombinedPool,
    genProceduralMath: genProceduralMathClean,
    genProceduralReasoning,
    genProceduralWord,
    buildLevelQuestions,
    buildCompetitiveMockTest,
    markQuestionsAnswered,
    hydrateAnsweredFromServer,
    syncLiveQuestions,
    getLiveCount: () => Object.values(_liveBank).reduce((acc, arr) => acc + arr.length, 0)
  };
})(window);
