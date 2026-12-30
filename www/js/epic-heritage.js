/**
 * Brain Challenge — Epic Heritage & Gita Hub
 * Completely separate from kids' rhymes: dignified trilingual (bn / hi / en)
 * Valmiki Ramayana (7 Kandas), Vedavyasa Mahabharata (Core Parvas), and
 * Srimad Bhagavad Gita (Key Shlokas, 18 Chapters Essence, Life Solutions Guide, Quiz).
 * Philosophy: Story & Wisdom First, Chapter Quiz Right After Reading!
 */
(function (root) {
  'use strict';

  const READ_KEY = 'bc_heritage_read_v1';

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function getLang() {
    return root.getGlobalLang ? root.getGlobalLang() : 'en';
  }

  function loadRead() {
    try { return JSON.parse(localStorage.getItem(READ_KEY) || '{}'); } catch (e) { return {}; }
  }
  let _readMap = loadRead();
  function markRead(id) {
    _readMap[id] = true;
    try { localStorage.setItem(READ_KEY, JSON.stringify(_readMap)); } catch (e) {}
  }

  function speakNarration(text, langKey) {
    const k = langKey || getLang();
    const lc = k === 'bn' ? 'bn-IN' : k === 'hi' ? 'hi-IN' : 'en-IN';
    if (root.HumanVoiceEngine) {
      root.HumanVoiceEngine.speak(text, lc, { mode: 'story', rate: 0.87, pitch: 1.04, force: true });
    } else if (root.NaturalVoiceEngine) {
      root.NaturalVoiceEngine.speak(text, lc, { mode: 'story', rate: 0.88, pitch: 1.04, force: true });
    } else if (root.VoiceEngine) {
      root.VoiceEngine.speak(text, lc, { rate: 0.88, pitch: 1.04, force: true, chime: 'fact' });
    }
  }

  /* --------------------------------------------------------------------------
   * 1. VALMIKI RAMAYANA — 7 Authentic Kandas (bn / hi / en + Chapter Quizzes)
   * -------------------------------------------------------------------------- */
  const RAMAYANA = [
    {
      id: 'ram-1', num: 1, icon: '🏹',
      title: { bn: 'বালকাণ্ড', hi: 'बालकाण्ड', en: 'Bala Kanda' },
      story: {
        bn: 'অযোধ্যার রাজা দশরথ ও তিন রানী কৌশল্যা, কৈকেয়ী ও সুমিত্রার ঘরে শ্রীরাম, ভরত, লক্ষ্মণ ও শত্রুঘ্নের জন্ম হয়। মহর্ষি বিশ্বামিত্র শ্রীরাম ও লক্ষ্মণকে যজ্ঞরক্ষার জন্য নিয়ে যান এবং তাঁদের দিব্য অস্ত্র শিক্ষা দেন। এরপর মিথিলায় রাজা জনকের স্বয়ম্বরে শ্রীরাম শিবের ধনু ভঙ্গ করে মাতা সীতাকে বিবাহ করেন।',
        hi: 'अयोध्या के राजा दशरथ के घर श्रीराम, भरत, लक्ष्मण और शत्रुघ्न का जन्म हुआ। महर्षि विश्वामित्र राम-लक्ष्मण को यज्ञ की रक्षा हेतु ले गए और दिव्यास्त्रों का ज्ञान दिया। मिथिला में राजा जनक के स्वयंवर में श्रीराम ने शिव-धनुष तोड़कर माता सीता से विवाह किया।',
        en: 'In Ayodhya, King Dasharatha welcomes four noble sons: Rama, Bharata, Lakshmana, and Shatrughna. Sage Vishwamitra guides young Rama and Lakshmana to protect sacred rites and teaches them discipline and courage. Later in Mithila, Rama lifts and breaks Shiva’s mighty bow at King Janaka’s assembly, winning the hand of Sita.'
      },
      lesson: {
        bn: 'সঠিক গুরু ও শৃঙ্খলা মানুষের ভেতরের শ্রেষ্ঠ শক্তিকে জাগ্রত করে।',
        hi: 'सच्चे गुरु और अनुशासन से ही भीतर की श्रेष्ठ शक्ति जागती है।',
        en: 'True teachers and self-discipline awaken inner greatness.'
      },
      quiz: [
        { q: { bn: 'রামায়ণের রচয়িতা কে?', hi: 'रामायण के रचयिता कौन हैं?', en: 'Who composed the original Sanskrit Ramayana?' }, opts: [['মহর্ষি বাল্মীকি', 'महर्षि वाल्मीकि', 'Sage Valmiki'], ['কালিদাস', 'कालिदास', 'Kalidasa'], ['তুলসীদাস', 'तुलसीदास', 'Tulsidas']], ans: 0 },
        { q: { bn: 'শ্রীরাম কোথায় শিবধনু ভঙ্গ করেন?', hi: 'श्रीराम ने शिव-धनुष कहाँ तोड़ा था?', en: 'Where did Rama break Shiva’s bow?' }, opts: [['অযোধ্যা', 'अयोध्या', 'Ayodhya'], ['মিথিলা', 'मिथिला', 'Mithila'], ['লঙ্কা', 'लंका', 'Lanka']], ans: 1 },
        { q: { bn: 'রাম ও লক্ষ্মণকে অস্ত্র শিক্ষা দেন কে?', hi: 'राम-लक्ष्मण को यज्ञ रक्षा के लिए कौन ले गए?', en: 'Which sage took Rama and Lakshmana to guard the yajna?' }, opts: [['বিশ্বামিত্র', 'विश्वामित्र', 'Vishwamitra'], ['দুর্বাসা', 'दुर्वासा', 'Durvasa'], ['নারদ', 'नारद', 'Narada']], ans: 0 }
      ]
    },
    {
      id: 'ram-2', num: 2, icon: '👑',
      title: { bn: 'অযোধ্যাকাণ্ড', hi: 'अयोध्याकाण्ड', en: 'Ayodhya Kanda' },
      story: {
        bn: 'শ্রীরামের যৌবরাজ্য অভিষেকের ঠিক আগে মন্থরার কথায় প্রভাবিত হয়ে রানী কৈকেয়ী রাজা দশরথের কাছে দুটি বর চান — ভরতের রাজ্যাভিষেক ও রামের চৌদ্দ বছরের বনবাস। পিতার সত্যরক্ষার জন্য শ্রীরাম হাসিমুখে বনবাস মেনে নেন; সীতা ও লক্ষ্মণও তাঁর সঙ্গী হন। ভরত অযোধ্যার সিংহাসন প্রত্যাখ্যান করে রামের পাদুকা রেখে রাজ্য শাসন করেন।',
        hi: 'श्रीराम के राज्याभिषेक से पूर्व मंथरा के कहने पर रानी कैकेयी ने भरत के लिए राजसिंहासन और राम के लिए चौदह वर्ष का वनवास माँगा। पिता के वचन की रक्षा हेतु श्रीराम ने शांत भाव से वनवास स्वीकार किया। माता सीता और लक्ष्मण भी उनके साथ गए। भरत ने सिंहासन पर बैठने के बजाय राम की चरण-पादुकाएँ रखकर राज्य सँभाला।',
        en: 'Just before Rama’s coronation, Queen Kaikeyi asks King Dasharatha for two promised boons: Bharata as king and Rama exiled for fourteen years. To honor his father’s word, Rama accepts calmly without anger. Sita and Lakshmana join him, while loyal Bharata refuses the throne and rules humbly placing Rama’s sandals upon it.'
      },
      lesson: {
        bn: 'কঠিন পরিস্থিতিতেও সত্য, পিতৃভক্তি ও শান্ত চিত্তে কর্তব্য পালন করা শ্রেষ্ঠ ধর্ম।',
        hi: 'कठिन परिस्थिति में भी सत्य, वचनपालन और धैर्य ही सबसे बड़ा धर्म है।',
        en: 'Keeping one’s word with calm dignity is true strength.'
      },
      quiz: [
        { q: { bn: 'শ্রীরাম কত বছরের জন্য বনবাসে যান?', hi: 'श्रीराम कितने वर्षों के वनवास गए?', en: 'For how many years was Rama exiled?' }, opts: [['১২ বছর', '12 वर्ष', '12 years'], ['১৪ বছর', '14 वर्ष', '14 years'], ['১০ বছর', '10 वर्ष', '10 years']], ans: 1 },
        { q: { bn: 'ভরত সিংহাসনে কী রেখে রাজ্য পরিচালনা করেন?', hi: 'भरत ने सिंहासन पर क्या रखकर शासन किया?', en: 'What did Bharata place on the throne as a symbol of Rama?' }, opts: [['মুকুট', 'मुकुट', 'Crown'], ['রামের পাদুকা', 'राम की चरण-पादुका', 'Rama’s sandals'], ['ধনুক', 'धनुष', 'Bow']], ans: 1 },
        { q: { bn: 'কৈকেয়ীকে কুপরামর্শ দিয়েছিল কে?', hi: 'कैकेयी को किसने बहकाया था?', en: 'Who misguided Queen Kaikeyi?' }, opts: [['মন্থরা', 'मंथरा', 'Manthara'], ['সুমিত্রা', 'सुमित्रा', 'Sumitra'], ['শবরী', 'शबरी', 'Shabari']], ans: 0 }
      ]
    },
    {
      id: 'ram-3', num: 3, icon: '🌿',
      title: { bn: 'অরণ্যকাণ্ড', hi: 'अरण्यकाण्ड', en: 'Aranya Kanda' },
      story: {
        bn: 'দণ্ডকারণ্য ও পঞ্চবটীতে রাম, সীতা ও লক্ষ্মণ সরল ঋষিদের আশ্রয়ে বসবাস করেন। এই সময়ে রাক্ষসরাজ রাবণ মারীচের মায়াহরিণের ছলনায় রাম ও লক্ষ্মণকে দূরে সরিয়ে সীতাকে অপহরণ করে লঙ্কায় নিয়ে যান। বৃদ্ধ পক্ষীরাজ জটায়ু সীতাকে বাঁচাতে রাবণের সাথে অকুতোভয়ে লড়াই করে প্রাণ দেন।',
        hi: 'दंडकारण्य और पंचवटी में श्रीराम, सीता और लक्ष्मण ने सादा जीवन बिताया। रावण ने मारीच को स्वर्ण-मृग बनाकर राम-लक्ष्मण को दूर भेजा और माता सीता का हरण कर लिया। पक्षीराज जटायु ने सीता की रक्षा हेतु अपने प्राण न्योछावर कर दिए।',
        en: 'Living simply in Panchavati, Rama protects forest sages. Deceiving them with Maricha disguised as a golden deer, Ravana abducts Sita. The brave elder eagle Jatayu fights fiercely to defend her, sacrificing his life in the service of dharma.'
      },
      lesson: {
        bn: 'অন্যায়ের বিরুদ্ধে রুখে দাঁড়াতে শক্তি নয়, সাহস ও সৎ মন লাগে — জটায়ু তার প্রমাণ।',
        hi: 'अन्याय का विरोध करने के लिए केवल बल नहीं, साहस और सत्यनिष्ठा चाहिए — जटायु इसके प्रमाण हैं।',
        en: 'Courage means standing up for what is right, even against great odds.'
      },
      quiz: [
        { q: { bn: 'সীতাকে বাঁচাতে রাবণের সাথে লড়াই করেন কে?', hi: 'सीता की रक्षा करते हुए किसने प्राण त्याग दिए?', en: 'Who fought Ravana courageously to rescue Sita?' }, opts: [['জটায়ু', 'जटायु', 'Jatayu'], ['সুবাহু', 'सुबाहु', 'Subahu'], ['বিভীষণ', 'विभीषण', 'Vibhishana']], ans: 0 },
        { q: { bn: 'রাবণ কোন মায়া রূপ ব্যবহার করে রামকে দূরে সরায়?', hi: 'मारीच किस रूप में आया था?', en: 'What illusion lured Rama away from Panchavati?' }, opts: [['সোনার হরিণ', 'स्वर्ण मृग', 'Golden deer'], ['সাদা ঘোড়া', 'सफेद घोड़ा', 'White horse'], ['ময়ূর', 'मोर', 'Peacock']], ans: 0 },
        { q: { bn: 'রাম-সীতা কোথায় কুঁড়েঘর তৈরি করেন?', hi: 'राम-सीता ने वन में कुटिया कहाँ बनाई?', en: 'Where did Rama, Sita, and Lakshmana build their forest cottage?' }, opts: [['পঞ্চবটী', 'पंचवटी', 'Panchavati'], ['মিথিলা', 'मिथिला', 'Mithila'], ['কিষ্কিন্ধ্যা', 'किष्किंधा', 'Kishkindha']], ans: 0 }
      ]
    },
    {
      id: 'ram-4', num: 4, icon: '🤝',
      title: { bn: 'কিষ্কিন্ধ্যাকাণ্ড', hi: 'किष्किंधाकाण्ड', en: 'Kishkindha Kanda' },
      story: {
        bn: 'সীতার সন্ধানে বেরিয়ে রাম ও লক্ষ্মণের সাথে ভক্ত হনুমান এবং সুগ্রীবের দেখা হয়। অগ্নিকে সাক্ষী রেখে রাম ও সুগ্রীবের মিত্রতা হয়। এরপর সুগ্রীব বানরসেনাকে চারদিকে পাঠান। দক্ষিণে সমুদ্রতীরে সম্পাতির কাছ থেকে লঙ্কার খবর পেয়ে হনুমান নিজের সুপ্ত শক্তি স্মরণ করেন।',
        hi: 'सीता की खोज में श्रीराम की भेंट भक्त हनुमान और सुग्रीव से हुई। राम-सुग्रीव में पवित्र मित्रता हुई। सुग्रीव ने वानर सेना को चारों दिशाओं में भेजा। दक्षिण तट पर संपाती से लंका का समाचार सुनकर हनुमान ने अपनी शक्ति पहचानी।',
        en: 'Searching for Sita, Rama meets devoted Hanuman and forms a sacred friendship with Sugriva. After united efforts, Sugriva sends search parties in all directions. On the southern shore, Sampati reveals Sita is across the ocean in Lanka, inspiring Hanuman to recall his hidden strength.'
      },
      lesson: {
        bn: 'প্রকৃত বন্ধুত্ব ও দলগত সহযোগিতা অসম্ভবকেও সম্ভব করে তোলে।',
        hi: 'सच्ची मित्रता और सहयोग से कठिनतम कार्य भी संभव हो जाता है।',
        en: 'True friendship and teamwork unlock hidden potential.'
      },
      quiz: [
        { q: { bn: 'রাম ও সুগ্রীবের মিত্রতা করিয়ে দেন কে?', hi: 'राम और सुग्रीव की मित्रता किसने कराई?', en: 'Who introduced Rama and Sugriva?' }, opts: [['হনুমান', 'हनुमान', 'Hanuman'], ['অঙ্গদ', 'अंगद', 'Angada'], ['নল', 'नल', 'Nala']], ans: 0 },
        { q: { bn: 'লঙ্কায় সীতার অবস্থান কে জানান?', hi: 'लंका में सीता का पता किस पक्षी ने बताया?', en: 'Who told the searchers that Sita was in Lanka?' }, opts: [['সম্পাতি', 'संपाती', 'Sampati'], ['কাক', 'कौआ', 'Crow'], ['বক', 'बगुला', 'Crane']], ans: 0 },
        { q: { bn: 'কিষ্কিন্ধ্যার রাজা কে হন?', hi: 'किष्किंधा के राजा कौन बने?', en: 'Who became king of Kishkindha?' }, opts: [['সুগ্রীব', 'सुग्रीव', 'Sugriva'], ['রাবণ', 'रावण', 'Ravana'], ['জনকের পুত্র', 'जनक पुत्र', 'Janaka']], ans: 0 }
      ]
    },
    {
      id: 'ram-5', num: 5, icon: '🌊',
      title: { bn: 'সুন্দরকাণ্ড', hi: 'सुंदरकाण्ड', en: 'Sundara Kanda' },
      story: {
        bn: 'ভক্ত হনুমান এক লাফে বিশাল সমুদ্র পার হয়ে লঙ্কায় পৌঁছান। অশোকবনে মাতা সীতাকে খুঁজে পেয়ে তিনি শ্রীরামের অঙ্গুরীয় দেন ও সাহস জোগান। রাবণের সভায় ভয় না পেয়ে তিনি ধর্মের কথা বলেন এবং অক্ষয়বনের পর লঙ্কার অহংকার চূর্ণ করে নিরাপদে রামের কাছে ফিরে আসেন।',
        hi: 'हनुमान जी एक विशाल छलांग में समुद्र पार कर लंका पहुँचे। अशोक वाटिका में माता सीता को श्रीराम की मुद्रिका देकर उन्हें धैर्य बंधाया। रावण की सभा में निर्भीक होकर सत्य का संदेश दिया और सकुशल लौटकर शुभ समाचार सुनाया।',
        en: 'Hanuman leaps bravely across the vast ocean into Lanka. Discovering Sita in Ashoka Grove, he hands her Rama’s signet ring and restores her hope. Fearlessly speaking truth in Ravana’s court, he returns triumphantly to Rama with joyful news.'
      },
      lesson: {
        bn: 'আত্মবিশ্বাস, নম্রতা ও নিঃস্বার্থ সেবা থাকলে কোনো সাগরই অতিক্রম করা কঠিন নয়।',
        hi: 'आत्मविश्वास, विनम्रता और निःस्वार्थ सेवा के आगे कोई भी समुद्र बड़ा नहीं।',
        en: 'Faith, humility, and selfless service can cross any ocean.'
      },
      quiz: [
        { q: { bn: 'হনুমান সীতাকে লঙ্কার কোন স্থানে খুঁজে পান?', hi: 'हनुमान ने माता सीता को कहाँ पाया?', en: 'Where in Lanka did Hanuman find Sita?' }, opts: [['অশোকবন', 'अशोक वाटिका', 'Ashoka Grove'], ['সোনালি প্রাসাদ', 'स्वर्ण महल', 'Golden Palace'], ['সমুদ্রতীর', 'समुद्र तट', 'Seashore']], ans: 0 },
        { q: { bn: 'রামের চিহ্ন হিসেবে হনুমান সীতাকে কী দেন?', hi: 'हनुमान ने श्रीराम की निशानी क्या दी?', en: 'What token from Rama did Hanuman give Sita?' }, opts: [['আংটি (অঙ্গুরীয়)', 'मुद्रिका (अँगूठी)', 'Signet ring'], ['বাঁশি', 'बांसुरी', 'Flute'], ['মালা', 'माला', 'Garland']], ans: 0 },
        { q: { bn: 'সুন্দরকাণ্ডের প্রধান বীর চরিত্র কে?', hi: 'सुंदरकाण्ड के मुख्य प्रेरक नायक कौन हैं?', en: 'Who is the central hero of Sundara Kanda?' }, opts: [['হনুমান', 'हनुमान', 'Hanuman'], ['কুম্ভকর্ণ', 'कुंभकर्ण', 'Kumbhakarna'], ['মন্থরা', 'मंथरा', 'Manthara']], ans: 0 }
      ]
    },
    {
      id: 'ram-6', num: 6, icon: '⚔️',
      title: { bn: 'যুদ্ধকাণ্ড', hi: 'युद्धकाण्ड', en: 'Yuddha Kanda' },
      story: {
        bn: 'নল ও নীলের নেতৃত্বে বানরসেনা সমুদ্রের ওপর সেতু নির্মাণ করে। সত্য ও ধর্মের পক্ষ নিয়ে রাবণের ভাই বিভীষণ রামের আশ্রয় নেন। দীর্ঘ ও ন্যায়নিষ্ঠ যুদ্ধে শ্রীরাম অহংকারী রাবণকে পরাজিত করেন এবং অশুভের ওপর শুভের বিজয় প্রতিষ্ঠিত হয়। এরপর সবাই পুষ্পক রথে অযোধ্যায় ফিরে আসেন।',
        hi: 'नल-नील की अगुवाई में वानर सेना ने समुद्र पर सेतु बनाया। रावण के छोटे भाई विभीषण धर्म के पक्ष में श्रीराम की शरण में आए। महायुद्ध में श्रीराम ने अहंकारी रावण को परास्त किया। अधर्म पर धर्म की विजय के साथ श्रीराम अयोध्या लौटे।',
        en: 'Led by Nala and Nila, the army builds a bridge across the ocean to Lanka. Ravana’s righteous brother Vibhishana joins Rama for truth’s sake. In a decisive battle, Rama overcomes arrogance and injustice, rescues Sita, and returns home to Ayodhya amid glowing lamps — celebrated as Deepavali.'
      },
      lesson: {
        bn: 'অহংকার যত বড়ই হোক, সত্য ও বিনয়ের কাছে শেষ পর্যন্ত পরাজিত হয়।',
        hi: 'अहंकार कितना भी बड़ा क्यों न हो, अंत में सत्य की ही विजय होती है।',
        en: 'Truth and humility always triumph over arrogance.'
      },
      quiz: [
        { q: { bn: 'রাবণের কোন ভাই ধর্মের পক্ষে রামের শরণ নেন?', hi: 'रावण के कौन से भाई राम की शरण में आए?', en: 'Which brother of Ravana sided with dharma and Rama?' }, opts: [['বিভীষণ', 'विभीषण', 'Vibhishana'], ['কুম্ভকর্ণ', 'कुंभकर्ण', 'Kumbhakarna'], ['ইন্দ্রজিৎ', 'इंद्रजीत', 'Indrajit']], ans: 0 },
        { q: { bn: 'সমুদ্রের ওপর সেতু নির্মাণের মূল কারিগর কারা?', hi: 'राम-सेतु के मुख्य शिल्पी कौन थे?', en: 'Who led the building of the bridge across the sea?' }, opts: [['নল ও নীল', 'नल और नील', 'Nala & Nila'], ['ভরত ও শত্রুঘ্ন', 'भरत-शत्रुघ्न', 'Bharata & Shatrughna'], ['দশরথ', 'दशरथ', 'Dasharatha']], ans: 0 },
        { q: { bn: 'অযোধ্যায় শ্রীরামের প্রত্যাবর্তন কোন উৎসব হিসেবে পালিত হয়?', hi: 'राम के अयोध्या लौटने की खुशी में कौन सा पर्व मनाया जाता है?', en: 'Which festival celebrates Rama’s joyful return to Ayodhya?' }, opts: [['দীপাবলি', 'दीपावली', 'Deepavali'], ['হোলি', 'होली', 'Holi'], ['বৈশাখী', 'बैसाखी', 'Baisakhi']], ans: 0 }
      ]
    },
    {
      id: 'ram-7', num: 7, icon: '🌅',
      title: { bn: 'উত্তরকাণ্ড', hi: 'उत्तरकाण्ड', en: 'Uttara Kanda' },
      story: {
        bn: 'উত্তরকাণ্ডে ন্যায়পরায়ণ রামরাজ্যের আদর্শ বর্ণিত আছে যেখানে প্রজারা সুখে, নিরাপত্তায় ও শান্তিতে বসবাস করে। ঋষি বাল্মীকির আশ্রমে লব ও কুশ বেড়ে ওঠেন এবং তাঁর রচিত রামায়ণ গান করে শোনান। এই কাণ্ড আমাদের শেখায় যে একজন নেতার প্রথম দায়িত্ব সর্বদা প্রজার কল্যাণ।',
        hi: 'उत्तरकाण्ड में आदर्श रामराज्य का वर्णन है जहाँ सब सुख और न्याय से रहते हैं। महर्षि वाल्मीकि के आश्रम में लव और कुश बड़े होते हैं और संपूर्ण रामायण गाते हैं। यह काण्ड हमें सिखाता है कि नेतृत्व का पहला धर्म सबका कल्याण है।',
        en: 'Uttara Kanda describes the ideal harmony of Rama Rajya, where citizens live in fairness and peace. In Sage Valmiki’s hermitage, Lava and Kusha learn and sing the timeless Ramayana, reminding us that true leadership puts the welfare of all before oneself.'
      },
      lesson: {
        bn: 'ন্যায়, সহমর্মিতা ও দায়িত্ববোধই একটি সুখী সমাজের ভিত্তি।',
        hi: 'न्याय, संवेदना और कर्तव्यबोध ही आदर्श समाज की नींव हैं।',
        en: 'Fairness, compassion, and responsibility build a peaceful society.'
      },
      quiz: [
        { q: { bn: 'বাল্মীকির আশ্রমে কোন দুই ভাই রামায়ণ গান করেন?', hi: 'वाल्मीकि आश्रम में किन दो भाइयों ने रामायण गाई?', en: 'Which twin brothers sang the Ramayana in Valmiki’s hermitage?' }, opts: [['লব ও কুশ', 'लव और कुश', 'Lava & Kusha'], ['নল ও নীল', 'नल और नील', 'Nala & Nila'], ['নকুল ও সহদেব', 'नकुल और सहदेव', 'Nakul & Sahadev']], ans: 0 },
        { q: { bn: 'শ্রীরামের আদর্শ শাসনব্যবস্থাকে কী বলা হয়?', hi: 'श्रीराम के आदर्श शासन को क्या कहते हैं?', en: 'What is Rama’s ideal just rule called?' }, opts: [['রামরাজ্য', 'रामराज्य', 'Rama Rajya'], ['দ্বাপর', 'द्वापर', 'Dvapara'], ['বনবাস', 'वनवास', 'Exile']], ans: 0 },
        { q: { bn: 'বাল্মীকি রামায়ণে মোট কয়টি কাণ্ড আছে?', hi: 'वाल्मीकि रामायण में कुल कितने काण्ड हैं?', en: 'How many Kandas are in Valmiki Ramayana?' }, opts: [['৫', '5', '5'], ['৭', '7', '7'], ['১২', '12', '12']], ans: 1 }
      ]
    }
  ];

  /* --------------------------------------------------------------------------
   * 2. VEDAVYASA MAHABHARATA — 4 Core Parva Groups
   * -------------------------------------------------------------------------- */
  const MAHABHARATA = [
    {
      id: 'mah-1', num: 1, icon: '🏛️',
      title: { bn: 'আদিপর্ব', hi: 'आदिपर्व', en: 'Adi Parva' },
      story: {
        bn: 'মহর্ষি বেদব্যাস রচিত মহাভারতের সূচনা হয় হস্তিনাপুরের কুরুবংশের ইতিহাসে। ভীষ্মের মহান প্রতিজ্ঞা, পঞ্চপাণ্ডব (যুধিষ্ঠির, ভীম, অর্জুন, নকুল, সহদেব) ও শতকৌরবের জন্ম এবং দ্রোণাচার্যের কাছে অস্ত্রশিক্ষার কাহিনি এখানে রয়েছে। পাখির চোখে একাগ্র লক্ষ্যভেদের মাধ্যমে অর্জুন প্রমাণ করেন মনোযোগই সাফল্যের মূল চাবিকাঠি।',
        hi: 'महर्षि वेदव्यास रचित महाभारत का आरंभ हस्तिनापुर और भीष्म की महान प्रतिज्ञा से होता है। पाँचों पांडवों व सौ कौरवों ने गुरु द्रोणाचार्य से शिक्षा पाई। केवल चिड़िया की आँख देखकर अर्जुन ने सिखाया कि एकाग्रता ही सफलता की कुंजी है।',
        en: 'Sage Vedavyasa’s epic opens in Hastinapura with Bhishma’s noble vow. The five Pandavas and hundred Kauravas train under Guru Dronacharya. In the famous archery test, only Arjuna sees solely the bird’s eye — proving single-pointed focus wins every challenge.'
      },
      lesson: {
        bn: 'লক্ষ্য স্থির রেখে একাগ্র চিত্তে অনুশীলন করলে যে কোনো দক্ষতা আয়ত্ত করা যায়।',
        hi: 'पूर्ण एकाग्रता और अभ्यास से हर लक्ष्य प्राप्त किया जा सकता है।',
        en: 'Single-pointed focus transforms ordinary effort into mastery.'
      },
      quiz: [
        { q: { bn: 'মহাভারতের রচয়িতা কে?', hi: 'महाभारत के रचयिता कौन हैं?', en: 'Who authored the Mahabharata?' }, opts: [['মহর্ষি বেদব্যাস', 'महर्षि वेदव्यास', 'Sage Vedavyasa'], ['বাল্মীকি', 'वाल्मीकि', 'Valmiki'], ['চাণক্য', 'चाणक्य', 'Chanakya']], ans: 0 },
        { q: { bn: 'পাখির চোখে একাগ্র লক্ষ্যভেদ করেন কে?', hi: 'द्रोणाचार्य की परीक्षा में केवल चिड़िया की आँख किसने देखी?', en: 'Who saw only the bird’s eye in Drona’s test?' }, opts: [['অর্জুন', 'अर्जुन', 'Arjuna'], ['দুর্যোধন', 'दुर्योधन', 'Duryodhana'], ['নকুল', 'नकुल', 'Nakula']], ans: 0 },
        { q: { bn: 'পাণ্ডব ও কৌরবদের অস্ত্রগুরু কে ছিলেন?', hi: 'पांडवों और कौरवों के गुरु कौन थे?', en: 'Who was the archery teacher of Pandavas and Kauravas?' }, opts: [['দ্রোণাচার্য', 'द्रोणाचार्य', 'Dronacharya'], ['বিশ্বামিত্র', 'विश्वामित्र', 'Vishwamitra'], ['বশিষ্ঠ', 'वसिष्ठ', 'Vasishtha']], ans: 0 }
      ]
    },
    {
      id: 'mah-2', num: 2, icon: '🌲',
      title: { bn: 'সভা ও বনপর্ব', hi: 'सभा एवं वनपर्व', en: 'Sabha & Vana Parva' },
      story: {
        bn: 'দ्यूতক্রীড়ার ছলনায় সব হারিয়ে পাণ্ডবরা বারো বছর বনবাসে যান। বনবাসে তাঁরা অসংখ্য ঋষির কাছে ধৈর্য ও নীতিশিক্ষা লাভ করেন। যক্ষপ্রশ্নের উত্তরে যুধিষ্ঠির অসাধারণ প্রজ্ঞার পরিচয় দেন — বলেন মানুষের সবচেয়ে বড় সম্পদ জ্ঞান, সবচেয়ে বড় ধর্ম দয়া, এবং প্রতিদিন মানুষ সত্য ভুলে যায় এটাই সবচেয়ে বড় আশ্চর্য।',
        hi: 'कपट-द्योत में राज्य खोकर पांडव बारह वर्ष वन में रहे। वन में उन्होंने धैर्य और नीति सीखी। यक्ष-प्रश्न के समय युधिष्ठिर ने विवेक से सभी उत्तर दिए और सिद्ध किया कि संकट में भी शांत बुद्धि सबसे बड़ी शक्ति है।',
        en: 'Defeated through deceit in the dice game, the Pandavas spend twelve years in exile, growing wiser through humility and learning. In the Yaksha Prashna, Yudhishthira answers profound riddles with calm wisdom — proving kindness, truth, and steady thought outlast misfortune.'
      },
      lesson: {
        bn: 'জুয়া, লোভ ও ছলনা সর্বদা ধ্বংস ডেকে আনে; বিপদে ধৈর্য ও জ্ঞানই প্রকৃত আশ্রয়।',
        hi: 'लालच और जुआ विनाश लाते हैं; कठिन समय में विवेक और धैर्य ही सच्चे साथी हैं।',
        en: 'Greed invites ruin, while wisdom and patience rescue us in hardship.'
      },
      quiz: [
        { q: { bn: 'যক্ষের সব প্রশ্নের সঠিক উত্তর দেন কে?', hi: 'यक्ष के प्रश्नों का सही उत्तर किसने दिया?', en: 'Which Pandava answered all of the Yaksha’s riddles?' }, opts: [['যুধিষ্ঠির', 'युधिष्ठिर', 'Yudhishthira'], ['ভীম', 'भीम', 'Bhima'], ['সহদেব', 'सहदेव', 'Sahadeva']], ans: 0 },
        { q: { bn: 'পাণ্ডবরা কত বছর বনবাসে ছিলেন?', hi: 'पांडवों ने कितने वर्ष वनवास भोगा?', en: 'How many years did the Pandavas spend in the forest?' }, opts: [['১২ বছর', '12 वर्ष', '12 years'], ['৮ বছর', '8 वर्ष', '8 years'], ['১৫ বছর', '15 वर्ष', '15 years']], ans: 0 },
        { q: { bn: 'যুধিষ্ঠিরের মতে মানুষের সবচেয়ে বড় আশ্চর্য কী?', hi: 'युधिष्ठिर के अनुसार संसार का सबसे बड़ा आश्चर्य क्या है?', en: 'In Yaksha Prashna, wisdom saved whose life?' }, opts: [['তার চার ভাইয়ের', 'चारों भाइयों की', 'His four brothers'], ['দুর্যোধনের', 'दुर्योधन की', 'Duryodhana'], ['শকুনির', 'शकुनि की', 'Shakuni']], ans: 0 }
      ]
    },
    {
      id: 'mah-3', num: 3, icon: '🕊️',
      title: { bn: 'বিরাট ও উদ্যোগপর্ব', hi: 'विराट एवं उद्योगपर्व', en: 'Virata & Udyoga Parva' },
      story: {
        bn: 'এক বছরের অজ্ঞাতবাস বিরাট রাজার রাজসভায় সফলভাবে কাটিয়ে পাণ্ডবরা শান্তির পথে নিজেদের অধিকার ফেরত চান। শ্রীকৃষ্ণ নিজে শান্তিদূত হয়ে হস্তিনাপুরে যান এবং মাত্র পাঁচটি গ্রাম চেয়েও যুদ্ধ এড়ানোর চেষ্টা করেন। কিন্তু দুর্যোধনের অহংকার শান্তির প্রস্তাব প্রত্যাখ্যান করে।',
        hi: 'विराट नगर में एक वर्ष का अज्ञातवास पूर्ण कर पांडवों ने शांतिपूर्वक अपना अधिकार माँगा। स्वयं श्रीकृष्ण शांतिदूत बनकर गए और केवल पाँच गाँव माँगकर युद्ध टालना चाहा, पर दुर्योधन के अहंकार ने शांति ठुकरा दी।',
        en: 'After completing one year in disguise at King Virata’s court, the Pandavas seek peace rather than revenge. Lord Krishna travels as a peace envoy, asking for just five villages to avoid war — showing true greatness always tries diplomacy first.'
      },
      lesson: {
        bn: 'শক্তি থাকলেই লড়াই নয়; প্রকৃত বীর সর্বদা আগে শান্তি ও সংলাপের চেষ্টা করে।',
        hi: 'सच्चा वीर शक्ति होने पर भी पहले शांति और समझौते का प्रयास करता है।',
        en: 'Even the strong must always give peace an honest chance first.'
      },
      quiz: [
        { q: { bn: 'শান্তিদূত হয়ে হস্তিনাপুরে কে যান?', hi: 'शांतिदूत बनकर हस्तिनापुर कौन गए?', en: 'Who went to Hastinapura as the peace messenger?' }, opts: [['শ্রীকৃষ্ণ', 'श्रीकृष्ण', 'Lord Krishna'], ['ভীম', 'भीम', 'Bhima'], ['কর্ণ', 'कर्ण', 'Karna']], ans: 0 },
        { q: { bn: 'পাণ্ডবরা যুদ্ধ এড়াতে কতটি গ্রাম চেয়েছিলেন?', hi: 'युद्ध टालने के लिए कितने गाँव माँगे गए?', en: 'How many villages did the Pandavas ask for to prevent war?' }, opts: [['৫টি', '5', '5'], ['২০টি', '20', '20'], ['৫০টি', '50', '50']], ans: 0 },
        { q: { bn: 'অজ্ঞাতবাসের সময়সীমা কত ছিল?', hi: 'अज्ञातवास कितने समय का था?', en: 'How long was the period of disguise?' }, opts: [['১ বছর', '1 वर्ष', '1 year'], ['৩ বছর', '3 वर्ष', '3 years'], ['৫ বছর', '5 वर्ष', '5 years']], ans: 0 }
      ]
    },
    {
      id: 'mah-4', num: 4, icon: '☸️',
      title: { bn: 'ভীষ্ম থেকে স্বর্গারোহণপর্ব', hi: 'भीष्म से स्वर्गारोहणपर्व', en: 'Bhishma to Svargarohana' },
      story: {
        bn: 'কুরুক্ষেত্রের যুদ্ধের সূচনায় বিষণ্ণ অর্জুনকে শ্রীকৃষ্ণ শ্রীমদ্ভগবদ্গীতার অমৃত উপদেশ দেন — কর্ম, জ্ঞান ও নিঃস্বার্থ ভক্তির পথ। আঠারো দিনের যুদ্ধে ধর্মের জয় হয়। শেষে শরশয্যায় পিতামহ ভীষ্ম যুধিষ্ঠিরকে রাজধর্ম ও ক্ষমার শিক্ষা দেন। মহাভারত শেখায় যে যুদ্ধ নয়, সত্য, ক্ষমা ও ধর্মই শেষ পর্যন্ত অমর থাকে।',
        hi: 'कुरुक्षेत्र के आरंभ में श्रीकृष्ण ने अर्जुन को श्रीमद्भगवद्गीता का अमर उपदेश दिया। अठारह दिन के युद्ध में धर्म की विजय हुई। भीष्म पितामह ने राजधर्म और क्षमा का ज्ञान दिया। अंततः महाभारत हमें सिखाता है कि जहाँ धर्म है, वहीं विजय है।',
        en: 'At the dawn of Kurukshetra, Krishna imparts the timeless Bhagavad Gita to Arjuna, teaching selfless action and inner calm. After eighteen days, dharma prevails. Grandfather Bhishma shares wisdom on justice and forgiveness, leaving one eternal truth: where there is righteousness, there is true victory.'
      },
      lesson: {
        bn: 'যতো ধর্মস্ততো জয়ঃ — যেখানে সত্য ও ধর্ম থাকে, সেখানেই স্থায়ী বিজয়।',
        hi: 'यतो धर्मस्ततो जयः — जहाँ सत्य और धर्म है, वहीं सच्ची विजय है।',
        en: 'Yato Dharmastato Jayah — lasting victory belongs to truth and duty.'
      },
      quiz: [
        { q: { bn: 'কুরুক্ষেত্রের যুদ্ধ কত দিন চলেছিল?', hi: 'कुरुक्षेत्र का युद्ध कितने दिन चला?', en: 'How many days did the Kurukshetra war last?' }, opts: [['১৮ দিন', '18 दिन', '18 days'], ['১৪ দিন', '14 दिन', '14 days'], ['১০ দিন', '10 दिन', '10 days']], ans: 0 },
        { q: { bn: 'শ্রীমদ্ভগবদ্গীতা কোন পর্বে অবস্থিত?', hi: 'श्रीमद्भगवद्गीता किस पर्व में है?', en: 'In which Parva of Mahabharata is the Bhagavad Gita found?' }, opts: [['ভীষ্মপর্ব', 'भीष्मपर्व', 'Bhishma Parva'], ['আদিপর্ব', 'आदिपर्व', 'Adi Parva'], ['বিরাটপর্ব', 'विराटपर्व', 'Virata Parva']], ans: 0 },
        { q: { bn: 'যুধিষ্ঠিরকে রাজধর্মের উপদেশ দেন কে?', hi: 'युधिष्ठिर को राजधर्म का उपदेश किसने दिया?', en: 'Who taught Yudhishthira the duties of a just ruler?' }, opts: [['পিতামহ ভীষ্ম', 'भीष्म पितामह', 'Bhishma'], ['শকুনি', 'शकुनि', 'Shakuni'], ['দুর্যোধন', 'दुर्योधन', 'Duryodhana']], ans: 0 }
      ]
    }
  ];

  /* --------------------------------------------------------------------------
   * 3. SRIMAD BHAGAVAD GITA — Shlokas, 18 Chapters, Life Solutions & Quiz
   * -------------------------------------------------------------------------- */
  const GITA_SHLOKAS = [
    {
      ref: 'BG 2.47', sanskrit: 'कर्मण्येवाधिकारस्ते मा फलेषु कदाचन। मा कर्मफलहेतुर्भूर्मा ते सङ्गोऽस्त्वकर्मणि॥',
      bn: 'তোমার অধিকার কেবল কর্মেই, ফলে কখনো নয়। তাই ফলের চিন্তায় ব্যস্ত না হয়ে মন দিয়ে নিজের সেরা কাজ করে যাও, আর কখনো অলস হয়ো না।',
      hi: 'तुम्हारा अधिकार केवल कर्म करने में है, फल में कभी नहीं। इसलिए फल की चिंता छोड़कर अपना सर्वश्रेष्ठ कर्म करो और आलस्य से बचो।',
      en: 'You have the right to perform your duty sincerely, never to obsess over the outcome. Give your very best without anxiety and never choose laziness.'
    },
    {
      ref: 'BG 4.7', sanskrit: 'यदा यदा हि धर्मस्य ग्लानिर्भवति भारत। अभ्युत्थानमधर्मस्य तदात्मानं सृजाम्यहम्॥',
      bn: 'যখনই পৃথিবীতে সত্য ও ধর্মের ক্ষয় হয় এবং অন্যায় বাড়ে, তখনই ন্যায়কে রক্ষা করতে শুভ শক্তি নতুন রূপে আবির্ভূত হয়।',
      hi: 'जब-जब धर्म की हानि और अधर्म की वृद्धि होती है, तब-तब सत्य की रक्षा के लिए ईश्वरीय शक्ति प्रकट होती है।',
      en: 'Whenever goodness weakens and injustice rises, truth renews itself to restore balance and hope.'
    },
    {
      ref: 'BG 6.5', sanskrit: 'उद्धरेदात्मनात्मानं नात्मानमवसादयेत्। आत्मैव ह्यात्मनो बन्धुरात्मैव रिपुरात्मनः॥',
      bn: 'নিজের মনকে নিজেই উন্নত করো, কখনো নিজেকে ছোট বা হতাশ ভাববে না। শান্ত মনই তোমার সবচেয়ে বড় বন্ধু, আর অশান্ত মনই তোমার শত্রু।',
      hi: 'अपने आप को स्वयं ऊपर उठाओ, स्वयं को कमजोर मत समझो। तुम्हारा मन ही तुम्हारा सबसे बड़ा मित्र है और वही शत्रु भी बन सकता है।',
      en: 'Lift yourself up by your own effort; never tear yourself down. A calm mind is your truest friend, while an uncontrolled mind acts as your enemy.'
    },
    {
      ref: 'BG 2.63', sanskrit: 'क्रोधाद्भवति सम्मोहः सम्मोहात्स्मृतिविभ्रमः। स्मृतिभ्रंशाद् बुद्धिनाशो बुद्धिनाशात्प्रणश्यति॥',
      bn: 'রাগ থেকে মোহ ও বিভ্রান্তি আসে, তাতে স্মৃতি নষ্ট হয় ও বিচারবুদ্ধি কাজ করে না। তাই রাগকে থামিয়ে শান্ত হয়ে চিন্তা করাই প্রকৃত বুদ্ধিমানের কাজ।',
      hi: 'क्रोध से भ्रम उत्पन्न होता है, भ्रम से स्मृति और विवेक नष्ट हो जाते हैं। इसलिए क्रोध पर नियंत्रण ही सच्ची समझदारी है।',
      en: 'Anger clouds judgment, confusion weakens memory, and poor judgment leads to regret. Pause and breathe before reacting.'
    },
    {
      ref: 'BG 2.48', sanskrit: 'योगस्थः कुरु कर्माणि सङ्गं त्यक्त्वा धनञ्जय। सिद्ध्यसिद्ध्योः समो भूत्वा समत्वं योग उच्यते॥',
      bn: 'সাফল্য ও ব্যর্থতা — দুটোতেই মনকে শান্ত ও সমান রেখে কাজ করে যাও। মনের এই ভারসাম্যই প্রকৃত যোগ।',
      hi: 'सफलता और असफलता दोनों में मन को संतुलित रखकर कार्य करो; यही समत्व सच्चा योग है।',
      en: 'Stay steady in both victory and defeat while doing your duty. Emotional balance is the heart of yoga.'
    },
    {
      ref: 'BG 6.35', sanskrit: 'असंशयं महाबाहो मनो दुर्निग्रहं चलम्। अभ्यासेन तु कौन्तेय वैराग्येण च गृह्यते॥',
      bn: 'মন সত্যিই খুব চঞ্চল, কিন্তু প্রতিদিন ধৈর্য ধরে অনুশীলন ও সংযমের মাধ্যমে চঞ্চল মনকেও শান্ত ও একাগ্র করা যায়।',
      hi: 'मन निश्चय ही चंचल है, परंतु निरंतर अभ्यास और संयम से इसे शांत और एकाग्र किया जा सकता है।',
      en: 'The mind is restless by nature, yet with daily patient practice and detachment from distractions, it becomes calm and focused.'
    },
    {
      ref: 'BG 5.18', sanskrit: 'विद्याविनयसम्पन्ने ब्राह्मणे गवि हस्तिनि। शुनि चैव श्वपाके च पण्डिताः समदर्शिनः॥',
      bn: 'যিনি প্রকৃত জ্ঞানী, তিনি বিনয় ও শ্রদ্ধার সাথে প্রতিটি জীব ও প্রতিটি মানুষকে সমান ভালোবাসা ও সম্মানের চোখে দেখেন।',
      hi: 'सच्चा ज्ञानी हर मनुष्य और हर प्राणी को समान आदर और करुणा की दृष्टि से देखता है।',
      en: 'The truly wise see every living being with equal dignity, humility, and compassion.'
    },
    {
      ref: 'BG 2.20', sanskrit: 'न जायते म्रियते वा कदाचिन्... न हन्यते हन्यमाने शरीरे॥',
      bn: 'শরীর ক্ষণস্থায়ী কিন্তু আত্মা চিরন্তন, নির্ভীক ও অমর। তাই ভয় না পেয়ে সাহস ও সততার সাথে জীবন যাপন করো।',
      hi: 'शरीर नश्वर है, पर आत्मा अमर और निर्भीक है। इसलिए भय छोड़कर साहस के साथ जीवन जियो।',
      en: 'The body changes, while the inner spirit is timeless and fearless. Live with courage and purpose.'
    }
  ];

  const GITA_18 = [
    ['1. অর্জুন বিষাদযোগ', 'অবসাদ ও ভয় স্বীকার করে সাহায্য চাওয়া', 'Recognizing stress honestly is the first step to clarity.'],
    ['2. সাংখ্যযোগ', 'সমত্ব, স্থির বুদ্ধি ও কর্মে মনোযোগ', 'Stay calm in success and setbacks; focus on effort.'],
    ['3. কর্মযোগ', 'নিঃস্বার্থ ও সৎভাবে নিজের দায়িত্ব পালন', 'Do your daily work honestly to help everyone.'],
    ['4. জ্ঞানকর্মসন্ন্যাসযোগ', 'শিখতে থাকা ও বিনয়ের সাথে জ্ঞান অর্জন', 'Stay a humble student; wisdom lights every path.'],
    ['5. কর্মসন্ন্যাসযোগ', 'শান্ত চিত্তে ও সমদৃষ্টিতে সকলের প্রতি শ্রদ্ধা', 'Respect all living beings with quiet balance.'],
    ['6. ধ্যানযোগ', 'প্রতিদিনের অনুশীলনে মনকে একাগ্র করা', 'Train focus gently every day through breathing and practice.'],
    ['7. জ্ঞানবিজ্ঞানযোগ', 'প্রকৃতি ও জীবনের শৃঙ্খলা অনুধাবন', 'Notice the harmony connecting nature and knowledge.'],
    ['8. অক্ষরব্রহ্মযোগ', 'ভালো অভ্যাসই ভবিষ্যতের শক্তি', 'What you practice daily shapes your future mindset.'],
    ['9. রাজবিদ্যারাজগুহ্যযোগ', 'সরল ভালোবাসা ও কৃতজ্ঞতা', 'Sincere gratitude and kindness hold immense power.'],
    ['10. বিভূতিযোগ', 'প্রতিটি শ্রেষ্ঠ গুণে অনুপ্রেরণা খোঁজা', 'Celebrate excellence, beauty, and honesty everywhere.'],
    ['11. বিশ্বরূপদর্শনযোগ', 'বিনয়ী হওয়া ও বৃহত্তর পৃথিবীকে সম্মান', 'Remember how vast the world is — stay humble.'],
    ['12. ভক্তিযোগ', 'কারও প্রতি হিংসা না রাখা ও মিত্রভাব', 'Be friendly, forgiving, and free from jealousy.'],
    ['13. ক্ষেত্রক্ষেত্রজ্ঞবিভাগযোগ', 'নিজের চিন্তা ও অভ্যাসকে সচেতনভাবে দেখা', 'Observe your thoughts calmly before acting.'],
    ['14. গুণত্রয়বিভাগযোগ', 'সাত্ত্বিক (শান্ত, পরিষ্কার ও সৎ) জীবন', 'Choose calm, honest, and healthy habits (Sattva).'],
    ['15. পুরুষোত্তমযোগ', 'প্রকৃত মূলের সাথে যুক্ত থাকা', 'Stay grounded in gratitude to family, teachers, and nature.'],
    ['16. দৈবাসুরসম্পদ্বিভাগযোগ', 'অহংকার ও রাগ ছেড়ে নির্ভয়তা ও দয়া', 'Grow courage, truthfulness, and patience; drop pride.'],
    ['17. শ্রদ্ধাত্রয়বিভাগযোগ', 'মিষ্টি ও সত্য কথা এবং সুস্থ খাদ্যাভ্যাস', 'Speak truthfully, kindly, and nourish body & mind well.'],
    ['18. মোক্ষসন্ন্যাসযোগ', 'ভয়মুক্ত হয়ে নিজের শ্রেষ্ঠ কর্তব্য করা', 'Act with clarity, courage, and peace of heart.']
  ];

  const LIFE_SOLUTIONS = [
    {
      id: 'exam-fear', icon: '📚',
      title: { bn: 'পরীক্ষার ভয় ও চাপ', hi: 'परीक्षा का डर और तनाव', en: 'Exam Fear & Stress' },
      ref: 'BG 2.47',
      steps: {
        bn: ['নম্বরের দুশ্চিন্তা ছেড়ে আজকের পাঠটুকু মন দিয়ে পড়ো।', 'কঠিন অধ্যায় ছোট ছোট ভাগে ভাগ করে ৩০ মিনিট করে অনুশীলন করো।', 'পরীক্ষার আগে ৩ বার গভীর শ্বাস নাও — তোমার চেষ্টাই তোমার শক্তি।'],
        hi: ['अंकों की चिंता छोड़ो और आज के पाठ को ध्यान से पढ़ो।', 'कठिन विषय को छोटे भागों में बाँटकर रोज़ 30 मिनट पढ़ो।', 'परीक्षा से पहले 3 गहरी साँसें लो — शांत मन ही सबसे तेज़ चलता है।'],
        en: ['Let go of mark anxiety and focus purely on today’s chapter.', 'Break tough topics into calm 30-minute study blocks.', 'Take 3 slow breaths before starting — a calm mind recalls best.']
      }
    },
    {
      id: 'anger', icon: '🔥',
      title: { bn: 'রাগ নিয়ন্ত্রণ', hi: 'क्रोध पर नियंत्रण', en: 'Controlling Anger' },
      ref: 'BG 2.63',
      steps: {
        bn: ['রাগ উঠলে কিছু বলার আগে মনে মনে ১ থেকে ১০ গুনো।', 'নিজেকে প্রশ্ন করো: "এই কথা বললে কি সমস্যার সমাধান হবে?"', 'ঠান্ডা জল পান করো এবং ২ মিনিট গভীর শ্বাস নিয়ে শান্ত হও।'],
        hi: ['गुस्सा आने पर कुछ भी बोलने से पहले मन में 1 से 10 गिनो।', 'खुद से पूछो: "क्या क्रोध से बात सुधरेगी या बिगड़ेगी?"', 'पानी पियो और दो मिनट गहरी साँस लेकर शांत भाव से बोलो।'],
        en: ['Count calmly from 1 to 10 before replying when upset.', 'Ask yourself: "Will anger fix this or hurt both of us?"', 'Sip water, breathe slowly, and respond once your mind clears.']
      }
    },
    {
      id: 'focus', icon: '🎯',
      title: { bn: 'পড়াশোনায় মনোযোগ বাড়ানো', hi: 'पढ़ाई में एकाग्रता', en: 'Improving Focus' },
      ref: 'BG 6.35',
      steps: {
        bn: ['পড়ার টেবিল থেকে মোবাইল ও বাড়তি আওয়াজ দূরে রাখো।', 'প্রতিদিন একই সময়ে বসে পড়ার অভ্যাস করো — চঞ্চল মন শান্ত হবে।', 'পড়া শেষে নিজে নিজে ২ লাইনে সারমর্ম বলো, এতে স্মৃতি দৃঢ় হয়।'],
        hi: ['पढ़ते समय मोबाइल और ध्यान भटकाने वाली चीज़ें दूर रखो।', 'रोज़ एक तय समय पर पढ़ने बैठो — अभ्यास से मन स्थिर होगा।', 'हर पाठ के बाद 2 लाइन में उसका सार खुद को सुनाओ।'],
        en: ['Remove distracting gadgets from your desk during study time.', 'Study at a consistent daily hour so your mind settles naturally.', 'Summarize each topic aloud in 2 simple lines to lock in memory.']
      }
    },
    {
      id: 'forgiveness', icon: '💚',
      title: { bn: 'ক্ষমা ও দয়ালু মন', hi: 'क्षमा और दयालुता', en: 'Forgiveness & Kindness' },
      ref: 'BG 12.13',
      steps: {
        bn: ['রাগ ধরে রাখলে নিজেরই শান্তি নষ্ট হয় — ক্ষমা করে মন হালকা রাখো।', 'কারও ভুল দেখলে অপমান না করে ভদ্রভাবে বুঝিয়ে বলো।', 'প্রতিদিন একটি ছোট উপকার বা ধন্যবাদ বলার অভ্যাস করো।'],
        hi: ['नाराज़गी रखने से अपना ही मन भारी होता है — क्षमा से शांति मिलती है।', 'किसी की गलती पर डाँटने की बजाय प्यार से समझाओ।', 'हर दिन किसी एक व्यक्ति की निस्वार्थ मदद करो।'],
        en: ['Holding grudges hurts your own peace — forgiving frees your mind.', 'Correct mistakes gently instead of mocking anyone.', 'Practice one small act of kindness every single day.']
      }
    },
    {
      id: 'failure', icon: '🌱',
      title: { bn: 'ব্যর্থতা ও হতাশা কাটানো', hi: 'असफलता से उबरना', en: 'Handling Setbacks' },
      ref: 'BG 6.5',
      steps: {
        bn: ['একটি খারাপ ফল মানে তোমার জীবন শেষ নয় — এটি শেখার সুযোগ।', 'ভুলটি খাতায় লিখে দেখো পরের বার কী বদলাবে।', 'নিজেকে উৎসাহ দাও: "আমি আবার চেষ্টা করব এবং আরও ভালো করব।"'],
        hi: ['एक असफलता आपकी योग्यता नहीं है — यह सीखने का कदम है।', 'गलती को शांत मन से लिखो और अगली बार उसे सुधारो।', 'खुद पर विश्वास रखो: "मैं फिर कोशिश करूँगा और जीतूँगा।"'],
        en: ['A setback is feedback, never your permanent label.', 'Write down one mistake to fix on your next try.', 'Encourage yourself like a good friend: try again wiser.']
      }
    },
    {
      id: 'honesty', icon: '🛡️',
      title: { bn: 'সততা ও বন্ধুদের চাপ', hi: 'ईमानदारी और सही संगत', en: 'Honesty & Peer Pressure' },
      ref: 'BG 16.1–3',
      steps: {
        bn: ['ভুল কাজ সবাই করলেও সাহস করে "না" বলাই প্রকৃত বীরত্ব।', 'নিজের কাছে ও মা-বাবার কাছে সৎ থেকো — এতে ভয় থাকে না।', 'এমন বন্ধু বেছে নাও যারা তোমাকে ভালো পথে এগিয়ে নিয়ে যায়।'],
        hi: ['गलत बात सब करें तो भी शांत होकर "नहीं" कहना सच्ची बहादुरी है।', 'सच बोलने से मन में कोई डर नहीं रहता।', 'ऐसे दोस्त चुनो जो तुम्हें अच्छे काम के लिए प्रेरित करें।'],
        en: ['Saying "no" calmly to wrong things is true bravery.', 'Honesty removes fear and earns lasting respect.', 'Choose friends who encourage growth and goodness.']
      }
    }
  ];

  const GITA_QUIZ = [
    { q: { bn: 'ভগবদ্গীতায় মোট কয়টি অধ্যায় আছে?', hi: 'श्रीमद्भगवद्गीता में कुल कितने अध्याय हैं?', en: 'How many chapters are in the Bhagavad Gita?' }, opts: [['১৮', '18', '18'], ['১২', '12', '12'], ['২৪', '24', '24']], ans: 0 },
    { q: { bn: '"কর্মণ্যেবাধিকারস্তে" শ্লোকটির মূল শিক্ষা কী?', hi: '"कर्मण्येवाधिकारस्ते" श्लोक की मुख्य शिक्षा क्या है?', en: 'What is the core lesson of BG 2.47 (Karmanye Vadhikaraste)?' }, opts: [['ফলের চিন্তা ছেড়ে সেরা কাজ করো', 'फल की चिंता छोड़ श्रेष्ठ कर्म करो', 'Focus on sincere duty, not outcome anxiety'], ['কাজ বন্ধ করে দাও', 'काम बंद कर दो', 'Stop working'], ['শুধু ফল নিয়ে ভাবো', 'केवल फल सोचो', 'Only chase rewards']], ans: 0 },
    { q: { bn: 'গীতার মতে রাগ থেকে কী উৎপন্ন হয়?', hi: 'गीता के अनुसार क्रोध से क्या उत्पन्न होता है?', en: 'According to BG 2.63, what does anger directly cause?' }, opts: [['মোহ ও বিভ্রান্তি', 'भ्रम और विवेकहीनता', 'Confusion & clouded judgment'], ['শান্তি', 'शांति', 'Peace'], ['ধনসম্পদ', 'धन', 'Wealth']], ans: 0 },
    { q: { bn: 'চঞ্চল মনকে কীভাবে শান্ত করা যায়? (BG 6.35)', hi: 'चंचल मन को कैसे शांत किया जा सकता है?', en: 'How can a restless mind be steadied (BG 6.35)?' }, opts: [['অনুশীলন ও সংযমের মাধ্যমে', 'अभ्यास और वैराग्य से', 'By patient practice & self-control'], ['রাগ করে', 'गुस्से से', 'By anger'], ['ভয় পেয়ে', 'डर कर', 'By fear']], ans: 0 },
    { q: { bn: '"আত্মৈব হ্যাত্মনো বন্ধুঃ" — তোমার সবচেয়ে বড় বন্ধু কে?', hi: 'गीता के अनुसार आपका सबसे बड़ा मित्र कौन हो सकता है?', en: 'According to BG 6.5, who is your truest friend?' }, opts: [['তোমার শান্ত ও নিয়ন্ত্রিত মন', 'तुम्हारा शांत व संयमित मन', 'Your own calm, disciplined mind'], ['অহংকার', 'अहंकार', 'Pride'], ['আলস্য', 'आलस्य', 'Laziness']], ans: 0 },
    { q: { bn: 'সাফল্য ও ব্যর্থতায় মন সমান রাখাকে কী বলে?', hi: 'सफलता और असफलता में समान भाव रखने को क्या कहते हैं?', en: 'What is keeping balance in success and failure called?' }, opts: [['সমত্ব (যোগ)', 'समत्व (योग)', 'Samatva (Yoga)'], ['মোহ', 'मोह', 'Delusion'], ['লোভ', 'लोभ', 'Greed']], ans: 0 },
    { q: { bn: 'শ্রীকৃষ্ণ কাকে গীতার উপদেশ দেন?', hi: 'श्रीकृष्ण ने गीता का उपदेश किसे दिया था?', en: 'To whom did Lord Krishna teach the Bhagavad Gita?' }, opts: [['অর্জুনকে', 'अर्जुन को', 'Arjuna'], ['দুর্যোধনকে', 'दुर्योधन को', 'Duryodhana'], ['কর্ণকে', 'कर्ण को', 'Karna']], ans: 0 },
    { q: { bn: 'সাত্ত্বিক স্বভাব কেমন হয়?', hi: 'सात्विक स्वभाव कैसा होता है?', en: 'What describes a Sattvic nature?' }, opts: [['শান্ত, সৎ ও পরিষ্কার', 'शांत, सत्यनिष्ठ व शुद्ध', 'Calm, truthful & pure'], ['ক্রোধী ও লোভী', 'क्रोधी और लोभी', 'Angry & greedy'], ['অলস', 'आलसी', 'Lazy']], ans: 0 }
  ];

  const CHAPTER_LABELS = {
    readDone: { bn: '✓ পড়া হয়েছে', hi: '✓ पढ़ा गया', en: '✓ Read' },
    readNow: { bn: 'পড়ুন →', hi: 'पढ़ें →', en: 'Read →' },
    listen: { bn: '🔊 শুনুন', hi: '🔊 सुनें', en: '🔊 Listen' },
    listenSanskrit: { bn: '🔊 শ্লোক শুনুন', hi: '🔊 श्लोक सुनें', en: '🔊 Sanskrit' },
    share: { bn: '📤 শেয়ার', hi: '📤 साझा करें', en: '📤 Share' },
    startQuiz: { bn: '🎯 কুইজ শুরু করুন', hi: '🎯 क्विज़ शुरू करें', en: '🎯 Start Quiz' },
    allCh: { bn: 'সব অধ্যায়', hi: 'सभी अध्याय', en: 'All Chapters' },
    allShlokas: { bn: 'সব', hi: 'सभी', en: 'All' },
    versesWord: { bn: 'শ্লোক', hi: 'श्लोक', en: 'verses' },
    chWord: { bn: 'অধ্যায়', hi: 'अध्याय', en: 'Chapter' }
  };

  function L(key) {
    const g = getLang();
    return (CHAPTER_LABELS[key] && (CHAPTER_LABELS[key][g] || CHAPTER_LABELS[key].en)) || '';
  }

  function getGitaChapters() {
    if (root.GitaData && Array.isArray(root.GitaData.CHAPTERS)) return root.GitaData.CHAPTERS;
    return GITA_18.map((arr, idx) => ({
      num: idx + 1, verses: 0,
      title: { bn: arr[0], hi: arr[0], en: arr[0] },
      subtitle: { bn: arr[1], hi: arr[1], en: arr[2] },
      context: { bn: arr[1], hi: arr[1], en: arr[2] },
      summary: { bn: arr[1], hi: arr[1], en: arr[2] }
    }));
  }

  function getGitaShlokas() {
    if (root.GitaData && Array.isArray(root.GitaData.SHLOKAS)) return root.GitaData.SHLOKAS;
    return GITA_SHLOKAS;
  }

  function getLifeSolutions() {
    if (root.GitaData && Array.isArray(root.GitaData.LIFE_SOLUTIONS)) return root.GitaData.LIFE_SOLUTIONS;
    return LIFE_SOLUTIONS;
  }

  function getGitaQuiz() {
    if (root.GitaData && Array.isArray(root.GitaData.QUIZ)) return root.GitaData.QUIZ;
    return GITA_QUIZ;
  }

  /* --------------------------------------------------------------------------
   * UI State & Navigation
   * -------------------------------------------------------------------------- */
  let _section = 'ramayana'; // ramayana | mahabharata | gita
  let _gitaSub = 'chapters'; // chapters | shlokas | life | quiz
  let _openChapterId = null;
  let _openGitaChNum = null;
  let _shlokaChFilter = 0; // 0 = all 54
  let _openLifeId = null;
  let _quizState = null; // { title, qs, idx, score, done, itemId }

  function rerender() {
    if (root.UIRenderer && root.Router && root.Router.currentScreen === 'epic-heritage') {
      root.UIRenderer.renderScreen('epic-heritage');
    }
  }

  function setSection(s) {
    if (root.VoiceEngine) root.VoiceEngine.stop();
    _section = s; _openChapterId = null; _quizState = null;
    if (root.SoundManager) root.SoundManager.click();
    rerender();
  }

  function setGitaSub(sub) {
    if (root.VoiceEngine) root.VoiceEngine.stop();
    _gitaSub = sub; _quizState = null;
    if (root.SoundManager) root.SoundManager.click();
    rerender();
  }

  function openChapter(id) {
    if (root.VoiceEngine) root.VoiceEngine.stop();
    _openChapterId = id; _quizState = null;
    markRead(id);
    if (root.SoundManager) root.SoundManager.click();
    rerender();
  }

  function toggleGitaChapter(num) {
    _openGitaChNum = _openGitaChNum === num ? null : num;
    markRead('gita-ch-' + num);
    if (root.SoundManager) root.SoundManager.click();
    rerender();
  }

  function filterShlokasByCh(num) {
    _shlokaChFilter = Number(num) || 0;
    if (root.SoundManager) root.SoundManager.click();
    rerender();
  }

  function viewChapterShlokas(num) {
    _shlokaChFilter = Number(num) || 0;
    _gitaSub = 'shlokas';
    if (root.SoundManager) root.SoundManager.click();
    rerender();
  }

  function closeChapter() {
    if (root.VoiceEngine) root.VoiceEngine.stop();
    _openChapterId = null; _quizState = null;
    if (root.SoundManager) root.SoundManager.click();
    rerender();
  }

  function closeActiveView() {
    if (_quizState) { _quizState = null; rerender(); return true; }
    if (_openChapterId) { _openChapterId = null; rerender(); return true; }
    if (_openGitaChNum) { _openGitaChNum = null; rerender(); return true; }
    return false;
  }

  function toggleLife(id) {
    _openLifeId = _openLifeId === id ? null : id;
    if (root.SoundManager) root.SoundManager.click();
    rerender();
  }

  function shareText(title, text) {
    if (root.SocialPolish && root.SocialPolish.share) {
      root.SocialPolish.share({ title, text });
    } else if (navigator.share) {
      navigator.share({ title, text }).catch(() => {});
    } else if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(title + '\n\n' + text).catch(() => {});
    }
  }

  function shareChapter(id) {
    const g = getLang();
    const ch = [...RAMAYANA, ...MAHABHARATA].find((x) => x.id === id);
    if (!ch) return;
    shareText(ch.title[g] || ch.title.en, `${ch.story[g] || ch.story.en}\n\n✨ ${ch.lesson[g] || ch.lesson.en}`);
  }

  function shareShloka(idx) {
    const g = getLang();
    const list = getGitaShlokas();
    const sh = list[idx];
    if (!sh) return;
    shareText(`শ্রীমদ্ভগবদ্গীতা (${sh.ref})`, `${sh.sanskrit}\n\n${sh[g] || sh.en}`);
  }

  function speakGitaChapter(num) {
    const g = getLang();
    const ch = getGitaChapters().find((x) => x.num === num);
    if (!ch) return;
    const text = `${ch.title[g] || ch.title.en}। ${ch.context[g] || ch.context.en} ${ch.summary[g] || ch.summary.en}`;
    speakNarration(text, g);
  }

  function speakShloka(idx) {
    const g = getLang();
    const sh = getGitaShlokas()[idx];
    if (!sh) return;
    speakNarration(`${sh.sanskrit}। ${sh[g] || sh.en}`, g === 'en' ? 'en' : g);
  }

  function startChapterQuiz(id) {
    const g = getLang();
    const all = [...RAMAYANA, ...MAHABHARATA];
    const ch = all.find((x) => x.id === id);
    if (!ch) return;
    _quizState = { title: ch.title[g] || ch.title.en, qs: ch.quiz, idx: 0, score: 0, done: false, itemId: id };
    if (root.SoundManager) root.SoundManager.click();
    rerender();
  }

  function startGitaQuiz(count) {
    const g = getLang();
    const full = getGitaQuiz().slice().sort(() => Math.random() - 0.5);
    const chosen = count ? full.slice(0, Math.min(count, full.length)) : full;
    _quizState = {
      title: g === 'bn' ? 'শ্রীমদ্ভগবদ্গীতা কুইজ' : g === 'hi' ? 'श्रीमद्भगवद्गीता क्विज़' : 'Bhagavad Gita Quiz',
      qs: chosen, idx: 0, score: 0, done: false, itemId: 'gita-quiz'
    };
    if (root.SoundManager) root.SoundManager.click();
    rerender();
  }

  function answerQuiz(optIdx) {
    if (!_quizState || _quizState.done) return;
    const cur = _quizState.qs[_quizState.idx];
    if (optIdx === cur.ans) {
      _quizState.score += 1;
      if (root.SoundManager) root.SoundManager.correct();
    } else {
      if (root.SoundManager) root.SoundManager.incorrect();
    }
    if (_quizState.idx + 1 < _quizState.qs.length) {
      _quizState.idx += 1;
    } else {
      _quizState.done = true;
      const pct = _quizState.score / _quizState.qs.length;
      const stars = pct >= 0.85 ? 3 : pct >= 0.5 ? 2 : 1;
      if (root.AchievementSystem) root.AchievementSystem.recordWin({ source: 'quiz', stars, xp: 20 + _quizState.score * 4 });
      if (root.AchievementSystem && root.AchievementSystem.spawnConfetti && stars >= 2) root.AchievementSystem.spawnConfetti(28);
      if (root.SocialPolish && root.SocialPolish.maybePromptRating && stars >= 2) {
        setTimeout(() => root.SocialPolish.maybePromptRating('quiz'), 1200);
      }
    }
    rerender();
  }

  function renderQuizView() {
    const g = getLang();
    const lIdx = g === 'bn' ? 0 : g === 'hi' ? 1 : 2;
    if (_quizState.done) {
      const pct = Math.round((_quizState.score / _quizState.qs.length) * 100);
      return `
        <div class="glossy-3d-card rounded-3xl p-5 text-center space-y-3 border-2 border-amber-300/60">
          <div class="text-4xl">🏆</div>
          <div class="font-display font-black text-base text-amber-200">${esc(_quizState.title)}</div>
          <div class="text-2xl font-black text-emerald-300">${_quizState.score} / ${_quizState.qs.length} (${pct}%)</div>
          <div class="text-xs text-indigo-100">${g === 'bn' ? 'দারুণ! আপনার জ্ঞান ও স্টার বৃদ্ধি পেয়েছে।' : g === 'hi' ? 'बहुत सुंदर! आपका ज्ञान और स्टार बढ़े।' : 'Wonderful! Your wisdom and Stars have grown.'}</div>
          <div class="grid grid-cols-2 gap-2">
            <button type="button" onclick="EpicHeritage.shareText('${esc(_quizState.title).replace(/'/g, '')}','${_quizState.score}/${_quizState.qs.length} (${pct}%)')" class="btn-3d py-3 rounded-xl bg-indigo-600/80 border border-indigo-300/40 font-black text-xs text-white">${L('share')}</button>
            <button type="button" onclick="EpicHeritage.closeChapter()" class="btn-3d btn-3d-gold py-3 rounded-xl font-display font-black text-xs text-slate-950">← ${L('allCh')}</button>
          </div>
        </div>
      `;
    }
    const cur = _quizState.qs[_quizState.idx];
    return `
      <div class="glossy-3d-card rounded-3xl p-4 space-y-3 border border-amber-300/45">
        <div class="flex items-center justify-between text-xs font-bold text-amber-200">
          <span>${esc(_quizState.title)}</span>
          <span>${_quizState.idx + 1}/${_quizState.qs.length}</span>
        </div>
        <div class="font-bold text-sm text-white leading-snug">${esc(cur.q[g] || cur.q.en)}</div>
        <div class="space-y-2">
          ${cur.opts.map((o, i) => `
            <button type="button" onclick="EpicHeritage.answerQuiz(${i})" class="btn-3d w-full py-3 px-3.5 rounded-2xl bg-slate-900/75 border border-indigo-400/35 text-left text-xs font-bold text-white hover:border-amber-300">${esc(o[lIdx] || o[2])}</button>
          `).join('')}
        </div>
      </div>
    `;
  }

  function renderChapterList(list) {
    const g = getLang();
    return `
      <div class="space-y-2.5">
        <div class="glass-card rounded-2xl p-3 border border-amber-300/30 text-[11px] text-amber-100">
          ${g === 'bn' ? '📖 প্রতিটি অধ্যায় পড়ে ও শুনে তারপর কুইজ খেলুন।' : g === 'hi' ? '📖 पहले हर अध्याय पढ़ें और सुनें, फिर क्विज़ खेलें।' : '📖 Read & listen to each chapter first, then unlock its quiz.'}
        </div>
        ${list.map((ch) => {
          const isRead = Boolean(_readMap[ch.id]);
          return `
            <button type="button" onclick="EpicHeritage.openChapter('${ch.id}')" class="btn-3d w-full glossy-3d-card rounded-2xl p-3.5 flex items-center gap-3 text-left border ${isRead ? 'border-emerald-400/45' : 'border-amber-300/25'}">
              <div class="w-11 h-11 rounded-2xl bg-gradient-to-br from-amber-500/80 to-orange-700/80 flex items-center justify-center text-xl shrink-0 border border-white/25">${ch.icon}</div>
              <div class="min-w-0 flex-1">
                <div class="font-display font-black text-sm text-amber-200 truncate">${ch.num}. ${esc(ch.title[g] || ch.title.en)}</div>
                <div class="text-[10.5px] text-indigo-100/80 truncate mt-0.5">${esc(ch.lesson[g] || ch.lesson.en)}</div>
              </div>
              <span class="text-[10px] font-black px-2 py-1 rounded-full shrink-0 ${isRead ? 'bg-emerald-500/25 text-emerald-200' : 'bg-amber-400/20 text-amber-200'}">${isRead ? L('readDone') : L('readNow')}</span>
            </button>
          `;
        }).join('')}
      </div>
    `;
  }

  function renderChapterDetail(ch) {
    const g = getLang();
    const story = ch.story[g] || ch.story.en;
    const lesson = ch.lesson[g] || ch.lesson.en;
    const safeStory = story.replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/\r?\n/g, ' ');
    return `
      <div class="space-y-3">
        <div class="flex items-center justify-between gap-2">
          <button type="button" onclick="EpicHeritage.closeChapter()" class="btn-3d px-3 py-1.5 rounded-xl glass-card text-xs font-bold text-amber-200">← ${L('allCh')}</button>
          <button type="button" onclick="EpicHeritage.shareChapter('${ch.id}')" class="btn-3d px-3 py-1.5 rounded-xl bg-indigo-600/80 border border-indigo-300/40 text-xs font-black text-white">${L('share')}</button>
        </div>
        <article class="glossy-3d-card rounded-3xl p-4 space-y-3 border border-amber-300/40">
          <div class="flex items-start justify-between gap-2">
            <div>
              <div class="text-xs font-bold text-cyan-200 uppercase">${ch.icon} ${L('chWord')} ${ch.num}</div>
              <h2 class="font-display font-black text-base text-amber-200 mt-0.5">${esc(ch.title[g] || ch.title.en)}</h2>
            </div>
            <button type="button" onclick="EpicHeritage.speakNarration('${safeStory}')" class="btn-3d px-3 py-1.5 rounded-xl bg-amber-400 text-slate-950 font-black text-[10px] shrink-0">${L('listen')}</button>
          </div>
          <p class="text-[13px] text-white/95 leading-relaxed">${esc(story)}</p>
          <div class="rounded-2xl bg-indigo-950/65 border border-amber-300/30 p-3">
            <div class="text-[10px] font-black uppercase text-amber-300 mb-0.5">✨ ${g === 'bn' ? 'জীবনের শিক্ষা' : g === 'hi' ? 'जीवन की सीख' : 'Key Lesson'}</div>
            <div class="text-xs font-semibold text-amber-50">${esc(lesson)}</div>
          </div>
          <button type="button" onclick="EpicHeritage.startChapterQuiz('${ch.id}')" class="btn-3d btn-3d-gold w-full py-3 rounded-2xl font-display font-black text-xs text-slate-950">🎯 ${g === 'bn' ? 'অধ্যায়ের কুইজ খেলুন' : g === 'hi' ? 'अध्याय क्विज़ खेलें' : 'Play Chapter Quiz'}</button>
        </article>
      </div>
    `;
  }

  function renderGitaSection() {
    const g = getLang();
    const chapters = getGitaChapters();
    const allShlokas = getGitaShlokas();
    const lifeList = getLifeSolutions();
    const quizList = getGitaQuiz();
    const totalVerses = (root.GitaData && root.GitaData.totalVerses) || 700;

    const subTabs = [
      { id: 'chapters', label: g === 'bn' ? '১৮ অধ্যায়' : g === 'hi' ? '18 अध्याय' : '18 Chapters' },
      { id: 'shlokas', label: g === 'bn' ? `শ্লোক (${allShlokas.length})` : g === 'hi' ? `श्लोक (${allShlokas.length})` : `Shlokas (${allShlokas.length})` },
      { id: 'life', label: g === 'bn' ? 'জীবন সমাধান' : g === 'hi' ? 'जीवन समाधान' : 'Life Guide' },
      { id: 'quiz', label: g === 'bn' ? 'গীতা কুইজ' : g === 'hi' ? 'गीता क्विज़' : 'Quiz' }
    ];
    let body = '';

    if (_gitaSub === 'chapters') {
      body = `
        <div class="space-y-2.5">
          <div class="glass-card rounded-2xl p-3 border border-amber-300/35 flex items-center justify-between text-[11px] text-amber-100">
            <span>☸️ ${g === 'bn' ? `সম্পূর্ণ ১৮ অধ্যায় · মোট ${totalVerses} শ্লোক` : g === 'hi' ? `संपूर्ण 18 अध्याय · कुल ${totalVerses} श्लोक` : `Complete 18 Chapters · ${totalVerses} Verses`}</span>
            <span class="font-black text-amber-300">${allShlokas.length} ${L('versesWord')}</span>
          </div>
          ${chapters.map((ch) => {
            const isOpen = _openGitaChNum === ch.num;
            const isRead = Boolean(_readMap['gita-ch-' + ch.num]);
            return `
              <div class="glossy-3d-card rounded-2xl border ${isOpen ? 'border-amber-300/65' : isRead ? 'border-emerald-400/40' : 'border-indigo-400/30'} overflow-hidden">
                <button type="button" onclick="EpicHeritage.toggleGitaChapter(${ch.num})" class="w-full p-3.5 flex items-center gap-3 text-left">
                  <div class="w-9 h-9 rounded-xl bg-gradient-to-br from-amber-500 to-orange-700 text-slate-950 font-black text-xs flex items-center justify-center shrink-0">${ch.num}</div>
                  <div class="min-w-0 flex-1">
                    <div class="font-display font-black text-xs text-amber-200 truncate">${esc(ch.title[g] || ch.title.en)}</div>
                    <div class="text-[10.5px] text-indigo-100/80 truncate">${esc((ch.subtitle && (ch.subtitle[g] || ch.subtitle.en)) || '')} ${ch.verses ? `· ${ch.verses} ${L('versesWord')}` : ''}</div>
                  </div>
                  <span class="text-xs text-amber-200 shrink-0">${isOpen ? '▲' : isRead ? '✓' : '▼'}</span>
                </button>
                ${isOpen ? `
                  <div class="px-3.5 pb-3.5 pt-2.5 border-t border-white/10 space-y-2.5">
                    <p class="text-[12.5px] text-white/95 leading-relaxed">${esc(ch.context[g] || ch.context.en)}</p>
                    <div class="rounded-xl bg-amber-950/45 border border-amber-300/30 p-2.5">
                      <div class="text-[10px] font-black text-amber-300 mb-0.5">✨ ${g === 'bn' ? 'মূল শিক্ষা' : g === 'hi' ? 'मुख्य सार' : 'Core Essence'}</div>
                      <div class="text-xs text-amber-50 font-semibold">${esc(ch.summary[g] || ch.summary.en)}</div>
                    </div>
                    <div class="grid grid-cols-2 gap-2">
                      <button type="button" onclick="EpicHeritage.speakGitaChapter(${ch.num})" class="btn-3d py-2 rounded-xl bg-amber-400 text-slate-950 font-black text-[11px]">${L('listen')}</button>
                      <button type="button" onclick="EpicHeritage.viewChapterShlokas(${ch.num})" class="btn-3d py-2 rounded-xl bg-indigo-600/85 border border-indigo-300/40 text-white font-black text-[11px]">📜 ${g === 'bn' ? 'এই অধ্যায়ের শ্লোক' : g === 'hi' ? 'इस अध्याय के श्लोक' : 'View Shlokas'}</button>
                    </div>
                  </div>
                ` : ''}
              </div>
            `;
          }).join('')}
        </div>
      `;
    } else if (_gitaSub === 'shlokas') {
      const visible = _shlokaChFilter > 0
        ? allShlokas.map((sh, i) => ({ sh, i })).filter((x) => x.sh.ch === _shlokaChFilter)
        : allShlokas.map((sh, i) => ({ sh, i }));
      body = `
        <div class="space-y-2.5">
          <div class="flex gap-1.5 overflow-x-auto no-scrollbar pb-1">
            <button type="button" onclick="EpicHeritage.filterShlokasByCh(0)" class="px-3 py-1 rounded-full text-[10px] font-black shrink-0 ${_shlokaChFilter === 0 ? 'bg-amber-400 text-slate-950' : 'glass-card text-amber-100'}">${L('allShlokas')} (${allShlokas.length})</button>
            ${chapters.map((ch) => `
              <button type="button" onclick="EpicHeritage.filterShlokasByCh(${ch.num})" class="px-2.5 py-1 rounded-full text-[10px] font-black shrink-0 ${_shlokaChFilter === ch.num ? 'bg-amber-400 text-slate-950' : 'glass-card text-amber-100'}">${g === 'bn' ? `অ ${ch.num}` : g === 'hi' ? `अ ${ch.num}` : `Ch ${ch.num}`}</button>
            `).join('')}
          </div>
          ${visible.map(({ sh, i }) => {
            const mean = sh[g] || sh.en;
            return `
              <article class="glossy-3d-card rounded-3xl p-4 border border-amber-300/35 space-y-2">
                <div class="flex items-center justify-between gap-2 flex-wrap">
                  <span class="px-2.5 py-0.5 rounded-full bg-amber-400/20 border border-amber-300/45 text-[10px] font-black text-amber-200">${esc(sh.ref)}</span>
                  <div class="flex items-center gap-1.5">
                    <button type="button" onclick="EpicHeritage.speakShloka(${i})" class="btn-3d px-2.5 py-1 rounded-xl bg-amber-400 text-slate-950 text-[10px] font-black">${L('listenSanskrit')}</button>
                    <button type="button" onclick="EpicHeritage.shareShloka(${i})" class="btn-3d px-2.5 py-1 rounded-xl bg-indigo-600/80 border border-indigo-300/35 text-white text-[10px] font-black">${L('share')}</button>
                  </div>
                </div>
                <div class="rounded-2xl bg-slate-950/65 p-3 text-center font-bold text-[13px] text-amber-100 leading-relaxed">${esc(sh.sanskrit)}</div>
                <div class="text-xs text-white/95 leading-relaxed">${esc(mean)}</div>
              </article>
            `;
          }).join('')}
        </div>
      `;
    } else if (_gitaSub === 'life') {
      body = `
        <div class="space-y-2.5">
          <div class="glass-card rounded-2xl p-3 border border-emerald-400/35 text-[11px] text-emerald-100">
            ${g === 'bn' ? '💡 দৈনন্দিন জীবনের সমস্যায় গীতার সহজ ও কার্যকর সমাধান — ট্যাপ করে দেখুন।' : g === 'hi' ? '💡 रोज़मर्रा की चुनौतियों में गीता का सरल और उपयोगी मार्गदर्शन।' : '💡 Tap any everyday life situation for practical wisdom from the Bhagavad Gita.'}
          </div>
          ${lifeList.map((ls) => {
            const open = _openLifeId === ls.id;
            const steps = ls.steps[g] || ls.steps.en;
            return `
              <div class="glossy-3d-card rounded-2xl border ${open ? 'border-amber-300/60' : 'border-white/20'} overflow-hidden">
                <button type="button" onclick="EpicHeritage.toggleLife('${ls.id}')" class="w-full p-3.5 flex items-center justify-between gap-2 text-left">
                  <div class="flex items-center gap-2.5">
                    <span class="text-2xl">${ls.icon}</span>
                    <div>
                      <div class="font-display font-black text-xs text-white">${esc(ls.title[g] || ls.title.en)}</div>
                      <div class="text-[10px] font-bold text-amber-300">${esc(ls.ref)}</div>
                    </div>
                  </div>
                  <span class="text-xs text-amber-200">${open ? '▲' : '▼'}</span>
                </button>
                ${open ? `
                  <div class="px-3.5 pb-3.5 space-y-1.5 border-t border-white/10 pt-2.5">
                    ${steps.map((st, idx) => `<div class="text-xs text-amber-50 leading-snug"><b class="text-cyan-300">${idx + 1}.</b> ${esc(st)}</div>`).join('')}
                  </div>
                ` : ''}
              </div>
            `;
          }).join('')}
        </div>
      `;
    } else {
      if (!_quizState) {
        body = `
          <div class="glossy-3d-card rounded-3xl p-5 text-center space-y-3 border border-amber-300/45">
            <div class="text-4xl">☸️</div>
            <div class="font-display font-black text-base text-amber-200">${g === 'bn' ? 'শ্রীমদ্ভগবদ্গীতা কুইজ' : g === 'hi' ? 'श्रीमद्भगवद्गीता क्विज़' : 'Bhagavad Gita Wisdom Quiz'}</div>
            <div class="text-xs text-indigo-100">${g === 'bn' ? `মোট ${quizList.length}টি প্রামাণিক প্রশ্ন থেকে বেছে নিয়ে খেলুন এবং স্টার জিতুন!` : g === 'hi' ? `कुल ${quizList.length} प्रमाणित प्रश्नों में से चुनकर खेलें और स्टार जीतें!` : `Play from our ${quizList.length} verified Bhagavad Gita questions and earn Stars!`}</div>
            <div class="grid grid-cols-2 gap-2">
              <button type="button" onclick="EpicHeritage.startGitaQuiz(15)" class="btn-3d btn-3d-gold py-3 rounded-2xl font-display font-black text-xs text-slate-950">🎯 ${g === 'bn' ? '১৫টি প্রশ্ন' : g === 'hi' ? '15 प्रश्न' : '15 Questions'}</button>
              <button type="button" onclick="EpicHeritage.startGitaQuiz(45)" class="btn-3d py-3 rounded-2xl bg-gradient-to-r from-indigo-500 to-purple-700 border border-white/25 font-display font-black text-xs text-white">🔥 ${g === 'bn' ? `সব (${quizList.length})` : g === 'hi' ? `सभी (${quizList.length})` : `All (${quizList.length})`}</button>
            </div>
          </div>
        `;
      } else {
        body = renderQuizView();
      }
    }

    return `
      <div class="space-y-3">
        <div class="grid grid-cols-4 gap-1.5">
          ${subTabs.map((tb) => `
            <button type="button" onclick="EpicHeritage.setGitaSub('${tb.id}')" class="btn-3d py-2 px-1 rounded-xl text-[10px] font-black ${_gitaSub === tb.id ? 'bg-amber-400 text-slate-950' : 'glass-card text-amber-100'}">${tb.label}</button>
          `).join('')}
        </div>
        ${body}
      </div>
    `;
  }

  function renderScreen() {
    const g = getLang();
    const title = g === 'bn' ? 'ইতিহাস, মহাকাব্য ও গীতা' : g === 'hi' ? 'इतिहास, महाकाव्य व गीता' : 'Epic Heritage & Gita';
    if (root.EpicMusicEngine && root.EpicMusicEngine.playForTab) {
      setTimeout(() => {
        if (root.Router && root.Router.currentScreen === 'epic-heritage') {
          root.EpicMusicEngine.playForTab(_section);
        }
      }, 40);
    }
    let body = '';
    if (_quizState && _section !== 'gita') {
      body = renderQuizView();
    } else if (_openChapterId && _section !== 'gita') {
      const ch = [...RAMAYANA, ...MAHABHARATA].find((x) => x.id === _openChapterId);
      body = ch ? renderChapterDetail(ch) : '';
    } else if (_section === 'ramayana') {
      body = renderChapterList(RAMAYANA);
    } else if (_section === 'mahabharata') {
      body = renderChapterList(MAHABHARATA);
    } else {
      body = renderGitaSection();
    }

    return `
      <div class="flex-1 flex flex-col overflow-hidden screen-transition" style="background:radial-gradient(circle at top, rgba(217,119,6,0.22), rgba(15,23,42,0.92) 55%);">
        ${root.UIRenderer.renderTopBar({ title })}
        <div class="px-3 pt-2 pb-1 flex items-center justify-between gap-2 shrink-0">
          <div class="text-[10px] font-bold text-amber-200/90 truncate">${_section === 'ramayana' ? (g === 'bn' ? '🎶 বাঁশি ও তানপুরা' : g === 'hi' ? '🎶 बाँसुरी व तानपूरा' : '🎶 Bansuri & Tanpura') : _section === 'mahabharata' ? (g === 'bn' ? '🎶 শঙ্খ ও মৃদঙ্গ' : g === 'hi' ? '🎶 शंख व मृदंग' : '🎶 Shankha & Mridangam') : (g === 'bn' ? '🎶 কৃষ্ণ বাঁশি · রাগ ইমন' : g === 'hi' ? '🎶 कृष्ण बाँसुरी · राग यमन' : '🎶 Krishna Flute · Raga Yaman')}</div>
          ${root.EpicMusicEngine && root.EpicMusicEngine.renderToggleBtn ? root.EpicMusicEngine.renderToggleBtn(_section) : ''}
        </div>
        ${root.HumanVoiceEngine && root.HumanVoiceEngine.renderSpeedVolumeBar ? `<div class="px-3 pb-1 shrink-0">${root.HumanVoiceEngine.renderSpeedVolumeBar('epic')}</div>` : ''}
        <div class="px-3 pt-1 pb-2 grid grid-cols-3 gap-1.5 shrink-0">
          <button type="button" onclick="EpicHeritage.setSection('ramayana')" class="btn-3d py-2.5 rounded-xl text-[11px] font-black ${_section === 'ramayana' ? 'bg-gradient-to-r from-amber-400 to-orange-500 text-slate-950' : 'glass-card text-amber-100'}">🏹 ${g === 'bn' ? 'রামায়ণ' : g === 'hi' ? 'रामायण' : 'Ramayana'}</button>
          <button type="button" onclick="EpicHeritage.setSection('mahabharata')" class="btn-3d py-2.5 rounded-xl text-[11px] font-black ${_section === 'mahabharata' ? 'bg-gradient-to-r from-amber-400 to-orange-500 text-slate-950' : 'glass-card text-amber-100'}">⚔️ ${g === 'bn' ? 'মহাভারত' : g === 'hi' ? 'महाभारत' : 'Mahabharata'}</button>
          <button type="button" onclick="EpicHeritage.setSection('gita')" class="btn-3d py-2.5 rounded-xl text-[11px] font-black ${_section === 'gita' ? 'bg-gradient-to-r from-amber-400 to-orange-500 text-slate-950' : 'glass-card text-amber-100'}">☸️ ${g === 'bn' ? 'গীতা' : g === 'hi' ? 'गीता' : 'Gita'}</button>
        </div>
        <div class="flex-1 overflow-y-auto no-scrollbar px-3.5 pb-[84px] pt-1">
          ${body}
        </div>
      </div>
    `;
  }

  root.EpicHeritage = {
    RAMAYANA, MAHABHARATA,
    get GITA_SHLOKAS() { return getGitaShlokas(); },
    get GITA_18() { return getGitaChapters(); },
    get LIFE_SOLUTIONS() { return getLifeSolutions(); },
    get GITA_QUIZ() { return getGitaQuiz(); },
    renderScreen, setSection, setGitaSub, openChapter, closeChapter, closeActiveView,
    toggleGitaChapter, filterShlokasByCh, viewChapterShlokas, toggleLife,
    startChapterQuiz, startGitaQuiz, answerQuiz, speakNarration, speakGitaChapter, speakShloka,
    shareText, shareChapter, shareShloka
  };
})(window);
