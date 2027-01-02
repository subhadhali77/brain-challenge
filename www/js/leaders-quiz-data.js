/**
 * Brain Challenge — ভারত ও বিশ্ব নেতৃত্ব (India & World Leaders: Presidents, PMs & Tenures)
 * - Interactive Study & Timeline Reference Card Strip
 * - 110+ unique bilingual/trilingual zero-repeat quiz questions injected cleanly into GameData
 */
(function (root) {
  'use strict';

  const CAT_ID = 'india_world_leaders';

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  // Verified Historical Tenure & Leadership Timeline Data
  const PRESIDENTS_IN = [
    { order: 1, en: 'Dr. Rajendra Prasad', bn: 'ড. রাজেন্দ্র প্রসাদ', hi: 'डॉ. राजेंद्र प्रसाद', tenure: '1950–1962', noteBn: 'স্বাধীন ভারতের প্রথম ও দীর্ঘমেয়াদী রাষ্ট্রপতি', noteEn: '1st & longest-serving President of India' },
    { order: 2, en: 'Dr. Sarvepalli Radhakrishnan', bn: 'ড. সর্বপল্লী রাধাকৃষ্ণণ', hi: 'डॉ. सर्वपल्ली राधाकृष्णन', tenure: '1962–1967', noteBn: 'দার্শনিক; ৫ সেপ্টেম্বর শিক্ষক দিবস', noteEn: 'Philosopher; celebrated on Teachers’ Day' },
    { order: 3, en: 'Dr. Zakir Husain', bn: 'ড. জাকির হোসেন', hi: 'डॉ. ज़ाकिर हुसैन', tenure: '1967–1969', noteBn: 'প্রথম মুসলিম রাষ্ট্রপতি', noteEn: 'First Muslim President of India' },
    { order: 4, en: 'V. V. Giri', bn: 'ভি. ভি. গিরি', hi: 'वी. वी. गिरि', tenure: '1969–1974', noteBn: 'চতুর্থ রাষ্ট্রপতি ও শ্রমিক নেতা', noteEn: '4th President of India' },
    { order: 5, en: 'Fakhruddin Ali Ahmed', bn: 'ফখরুদ্দিন আলি আহমেদ', hi: 'फ़ख़रुद्दीन अली अहमद', tenure: '1974–1977', noteBn: 'পঞ্চম রাষ্ট্রপতি', noteEn: '5th President of India' },
    { order: 6, en: 'Neelam Sanjiva Reddy', bn: 'নীলম সঞ্জীব রেড্ডি', hi: 'नीलम संजीव रेड्डी', tenure: '1977–1982', noteBn: 'বিনা প্রতিদ্বন্দ্বিতায় নির্বাচিত রাষ্ট্রপতি', noteEn: 'Elected unopposed as 6th President' },
    { order: 7, en: 'Giani Zail Singh', bn: 'জ্ঞানী জৈল সিং', hi: 'ज्ञानी जैल सिंह', tenure: '1982–1987', noteBn: 'প্রথম শিখ রাষ্ট্রপতি', noteEn: 'First Sikh President of India' },
    { order: 8, en: 'R. Venkataraman', bn: 'আর. ভেঙ্কটরমন', hi: 'आर. वेंकटरमन', tenure: '1987–1992', noteBn: 'অষ্টম রাষ্ট্রপতি', noteEn: '8th President of India' },
    { order: 9, en: 'Dr. Shankar Dayal Sharma', bn: 'ড. শঙ্কর দয়াল শর্মা', hi: 'डॉ. शंकर दयाल शर्मा', tenure: '1992–1997', noteBn: 'নবম রাষ্ট্রপতি', noteEn: '9th President of India' },
    { order: 10, en: 'K. R. Narayanan', bn: 'কে. আর. নারায়ণন', hi: 'के. आर. नारायणन', tenure: '1997–2002', noteBn: 'দশম রাষ্ট্রপতি', noteEn: '10th President of India' },
    { order: 11, en: 'Dr. A. P. J. Abdul Kalam', bn: 'ড. এ. পি. জে. আব্দুল কালাম', hi: 'डॉ. ए. पी. जे. अब्दुल कलाम', tenure: '2002–2007', noteBn: 'মিসাইল ম্যান ও পিপলস প্রেসিডেন্ট', noteEn: 'Missile Man & People’s President' },
    { order: 12, en: 'Pratibha Patil', bn: 'প্রতিভা পাতিল', hi: 'प्रतिभा पाटिल', tenure: '2007–2012', noteBn: 'ভারতের প্রথম মহিলা রাষ্ট্রপতি', noteEn: 'First woman President of India' },
    { order: 13, en: 'Pranab Mukherjee', bn: 'প্রণব মুখোপাধ্যায়', hi: 'प्रणब मुखर्जी', tenure: '2012–2017', noteBn: 'বাঙালি রাষ্ট্রনায়ক ও ত্রয়োদশ রাষ্ট্রপতি', noteEn: '13th President, Bharat Ratna recipient' },
    { order: 14, en: 'Ram Nath Kovind', bn: 'রামনাথ কোবিন্দ', hi: 'राम नाथ कोविंद', tenure: '2017–2022', noteBn: 'চতুর্দশ রাষ্ট্রপতি', noteEn: '14th President of India' },
    { order: 15, en: 'Droupadi Murmu', bn: 'দ্রৌপদী মুর্মু', hi: 'द्रौपदी मुर्मू', tenure: '2022–Present', noteBn: '১৫তম ও প্রথম আদিবাসী রাষ্ট্রপতি', noteEn: '15th & first tribal woman President' }
  ];

  const PMS_IN = [
    { order: 1, en: 'Jawaharlal Nehru', bn: 'জওহরলাল নেহরু', hi: 'जवाहरलाल नेहरू', tenure: '1947–1964', noteBn: 'প্রথম ও দীর্ঘমেয়াদী প্রধানমন্ত্রী (প্রায় ১৭ বছর)', noteEn: '1st & longest-serving PM (~17 yrs)' },
    { order: 2, en: 'Lal Bahadur Shastri', bn: 'লাল বাহাদুর শাস্ত্রী', hi: 'लाल बहादुर शास्त्री', tenure: '1964–1966', noteBn: 'জয় জওয়ান, জয় কিষাণ স্লোগান', noteEn: '“Jai Jawan, Jai Kisan” slogan' },
    { order: 3, en: 'Indira Gandhi', bn: 'ইন্দিরা গান্ধী', hi: 'इंदिरा गांधी', tenure: '1966–1977, 1980–1984', noteBn: 'প্রথম মহিলা প্রধানমন্ত্রী', noteEn: 'First female Prime Minister' },
    { order: 4, en: 'Morarji Desai', bn: 'মোরারজি দেশাই', hi: 'मोरारजी देसाई', tenure: '1977–1979', noteBn: 'প্রথম অ-কংগ্রেসি প্রধানমন্ত্রী', noteEn: 'First non-Congress PM' },
    { order: 5, en: 'Charan Singh', bn: 'চরণ সিং', hi: 'चरण सिंह', tenure: '1979–1980', noteBn: 'কৃষক নেতা ও পঞ্চম প্রধানমন্ত্রী', noteEn: 'Champion of Indian farmers' },
    { order: 6, en: 'Rajiv Gandhi', bn: 'রাজীব গান্ধী', hi: 'राजीव गांधी', tenure: '1984–1989', noteBn: 'কনিষ্ঠতম প্রধানমন্ত্রী (৪০ বছর)', noteEn: 'Youngest PM of India (age 40)' },
    { order: 7, en: 'V. P. Singh', bn: 'ভি. পি. সিং', hi: 'वी. पी. सिंह', tenure: '1989–1990', noteBn: 'মণ্ডল কমিশন বাস্তবায়ন', noteEn: 'Implemented Mandal Commission' },
    { order: 8, en: 'Chandra Shekhar', bn: 'চন্দ্র শেখর', hi: 'चंद्र शेखर', tenure: '1990–1991', noteBn: 'অষ্টম প্রধানমন্ত্রী', noteEn: '8th Prime Minister of India' },
    { order: 9, en: 'P. V. Narasimha Rao', bn: 'পি. ভি. নরসিংহ রাও', hi: 'पी. वी. नरसिम्हा राव', tenure: '1991–1996', noteBn: '১৯৯১ সালের অর্থনৈতিক সংস্কারের জনক', noteEn: '1991 economic reforms pioneer' },
    { order: 10, en: 'Atal Bihari Vajpayee', bn: 'অটল বিহারী বাজপেয়ী', hi: 'अटल बिहारी वाजपेयी', tenure: '1996, 1998–2004', noteBn: 'পোখরান-২ ও সুশাসন দিবস', noteEn: 'Pokhran-II & Good Governance Day' },
    { order: 11, en: 'H. D. Deve Gowda', bn: 'এইচ. ডি. দেবেগৌড়া', hi: 'एच. डी. देवगौड़ा', tenure: '1996–1997', noteBn: 'কর্ণাটকের প্রাক্তন মুখ্যমন্ত্রী ও PM', noteEn: '11th Prime Minister of India' },
    { order: 12, en: 'I. K. Gujral', bn: 'আই. কে. গুজরাল', hi: 'आई. के. गुजराल', tenure: '1997–1998', noteBn: 'গুজরাল ডকট্রিন খ্যাত', noteEn: 'Known for Gujral Doctrine' },
    { order: 13, en: 'Dr. Manmohan Singh', bn: 'ড. মনমোহন সিং', hi: 'डॉ. मनमोहन सिंह', tenure: '2004–2014', noteBn: 'বিশিষ্ট অর্থনীতিবিদ ও ২ মেয়াদের PM', noteEn: 'Economist & 2-term PM' },
    { order: 14, en: 'Narendra Modi', bn: 'নরেন্দ্র মোদি', hi: 'नरेंद्र मोदी', tenure: '2014–Present', noteBn: 'টানা তৃতীয় মেয়াদে ভারতের প্রধানমন্ত্রী', noteEn: 'PM serving consecutive terms since 2014' }
  ];

  const CMS_WB_IN = [
    { en: 'Dr. Bidhan Chandra Roy', bn: 'ড. বিধানচন্দ্র রায়', hi: 'डॉ. बिधान चंद्र राय', stateBn: 'পশ্চিমবঙ্গ', tenure: '1948–1962', noteBn: 'আধুনিক পশ্চিমবঙ্গের রূপকার; চিকিৎসক দিবস' },
    { en: 'Jyoti Basu', bn: 'জ্যোতি বসু', hi: 'ज्योति बसु', stateBn: 'পশ্চিমবঙ্গ', tenure: '1977–2000', noteBn: '২৩ বছর পশ্চিমবঙ্গের মুখ্যমন্ত্রী ছিলেন' },
    { en: 'Buddhadeb Bhattacharjee', bn: 'বুদ্ধদেব ভট্টাচার্য', hi: 'बुद्धदेव भट्टाचार्य', stateBn: 'পশ্চিমবঙ্গ', tenure: '2000–2011', noteBn: 'পশ্চিমবঙ্গের প্রাক্তন মুখ্যমন্ত্রী' },
    { en: 'Mamata Banerjee', bn: 'মমতা বন্দ্যোপাধ্যায়', hi: 'ममता बनर्जी', stateBn: 'পশ্চিমবঙ্গ', tenure: '2011–2026', noteBn: 'পশ্চিমবঙ্গের প্রথম মহিলা ও প্রাক্তন মুখ্যমন্ত্রী' },
    { en: 'Govind Ballabh Pant', bn: 'গোবিন্দ বল্লভ পন্ত', hi: 'गोविंद बल्लभ पंत', stateBn: 'উত্তরপ্রদেশ', tenure: '1950–1954', noteBn: 'উত্তরপ্রদেশের প্রথম মুখ্যমন্ত্রী' },
    { en: 'C. N. Annadurai', bn: 'সি. এন. আন্নাদুরাই', hi: 'सी. एन. अन्नादुरै', stateBn: 'তামিলনাড়ু', tenure: '1967–1969', noteBn: 'মাদ্রাজের নাম তামিলনাড়ু করেন' }
  ];

  const WORLD_LEADERS = [
    { en: 'George Washington', bn: 'জর্জ ওয়াশিংটন', hi: 'जॉर्ज वाशिंगटन', country: 'USA', tenure: '1789–1797', noteBn: 'আমেরিকার প্রথম রাষ্ট্রপতি' },
    { en: 'Abraham Lincoln', bn: 'আব্রাহাম লিংকন', hi: 'अब्राहम लिंकन', country: 'USA', tenure: '1861–1865', noteBn: 'আমেরিকার ১৬তম রাষ্ট্রপতি' },
    { en: 'Franklin D. Roosevelt', bn: 'ফ্র্যাঙ্কলিন ডি. রুজভেল্ট', hi: 'फ्रैंकलिन डी. रूजवेल्ट', country: 'USA', tenure: '1933–1945', noteBn: 'চার মেয়াদে নির্বাচিত মার্কিন রাষ্ট্রপতি' },
    { en: 'Barack Obama', bn: 'বারাক ওবামা', hi: 'बराक ओबामा', country: 'USA', tenure: '2009–2017', noteBn: 'আমেরিকার প্রথম কৃষ্ণাঙ্গ রাষ্ট্রপতি' },
    { en: 'Winston Churchill', bn: 'উইনস্টন চার্চিল', hi: 'विंस्टन चर्चिल', country: 'UK', tenure: '1940–1945, 1951–1955', noteBn: 'দ্বিতীয় বিশ্বযুদ্ধকালীন ব্রিটিশ প্রধানমন্ত্রী' },
    { en: 'Margaret Thatcher', bn: 'মার্গারেট থ্যাচার', hi: 'मार्गरेट थैचर', country: 'UK', tenure: '1979–1990', noteBn: 'যুক্তরাজ্যের প্রথম মহিলা প্রধানমন্ত্রী' },
    { en: 'Nelson Mandela', bn: 'নেলসন ম্যান্ডেলা', hi: 'नेल्सन मंडेला', country: 'South Africa', tenure: '1994–1999', noteBn: 'দক্ষিণ আফ্রিকার প্রথম কৃষ্ণাঙ্গ রাষ্ট্রপতি' },
    { en: 'Sheikh Mujibur Rahman', bn: 'শেখ মুজিবুর রহমান', hi: 'शेख मुजीबुर रहमान', country: 'Bangladesh', tenure: '1971–1975', noteBn: 'বাংলাদেশের জাতির পিতা' },
    { en: 'Emmanuel Macron', bn: 'ইমানুয়েল ম্যাক্রোঁ', hi: 'इमैनुएल मैक्रों', country: 'France', tenure: '2017–Present', noteBn: 'ফ্রান্সের রাষ্ট্রপতি' },
    { en: 'Shinzo Abe', bn: 'শিনজো আবে', hi: 'शिंजो आबे', country: 'Japan', tenure: '2006–2007, 2012–2020', noteBn: 'জাপানের দীর্ঘমেয়াদী প্রধানমন্ত্রী' }
  ];

  function pickOthers(list, selfEn, field, count = 3) {
    const out = [];
    for (const item of list) {
      if (item.en !== selfEn && !out.includes(item[field])) out.push(item[field]);
      if (out.length >= count) break;
    }
    return out;
  }

  function makeQ(id, qEn, qBn, qHi, corrEn, corrBn, corrHi, dEn, dBn, dHi, expBn, expEn) {
    const hash = id.split('').reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);
    const ans = hash % 4;
    const optsEn = dEn.slice(0, 3); optsEn.splice(ans, 0, corrEn);
    const optsBn = dBn.slice(0, 3); optsBn.splice(ans, 0, corrBn);
    const optsHi = dHi.slice(0, 3); optsHi.splice(ans, 0, corrHi);
    return {
      id,
      q: qEn, q_bn: qBn, q_hi: qHi,
      options: optsEn, options_bn: optsBn, options_hi: optsHi,
      answer: ans,
      exp: expEn, exp_bn: expBn, exp_hi: expBn
    };
  }

  function buildAllQuestions() {
    const qs = [];
    // 1. Presidents tenure & order questions (30 unique questions)
    PRESIDENTS_IN.forEach((p, i) => {
      const otherT = pickOthers(PRESIDENTS_IN, p.en, 'tenure', 3);
      qs.push(makeQ(
        `ld_pt_${i}`,
        `What was the tenure of President ${p.en}?`,
        `ভারতের রাষ্ট্রপতি ${p.bn}-এর কার্যকাল কত ছিল?`,
        `राष्ट्रपति ${p.hi} का कार्यकाल कब था?`,
        p.tenure, p.tenure, p.tenure,
        otherT, otherT, otherT,
        `${p.bn} ভারতের ${p.order}তম রাষ্ট্রপতি (${p.tenure}) — ${p.noteBn}।`,
        `${p.en} served as the #${p.order} President of India (${p.tenure}).`
      ));
      const dEn = pickOthers(PRESIDENTS_IN, p.en, 'en', 3);
      const dBn = pickOthers(PRESIDENTS_IN, p.en, 'bn', 3);
      const dHi = pickOthers(PRESIDENTS_IN, p.en, 'hi', 3);
      qs.push(makeQ(
        `ld_po_${i}`,
        `Who served as the #${p.order} President of India (${p.tenure})?`,
        `ভারতের ${p.order}তম রাষ্ট্রপতি (${p.tenure}) কে ছিলেন?`,
        `भारत के ${p.order}वें राष्ट्रपति (${p.tenure}) कौन थे?`,
        p.en, p.bn, p.hi,
        dEn, dBn, dHi,
        `${p.bn} (${p.tenure}) — ${p.noteBn}।`,
        `${p.en} (${p.tenure}) — ${p.noteEn}.`
      ));
    });

    // 2. Prime Ministers tenure & order questions (28 unique questions)
    PMS_IN.forEach((p, i) => {
      const otherT = pickOthers(PMS_IN, p.en, 'tenure', 3);
      qs.push(makeQ(
        `ld_mt_${i}`,
        `What was the tenure of Prime Minister ${p.en}?`,
        `ভারতের প্রধানমন্ত্রী ${p.bn}-এর কার্যকাল কত ছিল?`,
        `प्रधानमंत्री ${p.hi} का कार्यकाल कब था?`,
        p.tenure, p.tenure, p.tenure,
        otherT, otherT, otherT,
        `${p.bn} (${p.tenure}) — ${p.noteBn}।`,
        `${p.en} (${p.tenure}) — ${p.noteEn}.`
      ));
      const dEn = pickOthers(PMS_IN, p.en, 'en', 3);
      const dBn = pickOthers(PMS_IN, p.en, 'bn', 3);
      const dHi = pickOthers(PMS_IN, p.en, 'hi', 3);
      qs.push(makeQ(
        `ld_mo_${i}`,
        `Who served as Prime Minister of India during ${p.tenure}?`,
        `${p.tenure} সময়ে ভারতের প্রধানমন্ত্রী কে ছিলেন?`,
        `${p.tenure} के दौरान भारत के प्रधानमंत्री कौन थे?`,
        p.en, p.bn, p.hi,
        dEn, dBn, dHi,
        `${p.bn}: ${p.noteBn}।`,
        `${p.en}: ${p.noteEn}.`
      ));
    });

    // 3. Chief Ministers questions (12 unique questions)
    CMS_WB_IN.forEach((cm, i) => {
      const otherT = pickOthers(CMS_WB_IN, cm.en, 'tenure', 3);
      qs.push(makeQ(
        `ld_ct_${i}`,
        `What was Chief Minister ${cm.en}'s tenure?`,
        `মুখ্যমন্ত্রী ${cm.bn} (${cm.stateBn})-এর শাসনকাল কত ছিল?`,
        `मुख्यमंत्री ${cm.hi} का कार्यकाल कब था?`,
        cm.tenure, cm.tenure, cm.tenure,
        otherT, otherT, otherT,
        `${cm.bn}: ${cm.noteBn}।`,
        `${cm.en} (${cm.tenure}).`
      ));
      const dEn = pickOthers(CMS_WB_IN, cm.en, 'en', 3);
      const dBn = pickOthers(CMS_WB_IN, cm.en, 'bn', 3);
      const dHi = pickOthers(CMS_WB_IN, cm.en, 'hi', 3);
      qs.push(makeQ(
        `ld_cn_${i}`,
        `Who served as Chief Minister during ${cm.tenure} (${cm.stateBn})?`,
        `${cm.stateBn}-এ ${cm.tenure} সময়ে মুখ্যমন্ত্রী কে ছিলেন?`,
        `${cm.tenure} में मुख्यमंत्री कौन थे?`,
        cm.en, cm.bn, cm.hi,
        dEn, dBn, dHi,
        `${cm.bn}: ${cm.noteBn}।`,
        `${cm.en} (${cm.tenure}).`
      ));
    });

    // 4. World Leaders questions (20 unique questions)
    WORLD_LEADERS.forEach((w, i) => {
      const otherT = pickOthers(WORLD_LEADERS, w.en, 'tenure', 3);
      qs.push(makeQ(
        `ld_wt_${i}`,
        `What was the tenure of ${w.en} (${w.country})?`,
        `${w.bn} (${w.country})-এর শাসনকাল কত ছিল?`,
        `${w.hi} (${w.country}) का कार्यकाल कब था?`,
        w.tenure, w.tenure, w.tenure,
        otherT, otherT, otherT,
        `${w.bn} (${w.tenure}) — ${w.noteBn}।`,
        `${w.en} served from ${w.tenure} in ${w.country}.`
      ));
      const dEn = pickOthers(WORLD_LEADERS, w.en, 'en', 3);
      const dBn = pickOthers(WORLD_LEADERS, w.en, 'bn', 3);
      const dHi = pickOthers(WORLD_LEADERS, w.en, 'hi', 3);
      qs.push(makeQ(
        `ld_wn_${i}`,
        `Which leader led ${w.country} during ${w.tenure}?`,
        `${w.tenure} সময়ে ${w.country}-এর নেতৃত্বে কে ছিলেন?`,
        `${w.tenure} के दौरान ${w.country} के नेता कौन थे?`,
        w.en, w.bn, w.hi,
        dEn, dBn, dHi,
        `${w.bn} — ${w.noteBn}।`,
        `${w.en} led ${w.country} (${w.tenure}).`
      ));
    });

    // 5. Key Historical Leadership Facts (16 extra curated questions = 106 total!)
    const facts = [
      ['ld_f01', 'Who was the first woman President of India?', 'ভারতের প্রথম মহিলা রাষ্ট্রপতি কে ছিলেন?', 'भारत की पहली महिला राष्ट्रपति कौन थीं?', 'Pratibha Patil', 'প্রতিভা পাতিল', 'प्रतिभा पाटिल', ['Indira Gandhi', 'Droupadi Murmu', 'Sarojini Naidu'], ['ইন্দিরা গান্ধী', 'দ্রৌপদী মুর্মু', 'সরোজিনী নাইডু'], ['इंदिरा गांधी', 'द्रौपदी मुर्मू', 'सरोजिनी नायडू'], 'প্রতিভা পাতিল ২০০৭–২০১২ পর্যন্ত ভারতের ১২তম রাষ্ট্রপতি ছিলেন।', 'Pratibha Patil served from 2007 to 2012.'],
      ['ld_f02', 'Who was the first woman Prime Minister of India?', 'ভারতের প্রথম মহিলা প্রধানমন্ত্রী কে ছিলেন?', 'भारत की पहली महिला प्रधानमंत्री कौन थीं?', 'Indira Gandhi', 'ইন্দিরা গান্ধী', 'इंदिरा गांधी', ['Pratibha Patil', 'Sucheta Kripalani', 'Sarojini Naidu'], ['প্রতিভা পাতিল', 'সুচেতা কৃপালিনী', 'সরোজিনী নাইডু'], ['प्रतिभा पाटिल', 'सुचेता कृपलानी', 'सरोजिनी नायडू'], 'ইন্দিরা গান্ধী ১৯৬৬–১৯৭৭ এবং ১৯৮০–১৯৮৪ সালে প্রধানমন্ত্রী ছিলেন।', 'Indira Gandhi served in 1966–1977 and 1980–1984.'],
      ['ld_f03', 'Who was the youngest Prime Minister of India?', 'ভারতের কনিষ্ঠতম প্রধানমন্ত্রী কে ছিলেন?', 'भारत के सबसे युवा प्रधानमंत्री कौन थे?', 'Rajiv Gandhi', 'রাজীব গান্ধী', 'राजीव गांधी', ['Jawaharlal Nehru', 'Narendra Modi', 'Lal Bahadur Shastri'], ['জওহরলাল নেহরু', 'নরেন্দ্র মোদি', 'লাল বাহাদুর শাস্ত্রী'], ['जवाहरलाल नेहरू', 'नरेंद्र मोदी', 'लाल बहादुर शास्त्री'], 'রাজীব গান্ধী মাত্র ৪০ বছর বয়সে ১৯৮৪ সালে প্রধানমন্ত্রী হন।', 'Rajiv Gandhi became PM at age 40 in 1984.'],
      ['ld_f04', 'Who was the first tribal woman President of India?', 'ভারতের প্রথম আদিবাসী মহিলা রাষ্ট্রপতি কে?', 'भारत की पहली आदिवासी महिला राष्ट्रपति कौन हैं?', 'Droupadi Murmu', 'দ্রৌপদী মুর্মু', 'द्रौपदी मुर्मू', ['Pratibha Patil', 'Indira Gandhi', 'Mamata Banerjee'], ['প্রতিভা পাতিল', 'ইন্দিরা গান্ধী', 'মমতা বন্দ্যোপাধ্যায়'], ['प्रतिभा पाटिल', 'इंदिरा गांधी', 'ममता बनर्जी'], 'দ্রৌপদী মুর্মু ২০২২ সালের জুলাই মাসে ১৫তম রাষ্ট্রপতি হিসেবে শপথ নেন।', 'Droupadi Murmu took office in July 2022.'],
      ['ld_f05', 'Who was the only Indian President elected unopposed?', 'কোন ভারতীয় রাষ্ট্রপতি বিনা প্রতিদ্বন্দ্বিতায় নির্বাচিত হন?', 'कौन से राष्ट्रपति निर्विरोध चुने गए थे?', 'Neelam Sanjiva Reddy', 'নীলম সঞ্জীব রেড্ডি', 'नीलम संजीव रेड्डी', ['V. V. Giri', 'Zakir Husain', 'Pranab Mukherjee'], ['ভি. ভি. গিরি', 'জাকির হোসেন', 'প্রণব মুখোপাধ্যায়'], ['वी. वी. गिरि', 'ज़ाकिर हुसैन', 'प्रणब मुखर्जी'], 'নীলম সঞ্জীব রেড্ডি ১৯৭৭–১৯৮২ পর্যন্ত ৬ষ্ঠ রাষ্ট্রপতি ছিলেন।', 'Neelam Sanjiva Reddy served 1977–1982.'],
      ['ld_f06', 'Who gave the slogan “Jai Jawan, Jai Kisan”?', '“জয় জওয়ান, জয় কিষাণ” স্লোগানটি কে দিয়েছিলেন?', '“जय जवान, जय किसान” का नारा किसने दिया?', 'Lal Bahadur Shastri', 'লাল বাহাদুর শাস্ত্রী', 'लाल बहादुर शास्त्री', ['Jawaharlal Nehru', 'Atal Bihari Vajpayee', 'Indira Gandhi'], ['জওহরলাল নেহরু', 'অটল বিহারী বাজপেয়ী', 'ইন্দিরা গান্ধী'], ['जवाहरलाल नेहरू', 'अटल बिहारी वाजपेयी', 'इंदिरा गांधी'], '১৯৬৫ সালে লাল বাহাদুর শাস্ত্রী এই স্লোগান দেন।', 'Lal Bahadur Shastri coined it in 1965.'],
      ['ld_f07', 'Who served as West Bengal CM for the longest tenure (23 years)?', 'পশ্চিমবঙ্গে দীর্ঘতম সময় (২৩ বছর) মুখ্যমন্ত্রী কে ছিলেন?', 'पश्चिम बंगाल के सबसे लंबे समय तक मुख्यमंत्री कौन रहे?', 'Jyoti Basu', 'জ্যোতি বসু', 'ज्योति बसु', ['Bidhan Chandra Roy', 'Mamata Banerjee', 'Prafulla Sen'], ['বিধানচন্দ্র রায়', 'মমতা বন্দ্যোপাধ্যায়', 'প্রফুল্ল সেন'], ['बिधान चंद्र राय', 'ममता बनर्जी', 'प्रफुल्ल सेन'], 'জ্যোতি বসু ১৯৭৭ থেকে ২০০০ সাল পর্যন্ত মুখ্যমন্ত্রী ছিলেন।', 'Jyoti Basu served from 1977 to 2000.'],
      ['ld_f08', 'Who was the first non-Congress Prime Minister of India?', 'ভারতের প্রথম অ-কংগ্রেসি প্রধানমন্ত্রী কে ছিলেন?', 'भारत के पहले गैर-कांग्रेसी प्रधानमंत्री कौन थे?', 'Morarji Desai', 'মোরারজি দেশাই', 'मोरारजी देसाई', ['Charan Singh', 'V. P. Singh', 'Atal Bihari Vajpayee'], ['চরণ সিং', 'ভি. পি. সিং', 'অটল বিহারী বাজপেয়ী'], ['चरण सिंह', 'वी. पी. सिंह', 'अटल बिहारी वाजपेयी'], 'মোরারজি দেশাই ১৯৭৭ সালে জনতা পার্টির হয়ে প্রধানমন্ত্রী হন।', 'Morarji Desai became PM in 1977.'],
      ['ld_f09', 'Whose birthday is celebrated as Doctors’ Day in West Bengal & India?', 'কার জন্মদিন ভারতে চিকিৎসক দিবস (Doctors’ Day) হিসেবে পালিত হয়?', 'किसके जन्मदिन को राष्ट्रीय चिकित्सक दिवस मनाया जाता है?', 'Dr. Bidhan Chandra Roy', 'ড. বিধানচন্দ্র রায়', 'डॉ. बिधान चंद्र राय', ['Dr. Rajendra Prasad', 'Dr. Zakir Husain', 'Dr. C. V. Raman'], ['ড. রাজেন্দ্র প্রসাদ', 'ড. জাকির হোসেন', 'ড. সি. ভি. রমন'], ['डॉ. राजेंद्र प्रसाद', 'डॉ. ज़ाकिर हुसैन', 'डॉ. सी. वी. रमन'], '১ জুলাই ড. বিধানচন্দ্র রায়ের জন্ম ও প্রয়াণ দিবস।', '1 July honors Dr. Bidhan Chandra Roy.'],
      ['ld_f10', 'Who pioneered India’s 1991 economic liberalization?', '১৯৯১ সালের ভারতের অর্থনৈতিক সংস্কারের রূপকার কে ছিলেন?', '1991 के आर्थिक सुधारों के समय प्रधानमंत्री कौन थे?', 'P. V. Narasimha Rao', 'পি. ভি. নরসিংহ রাও', 'पी. वी. नरसिम्हा राव', ['Rajiv Gandhi', 'V. P. Singh', 'Deve Gowda'], ['রাজীব গান্ধী', 'ভি. পি. সিং', 'দেবেগৌড়া'], ['राजीव गांधी', 'वी. पी. सिंह', 'देवगौड़ा'], 'প্রধানমন্ত্রী নরসিংহ রাও ও অর্থমন্ত্রী ড. মনমোহন সিং সংস্কার আনেন।', 'PM Narasimha Rao led the 1991 reforms with Dr. Manmohan Singh.'],
      ['ld_f11', 'Who was the 1st President of the United States?', 'আমেরিকার প্রথম রাষ্ট্রপতি কে ছিলেন?', 'अमेरिका के पहले राष्ट्रपति कौन थे?', 'George Washington', 'জর্জ ওয়াশিংটন', 'जॉर्ज वाशिंगटन', ['Abraham Lincoln', 'Thomas Jefferson', 'John Adams'], ['আব্রাহাম লিংকন', 'টমাস জেফারসন', 'জন অ্যাডামস'], ['अब्राहम लिंकन', 'थॉमस जेफरसन', 'जॉन एडम्स'], 'জর্জ ওয়াশিংটন ১৭৮৯–১৭৯৭ পর্যন্ত আমেরিকার রাষ্ট্রপতি ছিলেন।', 'George Washington served 1789–1797.'],
      ['ld_f12', 'Who is honored on Teachers’ Day (5 September) in India?', '৫ সেপ্টেম্বর শিক্ষক দিবস কার জন্মদিনে পালিত হয়?', '5 सितंबर शिक्षक दिवस किसकी याद में मनाया जाता है?', 'Dr. S. Radhakrishnan', 'ড. সর্বপল্লী রাধাকৃষ্ণণ', 'डॉ. सर्वपल्ली राधाकृष्णन', ['Dr. Rajendra Prasad', 'Dr. Abdul Kalam', 'Swami Vivekananda'], ['ড. রাজেন্দ্র প্রসাদ', 'ড. আব্দুল কালাম', 'স্বামী বিবেকানন্দ'], ['डॉ. राजेंद्र प्रसाद', 'डॉ. अब्दुल कलाम', 'स्वामी विवेकानंद'], 'তিনি ছিলেন ভারতের প্রথম উপ-রাষ্ট্রপতি ও দ্বিতীয় রাষ্ট্রপতি।', 'He was India’s 1st Vice President & 2nd President.'],
      ['ld_f13', 'Who was known as the “Missile Man” and “People’s President”?', '“মিসাইল ম্যান” ও “পিপলস প্রেসিডেন্ট” নামে কে পরিচিত?', '“मिसाइल मैन” और “जनता के राष्ट्रपति” किसे कहा जाता है?', 'Dr. A. P. J. Abdul Kalam', 'ড. এ. পি. জে. আব্দুল কালাম', 'डॉ. ए. पी. जे. अब्दुल कलाम', ['Vikram Sarabhai', 'Homi Bhabha', 'Pranab Mukherjee'], ['বিক্রম সারাভাই', 'হোমি ভাবা', 'প্রণব মুখোপাধ্যায়'], ['विक्रम साराभाई', 'होमी भाभा', 'प्रणब मुखर्जी'], 'তিনি ২০০২–২০০৭ সাল পর্যন্ত ভারতের ১১তম রাষ্ট্রপতি ছিলেন।', 'Dr. Kalam served as 11th President (2002–2007).'],
      ['ld_f14', 'Who was the only US President elected four times?', 'কোন মার্কিন রাষ্ট্রপতি চারবার নির্বাচিত হয়েছিলেন?', 'चार बार चुने जाने वाले एकमात्र अमेरिकी राष्ट्रपति कौन थे?', 'Franklin D. Roosevelt', 'ফ্র্যাঙ্কলিন ডি. রুজভেল্ট', 'फ्रैंकलिन डी. रूजवेल्ट', ['Abraham Lincoln', 'Barack Obama', 'Woodrow Wilson'], ['আব্রাহাম লিংকন', 'বারাক ওবামা', 'উড্রো উইলসন'], ['अब्राहम लिंकन', 'बराक ओबामा', 'वुडरो विल्सन'], 'রুজভেল্ট ১৯৩৩–১৯৪৫ পর্যন্ত টানা চার মেয়াদে ছিলেন।', 'FDR served from 1933 until 1945.'],
      ['ld_f15', 'Who was the first female Chief Minister of West Bengal?', 'পশ্চিমবঙ্গের প্রথম মহিলা মুখ্যমন্ত্রী কে?', 'पश्चिम बंगाल की पहली महिला मुख्यमंत्री कौन हैं?', 'Mamata Banerjee', 'মমতা বন্দ্যোপাধ্যায়', 'ममता बनर्जी', ['Sarojini Naidu', 'Sucheta Kripalani', 'Indira Gandhi'], ['সরোজিনী নাইডু', 'সুচেতা কৃপালিনী', 'ইন্দিরা গান্ধী'], ['सरोजिनी नायडू', 'सुचेता कृपलानी', 'इंदिरा गांधी'], '২০১১ থেকে ২০২৬ সাল পর্যন্ত তিনি পশ্চিমবঙ্গের মুখ্যমন্ত্রী ছিলেন।', 'She served as West Bengal CM from 2011 to 2026.'],
      ['ld_f16', 'Who became the first Black President of South Africa in 1994?', '১৯৯৪ সালে দক্ষিণ আফ্রিকার প্রথম কৃষ্ণাঙ্গ রাষ্ট্রপতি কে হন?', '1994 में दक्षिण अफ्रीका के पहले अश्वेत राष्ट्रपति कौन बने?', 'Nelson Mandela', 'নেলসন ম্যান্ডেলা', 'नेल्सन मंडेला', ['Desmond Tutu', 'Thabo Mbeki', 'Jacob Zuma'], ['ডেসমন্ড টুটু', 'থাবো এমবেকি', 'জ্যাকব জুমা'], ['डेसमंड टूटू', 'थाबो मबेकी', 'जैकब ज़ूमा'], 'নেলসন ম্যান্ডেলা ১৯৯৪–১৯৯৯ পর্যন্ত রাষ্ট্রপতি ছিলেন।', 'Mandela served from 1994 to 1999.']
    ];
    facts.forEach((f) => qs.push(makeQ(f[0], f[1], f[2], f[3], f[4], f[5], f[6], f[7], f[8], f[9], f[10], f[11])));
    return qs;
  }

  const QUESTIONS = buildAllQuestions();

  function registerIntoGameData() {
    if (!root.GameData) return;
    if (Array.isArray(root.GameData.categories) && !root.GameData.categories.some((c) => c.id === CAT_ID)) {
      root.GameData.categories.unshift({
        id: CAT_ID,
        name: 'India & World Leaders',
        bn: 'ভারত ও বিশ্ব নেতৃত্ব (রাষ্ট্রপতি, প্রধানমন্ত্রী ও শাসনকাল)',
        hi: 'भारत और विश्व नेतृत्व (राष्ट्रपति, प्रधानमंत्री व कार्यकाल)',
        count: `${QUESTIONS.length}+`,
        color: 'from-amber-400 via-orange-500 to-indigo-700',
        icon: '🏛️'
      });
    }
    if (root.GameData.sampleQuestions) {
      root.GameData.sampleQuestions[CAT_ID] = QUESTIONS;
    }
  }

  let _tab = 'presidents';
  function setTab(tab) {
    _tab = tab;
    if (root.UIRenderer && root.Router && root.Router.currentScreen === 'levels') {
      root.UIRenderer.renderScreen('levels', { categoryId: CAT_ID });
    }
  }

  function renderTimeline(lang = 'bn') {
    const list = _tab === 'pms' ? PMS_IN : _tab === 'cms' ? CMS_WB_IN : _tab === 'world' ? WORLD_LEADERS : PRESIDENTS_IN;
    return `
      <div class="glossy-3d-card rounded-2xl p-3 border border-amber-300/40 mb-3 space-y-2.5">
        <div class="text-xs font-black text-amber-200 flex items-center justify-between">
          <span>📜 ${lang === 'bn' ? 'অধ্যয়ন ও শাসনকাল টাইমলাইন' : 'Study & Tenure Timeline'}</span>
          <span class="text-[10px] text-cyan-200">${QUESTIONS.length} Qs</span>
        </div>
        <div class="grid grid-cols-4 gap-1">
          ${[['presidents','রাষ্ট্রপতি'],['pms','প্রধানমন্ত্রী'],['cms','মুখ্যমন্ত্রী'],['world','বিশ্ব']].map(([k,l]) => `<button type="button" onclick="LeadersQuizData.setTab('${k}')" class="py-1.5 rounded-xl text-[10px] font-black border ${_tab === k ? 'bg-amber-400 text-slate-950 border-white' : 'bg-white/10 text-indigo-100 border-white/15'}">${l}</button>`).join('')}
        </div>
        <div class="max-h-[190px] overflow-y-auto no-scrollbar space-y-1.5 pr-1">
          ${list.map((item) => {
            const nm = lang === 'bn' ? item.bn : lang === 'hi' ? item.hi : item.en;
            const sub = item.noteBn || item.noteEn || '';
            return `
              <div class="rounded-xl px-2.5 py-2 bg-slate-950/60 border border-white/10 flex items-center justify-between gap-2">
                <div class="min-w-0">
                  <div class="text-[11px] font-black text-white truncate">${item.order ? `${item.order}. ` : ''}${esc(nm)}</div>
                  <div class="text-[9.5px] text-indigo-200/85 truncate">${esc(sub)}</div>
                </div>
                <span class="text-[10px] font-mono font-bold text-amber-300 shrink-0 whitespace-nowrap">${esc(item.tenure)}</span>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;
  }

  registerIntoGameData();

  root.LeadersQuizData = {
    CAT_ID,
    PRESIDENTS_IN,
    PMS_IN,
    CMS_WB_IN,
    WORLD_LEADERS,
    QUESTIONS,
    registerIntoGameData,
    setTab,
    renderTimeline
  };
})(window);
