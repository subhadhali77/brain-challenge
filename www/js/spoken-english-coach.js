/**
 * Brain Challenge — Progressive Spoken English Coach (54 Levels + Endless Practice)
 * Guided by the clear, natural Brain Challenge Voice Engine (bn-IN / hi-IN / en-IN).
 *  - Teaches English using the user's selected native language (বাংলা / हिन्दी / English hints)
 *  - 3 Progressive Tiers: Kids Basics (1–18), Junior Learner (19–36), Advanced Fluent (37–54)
 *  - Instant Grammar & Mistake Feedback Card (Red ✕ error + explanation → Green ✓ correction)
 *  - Interactive Sentence Builder + optional Mic Speaking Practice + Endless Practice generator
 */
(function (root) {
  'use strict';

  const PROGRESS_KEY = 'bc_spoken_english_v1';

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

  function jsStr(str) {
    return String(str == null ? '' : str)
      .replace(/\\/g, '\\\\')
      .replace(/'/g, "\\'")
      .replace(/\n/g, ' ');
  }

  /* --------------------------------------------------------------------------
   * Trilingual UI Labels
   * -------------------------------------------------------------------------- */
  const UI_TEXT = {
    en: {
      title: 'Spoken English Coach',
      sub: '54 Progressive Levels + Endless Practice + 48 Grammar Rules',
      kidsTier: 'Kids Basics (1–18)',
      juniorTier: 'Junior Level (19–36)',
      advTier: 'Advanced Fluent (37–54)',
      endlessBtn: 'Endless Practice',
      listenNormal: 'Listen',
      listenSlow: 'Slow',
      speakBtn: 'Speak Practice',
      listening: 'Listening...',
      micFallback: 'Type or tap words below to practice!',
      checkBtn: 'Check Answer',
      nextBtn: 'Next Level',
      retryBtn: 'Try Again',
      buildLabel: 'Tap words to build the English sentence:',
      typePlaceholder: 'Or type your English sentence here...',
      grammarLab: 'Grammar & Mistake Checker',
      grammarSub: 'Type any English sentence to catch common mistakes instantly!',
      checkGrammar: 'Check Sentence',
      perfect: 'Perfect English!',
      mistakeBanner: 'Mistakes are okay! Let us try again!',
      whyLabel: 'Tip',
      correctLabel: 'Correct Sentence',
      yourLabel: 'Your Sentence',
      meaningLabel: 'Meaning',
      sayPrompt: 'Say it aloud clearly:',
      levelWord: 'Level',
      completed: 'Completed',
      clearWords: 'Clear',
      sampleBtn: 'Try Example'
    },
    bn: {
      title: 'স্পোকেন ইংলিশ কোচ',
      sub: '৫৪টি ধাপ + আনলিমিটেড প্র্যাকটিস + ৪৮টি গ্রামার নিয়ম',
      kidsTier: 'কিডস বেসিক (১–১৮)',
      juniorTier: 'জুনিয়র লেভেল (১৯–৩৬)',
      advTier: 'অ্যাডভান্সড ফ্লুয়েন্ট (৩৭–৫৪)',
      endlessBtn: 'আনলিমিটেড প্র্যাকটিস',
      listenNormal: 'শুনুন',
      listenSlow: 'ধীরে শুনুন',
      speakBtn: 'বলে প্র্যাকটিস',
      listening: 'শুনছি...',
      micFallback: 'নিচের শব্দগুলো সাজিয়ে বা লিখে প্র্যাকটিস করো!',
      checkBtn: 'উত্তর যাচাই করো',
      nextBtn: 'পরবর্তী লেভেল',
      retryBtn: 'আবার চেষ্টা',
      buildLabel: 'সঠিক ইংরেজি বাক্যটি সাজাতে শব্দগুলোতে ট্যাপ করো:',
      typePlaceholder: 'অথবা ইংরেজি বাক্যটি এখানে লেখো...',
      grammarLab: 'গ্রামার ও ভুল ধরা ল্যাব',
      grammarSub: 'যেকোনো ইংরেজি বাক্য লিখে সাথে সাথে ভুল ও সঠিক উত্তর দেখো!',
      checkGrammar: 'বাক্য যাচাই করো',
      perfect: 'একদম সঠিক ইংরেজি!',
      mistakeBanner: 'ভুল হলে চিন্তা নেই! চলো আবার চেষ্টা করি!',
      whyLabel: 'টিপস',
      correctLabel: 'সঠিক বাক্য',
      yourLabel: 'তোমার বাক্য',
      meaningLabel: 'বাংলা অর্থ',
      sayPrompt: 'স্পষ্ট করে জোরে বলো:',
      levelWord: 'লেভেল',
      completed: 'সম্পন্ন',
      clearWords: 'মুছুন',
      sampleBtn: 'উদাহরণ দেখো'
    },
    hi: {
      title: 'स्पोकन इंग्लिश कोच',
      sub: '54 क्रमिक लेवल + अनलिमिटेड अभ्यास + 48 ग्रामर नियम',
      kidsTier: 'किड्स बेसिक (1–18)',
      juniorTier: 'जूनियर लेवल (19–36)',
      advTier: 'एडवांस्ड फ्लुएंट (37–54)',
      endlessBtn: 'अनलिमिटेड अभ्यास',
      listenNormal: 'सुनो',
      listenSlow: 'धीरे सुनो',
      speakBtn: 'बोलकर अभ्यास',
      listening: 'सुन रही हूँ...',
      micFallback: 'नीचे दिए शब्दों से या लिखकर अभ्यास करो!',
      checkBtn: 'जवाब जाँचो',
      nextBtn: 'अगला लेवल',
      retryBtn: 'फिर कोशिश करो',
      buildLabel: 'सही अंग्रेज़ी वाक्य बनाने के लिए शब्दों पर टैप करो:',
      typePlaceholder: 'या अपना अंग्रेज़ी वाक्य यहाँ लिखो...',
      grammarLab: 'ग्रामर और गलती सुधार लैब',
      grammarSub: 'कोई भी अंग्रेज़ी वाक्य लिखकर तुरंत गलती और सही रूप जानो!',
      checkGrammar: 'वाक्य जाँचो',
      perfect: 'बिल्कुल सही अंग्रेज़ी!',
      mistakeBanner: 'गलतियाँ होना ठीक है! चलो फिर से कोशिश करें!',
      whyLabel: 'सुझाव',
      correctLabel: 'सही वाक्य',
      yourLabel: 'तुम्हारा वाक्य',
      meaningLabel: 'हिंदी अर्थ',
      sayPrompt: 'साफ आवाज़ में बोलकर दोहराएं:',
      levelWord: 'लेवल',
      completed: 'पूरा हुआ',
      clearWords: 'साफ़ करो',
      sampleBtn: 'उदाहरण देखो'
    }
  };

  function ut() { return UI_TEXT[getLang()] || UI_TEXT.en; }

  /* --------------------------------------------------------------------------
   * 54 Progressive Curriculum Lessons (18 Kids + 18 Junior + 18 Advanced)
   * [en, bn, hi, topicEn, pronBn, pronHi, tipEn, tipBn, tipHi]
   * -------------------------------------------------------------------------- */
  const LESSONS_RAW = [
    // --- KIDS BASICS (1–18) ---
    ['Good morning, friend!', 'সুপ্রভাত, বন্ধু!', 'सुप्रभात, दोस्त!', 'Greetings', 'গুড মর্নিং, ফ্রেন্ড', 'गुड मॉर्निंग, फ्रेंड', 'Use this greeting before noon.', 'দুপুরের আগে এভাবে শুভেচ্ছা জানাই।', 'दोपहर से पहले ऐसे नमस्ते कहते हैं।'],
    ['How are you today?', 'তুমি আজ কেমন আছো?', 'तुम आज कैसे हो?', 'Greetings', 'হাউ আর ইউ টুডে?', 'हाउ आर यू टुडे?', 'Polite way to ask about someone.', 'কেউ কেমন আছে জানতে এটি বলো।', 'किसी का हाल पूछने के लिए इसे कहें।'],
    ['I am very happy.', 'আমি খুব খুশি।', 'मैं बहुत खुश हूँ।', 'Feelings', 'আই অ্যাম ভেরি হ্যাপি', 'आई एम वेरी हैप्पी', 'Say "I am" when talking about yourself.', 'নিজের কথা বলতে "I am" ব্যবহার করো।', 'अपनी बात कहने के लिए "I am" बोलो।'],
    ['Thank you so much.', 'তোমাকে অনেক ধন্যবাদ।', 'आपका बहुत धन्यवाद।', 'Polite Words', 'থ্যাংক ইউ সো মাচ', 'थैंक यू सो मच', 'Always thank people who help you.', 'যারা সাহায্য করে তাদের ধন্যবাদ দাও।', 'मदद करने वालों को हमेशा धन्यवाद दो।'],
    ['Please give me water.', 'দয়া করে আমাকে জল দাও।', 'कृपया मुझे पानी दो।', 'Polite Words', 'প্লিজ গিভ মি ওয়াটার', 'प्लीज़ गिव मी वॉटर', 'Adding "please" sounds polite.', 'বাক্যে "please" বললে ভদ্র শোনায়।', '"please" जोड़ने से बात विनम्र लगती है।'],
    ['My name is Asha.', 'আমার নাম আশা।', 'मेरा नाम आशा है।', 'Self Intro', 'মাই নেম ইজ আশা', 'माय नेम इज़ आशा', 'Replace "Asha" with your own name!', 'এখানে আশার বদলে তোমার নাম বলো!', 'आशा की जगह अपना नाम लगाओ!'],
    ['The sky is blue.', 'আকাশের রঙ নীল।', 'आसमान नीला है।', 'Colors', 'দ্য স্কাই ইজ ব্লু', 'द स्काय इज़ ब्लू', 'Colors come right after "is".', 'রঙের নাম সাধারণত "is"-এর পরে বসে।', 'रंग का नाम "is" के बाद आता है।'],
    ['I love red apples.', 'আমি লাল আপেল ভালোবাসি।', 'मुझे लाल सेब पसंद हैं।', 'Fruits', 'আই লাভ রেড অ্যাপলস', 'आई लव रेड एप्पल्स', 'Use "love" for things you really like.', 'খুব পছন্দের জিনিসে "love" বলো।', 'बहुत पसंद चीज़ों के लिए "love" बोलो।'],
    ['The cat is cute.', 'বিড়ালটি খুব মিষ্টি।', 'बिल्ली बहुत प्यारी है।', 'Animals', 'দ্য ক্যাট ইজ কিউট', 'द कैट इज़ क्यूट', 'Use "is" for one animal or thing.', 'একটি প্রাণী হলে "is" ব্যবহার করো।', 'एक जानवर के लिए "is" लगाओ।'],
    ['Look at the elephant.', 'হাতিটির দিকে তাকাও।', 'हाथी की तरफ़ देखो।', 'Animals', 'লুক অ্যাট দ্য এলিফ্যান্ট', 'लुक एट द एलीफेंट', 'Always say "look at", not just "look the".', '"look" এর পর "at" বসাতে হয়।', '"look" के बाद हमेशा "at" आता है।'],
    ['Close the door gently.', 'দরজাটি আস্তে বন্ধ করো।', 'दरवाज़ा धीरे से बंद करो।', 'Daily Actions', 'ক্লোজ দ্য ডোর জেন্টলি', 'क्लोज़ द डोर जेंटली', '"Gently" means softly and carefully.', '"gently" মানে আস্তে ও সাবধানে।', '"gently" का अर्थ है धीरे और आराम से।'],
    ['Wash your hands now.', 'এখন তোমার হাত ধুয়ে নাও।', 'अब अपने हाथ धो लो।', 'Health', 'ওয়াশ ইওর হ্যান্ডস নাউ', 'वॉश योर हैंड्स नाउ', 'Good habit before every meal!', 'খাওয়ার আগে হাত ধোয়া ভালো অভ্যাস!', 'खाने से पहले हाथ धोना अच्छी आदत है!'],
    ['Sorry for my mistake.', 'আমার ভুলের জন্য দুঃখিত।', 'मेरी गलती के लिए माफ़ कीजिए।', 'Polite Words', 'সরি ফর মাই মিস্টেক', 'सॉरी फॉर माय मिस्टेक', 'Saying sorry makes us brave and kind.', 'দুঃখিত বলা আমাদের ভদ্র ও সাহসী করে।', 'माफ़ी माँगना अच्छे बच्चों की पहचान है।'],
    ['May I come in?', 'আমি কি ভেতরে আসতে পারি?', 'क्या मैं अंदर आ सकता हूँ?', 'Classroom', 'মে আই কাম ইন?', 'मे आई कम इन?', 'Use "May I" to ask politely.', 'ভদ্রভাবে অনুমতি চাইতে "May I" বলো।', 'विनम्र अनुमति के लिए "May I" कहें।'],
    ['This is my book.', 'এটি আমার বই।', 'यह मेरी किताब है।', 'School', 'দিস ইজ মাই বুক', 'दिस इज़ माय बुक', 'Use "this" for something near you.', 'কাছের জিনিস বোঝাতে "this" বলো।', 'पास की चीज़ के लिए "this" बोलो।'],
    ['I drink warm milk.', 'আমি গরম দুধ পান করি।', 'मैं गरम दूध पीता हूँ।', 'Health', 'আই ড্রিঙ্ক ওয়ার্ম মিল্ক', 'आई ड्रिंक वॉर्म मिल्क', 'Milk keeps your bones strong!', 'দুধ আমাদের হাড় শক্ত রাখে!', 'दूध हमारी हड्डियाँ मज़बूत बनाता है!'],
    ['Good night, sweet dreams.', 'শুভ রাত্রি, মিষ্টি স্বপ্ন।', 'शुभ रात्रि, मीठे सपने।', 'Greetings', 'গুড নাইট, সুইট ড্রিমস', 'गुड नाइट, स्वीट ड्रीम्स', 'Say this politely before going to sleep.', 'ঘুমোতে যাওয়ার আগে এভাবে শুভেচ্ছা জানাও।', 'सोने से पहले यह प्यार से कहो।'],
    ['Let us play together.', 'চলো একসাথে খেলি।', 'चलो साथ मिलकर खेलें।', 'Friends', 'লেট আস প্লে টুগেদার', 'लेट अस प्ले टुगेदर', 'Short form is "Let\'s play together."', 'সংক্ষেপে বলা যায় "Let\'s play together."', 'संक्षेप में "Let\'s play together." कहते हैं।'],

    // --- JUNIOR LEVEL (19–36) ---
    ['I go to school daily.', 'আমি প্রতিদিন স্কুলে যাই।', 'मैं रोज़ स्कूल जाता हूँ।', 'School', 'আই গো টু স্কুল ডেইলি', 'आई गो टू स्कूल डेली', 'Say "go to school", not "go school".', '"go" এর পরে "to" বসানো জরুরি।', '"go" के बाद "to" लगाना ज़रूरी है।'],
    ['My mother cooks well.', 'আমার মা খুব ভালো রান্না করেন।', 'मेरी माँ बहुत अच्छा खाना बनाती हैं।', 'Family', 'মাই মাদার কুকস ওয়েল', 'माय मदर कुक्स वेल', 'Add -s to the verb after "mother/he/she".', 'একজন হলে verb-এ "s" যোগ হয় (cooks)।', 'एक व्यक्ति के साथ क्रिया में "s" जुड़ता है (cooks)।'],
    ['Where is my pencil?', 'আমার পেন্সিল কোথায়?', 'मेरी पेंसिल कहाँ है?', 'Questions', 'হোয়্যার ইজ মাই পেন্সিল?', 'वेयर इज़ माय पेंसिल?', 'Use "Where" to ask about a place.', 'জায়গা জানতে "Where" দিয়ে প্রশ্ন করো।', 'जगह पूछने के लिए "Where" लगाओ।'],
    ['I finished my homework.', 'আমি আমার হোমওয়ার্ক শেষ করেছি।', 'मैंने अपना होमवर्क पूरा कर लिया।', 'School', 'আই ফিনিশড মাই হোমওয়ার্ক', 'आई फिनिश्ड माय होमवर्क', 'Add -ed for completed past actions.', 'কাজ শেষ হলে verb-এ "-ed" বসে।', 'काम पूरा होने पर "-ed" लगाते हैं।'],
    ['Can you help me?', 'তুমি কি আমাকে সাহায্য করতে পারো?', 'क्या तुम मेरी मदद कर सकते हो?', 'Questions', 'ক্যান ইউ হেল্প মি?', 'कैन यू हेल्प मी?', 'Friendly way to ask a friend for help.', 'বন্ধুর সাহায্য চাইতে এটি ব্যবহার করো।', 'दोस्त से मदद माँगने के लिए इसे बोलो।'],
    ['We love reading stories.', 'আমরা গল্প পড়তে ভালোবাসি।', 'हमें कहानियाँ पढ़ना पसंद है।', 'Hobbies', 'উই লাভ রিডিং স্টোরিজ', 'वी लव रीडिंग स्टोरीज़', 'Use -ing after "love" or "enjoy".', '"love" বা "enjoy"-এর পর verb+ing বসে।', '"love" या "enjoy" के बाद -ing आता है।'],
    ['Please speak a little slowly.', 'দয়া করে একটু ধীরে বলো।', 'कृपया थोड़ा धीरे बोलिए।', 'Communication', 'প্লিজ স্পিক আ লিটল স্লোলি', 'प्लीज़ स्पीक अ लिटल स्लोली', 'Use "slowly" (adverb) to describe speaking.', 'বলার ধরন বোঝাতে "slowly" ব্যবহার করো।', 'बोलने का तरीका बताने के लिए "slowly" लगाओ।'],
    ['What time is it now?', 'এখন কটা বাজে?', 'अभी कितने बजे हैं?', 'Questions', 'হোয়াট টাইম ইজ ইট নাউ?', 'व्हाट टाइम इज़ इट नाउ?', 'Classic way to ask the time.', 'সময় জানতে এটি সবচেয়ে সহজ প্রশ্ন।', 'समय पूछने का सबसे सही तरीका।'],
    ['I wake up at six.', 'আমি ছটায় ঘুম থেকে উঠি।', 'मैं छह बजे जागता हूँ।', 'Routine', 'আই ওয়েক আপ অ্যাট সিক্স', 'आई वेक अप एट सिक्स', 'Use "at" before exact clock times.', 'নির্দিষ্ট সময়ের আগে "at" বসে।', 'सही समय से पहले "at" लगाते हैं।'],
    ['She sings very sweetly.', 'সে খুব মিষ্টি গান গায়।', 'वह बहुत मीठा गाती है।', 'Family', 'শি সিংস ভেরি সুইটলি', 'शी सिंग्स वेरी स्वीटली', 'Notice "sings" has -s for "she".', '"she"-এর পর verb-এ "s" বসে (sings)।', '"she" के साथ क्रिया में "s" जुड़ता है (sings)।'],
    ['Birds fly in the sky.', 'পাখিরা আকাশে উড়ে বেড়ায়।', 'पक्षी आसमान में उड़ते हैं।', 'Nature', 'বার্ডস ফ্লাই ইন দ্য স্কাই', 'बर्ड्स फ्लाई इन द स्काय', 'Plural "birds" takes "fly" without -s.', 'বহুবচন হলে verb-এ "s" বসে না।', 'बहुवचन के साथ क्रिया में "s" नहीं आता।'],
    ['Let us share our lunch.', 'চলো আমাদের টিফিন ভাগ করে খাই।', 'चलो अपना लंच बाँटकर खाएँ।', 'Kindness', 'লেট আস শেয়ার আওয়ার লাঞ্চ', 'लेट अस शेयर आवर लंच', 'Sharing makes friendships stronger.', 'ভাগ করে নিলে বন্ধুত্ব আরও গভীর হয়।', 'बाँटकर खाने से दोस्ती गहरी होती है।'],
    ['I am learning English daily.', 'আমি প্রতিদিন ইংরেজি শিখছি।', 'मैं रोज़ अंग्रेज़ी सीख रहा हूँ।', 'Study', 'আই অ্যাম লার্নিং ইংলিশ ডেইলি', 'आई एम लर्निंग इंग्लिश डेली', 'Use "am + -ing" for ongoing actions.', 'চলমান কাজ বোঝাতে "am + ing" বসে।', 'चल रहे काम के लिए "am + ing" लगता है।'],
    ['Do not waste clean water.', 'পরিষ্কার জল নষ্ট কোরো না।', 'साफ़ पानी बर्बाद मत करो।', 'Values', 'ডু নট ওয়েস্ট ক্লিন ওয়াটার', 'डू नॉट वेस्ट क्लीन वॉटर', 'Water is precious—save every drop!', 'জল খুব মূল্যবান—প্রতিটি ফোঁটা বাঁচাও!', 'पानी कीमती है—हर बूँद बचाओ!'],
    ['He is my best friend.', 'সে আমার সবচেয়ে ভালো বন্ধু।', 'वह मेरा सबसे अच्छा दोस्त है।', 'Friends', 'হি ইজ মাই বেস্ট ফ্রেন্ড', 'ही इज़ माय बेस्ट फ्रेंड', 'Superlative "best" needs no "more".', '"best" এর আগে কখনো "more" বসে না।', '"best" से पहले "more" नहीं लगाते।'],
    ['We visited the zoo yesterday.', 'আমরা গতকাল চিড়িয়াখানায় গিয়েছিলাম।', 'हम कल चिड़ियाघर गए थे।', 'Storytelling', 'উই ভিজিটেড দ্য জু ইয়েস্টারডে', 'वी विज़िटेड द ज़ू यस्टरडे', 'Use past tense "visited" with "yesterday".', '"yesterday" থাকলে past tense ব্যবহার করো।', '"yesterday" के साथ भूतकाल क्रिया आती है।'],
    ['Always tell the honest truth.', 'সবসময় সৎভাবে সত্য কথা বলো।', 'हमेशा ईमानदारी से सच बोलो।', 'Values', 'অলওয়েজ টেল দ্য অনেস্ট ট্রুথ', 'ऑलवेज़ टेल द ऑनेस्ट ट्रुथ', 'Notice the "h" in "honest" is silent!', '"honest" শব্দে "h" নীরব থাকে।', '"honest" में "h" चुप (साइलेंट) रहता है।'],
    ['Could you repeat that please?', 'আপনি কি ওটা আবার বলবেন?', 'क्या आप उसे फिर से दोहरा सकते हैं?', 'Polite Words', 'কুড ইউ রিপিট দ্যাট প্লিজ?', 'कुड यू रिपीट दैट प्लीज़?', 'Never say "repeat again"—just "repeat".', '"repeat"-এর পর "again" বসাতে হয় না।', '"repeat" के बाद "again" नहीं लगाते।'],

    // --- ADVANCED FLUENT (37–54) ---
    ['I am eager to join Sales.', 'আমি সেলস বিভাগে যোগ দিতে আগ্রহী।', 'मैं सेल्स विभाग में जुड़ने के लिए उत्सुक हूँ।', 'Career & Goals', 'আই অ্যাম ইগার টু জয়েন সেলস', 'आई एम ईगर टू जॉइन सेल्स', 'Say "join Sales", NOT "join in Sales".', '"join"-এর পর অপ্রয়োজনীয় "in" বসে না।', '"join" के बाद "in" की ज़रूरत नहीं होती।'],
    ['Let us discuss the new plan.', 'চলো নতুন পরিকল্পনাটি নিয়ে আলোচনা করি।', 'चलो नई योजना पर चर्चा करते हैं।', 'Fluency', 'লেট আস ডিসকাস দ্য নিউ প্ল্যান', 'लेट अस डिस्कस द न्यू प्लान', 'Say "discuss the plan", NOT "discuss about".', '"discuss"-এর পর "about" বসে না।', '"discuss" के बाद "about" नहीं आता।'],
    ['Please return the book tomorrow.', 'দয়া করে কাল বইটি ফিরিয়ে দিও।', 'कृपया कल किताब लौटा देना।', 'Grammar Mastery', 'প্লিজ রিটার্ন দ্য বুক টুমরো', 'प्लीज़ रिटर्न द बुक टुमॉरो', 'Say "return", NOT "return back".', '"return"-এর সাথে "back" বসালে ভুল হয়।', '"return" के साथ "back" नहीं लगाते।'],
    ['I agree with your smart idea.', 'আমি তোমার দারুণ ধারণার সাথে একমত।', 'मैं तुम्हारे समझदार विचार से सहमत हूँ।', 'Fluency', 'আই অ্যাগ্রি উইথ ইওর স্মার্ট আইডিয়া', 'आई एग्री विद योर स्मार्ट आइडिया', 'Say "I agree", NOT "I am agree".', '"I agree" বলো, "I am agree" ভুল।', '"I agree" बोलो, "I am agree" गलत है।'],
    ['Confidence grows through daily practice.', 'প্রতিদিনের চর্চায় আত্মবিশ্বাস বাড়ে।', 'रोज़ के अभ्यास से आत्मविश्वास बढ़ता है।', 'Confidence', 'কনফিডেন্স গ্রোজ থ্রু ডেইলি প্র্যাকটিস', 'कॉन्फिडेंस ग्रोज़ थ्रू डेली प्रैक्टिस', 'Keep speaking aloud for 5 minutes a day!', 'প্রতিদিন ৫ মিনিট জোরে ইংরেজি বলো!', 'रोज़ 5 मिनट बोलकर अभ्यास करो!'],
    ['I prefer reading over watching TV.', 'আমি টিভি দেখার চেয়ে বই পড়া পছন্দ করি।', 'मैं टीवी देखने से ज़्यादा पढ़ना पसंद करता हूँ।', 'Fluency', 'আই প্রেফার রিডিং ওভার ওয়াচিং টিভি', 'आई प्रेफर रीडिंग ओवर वॉचिंग टीवी', 'Use "prefer A over/to B" for choices.', 'পছন্দের তুলনায় "prefer... to/over" বসে।', 'तुलना के लिए "prefer... over/to" आता है।'],
    ['He is my cousin from Kolkata.', 'সে কলকাতা থেকে আসা আমার কাজিন।', 'वह कोलकाता से आया मेरा कज़िन है।', 'Grammar Mastery', 'হি ইজ মাই কাজিন ফ্রম কলকাতা', 'ही इज़ माय कज़िन फ्रॉम कोलकाता', 'Say "cousin", NOT "cousin brother/sister".', '"cousin"-এর পর brother/sister বসে না।', '"cousin" के साथ brother/sister नहीं लगाते।'],
    ['Mistakes help us learn much faster.', 'ভুল আমাদের আরও দ্রুত শিখতে সাহায্য করে।', 'गलतियाँ हमें तेज़ी से सीखने में मदद करती हैं।', 'Confidence', 'মিস্টেকস হেল্প আস লার্ন মাচ ফাস্টার', 'मिस्टेक्स हेल्प अस लर्न मच फास्टर', 'Never say "more faster"—just "faster"!', '"faster"-এর আগে "more" বসে না।', '"faster" से पहले "more" नहीं आता।'],
    ['Kindly reply to my message soon.', 'দয়া করে আমার মেসেজের উত্তর তাড়াতাড়ি দিও।', 'कृपया मेरे संदेश का जल्द जवाब दें।', 'Polite English', 'কাইন্ডলি রিপ্লাই টু মাই মেসেজ সুন', 'काइंडली रिप्लाई टू माय मैसेज सून', 'Say "reply to", NOT "reply back".', '"reply"-এর সাথে "back" লাগে না।', '"reply" के साथ "back" नहीं लगाते।'],
    ['She speaks English with great fluency.', 'সে দারুণ সাবলীলভাবে ইংরেজি বলে।', 'वह बहुत प्रवाह के साथ अंग्रेज़ी बोलती है।', 'Confidence', 'শি স্পিকস ইংলিশ উইথ গ্রেট ফ্লুয়েন্সি', 'शी स्पीक्स इंग्लिश विद ग्रेट फ्लुएंसी', 'Notice the clean noun form "fluency".', '"fluency" মানে সাবলীল বলার ক্ষমতা।', '"fluency" का अर्थ है बिना अटके बोलना।'],
    ['Although it rained, we reached early.', 'বৃষ্টি হলেও আমরা তাড়াতাড়ি পৌঁছে গেলাম।', 'बारिश होने के बावजूद हम जल्दी पहुँच गए।', 'Connectors', 'অলদো ইট রেইনড, উই রিচড আর্লি', 'ऑल्दो इट रेन्ड, वी रीच्ड अर्ली', 'Never use "but" after "although".', '"although"-এর পর "but" বসে না।', '"although" के बाद "but" नहीं लगाते।'],
    ['We entered the quiet library together.', 'আমরা একসাথে শান্ত লাইব্রেরিতে ঢুকলাম।', 'हम साथ मिलकर शांत लाइब्रेरी में गए।', 'Grammar Mastery', 'উই এন্টার্ড দ্য কোয়ায়েট লাইব্রেরি টুগেদার', 'वी एंटर्ड द क्वायट लाइब्रेरी टुगेदर', 'Say "entered the library", NOT "entered into".', 'জায়গায় ঢুকতে "enter"-এর পর "into" লাগে না।', 'कमरे में जाने पर "enter" के बाद "into" नहीं आता।'],
    ['I have been studying since morning.', 'আমি সকাল থেকে পড়াশোনা করছি।', 'मैं सुबह से पढ़ाई कर रहा हूँ।', 'Tenses', 'আই হ্যাভ বিন স্টাডিং সিন্স মর্নিং', 'आई हैव बीन स्टडीइंग सिंस मॉर्निंग', 'Use "since" for a start point, "for" for duration.', 'শুরুর সময় হলে "since", মোট সময় হলে "for"।', 'शुरुआती समय में "since", अवधि में "for" लगता है।'],
    ['This puzzle is much better now.', 'এই পাজলটি এখন অনেক ভালো।', 'यह पहेली अब बहुत बेहतर है।', 'Grammar Mastery', 'দিস পাজল ইজ মাচ বেটার নাউ', 'दिस पज़ल इज़ मच बेटर नाउ', 'Say "much better", NOT "more better".', '"better"-এর আগে "more" নয়, "much" বসে।', '"better" से पहले "more" नहीं, "much" आता है।'],
    ['I look forward to meeting you.', 'আমি তোমার সাথে দেখা করার অপেক্ষায় আছি।', 'मैं तुमसे मिलने का बेसब्री से इंतज़ार कर रहा हूँ।', 'Polite English', 'আই লুক ফরওয়ার্ড টু মিটিং ইউ', 'आई लुक फॉरवर्ड टू मीटिंग यू', 'Use -ing after "look forward to".', '"look forward to"-এর পর verb+ing বসে।', '"look forward to" के बाद -ing आता है।'],
    ['Every child deserves kindness and respect.', 'প্রতিটি শিশু স্নেহ ও সম্মানের যোগ্য।', 'हर बच्चा प्यार और सम्मान का हकदार है।', 'Confidence', 'এভরি চাইল্ড ডিজার্ভস কাইন্ডনেস অ্যান্ড রেসপেক্ট', 'एवरी चाइल्ड डिज़र्व्स काइंडनेस एंड रिस्पेक्ट', 'Singular "every child" takes "deserves".', '"every child" একবচন, তাই "deserves" হবে।', '"every child" एकवचन है, इसलिए "deserves" आएगा।'],
    ['He did not say anything wrong.', 'সে কোনো ভুল কথা বলেনি।', 'उसने कुछ भी गलत नहीं कहा।', 'Grammar Mastery', 'হি ডিড নট সে এনিথিং রং', 'ही डिड नॉट से एनीथिंग रॉन्ग', 'Avoid double negatives ("did not say nothing").', 'একই বাক্যে দুবার "not/nothing" হয় না।', 'एक वाक्य में दो बार नकारात्मक शब्द नहीं आते।'],
    ['Practice makes every dream come true.', 'চর্চাই প্রতিটি স্বপ্নকে সত্যি করে তোলে।', 'अभ्यास से हर सपना सच होता है।', 'Graduation', 'প্র্যাকটিস মেকস এভরি ড্রিম কাম ট্রু', 'प्रैक्टिस मेक्स एवरी ड्रीम कम ट्रू', 'You completed all 54 Spoken English levels!', 'দারুণ! তুমি ৫৪টি লেভেলই শেষ করেছ!', 'शानदार! तुमने सभी 54 लेवल पूरे किए!']
  ];

  const LESSONS = LESSONS_RAW.map((r, i) => ({
    level: i + 1,
    tier: i < 18 ? 'kids' : i < 36 ? 'junior' : 'advanced',
    en: r[0], bn: r[1], hi: r[2],
    topic: r[3], pronBn: r[4], pronHi: r[5],
    tipEn: r[6], tipBn: r[7], tipHi: r[8]
  }));

  /* --------------------------------------------------------------------------
   * Instant Rule-Based Grammar & Mistake Analyzer
   * -------------------------------------------------------------------------- */
  const GRAMMAR_RULES = [
    // --- Redundant Words & Prepositions (1–16) ---
    { re: /\bjoin\s+in\s+([a-z]+)/i, wrongWord: 'in', fix: (m) => `join ${m[1]}`, en: 'The word "in" is not needed after "join".', bn: '"join"-এর পর "in" শব্দটি লাগবে না।', hi: '"join" के बाद "in" शब्द की ज़रूरत नहीं है।' },
    { re: /\bdiscuss\s+about\b/i, wrongWord: 'about', fix: () => 'discuss', en: 'Remove "about" — "discuss" already means talk about.', bn: '"discuss"-এর পর "about" বসবে না।', hi: '"discuss" के बाद "about" नहीं आता।' },
    { re: /\breturn\s+back\b/i, wrongWord: 'back', fix: () => 'return', en: 'Remove "back" — "return" already means come/go back.', bn: '"return"-এর সাথে "back" অপ্রয়োজনীয়।', hi: '"return" के साथ "back" अनावश्यक है।' },
    { re: /\brepeat\s+again\b/i, wrongWord: 'again', fix: () => 'repeat', en: 'Remove "again" — "repeat" already means say again.', bn: '"repeat"-এর পর "again" বসবে না।', hi: '"repeat" के बाद "again" नहीं लगता।' },
    { re: /\benter\s+into\s+(the|a|my|our)\b/i, wrongWord: 'into', fix: (m) => `enter ${m[1]}`, en: 'Remove "into" when entering a physical room or place.', bn: 'কোনো জায়গায় ঢুকতে "into" লাগে না।', hi: 'किसी जगह प्रवेश करने पर "into" नहीं लगाते।' },
    { re: /\bentered\s+into\s+(the|a|my|our)\b/i, wrongWord: 'into', fix: (m) => `entered ${m[1]}`, en: 'Remove "into" after "entered".', bn: '"entered"-এর পর "into" বসবে না।', hi: '"entered" के बाद "into" नहीं आता।' },
    { re: /\breply\s+back\b/i, wrongWord: 'back', fix: () => 'reply', en: 'Remove "back" — "reply" already means respond back.', bn: '"reply"-এর পর "back" লাগবে না।', hi: '"reply" के बाद "back" नहीं लगाते।' },
    { re: /\bcousin\s+(brother|sister)\b/i, wrongWord: 'brother/sister', fix: () => 'cousin', en: 'Just say "cousin" without "brother" or "sister".', bn: 'শুধু "cousin" বলো, brother/sister বাদ দাও।', hi: 'सिर्फ़ "cousin" कहो, brother/sister हटा दो।' },
    { re: /\brevert\s+back\b/i, wrongWord: 'back', fix: () => 'reply', en: 'Use "reply" instead of "revert back".', bn: '"revert back"-এর বদলে সহজভাবে "reply" বলো।', hi: '"revert back" के बजाय सरल "reply" कहें।' },
    { re: /\border\s+for\s+(a|an|the|some|food|pizza|tea|coffee)\b/i, wrongWord: 'for', fix: (m) => `order ${m[1]}`, en: 'Remove "for" after the verb "order".', bn: '"order"-এর পর "for" বসবে না।', hi: '"order" के बाद "for" नहीं लगाते।' },
    { re: /\bcomprise\s+of\b/i, wrongWord: 'of', fix: () => 'comprise', en: 'Remove "of" after "comprise" (or use "consist of").', bn: '"comprise"-এর পর "of" বসে না।', hi: '"comprise" के बाद "of" नहीं आता।' },
    { re: /\bmarried\s+with\b/i, wrongWord: 'with', fix: () => 'married to', en: 'Say "married to", not "married with".', bn: '"married"-এর পর "to" বসে, "with" নয়।', hi: '"married" के बाद "to" आता है, "with" नहीं।' },
    { re: /\bexplain\s+me\b/i, wrongWord: 'explain me', fix: () => 'explain to me', en: 'Say "explain to me", not "explain me".', bn: '"explain"-এর পর "to" বসাতে হয়।', hi: '"explain" के बाद "to" लगाना ज़रूरी है।' },
    { re: /\blisten\s+(the|my|this|that)\b/i, wrongWord: 'listen', fix: (m) => `listen to ${m[1]}`, en: 'Add "to" after "listen".', bn: '"listen"-এর পর "to" যোগ করো।', hi: '"listen" के बाद "to" जोड़ो।' },
    { re: /\blook\s+the\b/i, wrongWord: 'the', fix: () => 'look at the', en: 'Add "at" after "look".', bn: '"look"-এর পর "at" বসাতে হবে।', hi: '"look" के बाद "at" लगाना ज़रूरी है।' },
    { re: /\bgo\s+school\b/i, wrongWord: 'school', fix: () => 'go to school', en: 'Add "to": "go to school".', bn: '"go"-এর পর "to" যোগ করো।', hi: '"go" के बाद "to" लगाओ।' },

    // --- Common Indian-English & Phrasing Fixes (17–30) ---
    { re: /\bI\s+am\s+agree\b/i, wrongWord: 'am', fix: () => 'I agree', en: 'Say "I agree" (remove "am").', bn: '"I am agree" ভুল, বলো "I agree"।', hi: '"I am agree" गलत है, बोलो "I agree"।' },
    { re: /\bI\s+am\s+having\s+(a|two|three|no)\s+(brother|sister|car|book|pen|idea|fever|cold|headache)/i, wrongWord: 'am having', fix: (m) => `I have ${m[1]} ${m[2]}`, en: 'Use "I have" instead of "I am having" for possession/health.', bn: 'থাকা বোঝাতে "I have" বলো, "I am having" নয়।', hi: 'होने या पास होने के लिए "I have" बोलो।' },
    { re: /\bpass\s+out\s+from\s+(school|college|university)\b/i, wrongWord: 'pass out', fix: (m) => `graduate from ${m[1]}`, en: 'Use "graduate from" (pass out means faint!).', bn: 'পড়াশোনা শেষ করতে "graduate from" বলো।', hi: 'पढ़ाई पूरी करने पर "graduate from" कहें।' },
    { re: /\bdo\s+one\s+thing\b/i, wrongWord: 'do one thing', fix: () => 'try this', en: 'More natural: say "try this" or "let us do this".', bn: 'স্বাভাবিকভাবে বলো "try this"।', hi: 'स्वाभाविक अंग्रेज़ी: "try this" कहो।' },
    { re: /\bgood\s+name\b/i, wrongWord: 'good name', fix: () => 'name', en: 'Just ask "What is your name?" (no "good").', bn: '"good name" নয়, শুধু "name" বলো।', hi: '"good name" नहीं, सिर्फ़ "name" कहो।' },
    { re: /\bmyself\s+([A-Z][a-z]+)\b/, wrongWord: 'myself', fix: (m) => `My name is ${m[1]}`, en: 'Introduce yourself with "My name is..." or "I am...".', bn: 'পরিচয়ে "My name is..." বলো, "myself" নয়।', hi: 'परिचय में "My name is..." बोलो, "myself" नहीं।' },
    { re: /\bopen\s+the\s+(light|fan|tv)\b/i, wrongWord: 'open', fix: (m) => `turn on the ${m[1]}`, en: 'Use "turn on" for lights, fans, and devices.', bn: 'আলো বা ফ্যান চালাতে "turn on" বলো।', hi: 'लाइट या पंखे के लिए "turn on" बोलो।' },
    { re: /\bclose\s+the\s+(light|fan|tv)\b/i, wrongWord: 'close', fix: (m) => `turn off the ${m[1]}`, en: 'Use "turn off" for lights, fans, and devices.', bn: 'আলো বা ফ্যান বন্ধ করতে "turn off" বলো।', hi: 'लाइट या पंखे के लिए "turn off" बोलो।' },
    { re: /\bprepone\b/i, wrongWord: 'prepone', fix: () => 'move earlier', en: 'Use "move earlier" or "reschedule earlier" in global English.', bn: '"prepone"-এর বদলে "move earlier" বলো।', hi: '"prepone" की जगह "move earlier" कहें।' },
    { re: /\byears\s+back\b/i, wrongWord: 'back', fix: () => 'years ago', en: 'Say "years ago", not "years back".', bn: '"years back" নয়, "years ago" বলো।', hi: '"years back" नहीं, "years ago" कहें।' },
    { re: /\bexact\s+same\b/i, wrongWord: 'exact same', fix: () => 'same', en: 'Simple and clean: just use "same".', bn: 'সহজভাবে শুধু "same" বলো।', hi: 'सरल और सही: सिर्फ़ "same" लिखो।' },
    { re: /\bproud\s+on\b/i, wrongWord: 'on', fix: () => 'proud of', en: 'Say "proud of", not "proud on".', bn: '"proud"-এর পর "of" বসে, "on" নয়।', hi: '"proud" के बाद "of" आता है, "on" नहीं।' },
    { re: /\bafraid\s+from\b/i, wrongWord: 'from', fix: () => 'afraid of', en: 'Say "afraid of", not "afraid from".', bn: '"afraid"-এর পর "of" বসে, "from" নয়।', hi: '"afraid" के बाद "of" आता है।' },
    { re: /\bprefer\s+([a-z]+)\s+than\b/i, wrongWord: 'than', fix: (m) => `prefer ${m[1]} to`, en: 'Use "prefer ... to/over ...", not "than".', bn: '"prefer"-এর সাথে "than" নয়, "to" বসে।', hi: '"prefer" के साथ "to" या "over" आता है।' },

    // --- Subject-Verb Agreement, Comparatives & Pronouns (31–40) ---
    { re: /\bmore\s+(better|faster|bigger|smaller|taller|happier|smarter|easier|stronger|older)\b/i, wrongWord: 'more', fix: (m) => m[1], en: 'Do not use "more" before "-er" words like "better".', bn: '"better/faster" এর আগে "more" বসে না।', hi: '"better/faster" से पहले "more" नहीं आता।' },
    { re: /\bmost\s+(best|worst|fastest|biggest|tallest|smallest|smartest)\b/i, wrongWord: 'most', fix: (m) => m[1], en: 'Do not use "most" before superlative "-est" words.', bn: '"best/biggest"-এর আগে "most" বসে না।', hi: '"best/biggest" से पहले "most" नहीं आता।' },
    { re: /\b(he|she|it)\s+don't\b/i, wrongWord: "don't", fix: (m) => `${m[1]} doesn't`, en: 'Use "doesn\'t" with he, she, or it.', bn: 'he/she/it হলে "doesn\'t" বসে।', hi: 'he/she/it के साथ "doesn\'t" लगता है।' },
    { re: /\b(he|she)\s+go\s+to\b/i, wrongWord: 'go', fix: (m) => `${m[1]} goes to`, en: 'Add -es: "he/she goes to".', bn: 'he/she হলে "goes" হয়।', hi: 'he/she के साथ "goes" आता है।' },
    { re: /\b(he|she)\s+have\b/i, wrongWord: 'have', fix: (m) => `${m[1]} has`, en: 'Use "has" with he or she.', bn: 'he/she হলে "has" বসে, "have" নয়।', hi: 'he/she के साथ "has" लगता है।' },
    { re: /\b(they|we|you)\s+was\b/i, wrongWord: 'was', fix: (m) => `${m[1]} were`, en: 'Use "were" with they, we, or you.', bn: 'they/we/you হলে "were" বসে।', hi: 'they/we/you के साथ "were" आता है।' },
    { re: /\b(they|we|you)\s+is\b/i, wrongWord: 'is', fix: (m) => `${m[1]} are`, en: 'Use "are" with they, we, or you.', bn: 'they/we/you হলে "are" বসে।', hi: 'they/we/you के साथ "are" आता है।' },
    { re: /\beveryone\s+are\b/i, wrongWord: 'are', fix: () => 'everyone is', en: '"Everyone" is singular — use "is".', bn: '"everyone" একবচন, তাই "is" হবে।', hi: '"everyone" एकवचन है, इसलिए "is" आएगा।' },
    { re: /\bme\s+and\s+my\s+friend\s+(go|went|are|were|play)/i, wrongWord: 'me and my friend', fix: (m) => `my friend and I ${m[1]}`, en: 'Put the other person first and use "I": "my friend and I".', bn: 'অন্যজনকে আগে রেখে বলো "my friend and I"।', hi: 'दूसरे व्यक्ति को पहले रखकर "my friend and I" बोलो।' },
    { re: /\ban\s+(university|useful|unique|european)\b/i, wrongWord: 'an', fix: (m) => `a ${m[1]}`, en: 'Use "a" before words starting with a "yoo" sound.', bn: '"university/useful"-এর আগে "a" বসে।', hi: '"university/useful" से पहले "a" लगता है।' },

    // --- Tenses, Articles, Uncountable Nouns & Double Negatives (41–48) ---
    { re: /\bdo\s+not\s+know\s+nothing\b/i, wrongWord: 'nothing', fix: () => 'do not know anything', en: 'Avoid double negatives: use "anything" instead of "nothing".', bn: '"not" থাকলে "nothing" নয়, "anything" হবে।', hi: '"not" के साथ "nothing" नहीं, "anything" आता है।' },
    { re: /\bdid\s+not\s+(went|ate|saw|came|did|told|gave|took|wrote)\b/i, wrongWord: 'past verb', fix: (m) => {
      const map = { went: 'go', ate: 'eat', saw: 'see', came: 'come', did: 'do', told: 'tell', gave: 'give', took: 'take', wrote: 'write' };
      return `did not ${map[m[1].toLowerCase()] || m[1]}`;
    }, en: 'After "did not", always use the base verb form.', bn: '"did not"-এর পর ক্রিয়ার মূল রূপ বসে।', hi: '"did not" के बाद क्रिया का मूल रूप आता है।' },
    { re: /\bdidn't\s+(went|ate|saw|came|did)\b/i, wrongWord: 'past verb', fix: (m) => {
      const map = { went: 'go', ate: 'eat', saw: 'see', came: 'come', did: 'do' };
      return `didn't ${map[m[1].toLowerCase()] || m[1]}`;
    }, en: 'After "didn\'t", always use the base verb form.', bn: '"didn\'t"-এর পর ক্রিয়ার মূল রূপ বসে।', hi: '"didn\'t" के बाद क्रिया का मूल रूप आता है।' },
    { re: /\binformations\b/i, wrongWord: 'informations', fix: () => 'information', en: '"Information" is uncountable — never add -s.', bn: '"information"-এ "s" যোগ হয় না।', hi: '"information" में "s" नहीं जुड़ता।' },
    { re: /\badvices\b/i, wrongWord: 'advices', fix: () => 'advice', en: '"Advice" is uncountable — say "advice" or "pieces of advice".', bn: '"advice"-এ "s" যোগ হয় না।', hi: '"advice" में "s" नहीं जुड़ता।' },
    { re: /\bfurnitures\b/i, wrongWord: 'furnitures', fix: () => 'furniture', en: '"Furniture" is uncountable — never add -s.', bn: '"furniture"-এ "s" যোগ হয় না।', hi: '"furniture" में "s" नहीं जुड़ता।' },
    { re: /\balthough\b([^.,!?]+)\bbut\b/i, wrongWord: 'but', fix: (m) => `although${m[1]}`, en: 'Do not use "but" in the same sentence after "although".', bn: '"although"-এর পর একই বাক্যে "but" বসে না।', hi: '"although" के बाद उसी वाक्य में "but" नहीं लगाते।' },
    { re: /\b(a)\s+(apple|orange|elephant|umbrella|egg|hour|honest)\b/i, wrongWord: 'a', fix: (m) => `an ${m[2]}`, en: 'Use "an" before vowel sounds (a, e, i, o, u, silent h).', bn: 'স্বরধ্বনির আগে "a" নয়, "an" বসে।', hi: 'स्वर ध्वनि से पहले "a" नहीं, "an" आता है।' }
  ];

  function analyzeSentence(raw, expected = null) {
    const clean = String(raw || '').trim().replace(/\s+/g, ' ');
    const lang = getLang();
    if (!clean) {
      return { ok: false, empty: true, original: '', corrected: expected || '', reason: lang === 'bn' ? 'প্রথমে একটি ইংরেজি বাক্য লেখো বা শব্দ সাজাও।' : lang === 'hi' ? 'पहले एक अंग्रेज़ी वाक्य लिखो या शब्द चुनो।' : 'Please type or build an English sentence first.' };
    }

    let corrected = clean;
    const issues = [];

    for (const rule of GRAMMAR_RULES) {
      const m = corrected.match(rule.re);
      if (m) {
        corrected = corrected.replace(rule.re, rule.fix(m));
        issues.push({
          word: rule.wrongWord,
          tip: rule[lang] || rule.en
        });
      }
    }

    // Capitalize first letter & add ending punctuation if missing
    if (/^[a-z]/.test(corrected)) {
      corrected = corrected.charAt(0).toUpperCase() + corrected.slice(1);
    }
    if (!/[.!?]$/.test(corrected)) {
      const isQ = /^(how|what|where|when|why|who|can|could|may|do|does|did|is|are|will)\b/i.test(corrected);
      corrected += isQ ? '?' : '.';
    }

    if (expected) {
      const norm = (s) => s.toLowerCase().replace(/[^a-z0-9\s]/g, '').replace(/\s+/g, ' ').trim();
      if (norm(clean) === norm(expected)) {
        return { ok: true, original: clean, corrected: expected, issues: [], tip: '' };
      }
      if (!issues.length) {
        // Highlight differing word(s)
        const eWords = norm(expected).split(' ');
        const uWords = norm(clean).split(' ');
        const extra = uWords.find((w) => !eWords.includes(w));
        const miss = eWords.find((w) => !uWords.includes(w));
        let tip = '';
        if (lang === 'bn') {
          tip = extra ? `"${extra}" শব্দটি এখানে দরকার নেই।` : miss ? `"${miss}" শব্দটি যোগ করো।` : 'শব্দগুলোর ক্রম আরেকটু মিলিয়ে নাও।';
        } else if (lang === 'hi') {
          tip = extra ? `"${extra}" शब्द यहाँ ज़रूरी नहीं है।` : miss ? `"${miss}" शब्द जोड़ो।` : 'शब्दों का क्रम थोड़ा ठीक करो।';
        } else {
          tip = extra ? `The word "${extra}" is not needed here.` : miss ? `Try adding the word "${miss}".` : 'Check the word order and try again.';
        }
        return { ok: false, original: clean, corrected: expected, issues: [{ word: extra || miss || 'order', tip }], tip };
      }
      return { ok: false, original: clean, corrected: expected, issues, tip: issues.map((i) => i.tip).join(' ') };
    }

    if (issues.length > 0) {
      return { ok: false, original: clean, corrected, issues, tip: issues.map((i) => i.tip).join(' ') };
    }
    return { ok: true, original: clean, corrected, issues: [], tip: '' };
  }

  /* --------------------------------------------------------------------------
   * Endless Practice Generator
   * -------------------------------------------------------------------------- */
  const ENDLESS_POOL = [
    { en: 'I am proud of my work.', bn: 'আমি আমার কাজের জন্য গর্বিত।', hi: 'मुझे अपने काम पर गर्व है।', tip: 'Say "proud of", never "proud on".' },
    { en: 'She always helps her classmates.', bn: 'সে সবসময় তার সহপাঠীদের সাহায্য করে।', hi: 'वह हमेशा अपने सहपाठियों की मदद करती है।', tip: 'Add -s to "help" after "she".' },
    { en: 'Let us visit the park today.', bn: 'চলো আজ পার্কে ঘুরতে যাই।', hi: 'चलो आज पार्क घूमने चलते हैं।', tip: 'Clean invitation phrase with "Let us".' },
    { en: 'Please turn off the extra light.', bn: 'দয়া করে বাড়তি আলোটি নিভিয়ে দাও।', hi: 'कृपया अतिरिक्त लाइट बंद कर दो।', tip: 'Use "turn off" for lights and fans.' },
    { en: 'I enjoy painting colorful flowers.', bn: 'আমি রঙিন ফুল আঁকতে ভালোবাসি।', hi: 'मुझे रंगीन फूल बनाना पसंद है।', tip: 'Use -ing after "enjoy".' },
    { en: 'We should respect our elders.', bn: 'আমাদের বড়দের সম্মান করা উচিত।', hi: 'हमें बड़ों का सम्मान करना चाहिए।', tip: 'Use base verb "respect" after "should".' },
    { en: 'The train arrives at seven.', bn: 'ট্রেনটি সাতটায় পৌঁছায়।', hi: 'ट्रेन सात बजे पहुँचती है।', tip: 'Use "at" for exact clock times.' },
    { en: 'Can I borrow your sharpener?', bn: 'আমি কি তোমার শার্পনার ধার নিতে পারি?', hi: 'क्या मैं तुम्हारा शार्पनर ले सकता हूँ?', tip: 'Polite classroom question!' }
  ];

  function loadProgress() {
    try {
      const raw = localStorage.getItem(PROGRESS_KEY);
      if (raw) return JSON.parse(raw);
    } catch (e) {}
    return { unlockedLevel: 1, completed: {}, streak: 0 };
  }

  let _prog = loadProgress();
  let _view = 'hub'; // 'hub' | 'lesson' | 'grammar' | 'endless'
  let _activeLesson = LESSONS[0];
  let _selectedWords = [];
  let _wordBank = [];
  let _feedback = null;
  let _grammarResult = null;
  let _isListening = false;

  function saveProgress() {
    try { localStorage.setItem(PROGRESS_KEY, JSON.stringify(_prog)); } catch (e) {}
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function setupLessonWords(sentence) {
    const rawWords = sentence.replace(/[.!?]/g, '').split(/\s+/).filter(Boolean);
    // Add 1 gentle distractor word so the child actively thinks (e.g. "in", "back", "very")
    const extraPool = ['in', 'about', 'back', 'very'].filter((w) => !rawWords.map((x) => x.toLowerCase()).includes(w));
    const distractor = extraPool.length ? extraPool[sentence.length % extraPool.length] : null;
    _wordBank = shuffle(distractor ? [...rawWords, distractor] : rawWords);
    _selectedWords = [];
    _feedback = null;
  }

  function openHub() {
    _view = 'hub';
    _feedback = null;
    if (root.UIRenderer) root.UIRenderer.renderScreen('spoken-english');
  }

  const DYN_SUBJECTS = [
    { en: 'I', bn: 'আমি', hi: 'मैं', verbS: false },
    { en: 'We', bn: 'আমরা', hi: 'हम', verbS: false },
    { en: 'You', bn: 'তুমি', hi: 'तुम', verbS: false },
    { en: 'My friend', bn: 'আমার বন্ধু', hi: 'मेरा दोस्त', verbS: true },
    { en: 'Our teacher', bn: 'আমাদের শিক্ষক', hi: 'हमारे शिक्षक', verbS: true }
  ];
  const DYN_ACTIONS = [
    { en: 'practice speaking', enS: 'practices speaking', bn: 'কথা বলার চর্চা করি', hi: 'बोलने का अभ्यास करता है', tip: 'Use simple present for daily habits.' },
    { en: 'learn new words', enS: 'learns new words', bn: 'নতুন শব্দ শিখি', hi: 'नए शब्द सीखता है', tip: 'Daily vocabulary boosts fluency!' },
    { en: 'help younger kids', enS: 'helps younger kids', bn: 'ছোটদের সাহায্য করি', hi: 'छोटे बच्चों की मदद करता है', tip: 'Kindness shines in simple sentences.' },
    { en: 'solve brain puzzles', enS: 'solves brain puzzles', bn: 'মজার পাজল সমাধান করি', hi: 'ब्रेन पज़ल हल करता है', tip: 'Great action phrase for interviews!' },
    { en: 'read story books', enS: 'reads story books', bn: 'গল্পের বই পড়ি', hi: 'कहानी की किताबें पढ़ता है', tip: 'Reading aloud sharpens pronunciation.' },
    { en: 'ask polite questions', enS: 'asks polite questions', bn: 'ভদ্রভাবে প্রশ্ন করি', hi: 'विनम्र प्रश्न पूछता है', tip: 'Say "polite questions" naturally.' }
  ];
  const DYN_TIMES = [
    { en: 'every morning', bn: 'প্রতিদিন সকালে', hi: 'हर सुबह' },
    { en: 'after school', bn: 'স্কুলের পরে', hi: 'स्कूल के बाद' },
    { en: 'with confidence', bn: 'আত্মবিশ্বাসের সাথে', hi: 'आत्मविश्वास के साथ' },
    { en: 'at home', bn: 'বাড়িতে', hi: 'घर पर' },
    { en: 'in class', bn: 'ক্লাসে', hi: 'कक्षा में' },
    { en: 'with a smile', bn: 'হাসিমুখে', hi: 'मुस्कान के साथ' }
  ];

  function generateDynamicLesson(levelNum) {
    const lv = Math.max(55, Math.floor(Number(levelNum) || 55));
    if (lv % 2 === 1 && ENDLESS_POOL.length) {
      const pick = ENDLESS_POOL[(lv - 55) % ENDLESS_POOL.length];
      return {
        level: lv, tier: 'infinite',
        en: pick.en, bn: pick.bn, hi: pick.hi,
        topic: `Live Q&A #${lv}`,
        pronBn: pick.en, pronHi: pick.en,
        tipEn: pick.tip, tipBn: pick.tip, tipHi: pick.tip
      };
    }
    const seed = lv * 7;
    const s = DYN_SUBJECTS[seed % DYN_SUBJECTS.length];
    const a = DYN_ACTIONS[(seed + Math.floor(lv / 2)) % DYN_ACTIONS.length];
    const tm = DYN_TIMES[(seed + Math.floor(lv / 3)) % DYN_TIMES.length];
    const verb = s.verbS ? a.enS : a.en;
    const en = `${s.en} ${verb} ${tm.en}.`;
    return {
      level: lv, tier: 'infinite',
      en,
      bn: `${s.bn} ${tm.bn} ${a.bn}।`,
      hi: `${s.hi} ${tm.hi} ${a.hi}।`,
      topic: `Infinite #${lv}`,
      pronBn: en, pronHi: en,
      tipEn: a.tip, tipBn: a.tip, tipHi: a.tip
    };
  }

  function openLesson(levelNum) {
    const lv = Math.max(1, Math.floor(Number(levelNum) || 1));
    const found = lv <= LESSONS.length ? LESSONS.find((l) => l.level === lv) : generateDynamicLesson(lv);
    _activeLesson = found || LESSONS[0];
    _view = lv > LESSONS.length ? 'endless' : 'lesson';
    setupLessonWords(_activeLesson.en);
    if (root.UIRenderer) root.UIRenderer.renderScreen('spoken-english');
    speakPhrase(_activeLesson.en, 0.90);
  }

  function openEndless(nextLv) {
    const baseLv = Number(_prog.highestInfinite || 54);
    const lv = Math.max(55, Number(nextLv) || (baseLv + 1));
    _prog.highestInfinite = lv;
    saveProgress();
    const dyn = generateDynamicLesson(lv);
    _activeLesson = dyn;
    _view = 'endless';
    setupLessonWords(dyn.en);
    if (root.UIRenderer) root.UIRenderer.renderScreen('spoken-english');
    speakPhrase(dyn.en, 0.90);
  }

  function openGrammarLab() {
    _view = 'grammar';
    _grammarResult = null;
    if (root.UIRenderer) root.UIRenderer.renderScreen('spoken-english');
  }

  function speakPhrase(text, rateOverride = null) {
    if (!root.VoiceEngine) return;
    const rate = rateOverride || (root.StateStore && root.StateStore.state.settings.ttsRate) || 0.90;
    root.VoiceEngine.speak(text, 'en-IN', { rate, pitch: 0.96, rhythm: false, chime: 'tap' });
  }

  function toggleWord(idx) {
    if (root.SoundManager) root.SoundManager.click();
    if (_selectedWords.includes(idx)) {
      _selectedWords = _selectedWords.filter((i) => i !== idx);
    } else {
      _selectedWords.push(idx);
    }
    const input = document.getElementById('se-answer-input');
    if (input) input.value = _selectedWords.map((i) => _wordBank[i]).join(' ');
    renderWordBank();
  }

  function clearAnswer() {
    _selectedWords = [];
    const input = document.getElementById('se-answer-input');
    if (input) input.value = '';
    renderWordBank();
  }

  function renderWordBank() {
    const bank = document.getElementById('se-word-bank');
    if (!bank) return;
    bank.innerHTML = _wordBank.map((w, i) => {
      const used = _selectedWords.includes(i);
      return `<button type="button" onclick="SpokenEnglishCoach.toggleWord(${i})" class="btn-3d px-3 py-2 rounded-xl text-xs font-bold border ${used ? 'bg-electricCyan text-void border-cyan-100 scale-95' : 'glossy-3d-card text-white border-white/25'}">${esc(w)}</button>`;
    }).join('');
  }

  function startMic() {
    const t = ut();
    const SR = root.SpeechRecognition || root.webkitSpeechRecognition;
    if (!SR) {
      if (root.UIRenderer) root.UIRenderer.showToast(t.micFallback, '🎤', 'border-amber-300');
      return;
    }
    try {
      const rec = new SR();
      rec.lang = 'en-IN';
      rec.interimResults = false;
      rec.maxAlternatives = 1;
      _isListening = true;
      const btn = document.getElementById('se-mic-btn');
      if (btn) btn.textContent = `🎙️ ${t.listening}`;
      rec.onresult = (ev) => {
        const heard = ev.results && ev.results[0] && ev.results[0][0] ? ev.results[0][0].transcript : '';
        const input = document.getElementById('se-answer-input');
        if (input && heard) input.value = heard;
        _isListening = false;
        if (btn) btn.textContent = `🎤 ${t.speakBtn}`;
        checkLessonAnswer();
      };
      rec.onerror = () => {
        _isListening = false;
        if (btn) btn.textContent = `🎤 ${t.speakBtn}`;
        if (root.UIRenderer) root.UIRenderer.showToast(t.micFallback, '🎤', 'border-amber-300');
      };
      rec.onend = () => {
        _isListening = false;
        if (btn) btn.textContent = `🎤 ${t.speakBtn}`;
      };
      rec.start();
    } catch (e) {
      _isListening = false;
      if (root.UIRenderer) root.UIRenderer.showToast(t.micFallback, '🎤', 'border-amber-300');
    }
  }

  async function checkLessonAnswer() {
    const input = document.getElementById('se-answer-input');
    const raw = (input && input.value) || _selectedWords.map((i) => _wordBank[i]).join(' ');
    const res = analyzeSentence(raw, _activeLesson.en);
    _feedback = res;

    if (res.ok) {
      if (root.SoundManager) root.SoundManager.celebrate ? root.SoundManager.celebrate() : root.SoundManager.correct();
      if (_activeLesson.level > 0) {
        const firstTime = !_prog.completed[_activeLesson.level];
        _prog.completed[_activeLesson.level] = true;
        _prog.unlockedLevel = Math.max(_prog.unlockedLevel, Math.min(LESSONS.length, _activeLesson.level + 1));
        _prog.streak = (_prog.streak || 0) + 1;
        saveProgress();
        if (firstTime && root.AchievementSystem && root.AchievementSystem.recordWin) {
          root.AchievementSystem.recordWin({ source: 'english', stars: _activeLesson.level % 3 === 0 ? 3 : 2, xp: 25 });
        }
      } else if (root.AchievementSystem && root.AchievementSystem.recordWin) {
        root.AchievementSystem.recordWin({ source: 'english', stars: 1, xp: 15 });
      }
      if (root.AchievementSystem && root.AchievementSystem.spawnConfetti) {
        root.AchievementSystem.spawnConfetti(26);
      }
    } else {
      if (root.SoundManager) root.SoundManager.incorrect();
    }
    if (root.UIRenderer) root.UIRenderer.renderScreen('spoken-english');
  }

  function runGrammarCheck() {
    const input = document.getElementById('se-grammar-input');
    const raw = input ? input.value : '';
    const res = analyzeSentence(raw, null);
    _grammarResult = res;
    if (res.ok) {
      if (root.SoundManager) root.SoundManager.correct();
      if (root.AchievementSystem && root.AchievementSystem.recordWin) {
        root.AchievementSystem.recordWin({ source: 'english', stars: 1, xp: 12 });
      }
    } else {
      if (root.SoundManager) root.SoundManager.incorrect();
    }
    if (root.UIRenderer) root.UIRenderer.renderScreen('spoken-english');
  }

  function fillGrammarExample() {
    const examples = [
      'I am eager to join in Sales',
      'Let us discuss about the plan',
      'Please return back my book',
      'He is my cousin brother',
      'This game is more better'
    ];
    const pick = examples[Math.floor(Math.random() * examples.length)];
    const el = document.getElementById('se-grammar-input');
    if (el) el.value = pick;
    runGrammarCheck();
  }

  function renderFeedbackCard(res) {
    if (!res) return '';
    const t = ut();
    if (res.ok) {
      return `
        <div class="rounded-2xl p-3.5 bg-emerald-500/20 border-2 border-emerald-400 space-y-1.5">
          <div class="flex items-center gap-2 font-display font-black text-sm text-emerald-300">
            <span>✓</span><span>${esc(t.perfect)}</span>
          </div>
          <div class="text-sm font-bold text-white">${esc(res.corrected)}</div>
          <button type="button" onclick="SpokenEnglishCoach.speakPhrase('${jsStr(res.corrected)}', 0.92)" class="btn-3d mt-1 px-3 py-1.5 rounded-xl bg-emerald-400 text-void text-[11px] font-black">🔊 ${esc(t.listenNormal)}</button>
        </div>
      `;
    }
    return `
      <div class="rounded-2xl p-3.5 bg-black/45 border-2 border-rose-400/75 space-y-2.5">
        <div class="rounded-xl p-2.5 bg-rose-500/20 border border-rose-400/60">
          <div class="text-[10px] font-bold text-rose-200 uppercase">${esc(t.yourLabel)}</div>
          <div class="text-sm font-bold text-rose-300">✕ ${esc(res.original || '—')}</div>
          ${res.issues && res.issues.length ? `<div class="text-[11px] text-rose-100 mt-1">• ${esc(res.issues.map((x) => x.tip).join(' '))}</div>` : (res.reason ? `<div class="text-[11px] text-rose-100 mt-1">${esc(res.reason)}</div>` : '')}
        </div>
        ${res.corrected ? `
          <div class="rounded-xl p-2.5 bg-emerald-500/20 border border-emerald-400/60">
            <div class="text-[10px] font-bold text-emerald-200 uppercase">${esc(t.correctLabel)}</div>
            <div class="text-sm font-bold text-emerald-300">✓ ${esc(res.corrected)}</div>
          </div>
        ` : ''}
        <div class="flex items-center justify-between gap-2">
          <div class="text-[11px] font-bold text-amber-200">${esc(t.mistakeBanner)}</div>
          ${res.corrected ? `<button type="button" onclick="SpokenEnglishCoach.speakPhrase('${jsStr(res.corrected)}', 0.85)" class="btn-3d px-3 py-1.5 rounded-xl bg-amber-400 text-void text-[11px] font-black shrink-0">🔊 ${esc(t.listenSlow)}</button>` : ''}
        </div>
      </div>
    `;
  }

  function renderScreen() {
    const t = ut();
    const lang = getLang();

    if (_view === 'grammar') {
      return `
        <div class="flex-1 flex flex-col overflow-hidden screen-transition">
          <header class="flex items-center justify-between gap-2 px-3 pt-3 pb-2 shrink-0 bg-slate-950/60 backdrop-blur-md border-b border-white/10">
            <div class="flex items-center gap-1.5 shrink-0">
              <button onclick="SoundManager.click(); SpokenEnglishCoach.openHub()" class="btn-3d w-9 h-9 rounded-xl glass-card flex items-center justify-center text-white">←</button>
              <button onclick="SoundManager.click(); Router.navigate('home')" aria-label="Home" class="btn-3d w-9 h-9 rounded-xl glass-card flex items-center justify-center text-white text-sm">🏠</button>
            </div>
            <h1 class="font-display font-black text-sm text-white truncate">${esc(t.grammarLab)}</h1>
            <button onclick="SoundManager.click(); Router.navigate('trophies')" class="btn-3d px-2.5 py-1.5 rounded-xl bg-amber-400/20 border border-amber-300/40 text-xs font-black text-amber-200 tabular-nums">⭐ ${root.AchievementSystem ? root.AchievementSystem.getStars() : 0}</button>
          </header>
          <div class="flex-1 overflow-y-auto no-scrollbar px-4 pb-[84px] space-y-3 pt-2">
            <div class="glossy-3d-card rounded-2xl p-3 text-xs font-medium text-indigo-100 border border-indigo-400/30">${esc(t.grammarSub)}</div>
            <div class="glossy-3d-card rounded-3xl p-4 space-y-3">
              <textarea id="se-grammar-input" rows="3" placeholder="e.g. I am eager to join in Sales" class="w-full rounded-2xl bg-black/45 border border-white/25 p-3 text-sm font-bold text-white">${_grammarResult ? esc(_grammarResult.original) : ''}</textarea>
              <div class="grid grid-cols-2 gap-2">
                <button type="button" onclick="SpokenEnglishCoach.runGrammarCheck()" class="btn-3d btn-3d-gold py-3 rounded-2xl font-display font-black text-xs text-void">✓ ${esc(t.checkGrammar)}</button>
                <button type="button" onclick="SpokenEnglishCoach.fillGrammarExample()" class="btn-3d glass-card py-3 rounded-2xl font-bold text-xs text-cyan-200">💡 ${esc(t.sampleBtn)}</button>
              </div>
              ${renderFeedbackCard(_grammarResult)}
            </div>
          </div>
        </div>
      `;
    }

    if (_view === 'lesson' || _view === 'endless') {
      const L = _activeLesson;
      const nativeMean = lang === 'bn' ? L.bn : lang === 'hi' ? L.hi : L.bn;
      const nativePron = lang === 'bn' ? L.pronBn : lang === 'hi' ? L.pronHi : '';
      const tip = lang === 'bn' ? L.tipBn : lang === 'hi' ? L.tipHi : L.tipEn;
      const hasNext = true; // Level 1..54 unique topics + Level 55..∞ dynamic Q&A
      const nextLv = Math.max(1, (Number(L.level) || 54) + 1);
      return `
        <div class="flex-1 flex flex-col overflow-hidden screen-transition">
          <header class="flex items-center justify-between gap-2 px-3 pt-3 pb-2 shrink-0 bg-slate-950/60 backdrop-blur-md border-b border-white/10">
            <div class="flex items-center gap-1.5 shrink-0">
              <button onclick="SoundManager.click(); SpokenEnglishCoach.openHub()" class="btn-3d w-9 h-9 rounded-xl glass-card flex items-center justify-center text-white">←</button>
              <button onclick="SoundManager.click(); Router.navigate('home')" aria-label="Home" class="btn-3d w-9 h-9 rounded-xl glass-card flex items-center justify-center text-white text-sm">🏠</button>
            </div>
            <h1 class="font-display font-black text-sm text-white truncate">${L.level <= 54 ? `${esc(t.levelWord)} ${L.level}/54` : `${esc(t.levelWord)} ${L.level} (∞)`}</h1>
            <span class="text-[11px] font-bold text-amber-300 whitespace-nowrap">${esc(L.topic)}</span>
          </header>
          <div class="flex-1 overflow-y-auto no-scrollbar px-4 pb-[84px] space-y-3 pt-2">
            <div class="glossy-3d-card rounded-2xl p-2.5 px-3 text-xs font-semibold text-indigo-100 border border-indigo-400/30">${esc(t.sayPrompt)} <span class="text-white font-bold">${esc(L.en)}</span></div>

            <section class="glossy-3d-card rounded-3xl p-4 space-y-3 border-amber-300/60">
              <div class="text-center space-y-1">
                <div class="text-[10px] font-bold text-cyan-200 uppercase">${esc(t.meaningLabel)}</div>
                <div class="text-base font-extrabold text-white">${esc(nativeMean)}</div>
                ${lang === 'en' ? `<div class="text-[11px] text-purple-200/80">${esc(L.hi)}</div>` : ''}
                ${nativePron ? `<div class="text-[11px] text-amber-200 font-semibold">🗣️ ${esc(nativePron)}</div>` : ''}
              </div>

              <div class="grid grid-cols-3 gap-2">
                <button type="button" onclick="SpokenEnglishCoach.speakPhrase('${jsStr(L.en)}', 0.92)" class="btn-3d btn-3d-cyan py-2.5 rounded-xl font-black text-xs text-void">🔊 ${esc(t.listenNormal)}</button>
                <button type="button" onclick="SpokenEnglishCoach.speakPhrase('${jsStr(L.en)}', 0.68)" class="btn-3d glass-card py-2.5 rounded-xl font-bold text-xs text-amber-200">🐢 ${esc(t.listenSlow)}</button>
                <button id="se-mic-btn" type="button" onclick="SpokenEnglishCoach.startMic()" class="btn-3d btn-3d-pink py-2.5 rounded-xl font-black text-xs text-white">🎤 ${esc(t.speakBtn)}</button>
              </div>

              <div class="text-[11px] text-purple-100 bg-black/30 rounded-xl px-3 py-2 border border-white/10">💡 <b>${esc(t.whyLabel)}:</b> ${esc(tip)}</div>
            </section>

            <section class="glossy-3d-card rounded-3xl p-4 space-y-3">
              <div class="text-xs font-bold text-cyan-200">${esc(t.buildLabel)}</div>
              <div id="se-word-bank" class="flex flex-wrap gap-2">
                ${_wordBank.map((w, i) => {
                  const used = _selectedWords.includes(i);
                  return `<button type="button" onclick="SpokenEnglishCoach.toggleWord(${i})" class="btn-3d px-3 py-2 rounded-xl text-xs font-bold border ${used ? 'bg-electricCyan text-void border-cyan-100 scale-95' : 'glossy-3d-card text-white border-white/25'}">${esc(w)}</button>`;
                }).join('')}
              </div>
              <input id="se-answer-input" type="text" placeholder="${esc(t.typePlaceholder)}" value="${esc(_selectedWords.map((i) => _wordBank[i]).join(' '))}" class="w-full rounded-xl bg-black/45 border border-white/25 px-3 py-2.5 text-sm font-bold text-white" />
              <div class="grid grid-cols-3 gap-2">
                <button type="button" onclick="SpokenEnglishCoach.clearAnswer()" class="btn-3d glass-card py-2.5 rounded-xl text-xs font-bold text-slate-200">${esc(t.clearWords)}</button>
                <button type="button" onclick="SpokenEnglishCoach.checkLessonAnswer()" class="btn-3d btn-3d-gold col-span-2 py-2.5 rounded-xl font-display font-black text-xs text-void">✓ ${esc(t.checkBtn)}</button>
              </div>

              ${renderFeedbackCard(_feedback)}

              ${_feedback && _feedback.ok ? `
                <button type="button" onclick="${nextLv <= 54 ? `SpokenEnglishCoach.openLesson(${nextLv})` : `SpokenEnglishCoach.openEndless(${nextLv})`}" class="btn-3d btn-3d-pink w-full py-3 rounded-2xl font-display font-black text-xs text-white">
                  ${esc(hasNext ? `${t.nextBtn} (${nextLv})` : t.endlessBtn)} →
                </button>
              ` : ''}
            </section>
          </div>
        </div>
      `;
    }

    // --- HUB VIEW ---
    const doneCount = Object.keys(_prog.completed || {}).length;
    const renderTier = (label, icon, items, colorCls) => `
      <div class="space-y-2">
        <div class="flex items-center justify-between">
          <h3 class="font-display font-black text-xs ${colorCls}">${icon} ${esc(label)}</h3>
        </div>
        <div class="grid grid-cols-3 gap-2">
          ${items.map((l) => {
            const done = Boolean(_prog.completed && _prog.completed[l.level]);
            return `
              <button type="button" onclick="SoundManager.click(); SpokenEnglishCoach.openLesson(${l.level})" class="btn-3d glossy-3d-card rounded-2xl p-2.5 text-left border ${done ? 'border-emerald-400/80' : 'border-white/20'}">
                <div class="flex items-center justify-between">
                  <span class="font-display font-black text-[11px] ${done ? 'text-emerald-300' : 'text-amber-300'}">L${l.level}</span>
                  <span>${done ? '✅' : '🎙️'}</span>
                </div>
                <div class="text-[10px] font-bold text-white truncate mt-1">${esc(l.topic)}</div>
              </button>
            `;
          }).join('')}
        </div>
      </div>
    `;

    return `
      <div class="flex-1 flex flex-col overflow-hidden screen-transition">
        ${root.UIRenderer.renderTopBar({ title: t.title })}
        <div class="flex-1 overflow-y-auto no-scrollbar px-4 pb-[84px] space-y-3.5 pt-2">
          <div class="glossy-3d-card rounded-2xl p-3 flex items-center justify-between border border-indigo-400/30">
            <div>
              <div class="font-display font-black text-sm text-white">${esc(t.title)}</div>
              <div class="text-[11px] text-indigo-100/80">${esc(t.sub)}</div>
            </div>
            <div class="text-2xl">🗣️</div>
          </div>

          <div class="grid grid-cols-2 gap-2.5">
            <button type="button" onclick="SoundManager.click(); SpokenEnglishCoach.openGrammarLab()" class="btn-3d glossy-3d-card rounded-2xl p-3 text-left border-rose-400/60 bg-gradient-to-br from-rose-500/25 to-purple-900/60">
              <div class="text-xl">🔍</div>
              <div class="font-display font-black text-xs text-white mt-1">${esc(t.grammarLab)}</div>
              <div class="text-[10px] text-rose-200 mt-0.5">✕ → ✓ Instant Fix</div>
            </button>
            <button type="button" onclick="SoundManager.click(); SpokenEnglishCoach.openEndless()" class="btn-3d glossy-3d-card rounded-2xl p-3 text-left border-cyan-400/60 bg-gradient-to-br from-cyan-500/25 to-indigo-900/60">
              <div class="text-xl">♾️</div>
              <div class="font-display font-black text-xs text-white mt-1">${esc(t.endlessBtn)}</div>
              <div class="text-[10px] text-cyan-200 mt-0.5 tabular-nums">${esc(t.completed)}: ${doneCount}/54</div>
            </button>
          </div>

          ${renderTier(t.kidsTier, '🌱', LESSONS.slice(0, 18), 'text-emerald-300')}
          ${renderTier(t.juniorTier, '🚀', LESSONS.slice(18, 36), 'text-cyan-300')}
          ${renderTier(t.advTier, '👑', LESSONS.slice(36, 54), 'text-amber-300')}
        </div>
      </div>
    `;
  }

  root.SpokenEnglishCoach = {
    LESSONS,
    analyzeSentence,
    openHub,
    openLesson,
    openEndless,
    openGrammarLab,
    speakPhrase,
    toggleWord,
    clearAnswer,
    startMic,
    checkLessonAnswer,
    runGrammarCheck,
    fillGrammarExample,
    renderScreen
  };
})(window);
