/**
 * Brain Challenge — Complete Authentic Srimad Bhagavad Gita Module
 * 18 Traditional Chapters (exact 700 verses), 54 Verified Sanskrit Shlokas (3 per chapter),
 * Practical Life Solutions Guide, and 45 Authentic Trilingual (bn / hi / en) Quiz Questions.
 */
(function (root) {
  'use strict';

  const CHAPTERS = [
    {
      num: 1, verses: 47,
      title: { bn: 'অর্জুন বিষাদযোগ', hi: 'अर्जुन विषादयोग', en: 'Arjuna Vishada Yoga' },
      subtitle: { bn: 'কুরুক্ষেত্রে শোক ও দ্বিধা', hi: 'कुरुक्षेत्र में मोह और विषाद', en: 'Observing the Armies & Arjuna’s Grief' },
      context: {
        bn: 'কুরুক্ষেত্রের যুদ্ধক্ষেত্রে দুই পক্ষের সেনা মুখোমুখি। অর্জুন সারথি শ্রীকৃষ্ণকে রথ দুই সেনার মাঝে নিতে বলেন। সেখানে নিজের পিতামহ, গুরু, ভাই ও আত্মীয়দের দেখে অর্জুনের মন শোকে ভেঙে পড়ে। হাত থেকে গাণ্ডীব ধনু খসে পড়ে এবং তিনি কর্তব্য থেকে পিছু হটতে চান। এই সৎ আত্মস্বীকার থেকেই গীতার মহাজ্ঞানের সূচনা হয়।',
        hi: 'कुरुक्षेत्र के मैदान में दोनों सेनाएँ आमने-सामने खड़ी हैं। अर्जुन सारथी श्रीकृष्ण से रथ दोनों सेनाओं के बीच ले जाने को कहते हैं। अपने ही पितामह, गुरुजन और परिजनों को देखकर अर्जुन का मन शोक और मोह से व्याकुल हो जाता है। इसी ईमानदार स्वीकारोक्ति से श्रीमद्भगवद्गीता के अमर ज्ञान का आरंभ होता है।',
        en: 'On the battlefield of Kurukshetra, two great armies stand face to face. Arjuna asks his charioteer Krishna to place the chariot between them. Seeing beloved elders, teachers, and relatives arrayed in battle, Arjuna is overwhelmed with sorrow and doubt. This honest moment of vulnerability opens the doorway to the timeless wisdom of the Gita.'
      },
      summary: {
        bn: 'কঠিন পরিস্থিতিতে ভয় বা মানসিক চাপ লুকিয়ে না রেখে সৎভাবে তা স্বীকার করা এবং সঠিক গুরুর শরণ নেওয়াই সমাধানের প্রথম ধাপ।',
        hi: 'कठिन समय में डर या भ्रम छिपाने के बजाय उसे स्वीकार करना और योग्य गुरु से मार्गदर्शन लेना ही समाधान का पहला कदम है।',
        en: 'Acknowledging stress honestly and seeking wise guidance is the first step toward clarity and strength.'
      }
    },
    {
      num: 2, verses: 72,
      title: { bn: 'সাংখ্যযোগ', hi: 'सांख्ययोग', en: 'Sankhya Yoga' },
      subtitle: { bn: 'আত্মজ্ঞান ও কর্মকৌশল', hi: 'आत्मज्ञान और समत्व का मार्ग', en: 'Transcendental Knowledge & Steady Wisdom' },
      context: {
        bn: 'সম্পূর্ণ গীতার সারসংক্ষেপ এই অধ্যায়ে নিহিত। শ্রীকৃষ্ণ অর্জুনকে বোঝান যে দেহ পরিবর্তনশীল কিন্তু আত্মা অবিনশ্বর ও অমর। এরপর তিনি নিষ্কাম কর্ম ও সমত্বের (সুখ-দুঃখ, লাভ-ক্ষতি, জয়-পরাজয়ে স্থির থাকা) অমৃত শিক্ষা দেন এবং স্থিতপ্রজ্ঞ মানুষের লক্ষণ বর্ণনা করেন।',
        hi: 'संपूर्ण गीता का सार इस अध्याय में निहित है। श्रीकृष्ण समझाते हैं कि शरीर नश्वर है किंतु आत्मा अमर है। इसके बाद वे निष्काम कर्म और समत्व (सुख-दुःख व जय-पराजय में संतुलन) का उपदेश देते हैं तथा स्थितप्रज्ञ व्यक्ति के लक्षण बताते हैं।',
        en: 'This chapter holds the essence of the entire Gita. Krishna teaches that the body changes while the soul is eternal. He introduces selfless action (Karma Yoga), emotional balance (Samatva), and describes the peaceful, steady mind of a person established in wisdom (Sthitaprajna).'
      },
      summary: {
        bn: 'ফলের দুশ্চিন্তা ছেড়ে শান্ত মনে নিজের সেরা কর্তব্য পালন করা এবং সাফল্য-ব্যর্থতায় ভারসাম্য বজায় রাখাই প্রকৃত যোগ।',
        hi: 'फल की चिंता छोड़ शांत मन से श्रेष्ठ कर्म करना और सफलता-असफलता में संतुलन बनाए रखना ही सच्चा योग है।',
        en: 'Give your sincere best without obsessing over outcomes, and keep calm balance in both victory and defeat.'
      }
    },
    {
      num: 3, verses: 43,
      title: { bn: 'কর্মযোগ', hi: 'कर्मयोग', en: 'Karma Yoga' },
      subtitle: { bn: 'নিঃস্বার্থ কর্তব্যের পথ', hi: 'निःस्वार्थ कर्तव्य का मार्ग', en: 'The Path of Selfless Action' },
      context: {
        bn: 'অর্জুন জানতে চান যদি জ্ঞানই শ্রেষ্ঠ হয় তবে কেন তাঁকে কর্ম করতে বলা হচ্ছে। শ্রীকৃষ্ণ উত্তর দেন যে কোনো মানুষই এক মুহূর্তও কর্ম না করে থাকতে পারে না। তাই অলসতা নয়, বরং সমাজের মঙ্গলের জন্য (লোকসংগ্রহ) এবং অহংকারমুক্ত হয়ে নিজের কাজ করাই শ্রেষ্ঠ ত্যাগ।',
        hi: 'अर्जुन पूछते हैं कि जब ज्ञान श्रेष्ठ है तो उन्हें कर्म क्यों करना चाहिए। श्रीकृष्ण उत्तर देते हैं कि कोई भी प्राणी एक पल भी कर्म किए बिना नहीं रह सकता। इसलिए आलस्य नहीं, बल्कि लोककल्याण और अहंकाररहित भाव से कर्तव्य निभाना ही सच्चा कर्मयोग है।',
        en: 'When Arjuna wonders why action is necessary if wisdom is supreme, Krishna explains that no living being can remain idle even for a moment. Performing our honest duty for the welfare of all (Lokasangraha), free from selfishness and laziness, elevates the heart.'
      },
      summary: {
        bn: 'অন্যের কাজ অনুকরণ করার চেয়ে নিজের কর্তব্য সৎভাবে ও মন দিয়ে পালন করাই শ্রেষ্ঠ; প্রকৃত নেতা নিজের আচরণেই অন্যদের শেখান।',
        hi: 'दूसरों की नकल से अच्छा है अपना कर्तव्य ईमानदारी से निभाना; श्रेष्ठ व्यक्ति अपने आचरण से ही समाज को दिशा देते हैं।',
        en: 'Do your own duty faithfully rather than imitating another’s; leaders inspire through quiet example.'
      }
    },
    {
      num: 4, verses: 42,
      title: { bn: 'জ্ঞানকর্মসন্ন্যাসযোগ', hi: 'ज्ञानकर्मसंन्यासयोग', en: 'Jnana Karma Sannyasa Yoga' },
      subtitle: { bn: 'দিব্য জ্ঞান ও ধর্মরক্ষা', hi: 'दिव्य ज्ञान और धर्म की रक्षा', en: 'Transcendental Knowledge & Sacred Action' },
      context: {
        bn: 'শ্রীকৃষ্ণ জানান এই শাশ্বত জ্ঞান যুগে যুগে মানুষের কল্যাণের জন্য প্রকাশিত হয়। যখনই অধর্ম বাড়ে ও ধর্ম দুর্বল হয়, তখনই শুভ শক্তি নতুনভাবে জাগ্রত হয়। তিনি শেখান যে বিনয়, সেবা ও সৎ জিজ্ঞাসার মাধ্যমে প্রকৃত জ্ঞান লাভ করা যায় এবং জ্ঞানরূপ অগ্নি সকল ভ্রম দূর করে।',
        hi: 'श्रीकृष्ण बताते हैं कि यह शाश्वत ज्ञान युगों से मानव कल्याण के लिए है। जब-जब अधर्म बढ़ता है और धर्म कमजोर पड़ता है, तब-तब सत्य की रक्षा हेतु दिव्य शक्ति प्रकट होती है। विनम्रता और सेवा के साथ ज्ञानी गुरु से ज्ञान प्राप्त करना चाहिए।',
        en: 'Krishna reveals that this timeless wisdom has guided humanity across ages, renewing whenever justice weakens and wrong prevails. He teaches that authentic knowledge is received through humility, sincere inquiry, and service, purifying the mind like gentle fire.'
      },
      summary: {
        bn: 'সর্বদা বিনয়ী ছাত্র হয়ে থাকুন — শ্রদ্ধা ও একাগ্রতার সাথে অর্জিত জ্ঞানই জীবনের সব অন্ধকার দূর করে।',
        hi: 'सदा विनम्र विद्यार्थी बने रहें — श्रद्धा और एकाग्रता से प्राप्त ज्ञान जीवन के सारे अंधकार मिटा देता है।',
        en: 'Remain a humble learner; knowledge paired with reverence and practice dispels every doubt.'
      }
    },
    {
      num: 5, verses: 29,
      title: { bn: 'কর্মসন্ন্যাসযোগ', hi: 'कर्मसंन्यासयोग', en: 'Karma Sannyasa Yoga' },
      subtitle: { bn: 'কর্ম ও ত্যাগের ঐক্য', hi: 'कर्म और संन्यास की एकता', en: 'Action in Renunciation' },
      context: {
        bn: 'কর্মত্যাগ ও কর্মযোগ — এই দুটির মধ্যে কোনটি শ্রেষ্ঠ, সেই প্রশ্নের উত্তরে শ্রীকৃষ্ণ বলেন উভয়ই একই শান্তিতে পৌঁছায়, তবে নিঃস্বার্থ কর্মযোগ সহজ ও অধিক উপকারী। পদ্মপাতার মতো জগতে থেকেও আসক্তিহীন থাকা এবং সকল প্রাণীর প্রতি সমদৃষ্টি রাখা এই অধ্যায়ের মূল বার্তা।',
        hi: 'कर्मसंन्यास और कर्मयोग में से कौन श्रेष्ठ है, इसके उत्तर में श्रीकृष्ण कहते हैं कि दोनों का लक्ष्य एक ही है, पर निष्काम कर्मयोग अधिक सरल और श्रेष्ठ है। कमल के पत्ते की तरह आसक्तिरहित रहकर सबका हित करना ही सच्चा ज्ञान है।',
        en: 'Krishna reconciles renunciation and action, teaching that both lead to peace, yet selfless action is easier and steadier for daily life. Like a lotus leaf untouched by muddy water, a wise person serves the world without clinging and treats all beings equally.'
      },
      summary: {
        bn: 'পৃথিবী থেকে পালিয়ে নয়, বরং পদ্মপাতার মতো সচেতন ও নির্লিপ্ত থেকে সবার মঙ্গল করাই প্রকৃত মুক্তি।',
        hi: 'संसार से भागकर नहीं, बल्कि कमल-पत्र की तरह शांत और आसक्तिरहित रहकर सबका भला करना ही सच्ची मुक्ति है।',
        en: 'True freedom is not escaping life, but serving peacefully with an unattached heart and equal respect for all.'
      }
    },
    {
      num: 6, verses: 47,
      title: { bn: 'ধ্যানযোগ', hi: 'ध्यानयोग', en: 'Dhyana Yoga' },
      subtitle: { bn: 'মন সংযম ও ধ্যান', hi: 'मन संयम और ध्यान का अभ्यास', en: 'The Path of Meditation' },
      context: {
        bn: 'এই অধ্যায়ে শ্রীকৃষ্ণ মনকে শান্ত ও একাগ্র করার বৈজ্ঞানিক পদ্ধতি শেখান। পরিমিত আহার, পরিমিত ঘুম ও নিয়মিত শৃঙ্খলা ধ্যানের জন্য অপরিহার্য। অর্জুন যখন বলেন মন বাতাসের মতো চঞ্চল, তখন শ্রীকৃষ্ণ আশ্বাস দেন যে নিয়মিত অনুশীলন (অভ্যাস) ও সংযম (বৈরাগ্য) দিয়ে মনকে বশ করা সম্ভব।',
        hi: 'इस अध्याय में श्रीकृष्ण मन को शांत और एकाग्र करने की सरल विधि सिखाते हैं। संतुलित आहार, नींद और दिनचर्या ध्यान के आधार हैं। जब अर्जुन मन को वायु की तरह चंचल बताते हैं, तो श्रीकृष्ण अभ्यास और वैराग्य से इसे साधने का उपाय देते हैं।',
        en: 'Krishna offers a practical guide to mental mastery and meditation: balanced diet, sleep, work, and daily quiet practice. When Arjuna calls the mind as restless as the wind, Krishna reassures him that steady practice (Abhyasa) and letting go of distractions (Vairagya) calm it completely.'
      },
      summary: {
        bn: 'নিজের মনই তোমার সবচেয়ে বড় বন্ধু অথবা শত্রু — প্রতিদিন ধৈর্য ধরে অনুশীলন করলে চঞ্চল মনও শান্ত হয়।',
        hi: 'तुम्हारा मन ही तुम्हारा सबसे बड़ा मित्र या शत्रु है — निरंतर धैर्यपूर्ण अभ्यास से चंचल मन भी शांत हो जाता है।',
        en: 'Your mind can be your greatest ally or obstacle; daily balanced habits and patient practice make it calm and strong.'
      }
    },
    {
      num: 7, verses: 30,
      title: { bn: 'জ্ঞানবিজ্ঞানযোগ', hi: 'ज्ञानविज्ञानयोग', en: 'Jnana Vijnana Yoga' },
      subtitle: { bn: 'প্রকৃতি ও পরম সত্য', hi: 'प्रकृति और परम सत्य का बोध', en: 'Knowledge of the Absolute' },
      context: {
        bn: 'শ্রীকৃষ্ণ ব্যাখ্যা করেন কীভাবে পঞ্চভূত, মন ও বুদ্ধি তাঁরই শক্তির প্রকাশ এবং কীভাবে জলের স্বাদ, সূর্যের আলো ও পৃথিবীর সুগন্ধে দিব্য শৃঙ্খলা জড়িয়ে আছে। চার ধরনের সৎ মানুষ — আর্ত, জিজ্ঞাসু, অর্থার্থী ও জ্ঞানী — আন্তরিকভাবে সত্যের সন্ধান করেন।',
        hi: 'श्रीकृष्ण समझाते हैं कि पंचतत्व, मन और बुद्धि उन्हीं की शक्ति हैं। जल में रस, सूर्य में प्रकाश और पृथ्वी में गंध के रूप में दिव्य व्यवस्था व्याप्त है। जो मनुष्य ज्ञान और श्रद्धा से जीवन को देखता है, वह कभी अकेला नहीं होता।',
        en: 'Krishna reveals how the five elements, mind, and intellect reflect one sacred cosmic order — like the taste in water, light in the sun, and fragrance in the earth. Seeing this unity awakens deep wonder, gratitude, and enduring peace.'
      },
      summary: {
        bn: 'প্রকৃতির প্রতিটি উপাদানেই অসাধারণ শৃঙ্খলা ও সৌন্দর্য রয়েছে — কৃতজ্ঞতার চোখে পৃথিবীকে দেখাই প্রকৃত বিজ্ঞান।',
        hi: 'प्रकृति के हर कण में अद्भुत व्यवस्था और सौंदर्य है — इसे कृतज्ञ दृष्टि से समझना ही सच्चा विज्ञान है।',
        en: 'Seeing harmony and gratitude in nature, water, light, and life unites knowledge with living wisdom.'
      }
    },
    {
      num: 8, verses: 28,
      title: { bn: 'অক্ষরব্রহ্মযোগ', hi: 'अक्षरब्रह्मयोग', en: 'Akshara Brahma Yoga' },
      subtitle: { bn: 'স্মরণ ও অভ্যাসের শক্তি', hi: 'स्मरण और निरंतर अभ्यास की शक्ति', en: 'Attaining the Imperishable' },
      context: {
        bn: 'মানুষ জীবনের শেষ মুহূর্তে যা স্মরণ করে, সেটাই তার সারাজীবনের অভ্যাসের প্রতিফলন। তাই শ্রীকৃষ্ণ প্রতিদিন প্রতিটি কাজের মাঝে সৎ চিন্তা ও শান্ত স্মরণ বজায় রাখার পরামর্শ দেন — যাতে জীবনের প্রতিটি অধ্যায় আলোকিত হয়।',
        hi: 'मनुष्य जीवन भर जैसा चिंतन और अभ्यास करता है, अंत समय में वही स्मृति सामने आती है। इसलिए श्रीकृष्ण हर दिन अपने कर्म करते समय शुभ चिंतन और शांति बनाए रखने का उपदेश देते हैं।',
        en: 'Krishna teaches that what we consistently think and practice today shapes our state of mind in every crucial moment tomorrow. Cultivating calm, noble habits every single day builds lifelong clarity and inner steadiness.'
      },
      summary: {
        bn: 'আজকের ছোট ছোট ভালো অভ্যাসই আগামীকালের চরিত্র ও শান্তি নির্মাণ করে।',
        hi: 'आज की छोटी-छोटी अच्छी आदतें ही कल का श्रेष्ठ चरित्र और शांति गढ़ती हैं।',
        en: 'Daily repetition of good thoughts and habits quietly shapes who we become forever.'
      }
    },
    {
      num: 9, verses: 34,
      title: { bn: 'রাজবিদ্যারাজগুহ্যযোগ', hi: 'राजविद्याराजगुह्ययोग', en: 'Raja Vidya Raja Guhya Yoga' },
      subtitle: { bn: 'সরল ভক্তি ও কৃতজ্ঞতা', hi: 'सरल भक्ति और कृतज्ञता की शक्ति', en: 'The Sovereign Knowledge & Secret' },
      context: {
        bn: 'এই অধ্যায়ের জ্ঞানকে "রাজবিদ্যা" বলা হয়েছে কারণ এটি সহজ, প্রত্যক্ষ ও আনন্দদায়ক। শ্রীকৃষ্ণ জানান যে একটি পাতা, একটি ফুল, একটি ফল বা সামান্য জলও যদি বিশুদ্ধ ভালোবাসা ও কৃতজ্ঞতার সাথে অর্পণ করা হয়, তবে সেটাই শ্রেষ্ঠ উপাসনা।',
        hi: 'इस अध्याय को "राजविद्या" कहा गया है क्योंकि यह अत्यंत सरल और आनंददायक है। श्रीकृष्ण कहते हैं कि एक पत्ता, फूल, फल या थोड़ा सा जल भी यदि सच्चे प्रेम और भक्ति से अर्पित किया जाए, तो वही सबसे बड़ी पूजा है।',
        en: 'Called the sovereign wisdom because it is joyful and accessible to all, this chapter teaches that sincerity outweighs grandeur. Even a simple leaf, flower, fruit, or drop of water offered with a pure and grateful heart is deeply cherished.'
      },
      summary: {
        bn: 'আড়ম্বর নয়, নিখাদ ভালোবাসা, কৃতজ্ঞতা ও শুদ্ধ মনই জীবনের সবচেয়ে মূল্যবান সম্পদ।',
        hi: 'दिखावा नहीं, बल्कि सच्चा प्रेम, कृतज्ञता और शुद्ध हृदय ही जीवन की सबसे बड़ी संपत्ति हैं।',
        en: 'Simplicity and sincere love are far more precious than grand display.'
      }
    },
    {
      num: 10, verses: 42,
      title: { bn: 'বিভূতিযোগ', hi: 'विभूतियोग', en: 'Vibhuti Yoga' },
      subtitle: { bn: 'শ্রেষ্ঠত্বে দিব্য সৌন্দর্য', hi: 'श्रेष्ठता और गुणों में दिव्यता', en: 'The Opulence of the Absolute' },
      context: {
        bn: 'শ্রীকৃষ্ণ অর্জুনকে দেখান কীভাবে জগতের প্রতিটি শ্রেষ্ঠ গুণে দিব্য শক্তির প্রকাশ রয়েছে — পর্বতের মধ্যে হিমালয়, নদীর মধ্যে গঙ্গা, বৃক্ষের মধ্যে অশ্বত্থ, আর মানুষের মধ্যে বুদ্ধি, ধৈর্য, সত্যবাদিতা ও ক্ষমা।',
        hi: 'श्रीकृष्ण बताते हैं कि संसार के हर श्रेष्ठ गुण में दिव्यता का वास है — पर्वतों में हिमालय, नदियों में गंगा, वृक्षों में पीपल तथा मनुष्यों में बुद्धि, धैर्य, सत्य और क्षमा।',
        en: 'Krishna teaches Arjuna to recognize inspiration in all excellence around us — the majesty of the Himalayas, the flow of the Ganga, the wisdom in learning, and human virtues like patience, truth, kindness, and forgiveness.'
      },
      summary: {
        bn: 'পৃথিবীর যে কোনো ভালো গুণ, সৌন্দর্য বা সততা দেখলে তা থেকে অনুপ্রেরণা ও শ্রদ্ধা শেখা উচিত।',
        hi: 'संसार में जहाँ भी श्रेष्ठता, सौंदर्य और सत्य दिखे, उसे सम्मानपूर्वक अपनाएँ और प्रेरित हों।',
        en: 'Celebrate excellence, beauty, and goodness wherever you encounter them.'
      }
    },
    {
      num: 11, verses: 55,
      title: { bn: 'বিশ্বরূপদর্শনযোগ', hi: 'विश्वरूपदर्शनयोग', en: 'Vishvarupa Darshana Yoga' },
      subtitle: { bn: 'বিশাল বিশ্ব ও বিনয়', hi: 'विशाल विश्व और विनम्रता', en: 'The Vision of the Universal Form' },
      context: {
        bn: 'অর্জুনের অনুরোধে শ্রীকৃষ্ণ তাঁকে সমগ্র মহাবিশ্বের বিশাল বিশ্বরূপ দর্শন করান — যেখানে অসংখ্য সূর্য, নক্ষত্র ও সময় একত্রে বিরাজমান। এই মহাদৃশ্য দেখে অর্জুনের অহংকার সম্পূর্ণ দূর হয় এবং তিনি গভীর বিনয়ে নত হন।',
        hi: 'अर्जुन की प्रार्थना पर श्रीकृष्ण उन्हें संपूर्ण ब्रह्मांड का विराट विश्वरूप दिखाते हैं। इस अद्भुत दृश्य को देखकर अर्जुन का सारा अहंकार मिट जाता है और वे विनम्रता तथा श्रद्धा से भर जाते हैं।',
        en: 'At Arjuna’s request, Krishna reveals the awe-inspiring Universal Form encompassing countless stars, worlds, and time itself. Overwhelmed by the vastness of existence, Arjuna sheds all pride and embraces humility, wonder, and trust.'
      },
      summary: {
        bn: 'বিশাল মহাবিশ্বের তুলনায় মানুষ অত্যন্ত ক্ষুদ্র — তাই অহংকার ত্যাগ করে সর্বদা বিনয়ী ও দয়ালু থাকুন।',
        hi: 'विशाल ब्रह्मांड के सामने मनुष्य बहुत छोटा है — इसलिए अहंकार त्याग कर सदा विनम्र और दयालु बनें।',
        en: 'Remembering how vast the universe is gently dissolves pride and nurtures humility.'
      }
    },
    {
      num: 12, verses: 20,
      title: { bn: 'ভক্তিযোগ', hi: 'भक्तियोग', en: 'Bhakti Yoga' },
      subtitle: { bn: 'প্রেম, মৈত্রী ও করুণা', hi: 'प्रेम, मैत्री और करुणा का पथ', en: 'The Path of Devotion & Compassion' },
      context: {
        bn: 'এই ছোট কিন্তু মধুরতম অধ্যায়ে শ্রীকৃষ্ণ বলেন কে তাঁর সবচেয়ে প্রিয় — যিনি কারও প্রতি হিংসা করেন না, সবার বন্ধু ও দয়ালু, অহংকারমুক্ত, ক্ষমাশীল, এবং সুখ-দুঃখ ও নিন্দা-প্রশংসায় শান্ত ও সমান থাকেন।',
        hi: 'इस मधुर अध्याय में श्रीकृष्ण बताते हैं कि सच्चा भक्त कैसा होता है — वह किसी से द्वेष नहीं करता, सबका मित्र और दयालु होता है, क्षमाशील है तथा सुख-दुःख और निंदा-प्रशंसा में शांत रहता है।',
        en: 'In this tender, concise chapter, Krishna shares the qualities of a truly beloved heart: free from jealousy, friendly and compassionate to all, forgiving, humble, calm amid praise or criticism, and a source of peace to others.'
      },
      summary: {
        bn: 'হিংসা ও ক্রোধমুক্ত হয়ে সবার বন্ধু ও ক্ষমাশীল হওয়াই জীবনের সবচেয়ে উঁচু সাধনা।',
        hi: 'ईर्ष्या छोड़कर सबके प्रति मित्रभाव और क्षमा रखना ही जीवन की सबसे ऊँची साधना है।',
        en: 'Be kind, forgiving, free from envy, and a steady source of peace for those around you.'
      }
    },
    {
      num: 13, verses: 34,
      title: { bn: 'ক্ষেত্রক্ষেত্রজ্ঞবিভাগযোগ', hi: 'क्षेत्रक्षेत्रज्ञविभागयोग', en: 'Kshetra Kshetrajna Vibhaga Yoga' },
      subtitle: { bn: 'দেহ ও সচেতন দ্রষ্টা', hi: 'शरीर और साक्षी चेतना का ज्ञान', en: 'The Field & The Knower of the Field' },
      context: {
        bn: 'শ্রীকৃষ্ণ দেহ ও ইন্দ্রিয়কে "ক্ষেত্র" (মাঠ) এবং ভেতরের সচেতন চেতনাকে "ক্ষেত্রজ্ঞ" (দ্রষ্টা) বলে বর্ণনা করেন। তিনি প্রকৃত জ্ঞানের ২০টি মানসিক গুণ তুলে ধরেন — বিনয়, অহিংসা, ক্ষমা, সরলতা, ধৈর্য ও আত্মসংযম।',
        hi: 'श्रीकृष्ण शरीर और मन को "क्षेत्र" तथा भीतर की साक्षी चेतना को "क्षेत्रज्ञ" कहते हैं। वे सच्चे ज्ञान के गुणों का वर्णन करते हैं — विनम्रता, अहिंसा, क्षमा, सरलता, धैर्य और आत्मसंयम।',
        en: 'Krishna distinguishes the body-mind ("the field") from the calm witnessing awareness inside ("the knower"). He defines real wisdom not by clever debate, but by humility, non-violence, forgiveness, simplicity, patience, and self-control.'
      },
      summary: {
        bn: 'নিজের চিন্তা ও আবেগকে শান্তভাবে লক্ষ্য করতে শেখাই আত্মজ্ঞানের চাবিকাঠি।',
        hi: 'अपने विचारों और भावनाओं को शांत साक्षी भाव से देखना ही आत्मज्ञान की कुंजी है।',
        en: 'True wisdom shows up in character: humility, patience, non-harm, and self-awareness.'
      }
    },
    {
      num: 14, verses: 27,
      title: { bn: 'গুণত্রয়বিভাগযোগ', hi: 'गुणत्रयविभागयोग', en: 'Gunatraya Vibhaga Yoga' },
      subtitle: { bn: 'সত্ত্ব, রজঃ ও তমঃ', hi: 'सत्व, रज और तम की समझ', en: 'The Three Qualities of Nature' },
      context: {
        bn: 'প্রকৃতির তিনটি গুণ আমাদের মন ও আচরণকে প্রভাবিত করে: সত্ত্ব (শান্তি, জ্ঞান, পবিত্রতা ও স্বচ্ছতা), রজঃ (অস্থিরতা, লোভ ও অত্যাধিক আসক্তি), এবং তমঃ (আলস্য, অবসাদ ও অজ্ঞানতা)। বুদ্ধিমান মানুষ প্রতিদিন সত্ত্বগুণ বৃদ্ধি করেন।',
        hi: 'प्रकृति के तीन गुण हमारे मन को प्रभावित करते हैं: सत्व (शांति, ज्ञान, शुद्धता), रज (चंचलता, लोभ, भागदौड़) और तम (आलस्य, प्रमाद, अज्ञान)। समझदार व्यक्ति सदा सत्वगुण बढ़ाते हैं।',
        en: 'Three forces shape human moods and habits: Sattva (clarity, calm, honesty), Rajas (restlessness, craving, haste), and Tamas (laziness, dullness, confusion). Growing Sattva each day brings lasting joy and sharp intellect.'
      },
      summary: {
        bn: 'সাত্ত্বিক খাদ্য, ভালো বই, সৎ সঙ্গ ও পরিচ্ছন্ন অভ্যাস আমাদের মনকে উজ্জ্বল ও শান্ত রাখে।',
        hi: 'सात्विक भोजन, अच्छी पुस्तकें, सत्संग और स्वच्छ आदतें मन को शांत व उज्ज्वल रखती हैं।',
        en: 'Nurture Sattva through pure food, calm mornings, truthful speech, and uplifting company.'
      }
    },
    {
      num: 15, verses: 20,
      title: { bn: 'পুরুষোত্তমযোগ', hi: 'पुरुषोत्तमयोग', en: 'Purushottama Yoga' },
      subtitle: { bn: 'জীবনের শিকড় ও কৃতজ্ঞতা', hi: 'जीवन की जड़ें और कृतज्ञता', en: 'The Yoga of the Supreme Person' },
      context: {
        bn: 'একটি উল্টানো অশ্বত্থ বৃক্ষের উপমা দিয়ে শ্রীকৃষ্ণ বোঝান কীভাবে সংসারের শিকড় ঊর্ধ্বে (সত্য ও মূল্যবোধে) অবস্থিত এবং শাখা-প্রশাখা নিচে বিস্তৃত। যে ব্যক্তি এই মূলকে ভুলে না গিয়ে অহংকারমুক্ত থাকে, সেই প্রকৃত শান্তি লাভ করে।',
        hi: 'उलटे अश्वत्थ (पीपल) वृक्ष के उदाहरण से श्रीकृष्ण समझाते हैं कि जीवन की असली जड़ें उच्च मूल्यों और सत्य में हैं। अहंकार छोड़ कर अपनी जड़ों और कृतज्ञता से जुड़े रहना ही सच्ची समझदारी है।',
        en: 'Using the striking image of an inverted Banyan/Ashvattha tree, Krishna teaches that life’s true roots lie upward in eternal truth and virtue. Staying grounded in gratitude to family, teachers, and nature frees the mind from illusion.'
      },
      summary: {
        bn: 'নিজের শিকড়, মা-বাবা, শিক্ষক ও প্রকৃতির প্রতি কৃতজ্ঞ থাকলেই জীবন সুদৃঢ় হয়।',
        hi: 'अपनी जड़ों, माता-पिता, गुरुओं और प्रकृति के प्रति कृतज्ञ रहने से ही जीवन मजबूत बनता है।',
        en: 'Never forget the roots that sustain you: gratitude, honesty, teachers, and family.'
      }
    },
    {
      num: 16, verses: 24,
      title: { bn: 'দৈবাসুরসম্পদ্বিভাগযোগ', hi: 'दैवासुरसंपद्विभागयोग', en: 'Daivasura Sampad Vibhaga Yoga' },
      subtitle: { bn: 'সদ্গুণ ও অহংকার ত্যাগ', hi: 'सद्गुणों का विकास और अहंकार त्याग', en: 'Divine & Destructive Qualities' },
      context: {
        bn: 'মানুষের মধ্যে দুই ধরনের প্রবণতা থাকে — দৈবী সম্পদ (নির্ভয়তা, সততা, দয়া, দান, ক্ষমা, সরলতা ও শৌচ) এবং আসুরী প্রবণতা (অহংকার, ক্রোধ, লোভ, কপটতা ও কঠোরতা)। শ্রীকৃষ্ণ সাবধান করেন যে কাম, ক্রোধ ও লোভ — এই তিনটি ধ্বংসের প্রধান দ্বার।',
        hi: 'मनुष्य के भीतर दो प्रवृत्तियाँ होती हैं — दैवी गुण (निर्भयता, सत्य, दया, क्षमा, दान, सरलता) और आसुरी दोष (अहंकार, क्रोध, लोभ, कठोरता)। श्रीकृष्ण सावधान करते हैं कि काम, क्रोध और लोभ पतन के तीन द्वार हैं।',
        en: 'Krishna contrasts noble qualities — fearlessness, honesty, compassion, generosity, forgiveness, and cleanliness — with destructive traits like pride, harshness, greed, and anger. He warns that excessive desire, anger, and greed are the three gates to self-harm.'
      },
      summary: {
        bn: 'প্রতিদিন ক্রোধ, লোভ ও অহংকার কমিয়ে নির্ভয়তা, দয়া ও সততা অনুশীলন করুন।',
        hi: 'हर दिन क्रोध, लोभ और अहंकार घटाकर निर्भयता, दया और सत्य को जीवन में बढ़ाएँ।',
        en: 'Guard your peace by steering clear of greed, anger, and selfish pride.'
      }
    },
    {
      num: 17, verses: 28,
      title: { bn: 'শ্রদ্ধাত্রয়বিভাগযোগ', hi: 'श्रद्धात्रयविभागयोग', en: 'Shraddhatraya Vibhaga Yoga' },
      subtitle: { bn: 'বাক্য ও খাদ্যের শৃঙ্খলা', hi: 'वाणी, आहार और श्रद्धा का अनुशासन', en: 'The Three Divisions of Faith' },
      context: {
        bn: 'আমাদের খাদ্যাভ্যাস, কথা বলার ভঙ্গি, দান ও শৃঙ্খলা — সবকিছুই তিন গুণে বিভক্ত। বিশেষ করে বাক্যের তপস্যা হলো এমন কথা বলা যা কারও মনে আঘাত দেয় না, সত্য, মিষ্টি ও উপকারী (অনুদ্বেগকরং বাক্যং সত্যং প্রিয়হিতং চ যৎ)।',
        hi: 'हमारा भोजन, वाणी, दान और अनुशासन — सब पर हमारे स्वभाव का प्रभाव पड़ता है। वाणी की सच्ची साधना यही है कि हम ऐसे शब्द बोलें जो किसी को दुख न दें, सत्य हों, प्रिय हों और हितकारी हों।',
        en: 'Krishna shows how our faith shapes what we eat, how we speak, and how we give. His timeless rule for speech (Vangmaya Tapas): speak words that do not agitate or hurt, that are truthful, gentle, and genuinely helpful to others.'
      },
      summary: {
        bn: 'কথা বলার আগে ভাবুন — কথাটি কি সত্য, সুন্দর ও অন্যের জন্য উপকারী?',
        hi: 'बोलने से पहले सोचें — क्या यह बात सत्य, मधुर और दूसरों के लिए हितकारी है?',
        en: 'Before speaking, check: is it truthful, kind, calm, and beneficial?'
      }
    },
    {
      num: 18, verses: 78,
      title: { bn: 'মোক্ষসন্ন্যাসযোগ', hi: 'मोक्षसंन्यासयोग', en: 'Moksha Sannyasa Yoga' },
      subtitle: { bn: 'চূড়ান্ত প্রজ্ঞা ও ভয়মুক্তি', hi: 'संपूर्ण गीता का सार और निर्भयता', en: 'Perfection of Renunciation & Freedom' },
      context: {
        bn: 'দীর্ঘতম ও সমাপনী এই অধ্যায়ে সম্পূর্ণ গীতার সব শিক্ষার সুন্দর মেলবন্ধন ঘটেছে। শ্রীকৃষ্ণ অর্জুনকে বলেন শান্তভাবে সব চিন্তা করে নিজের বিবেক অনুযায়ী কাজ করতে। অর্জুন বলেন তাঁর মোহ কেটে গেছে ও স্মৃতি ফিরে এসেছে (নষ্টো মোহঃ স্মৃতির্লব্ধা)। সঞ্জয়ের শেষ ঘোষণা — যেখানে সত্য ও ধর্মের যোগ আছে, সেখানেই বিজয়, সমৃদ্ধি ও স্থায়ী শান্তি।',
        hi: 'इस अंतिम अध्याय में संपूर्ण गीता की शिक्षाओं का समन्वय है। श्रीकृष्ण अर्जुन से कहते हैं कि सब कुछ समझकर विवेक से निर्णय लें। अंत में अर्जुन कहते हैं — मेरा मोह नष्ट हो गया और ज्ञान लौट आया। संजय का अंतिम संदेश: जहाँ धर्म और सत्य हैं, वहीं विजय, शांति और समृद्धि है।',
        en: 'In the grand closing chapter, Krishna weaves together action, wisdom, discipline, and love, inviting Arjuna to reflect freely and choose courageously. Arjuna rises renewed: "My confusion is gone, and my clarity has returned." The Gita closes with hope: wherever wisdom and righteous action unite, victory, peace, and well-being surely follow.'
      },
      summary: {
        bn: 'ভয় ও দ্বিধা ঝেড়ে ফেলে সচেতন বিবেক ও শান্ত মনে নিজের শ্রেষ্ঠ কর্তব্যে এগিয়ে চলুন।',
        hi: 'भय और संदेह छोड़कर स्पष्ट विवेक और शांत मन से अपने श्रेष्ठ कर्तव्य की ओर बढ़ें।',
        en: 'Release fear and doubt; step forward with clarity, honesty, and a peaceful heart.'
      }
    }
  ];

  // 54 Verified Authentic Sanskrit Shlokas (3 per chapter × 18 chapters)
  const SHLOKAS = [
    // Ch 1
    { ch: 1, ref: 'BG 1.1', sanskrit: 'धर्मक्षेत्रे कुरुक्षेत्रे समवेता युयुत्सवः। मामकाः पाण्डवाश्चैव किमकुर्वत सञ्जय॥', bn: 'ধর্মক্ষেত্র কুরুক্ষেত্রে যুদ্ধের জন্য সমবেত হয়ে আমার পুত্ররা ও পাণ্ডবরা কী করল, হে সঞ্জয়?', hi: 'हे संजय, धर्मक्षेत्र कुरुक्षेत्र में युद्ध के लिए एकत्र मेरे पुत्रों और पांडवों ने क्या किया?', en: 'O Sanjaya, gathered on the sacred field of Kurukshetra, what did my sons and the Pandavas do?' },
    { ch: 1, ref: 'BG 1.21', sanskrit: 'सेनयोरुभयोर्मध्ये रथं स्थापय मेऽच्युत।', bn: 'হে অচ্যুত, উভয় সেনাবাহিনীর মাঝখানে আমার রথ স্থাপন করুন।', hi: 'हे अच्युत, दोनों सेनाओं के बीच में मेरा रथ खड़ा कीजिए।', en: 'O Krishna, please draw my chariot right between the two armies.' },
    { ch: 1, ref: 'BG 1.30', sanskrit: 'न च शक्नोम्यवस्थातुं भ्रमतीव च मे मनः।', bn: 'আমি স্থির হয়ে দাঁড়াতেও পারছি না, আমার মন যেন বিভ্রান্ত হয়ে ঘুরছে।', hi: 'मैं स्थिर खड़ा नहीं रह पा रहा हूँ और मेरा मन व्याकुल होकर घूम रहा है।', en: 'I am unable to stand steady; my mind feels overwhelmed and spinning with grief.' },
    // Ch 2
    { ch: 2, ref: 'BG 2.20', sanskrit: 'न जायते म्रियते वा कदाचिन् नायं भूत्वा भविता वा न भूयः। अजो नित्यः शाश्वतोऽयं पुराणो न हन्यते हन्यमाने शरीरे॥', bn: 'আত্মার কখনো জন্ম বা মৃত্যু হয় না। শরীর নষ্ট হলেও এই চিরন্তন ও অমর আত্মা কখনো বিনষ্ট হয় না।', hi: 'आत्मा न कभी जन्म लेती है और न मरती है। शरीर के नष्ट होने पर भी अमर आत्मा नष्ट नहीं होती।', en: 'The soul is never born and never dies; timeless and everlasting, it is not harmed when the body changes.' },
    { ch: 2, ref: 'BG 2.47', sanskrit: 'कर्मण्येवाधिकारस्ते मा फलेषु कदाचन। मा कर्मफलहेतुर्भूर्मा ते सङ्गोऽस्त्वकर्मणि॥', bn: 'তোমার অধিকার কেবল কর্মেই, ফলে কখনো নয়। তাই ফলের দুশ্চিন্তা ছেড়ে মন দিয়ে কাজ করো এবং কখনো অলস হয়ো না।', hi: 'तुम्हारा अधिकार केवल कर्म करने में है, फल में कभी नहीं। इसलिए फल की चिंता छोड़कर अपना श्रेष्ठ कर्म करो।', en: 'You have the right to perform your duty sincerely, never to cling anxiously to the results; never yield to laziness.' },
    { ch: 2, ref: 'BG 2.48', sanskrit: 'योगस्थः कुरु कर्माणि सङ्गं त्यक्त्वा धनञ्जय। सिद्ध्यसिद्ध्योः समो भूत्वा समत्वं योग उच्यते॥', bn: 'সাফল্য ও ব্যর্থতায় মনকে সমান ও শান্ত রেখে আসক্তিহীনভাবে কর্ম করো — মনের এই ভারসাম্যই প্রকৃত যোগ।', hi: 'सफलता और असफलता में मन को समान रखकर कर्म करो; यही समत्व सच्चा योग कहलाता है।', en: 'Act steadily with detachment, remaining even-minded in victory and defeat — such balance is true yoga.' },
    // Ch 3
    { ch: 3, ref: 'BG 3.5', sanskrit: 'न हि कश्चित्क्षणमपि जातु तिष्ठत्यकर्मकृत्।', bn: 'কোনো মানুষই কখনো এক মুহূর্তের জন্যও কর্ম না করে থাকতে পারে না।', hi: 'कोई भी मनुष्य एक क्षण के लिए भी कर्म किए बिना नहीं रह सकता।', en: 'No one can remain completely inactive for even a single moment.' },
    { ch: 3, ref: 'BG 3.21', sanskrit: 'यद्यदाचरति श्रेष्ठस्तत्तदेवेतरो जनः। स यत्प्रमाणं कुरुते लोकस्तदनुवर्तते॥', bn: 'একজন শ্রেষ্ঠ মানুষ যেমন আচরণ করেন, সাধারণ মানুষও তাঁকেই অনুসরণ করে; তাঁর আদর্শেই সমাজ গড়ে ওঠে।', hi: 'श्रेष्ठ व्यक्ति जैसा आचरण करते हैं, अन्य लोग भी वैसा ही करते हैं; समाज उन्हीं का अनुसरण करता है।', en: 'Whatever standard a noble leader sets through actions, the rest of the world naturally follows.' },
    { ch: 3, ref: 'BG 3.35', sanskrit: 'श्रेयान्स्वधर्मो विगुणः परधर्मात्स्वनुष्ठितात्।', bn: 'অন্যের কাজ নিখুঁতভাবে অনুকরণ করার চেয়ে নিজের কর্তব্য সাধারণভাবে হলেও সৎভাবে পালন করা অনেক শ্রেয়।', hi: 'दूसरों के कर्म की नकल से कहीं श्रेष्ठ अपना कर्तव्य है, चाहे वह सामान्य ही क्यों न हो।', en: 'Doing your own honest duty imperfectly is far better than imitating someone else’s path.' },
    // Ch 4
    { ch: 4, ref: 'BG 4.7', sanskrit: 'यदा यदा हि धर्मस्य ग्लानिर्भवति भारत। अभ्युत्थानमधर्मस्य तदात्मानं सृजाम्यहम्॥', bn: 'যখনই পৃথিবীতে ধর্মের ক্ষয় হয় ও অন্যায় বাড়ে, তখনই শুভ ও ন্যায়কে রক্ষা করতে আমি আবির্ভূত হই।', hi: 'जब-जब धर्म की हानि और अधर्म की वृद्धि होती है, तब-तब सत्य की रक्षा हेतु मैं प्रकट होता हूँ।', en: 'Whenever righteousness declines and injustice rises, truth renews itself to restore balance.' },
    { ch: 4, ref: 'BG 4.34', sanskrit: 'तद्विद्धि प्रणिपातेन परिप्रश्नेन सेवया। उपदेक्ष्यन्ति ते ज्ञानं ज्ञानिनस्तत्त्वदर्शिनः॥', bn: 'বিনয়, সৎ জিজ্ঞাসা ও সেবার মাধ্যমে জ্ঞানীরা তোমাকে প্রকৃত তত্ত্বজ্ঞান শিক্ষা দেবেন।', hi: 'विनम्रता, सच्ची जिज्ञासा और सेवा के भाव से ज्ञानियों से सत्य का ज्ञान प्राप्त करो।', en: 'Learn timeless wisdom through humility, thoughtful questions, and respectful service to the wise.' },
    { ch: 4, ref: 'BG 4.38', sanskrit: 'न हि ज्ञानेन सदृशं पवित्रमिह विद्यते।', bn: 'এই পৃথিবীতে প্রকৃত জ্ঞানের মতো পবিত্র ও শুদ্ধ আর কিছুই নেই।', hi: 'इस संसार में सच्चे ज्ञान के समान पवित्र और कुछ भी नहीं है।', en: 'In this world, there is nothing as purifying and uplifting as true wisdom.' },
    // Ch 5
    { ch: 5, ref: 'BG 5.10', sanskrit: 'पद्मपत्रमिवाम्भसा।', bn: 'পদ্মপাতা যেমন জলের মধ্যে থেকেও জলে ভেজে না, সচেতন মানুষ তেমনি কর্ম করেও আসক্তিতে জড়িয়ে পড়ে না।', hi: 'जैसे कमल का पत्ता जल में रहकर भी गीला नहीं होता, वैसे ही ज्ञानी कर्म करते हुए भी आसक्ति से मुक्त रहता है।', en: 'Like a lotus leaf untouched by water, the wise act wholeheartedly while staying free from clinging.' },
    { ch: 5, ref: 'BG 5.18', sanskrit: 'विद्याविनयसम्पन्ने ब्राह्मणे गवि हस्तिनि। शुनि चैव श्वपाके च पण्डिताः समदर्शिनः॥', bn: 'যিনি প্রকৃত জ্ঞানী, তিনি বিনয় ও শ্রদ্ধার সাথে প্রতিটি মানুষ ও প্রতিটি জীবকে সমান সম্মানের চোখে দেখেন।', hi: 'सच्चा ज्ञानी हर मनुष्य और हर प्राणी को समान आदर और करुणा से देखता है।', en: 'The truly wise see every living being with equal humility, dignity, and compassion.' },
    { ch: 5, ref: 'BG 5.29', sanskrit: 'सुहृदं सर्वभूतानां ज्ञात्वा मां शान्तिमृच्छति।', bn: 'সকল জীবের প্রকৃত বন্ধু হিসেবে দিব্য শক্তিকে চিনলেই মানুষ স্থায়ী শান্তি লাভ করে।', hi: 'सभी प्राणियों के सच्चे मित्र ईश्वर को जानकर मनुष्य परम शांति प्राप्त करता है।', en: 'Recognizing the divine as the gentle friend of every being brings lasting peace.' },
    // Ch 6
    { ch: 6, ref: 'BG 6.5', sanskrit: 'उद्धरेदात्मनात्मानं नात्मानमवसादयेत्। आत्मैव ह्यात्मनो बन्धुरात्मैव रिपुरात्मनः॥', bn: 'নিজেকে নিজেই উন্নত করো, কখনো হতাশ হয়ো না। তোমার শান্ত মনই তোমার সেরা বন্ধু, আর অশান্ত মনই শত্রু।', hi: 'अपने आप को स्वयं ऊपर उठाओ, निराश मत हो। तुम्हारा शांत मन ही तुम्हारा सबसे बड़ा मित्र है।', en: 'Lift yourself up through self-effort; a disciplined mind is your truest friend, while an uncontrolled mind acts as an enemy.' },
    { ch: 6, ref: 'BG 6.17', sanskrit: 'युक्ताहारविहारस्य युक्तचेष्टस्य कर्मसु। युक्तस्वप्नावबोधस्य योगो भवति दुःखहा॥', bn: 'যার খাদ্য, পরিশ্রম, বিশ্রাম ও ঘুম পরিমিত ও ভারসাম্যপূর্ণ — তার জীবন দুঃখমুক্ত ও শান্তিময় হয়।', hi: 'जिसका आहार, विहार, कर्म और निद्रा संतुलित हैं, उसके जीवन के दुःख दूर हो जाते हैं।', en: 'Moderation in eating, resting, working, and sleeping frees the mind from stress and sorrow.' },
    { ch: 6, ref: 'BG 6.35', sanskrit: 'असंशयं महाबाहो मनो दुर्निग्रहं चलम्। अभ्यासेन तु कौन्तेय वैराग्येण च गृह्यते॥', bn: 'মন নিঃসন্দেহে চঞ্চল, কিন্তু নিয়মিত অনুশীলন ও সংযমের মাধ্যমে চঞ্চল মনকেও শান্ত ও একাগ্র করা যায়।', hi: 'मन निश्चय ही चंचल है, परंतु निरंतर अभ्यास और संयम से इसे शांत और एकाग्र किया जा सकता है।', en: 'Though the mind is restless, it can surely be steadied through patient daily practice and letting go of distractions.' },
    // Ch 7
    { ch: 7, ref: 'BG 7.7', sanskrit: 'मयि सर्वमिदं प्रोतं सूत्रे मणिगणा इव।', bn: 'সুতোয় যেমন মুক্তোর মালা গাঁথা থাকে, সমগ্র বিশ্বপ্রকৃতি তেমনি এক দিব্য শৃঙ্খলায় বাঁধা।', hi: 'जैसे धागे में मोती पिरोए होते हैं, वैसे ही संपूर्ण संसार एक ही दिव्य सूत्र में बँधा है।', en: 'All of existence is strung together in harmony, like pearls gently held by a single thread.' },
    { ch: 7, ref: 'BG 7.8', sanskrit: 'रसोऽहमप्सु कौन्तेय प्रभास्मि शशिसूर्ययोः।', bn: 'আমি জলের স্বাদ এবং সূর্য ও চন্দ্রের উজ্জ্বল আলো — প্রকৃতির প্রতিটি সৌন্দর্যেই সেই দিব্য শক্তি।', hi: 'मैं जल में रस और सूर्य व चंद्रमा में प्रकाश हूँ।', en: 'I am the refreshing taste in water and the gentle radiance of the sun and moon.' },
    { ch: 7, ref: 'BG 7.16', sanskrit: 'चतुर्विधा भजन्ते मां जनाः सुकृतिनोऽर्जुन। आर्तो जिज्ञासुरर्थार्थी ज्ञानी च भरतर्षभ॥', bn: 'চার ধরনের সৎ মানুষ সত্যের সন্ধান করেন — দুঃখী, জ্ঞানের জিজ্ঞাসু, সাহায্যপ্রার্থী এবং প্রজ্ঞাবান জ্ঞানী।', hi: 'चार प्रकार के पुण्यात्मा सत्य की ओर बढ़ते हैं — दुखी, जिज्ञासु, अर्थार्थी और ज्ञानी।', en: 'Four kinds of sincere hearts seek truth: the distressed, the curious learner, the seeker of needs, and the wise.' },
    // Ch 8
    { ch: 8, ref: 'BG 8.6', sanskrit: 'यं यं वापि स्मरन्भावं त्यजत्यन्ते कलेवरम्। तं तमेवैति कौन्तेय सदा तद्भावभावितः॥', bn: 'মানুষ সারাজীবন যে ভাব ও চিন্তা অনুশীলন করে, কঠিন মুহূর্তে ও শেষ সময়ে সেই অভ্যাসই তার শক্তি হয়।', hi: 'मनुष्य जीवन भर जैसा चिंतन करता है, अंत समय में वही भाव उसकी स्मृति में रहता है।', en: 'Whatever mindset you nurture daily naturally shapes who you are in life’s defining moments.' },
    { ch: 8, ref: 'BG 8.7', sanskrit: 'तस्मात्सर्वेषु कालेषु मामनुस्मर युध्य च।', bn: 'তাই সর্বদা শান্ত ও শুভ স্মরণে থাকো এবং নির্ভয়ে নিজের কর্তব্য পালন করে যাও।', hi: 'इसलिए हर समय शुभ स्मरण रखो और निर्भय होकर अपना कर्तव्य निभाओ।', en: 'Keep your mind anchored in goodness at all times while courageously fulfilling your duty.' },
    { ch: 8, ref: 'BG 8.14', sanskrit: 'अनन्यचेताः सततं यो मां स्मरति नित्यशः। तस्याहं सुलभः पार्थ नित्ययुक्तस्य योगिनः॥', bn: 'যিনি প্রতিদিন একাগ্র চিত্তে শান্তভাবে শুভ ও সত্যকে স্মরণ করেন, তাঁর জন্য শান্তি অতি সহজলভ্য।', hi: 'जो एकाग्र मन से नित्य सच्ची श्रद्धा रखता है, उसे शांति सहज ही प्राप्त होती है।', en: 'For the steady, focused heart that remembers truth daily, lasting peace is effortlessly close.' },
    // Ch 9
    { ch: 9, ref: 'BG 9.2', sanskrit: 'राजविद्या राजगुह्यं पवित्रमिदमुत्तमम्।', bn: 'এই জ্ঞান সকল বিদ্যার রাজা — পবিত্র, সহজ ও প্রত্যক্ষ অভিজ্ঞতালব্ধ।', hi: 'यह ज्ञान सभी विद्याओं का राजा है — अत्यंत पवित्र, सरल और आनंददायक।', en: 'This is the king of all knowledge — pure, joyful, direct, and easy to live by.' },
    { ch: 9, ref: 'BG 9.26', sanskrit: 'पत्रं पुष्पं फलं तोयं यो मे भक्त्या प्रयच्छति। तदहं भक्त्युपहृतमश्नामि प्रयतात्मनः॥', bn: 'একটি পাতা, একটি ফুল, একটি ফল বা সামান্য জলও যদি বিশুদ্ধ ভালোবাসায় অর্পণ করা হয়, তবে সেটাই পরম আনন্দে গৃহীত হয়।', hi: 'जो मुझे सच्ची भक्ति से एक पत्ता, फूल, फल या जल भी अर्पित करता है, मैं उसे प्रेमपूर्वक स्वीकार करता हूँ।', en: 'If one offers a leaf, a flower, a fruit, or water with sincere love and purity, it is accepted with immense joy.' },
    { ch: 9, ref: 'BG 9.29', sanskrit: 'समोऽहं सर्वभूतेषु न मे द्वेष्योऽस्ति न प्रियः।', bn: 'আমি সকল জীবের প্রতি সমান — আমার চোখে কেউ শত্রু বা কেউ বিশেষ প্রিয় নয়; যে ভালোবাসে, সে আমার কাছাকাছি থাকে।', hi: 'मैं सभी प्राणियों के प्रति समान हूँ; मेरे लिए न कोई शत्रु है और न पक्षपात।', en: 'I am equal to all living beings, free from favoritism or hatred; whoever lives in love dwells in peace.' },
    // Ch 10
    { ch: 10, ref: 'BG 10.4', sanskrit: 'बुद्धिर्ज्ञानमसम्मोहः क्षमा सत्यं दमः शमः।', bn: 'বুদ্ধি, জ্ঞান, বিভ্রান্তিহীনতা, ক্ষমা, সত্য, ইন্দ্রিয়সংযম ও মনের শান্তি — এসবই জীবনের শ্রেষ্ঠ সম্পদ।', hi: 'बुद्धि, ज्ञान, भ्रमरहितता, क्षमा, सत्य, संयम और मन की शांति — ये सब श्रेष्ठ दिव्य गुण हैं।', en: 'Wisdom, clarity, forgiveness, truth, self-control, and inner calm all arise as precious gifts of character.' },
    { ch: 10, ref: 'BG 10.20', sanskrit: 'अहमात्मा गुडाकेश सर्वभूताशयस्थितः।', bn: 'আমিই সকল জীবের হৃদয়ে অবস্থিত শান্ত চৈতন্য — তাই প্রতিটি প্রাণীর প্রতি সম্মান দেখানো উচিত।', hi: 'मैं सभी प्राणियों के हृदय में स्थित चेतना हूँ।', en: 'The same gentle light dwells within the heart of every living being.' },
    { ch: 10, ref: 'BG 10.41', sanskrit: 'यद्यद्विभूतिमत्सत्त्वं श्रीमदूर्जितमेव वा। तत्तदेवावगच्छ त्वं मम तेजोऽंशसम्भवम्॥', bn: 'এই জগতে যা কিছু সুন্দর, উজ্জ্বল, শক্তিশালী ও মহৎ — তার সবই দিব্য সৌন্দর্যের প্রকাশ।', hi: 'संसार में जो कुछ भी श्रेष्ठ, सुंदर और प्रेरणादायक है, उसे दिव्यता का ही अंश मानो।', en: 'Whatever you see in this world that is noble, graceful, bright, or inspiring reflects a spark of greatness.' },
    // Ch 11
    { ch: 11, ref: 'BG 11.12', sanskrit: 'दिवि सूर्यसहस्रस्य भवेद्युगपदुत्थिता। यदि भाः सदृशी सा स्याद्भासस्तस्य महात्मनः॥', bn: 'আকাশে যদি হাজার সূর্য একসাথে উদিত হয়, তবুও সেই দিব্য আলোর মহিমার সমান হয় না।', hi: 'यदि आकाश में हज़ारों सूर्य एक साथ उदय हो जाएँ, तब भी वह प्रकाश उस विराट तेज के समान होगा।', en: 'If a thousand suns were to rise at once in the sky, their brilliance would barely hint at that cosmic splendor.' },
    { ch: 11, ref: 'BG 11.33', sanskrit: 'तस्मात्त्वमुत्तिष्ठ यशो लभस्व।', bn: 'তাই ভয় ছেড়ে উঠে দাঁড়াও, নিজের কর্তব্য পালন করো এবং সম্মান ও সাফল্য অর্জন করো।', hi: 'इसलिए भय छोड़कर उठो, अपना कर्तव्य पूरा करो और यश प्राप्त करो।', en: 'Therefore arise with courage, do your righteous duty, and earn honor through good deeds.' },
    { ch: 11, ref: 'BG 11.55', sanskrit: 'निर्वैरः सर्वभूतेषु यः स मामेति पाण्डव।', bn: 'যিনি কারও প্রতি বিদ্বেষ না রেখে সবার মঙ্গল কামনা করেন, তিনিই চিরন্তন শান্তি লাভ করেন।', hi: 'जो किसी प्राणी से वैर नहीं रखता और सबका भला चाहता है, वही परम शांति को पाता है।', en: 'One who harbors no ill will toward any living being truly reaches lasting peace.' },
    // Ch 12
    { ch: 12, ref: 'BG 12.13', sanskrit: 'अद्वेष्टा सर्वभूतानां मैत्रः करुण एव च। निर्ममो निरहङ्कारः समदुःखसुखः क्षमी॥', bn: 'যিনি কারও প্রতি হিংসা করেন না, সবার বন্ধু ও দয়ালু, অহংকারমুক্ত, ক্ষমাশীল ও সুখ-দুঃখে শান্ত — তিনিই সবচেয়ে প্রিয়।', hi: 'जो किसी से द्वेष नहीं करता, सबका मित्र और दयालु है, अहंकाररहित और क्षमाशील है — वही सच्चा भक्त है।', en: 'Free from envy, friendly, compassionate, humble, forgiving, and balanced in joy and sorrow — such a heart is deeply loved.' },
    { ch: 12, ref: 'BG 12.15', sanskrit: 'यस्मान्नोद्विजते लोको लोकान्नोद्विजते च यः।', bn: 'যাঁর কারণে কেউ ভীত বা বিরক্ত হয় না এবং যিনি নিজেও অন্যের আচরণে অশান্ত হন না — তিনিই শ্রেষ্ঠ।', hi: 'जिसके कारण किसी को भय या कष्ट नहीं होता और जो स्वयं भी किसी से विचलित नहीं होता, वही श्रेष्ठ है।', en: 'One who brings no anxiety or harm to the world, and is not disturbed by the world, lives in harmony.' },
    { ch: 12, ref: 'BG 12.18', sanskrit: 'समः शत्रौ च मित्रे च तथा मानापमानयोः।', bn: 'যিনি সম্মান ও অপমানে, বন্ধু ও সমালোচকের প্রতি শান্ত ও সমান মনোভাব বজায় রাখেন, তাঁর মন সর্বদা স্থির থাকে।', hi: 'जो मित्र-शत्रु और मान-अपमान में मन को शांत और समान रखता है, वही वास्तव में स्थिर है।', en: 'Remaining steady and dignified amid praise or criticism, friends or critics, reveals true inner strength.' },
    // Ch 13
    { ch: 13, ref: 'BG 13.7', sanskrit: 'अमानित्वमदम्भित्वमहिंसा क्षान्तिरार्जवम्।', bn: 'বিনয়, সরলতা, অহিংসা, ক্ষমা ও অকপটতা — এই গুণগুলোই প্রকৃত জ্ঞানের ভিত্তি।', hi: 'विनम्रता, दिखावा न करना, अहिंसा, क्षमा और सरलता — यही सच्चे ज्ञान के लक्षण हैं।', en: 'Humility, absence of pride, non-violence, forgiveness, and simplicity are the true marks of wisdom.' },
    { ch: 13, ref: 'BG 13.28', sanskrit: 'समं सर्वेषु भूतेषु तिष्ठन्तं परमेश्वरम्।', bn: 'সকল প্রাণীর মধ্যে একই জীবনশক্তি বিদ্যমান — এই সত্য অনুধাবন করলে মানুষ কখনো কাউকে আঘাত করতে পারে না।', hi: 'जो सभी प्राणियों में एक ही परमात्मा को समान रूप से देखता है, वह किसी को भी कष्ट नहीं पहुँचाता।', en: 'Seeing the same living spirit equally within everyone makes cruelty impossible and kindness natural.' },
    { ch: 13, ref: 'BG 13.33', sanskrit: 'यथा प्रकाशयत्येकः कृत्स्नं लोकमिमं रविः।', bn: 'একটি সূর্য যেমন সমগ্র পৃথিবীকে আলোকিত করে, তেমনি একটি শুদ্ধ চেতনা সমগ্র জীবনকে উজ্জ্বল করে।', hi: 'जैसे एक सूर्य संपूर्ण संसार को प्रकाशित करता है, वैसे ही ज्ञान पूरे जीवन को उज्ज्वल कर देता है।', en: 'Just as a single sun illuminates the entire world, quiet awareness lights up our whole life.' },
    // Ch 14
    { ch: 14, ref: 'BG 14.6', sanskrit: 'तत्र सत्त्वं निर्मलत्वात्प्रकाशकमनामयम्।', bn: 'তিন গুণের মধ্যে সত্ত্বগুণ সবচেয়ে নির্মল, উজ্জ্বল ও শান্তিপ্রদ; এটি মানুষকে জ্ঞান ও আনন্দে যুক্ত করে।', hi: 'तीनों गुणों में सत्वगुण सबसे शुद्ध, प्रकाशमान और आरोग्यदायक है।', en: 'Among the three qualities, Sattva is pure, illuminating, and healthy, filling the mind with clarity and joy.' },
    { ch: 14, ref: 'BG 14.17', sanskrit: 'सत्त्वात्सञ्जायते ज्ञानं रजसो लोभ एव च। प्रमादमोहौ तमसो भवतोऽज्ञानमेव च॥', bn: 'সত্ত্ব থেকে জ্ঞান, রজঃ থেকে লোভ ও অস্থিরতা, এবং তমঃ থেকে আলস্য ও অজ্ঞানতা জন্ম নেয়।', hi: 'सत्व से ज्ञान, रज से लोभ और तम से आलस्य व अज्ञान उत्पन्न होते हैं।', en: 'Sattva gives birth to wisdom, Rajas to restlessness and greed, and Tamas to laziness and confusion.' },
    { ch: 14, ref: 'BG 14.22', sanskrit: 'प्रकाशं च प्रवृत्तिं च मोहमेव च पाण्डव। न द्वेष्टि सम्प्रवृत्तानि न निवृत्तानि काङ्क्षति॥', bn: 'যে ব্যক্তি সুখ-দুঃখ ও মনের ওঠানামাকে শান্তভাবে দেখে কিন্তু বিচলিত হয় না, সেই প্রকৃত স্থিতধী।', hi: 'जो मन के उतार-चढ़ाव को शांत भाव से देखता है पर उनसे विचलित नहीं होता, वही स्थिरबुद्धि है।', en: 'Calmly observing the changing moods of life without being swept away brings unwavering serenity.' },
    // Ch 15
    { ch: 15, ref: 'BG 15.1', sanskrit: 'ऊर्ध्वमूलमधःशाखमश्वत्थं प्राहुरव्ययम्।', bn: 'জীবন যেন এক উল্টানো অশ্বত্থ বৃক্ষ — যার আসল শিকড় ঊর্ধ্বে সত্য ও মূল্যবোধে প্রোথিত।', hi: 'जीवन एक उलटे अश्वत्थ वृक्ष की तरह है जिसकी जड़ें ऊपर सत्य और उच्च मूल्यों में स्थित हैं।', en: 'Life resembles an eternal banyan tree whose true roots grow upward in truth and goodness.' },
    { ch: 15, ref: 'BG 15.5', sanskrit: 'निर्मानमोहा जितसङ्गदोषा अध्यात्मनित्या विनिवृत्तकामाः।', bn: 'অহংকার ও মোহমুক্ত হয়ে যারা সত্যে স্থির থাকেন, তারা জীবনের সব অস্থিরতা জয় করে শান্তিতে থাকেন।', hi: 'अहंकार और मोह से मुक्त होकर जो सत्य में स्थित होते हैं, वे अखंड शांति पाते हैं।', en: 'Free from arrogance and excessive craving, steady hearts attain unshakeable inner peace.' },
    { ch: 15, ref: 'BG 15.15', sanskrit: 'सर्वस्य चाहं हृदि सन्निविष्टो मत्तः स्मृतिर्ज्ञानमपोहनं च।', bn: 'সবার হৃদয়েই সেই অন্তর্যামী জ্ঞানশক্তি রয়েছেন — স্মৃতি, বুদ্ধি ও সঠিক বিচারবুদ্ধি তাঁরই দান।', hi: 'मैं सभी प्राणियों के हृदय में विराजमान हूँ; स्मृति, ज्ञान और विवेक सब मुझसे ही उत्पन्न होते हैं।', en: 'Memory, understanding, and clear discernment quietly arise from the wisdom dwelling within every heart.' },
    // Ch 16
    { ch: 16, ref: 'BG 16.1', sanskrit: 'अभयं सत्त्वसंशुद्धिर्ज्ञानयोगव्यवस्थितिः। दानं दमश्च यज्ञश्च स्वाध्यायस्तप आर्जवम्॥', bn: 'নির্ভয়তা, মনের পবিত্রতা, জ্ঞানচর্চা, দান, আত্মসংযম, অধ্যয়ন ও সরলতা — এসবই মানুষের শ্রেষ্ঠ দৈবী সম্পদ।', hi: 'निर्भयता, शुद्ध हृदय, ज्ञान, दान, आत्मसंयम, स्वाध्याय और सरलता — ये मनुष्य की सबसे बड़ी संपत्ति हैं।', en: 'Fearlessness, purity of heart, learning, generosity, self-control, study, and honesty are true inner wealth.' },
    { ch: 16, ref: 'BG 16.3', sanskrit: 'तेजः क्षमा धृतिः शौचमद्रोहो नातिमानिता।', bn: 'তেজ, ক্ষমা, ধৈর্য, পরিচ্ছন্নতা, হিংসামুক্ত মন এবং বিনয় — এসবই প্রকৃত চরিত্রবান মানুষের লক্ষণ।', hi: 'तेज, क्षमा, धैर्य, स्वच्छता, अहिंसा और विनम्रता — यही श्रेष्ठ चरित्र के गुण हैं।', en: 'Courage, forgiveness, perseverance, cleanliness, freedom from malice, and humility define noble character.' },
    { ch: 16, ref: 'BG 16.21', sanskrit: 'त्रिविधं नरकस्येदं द्वारं नाशनमात्मनः। कामः क्रोधस्तथा लोभस्तस्मादेतत्त्रयं त्यजेत्॥', bn: 'কাম (অতিরিক্ত আসক্তি), ক্রোধ (রাগ) ও লোভ — এই তিনটি নিজেরই শান্তি ধ্বংস করে; তাই এই তিনটি ত্যাগ করো।', hi: 'काम, क्रोध और लोभ — ये तीन अपने ही मन और जीवन के विनाश के द्वार हैं; इसलिए इनका त्याग करो।', en: 'Selfish desire, anger, and greed are the three gates that destroy our own peace — let go of all three.' },
    // Ch 17
    { ch: 17, ref: 'BG 17.8', sanskrit: 'आयुःसत्त्वबलारोग्यसुखप्रीतिविवर्धनाः। रस्याः स्निग्धाः स्थिरा हृद्या आहाराः सात्त्विकप्रियाः॥', bn: 'যে খাবার আয়ু, বুদ্ধি, শক্তি, সুস্বাস্থ্য, আনন্দ ও ভালোবাসা বাড়ায় — সেই তাজা ও পুষ্টিকর খাবারই সাত্ত্বিক খাদ্য।', hi: 'जो भोजन आयु, बुद्धि, बल, स्वास्थ्य और प्रसन्नता बढ़ाए, वही शुद्ध सात्विक आहार है।', en: 'Fresh, wholesome food that nurtures long life, strength, health, cheerfulness, and calm clarity is Sattvic.' },
    { ch: 17, ref: 'BG 17.15', sanskrit: 'अनुद्वेगकरं वाक्यं सत्यं प्रियहितं च यत्। स्वाध्यायाभ्यसनं चैव वाङ्मयं तप उच्यते॥', bn: 'যে কথা কাউকে আঘাত বা উত্তেজিত করে না, যা সত্য, মিষ্টি ও সবার জন্য উপকারী — সেই কথাই বাক্যের প্রকৃত সাধনা।', hi: 'जो वाणी किसी को दुख न दे, जो सत्य, मधुर और हितकारी हो — वही वाणी की सच्ची साधना है।', en: 'Speaking words that never hurt or agitate, and that are truthful, gentle, and helpful, is the highest discipline of speech.' },
    { ch: 17, ref: 'BG 17.16', sanskrit: 'मनःप्रसादः सौम्यत्वं मौनमात्मविनिग्रहः।', bn: 'মনের প্রশান্তি, ভদ্র ও কোমল আচরণ, অপ্রয়োজনীয় কথা না বলা ও আত্মসংযম — এটাই মনের শ্রেষ্ঠ অনুশীলন।', hi: 'मन की प्रसन्नता, सौम्यता, शांत स्वभाव और आत्मसंयम — यही मन का सबसे सुंदर अनुशासन है।', en: 'Cheerful serenity, gentleness, mindful silence, and self-mastery keep the mind bright and peaceful.' },
    // Ch 18
    { ch: 18, ref: 'BG 18.45', sanskrit: 'स्वे स्वे कर्मण्यभिरतः संसिद्धिं लभते नरः।', bn: 'যে মানুষ নিষ্ঠা ও আনন্দের সাথে নিজের কাজে মন দেয়, সেই জীবনে প্রকৃত দক্ষতা ও সাফল্য অর্জন করে।', hi: 'अपने-अपने कर्तव्य में पूरी निष्ठा से लगा मनुष्य निश्चय ही सफलता प्राप्त करता है।', en: 'Every person reaches true mastery and fulfillment by dedicating heart and focus to their own honest duty.' },
    { ch: 18, ref: 'BG 18.73', sanskrit: 'नष्टो मोहः स्मृतिर्लब्धा त्वत्प्रसादान्मयाच्युत। स्थितोऽस्मि गतसन्देहः करिष्ये वचनं तव॥', bn: 'আমার সব মোহ ও দ্বিধা কেটে গেছে, আমি স্পষ্ট জ্ঞান ফিরে পেয়েছি; এখন শান্ত ও নির্ভয়ে আমার কর্তব্য পালন করব।', hi: 'मेरा मोह नष्ट हो गया और मुझे सच्ची समझ लौट आई; अब मैं बिना संदेह के अपना कर्तव्य निभाऊँगा।', en: 'My confusion is gone and clarity has returned; I stand steady, free of doubt, ready to act with courage.' },
    { ch: 18, ref: 'BG 18.78', sanskrit: 'यत्र योगेश्वरः कृष्णो यत्र पार्थो धनुर्धरः। तत्र श्रीर्विजयो भूतिर्ध्रुवा नीतिर्मतिर्मम॥', bn: 'যেখানে জ্ঞান ও প্রজ্ঞা (শ্রীকৃষ্ণ) এবং সৎ ও নিষ্ঠাবান প্রচেষ্টা (অর্জুন) মিলিত হয় — সেখানেই নিশ্চিত বিজয়, সমৃদ্ধি ও ন্যায় প্রতিষ্ঠিত হয়।', hi: 'जहाँ ज्ञान (श्रीकृष्ण) और साहसी कर्तव्य (अर्जुन) साथ हैं, वहीं विजय, सुख, समृद्धि और न्याय सुनिश्चित हैं।', en: 'Wherever clear wisdom (Krishna) unites with courageous, honest action (Arjuna), lasting victory, prosperity, and harmony surely reside.' }
  ];

  const LIFE_SOLUTIONS = [
    {
      id: 'exam-fear', icon: '📚', ref: 'BG 2.47',
      title: { bn: 'পরীক্ষার ভয় ও চাপ', hi: 'परीक्षा का डर और तनाव', en: 'Exam Fear & Stress' },
      steps: {
        bn: ['নম্বরের দুশ্চিন্তা ছেড়ে আজকের অধ্যায়টুকু মন দিয়ে পড়ুন।', 'কঠিন বিষয় ছোট ছোট ভাগে ভাগ করে ৩০ মিনিট করে অনুশীলন করুন।', 'পরীক্ষার আগে ৩ বার ধীরে গভীর শ্বাস নিন — শান্ত মনই সবচেয়ে ভালো মনে রাখে।'],
        hi: ['अंकों की चिंता छोड़ें और आज के पाठ को पूरे ध्यान से पढ़ें।', 'कठिन विषयों को छोटे हिस्सों में बाँटकर रोज़ 30 मिनट पढ़ें।', 'परीक्षा से पहले 3 गहरी साँसें लें — शांत मन ही सबसे तेज़ याद रखता है।'],
        en: ['Let go of mark anxiety and focus purely on today’s lesson.', 'Break tough topics into calm 30-minute practice blocks.', 'Take 3 slow breaths before starting — a calm mind remembers best.']
      }
    },
    {
      id: 'anger', icon: '🔥', ref: 'BG 2.63',
      title: { bn: 'রাগ নিয়ন্ত্রণ', hi: 'क्रोध पर नियंत्रण', en: 'Controlling Anger' },
      steps: {
        bn: ['রাগ উঠলে কিছু বলার আগে মনে মনে ১ থেকে ১০ গুনুন।', 'নিজেকে জিজ্ঞাসা করুন — এই রাগ কি সমস্যার সমাধান করবে নাকি বাড়াবে?', 'এক গ্লাস জল পান করুন ও ২ মিনিট শান্তভাবে শ্বাস নিন।'],
        hi: ['गुस्सा आने पर कुछ भी बोलने से पहले मन में 1 से 10 गिनें।', 'खुद से पूछें — क्या क्रोध से बात सुधरेगी या बिगड़ेगी?', 'पानी पिएँ और दो मिनट गहरी साँस लेकर शांत भाव से उत्तर दें।'],
        en: ['Count silently from 1 to 10 before replying when upset.', 'Ask yourself: "Will anger fix this or hurt everyone?"', 'Sip water, breathe slowly, and answer once your mind is clear.']
      }
    },
    {
      id: 'focus', icon: '🎯', ref: 'BG 6.35',
      title: { bn: 'পড়াশোনায় মনোযোগ বাড়ানো', hi: 'पढ़ाई में एकाग्रता', en: 'Improving Focus' },
      steps: {
        bn: ['পড়ার সময় মোবাইল ও বাড়তি আওয়াজ দূরে রাখুন।', 'প্রতিদিন একই সময়ে পড়তে বসুন — নিয়মিত অভ্যাসে চঞ্চল মন স্থির হয়।', 'প্রতিটি পাঠ শেষে ২ লাইনে মূল কথা নিজে বলুন।'],
        hi: ['पढ़ते समय मोबाइल और ध्यान भटकाने वाली चीज़ें दूर रखें।', 'रोज़ एक तय समय पर पढ़ें — अभ्यास से मन शांत और स्थिर होगा।', 'हर पाठ के बाद उसका सार 2 पंक्तियों में खुद को सुनाएँ।'],
        en: ['Keep distractions away from your desk while studying.', 'Study at a steady daily hour so your mind settles naturally.', 'Summarize each topic aloud in 2 simple lines to lock in memory.']
      }
    },
    {
      id: 'speech', icon: '🗣️', ref: 'BG 17.15',
      title: { bn: 'মিষ্টি ও সত্য কথা বলা', hi: 'मधुर और सत्य वाणी', en: 'Kind & Truthful Speech' },
      steps: {
        bn: ['কথা বলার আগে ভাবুন — এটি কি সত্য, শান্ত ও উপকারী?', 'কাউকে সবার সামনে অপমান না করে আড়ালে ভালোভাবে বুঝিয়ে বলুন।', 'প্রতিদিন ধন্যবাদ ও দুঃখিত বলতে দ্বিধা করবেন না।'],
        hi: ['बोलने से पहले जाँचें — क्या बात सत्य, मधुर और हितकारी है?', 'किसी की गलती पर सबके सामने डाँटने की बजाय प्यार से समझाएँ।', 'धन्यवाद और क्षमा कहने में संकोच न करें।'],
        en: ['Check before speaking: is it true, gentle, and helpful?', 'Correct mistakes privately with kindness rather than harshness.', 'Say thank you and sorry sincerely every single day.']
      }
    },
    {
      id: 'failure', icon: '🌱', ref: 'BG 6.5',
      title: { bn: 'ব্যর্থতা ও হতাশা কাটানো', hi: 'असफलता से उबरना', en: 'Handling Setbacks' },
      steps: {
        bn: ['একটি খারাপ ফল কখনো আপনার যোগ্যতা নির্ধারণ করে না।', 'কোথায় ভুল হয়েছে শান্তভাবে খাতায় লিখে পরের বার তা ঠিক করুন।', 'নিজেকে বন্ধুর মতো উৎসাহ দিন — আবার চেষ্টা করুন।'],
        hi: ['एक असफलता आपकी योग्यता का अंत नहीं है — यह सीखने का कदम है।', 'गलती को शांत मन से लिखें और अगली बार उसे सुधारें।', 'खुद पर भरोसा रखें और एक बार फिर साहस से प्रयास करें।'],
        en: ['One setback is feedback, never your permanent label.', 'Write down one clear improvement for your next attempt.', 'Encourage yourself like a loyal friend and try again wiser.']
      }
    },
    {
      id: 'forgiveness', icon: '💚', ref: 'BG 12.13',
      title: { bn: 'ক্ষমা ও দয়ালু মন', hi: 'क्षमा और दयालुता', en: 'Forgiveness & Kindness' },
      steps: {
        bn: ['রাগ ধরে রাখলে নিজেরই শান্তি নষ্ট হয় — ক্ষমা করে মন হালকা রাখুন।', 'প্রতিদিন একজন মানুষের নিঃস্বার্থভাবে একটি ছোট উপকার করুন।', 'কারও সাফল্যে হিংসা না করে আন্তরিক শুভেচ্ছা জানান।'],
        hi: ['नाराज़गी रखने से अपना ही मन भारी होता है — क्षमा से शांति मिलती है।', 'हर दिन किसी एक व्यक्ति की निस्वार्थ मदद करें।', 'किसी की सफलता पर ईर्ष्या नहीं, बल्कि सच्ची खुशी मनाएँ।'],
        en: ['Holding grudges hurts your own peace — forgiving frees your heart.', 'Perform one small act of selfless kindness every day.', 'Celebrate others’ successes without envy.']
      }
    },
    {
      id: 'habits', icon: '🥗', ref: 'BG 17.8',
      title: { bn: 'সুস্থ অভ্যাস ও শৃঙ্খলা', hi: 'स्वस्थ आहार व दिनचर्या', en: 'Healthy Habits & Sleep' },
      steps: {
        bn: ['তাজা ফল, সবজি ও পর্যাপ্ত জল পান করুন (সাত্ত্বিক খাদ্য)।', 'প্রতিদিন নির্দিষ্ট সময়ে ঘুমান ও ভোরে উঠুন (BG 6.17)।', 'প্রতিদিন অন্তত ১০ মিনিট নীরব শ্বাস-প্রশ্বাস বা ধ্যান করুন।'],
        hi: ['ताज़ा फल, सब्ज़ियाँ और पर्याप्त पानी लें (सात्विक आहार)।', 'समय पर सोएँ और सुबह जल्दी उठें (BG 6.17)।', 'रोज़ कम से कम 10 मिनट शांत ध्यान व गहरी साँसें लें।'],
        en: ['Choose fresh fruits, vegetables, and clean water (Sattvic food).', 'Keep balanced sleep and wake times every day (BG 6.17).', 'Spend 10 quiet minutes daily in slow breathing or meditation.']
      }
    },
    {
      id: 'honesty', icon: '🛡️', ref: 'BG 16.1',
      title: { bn: 'সততা ও বন্ধুদের চাপ', hi: 'ईमानदारी और सही संगत', en: 'Honesty & Peer Pressure' },
      steps: {
        bn: ['ভুল কাজ সবাই করলেও সাহস করে না বলাই প্রকৃত বীরত্ব।', 'মা-বাবা ও নিজের বিবেকের কাছে সৎ থাকুন — এতে কোনো ভয় থাকে না।', 'এমন বন্ধু বেছে নিন যাঁরা আপনাকে ভালো পথে এগিয়ে নেন।'],
        hi: ['गलत काम सब करें तो भी शांत होकर "नहीं" कहना सच्ची बहादुरी है।', 'सच बोलने से मन में कोई भय नहीं रहता।', 'ऐसे मित्र चुनें जो आपको अच्छे मार्ग पर प्रेरित करें।'],
        en: ['Saying "no" calmly to wrong behavior takes true courage.', 'Honesty removes fear and builds lifelong self-respect.', 'Choose friends who uplift your character and focus.']
      }
    }
  ];

  // 45 Authentic Trilingual Gita Quiz Questions
  const QUIZ = [
    { q: { bn: 'শ্রীমদ্ভগবদ্গীতায় মোট কয়টি অধ্যায় আছে?', hi: 'श्रीमद्भगवद्गीता में कुल कितने अध्याय हैं?', en: 'How many chapters are in the Bhagavad Gita?' }, opts: [['১৮টি', '18', '18'], ['১২টি', '12', '12'], ['২৪টি', '24', '24']], ans: 0 },
    { q: { bn: 'গীতায় মোট কয়টি শ্লোক আছে?', hi: 'गीता में कुल कितने श्लोक हैं?', en: 'How many total verses (shlokas) are in the Bhagavad Gita?' }, opts: [['৭০০টি', '700', '700'], ['৫০০টি', '500', '500'], ['১০০০টি', '1000', '1000']], ans: 0 },
    { q: { bn: 'মহাভারতের কোন পর্বে গীতা অবস্থিত?', hi: 'महाभारत के किस पर्व में गीता स्थित है?', en: 'In which Parva of Mahabharata is the Bhagavad Gita found?' }, opts: [['ভীষ্মপর্ব', 'भीष्मपर्व', 'Bhishma Parva'], ['আদিপর্ব', 'आदिपर्व', 'Adi Parva'], ['বনপর্ব', 'वनपर्व', 'Vana Parva']], ans: 0 },
    { q: { bn: 'গীতার উপদেশ কোন স্থানে দেওয়া হয়েছিল?', hi: 'गीता का उपदेश किस स्थान पर दिया गया था?', en: 'Where was the Bhagavad Gita spoken?' }, opts: [['কুরুক্ষেত্র', 'कुरुक्षेत्र', 'Kurukshetra'], ['অযোধ্যা', 'अयोध्या', 'Ayodhya'], ['মিথিলা', 'मिथिला', 'Mithila']], ans: 0 },
    { q: { bn: 'শ্রীকৃষ্ণ কাকে গীতার উপদেশ দেন?', hi: 'श्रीकृष्ण ने गीता का उपदेश किसे दिया?', en: 'To whom did Lord Krishna teach the Bhagavad Gita?' }, opts: [['অর্জুনকে', 'अर्जुन को', 'Arjuna'], ['ভীমকে', 'भीम को', 'Bhima'], ['দুর্যোধনকে', 'दुर्योधन को', 'Duryodhana']], ans: 0 },
    { q: { bn: 'ধৃতরাষ্ট্রকে কুরুক্ষেত্রের বর্ণনা কে শুনিয়েছিলেন?', hi: 'धृतराष्ट्र को कुरुक्षेत्र का वर्णन किसने सुनाया?', en: 'Who narrated the battlefield events to King Dhritarashtra?' }, opts: [['সঞ্জয়', 'संजय', 'Sanjaya'], ['বিদুর', 'विदुर', 'Vidura'], ['দ্রোণাচার্য', 'द्रोणाचार्य', 'Dronacharya']], ans: 0 },
    { q: { bn: 'গীতার প্রথম অধ্যায়ের নাম কী?', hi: 'गीता के पहले अध्याय का नाम क्या है?', en: 'What is the name of Chapter 1 of the Gita?' }, opts: [['অর্জুন বিষাদযোগ', 'अर्जुन विषादयोग', 'Arjuna Vishada Yoga'], ['ভক্তিযোগ', 'भक्तियोग', 'Bhakti Yoga'], ['কর্মযোগ', 'कर्मयोग', 'Karma Yoga']], ans: 0 },
    { q: { bn: 'গীতার শেষ (১৮তম) অধ্যায়ের নাম কী?', hi: 'गीता के अंतिम (18वें) अध्याय का नाम क्या है?', en: 'What is the name of Chapter 18 of the Gita?' }, opts: [['মোক্ষসন্ন্যাসযোগ', 'मोक्षसंन्यासयोग', 'Moksha Sannyasa Yoga'], ['বিভূতিযোগ', 'विभूतियोग', 'Vibhuti Yoga'], ['ধ্যানযোগ', 'ध्यानयोग', 'Dhyana Yoga']], ans: 0 },
    { q: { bn: 'গীতার দ্বিতীয় অধ্যায়ের নাম কী?', hi: 'गीता के दूसरे अध्याय का नाम क्या है?', en: 'What is Chapter 2 of the Gita called?' }, opts: [['সাংখ্যযোগ', 'सांख्ययोग', 'Sankhya Yoga'], ['ভক্তিযোগ', 'भक्तियोग', 'Bhakti Yoga'], ['পুরুষোত্তমযোগ', 'पुरुषोत्तमयोग', 'Purushottama Yoga']], ans: 0 },
    { q: { bn: 'কোন অধ্যায়ে সর্বাধিক (৭৮টি) শ্লোক আছে?', hi: 'किस अध्याय में सर्वाधिक (78) श्लोक हैं?', en: 'Which chapter of the Gita has the most verses (78)?' }, opts: [['১৮তম অধ্যায়', '18वां अध्याय', 'Chapter 18'], ['১২তম অধ্যায়', '12वां अध्याय', 'Chapter 12'], ['১৫তম অধ্যায়', '15वां अध्याय', 'Chapter 15']], ans: 0 },
    { q: { bn: 'সবচেয়ে ছোট অধ্যায় কোনটি (মাত্র ২০টি শ্লোক)?', hi: 'सबसे छोटे अध्याय (20 श्लोक) कौन से हैं?', en: 'Which chapters are among the shortest with 20 verses?' }, opts: [['১২তম ও ১৫তম', '12वां व 15वां', 'Chapters 12 & 15'], ['১ম ও ২য়', '1ला व 2रा', 'Chapters 1 & 2'], ['১৮তম', '18वां', 'Chapter 18']], ans: 0 },
    { q: { bn: '"কর্মণ্যেবাধিকারস্তে" শ্লোকটি কোন অধ্যায়ের?', hi: '"कर्मण्येवाधिकारस्ते" श्लोक किस अध्याय में है?', en: 'Which chapter contains "Karmanye Vadhikaraste" (BG 2.47)?' }, opts: [['২য় অধ্যায়', '2रा अध्याय', 'Chapter 2'], ['৬ষ্ঠ অধ্যায়', '6वां अध्याय', 'Chapter 6'], ['৯ম অধ্যায়', '9वां अध्याय', 'Chapter 9']], ans: 0 },
    { q: { bn: 'BG 2.47-এর মূল শিক্ষা কী?', hi: 'BG 2.47 की मुख्य शिक्षा क्या है?', en: 'What is the main lesson of BG 2.47?' }, opts: [['ফলের চিন্তা ছেড়ে সেরা কাজ করা', 'फल की चिंता छोड़ श्रेष्ठ कर्म करें', 'Focus on sincere duty, not outcome worry'], ['কাজ বন্ধ করে দেওয়া', 'काम बंद कर देना', 'Stop doing work'], ['শুধু ফল চাওয়া', 'केवल फल चाहना', 'Only chase outcomes']], ans: 0 },
    { q: { bn: 'সাফল্য ও ব্যর্থতায় মন সমান রাখাকে কী বলে?', hi: 'सफलता और असफलता में समान भाव रखने को क्या कहते हैं?', en: 'What is emotional balance in success and failure called?' }, opts: [['সমত্ব (যোগ)', 'समत्व (योग)', 'Samatva (Yoga)'], ['লোভ', 'लोभ', 'Greed'], ['মোহ', 'मोह', 'Delusion']], ans: 0 },
    { q: { bn: 'BG 2.20 অনুযায়ী আত্মার প্রকৃতি কেমন?', hi: 'BG 2.20 के अनुसार आत्मा कैसी होती है?', en: 'According to BG 2.20, what is the nature of the soul?' }, opts: [['অমর ও অবিনশ্বর', 'अमर और शाश्वत', 'Eternal and indestructible'], ['ক্ষণস্থায়ী', 'नश्वर', 'Temporary'], ['নষ্ট হয়', 'नष्ट होने वाली', 'Perishable']], ans: 0 },
    { q: { bn: 'কোন শ্লোকে রাগ থেকে মোহ ও বুদ্ধিনাশের কথা বলা হয়েছে?', hi: 'क्रोध से मोह और बुद्धिनाश किस श्लोक में है?', en: 'Which verse explains how anger leads to confusion?' }, opts: [['BG 2.63', 'BG 2.63', 'BG 2.63'], ['BG 9.26', 'BG 9.26', 'BG 9.26'], ['BG 12.13', 'BG 12.13', 'BG 12.13']], ans: 0 },
    { q: { bn: 'অর্জুনের ধনুকের নাম কী ছিল?', hi: 'अर्जुन के धनुष का नाम क्या था?', en: 'What was the name of Arjuna’s famous bow?' }, opts: [['গাণ্ডীব', 'गाण्डीव', 'Gandiva'], ['পিণাক', 'पिनाक', 'Pinaka'], ['শার্ঙ্গ', 'शार्ङ्ग', 'Sharnga']], ans: 0 },
    { q: { bn: 'গীতার তৃতীয় অধ্যায়ের নাম কী?', hi: 'गीता के तीसरे अध्याय का नाम क्या है?', en: 'What is Chapter 3 of the Gita called?' }, opts: [['কর্মযোগ', 'कर्मयोग', 'Karma Yoga'], ['ভক্তিযোগ', 'भक्तियोग', 'Bhakti Yoga'], ['বিভূতিযোগ', 'विभूतियोग', 'Vibhuti Yoga']], ans: 0 },
    { q: { bn: 'BG 3.5 অনুযায়ী মানুষ কতক্ষণ কর্ম না করে থাকতে পারে?', hi: 'BG 3.5 के अनुसार मनुष्य कितने समय कर्म किए बिना रह सकता है?', en: 'According to BG 3.5, can anyone stay inactive?' }, opts: [['এক মুহূর্তও নয়', 'एक क्षण भी नहीं', 'Not even for a moment'], ['এক ঘণ্টা', 'एक घंटा', 'One hour'], ['এক দিন', 'एक दिन', 'One day']], ans: 0 },
    { q: { bn: '"যদা যদা হি ধর্মস্য" শ্লোকটি কোন অধ্যায়ের?', hi: '"यदा यदा हि धर्मस्य" श्लोक किस अध्याय में है?', en: 'In which chapter is "Yada Yada Hi Dharmasya"?' }, opts: [['৪র্থ অধ্যায় (BG 4.7)', '4था अध्याय (BG 4.7)', 'Chapter 4 (BG 4.7)'], ['১ম অধ্যায়', '1ला अध्याय', 'Chapter 1'], ['১৭তম অধ্যায়', '17वां अध्याय', 'Chapter 17']], ans: 0 },
    { q: { bn: 'BG 4.38 অনুযায়ী সবচেয়ে পবিত্র বস্তু কী?', hi: 'BG 4.38 के अनुसार सबसे पवित्र क्या है?', en: 'According to BG 4.38, what is most purifying?' }, opts: [['প্রকৃত জ্ঞান', 'सच्चा ज्ञान', 'True knowledge'], ['সোনা', 'सोना', 'Gold'], ['অহংকার', 'अहंकार', 'Pride']], ans: 0 },
    { q: { bn: 'কোন পাতার উদাহরণে আসক্তিহীন কর্ম বোঝানো হয়েছে?', hi: 'आसक्तिरहित कर्म किस पत्ते के उदाहरण से समझाया गया है?', en: 'Which leaf symbolizes acting without attachment (BG 5.10)?' }, opts: [['পদ্মপাতা', 'कमल का पत्ता', 'Lotus leaf'], ['আমপাতা', 'आम का पत्ता', 'Mango leaf'], ['কলাপাতা', 'केले का पत्ता', 'Banana leaf']], ans: 0 },
    { q: { bn: 'BG 5.18 অনুযায়ী প্রকৃত জ্ঞানী সবাইকে কীভাবে দেখেন?', hi: 'BG 5.18 के अनुसार सच्चा ज्ञानी सबको कैसे देखता है?', en: 'How do the wise view all living beings (BG 5.18)?' }, opts: [['সমান সম্মান ও দয়ায়', 'समान आदर और करुणा से', 'With equal respect & compassion'], ['অহংকারে', 'अहंकार से', 'With arrogance'], ['ভয়ে', 'भय से', 'With fear']], ans: 0 },
    { q: { bn: 'BG 6.5 অনুযায়ী তোমার সবচেয়ে বড় বন্ধু কে?', hi: 'BG 6.5 के अनुसार तुम्हारा सबसे बड़ा मित्र कौन है?', en: 'Who is your truest friend according to BG 6.5?' }, opts: [['শান্ত ও নিয়ন্ত্রিত মন', 'शांत व संयमित मन', 'Your calm, disciplined mind'], ['ক্রোধ', 'क्रोध', 'Anger'], ['আলস্য', 'आलस्य', 'Laziness']], ans: 0 },
    { q: { bn: 'BG 6.35 অনুযায়ী চঞ্চল মনকে কীভাবে স্থির করা যায়?', hi: 'चंचल मन को कैसे स्थिर किया जाता है (BG 6.35)?', en: 'How is a restless mind calmed (BG 6.35)?' }, opts: [['অনুশীলন ও সংযমের মাধ্যমে', 'अभ्यास और वैराग्य से', 'By practice & self-control'], ['রাগ করে', 'गुस्से से', 'Through anger'], ['অলস থেকে', 'आलस्य से', 'Through laziness']], ans: 0 },
    { q: { bn: 'BG 6.17-এ দুঃখ দূর করতে কিসের ওপর জোর দেওয়া হয়েছে?', hi: 'BG 6.17 में किसका उपदेश दिया गया है?', en: 'What does BG 6.17 recommend to reduce stress?' }, opts: [['পরিমিত খাদ্য, কাজ ও ঘুম', 'संतुलित आहार, कर्म व निद्रा', 'Balanced food, work & sleep'], ['না ঘুমিয়ে থাকা', 'बिल्कुल न सोना', 'Never sleeping'], ['অতিরিক্ত খাওয়া', 'अधिक खाना', 'Overeating']], ans: 0 },
    { q: { bn: '৭ম অধ্যায়ে জগতের ঐক্য কিসের সাথে তুলনা করা হয়েছে?', hi: '7वें अध्याय में संसार की एकता किस उपमा से समझाई गई है?', en: 'How is cosmic unity described in BG 7.7?' }, opts: [['সুতোয় গাঁথা মুক্তোর মালা', 'धागे में पिरोए मोती', 'Pearls on a single thread'], ['বালির ঢিবি', 'रेत का ढेर', 'Pile of sand'], ['ভাঙা পাথর', 'टूटा पत्थर', 'Broken stone']], ans: 0 },
    { q: { bn: 'কোন অধ্যায়কে "রাজবিদ্যা" বলা হয়েছে?', hi: 'किस अध्याय को "राजविद्या" कहा गया है?', en: 'Which chapter is called "Raja Vidya" (King of Knowledge)?' }, opts: [['৯ম অধ্যায়', '9वां अध्याय', 'Chapter 9'], ['১ম অধ্যায়', '1ला अध्याय', 'Chapter 1'], ['৭ম অধ্যায়', '7वां अध्याय', 'Chapter 7']], ans: 0 },
    { q: { bn: 'BG 9.26-এ ভালোবাসার সাথে কী অর্পণের কথা বলা হয়েছে?', hi: 'BG 9.26 में सच्चे प्रेम से क्या अर्पित करने को कहा है?', en: 'What simple offerings are loved in BG 9.26?' }, opts: [['পাতা, ফুল, ফল বা জল', 'पत्ता, फूल, फल या जल', 'A leaf, flower, fruit or water'], ['শুধু হীরা', 'केवल हीरे', 'Only diamonds'], ['বড় প্রাসাদ', 'बड़ा महल', 'A palace']], ans: 0 },
    { q: { bn: 'বিভূতিযোগে পর্বতের মধ্যে কোন পর্বতকে শ্রেষ্ঠ বলা হয়েছে?', hi: 'विभूतियोग में पर्वतों में सर्वश्रेष्ठ किसे कहा गया है?', en: 'Which mountain is honored as supreme in Chapter 10?' }, opts: [['হিমালয়', 'हिमालय', 'Himalayas'], ['আল্পস', 'आल्प्स', 'Alps'], ['আন্দিজ', 'एंडीज', 'Andes']], ans: 0 },
    { q: { bn: '১১তম অধ্যায়ের নাম কী?', hi: '11वें अध्याय का नाम क्या है?', en: 'What is Chapter 11 of the Gita called?' }, opts: [['বিশ্বরূপদর্শনযোগ', 'विश्वरूपदर्शनयोग', 'Vishvarupa Darshana Yoga'], ['ভক্তিযোগ', 'भक्तियोग', 'Bhakti Yoga'], ['কর্মযোগ', 'कर्मयोग', 'Karma Yoga']], ans: 0 },
    { q: { bn: 'ভক্তিযোগে (BG 12.13) প্রিয় মানুষের প্রধান গুণ কী?', hi: 'BG 12.13 के अनुसार सबसे प्रिय गुण क्या हैं?', en: 'What characterizes a beloved heart in BG 12.13?' }, opts: [['মৈত্রী, দয়া ও ক্ষমা', 'मैत्री, दया व क्षमा', 'Friendliness, compassion & forgiveness'], ['হিংসা', 'ईर्ष्या', 'Jealousy'], ['অহংকার', 'अहंकार', 'Pride']], ans: 0 },
    { q: { bn: '১৩তম অধ্যায়ে দেহকে কী নামে অভিহিত করা হয়েছে?', hi: '13वें अध्याय में शरीर को क्या कहा गया है?', en: 'In Chapter 13, what is the body compared to?' }, opts: [['ক্ষেত্র (মাঠ)', 'क्षेत्र', 'The Field (Kshetra)'], ['সমুদ্র', 'समुद्र', 'Ocean'], ['পর্বত', 'पर्वत', 'Mountain']], ans: 0 },
    { q: { bn: 'প্রকৃতির তিনটি গুণ কী কী?', hi: 'प्रकृति के तीन गुण कौन से हैं?', en: 'What are the three qualities (Gunas) of nature?' }, opts: [['সত্ত্ব, রজঃ ও তমঃ', 'सत्व, रज और तम', 'Sattva, Rajas & Tamas'], ['লাল, নীল, সবুজ', 'लाल, नीला, हरा', 'Red, Blue & Green'], ['শীত, গ্রীষ্ম, বর্ষা', 'सर्दी, गर्मी, बारिश', 'Winter, Summer, Rain']], ans: 0 },
    { q: { bn: 'জ্ঞান ও শান্তি কোন গুণ থেকে জন্ম নেয়?', hi: 'ज्ञान और शांति किस गुण से उत्पन्न होते हैं?', en: 'Which Guna produces wisdom and inner clarity?' }, opts: [['সত্ত্বগুণ', 'सत्वगुण', 'Sattva'], ['রজোগুণ', 'रजोगुण', 'Rajas'], ['তমোগুণ', 'तमोगुण', 'Tamas']], ans: 0 },
    { q: { bn: 'আলস্য ও অজ্ঞানতা কোন গুণের লক্ষণ?', hi: 'आलस्य और अज्ञान किस गुण के लक्षण हैं?', en: 'Laziness and dullness come from which Guna?' }, opts: [['তমোগুণ', 'तमोगुण', 'Tamas'], ['সত্ত্বগুণ', 'सत्वगुण', 'Sattva'], ['ভক্তিগুণ', 'भक्तिगुण', 'Bhakti']], ans: 0 },
    { q: { bn: '১৫তম অধ্যায়ে উল্টানো বৃক্ষ হিসেবে কোন গাছের উল্লেখ আছে?', hi: '15वें अध्याय में किस उलटे वृक्ष का वर्णन है?', en: 'Which tree is used as an inverted metaphor in Chapter 15?' }, opts: [['অশ্বত্থ বৃক্ষ', 'अश्वत्थ (पीपल)', 'Ashvattha (Banyan/Peepal)'], ['নারকেল গাছ', 'नारियल पेड़', 'Coconut tree'], ['বাঁশ গাছ', 'बांस', 'Bamboo']], ans: 0 },
    { q: { bn: 'BG 16.21 অনুযায়ী ধ্বংসের তিনটি দ্বার কী কী?', hi: 'BG 16.21 के अनुसार विनाश के तीन द्वार क्या हैं?', en: 'What are the three destructive gates in BG 16.21?' }, opts: [['কাম, ক্রোধ ও লোভ', 'काम, क्रोध और लोभ', 'Desire, anger & greed'], ['ক্ষমা, দয়া ও সত্য', 'क्षमा, दया और सत्य', 'Forgiveness, kindness & truth'], ['জ্ঞান, ধৈর্য ও সেবা', 'ज्ञान, धैर्य व सेवा', 'Wisdom, patience & service']], ans: 0 },
    { q: { bn: 'নির্ভয়তা, সততা ও দয়া কোন ধরনের সম্পদ?', hi: 'निर्भयता, सत्य और दया किस प्रकार के गुण हैं?', en: 'Fearlessness, truth, and kindness belong to which group?' }, opts: [['দৈবী সম্পদ', 'दैवी गुण', 'Divine qualities (Daivi)'], ['আসুরী গুণ', 'आसुरी गुण', 'Destructive traits'], ['আলস্য', 'आलस्य', 'Laziness']], ans: 0 },
    { q: { bn: 'তাজা ও স্বাস্থ্যকর খাদ্যকে গীতায় কী বলা হয়?', hi: 'ताज़ा और स्वास्थ्यवर्धक भोजन को क्या कहते हैं?', en: 'Fresh, life-giving, healthy food is called?' }, opts: [['সাত্ত্বিক খাদ্য', 'सात्विक आहार', 'Sattvic food'], ['তামসিক খাদ্য', 'तामसिक आहार', 'Tamasic food'], ['রাজসিক খাদ্য', 'राजसिक आहार', 'Rajasic food']], ans: 0 },
    { q: { bn: 'BG 17.15 অনুযায়ী বাক্যের তপস্যা কী?', hi: 'BG 17.15 के अनुसार वाणी की सच्ची साधना क्या है?', en: 'According to BG 17.15, what is true discipline of speech?' }, opts: [['সত্য, মিষ্টি ও উপকারী কথা', 'सत्य, मधुर व हितकारी वाणी', 'Truthful, kind & helpful speech'], ['চিৎকার করা', 'चिल्लाना', 'Shouting loudly'], ['মিথ্যা বলা', 'झूठ बोलना', 'Lying']], ans: 0 },
    { q: { bn: 'BG 18.45 অনুযায়ী সাফল্য কীভাবে আসে?', hi: 'BG 18.45 के अनुसार सिद्धि कैसे मिलती है?', en: 'How do people attain mastery (BG 18.45)?' }, opts: [['নিষ্ঠার সাথে নিজের কর্তব্য করে', 'निष्ठा से अपना कर्तव्य करके', 'Dedicating focus to one’s honest duty'], ['কাজ ফেলে রেখে', 'काम छोड़कर', 'Avoiding duty'], ['অহংকার করে', 'अहंकार से', 'With pride']], ans: 0 },
    { q: { bn: 'গীতার শেষে অর্জুন কী ঘোষণা করেন (BG 18.73)?', hi: 'अंत में अर्जुन क्या कहते हैं (BG 18.73)?', en: 'What does Arjuna declare at the end (BG 18.73)?' }, opts: [['আমার মোহ কেটে গেছে ও জ্ঞান ফিরেছে', 'मेरा मोह नष्ट हुआ, विवेक लौटा', 'My illusion is gone & clarity returned'], ['আমি পালিয়ে যাব', 'मैं भाग जाऊँगा', 'I will run away'], ['আমি কিছুই শিখিনি', 'मैंने कुछ नहीं सीखा', 'I learned nothing']], ans: 0 },
    { q: { bn: 'গীতার শেষ শ্লোক (BG 18.78)-এর মূল বার্তা কী?', hi: 'गीता के अंतिम श्लोक (BG 18.78) का मुख्य संदेश क्या है?', en: 'What is the message of the closing verse (BG 18.78)?' }, opts: [['জ্ঞান ও সৎ কর্ম যেখানে, বিজয় সেখানে', 'जहाँ ज्ञान और कर्तव्य हैं, वहाँ विजय है', 'Wisdom + righteous action = victory'], ['শুধু শক্তির জয়', 'केवल बल की जीत', 'Only force wins'], ['ভয়ই শক্তি', 'भय ही शक्ति', 'Fear is power']], ans: 0 },
    { q: { bn: 'শ্রীমদ্ভগবদ্গীতা কোন ভাষায় রচিত হয়েছিল?', hi: 'श्रीमद्भगवद्गीता मूलतः किस भाषा में रची गई?', en: 'In which language was the Bhagavad Gita originally composed?' }, opts: [['সংস্কৃত', 'संस्कृत', 'Sanskrit'], ['লাতিন', 'लैटिन', 'Latin'], ['গ্রিক', 'ग्रीक', 'Greek']], ans: 0 }
  ];

  root.GitaData = {
    CHAPTERS,
    SHLOKAS,
    LIFE_SOLUTIONS,
    QUIZ,
    totalVerses: CHAPTERS.reduce((s, c) => s + c.verses, 0)
  };
})(window);
