/**
 * Brain Challenge — Modern Essential Knowledge (42 Q&As) & Human Body Vitals Guide (36 Q&As + Chart)
 * Registers Quiz Categories 16 (`modern_knowledge`) & 17 (`health_vitals`) into QuizPlusData.
 */
(function (root) {
  'use strict';

  const EXTRA_CATEGORIES = [
    {
      id: 'modern_knowledge',
      name: 'Modern & Emergency GK',
      bn: 'দৈনন্দিন ও জরুরি জ্ঞান',
      hi: 'दैनिक व आपातकालीन ज्ञान',
      count: '42+',
      color: 'from-sky-500 to-blue-700',
      icon: '🛡️'
    },
    {
      id: 'health_vitals',
      name: 'Health & Body Vitals',
      bn: 'স্বাস্থ্য পরিমাপ ও মানবদেহ',
      hi: 'स्वास्थ्य व शरीर माप',
      count: '36+',
      color: 'from-rose-500 to-emerald-600',
      icon: '❤️'
    }
  ];

  // Category 16: 42 Verified Practical & Modern Essential Q&As (trilingual)
  const MODERN_KNOWLEDGE = [
    // Cyber Safety & Digital Awareness (12)
    { id: 'mk_01', q: 'What should you NEVER share with anyone over a phone call or SMS?', q_bn: 'ফোন কল বা মেসেজে কখনোই কারও সাথে কী শেয়ার করা উচিত নয়?', q_hi: 'फोन कॉल या एसएमएस पर किसी से भी क्या साझा नहीं करना चाहिए?', options: ['OTP & UPI PIN', 'Your favorite color', 'Weather update', 'City name'], options_bn: ['OTP ও UPI পিন', 'প্রিয় রঙ', 'আবহাওয়ার খবর', 'শহরের নাম'], options_hi: ['OTP और UPI पिन', 'पसंदीदा रंग', 'मौसम की खबर', 'शहर का नाम'], answer: 0, exp: 'Banks and officials never ask for your OTP, CVV, or UPI PIN.', exp_bn: 'ব্যাংক বা সরকারি সংস্থা কখনোই OTP বা UPI পিন চায় না।', exp_hi: 'बैंक या सरकारी अधिकारी कभी OTP या UPI पिन नहीं मांगते।' },
    { id: 'mk_02', q: 'To receive money on UPI, do you need to enter your UPI PIN?', q_bn: 'UPI-তে টাকা গ্রহণ করতে (রিসিভ করতে) কি UPI পিন দিতে হয়?', q_hi: 'UPI पर पैसे प्राप्त करने के लिए क्या पिन डालना पड़ता है?', options: ['No, PIN is only to send money', 'Yes, always', 'Twice', 'Only at night'], options_bn: ['না, পিন শুধু টাকা পাঠাতে লাগে', 'হ্যাঁ, সব সময়', 'দুইবার', 'শুধু রাতে'], options_hi: ['नहीं, पिन केवल पैसे भेजने के लिए है', 'हाँ, हमेशा', 'दो बार', 'केवल रात में'], answer: 0, exp: 'Entering a UPI PIN always debits money from your bank account.', exp_bn: 'পিন দিলেই অ্যাকাউন্ট থেকে টাকা কাটে; টাকা নিতে পিন লাগে না।', exp_hi: 'पिन डालने पर खाते से पैसे कटते हैं; पैसे लेने के लिए पिन नहीं चाहिए।' },
    { id: 'mk_03', q: 'Which helpline number in India reports online financial cyber fraud immediately?', q_bn: 'ভারতে অনলাইন বা ব্যাংকিং প্রতারণা জানাতে কোন হেল্পলাইন নম্বরে কল করবেন?', q_hi: 'भारत में ऑनलाइन साइबर ठगी की शिकायत का हेल्पलाइन नंबर क्या है?', options: ['1930', '100', '1900', '141'], options_bn: ['1930', '100', '1900', '141'], options_hi: ['1930', '100', '1900', '141'], answer: 0, exp: 'Call 1930 or visit cybercrime.gov.in as fast as possible to freeze stolen funds.', exp_bn: 'দ্রুত 1930-এ কল করুন বা cybercrime.gov.in-এ অভিযোগ জানান।', exp_hi: 'तुरंत 1930 पर कॉल करें या cybercrime.gov.in पर रिपोर्ट करें।' },
    { id: 'mk_04', q: 'What is a fake email or link designed to steal passwords called?', q_bn: 'পাসওয়ার্ড বা তথ্য চুরির জন্য পাঠানো ভুয়া লিঙ্ক বা ইমেইলকে কী বলে?', q_hi: 'पासवर्ड चुराने के लिए भेजे गए नकली लिंक या ईमेल को क्या कहते हैं?', options: ['Phishing', 'Browsing', 'Uploading', 'Streaming'], options_bn: ['ফিশিং (Phishing)', 'ব্রাউজিং', 'আপলোডিং', 'স্ট্রিমিং'], options_hi: ['फ़िशिंग', 'ब्राउज़िंग', 'अपलोडिंग', 'स्ट्रीमिंग'], answer: 0, exp: 'Always verify sender addresses before tapping unknown links.', exp_bn: 'অজানা লিঙ্কে ক্লিক করার আগে প্রেরকের ঠিকানা যাচাই করুন।', exp_hi: 'अनजान लिंक खोलने से पहले भेजने वाले की पहचान जाँचें।' },
    { id: 'mk_05', q: 'Which password is the strongest?', q_bn: 'নিচের কোন পাসওয়ার্ডটি সবচেয়ে শক্তিশালী ও নিরাপদ?', q_hi: 'निम्न में से कौन सा पासवर्ड सबसे मजबूत है?', options: ['12345678', 'R@in#94Kite!', 'password', 'myname123'], options_bn: ['12345678', 'R@in#94Kite!', 'password', 'myname123'], options_hi: ['12345678', 'R@in#94Kite!', 'password', 'myname123'], answer: 1, exp: 'Strong passwords mix uppercase, lowercase, numbers, and symbols.', exp_bn: 'বড়-ছোট অক্ষর, সংখ্যা ও চিহ্ন মিলিয়ে পাসওয়ার্ড তৈরি করা নিরাপদ।', exp_hi: 'बड़े-छोटे अक्षर, अंक और चिह्न मिलाकर पासवर्ड सुरक्षित बनता है।' },
    { id: 'mk_06', q: 'What does 2FA (Two-Factor Authentication) add to your account?', q_bn: 'অ্যাকাউন্টে 2FA (টু-ফ্যাক্টর অথেনটিকেশন) চালু করলে কী সুবিধা হয়?', q_hi: '2FA (टू-फैक्टर ऑथेंटिकेशन) से खाते को क्या लाभ मिलता है?', options: ['Extra security layer', 'Slower phone', 'More ads', 'Less storage'], options_bn: ['অতিরিক্ত নিরাপত্তা স্তর', 'ফোন ধীর হয়', 'বেশি বিজ্ঞাপন', 'কম স্টোরেজ'], options_hi: ['सुरक्षा की अतिरिक्त परत', 'फ़ोन धीमा होना', 'अधिक विज्ञापन', 'कम स्टोरेज'], answer: 0, exp: '2FA asks for a second proof (code/app) even if someone learns your password.', exp_bn: 'পাসওয়ার্ড জানলেও দ্বিতীয় যাচাই ছাড়া কেউ লগইন করতে পারে না।', exp_hi: 'पासवर्ड पता होने पर भी दूसरे कोड के बिना कोई लॉगिन नहीं कर सकता।' },
    { id: 'mk_07', q: 'Before installing a mobile app, what should you check?', q_bn: 'মোবাইল অ্যাপ ইনস্টল করার আগে কী পরীক্ষা করা জরুরি?', q_hi: 'मोबाइल ऐप इंस्टॉल करने से पहले क्या देखना चाहिए?', options: ['Official store & permissions', 'Only app color', 'Battery level', 'Wallpaper'], options_bn: ['অফিসিয়াল স্টোর ও অনুমতি (পারমিশন)', 'শুধু অ্যাপের রঙ', 'ব্যাটারি', 'ওয়ালপেপার'], options_hi: ['आधिकारिक स्टोर व अनुमतियाँ', 'केवल ऐप का रंग', 'बैटरी स्तर', 'वॉलपेपर'], answer: 0, exp: 'Avoid unknown APK files from random chats that ask for SMS/contacts access.', exp_bn: 'অপরিচিত চ্যাট থেকে আসা APK ফাইল ইনস্টল করবেন না।', exp_hi: 'अनजान चैट से आई APK फाइलों से हमेशा बचें।' },
    { id: 'mk_08', q: 'What does the padlock icon (https://) in a browser address bar mean?', q_bn: 'ওয়েবসাইটের ঠিকানায় তালা চিহ্ন ও https:// থাকার অর্থ কী?', q_hi: 'वेबसाइट के पते में ताले का चिह्न और https:// का क्या अर्थ है?', options: ['Encrypted connection', 'Free shopping', 'Guaranteed prize', 'No internet needed'], options_bn: ['নিরাপদ এনক্রিপ্টেড সংযোগ', 'ফ্রি শপিং', 'নিশ্চিত পুরস্কার', 'ইন্টারনেট লাগে না'], options_hi: ['एन्क्रिप्टेड सुरक्षित कनेक्शन', 'मुफ्त शॉपिंग', 'पक्का इनाम', 'इंटरनेट बिना चले'], answer: 0, exp: 'HTTPS protects your data in transit, though you should still verify the site name.', exp_bn: 'HTTPS আপনার তথ্য সুরক্ষিত রাখে, তবে সাইটের নামও মিলিয়ে নিন।', exp_hi: 'HTTPS डेटा को सुरक्षित रखता है, फिर भी वेबसाइट का नाम जाँचें।' },
    { id: 'mk_09', q: 'If someone sends a message claiming you won a lottery you never entered, what is it?', q_bn: 'কখনো অংশ না নিয়েই লটারি জেতার মেসেজ এলে সেটি সাধারণত কী?', q_hi: 'बिना हिस्सा लिए लॉटरी जीतने का संदेश आए तो वह क्या होता है?', options: ['Scam / Fraud', 'Lucky bonus', 'Bank gift', 'School award'], options_bn: ['প্রতারণা (স্ক্যাম)', 'ভাগ্যের বোনাস', 'ব্যাংক উপহার', 'স্কুল পুরস্কার'], options_hi: ['धोखाधड़ी (स्कैम)', 'लकी बोनस', 'बैंक उपहार', 'स्कूल पुरस्कार'], answer: 0, exp: 'Never pay a "processing fee" to claim fake online prizes.', exp_bn: 'ভুয়া পুরস্কার নিতে কখনোই "ফি" পাঠাবেন না।', exp_hi: 'नकली इनाम के लिए कभी कोई "फीस" न भेजें।' },
    { id: 'mk_10', q: 'Should you use banking apps on free, open public Wi-Fi without protection?', q_bn: 'সুরক্ষা ছাড়া ফ্রি পাবলিক ওয়াই-ফাই ব্যবহার করে ব্যাংকিং করা কি নিরাপদ?', q_hi: 'क्या असुरक्षित मुफ्त पब्लिक वाई-फाई पर बैंकिंग करना सुरक्षित है?', options: ['No, prefer mobile data', 'Yes, always', 'Only for big amounts', 'Only on Sundays'], options_bn: ['না, মোবাইল ডেটা ব্যবহার করা নিরাপদ', 'হ্যাঁ, সব সময়', 'শুধু বড় টাকায়', 'শুধু রবিবারে'], options_hi: ['नहीं, मोबाइल डेटा अधिक सुरक्षित है', 'हाँ, हमेशा', 'केवल बड़ी रकम पर', 'केवल रविवार को'], answer: 0, exp: 'Open Wi-Fi networks can be monitored; prefer your own mobile data for payments.', exp_bn: 'আর্থিক লেনদেনের জন্য নিজের মোবাইল ডেটা ব্যবহার করুন।', exp_hi: 'ऑनलाइन भुगतान के लिए अपना मोबाइल डेटा उपयोग करें।' },
    { id: 'mk_11', q: 'What is a safe habit when using a shared computer at a cyber café or school?', q_bn: 'স্কুল বা সাইবার ক্যাফের কম্পিউটার ব্যবহার শেষে কোন কাজটি অবশ্যই করবেন?', q_hi: 'साझा कंप्यूटर उपयोग करने के बाद कौन सा काम अवश्य करना चाहिए?', options: ['Log out & clear session', 'Save passwords', 'Leave email open', 'Share screen lock'], options_bn: ['লগ আউট করে বেরিয়ে আসা', 'পাসওয়ার্ড সেভ রাখা', 'ইমেইল খোলা রাখা', 'স্ক্রিন লক শেয়ার'], options_hi: ['लॉग आउट करके बंद करें', 'पासवर्ड सेव रखें', 'ईमेल खुला छोड़ें', 'लॉक साझा करें'], answer: 0, exp: 'Always sign out fully from Gmail, social accounts, and banking portals.', exp_bn: 'সর্বদা নিজের অ্যাকাউন্ট থেকে সম্পূর্ণ লগ আউট করুন।', exp_hi: 'हमेशा अपने सभी खातों से पूरी तरह लॉग आउट करें।' },
    { id: 'mk_12', q: 'What is a digital scam where callers pretend to be police/officials on video call to scare victims?', q_bn: 'ভিডিও কলে পুলিশ বা অফিসার সেজে ভয় দেখিয়ে টাকা নেওয়ার প্রতারণাকে কী বলে?', q_hi: 'वीडियो कॉल पर अधिकारी बनकर डराने वाली ठगी को क्या कहते हैं?', options: ['Digital Arrest Scam', 'Cloud Backup', 'QR Payment', 'Fast Tag'], options_bn: ['ডিজিটাল অ্যারেস্ট স্ক্যাম', 'ক্লাউড ব্যাকআপ', 'QR পেমেন্ট', 'ফাস্ট্যাগ'], options_hi: ['डिजिटल अरेस्ट स्कैम', 'क्लाउड बैकअप', 'QR भुगतान', 'फास्टैग'], answer: 0, exp: 'Real police never arrest anyone over a video call or demand money transfers.', exp_bn: 'আসল পুলিশ কখনো ভিডিও কলে অ্যারেস্ট বা টাকা দাবি করে না।', exp_hi: 'असली पुलिस कभी वीडियो कॉल पर गिरफ्तार या पैसे की मांग नहीं करती।' },

    // Emergency Helplines & First Aid (12)
    { id: 'mk_13', q: 'What is India’s single national emergency number for police, fire & ambulance?', q_bn: 'ভারতে পুলিশ, অগ্নিনির্বাপণ ও অ্যাম্বুলেন্সের একক জাতীয় জরুরি নম্বর কোনটি?', q_hi: 'भारत का एकल राष्ट्रीय आपातकालीन नंबर (पुलिस, दमकल, एम्बुलेंस) क्या है?', options: ['112', '199', '222', '505'], options_bn: ['112', '199', '222', '505'], options_hi: ['112', '199', '222', '505'], answer: 0, exp: '112 works 24×7 across India, even with a locked phone or low signal.', exp_bn: '112 সারা ভারতে ২৪ ঘণ্টা বিনামূল্যে কাজ করে।', exp_hi: '112 पूरे भारत में 24 घंटे निःशुल्क काम करता है।' },
    { id: 'mk_14', q: 'Which helpline number in India connects directly to a medical ambulance?', q_bn: 'ভারতে জরুরি অ্যাম্বুলেন্সের জন্য কোন নম্বরে কল করতে হয়?', q_hi: 'भारत में मेडिकल एम्बुलेंस के लिए कौन सा नंबर डायल करें?', options: ['108', '104', '139', '181'], options_bn: ['108', '104', '139', '181'], options_hi: ['108', '104', '139', '181'], answer: 0, exp: '108 (and 102 for maternal/infant care) dispatches free emergency ambulances.', exp_bn: '108 (এবং প্রসূতি ও শিশুর জন্য 102) জরুরি অ্যাম্বুলেন্স সেবা দেয়।', exp_hi: '108 और 102 आपातकालीन एम्बुलेंस सेवा प्रदान करते हैं।' },
    { id: 'mk_15', q: 'Which number is India’s Fire Brigade emergency helpline?', q_bn: 'ভারতে দমকল বা অগ্নিকাণ্ডের জরুরি হেল্পলাইন নম্বর কোনটি?', q_hi: 'भारत में दमकल (फायर ब्रिगेड) का आपातकालीन नंबर क्या है?', options: ['101', '109', '118', '142'], options_bn: ['101', '109', '118', '142'], options_hi: ['101', '109', '118', '142'], answer: 0, exp: 'Call 101 or 112 immediately in case of any fire emergency.', exp_bn: 'আগুন লাগলে দ্রুত 101 অথবা 112 নম্বরে কল করুন।', exp_hi: 'आग लगने पर तुरंत 101 या 112 पर कॉल करें।' },
    { id: 'mk_16', q: 'What is the toll-free Child Helpline number in India?', q_bn: 'ভারতে শিশুদের সুরক্ষার জন্য টোল-ফ্রি চাইল্ডলাইন নম্বর কোনটি?', q_hi: 'भारत में बच्चों की सहायता हेतु चाइल्ड हेल्पलाइन नंबर क्या है?', options: ['1098', '1008', '1234', '1444'], options_bn: ['1098', '1008', '1234', '1444'], options_hi: ['1098', '1008', '1234', '1444'], answer: 0, exp: 'Childline 1098 helps any child in distress, 24 hours a day.', exp_bn: 'চাইল্ডলাইন 1098 যে কোনো বিপদগ্রস্ত শিশুকে ২৪ ঘণ্টা সাহায্য করে।', exp_hi: 'चाइल्डलाइन 1098 संकटग्रस्त बच्चों की 24 घंटे मदद करती है।' },
    { id: 'mk_17', q: 'What should you apply FIRST on a minor skin burn?', q_bn: 'হাত বা ত্বক সামান্য পুড়ে গেলে প্রথমে কী করা উচিত?', q_hi: 'हल्की जलन होने पर सबसे पहले क्या करना चाहिए?', options: ['Cool clean running water', 'Toothpaste', 'Ice cube directly', 'Butter or oil'], options_bn: ['পরিষ্কার ঠান্ডা প্রবহমান জল', 'টুথপেস্ট', 'সরাসরি বরফ', 'মাখন বা তেল'], options_hi: ['साफ ठंडा बहता पानी', 'टूथपेस्ट', 'सीधे बर्फ', 'मक्खन या तेल'], answer: 0, exp: 'Run cool (not ice-cold) clean water for 10–15 minutes. Never apply toothpaste or oil.', exp_bn: '১০–১৫ মিনিট সাধারণ ঠান্ডা জল দিন। টুথপেস্ট, তেল বা বরফ দেবেন না।', exp_hi: '10–15 मिनट साफ ठंडा पानी डालें। टूथपेस्ट, तेल या बर्फ न लगाएं।' },
    { id: 'mk_18', q: 'During a nosebleed, which way should the person lean?', q_bn: 'নাক দিয়ে রক্ত পড়লে মাথা কোন দিকে ঝোঁকানো সঠিক?', q_hi: 'नाक से खून आने पर सिर किस दिशा में झुकाना चाहिए?', options: ['Slightly forward & pinch soft nose', 'Tilt far back', 'Lie flat', 'Jump lightly'], options_bn: ['সামান্য সামনে ঝুঁকে নরম অংশ চেপে ধরুন', 'পিছনে হেলিয়ে দিন', 'চিৎ হয়ে শুয়ে পড়ুন', 'লাফান'], options_hi: ['आगे की ओर थोड़ा झुकें और नाक दबाएँ', 'सिर पीछे झुकाएँ', 'सीधे लेट जाएँ', 'कूदें'], answer: 0, exp: 'Leaning forward stops blood from flowing down the throat.', exp_bn: 'সামনে ঝুঁকে ধরলে রক্ত গলার ভেতরে যায় না।', exp_hi: 'आगे झुकने से खून गले में नहीं जाता।' },
    { id: 'mk_19', q: 'What is the safest FIRST step after a suspected venomous snakebite?', q_bn: 'সাপে কামড়ালে সবচেয়ে নিরাপদ প্রথম পদক্ষেপ কী?', q_hi: 'साँप काटने पर सबसे सुरक्षित पहला कदम क्या है?', options: ['Keep calm, still & rush to hospital', 'Cut the wound', 'Suck venom by mouth', 'Tie a tight rope'], options_bn: ['শান্ত ও স্থির রেখে দ্রুত হাসপাতালে নিন', 'ক্ষতস্থান কেটে দিন', 'মুখ দিয়ে রক্ত টানুন', 'শক্ত দড়ি বাঁধুন'], options_hi: ['शांत व स्थिर रखकर तुरंत अस्पताल ले जाएँ', 'घाव काट दें', 'मुँह से ज़हर चूसें', 'कसकर रस्सी बाँधें'], answer: 0, exp: 'Only hospital anti-venom saves lives; cutting, sucking, or tight tourniquets cause harm.', exp_bn: 'শুধু হাসপাতালের অ্যান্টি-ভেনমই জীবন বাঁচায়। কাটা বা মুখ দিয়ে টানা বিপজ্জনক।', exp_hi: 'केवल अस्पताल का एंटी-वेनम ही जीवन बचाता है; घाव काटना हानिकारक है।' },
    { id: 'mk_20', q: 'How do you treat mild dehydration from summer heat or loose motion?', q_bn: 'গরমে বা পেট খারাপে শরীরে জল কমে গেলে প্রথমে কী দেবেন?', q_hi: 'गर्मी या दस्त से शरीर में पानी की कमी होने पर क्या देना चाहिए?', options: ['ORS solution with clean water', 'Cold soft drink', 'Strong coffee', 'Salty chips'], options_bn: ['পরিষ্কার জলে ORS (ওআরএস) দ্রবণ', 'কোল্ড ড্রিঙ্কস', 'কড়া কফি', 'নোনতা চিপস'], options_hi: ['साफ पानी में ORS घोल', 'कोल्ड ड्रिंक', 'कड़क कॉफी', 'नमकीन चिप्स'], answer: 0, exp: 'ORS restores both water and essential body salts safely.', exp_bn: 'ORS নিরাপদে শরীরের জল ও লবণের ঘাটতি পূরণ করে।', exp_hi: 'ORS शरीर में पानी और लवणों की कमी को सुरक्षित पूरा करता है।' },
    { id: 'mk_21', q: 'Which helpline assists Indian Railway passengers in emergency or inquiry?', q_bn: 'ভারতীয় রেলে জরুরি সহায়তা বা অনুসন্ধানের একক নম্বর কোনটি?', q_hi: 'भारतीय रेलवे में सहायता और पूछताछ का एकल नंबर क्या है?', options: ['139', '108', '1930', '101'], options_bn: ['139', '108', '1930', '101'], options_hi: ['139', '108', '1930', '101'], answer: 0, exp: 'Dial 139 for train status, medical help, security, or complaints.', exp_bn: 'ট্রেনের তথ্য, নিরাপত্তা ও জরুরি সাহায্যে 139 নম্বরে কল করুন।', exp_hi: 'ट्रेन की जानकारी, सुरक्षा और मदद के लिए 139 डायल करें।' },
    { id: 'mk_22', q: 'What should you do if you smell cooking LPG gas leaking at home?', q_bn: 'বাড়িতে রান্নার গ্যাস (LPG) লিক করার গন্ধ পেলে কী করবেন?', q_hi: 'घर में रसोई गैस (LPG) लीक की गंध आए तो क्या करें?', options: ['Open windows, turn off regulator, no switches', 'Turn on exhaust fan', 'Light a match to check', 'Use phone flashlight inside'], options_bn: ['জানালা খুলুন, রেগুলেটর বন্ধ করুন, সুইচ ছোঁবেন না', 'এগজস্ট ফ্যান চালান', 'দেশলাই জ্বালিয়ে দেখুন', 'সুইচ টিপে লাইট জ্বালান'], options_hi: ['खिड़की खोलें, रेगुलेटर बंद करें, स्विच न छुएँ', 'पंखा चलाएँ', 'माचिस जलाकर देखें', 'लाइट स्विच दबाएँ'], answer: 0, exp: 'Even a tiny electrical spark can ignite leaked LPG gas.', exp_bn: 'যেকোনো ইলেকট্রিক সুইচের স্পার্ক থেকে আগুন ধরে যেতে পারে।', exp_hi: 'बिजली के स्विच की चिंगारी से भी गैस आग पकड़ सकती है।' },
    { id: 'mk_23', q: 'What is the Indian Women Helpline number for safety and support?', q_bn: 'ভারতে নারীদের নিরাপত্তা ও সহায়তার হেল্পলাইন নম্বর কোনটি?', q_hi: 'भारत में महिला सुरक्षा हेल्पलाइन नंबर क्या है?', options: ['181 / 1091', '141', '121', '161'], options_bn: ['181 / 1091', '141', '121', '161'], options_hi: ['181 / 1091', '141', '121', '161'], answer: 0, exp: 'Both 181 (Women Helpline) and 112 provide immediate support across India.', exp_bn: '181 এবং 112 সারা ভারতে নারীদের তাৎক্ষণিক সহায়তা দেয়।', exp_hi: '181 और 112 पूरे भारत में तत्काल सहायता उपलब्ध कराते हैं।' },
    { id: 'mk_24', q: 'What is the Golden Rule for a small cut bleeding slightly?', q_bn: 'হাত-পা সামান্য কেটে রক্ত পড়লে প্রথম করণীয় কী?', q_hi: 'छोटा कट लगकर खून बह रहा हो तो पहला कदम क्या है?', options: ['Wash gently & apply clean pressure', 'Put mud/ash on cut', 'Rub briskly', 'Ignore dirt'], options_bn: ['পরিষ্কার জলে ধুয়ে পরিষ্কার কাপড়ে চেপে ধরুন', 'মাটি বা ছাই লাগান', 'জোরে ঘষুন', 'ধুয়ে ফেলবেন না'], options_hi: ['साफ पानी से धोकर साफ कपड़े से दबाएँ', 'मिट्टी या राख लगाएँ', 'तेज़ी से रगड़ें', 'साफ न करें'], answer: 0, exp: 'Never apply ash, mud, or cow dung — they cause serious infections.', exp_bn: 'ক্ষতে কখনো মাটি বা ছাই দেবেন না; এতে সংক্রমণ হয়।', exp_hi: 'घाव पर मिट्टी या राख कभी न लगाएँ; इससे संक्रमण होता है।' },

    // Modern Tech, AI & 2026 Current Awareness (10)
    { id: 'mk_25', q: 'What does AI stand for in modern technology?', q_bn: 'আধুনিক প্রযুক্তিতে "AI"-এর পূর্ণরূপ কী?', q_hi: 'आधुनिक तकनीक में "AI" का पूरा नाम क्या है?', options: ['Artificial Intelligence', 'Audio Interface', 'Auto Internet', 'Active Index'], options_bn: ['আর্টিফিশিয়াল ইন্টেলিজেন্স (কৃত্রিম বুদ্ধিমত্তা)', 'অডিও ইন্টারফেস', 'অটো ইন্টারনেট', 'অ্যাক্টিভ ইনডেক্স'], options_hi: ['आर्टिफिशियल इंटेलिजेंस (कृत्रिम बुद्धिमत्ता)', 'ऑडियो इंटरफेस', 'ऑटो इंटरनेट', 'एक्टिव इंडेक्स'], answer: 0, exp: 'AI helps computers learn patterns, translate speech, and solve problems.', exp_bn: 'AI কম্পিউটারকে ভাষা বুঝতে, তথ্য খুঁজতে ও সমস্যার সমাধানে সাহায্য করে।', exp_hi: 'AI कंप्यूटर को समझने, अनुवाद करने और समस्याएँ हल करने में मदद करता है।' },
    { id: 'mk_26', q: 'Which gas is mainly responsible for global warming when released excessively?', q_bn: 'অতিরিক্ত মাত্রায় নিঃসৃত হলে কোন গ্যাস বিশ্ব উষ্ণায়নের প্রধান কারণ?', q_hi: 'कौन सी गैस अधिक बढ़ने पर ग्लोबल वार्मिंग का मुख्य कारण बनती है?', options: ['Carbon Dioxide (CO₂)', 'Oxygen', 'Nitrogen', 'Argon'], options_bn: ['কার্বন ডাই অক্সাইড (CO₂)', 'অক্সিজেন', 'নাইট্রোজেন', 'আর্গন'], options_hi: ['कार्बन डाइऑक्साइड (CO₂)', 'ऑक्सीजन', 'नाइट्रोजन', 'आर्गन'], answer: 0, exp: 'Planting trees and using clean solar energy helps reduce CO₂ buildup.', exp_bn: 'গাছ লাগানো ও সৌরশক্তি ব্যবহার পরিবেশের ভারসাম্য রক্ষা করে।', exp_hi: 'पेड़ लगाने और सौर ऊर्जा से कार्बन उत्सर्जन कम होता है।' },
    { id: 'mk_27', q: 'Which vehicle type produces zero tailpipe exhaust smoke?', q_bn: 'কোন ধরনের যানবাহন চলার সময় কোনো ধোঁয়া ছাড়ে না?', q_hi: 'कौन सा वाहन चलते समय बिल्कुल धुआँ नहीं छोड़ता?', options: ['Electric Vehicle (EV)', 'Diesel truck', 'Coal train', 'Old petrol bike'], options_bn: ['ইলেকট্রিক যান (EV)', 'ডিজেল ট্রাক', 'কয়লার ট্রেন', 'পুরোনো পেট্রোল বাইক'], options_hi: ['इलेक्ट्रिक वाहन (EV)', 'डीज़ल ट्रक', 'कोयला ट्रेन', 'पुरानी पेट्रोल बाइक'], answer: 0, exp: 'EVs run on rechargeable batteries and reduce city air pollution.', exp_bn: 'ইলেকট্রিক যান শহরের বায়ুদূষণ কমাতে সাহায্য করে।', exp_hi: 'EV शहर का वायु प्रदूषण कम करने में मदद करते हैं।' },
    { id: 'mk_28', q: 'What is the "3R" golden rule to protect our environment?', q_bn: 'পরিবেশ রক্ষায় "3R" নীতি কী বোঝায়?', q_hi: 'पर्यावरण बचाने का "3R" नियम क्या है?', options: ['Reduce, Reuse, Recycle', 'Run, Read, Rest', 'Rain, River, Road', 'Rent, Repair, Return'], options_bn: ['কমানো, পুনর্ব্যবহার, রিসাইকেল', 'দৌড়, পড়া, বিশ্রাম', 'বৃষ্টি, নদী, রাস্তা', 'ভাড়া, মেরামত, ফেরত'], options_hi: ['कम उपयोग, पुनः उपयोग, पुनर्चक्रण', 'दौड़, पढ़ना, आराम', 'वर्षा, नदी, सड़क', 'किराया, मरम्मत, वापसी'], answer: 0, exp: 'Avoiding single-use plastic helps keep rivers and oceans clean.', exp_bn: 'একবার ব্যবহারের প্লাস্টিক কমালে নদী ও সমুদ্র পরিষ্কার থাকে।', exp_hi: 'सिंगल-यूज़ प्लास्टिक कम करने से नदियाँ स्वच्छ रहती हैं।' },
    { id: 'mk_29', q: 'When is National Science Day celebrated in India?', q_bn: 'ভারতে জাতীয় বিজ্ঞান দিবস কবে পালিত হয়?', q_hi: 'भारत में राष्ट्रीय विज्ञान दिवस कब मनाया जाता है?', options: ['28 February', '15 August', '5 June', '14 November'], options_bn: ['২৮ ফেব্রুয়ারি', '১৫ আগস্ট', '৫ জুন', '১৪ নভেম্বর'], options_hi: ['28 फरवरी', '15 अगस्त', '5 जून', '14 नवंबर'], answer: 0, exp: 'Honors Sir C.V. Raman’s Nobel-winning discovery of the Raman Effect (1928).', exp_bn: 'স্যার সি.ভি. রমনের রমন এফেক্ট আবিষ্কারের স্মরণে এই দিনটি পালিত হয়।', exp_hi: 'डॉ. सी.वी. रमन की रमन प्रभाव खोज की याद में यह दिवस मनाया जाता है।' },
    { id: 'mk_30', q: 'When is National Space Day celebrated in India?', q_bn: 'ভারতে জাতীয় মহাকাশ দিবস কবে পালিত হয়?', q_hi: 'भारत में राष्ट्रीय अंतरिक्ष दिवस कब मनाया जाता है?', options: ['23 August', '2 October', '26 January', '1 May'], options_bn: ['২৩ আগস্ট', '২ অক্টোবর', '২৬ জানুয়ারি', '১ মে'], options_hi: ['23 अगस्त', '2 अक्टूबर', '26 जनवरी', '1 मई'], answer: 0, exp: 'Marks Chandrayaan-3’s historic landing near the Moon’s South Pole in 2023.', exp_bn: '২০২৩ সালে চন্দ্রযান-৩ চাঁদের দক্ষিণ মেরুতে সফল অবতরণ করে।', exp_hi: '2023 में चंद्रयान-3 की चंद्रमा के दक्षिणी ध्रुव पर ऐतिहासिक लैंडिंग हुई।' },
    { id: 'mk_31', q: 'Which device protects home electronics from sudden voltage spikes?', q_bn: 'হঠাৎ ভোল্টেজ বেড়ে গেলে বাড়ির টিভি-ফ্রিজ বাঁচাতে কী ব্যবহার করা হয়?', q_hi: 'अचानक वोल्टेज बढ़ने से उपकरणों को बचाने के लिए क्या लगाया जाता है?', options: ['Stabilizer / Surge Protector', 'Plastic tape', 'Torch light', 'Radio antenna'], options_bn: ['স্ট্যাবিলাইজার / সার্জ প্রোটেক্টর', 'প্লাস্টিক টেপ', 'টর্চ লাইট', 'অ্যান্টেনা'], options_hi: ['स्टेबलाइज़र / सर्ज प्रोटेक्टर', 'प्लास्टिक टेप', 'टॉर्च', 'एंटीना'], answer: 0, exp: 'Voltage stabilizers regulate electricity safely during power fluctuations.', exp_bn: 'ভোল্টেজ ওঠানামায় স্ট্যাবিলাইজার যন্ত্রপাতি সুরক্ষিত রাখে।', exp_hi: 'स्टेबलाइज़र बिजली के उतार-चढ़ाव से उपकरण बचाता है।' },
    { id: 'mk_32', q: 'Which type of waste goes into the GREEN dustbin in India?', q_bn: 'ভারতে পরিচ্ছন্নতা অভিযানে সবুজ (Green) ডাস্টবিনে কোন বর্জ্য ফেলা হয়?', q_hi: 'भारत में हरे (Green) कूड़ेदान में किस प्रकार का कचरा डाला जाता है?', options: ['Wet / Biodegradable kitchen waste', 'Plastic bottles', 'Broken glass', 'Batteries'], options_bn: ['পচনশীল ভিজা বর্জ্য (সবজি-খাবার)', 'প্লাস্টিক বোতল', 'ভাঙা কাচ', 'ব্যাটারি'], options_hi: ['गीला / सड़ने वाला कचरा', 'प्लास्टिक बोतल', 'टूटा काँच', 'बैटरी'], answer: 0, exp: 'Green = wet/organic waste (turns into compost); Blue = dry recyclable waste.', exp_bn: 'সবুজ = ভিজা/পচনশীল, নীল = শুকনো/রিসাইকেলযোগ্য বর্জ্য।', exp_hi: 'हरा = गीला कचरा, नीला = सूखा कचरा।' },
    { id: 'mk_33', q: 'What is the full form of PDF used for sharing documents?', q_bn: 'ডকুমেন্ট পাঠানোর জন্য ব্যবহৃত "PDF"-এর পূর্ণরূপ কী?', q_hi: 'दस्तावेज़ साझा करने वाले "PDF" का पूरा नाम क्या है?', options: ['Portable Document Format', 'Personal Data File', 'Photo Digital Frame', 'Public Disk Folder'], options_bn: ['পোর্টেবল ডকুমেন্ট ফরম্যাট', 'পার্সোনাল ডেটা ফাইল', 'ফটো ডিজিটাল ফ্রেম', 'পাবলিক ডিস্ক ফোল্ডার'], options_hi: ['पोर्टेबल डॉक्यूमेंट फॉर्मेट', 'पर्सनल डेटा फाइल', 'फोटो डिजिटल फ्रेम', 'पब्लिक डिस्क फोल्डर'], answer: 0, exp: 'PDF preserves exact layout and fonts across phones, tablets, and computers.', exp_bn: 'PDF ফাইল সব ফোন ও কম্পিউটারে একই রকম পরিষ্কারভাবে খোলে।', exp_hi: 'PDF हर फ़ोन और कंप्यूटर पर बिल्कुल एक जैसा दिखता है।' },
    { id: 'mk_34', q: 'What does solar energy convert into electricity?', q_bn: 'সৌর প্যানেল (Solar Panel) কী থেকে বিদ্যুৎ তৈরি করে?', q_hi: 'सोलर पैनल किस ऊर्जा को बिजली में बदलता है?', options: ['Sunlight', 'Wind', 'Rainwater', 'Sound waves'], options_bn: ['সূর্যের আলো', 'বাতাস', 'বৃষ্টির জল', 'শব্দ'], options_hi: ['सूर्य का प्रकाश', 'हवा', 'वर्षा जल', 'ध्वनि'], answer: 0, exp: 'Photovoltaic cells capture clean, renewable sunlight every day.', exp_bn: 'সৌর শক্তি দূষণমুক্ত ও পুনর্নবীকরণযোগ্য শক্তি।', exp_hi: 'सौर ऊर्जा स्वच्छ और नवीकरणीय ऊर्जा का स्रोत है।' },

    // Civic & Financial Literacy (8)
    { id: 'mk_35', q: 'How many digits are in an Indian Aadhaar number?', q_bn: 'ভারতের আধার (Aadhaar) নম্বরে মোট কতটি অঙ্ক থাকে?', q_hi: 'भारतीय आधार संख्या में कितने अंक होते हैं?', options: ['12 digits', '10 digits', '8 digits', '16 digits'], options_bn: ['১২টি অঙ্ক', '১০টি অঙ্ক', '৮টি অঙ্ক', '১৬টি অঙ্ক'], options_hi: ['12 अंक', '10 अंक', '8 अंक', '16 अंक'], answer: 0, exp: 'Aadhaar is a unique 12-digit identity number issued by UIDAI.', exp_bn: 'UIDAI কর্তৃক প্রদত্ত আধার নম্বর ১২ অঙ্কের হয়।', exp_hi: 'UIDAI द्वारा जारी आधार संख्या 12 अंकों की होती है।' },
    { id: 'mk_36', q: 'How many characters are in an Indian PAN (Permanent Account Number)?', q_bn: 'ভারতের PAN কার্ডের নম্বরে মোট কতটি অক্ষর ও সংখ্যা থাকে?', q_hi: 'भारत के PAN कार्ड नंबर में कुल कितने अक्षर व अंक होते हैं?', options: ['10 alphanumeric', '12 digits', '8 letters', '14 digits'], options_bn: ['১০টি (অক্ষর ও সংখ্যা)', '১২টি সংখ্যা', '৮টি অক্ষর', '১৪টি সংখ্যা'], options_hi: ['10 (अक्षर व अंक)', '12 अंक', '8 अक्षर', '14 अंक'], answer: 0, exp: 'PAN is used for banking, tax records, and major financial transactions.', exp_bn: 'ব্যাংকিং ও আয়করের কাজে ১০ অক্ষরের PAN নম্বর লাগে।', exp_hi: 'बैंकिंग और आयकर कार्यों के लिए 10 अंकों का PAN आवश्यक है।' },
    { id: 'mk_37', q: 'At what minimum age can an Indian citizen register to vote?', q_bn: 'ভারতে কত বছর বয়স হলে একজন নাগরিক ভোটার হতে পারেন?', q_hi: 'भारत में मतदान करने की न्यूनतम आयु क्या है?', options: ['18 years', '16 years', '21 years', '25 years'], options_bn: ['১৮ বছর', '১৬ বছর', '২১ বছর', '২৫ বছর'], options_hi: ['18 वर्ष', '16 वर्ष', '21 वर्ष', '25 वर्ष'], answer: 0, exp: 'Universal adult franchise grants every Indian citizen 18+ the right to vote.', exp_bn: '১৮ বছর পূর্ণ হলেই প্রতিটি ভারতীয় নাগরিক ভোটদানের অধিকার পান।', exp_hi: '18 वर्ष की आयु पर हर भारतीय नागरिक को मतदान का अधिकार मिलता है।' },
    { id: 'mk_38', q: 'What is the Consumer Helpline number in India for unfair billing or defective goods?', q_bn: 'নকল পণ্য বা অতিরিক্ত দামের অভিযোগ জানাতে জাতীয় ভোক্তা হেল্পলাইন নম্বর কোনটি?', q_hi: 'खराब सामान या अधिक कीमत की शिकायत के लिए राष्ट्रीय उपभोक्ता हेल्पलाइन नंबर क्या है?', options: ['1915', '100', '101', '131'], options_bn: ['1915', '100', '101', '131'], options_hi: ['1915', '100', '101', '131'], answer: 0, exp: 'Always keep your purchase bill to protect your consumer rights.', exp_bn: 'কেনাকাটার পর অবশ্যই রসিদ বা বিল সংরক্ষণ করুন।', exp_hi: 'उपभोक्ता अधिकार की रक्षा के लिए हमेशा बिल संभाल कर रखें।' },
    { id: 'mk_39', q: 'Which central bank regulates currency and banks in India?', q_bn: 'ভারতের মুদ্রা ও ব্যাংক ব্যবস্থা কোন কেন্দ্রীয় ব্যাংক পরিচালনা করে?', q_hi: 'भारत में मुद्रा और बैंकों का नियंत्रण कौन सा बैंक करता है?', options: ['Reserve Bank of India (RBI)', 'World Bank', 'State Bank', 'Post Office'], options_bn: ['রিজার্ভ ব্যাংক অফ ইন্ডিয়া (RBI)', 'বিশ্ব ব্যাংক', 'স্টেট ব্যাংক', 'ডাকঘর'], options_hi: ['भारतीय रिज़र्व बैंक (RBI)', 'विश्व बैंक', 'स्टेट बैंक', 'डाकघर'], answer: 0, exp: 'RBI was established in 1935 and oversees safe digital and cash banking.', exp_bn: '১৯৩৫ সালে প্রতিষ্ঠিত RBI দেশের কেন্দ্রীয় ব্যাংক।', exp_hi: '1935 में स्थापित RBI देश का केंद्रीय बैंक है।' },
    { id: 'mk_40', q: 'What should you always check on packaged food or medicine before buying?', q_bn: 'প্যাকেটজাত খাবার বা ওষুধ কেনার আগে অবশ্যই কী দেখা উচিত?', q_hi: 'पैकेटबंद भोजन या दवा खरीदने से पहले क्या अवश्य देखना चाहिए?', options: ['Expiry Date & MRP', 'Only box shine', 'Ad celebrity', 'Shop color'], options_bn: ['মেয়াদ উত্তীর্ণের তারিখ (Expiry) ও MRP', 'শুধু প্যাকেটের উজ্জ্বলতা', 'বিজ্ঞাপনের নায়ক', 'দোকানের রঙ'], options_hi: ['एक्सपायरी डेट और MRP', 'केवल डिब्बे की चमक', 'विज्ञापन', 'दुकान का रंग'], answer: 0, exp: 'Expired medicines or foods can be unsafe or ineffective.', exp_bn: 'মেয়াদোত্তীর্ণ খাবার বা ওষুধ কখনো ব্যবহার করবেন না।', exp_hi: 'एक्सपायर्ड दवा या भोजन कभी उपयोग न करें।' },
    { id: 'mk_41', q: 'What is a smart habit for managing monthly pocket money or income?', q_bn: 'মাসিক আয় বা পকেট মানি পরিচালনার সবচেয়ে বুদ্ধিমানের অভ্যাস কোনটি?', q_hi: 'मासिक आय या जेबखर्च संभालने की सबसे अच्छी आदत क्या है?', options: ['Save first, spend wisely', 'Spend all on day 1', 'Borrow regularly', 'Ignore prices'], options_bn: ['প্রথমে কিছু সঞ্চয় করে বুঝে খরচ করা', 'প্রথম দিনেই সব খরচ', 'বারবার ধার করা', 'দাম না দেখা'], options_hi: ['पहले बचत करें, फिर समझदारी से खर्च करें', 'पहले दिन सब खर्च', 'रोज़ उधार लेना', 'दाम न देखना'], answer: 0, exp: 'An emergency saving fund protects families during unexpected expenses.', exp_bn: 'জরুরি সঞ্চয় বিপদের সময় পরিবারকে রক্ষা করে।', exp_hi: 'आपातकालीन बचत कठिन समय में परिवार का सहारा बनती है।' },
    { id: 'mk_42', q: 'What does MRP printed on products in India stand for?', q_bn: 'পণ্যের প্যাকেটে লেখা "MRP"-এর পূর্ণরূপ কী?', q_hi: 'उत्पादों पर लिखे "MRP" का पूरा नाम क्या है?', options: ['Maximum Retail Price', 'Minimum Road Price', 'Monthly Rate Plan', 'Market Ready Pack'], options_bn: ['সর্বোচ্চ খুচরা মূল্য (Maximum Retail Price)', 'সর্বনিম্ন মূল্য', 'মাসিক রেট প্ল্যান', 'মার্কেট রেডি প্যাক'], options_hi: ['अधिकतम खुदरा मूल्य (Maximum Retail Price)', 'न्यूनतम मूल्य', 'मासिक दर', 'बाज़ार पैक'], answer: 0, exp: 'No seller can legally charge more than the printed MRP (which includes taxes).', exp_bn: 'কোনো বিক্রেতা করসহ লিখিত MRP-র চেয়ে বেশি দাম নিতে পারেন না।', exp_hi: 'कोई दुकानदार छपे हुए MRP से अधिक मूल्य नहीं ले सकता।' }
  ];

  // Category 17: Reference Chart + 36 Verified Human Body Vitals & Health Awareness Q&As
  const VITALS_CHART = [
    { icon: '🌡️', label: { bn: 'শরীরের তাপমাত্রা', hi: 'शरीर का तापमान', en: 'Body Temperature' }, normal: { bn: '৯৭°F – ৯৯°F', hi: '97°F – 99°F', en: '97°F – 99°F' }, alert: { bn: 'জ্বর: ১০০.৪°F+', hi: 'बुखार: 100.4°F+', en: 'Fever: 100.4°F+' } },
    { icon: '💓', label: { bn: 'রক্তচাপ (BP)', hi: 'रक्तचाप (BP)', en: 'Blood Pressure' }, normal: { bn: '~১২০/৮০ mmHg', hi: '~120/80 mmHg', en: '~120/80 mmHg' }, alert: { bn: 'উচ্চ ১৪০/৯০+ | নিম্ন <৯০/৬০', hi: 'उच्च 140/90+ | निम्न <90/60', en: 'High 140/90+ | Low <90/60' } },
    { icon: '🩸', label: { bn: 'ব্লাড সুগার (খালি পেটে)', hi: 'ब्लड शुगर (खाली पेट)', en: 'Fasting Blood Sugar' }, normal: { bn: '৭০ – ৯৯ mg/dL', hi: '70 – 99 mg/dL', en: '70 – 99 mg/dL' }, alert: { bn: 'ডায়াবেটিস: ১২৬+ mg/dL', hi: 'मधुमेह: 126+ mg/dL', en: 'Diabetes Alert: 126+' } },
    { icon: '🍚', label: { bn: 'ব্লাড সুগার (খাওয়ার ২ ঘণ্টা পর)', hi: 'ब्लड शुगर (भोजन के 2 घंटे बाद)', en: 'Post-Meal Sugar (2h)' }, normal: { bn: '< ১৪০ mg/dL', hi: '< 140 mg/dL', en: '< 140 mg/dL' }, alert: { bn: 'উচ্চ: ২০০+ mg/dL', hi: 'उच्च: 200+ mg/dL', en: 'High Alert: 200+' } },
    { icon: '🫁', label: { bn: 'অক্সিজেন মাত্রা (SpO₂)', hi: 'ऑक्सीजन स्तर (SpO₂)', en: 'Oxygen Level (SpO₂)' }, normal: { bn: '৯৫% – ১০০%', hi: '95% – 100%', en: '95% – 100%' }, alert: { bn: 'সতর্কতা: ≤ ৯২%', hi: 'चेतावनी: ≤ 92%', en: 'Alert: ≤ 92%' } },
    { icon: '❤️', label: { bn: 'হৃদস্পন্দন (Pulse)', hi: 'हृदय गति (नाड़ी)', en: 'Resting Heart Rate' }, normal: { bn: '৬০ – ১০০ / মিনিট', hi: '60 – 100 / मिनट', en: '60 – 100 bpm' }, alert: { bn: '< ৫০ বা > ১০০ (বিশ্রামে)', hi: '< 50 या > 100 (आराम में)', en: '< 50 or > 100 at rest' } },
    { icon: '🧪', label: { bn: 'হিমোগ্লোবিন (Hb)', hi: 'हीमोग्लोबिन (Hb)', en: 'Hemoglobin (Hb)' }, normal: { bn: 'পুরুষ ১৩.৫–১৭.৫ | নারী ১২–১৫.৫', hi: 'पुरुष 13.5–17.5 | महिला 12–15.5', en: 'M 13.5–17.5 | F 12–15.5 g/dL' }, alert: { bn: 'কম হলে রক্তাল্পতা', hi: 'कम होने पर एनीमिया', en: 'Low = Anemia risk' } },
    { icon: '⚖️', label: { bn: 'বিএমআই (BMI)', hi: 'बीएमआई (BMI)', en: 'Healthy BMI' }, normal: { bn: '১৮.৫ – ২৪.৯', hi: '18.5 – 24.9', en: '18.5 – 24.9' }, alert: { bn: '২৫+ বাড়তি | ৩০+ স্থূলতা', hi: '25+ अधिक | 30+ मोटापा', en: '25+ Over | 30+ Obese' } },
    { icon: '💧', label: { bn: 'দৈনিক জল ও ঘুম', hi: 'दैनिक पानी व नींद', en: 'Water & Sleep' }, normal: { bn: '২.৫–৩.৫ লিঃ · ৭–৮ ঘণ্টা', hi: '2.5–3.5 ली · 7–8 घंटे', en: '2.5–3.5 L · 7–8 hrs' }, alert: { bn: 'অল্প জল = দুর্বলতা', hi: 'कम पानी = थकान', en: 'Dehydration risk' } }
  ];

  const HEALTH_VITALS = [
    { id: 'hv_01', q: 'What is the normal resting human body temperature in Fahrenheit?', q_bn: 'একজন সুস্থ মানুষের স্বাভাবিক শরীরের তাপমাত্রা কত?', q_hi: 'स्वस्थ मनुष्य के शरीर का सामान्य तापमान कितना होता है?', options: ['97°F – 99°F (37°C)', '102°F – 104°F', '90°F – 92°F', '106°F'], options_bn: ['৯৭°F – ৯৯°F (৩৭°C)', '১০২°F – ১০৪°F', '৯০°F – ৯২°F', '১০৬°F'], options_hi: ['97°F – 99°F (37°C)', '102°F – 104°F', '90°F – 92°F', '106°F'], answer: 0, exp: 'Average normal temperature is 98.6°F (37°C).', exp_bn: 'গড় স্বাভাবিক তাপমাত্রা ৯৮.৬°F (৩৭°C)।', exp_hi: 'औसत सामान्य तापमान 98.6°F (37°C) है।' },
    { id: 'hv_02', q: 'At what temperature is a fever generally recognized?', q_bn: 'শরীরের তাপমাত্রা কত বা তার বেশি হলে জ্বর ধরা হয়?', q_hi: 'कितना तापमान होने पर सामान्यतः बुखार माना जाता है?', options: ['100.4°F (38°C) or above', '97.2°F', '98.0°F', '95.0°F'], options_bn: ['১০০.৪°F (৩৮°C) বা বেশি', '৯৭.২°F', '৯৮.০°F', '৯৫.০°F'], options_hi: ['100.4°F (38°C) या अधिक', '97.2°F', '98.0°F', '95.0°F'], answer: 0, exp: 'Seek medical advice if fever persists or crosses 103°F.', exp_bn: 'জ্বর দীর্ঘস্থায়ী হলে বা ১০৩°F ছাড়ালে চিকিৎসকের পরামর্শ নিন।', exp_hi: 'लगातार बुखार रहने या 103°F होने पर डॉक्टर को दिखाएँ।' },
    { id: 'hv_03', q: 'What is considered normal adult Blood Pressure (BP)?', q_bn: 'একজন প্রাপ্তবয়স্ক মানুষের স্বাভাবিক রক্তচাপ (BP) কত?', q_hi: 'स्वस्थ वयस्क का सामान्य रक्तचाप (BP) कितना होता है?', options: ['Around 120/80 mmHg', '160/110 mmHg', '75/40 mmHg', '200/120 mmHg'], options_bn: ['প্রায় ১২০/৮০ mmHg', '১৬০/১১০ mmHg', '৭৫/৪০ mmHg', '২০০/১২০ mmHg'], options_hi: ['लगभग 120/80 mmHg', '160/110 mmHg', '75/40 mmHg', '200/120 mmHg'], answer: 0, exp: '120 is systolic (heart beats) and 80 is diastolic (heart rests).', exp_bn: '১২০ হলো সিস্টোলিক এবং ৮০ হলো ডায়াস্টোলিক চাপ।', exp_hi: '120 सिस्टोलिक और 80 डायस्टोलिक दाब होता है।' },
    { id: 'hv_04', q: 'Which BP reading generally signals High Blood Pressure (Hypertension)?', q_bn: 'কোন রক্তচাপের মাত্রা উচ্চ রক্তচাপ (High BP) হিসেবে সতর্কতা দেয়?', q_hi: 'कौन सा स्तर उच्च रक्तचाप (हाई BP) का संकेत देता है?', options: ['140/90 mmHg or higher', '115/75 mmHg', '105/70 mmHg', '118/78 mmHg'], options_bn: ['১৪০/৯০ mmHg বা বেশি', '১১৫/৭৫ mmHg', '১০৫/৭০ mmHg', '১১৮/৭৮ mmHg'], options_hi: ['140/90 mmHg या अधिक', '115/75 mmHg', '105/70 mmHg', '118/78 mmHg'], answer: 0, exp: 'Cutting excess salt and regular walking help manage blood pressure.', exp_bn: 'কম লবণ খাওয়া ও প্রতিদিন হাঁটা রক্তচাপ নিয়ন্ত্রণে রাখে।', exp_hi: 'कम नमक और नियमित पैदल चलना BP नियंत्रित रखता है।' },
    { id: 'hv_05', q: 'What is generally considered Low Blood Pressure (Hypotension)?', q_bn: 'রক্তচাপ কতর নিচে নামলে নিম্ন রক্তচাপ (Low BP) বলা হয়?', q_hi: 'रक्तचाप किस स्तर से कम होने पर लो BP कहलाता है?', options: ['Below 90/60 mmHg', 'Below 130/85 mmHg', '120/80 mmHg', '145/95 mmHg'], options_bn: ['৯০/৬০ mmHg-এর নিচে', '১৩০/৮৫ mmHg-এর নিচে', '১২০/৮০ mmHg', '১৪৫/৯৫ mmHg'], options_hi: ['90/60 mmHg से कम', '130/85 mmHg से कम', '120/80 mmHg', '145/95 mmHg'], answer: 0, exp: 'Dizziness and fainting with low BP require hydration and medical evaluation.', exp_bn: 'মাথা ঘুরলে ও দুর্বল লাগলে জল পান করে চিকিৎসকের পরামর্শ নিন।', exp_hi: 'चक्कर आने पर पानी पिएँ और डॉक्टर की सलाह लें।' },
    { id: 'hv_06', q: 'What is the normal Fasting Blood Sugar range?', q_bn: 'খালি পেটে (Fasting) স্বাভাবিক ব্লাড সুগারের মাত্রা কত?', q_hi: 'खाली पेट (फास्टिंग) सामान्य ब्लड शुगर स्तर कितना होता है?', options: ['70 – 99 mg/dL', '150 – 200 mg/dL', '220 – 280 mg/dL', '30 – 45 mg/dL'], options_bn: ['৭০ – ৯৯ mg/dL', '১৫০ – ২০০ mg/dL', '২২০ – ২৮০ mg/dL', '৩০ – ৪৫ mg/dL'], options_hi: ['70 – 99 mg/dL', '150 – 200 mg/dL', '220 – 280 mg/dL', '30 – 45 mg/dL'], answer: 0, exp: '100–125 mg/dL indicates prediabetes; 126+ indicates diabetes alert.', exp_bn: '১০০–১২৫ প্রি-ডায়াবেটিস ও ১২৬+ ডায়াবেটিসের সতর্কতা।', exp_hi: '100–125 प्रीडायबिटीज और 126+ मधुमेह का संकेत है।' },
    { id: 'hv_07', q: 'What should healthy Blood Sugar be 2 hours after eating?', q_bn: 'খাওয়ার ২ ঘণ্টা পর সুস্থ মানুষের ব্লাড সুগার কত থাকা স্বাভাবিক?', q_hi: 'भोजन के 2 घंटे बाद सामान्य ब्लड शुगर कितनी होनी चाहिए?', options: ['Below 140 mg/dL', 'Above 250 mg/dL', 'Below 40 mg/dL', '300 mg/dL'], options_bn: ['১৪০ mg/dL-এর নিচে', '২৫০ mg/dL-এর বেশি', '৪০ mg/dL-এর নিচে', '৩০০ mg/dL'], options_hi: ['140 mg/dL से कम', '250 mg/dL से अधिक', '40 mg/dL से कम', '300 mg/dL'], answer: 0, exp: '200 mg/dL or higher two hours post-meal indicates high sugar alert.', exp_bn: 'খাওয়ার ২ ঘণ্টা পর ২০০ বা বেশি হলে ডায়াবেটিসের পরীক্ষা করান।', exp_hi: 'भोजन के 2 घंटे बाद 200+ होने पर जाँच आवश्यक है।' },
    { id: 'hv_08', q: 'What is the normal blood oxygen saturation (SpO₂) on a pulse oximeter?', q_bn: 'পালস অক্সিমিটারে রক্তের স্বাভাবিক অক্সিজেন মাত্রা (SpO₂) কত?', q_hi: 'पल्स ऑक्सीमीटर पर सामान्य ऑक्सीजन स्तर (SpO₂) कितना होता है?', options: ['95% – 100%', '75% – 82%', '85% – 88%', '60% – 70%'], options_bn: ['৯৫% – ১০০%', '৭৫% – ৮২%', '৮৫% – ৮৮%', '৬০% – ৭০%'], options_hi: ['95% – 100%', '75% – 82%', '85% – 88%', '60% – 70%'], answer: 0, exp: 'Readings of 92% or lower need urgent medical attention.', exp_bn: '৯২% বা তার নিচে নেমে গেলে দ্রুত চিকিৎসকের কাছে যান।', exp_hi: '92% या उससे कम होने पर तुरंत चिकित्सक से संपर्क करें।' },
    { id: 'hv_09', q: 'What is the normal resting heart rate (pulse) for adults?', q_bn: 'বিশ্রামের সময় প্রাপ্তবয়স্ক মানুষের স্বাভাবিক হৃদস্পন্দন কত?', q_hi: 'आराम की अवस्था में वयस्क की सामान्य हृदय गति कितनी होती है?', options: ['60 – 100 beats/min', '140 – 180 beats/min', '20 – 35 beats/min', '120 – 150 beats/min'], options_bn: ['প্রতি মিনিটে ৬০ – ১০০ বার', '১৪০ – ১৮০ বার', '২০ – ৩৫ বার', '১২০ – ১৫০ বার'], options_hi: ['60 – 100 धड़कन/मिनट', '140 – 180/मिनट', '20 – 35/मिनट', '120 – 150/मिनट'], answer: 0, exp: 'Fit athletes may naturally have resting rates slightly under 60 bpm.', exp_bn: 'নিয়মিত ব্যায়ামকারীদের বিশ্রামের হৃদস্পন্দন শান্ত ও সুস্থ থাকে।', exp_hi: 'नियमित व्यायाम करने वालों की धड़कन स्थिर व स्वस्थ रहती है।' },
    { id: 'hv_10', q: 'What is the normal Hemoglobin (Hb) range for adult men?', q_bn: 'প্রাপ্তবয়স্ক পুরুষের স্বাভাবিক হিমোগ্লোবিন মাত্রা কত?', q_hi: 'स्वस्थ पुरुष का सामान्य हीमोग्लोबिन (Hb) स्तर क्या है?', options: ['13.5 – 17.5 g/dL', '6.0 – 8.0 g/dL', '22 – 28 g/dL', '2.0 – 4.0 g/dL'], options_bn: ['১৩.৫ – ১৭.৫ g/dL', '৬.০ – ৮.০ g/dL', '২২ – ২৮ g/dL', '২.০ – ৪.০ g/dL'], options_hi: ['13.5 – 17.5 g/dL', '6.0 – 8.0 g/dL', '22 – 28 g/dL', '2.0 – 4.0 g/dL'], answer: 0, exp: 'Hemoglobin carries oxygen in red blood cells throughout the body.', exp_bn: 'হিমোগ্লোবিন রক্তে অক্সিজেন বহন করতে সাহায্য করে।', exp_hi: 'हीमोग्लोबिन पूरे शरीर में ऑक्सीजन पहुँचाता है।' },
    { id: 'hv_11', q: 'What is the normal Hemoglobin (Hb) range for adult women?', q_bn: 'প্রাপ্তবয়স্ক নারীর স্বাভাবিক হিমোগ্লোবিন মাত্রা কত?', q_hi: 'स्वस्थ महिला का सामान्य हीमोग्लोबिन (Hb) स्तर कितना है?', options: ['12.0 – 15.5 g/dL', '5.0 – 7.0 g/dL', '20 – 25 g/dL', '3.0 – 5.0 g/dL'], options_bn: ['১২.০ – ১৫.৫ g/dL', '৫.০ – ৭.০ g/dL', '২০ – ২৫ g/dL', '৩.০ – ৫.০ g/dL'], options_hi: ['12.0 – 15.5 g/dL', '5.0 – 7.0 g/dL', '20 – 25 g/dL', '3.0 – 5.0 g/dL'], answer: 0, exp: 'Iron-rich foods like spinach, dates, lentils, and jaggery support healthy Hb.', exp_bn: 'পালং শাক, ডাল, খেজুর ও গুড় হিমোগ্লোবিন বাড়াতে সাহায্য করে।', exp_hi: 'पालक, दाल, खजूर और गुड़ से हीमोग्लोबिन बेहतर रहता है।' },
    { id: 'hv_12', q: 'What is considered a healthy BMI (Body Mass Index) range?', q_bn: 'সুস্থ মানুষের স্বাভাবিক BMI (বডি মাস ইনডেক্স) সীমা কত?', q_hi: 'स्वस्थ वयस्क के लिए सामान्य BMI सीमा कितनी है?', options: ['18.5 – 24.9', '30.0 – 38.0', '10.0 – 13.0', '40.0 – 50.0'], options_bn: ['১৮.৫ – ২৪.৯', '৩০.০ – ৩৮.০', '১০.০ – ১৩.০', '৪০.০ – ৫০.০'], options_hi: ['18.5 – 24.9', '30.0 – 38.0', '10.0 – 13.0', '40.0 – 50.0'], answer: 0, exp: 'BMI = weight (kg) ÷ height (m)².', exp_bn: 'BMI = ওজন (কেজি) ÷ উচ্চতা (মিটার)²।', exp_hi: 'BMI = वज़न (किग्रा) ÷ ऊँचाई (मीटर)²।' },
    { id: 'hv_13', q: 'Roughly how much clean water should an average adult drink daily?', q_bn: 'একজন প্রাপ্তবয়স্ক মানুষের প্রতিদিন গড়ে কতটুকু জল পান করা উচিত?', q_hi: 'औसत वयस्क को प्रतिदिन लगभग कितना पानी पीना चाहिए?', options: ['2.5 – 3.5 Liters', '0.5 Liter', '10 Liters', '0.2 Liter'], options_bn: ['২.৫ – ৩.৫ লিটার', '০.৫ লিটার', '১০ লিটার', '০.২ লিটার'], options_hi: ['2.5 – 3.5 लीटर', '0.5 लीटर', '10 लीटर', '0.2 लीटर'], answer: 0, exp: 'Drink more in hot weather or after heavy exercise (unless restricted by a doctor).', exp_bn: 'গরম ও পরিশ্রমে জলের চাহিদা আরও কিছুটা বাড়ে।', exp_hi: 'गर्मी और व्यायाम के समय पानी की आवश्यकता बढ़ जाती है।' },
    { id: 'hv_14', q: 'How many hours of quality sleep does an average adult need each night?', q_bn: 'একজন প্রাপ্তবয়স্ক মানুষের প্রতিদিন রাতে কত ঘণ্টা ঘুম প্রয়োজন?', q_hi: 'स्वस्थ वयस्क को प्रतिदिन कितनी घंटे की नींद चाहिए?', options: ['7 – 8 hours', '2 – 3 hours', '14 – 16 hours', '4 hours'], options_bn: ['৭ – ৮ ঘণ্টা', '২ – ৩ ঘণ্টা', '১৪ – ১৬ ঘণ্টা', '৪ ঘণ্টা'], options_hi: ['7 – 8 घंटे', '2 – 3 घंटे', '14 – 16 घंटे', '4 घंटे'], answer: 0, exp: 'Good sleep strengthens memory, immunity, and heart health.', exp_bn: 'ভালো ঘুম স্মৃতিশক্তি ও রোগ প্রতিরোধ ক্ষমতা বাড়ায়।', exp_hi: 'पर्याप्त नींद याददाश्त और प्रतिरक्षा प्रणाली को मजबूत बनाती है।' },
    { id: 'hv_15', q: 'Which vitamin does human skin naturally make from morning sunlight?', q_bn: 'সকালের রোদ থেকে মানুষের ত্বক কোন ভিটামিন তৈরি করে?', q_hi: 'सुबह की धूप से शरीर में कौन सा विटामिन बनता है?', options: ['Vitamin D', 'Vitamin C', 'Vitamin B12', 'Vitamin K'], options_bn: ['ভিটামিন D', 'ভিটামিন C', 'ভিটামিন B12', 'ভিটামিন K'], options_hi: ['विटामिन D', 'विटामिन C', 'विटामिन B12', 'विटामिन K'], answer: 0, exp: 'Vitamin D keeps bones and teeth strong by aiding calcium absorption.', exp_bn: 'ভিটামিন D হাড় ও দাঁত মজবুত রাখে।', exp_hi: 'विटामिन D हड्डियों और दाँतों को मजबूत रखता है।' },
    { id: 'hv_16', q: 'Deficiency of Vitamin C causes which disease?', q_bn: 'ভিটামিন C-এর অভাবে কোন রোগ হয়?', q_hi: 'विटामिन C की कमी से कौन सा रोग होता है?', options: ['Scurvy', 'Rickets', 'Goitre', 'Night blindness'], options_bn: ['স্কার্ভি', 'রিকেট', 'গলগণ্ড', 'রাতকানা'], options_hi: ['स्कर्वी', 'रिकेट्स', 'घेंघा', 'रतौंधी'], answer: 0, exp: 'Amla, lemon, orange, and guava are rich sources of Vitamin C.', exp_bn: 'আমলকী, লেবু, কমলা ও পেয়ারা ভিটামিন C-তে ভরপুর।', exp_hi: 'आंवला, नींबू, संतरा और अमरूद विटामिन C के श्रेष्ठ स्रोत हैं।' },
    { id: 'hv_17', q: 'Deficiency of Vitamin A mainly affects which organ?', q_bn: 'ভিটামিন A-এর অভাবে প্রধানত কোন অঙ্গ ক্ষতিগ্রস্ত হয়?', q_hi: 'विटामिन A की कमी मुख्यतः किस अंग को प्रभावित करती है?', options: ['Eyes (night blindness)', 'Teeth', 'Nails', 'Hair only'], options_bn: ['চোখ (রাতকানা)', 'দাঁত', 'নখ', 'শুধু চুল'], options_hi: ['आँखें (रतौंधी)', 'दाँत', 'नाखून', 'केवल बाल'], answer: 0, exp: 'Carrots, pumpkin, and green leafy veggies support healthy vision.', exp_bn: 'গাজর, কুমড়া ও সবুজ শাক চোখের দৃষ্টিশক্তি ভালো রাখে।', exp_hi: 'गाजर, कद्दू और हरी पत्तेदार सब्ज़ियाँ आँखों के लिए उत्तम हैं।' },
    { id: 'hv_18', q: 'Which mineral prevents Goitre (swelling in the neck)?', q_bn: 'কোন খনিজ উপাদানের অভাবে গলগণ্ড (Goitre) রোগ হয়?', q_hi: 'किस खनिज की कमी से घेंघा (Goitre) रोग होता है?', options: ['Iodine', 'Gold', 'Silver', 'Carbon'], options_bn: ['আয়োডিন', 'সোনা', 'রুপা', 'কার্বন'], options_hi: ['आयोडीन', 'सोना', 'चाँदी', 'कार्बन'], answer: 0, exp: 'Iodized salt in normal moderate amounts prevents iodine deficiency.', exp_bn: 'পরিমিত আয়োডিনযুক্ত লবণ গলগণ্ড প্রতিরোধ করে।', exp_hi: 'संतुलित आयोडीनयुक्त नमक घेंघा से बचाता है।' },
    { id: 'hv_19', q: 'Which blood type is commonly known as the "Universal Donor"?', q_bn: 'কোন ব্লাড গ্রুপকে "সার্বজনীন দাতা" (Universal Donor) বলা হয়?', q_hi: 'किस रक्त समूह को "सार्वत्रिक दाता" कहा जाता है?', options: ['O Negative (O-)', 'AB Positive (AB+)', 'A Positive', 'B Negative'], options_bn: ['O নেগেটিভ (O-)', 'AB পজিটিভ (AB+)', 'A পজিটিভ', 'B নেগেটিভ'], options_hi: ['O नेगेटिव (O-)', 'AB पॉजिटिव (AB+)', 'A पॉजिटिव', 'B नेगेटिव'], answer: 0, exp: 'AB Positive is known as the universal recipient.', exp_bn: 'AB পজিটিভ হলো সার্বজনীন গ্রহীতা।', exp_hi: 'AB पॉजिटिव को सार्वत्रिक ग्राही कहा जाता है।' },
    { id: 'hv_20', q: 'How many chambers does the human heart have?', q_bn: 'মানুষের হৃৎপিণ্ডে মোট কতটি প্রকোষ্ঠ (Chamber) থাকে?', q_hi: 'मानव हृदय में कुल कितने कक्ष (Chambers) होते हैं?', options: ['4 chambers', '2 chambers', '3 chambers', '6 chambers'], options_bn: ['৪টি প্রকোষ্ঠ', '২টি প্রকোষ্ঠ', '৩টি প্রকোষ্ঠ', '৬টি প্রকোষ্ঠ'], options_hi: ['4 कक्ष', '2 कक्ष', '3 कक्ष', '6 कक्ष'], answer: 0, exp: 'Two upper atria and two lower ventricles pump blood continuously.', exp_bn: 'দুটি অলিন্দ ও দুটি নিলয় নিরন্তর রক্ত পাম্প করে।', exp_hi: 'दो आलिंद और दो निलय लगातार रक्त पंप करते हैं।' },
    { id: 'hv_21', q: 'Which organ filters waste and excess water from our blood to make urine?', q_bn: 'রক্ত থেকে বর্জ্য ও অতিরিক্ত জল ছেঁকে মূত্র তৈরি করে কোন অঙ্গ?', q_hi: 'रक्त से अपशिष्ट पदार्थ छानकर मूत्र कौन सा अंग बनाता है?', options: ['Kidneys', 'Lungs', 'Stomach', 'Skin'], options_bn: ['কিডনি (বৃক্ক)', 'ফুসফুস', 'পাকস্থলী', 'ত্বক'], options_hi: ['गुर्दे (किडनी)', 'फेफड़े', 'आमाशय', 'त्वचा'], answer: 0, exp: 'Most people have two bean-shaped kidneys.', exp_bn: 'মানবদেহে দুটি শিমের বীজের মতো কিডনি থাকে।', exp_hi: 'शरीर में दो सेम के बीज जैसी किडनी होती हैं।' },
    { id: 'hv_22', q: 'Which hormone lowers blood sugar levels in the human body?', q_bn: 'কোন হরমোন রক্তে শর্করার (সুগার) মাত্রা নিয়ন্ত্রণে রাখে?', q_hi: 'कौन सा हार्मोन शरीर में ब्लड शुगर को नियंत्रित करता है?', options: ['Insulin', 'Adrenaline', 'Melatonin', 'Keratin'], options_bn: ['ইনসুলিন', 'অ্যাড্রিনালিন', 'মেলাটোনিন', 'কেরাটিন'], options_hi: ['इंसुलिन', 'एड्रेनालाईन', 'मेलाटोनिन', 'केराटिन'], answer: 0, exp: 'Insulin is produced naturally by the pancreas.', exp_bn: 'অগ্ন্যাশয় (Pancreas) থেকে ইনসুলিন নিঃসৃত হয়।', exp_hi: 'इंसुलिन अग्न्याशय (पैंक्रियाज़) में बनता है।' },
    { id: 'hv_23', q: 'What is the largest organ of the human body?', q_bn: 'মানবদেহের সবচেয়ে বড় অঙ্গ কোনটি?', q_hi: 'मानव शरीर का सबसे बड़ा अंग कौन सा है?', options: ['Skin', 'Heart', 'Liver', 'Brain'], options_bn: ['ত্বক (Skin)', 'হৃৎপিণ্ড', 'যকৃৎ', 'মস্তিষ্ক'], options_bn_note: '', options_hi: ['त्वचा (Skin)', 'हृदय', 'यकृत', 'मस्तिष्क'], answer: 0, exp: 'Skin protects us from germs, heat, and dehydration.', exp_bn: 'ত্বক জীবাণু ও তাপ থেকে আমাদের রক্ষা করে।', exp_hi: 'त्वचा हमें कीटाणुओं और गर्मी से बचाती है।' },
    { id: 'hv_24', q: 'How many bones does a healthy adult human skeleton have?', q_bn: 'একজন প্রাপ্তবয়স্ক মানুষের শরীরে মোট কতটি হাড় থাকে?', q_hi: 'वयस्क मनुष्य के शरीर में कुल कितनी हड्डियाँ होती हैं?', options: ['206 bones', '150 bones', '300 bones', '112 bones'], options_bn: ['২০৬টি', '১৫০টি', '৩০০টি', '১১২টি'], options_hi: ['206', '150', '300', '112'], answer: 0, exp: 'Babies are born with about 300 bones that fuse as they grow.', exp_bn: 'নবজাতকের প্রায় ৩০০টি হাড় থাকে যা বড় হতে হতে জুড়ে ২০৬টি হয়।', exp_hi: 'शिशु में लगभग 300 हड्डियाँ होती हैं जो बढ़कर 206 रह जाती हैं।' },
    { id: 'hv_25', q: 'Which instrument measures blood pressure?', q_bn: 'কোন যন্ত্র দিয়ে রক্তচাপ (Blood Pressure) মাপা হয়?', q_hi: 'रक्तचाप मापने वाले यंत्र का नाम क्या है?', options: ['Sphygmomanometer', 'Thermometer', 'Microscope', 'Barometer'], options_bn: ['স্ফিগমোম্যানোমিটার', 'থার্মোমিটার', 'মাইক্রোস্কোপ', 'ব্যারোমিটার'], options_hi: ['स्फिग्मोमैनोमीटर', 'थर्मामीटर', 'माइक्रोस्कोप', 'बैरोमीटर'], answer: 0, exp: 'A BP monitor measures systolic over diastolic pressure in mmHg.', exp_bn: 'বিপি মেশিন mmHg এককে রক্তচাপ মাপে।', exp_hi: 'BP मशीन mmHg इकाई में रक्तचाप मापती है।' },
    { id: 'hv_26', q: 'Which device clips onto a finger to measure SpO₂ and pulse?', q_bn: 'আঙুলে লাগিয়ে অক্সিজেন (SpO₂) ও পালস মাপার যন্ত্রের নাম কী?', q_hi: 'उंगली पर लगाकर ऑक्सीजन (SpO₂) मापने वाला यंत्र कौन सा है?', options: ['Pulse Oximeter', 'Glucometer', 'Otoscope', 'ECG only'], options_bn: ['পালস অক্সিমিটার', 'গ্লুকোমিটার', 'ওটোস্কোপ', 'ইসিজি'], options_hi: ['पल्स ऑक्सीमीटर', 'ग्लूकोमीटर', 'ओटोस्कोप', 'ईसीजी'], answer: 0, exp: 'Keep hands warm and still for an accurate oximeter reading.', exp_bn: 'সঠিক রিডিংয়ের জন্য হাত স্থির ও উষ্ণ রাখুন।', exp_hi: 'सही रीडिंग के लिए उंगली को स्थिर रखें।' },
    { id: 'hv_27', q: 'What is the medical name for dangerously low blood sugar (<70 mg/dL)?', q_bn: 'ব্লাড সুগার বিপজ্জনকভাবে কমে গেলে (<৭০ mg/dL) তাকে কী বলে?', q_hi: 'ब्लड शुगर बहुत कम होने (<70 mg/dL) की स्थिति क्या कहलाती है?', options: ['Hypoglycemia', 'Hypertension', 'Anemia', 'Myopia'], options_bn: ['হাইপোগ্লাইসেমিয়া', 'হাইপারটেনশন', 'অ্যানিমিয়া', 'মায়োপিয়া'], options_hi: ['हाइपोग्लाइसीमिया', 'हाइपरटेंशन', 'एनीमिया', 'मायोपिया'], answer: 0, exp: 'Shaking, sweating, and sudden confusion can signal low blood sugar.', exp_bn: 'কাঁপুনি, ঘাম ও মাথা ঘোরা কম সুগারের লক্ষণ হতে পারে।', exp_hi: 'कंपकंपी, पसीना और चक्कर कम शुगर के लक्षण हो सकते हैं।' },
    { id: 'hv_28', q: 'Which mosquito spreads Dengue fever?', q_bn: 'কোন মশা ডেঙ্গু জ্বর ছড়ায়?', q_hi: 'कौन सा मच्छर डेंगू बुखार फैलाता है?', options: ['Aedes aegypti', 'Housefly', 'Butterfly', 'Honeybee'], options_bn: ['এডিস মশা (Aedes)', 'মাছি', 'প্রজাপতি', 'মৌমাছি'], options_hi: ['एडीज़ मच्छर', 'मक्खी', 'तितली', 'मधुमक्खी'], answer: 0, exp: 'Prevent clean standing water in coolers, pots, and trays around the home.', exp_bn: 'ঘরের আশেপাশে পরিষ্কার জল জমে থাকতে দেবেন না।', exp_hi: 'कूलर और गमलों में साफ पानी जमा न होने दें।' },
    { id: 'hv_29', q: 'How long should you wash hands with soap to remove germs properly?', q_bn: 'জীবাণুমুক্ত হতে সাবান দিয়ে অন্তত কত সেকেন্ড হাত ধোয়া উচিত?', q_hi: 'कीटाणु हटाने के लिए साबुन से कम से कम कितने सेकंड हाथ धोने चाहिए?', options: ['At least 20 seconds', '2 seconds', '1 second', 'Only rinse with air'], options_bn: ['অন্তত ২০ সেকেন্ড', '২ সেকেন্ড', '১ সেকেন্ড', 'শুধু মুছে নেওয়া'], options_hi: ['कम से कम 20 सेकंड', '2 सेकंड', '1 सेकंड', 'केवल पोंछना'], answer: 0, exp: 'Proper handwashing prevents colds, diarrhea, and many infections.', exp_bn: 'ভালো করে হাত ধোয়া অনেক সংক্রমণ প্রতিরোধ করে।', exp_hi: 'अच्छी तरह हाथ धोने से अनेक बीमारियाँ रुकती हैं।' },
    { id: 'hv_30', q: 'Which test checks the average blood sugar level over the past 3 months?', q_bn: 'গত ৩ মাসের গড় ব্লাড সুগার জানতে কোন পরীক্ষা করা হয়?', q_hi: 'पिछले 3 महीनों की औसत ब्लड शुगर जानने वाला टेस्ट कौन सा है?', options: ['HbA1c test', 'X-Ray', 'ECG', 'Eye chart'], options_bn: ['HbA1c টেস্ট', 'এক্স-রে', 'ইসিজি', 'চোখের চার্ট'], options_hi: ['HbA1c टेस्ट', 'एक्स-रे', 'ईसीजी', 'नेत्र चार्ट'], answer: 0, exp: 'Below 5.7% is generally normal; 6.5%+ indicates diabetes alert.', exp_bn: '৫.৭%-এর নিচে স্বাভাবিক ও ৬.৫%+ ডায়াবেটিস নির্দেশ করে।', exp_hi: '5.7% से कम सामान्य और 6.5%+ मधुमेह दर्शाता है।' },
    { id: 'hv_31', q: 'Which food group mainly helps build and repair muscles?', q_bn: 'পেশি গঠন ও মেরামতে কোন পুষ্টি উপাদান সবচেয়ে বেশি সাহায্য করে?', q_hi: 'मांसपेशियों के निर्माण और मरम्मत में कौन सा तत्व मदद करता है?', options: ['Proteins (dal, eggs, paneer)', 'Refined sugar', 'Pure soda', 'Excess salt'], options_bn: ['প্রোটিন (ডাল, ডিম, পনির)', 'সাদা চিনি', 'সোডা', 'অতিরিক্ত লবণ'], options_hi: ['प्रोटीन (दाल, अंडे, पनीर)', 'चीनी', 'सोडा', 'अधिक नमक'], answer: 0, exp: 'Balanced meals include protein, complex carbs, healthy fats, and fiber.', exp_bn: 'সুষম খাবারে প্রোটিন, ফাইবার ও সবজি থাকা জরুরি।', exp_hi: 'संतुलित भोजन में प्रोटीन, फाइबर व हरी सब्ज़ियाँ जरूरी हैं।' },
    { id: 'hv_32', q: 'How many teeth does a typical healthy adult have (including wisdom teeth)?', q_bn: 'আক্কেল দাঁতসহ একজন প্রাপ্তবয়স্ক মানুষের সাধারণত কতটি দাঁত থাকে?', q_hi: 'अक्ल दाढ़ सहित वयस्क मनुष्य के सामान्यतः कितने दाँत होते हैं?', options: ['32 teeth', '20 teeth', '16 teeth', '48 teeth'], options_bn: ['৩২টি', '২০টি', '১৬টি', '৪৮টি'], options_hi: ['32', '20', '16', '48'], answer: 0, exp: 'Brushing twice daily prevents cavities and gum problems.', exp_bn: 'দিনে দুবার ব্রাশ করলে দাঁত ও মাড়ি সুস্থ থাকে।', exp_hi: 'दिन में दो बार ब्रश करने से दाँत स्वस्थ रहते हैं।' },
    { id: 'hv_33', q: 'What is the medical term for very high blood pressure (≥180/120 mmHg)?', q_bn: 'রক্তচাপ ১৮০/১২০ mmHg বা বেশি হলে তা কেমন অবস্থা?', q_hi: 'रक्तचाप 180/120 mmHg या अधिक होने पर क्या स्थिति होती है?', options: ['Hypertensive Emergency', 'Normal sleep', 'Mild cold', 'Good stamina'], options_bn: ['জরুরি মেডিকেল অবস্থা (দ্রুত ডাক্তার)', 'স্বাভাবিক ঘুম', 'সাধারণ সর্দি', 'ভালো ফিটনেস'], options_hi: ['मेडिकल इमरजेंसी (तुरंत डॉक्टर)', 'सामान्य नींद', 'हल्की सर्दी', 'अच्छी सेहत'], answer: 0, exp: 'Seek immediate hospital care if BP crosses 180/120 with headache or chest pain.', exp_bn: 'মাথাব্যথা বা বুক ব্যথাসহ এত বেশি BP হলে অবিলম্বে হাসপাতালে যান।', exp_hi: 'सिरदर्द या सीने में दर्द के साथ इतना BP होने पर तुरंत अस्पताल जाएँ।' },
    { id: 'hv_34', q: 'Which nutrient keeps hemoglobin healthy and helps prevent Anemia?', q_bn: 'রক্তাল্পতা (অ্যানিমিয়া) প্রতিরোধে কোন খনিজ উপাদান অপরিহার্য?', q_hi: 'एनीमिया (खून की कमी) रोकने के लिए कौन सा खनिज आवश्यक है?', options: ['Iron', 'Lead', 'Mercury', 'Chalk'], options_bn: ['আয়রন (লৌহ)', 'সীসা', 'পারদ', 'চক'], options_hi: ['आयरन (लौह)', 'सीसा', 'पारा', 'चाक'], answer: 0, exp: 'Vitamin C helps your body absorb plant-based iron more effectively.', exp_bn: 'ভিটামিন C শরীরকে আয়রন শোষণে সাহায্য করে।', exp_hi: 'विटामिन C शरीर को आयरन सोखने में मदद करता है।' },
    { id: 'hv_35', q: 'What happens to normal heart rate during exercise or fever?', q_bn: 'ব্যায়াম করলে বা জ্বর হলে হৃদস্পন্দন সাধারণত কেমন হয়?', q_bn_note: '', q_hi: 'व्यायाम या बुखार में हृदय गति सामान्यतः कैसी होती है?', options: ['Increases temporarily', 'Stops completely', 'Drops to 20 bpm', 'Never changes'], options_bn: ['সাময়িকভাবে বেড়ে যায়', 'বন্ধ হয়ে যায়', '২০-এ নেমে যায়', 'কখনো বদলায় না'], options_hi: ['अस्थायी रूप से बढ़ जाती है', 'रुक जाती है', '20 हो जाती है', 'कभी नहीं बदलती'], answer: 0, exp: 'The heart pumps faster to supply extra oxygen to working muscles.', exp_bn: 'পেশিতে বেশি অক্সিজেন পাঠাতে হৃৎপিণ্ড দ্রুত কাজ করে।', exp_hi: 'मांसपेशियों को अधिक ऑक्सीजन देने के लिए हृदय तेज़ चलता है।' },
    { id: 'hv_36', q: 'For children & teens, how much daily active play/exercise is recommended?', q_bn: 'শিশু ও কিশোরদের প্রতিদিন কতক্ষণ খেলাধুলা বা শরীরচর্চা করা উচিত?', q_hi: 'बच्चों और किशोरों को रोज़ कितना समय खेलना या व्यायाम करना चाहिए?', options: ['At least 60 minutes', '5 minutes', '0 minutes', '8 hours straight'], options_bn: ['অন্তত ৬০ মিনিট', '৫ মিনিট', '০ মিনিট', 'একটানা ৮ ঘণ্টা'], options_hi: ['कम से कम 60 मिनट', '5 मिनट', '0 मिनट', 'लगातार 8 घंटे'], answer: 0, exp: 'Outdoor play strengthens bones, eyesight, focus, and mood.', exp_bn: 'বাইরে খেলাধুলা হাড়, চোখ ও মন ভালো রাখে।', exp_hi: 'बाहर खेलने से हड्डियाँ, आँखें और मन स्वस्थ रहते हैं।' }
  ];

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function renderVitalsChart(lang) {
    const g = lang || (root.getGlobalLang ? root.getGlobalLang() : 'en');
    const title = g === 'bn' ? 'স্বাভাবিক বনাম সতর্কতা সূচক (স্বাস্থ্য চার্ট)' : g === 'hi' ? 'सामान्य बनाम चेतावनी चार्ट (स्वास्थ्य निर्देशिका)' : 'Normal vs. Alert Vitals Chart';
    const normalHdr = g === 'bn' ? 'স্বাভাবিক মাত্রা' : g === 'hi' ? 'सामान्य स्तर' : 'Normal';
    const alertHdr = g === 'bn' ? 'সতর্কতা' : g === 'hi' ? 'चेतावनी' : 'Alert';
    const note = g === 'bn'
      ? '⚠️ এটি শুধুমাত্র সাধারণ শিক্ষামূলক তথ্য — যে কোনো অসুস্থতায় অবশ্যই চিকিৎসকের পরামর্শ নিন।'
      : g === 'hi'
        ? '⚠️ यह केवल सामान्य शैक्षिक जानकारी है — किसी भी बीमारी में डॉक्टर से परामर्श अवश्य लें।'
        : '⚠️ General educational awareness only — always consult a qualified doctor for medical advice.';

    return `
      <div class="glossy-3d-card rounded-3xl p-3.5 border border-rose-400/40 space-y-2.5 mb-3">
        <div class="flex items-center gap-2">
          <span class="text-xl">🩺</span>
          <h3 class="font-display font-black text-xs text-rose-200">${esc(title)}</h3>
        </div>
        <div class="grid grid-cols-[1.2fr_1fr_1fr] gap-1.5 text-[9.5px] font-black uppercase text-slate-300 px-1.5">
          <div>${g === 'bn' ? 'পরিমাপ' : g === 'hi' ? 'माप' : 'Vital'}</div>
          <div class="text-emerald-300">${esc(normalHdr)}</div>
          <div class="text-rose-300">${esc(alertHdr)}</div>
        </div>
        <div class="space-y-1.5">
          ${VITALS_CHART.map((row) => `
            <div class="grid grid-cols-[1.2fr_1fr_1fr] gap-1.5 items-center rounded-xl bg-slate-950/60 border border-white/10 px-2 py-2 text-[10.5px]">
              <div class="font-bold text-white leading-tight">${row.icon} ${esc(row.label[g] || row.label.en)}</div>
              <div class="font-bold text-emerald-300 leading-tight">${esc(row.normal[g] || row.normal.en)}</div>
              <div class="font-bold text-rose-300 leading-tight">${esc(row.alert[g] || row.alert.en)}</div>
            </div>
          `).join('')}
        </div>
        <div class="rounded-xl bg-amber-500/15 border border-amber-300/35 px-2.5 py-2 text-[10px] text-amber-100 leading-snug">${esc(note)}</div>
      </div>
    `;
  }

  function registerIntoQuizEngine() {
    if (root.QuizPlusData) {
      EXTRA_CATEGORIES.forEach((cat) => {
        if (!root.QuizPlusData.extraCategories.some((c) => c.id === cat.id)) {
          root.QuizPlusData.extraCategories.push(cat);
        }
      });
      root.QuizPlusData.curatedBank.modern_knowledge = MODERN_KNOWLEDGE;
      root.QuizPlusData.curatedBank.health_vitals = HEALTH_VITALS;
    }
    if (root.GameData && Array.isArray(root.GameData.categories)) {
      EXTRA_CATEGORIES.forEach((cat) => {
        if (!root.GameData.categories.some((c) => c.id === cat.id)) {
          root.GameData.categories.push(cat);
        }
      });
    }
  }

  // Structured Essential GK Flashcards across 6 rich tabs + Quiz launcher
  const ESSENTIAL_FACTS = {
    vitals: [
      { icon: '🌡️', bn: 'মানবদেহের স্বাভাবিক তাপমাত্রা', en: 'Normal Body Temperature', hi: 'सामान्य शरीर तापमान', valBn: '৯৮.৬°F (৩৭°C)', valEn: '98.6°F (37°C)', valHi: '98.6°F (37°C)', noteBn: '১০০.৪°F (৩৮°C)-এর বেশি হলে জ্বর ধরা হয়।', noteEn: 'Above 100.4°F (38°C) is generally considered a fever.', noteHi: '100.4°F (38°C) से अधिक तापमान बुखार माना जाता है।' },
      { icon: '🦴', bn: 'মানবদেহে মোট হাড়ের সংখ্যা', en: 'Total Bones in Adult Body', hi: 'वयस्क शरीर में कुल हड्डियाँ', valBn: '২০৬টি হাড়', valEn: '206 Bones', valHi: '206 हड्डियाँ', noteBn: 'শিশুর শরীরে প্রায় ৩০০টি হাড় থাকে, যা পরে জুড়ে ২০৬টি হয়।', noteEn: 'Babies are born with ~300 bones that fuse into 206 as they grow.', noteHi: 'शिशुओं में लगभग 300 हड्डियाँ होती हैं जो बड़े होकर जुड़कर 206 रह जाती हैं।' },
      { icon: '💓', bn: 'স্বাভাবিক রক্তচাপ ও হৃদস্পন্দন', en: 'Normal Blood Pressure & Pulse', hi: 'सामान्य रक्तचाप व हृदय गति', valBn: '১২০/৮০ mmHg · ৭২/মিনিট', valEn: '120/80 mmHg · ~72 bpm (60–100)', valHi: '120/80 mmHg · ~72/मिनट', noteBn: 'বিশ্রামের সময় প্রাপ্তবয়স্কদের হৃদপিণ্ড প্রতি মিনিটে গড়ে ৭২ বার (৬০–১০০) স্পন্দিত হয়।', noteEn: 'Healthy resting adult heart rate averages 72 beats per minute (60–100).', noteHi: 'स्वस्थ वयस्क का हृदय आराम के समय प्रति मिनट औसतन 72 बार धड़कता है।' },
      { icon: '🩸', bn: 'প্রধান রক্তের গ্রুপ', en: 'Blood Groups (ABO & Rh)', hi: 'प्रमुख रक्त समूह', valBn: 'O− সর্বজনীন দাতা · AB+ সর্বজনীন গ্রহীতা', valEn: 'O− Universal Donor · AB+ Recipient', valHi: 'O− सर्वदाता · AB+ सर्वग्राही', noteBn: 'মোট ৮টি প্রধান গ্রুপ: A+, A−, B+, B−, AB+, AB−, O+, O−।', noteEn: 'Eight main blood types: A, B, AB, and O (each Rh+ or Rh−).', noteHi: 'कुल 8 मुख्य रक्त समूह हैं: A, B, AB और O (प्रत्येक में + और −)।' },
      { icon: '🧠', bn: 'মানবদেহের প্রধান অঙ্গ', en: 'Vital Human Organs', hi: 'शरीर के प्रमुख अंग', valBn: 'মস্তিষ্ক, হৃদপিণ্ড, ফুসফুস, যকৃত, বৃক্ক', valEn: 'Brain, Heart, Lungs, Liver, Kidneys', valHi: 'मस्तिष्क, हृदय, फेफड़े, यकृत, गुर्दे', noteBn: 'হৃদপিণ্ড রক্ত পাম্প করে, ফুসফুস অক্সিজেন নেয়, বৃক্ক রক্ত পরিষ্কার করে।', noteEn: 'Heart pumps blood, lungs exchange oxygen, kidneys filter blood.', noteHi: 'हृदय रक्त पंप करता है, फेफड़े ऑक्सीजन लेते हैं और गुर्दे रक्त साफ़ करते हैं।' },
      { icon: '💊', bn: 'গুরুত্বপূর্ণ ভিটামিন ও উৎস', en: 'Essential Vitamins', hi: 'महत्वपूर्ण विटामिन', valBn: 'A (গাজর) · B (ডাল) · C (লেবু) · D (রোদ)', valEn: 'A (Carrot) · B (Grains) · C (Citrus) · D (Sun)', valHi: 'A (गाजर) · B (दाल) · C (नींबू) · D (धूप)', noteBn: 'ভিটামিন সি রোগ প্রতিরোধ ক্ষমতা বাড়ায়, ভিটামিন ডি হাড় মজবুত করে।', noteEn: 'Vitamin C boosts immunity; Vitamin D strengthens bones.', noteHi: 'विटामिन C रोग प्रतिरोधक क्षमता बढ़ाता है और विटामिन D हड्डियाँ मज़बूत करता है।' }
    ],
    solar: [
      { icon: '☀️', bn: 'সূর্য (Sun)', en: 'The Sun', hi: 'सूर्य', valBn: 'একটি নক্ষত্র · আলো ও তাপের উৎস', valEn: 'Nearest Star · Light & Heat Source', valHi: 'एक तारा · प्रकाश का स्रोत', noteBn: 'পৃথিবী থেকে সূর্যের আলো পৌঁছাতে প্রায় ৮ মিনিট ২০ সেকেন্ড লাগে।', noteEn: 'Sunlight takes about 8 minutes 20 seconds to reach Earth.', noteHi: 'सूर्य का प्रकाश पृथ्वी तक पहुँचने में लगभग 8 मिनट 20 सेकंड लेता है।' },
      { icon: '🌙', bn: 'চাঁদ (Moon)', en: 'The Moon', hi: 'चंद्रमा', valBn: 'পৃথিবীর একমাত্র প্রাকৃতিক উপগ্রহ', valEn: 'Earth’s Only Natural Satellite', valHi: 'पृथ्वी का प्राकृतिक उपग्रह', noteBn: 'চাঁদ ২৭ দিনে পৃথিবীকে প্রদক্ষিণ করে। ২০২৩ সালে চন্দ্রযান-৩ চাঁদের দক্ষিণ মেরুতে নামে।', noteEn: 'Moon orbits Earth in ~27 days. India’s Chandrayaan-3 landed on its South Pole in 2023.', noteHi: 'चंद्रमा 27 दिन में पृथ्वी की परिक्रमा करता है। 2023 में चंद्रयान-3 इसके दक्षिणी ध्रुव पर उतरा।' },
      { icon: '☿️', bn: 'বুধ ও শুক্র গ্রহ', en: 'Mercury & Venus', hi: 'बुध और शुक्र', valBn: 'বুধ: ক্ষুদ্রতম ও নিকটতম · শুক্র: উজ্জ্বলতম', valEn: 'Mercury: Closest · Venus: Brightest', valHi: 'बुध: सबसे निकट · शुक्र: सबसे चमकीला', noteBn: 'শুক্র গ্রহকে শুকতারা ও সন্ধ্যাতারা বলা হয় এবং এটি সবচেয়ে উষ্ণ গ্রহ।', noteEn: 'Venus is the hottest planet and called the Morning & Evening Star.', noteHi: 'शुक्र सबसे गर्म ग्रह है और इसे भोर व संध्या का तारा भी कहते हैं।' },
      { icon: '🌍', bn: 'পৃথিবী ও মঙ্গল গ্রহ', en: 'Earth & Mars', hi: 'पृथ्वी और मंगल', valBn: 'পৃথিবী: নীল গ্রহ · মঙ্গল: লাল গ্রহ', valEn: 'Earth: Blue Planet · Mars: Red Planet', valHi: 'पृथ्वी: नीला ग्रह · मंगल: लाल ग्रह', noteBn: 'পৃথিবী ২৪ ঘণ্টায় নিজ অক্ষে ঘোরে (দিন-রাত) ও ৩৬৫ দিনে সূর্য প্রদক্ষিণ করে (বছর)।', noteEn: 'Earth rotates in 24 hrs (day/night) and orbits the Sun in 365 days (1 year).', noteHi: 'पृथ्वी 24 घंटे में अपनी धुरी पर घूमती है और 365 दिनों में सूर्य की परिक्रमा करती है।' },
      { icon: '♃', bn: 'বৃহস্পতি ও শনি গ্রহ', en: 'Jupiter & Saturn', hi: 'बृहस्पति और शनि', valBn: 'বৃহস্পতি: বৃহত্তম গ্রহ · শনি: বলয়যুক্ত গ্রহ', valEn: 'Jupiter: Largest · Saturn: Ringed', valHi: 'बृहस्पति: सबसे बड़ा · शनि: छल्ले वाला', noteBn: 'শনির চারপাশে বরফ ও পাথরের অসংখ্য উজ্জ্বল বলয় রয়েছে।', noteEn: 'Saturn is famous for its bright icy rings.', noteHi: 'शनि अपने चमकदार बर्फीले छल्लों के लिए प्रसिद्ध है।' },
      { icon: '♅', bn: 'ইউরেনাস ও নেপচুন', en: 'Uranus & Neptune', hi: 'अरुण और वरुण', valBn: 'সৌরজগতের দূরবর্তী ও শীতলতম গ্রহ', valEn: 'Farthest & Coldest Ice Giants', valHi: 'सबसे दूर और ठंडे ग्रह', noteBn: 'নেপচুন সূর্য থেকে সবচেয়ে দূরে অবস্থিত নীল বরফ-গ্রহ।', noteEn: 'Neptune is the farthest planet from the Sun with strong icy winds.', noteHi: 'वरुण सूर्य से सबसे दूर स्थित ठंडा नीला बर्फीला ग्रह है।' }
    ],
    earth: [
      { icon: '🌐', bn: 'পৃথিবীর জলভাগ ও স্থলভাগ', en: 'Water vs Land on Earth', hi: 'पृथ्वी पर जल और थल', valBn: '৭১% জলভাগ · ২৯% স্থলভাগ', valEn: '71% Water · 29% Land', valHi: '71% जल · 29% थल', noteBn: 'মহাশূন্য থেকে পৃথিবীকে নীল দেখায় বলে একে নীল গ্রহ বলা হয়।', noteEn: 'Earth looks blue from space because 71% of its surface is water.', noteHi: 'अंतरिक्ष से नीला दिखने के कारण पृथ्वी को नीला ग्रह कहते हैं।' },
      { icon: '🌊', bn: 'পৃথিবীর ৫টি মহাসাগর', en: 'The 5 Oceans of Earth', hi: 'पृथ्वी के 5 महासागर', valBn: 'প্রশান্ত, আটলান্টিক, ভারত, দক্ষিণ, আর্কটিক', valEn: 'Pacific, Atlantic, Indian, Southern, Arctic', valHi: 'प्रशांत, अटलांटिक, हिंद, दक्षिणी, आर्कटिक', noteBn: 'প্রশান্ত মহাসাগর সবচেয়ে বড় ও গভীরতম; আর্কটিক সবচেয়ে ছোট। ভারত মহাসাগর আমাদের দেশের নামে।', noteEn: 'Pacific is the largest & deepest ocean; Arctic is the smallest.', noteHi: 'प्रशांत सबसे बड़ा और गहरा महासागर है; आर्कटिक सबसे छोटा है।' },
      { icon: '🏔️', bn: 'পৃথিবীর ৭টি মহাদেশ', en: 'The 7 Continents', hi: 'पृथ्वी के 7 महाद्वीप', valBn: 'এশিয়া, আফ্রিকা, ইউরোপ, উত্তর আমেরিকা, দক্ষিণ আমেরিকা, অস্ট্রেলিয়া, আন্টার্কটিকা', valEn: 'Asia, Africa, Europe, N. America, S. America, Australia, Antarctica', valHi: 'एशिया, अफ्रीका, यूरोप, उ. अमेरिका, द. अमेरिका, ऑस्ट्रेलिया, अंटार्कटिका', noteBn: 'এশিয়া সবচেয়ে বড় মহাদেশ ও অস্ট্রেলিয়া সবচেয়ে ছোট। ভারত এশিয়া মহাদেশে অবস্থিত।', noteEn: 'Asia is the largest continent (home to India); Australia is the smallest.', noteHi: 'एशिया सबसे बड़ा महाद्वीप है जहाँ भारत स्थित है; ऑस्ट्रेलिया सबसे छोटा है।' },
      { icon: '🧭', bn: 'পৃথিবীর সর্বোচ্চ ও দীর্ঘতম', en: 'Highest Peak & Longest Rivers', hi: 'सबसे ऊँचा शिखर व लंबी नदियाँ', valBn: 'মাউন্ট এভারেস্ট (৮,৮৪৮ মি.) · নীলনদ ও আমাজন', valEn: 'Mt. Everest (8,848 m) · Nile & Amazon', valHi: 'माउंट एवरेस्ट · नील और अमेज़न', noteBn: 'মাউন্ট এভারেস্ট হিমালয় পর্বতমালায় অবস্থিত পৃথিবীর সর্বোচ্চ শৃঙ্গ।', noteEn: 'Mount Everest in the Himalayas is the highest peak on Earth.', noteHi: 'हिमालय स्थित माउंट एवरेस्ट पृथ्वी की सबसे ऊँची पर्वत चोटी है।' },
      { icon: '☁️', bn: 'পৃথিবীর বায়ুমণ্ডল', en: 'Atmosphere Gases', hi: 'वायुमंडल की गैसें', valBn: 'নাইট্রোজেন ৭৮% · অক্সিজেন ২১% · অন্যান্য ১%', valEn: 'Nitrogen 78% · Oxygen 21% · Others 1%', valHi: 'नाइट्रोजन 78% · ऑक्सीजन 21% · अन्य 1%', noteBn: 'ওজোন স্তর সূর্যের ক্ষতিকর অতিবেগুনি রশ্মি থেকে পৃথিবীকে রক্ষা করে।', noteEn: 'The ozone layer shields Earth from harmful UV rays.', noteHi: 'ओज़ोन परत सूर्य की हानिकारक पराबैंगनी किरणों से पृथ्वी की रक्षा करती है।' }
    ],
    countries: [
      { icon: '🇮🇳', bn: 'ভারত (India)', en: 'India', hi: 'भारत', valBn: 'রাজধানী: নয়াদিল্লি (New Delhi)', valEn: 'Capital: New Delhi', valHi: 'राजधानी: नई दिल्ली', noteBn: 'বিশ্বের বৃহত্তম গণতন্ত্র ও জনসংখ্যায় প্রথম।', noteEn: 'World’s largest democracy in South Asia.', noteHi: 'विश्व का सबसे बड़ा लोकतंत्र और दक्षिण एशिया का प्रमुख देश।' },
      { icon: '🇧🇩', bn: 'বাংলাদেশ (Bangladesh)', en: 'Bangladesh', hi: 'बांग्लादेश', valBn: 'রাজধানী: ঢাকা (Dhaka)', valEn: 'Capital: Dhaka', valHi: 'राजधानी: ढाका', noteBn: 'ভারতের পূর্ব প্রতিবেশী নদীমাতৃক দেশ; মুদ্রা টাকা।', noteEn: 'Eastern neighbor of India; currency is Taka.', noteHi: 'भारत का पूर्वी पड़ोसी नदियों से समृद्ध देश; मुद्रा टका है।' },
      { icon: '🇳🇵', bn: 'নেপাল (Nepal) ও ভুটান (Bhutan)', en: 'Nepal & Bhutan', hi: 'नेपाल और भूटान', valBn: 'কাঠমান্ডু (নেপাল) · থিম্পু (ভুটান)', valEn: 'Kathmandu (Nepal) · Thimphu (Bhutan)', valHi: 'काठमांडू (नेपाल) · थिम्पू (भूटान)', noteBn: 'উভয়ই হিমালয় পর্বতমালা ঘেরা ভারতের প্রতিবেশী রাষ্ট্র।', noteEn: 'Himalayan neighbors located north of India.', noteHi: 'दोनों ही हिमालय से घिरे भारत के उत्तर के पड़ोसी देश हैं।' },
      { icon: '🇱🇰', bn: 'শ্রীলঙ্কা ও পাকিস্তান', en: 'Sri Lanka & Pakistan', hi: 'श्रीलंका और पाकिस्तान', valBn: 'শ্রী জয়াবর্ধনেপুরা কোট্টে / কলম্বো · ইসলামাবাদ', valEn: 'Sri Jayawardenepura Kotte / Colombo · Islamabad', valHi: 'कोलंबो · इस्लामाबाद', noteBn: 'দক্ষিণ এশিয়ার গুরুত্বপূর্ণ প্রতিবেশী দেশ।', noteEn: 'Major South Asian neighboring nations.', noteHi: 'दक्षिण एशिया के प्रमुख पड़ोसी राष्ट्र।' },
      { icon: '🇯🇵', bn: 'জাপান (Japan) ও চীন (China)', en: 'Japan & China', hi: 'जापान और चीन', valBn: 'টোকিও (জাপান) · বেইজিং (চীন)', valEn: 'Tokyo (Japan) · Beijing (China)', valHi: 'टोक्यो (जापान) · बीजिंग (चीन)', noteBn: 'জাপানকে উদীয়মান সূর্যের দেশ বলা হয়।', noteEn: 'Japan is known as the Land of the Rising Sun.', noteHi: 'जापान को उगते सूरज का देश कहा जाता है।' },
      { icon: '🇺🇸', bn: 'যুক্তরাষ্ট্র ও কানাডা', en: 'USA & Canada', hi: 'अमेरिका और कनाडा', valBn: 'ওয়াশিংটন ডি.সি. · অটোয়া (Ottawa)', valEn: 'Washington, D.C. · Ottawa', valHi: 'वाशिंगटन डी.सी. · ओटावा', noteBn: 'উত্তর আমেরিকা মহাদেশের দুটি বৃহৎ দেশ।', noteEn: 'Two large nations of North America.', noteHi: 'उत्तरी अमेरिका महाद्वीप के दो बड़े देश।' },
      { icon: '🇬🇧', bn: 'যুক্তরাজ্য, ফ্রান্স ও জার্মানি', en: 'UK, France & Germany', hi: 'ब्रिटेन, फ्रांस व जर्मनी', valBn: 'লন্ডন · প্যারিস · বার্লিন', valEn: 'London · Paris · Berlin', valHi: 'लंदन · पेरिस · बर्लिन', noteBn: 'ইউরোপ মহাদেশের তিনটি প্রধান দেশ ও তাদের রাজধানী।', noteEn: 'Three major European nations and capitals.', noteHi: 'यूरोप महाद्वीप के तीन प्रमुख देश और उनकी राजधानियाँ।' },
      { icon: '🇷🇺', bn: 'রাশিয়া ও অস্ট্রেলিয়া', en: 'Russia & Australia', hi: 'रूस और ऑस्ट्रेलिया', valBn: 'মস্কো (রাশিয়া) · ক্যানবেরা (অস্ট্রেলিয়া)', valEn: 'Moscow (Russia) · Canberra (Australia)', valHi: 'मॉस्को (रूस) · कैनबरा (ऑस्ट्रेलिया)', noteBn: 'রাশিয়া আয়তনে বিশ্বের বৃহত্তম দেশ; অস্ট্রেলিয়া একটি দ্বীপ-মহাদেশ।', noteEn: 'Russia is largest by area; Australia is an island continent.', noteHi: 'रूस क्षेत्रफल में सबसे बड़ा देश है; ऑस्ट्रेलिया एक द्वीप-महाद्वीप है।' },
      { icon: '🇧🇷', bn: 'ব্রাজিল, মিশর ও সিঙ্গাপুর', en: 'Brazil, Egypt & Singapore', hi: 'ब्राज़ील, मिस्र व सिंगापुर', valBn: 'ব্রাসিলিয়া · কায়রো · সিঙ্গাপুর সিটি', valEn: 'Brasília · Cairo · Singapore City', valHi: 'ब्रासीलिया · काहिरा · सिंगापुर सिटी', noteBn: 'আমাজন অরণ্য ব্রাজিলে ও পিরামিড মিশরে অবস্থিত।', noteEn: 'Amazon Rainforest is in Brazil; Great Pyramids are in Egypt.', noteHi: 'अमेज़न के जंगल ब्राज़ील में और महान पिरामिड मिस्र में स्थित हैं।' }
    ],
    india: [
      { icon: '🇮🇳', bn: 'ভারতের জাতীয় প্রতীকসমূহ', en: 'Indian National Symbols', hi: 'राष्ट्रीय प्रतीक', valBn: 'পতাকা: তিরঙ্গা · সংগীত: জনগণমন · পশু: বাঘ · পাখি: ময়ূর · ফুল: পদ্ম · ফল: আম', valEn: 'Flag: Tiranga · Anthem: Jana Gana Mana · Tiger · Peacock · Lotus · Mango', valHi: 'तिरंगा · जन-गण-मन · बाघ · मोर · कमल · आम', noteBn: 'জাতীয় বৃক্ষ: বটগাছ; জাতীয় নদী: গঙ্গা; জাতীয় প্রতীক: সারনাথ অশোক স্তম্ভ (সত্যমেব জয়তে)।', noteEn: 'National Tree: Banyan; River: Ganga; Emblem: Lion Capital (Satyameva Jayate).', noteHi: 'राष्ट्रीय वृक्ष: बरगद; नदी: गंगा; राजचिह्न: सारनाथ अशोक स्तंभ (सत्यमेव जयते)।' },
      { icon: '📍', bn: 'পশ্চিমবঙ্গ ও তার পরিচিতি', en: 'West Bengal Overview', hi: 'पश्चिम बंगाल परिचय', valBn: 'রাজধানী: কলকাতা · মোট ২৩টি জেলা', valEn: 'Capital: Kolkata · 23 Districts', valHi: 'राजधानी: कोलकाता · 23 जिले', noteBn: 'প্রধান জেলা: কলকাতা, হাওড়া, হুগলি, উত্তর ও দক্ষিণ ২৪ পরগনা, নদিয়া, মুর্শিদাবাদ, মালদহ, বর্ধমান (পূর্ব ও পশ্চিম), বীরভূম, বাঁকুড়া, পুরুলিয়া, মেদিনীপুর (পূর্ব ও পশ্চিম), ঝাড়গ্রাম, দার্জিলিং, জলপাইগুড়ি, আলিপুরদুয়ার, কোচবিহার, কালিম্পং, উত্তর ও দক্ষিণ দিনাজপুর।', noteEn: 'Home to Sundarbans, Darjeeling, Howrah Bridge & Shantiniketan.', noteHi: 'सुंदरबन, दार्जिलिंग, हावड़ा ब्रिज और शांतिनिकेतन इसी राज्य में स्थित हैं।' },
      { icon: '🗺️', bn: 'পূর্ব ও উত্তর-পূর্ব ভারতের রাজ্য (৯টি)', en: 'East & North-East States (9)', hi: 'पूर्व व पूर्वोत्तर राज्य (9)', valBn: 'পশ্চিমবঙ্গ (কলকাতা), বিহার (পাটনা), ঝাড়খণ্ড (রাঁচি), ওড়িশা (ভুবনেশ্বর), আসাম (দিসপুর), মেঘালয় (শিলং), মণিপুর (ইম্ফল), মিজোরাম (আইজল), ত্রিপুরা (আগরতলা)', valEn: 'WB (Kolkata), Bihar (Patna), Jharkhand (Ranchi), Odisha (Bhubaneswar), Assam (Dispur), Meghalaya (Shillong), Manipur (Imphal), Mizoram (Aizawl), Tripura (Agartala)', valHi: 'प. बंगाल, बिहार, झारखंड, ओडिशा, असम, मेघालय, मणिपुर, मिज़ोरम, त्रिपुरा', noteBn: 'সেভেন সিস্টার্সের বাকি রাজ্যগুলি পরের কার্ডে।', noteEn: 'Nine vibrant eastern & northeastern states of India.', noteHi: 'भारत के नौ सुंदर पूर्वी और पूर्वोत्तर राज्य।' },
      { icon: '⛰️', bn: 'উত্তর-পূর্ব ও উত্তর ভারতের রাজ্য (১০টি)', en: 'North-East & North States (10)', hi: 'उत्तर-पूर्व व उत्तरी राज्य (10)', valBn: 'অরুণাচল প্রদেশ (ইটানগর), নাগাল্যান্ড (কোহিমা), সিকিম (গ্যাংটক), উত্তরপ্রদেশ (লখনউ), উত্তরাখণ্ড (দেরাদুন), হিমাচল প্রদেশ (সিমলা), পাঞ্জাব (চণ্ডীগড়), হরিয়ানা (চণ্ডীগড়), রাজস্থান (জয়পুর), মধ্যপ্রদেশ (ভোপাল)', valEn: 'Arunachal (Itanagar), Nagaland (Kohima), Sikkim (Gangtok), UP (Lucknow), Uttarakhand (Dehradun), HP (Shimla), Punjab (Chandigarh), Haryana (Chandigarh), Rajasthan (Jaipur), MP (Bhopal)', valHi: 'अरुणाचल, नागालैंड, सिक्किम, उ.प्र., उत्तराखंड, हिमाचल, पंजाब, हरियाणा, राजस्थान, म.प्र.', noteBn: 'চণ্ডীগড় পাঞ্জাব ও হরিয়ানা উভয়েরই রাজধানী।', noteEn: 'Chandigarh serves as the joint capital of Punjab & Haryana.', noteHi: 'चंडीगढ़ पंजाब और हरियाणा दोनों राज्यों की संयुक्त राजधानी है।' },
      { icon: '🌴', bn: 'পশ্চিম, মধ্য ও দক্ষিণ ভারতের রাজ্য (৯টি)', en: 'West, Central & South States (9)', hi: 'पश्चिम व दक्षिण राज्य (9)', valBn: 'গুজরাট (গান্ধীনগর), মহারাষ্ট্র (মুম্বই), গোয়া (পানাজি), ছত্তিশগড় (রায়পুর), কর্ণাটক (বেঙ্গালুরু), কেরালা (তিরুবনন্তপুরম), তামিলনাড়ু (চেন্নাই), অন্ধ্রপ্রদেশ (অমরাবতী), তেলেঙ্গানা (হায়দরাবাদ)', valEn: 'Gujarat (Gandhinagar), Maharashtra (Mumbai), Goa (Panaji), Chhattisgarh (Raipur), Karnataka (Bengaluru), Kerala (Thiruvananthapuram), Tamil Nadu (Chennai), Andhra (Amaravati), Telangana (Hyderabad)', valHi: 'गुजरात, महाराष्ट्र, गोवा, छत्तीसगढ़, कर्नाटक, केरल, तमिलनाडु, आंध्र, तेलंगाना', noteBn: 'মোট ২৮টি রাজ্য (৯ + ১০ + ৯ = ২৮টি রাজ্য)।', noteEn: 'India has 28 States in total (9 + 10 + 9).', noteHi: 'भारत में कुल 28 राज्य हैं (9 + 10 + 9)।' },
      { icon: '🏛️', bn: 'ভারতের ৮টি কেন্দ্রশাসিত অঞ্চল (UT)', en: '8 Union Territories of India', hi: '8 केंद्रशासित प्रदेश', valBn: '১. দিল্লি · ২. চণ্ডীগড় · ৩. পুদুচেরি · ৪. জম্মু ও কাশ্মীর · ৫. লাদাখ · ৬. আন্দামান ও নিকোবর · ৭. লাক্ষাদ্বীপ · ৮. দাদরা ও নগর হাভেলি এবং দমন ও দিউ', valEn: 'Delhi, Chandigarh, Puducherry, Jammu & Kashmir, Ladakh, Andaman & Nicobar, Lakshadweep, Dadra & Nagar Haveli and Daman & Diu', valHi: 'दिल्ली, चंडीगढ़, पुदुचेरी, जम्मू-कश्मीर, लद्दाख, अंडमान-निकोबार, लक्षद्वीप, दमन-दीव', noteBn: 'ভারতে বর্তমানে মোট ২৮টি রাজ্য ও ৮টি কেন্দ্রশাসিত অঞ্চল রয়েছে।', noteEn: 'India currently has 28 States and 8 Union Territories.', noteHi: 'भारत में वर्तमान में कुल 28 राज्य और 8 केंद्रशासित प्रदेश हैं।' }
    ],
    helplines: [
      { icon: '🚨', bn: 'জাতীয় জরুরি নম্বর', en: 'All-in-One Emergency', hi: 'राष्ट्रीय आपातकाल', valBn: '112', valEn: '112', valHi: '112', noteBn: 'পুলিশ, দমকল ও অ্যাম্বুলেন্স — ২৪ ঘণ্টা বিনামূল্যে।', noteEn: 'Police, Fire & Ambulance — free 24×7 across India.', noteHi: 'पुलिस, दमकल और एम्बुलेंस — पूरे भारत में 24 घंटे निःशुल्क।' },
      { icon: '🚑', bn: 'অ্যাম্বুলেন্স ও চিকিৎসা', en: 'Medical Ambulance', hi: 'एम्बुलेंस सेवा', valBn: '108 / 102', valEn: '108 / 102', valHi: '108 / 102', noteBn: '১০৮ জরুরি অ্যাম্বুলেন্স, ১০২ প্রসূতি ও শিশু সেবা।', noteEn: '108 for emergency ambulance, 102 for maternal/infant care.', noteHi: '108 आपातकालीन एम्बुलेंस और 102 मातृ-शिशु सेवा हेतु।' },
      { icon: '🔥', bn: 'দমকল ও পুলিশ', en: 'Fire Brigade & Police', hi: 'दमकल व पुलिस', valBn: '101 (দমকল) · 100 (পুলিশ)', valEn: '101 (Fire) · 100 (Police)', valHi: '101 (दमकल) · 100 (पुलिस)', noteBn: 'আগুন বা বিপদের মুহূর্তে সাথে সাথে কল করুন।', noteEn: 'Call immediately during fire or safety emergencies.', noteHi: 'आग या किसी भी सुरक्षा संकट में तुरंत कॉल करें।' },
      { icon: '🧒', bn: 'চাইল্ডলাইন ও নারী সুরক্ষা', en: 'Child & Women Helpline', hi: 'चाइल्ड व महिला हेल्पलाइन', valBn: '1098 (শিশু) · 181 (নারী)', valEn: '1098 (Child) · 181 (Women)', valHi: '1098 (बच्चे) · 181 (महिला)', noteBn: 'যেকোনো বিপদে ২৪ ঘণ্টা বিনামূল্যে সহায়তা।', noteEn: 'Toll-free 24×7 protection and support across India.', noteHi: 'किसी भी आपात स्थिति में 24 घंटे निःशुल्क सुरक्षा व सहायता।' },
      { icon: '🛡️', bn: 'সাইবার প্রতারণা, রেল ও ভোক্তা', en: 'Cyber Fraud, Rail & Consumer', hi: 'साइबर ठगी, रेल व उपभोक्ता', valBn: '1930 · 139 · 1915', valEn: '1930 · 139 · 1915', valHi: '1930 · 139 · 1915', noteBn: '১৯৩০ সাইবার প্রতারণা, ১৩৯ রেলওয়ে, ১৯১৫ ভোক্তা সহায়তা।', noteEn: '1930 Cyber Crime, 139 Railway Help, 1915 Consumer Rights.', noteHi: '1930 साइबर अपराध, 139 रेलवे सहायता, 1915 उपभोक्ता हेल्पलाइन।' },
      { icon: '🔬', bn: 'দৈনন্দিন বিজ্ঞান তথ্য', en: 'Everyday Science Facts', hi: 'दैनिक विज्ञान तथ्य', valBn: 'জল ফোটে ১০০°C-এ · জমে ০°C-এ', valEn: 'Water boils at 100°C · Freezes at 0°C', valHi: 'जल 100°C पर उबलता है · 0°C पर जमता है', noteBn: 'গাছ সূর্যালোকে সালোকসংশ্লেষণের মাধ্যমে অক্সিজেন তৈরি করে ও কার্বন ডাই অক্সাইড গ্রহণ করে।', noteEn: 'Plants release oxygen during photosynthesis using sunlight.', noteHi: 'पौधे सूर्य के प्रकाश में प्रकाश-संश्लेषण द्वारा ऑक्सीजन बनाते हैं।' }
    ]
  };

  let _gkTab = 'vitals'; // 'vitals' | 'solar' | 'earth' | 'countries' | 'india' | 'helplines' | 'quiz'
  let _autoReading = false;
  let _autoTok = 0;

  function speakText(text, langCode = 'bn-IN') {
    if (root.HumanVoiceEngine) return root.HumanVoiceEngine.speak(text, langCode, { force: true, mode: 'rhyme' });
    if (root.NaturalVoiceEngine) return root.NaturalVoiceEngine.speak(text, langCode, { force: true, mode: 'rhyme' });
    if (root.VoiceEngine) return root.VoiceEngine.speak(text, langCode, { force: true, chime: false });
  }

  function formatFactSpeech(it, g) {
    if (g === 'hi') return `${it.hi}। ${it.valHi}। ${it.noteHi || it.noteEn}`;
    if (g === 'en') return `${it.en}. ${it.valEn}. ${it.noteEn}`;
    return `${it.bn}। ${it.valBn}। ${it.noteBn}`;
  }

  function speakFact(tabKey, idx) {
    const list = ESSENTIAL_FACTS[tabKey] || [];
    const it = list[idx];
    if (!it) return;
    const g = root.getGlobalLang ? root.getGlobalLang() : 'bn';
    const lc = g === 'hi' ? 'hi-IN' : g === 'en' ? 'en-IN' : 'bn-IN';
    speakText(formatFactSpeech(it, g), lc);
    if (root.NaturalAmbientAudio && root.NaturalAmbientAudio.playChime) root.NaturalAmbientAudio.playChime('gentle');
  }

  function clearHighlights() {
    document.querySelectorAll('[data-gk-card]').forEach((el) => {
      el.classList.remove('ring-2', 'ring-amber-300', 'bg-amber-500/15');
    });
  }

  function stopAutoRead() {
    _autoTok += 1;
    _autoReading = false;
    clearHighlights();
    if (root.HumanVoiceEngine && root.HumanVoiceEngine.stop) root.HumanVoiceEngine.stop();
    if (root.NaturalVoiceEngine && root.NaturalVoiceEngine.stop) root.NaturalVoiceEngine.stop();
    if (root.VoiceEngine && root.VoiceEngine.stop) root.VoiceEngine.stop();
    const btn = document.getElementById('gk-autoread-btn');
    if (btn) {
      const g = root.getGlobalLang ? root.getGlobalLang() : 'bn';
      btn.textContent = g === 'hi' ? '🔊 ऑटो-रीड / सभी सुनें' : g === 'en' ? '🔊 Auto-Read All' : '🔊 অটো-রিড / ছন্দে শোনো';
    }
  }

  async function toggleAutoRead(tabKey) {
    if (_autoReading) {
      stopAutoRead();
      return;
    }
    const list = ESSENTIAL_FACTS[tabKey || _gkTab] || [];
    if (!list.length) return;
    _autoReading = true;
    const myTok = ++_autoTok;
    const g = root.getGlobalLang ? root.getGlobalLang() : 'bn';
    const lc = g === 'hi' ? 'hi-IN' : g === 'en' ? 'en-IN' : 'bn-IN';
    const btn = document.getElementById('gk-autoread-btn');
    if (btn) btn.textContent = g === 'hi' ? '⏹ रोकें' : g === 'en' ? '⏹ Stop Reading' : '⏹ থামান';

    for (let i = 0; i < list.length; i++) {
      if (!_autoReading || myTok !== _autoTok) break;
      clearHighlights();
      const card = document.querySelector(`[data-gk-card="${tabKey || _gkTab}_${i}"]`);
      if (card) {
        card.classList.add('ring-2', 'ring-amber-300', 'bg-amber-500/15');
        try { card.scrollIntoView({ behavior: 'smooth', block: 'center' }); } catch (e) {}
      }
      await speakText(formatFactSpeech(list[i], g), lc);
      if (!_autoReading || myTok !== _autoTok) break;
      await new Promise((r) => setTimeout(r, 260));
    }
    if (myTok === _autoTok) {
      stopAutoRead();
    }
  }

  function setTab(tab) {
    stopAutoRead();
    _gkTab = ['vitals', 'solar', 'earth', 'countries', 'india', 'helplines', 'quiz'].includes(tab) ? tab : 'vitals';
    if (root.SoundManager) root.SoundManager.click();
    if (root.UIRenderer) root.UIRenderer.renderScreen('essential-gk');
  }

  function closeActiveView() {
    if (_autoReading) {
      stopAutoRead();
      return true;
    }
    if (_gkTab !== 'vitals') {
      _gkTab = 'vitals';
      if (root.UIRenderer) root.UIRenderer.renderScreen('essential-gk');
      return true;
    }
    return false;
  }

  function renderHubScreen(initialTab = null) {
    if (initialTab) _gkTab = initialTab;
    const g = root.getGlobalLang ? root.getGlobalLang() : 'bn';
    const title = g === 'hi' ? 'मानव शरीर, पृथ्वी व भारत GK' : g === 'en' ? 'Body, Earth, Countries & India GK' : 'মানবদেহ, পৃথিবী, দেশ ও রাজ্য GK';
    const tabs = [
      { id: 'vitals', label: g === 'hi' ? '❤️ शरीर व स्वास्थ्य' : g === 'en' ? '❤️ Body & Health' : '❤️ মানবদেহ ও স্বাস্থ্য' },
      { id: 'solar', label: g === 'hi' ? '🪐 सौरमंडल व अंतरिक्ष' : g === 'en' ? '🪐 Solar & Space' : '🪐 সৌরজগৎ ও মহাকাশ' },
      { id: 'earth', label: g === 'hi' ? '🌊 पृथ्वी व महासागर' : g === 'en' ? '🌊 Earth & Oceans' : '🌊 পৃথিবী ও মহাসাগর' },
      { id: 'countries', label: g === 'hi' ? '🌍 देश व राजधानी' : g === 'en' ? '🌍 Countries & Capitals' : '🌍 দেশ ও রাজধানী' },
      { id: 'india', label: g === 'hi' ? '🇮🇳 28 राज्य व 8 UT' : g === 'en' ? '🇮🇳 28 States & 8 UTs' : '🇮🇳 ২৮ রাজ্য ও ৮ কেন্দ্রশাসিত' },
      { id: 'helplines', label: g === 'hi' ? '🚨 हेल्पलाइन व विज्ञान' : g === 'en' ? '🚨 Helplines & Science' : '🚨 জরুরি নম্বর ও বিজ্ঞান' },
      { id: 'quiz', label: g === 'hi' ? '🎯 क्विज़' : g === 'en' ? '🎯 Quiz' : '🎯 কুইজ' }
    ];
    const topBar = (root.UIRenderer && root.UIRenderer.renderTopBar)
      ? root.UIRenderer.renderTopBar({ title })
      : '';

    let body = '';
    if (_gkTab === 'quiz') {
      body = `
        <div class="space-y-3">
          <div class="glossy-3d-card rounded-3xl p-4 border border-emerald-400/45 space-y-2">
            <div class="text-2xl">❤️</div>
            <div class="font-display font-black text-sm text-white">${g === 'hi' ? 'स्वास्थ्य व शरीर क्विज़ (36+)' : g === 'en' ? 'Health & Body Vitals Quiz (36+)' : 'স্বাস্থ্য পরিমাপ ও মানবদেহ কুইজ (৩৬+)'}</div>
            <button type="button" onclick="SoundManager.click(); UIRenderer.selectedCategoryForLevels='health_vitals'; Router.navigate('levels',{categoryId:'health_vitals'})" class="btn-3d btn-3d-gold w-full py-2.5 rounded-xl font-display font-black text-xs text-slate-950">${g === 'hi' ? 'क्विज़ शुरू करें →' : g === 'en' ? 'Start Quiz →' : 'কুইজ শুরু করো →'}</button>
          </div>
          <div class="glossy-3d-card rounded-3xl p-4 border border-sky-400/45 space-y-2">
            <div class="text-2xl">🛡️</div>
            <div class="font-display font-black text-sm text-white">${g === 'hi' ? 'दैनिक व आपातकालीन ज्ञान (42+)' : g === 'en' ? 'Modern & Emergency GK Quiz (42+)' : 'দৈনন্দিন ও জরুরি জ্ঞান কুইজ (৪২+)'}</div>
            <button type="button" onclick="SoundManager.click(); UIRenderer.selectedCategoryForLevels='modern_knowledge'; Router.navigate('levels',{categoryId:'modern_knowledge'})" class="btn-3d w-full py-2.5 rounded-xl bg-gradient-to-r from-sky-400 to-blue-600 font-display font-black text-xs text-white">${g === 'hi' ? 'क्विज़ शुरू करें →' : g === 'en' ? 'Start Quiz →' : 'কুইজ শুরু করো →'}</button>
          </div>
        </div>
      `;
    } else {
      const facts = ESSENTIAL_FACTS[_gkTab] || [];
      const autoBtnLabel = _autoReading
        ? (g === 'hi' ? '⏹ रोकें' : g === 'en' ? '⏹ Stop Reading' : '⏹ থামান')
        : (g === 'hi' ? '🔊 ऑटो-रीड / सभी सुनें' : g === 'en' ? '🔊 Auto-Read All' : '🔊 অটো-রিড / ছন্দে শোনো');
      body = `
        <div class="flex items-center justify-between gap-2 mb-2.5">
          <button id="gk-autoread-btn" type="button" onclick="PracticalKnowledge.toggleAutoRead('${_gkTab}')" class="btn-3d flex-1 py-2.5 px-3.5 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 border border-emerald-200/60 font-display font-black text-xs text-slate-950 shadow-lg">${autoBtnLabel}</button>
          <button type="button" onclick="PracticalKnowledge.setTab('quiz')" class="btn-3d py-2.5 px-3 rounded-2xl bg-amber-400/20 border border-amber-300/50 text-[11px] font-black text-amber-200 shrink-0">🎯 ${g === 'en' ? 'Quiz' : g === 'hi' ? 'क्विज़' : 'কুইজ'}</button>
        </div>
        ${_gkTab === 'vitals' ? renderVitalsChart(g) : ''}
        <div class="space-y-2.5">
          ${facts.map((f, idx) => {
            const ttl = g === 'hi' ? f.hi : g === 'en' ? f.en : f.bn;
            const val = g === 'hi' ? f.valHi : g === 'en' ? f.valEn : f.valBn;
            const note = g === 'hi' ? (f.noteHi || f.noteEn) : g === 'en' ? f.noteEn : f.noteBn;
            return `
              <div data-gk-card="${_gkTab}_${idx}" class="glossy-3d-card rounded-2xl p-3.5 border border-white/15 space-y-1.5 transition-all">
                <div class="flex items-start justify-between gap-2">
                  <div class="flex items-center gap-2 min-w-0">
                    <span class="text-2xl shrink-0">${f.icon}</span>
                    <div class="min-w-0">
                      <div class="text-xs font-black text-amber-200 leading-tight">${esc(ttl)}</div>
                      <div class="text-[13px] font-display font-black text-white mt-0.5 leading-snug">${esc(val)}</div>
                    </div>
                  </div>
                  <button type="button" onclick="PracticalKnowledge.speakFact('${_gkTab}', ${idx})" class="btn-3d w-9 h-9 rounded-xl bg-emerald-500/25 border border-emerald-300/45 text-sm shrink-0" aria-label="Listen">🔊</button>
                </div>
                <div class="text-[11px] text-slate-200/90 leading-snug">${esc(note)}</div>
              </div>
            `;
          }).join('')}
        </div>
      `;
    }

    return `
      <div class="flex-1 flex flex-col overflow-hidden screen-transition">
        ${topBar}
        <div class="px-3 pt-2 pb-2 flex gap-1.5 overflow-x-auto no-scrollbar shrink-0">
          ${tabs.map((tb) => `
            <button type="button" onclick="PracticalKnowledge.setTab('${tb.id}')" class="btn-3d px-3 py-2 rounded-xl text-[11px] font-bold whitespace-nowrap shrink-0 border ${_gkTab === tb.id ? 'bg-amber-400 border-amber-200 text-slate-950 font-black' : 'glass-card border-white/15 text-amber-100'}">${tb.label}</button>
          `).join('')}
        </div>
        <div class="flex-1 overflow-y-auto no-scrollbar px-3.5 pb-[92px] pt-1" data-scroll-host="1">
          ${body}
        </div>
      </div>
    `;
  }

  registerIntoQuizEngine();

  root.PracticalKnowledge = {
    EXTRA_CATEGORIES,
    MODERN_KNOWLEDGE,
    HEALTH_VITALS,
    VITALS_CHART,
    ESSENTIAL_FACTS,
    renderVitalsChart,
    renderHubScreen,
    setTab,
    speakFact,
    toggleAutoRead,
    stopAutoRead,
    closeActiveView,
    registerIntoQuizEngine
  };
})(window);
