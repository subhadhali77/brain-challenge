/**
 * Brain Challenge v2.5.0 — Dedicated Standalone "খেলাধুলা ও স্পোর্টস (Sports & Athletes)"
 * - Expanded to 62 real athletes across Cricket, Football, Olympics, Hockey, Badminton, Tennis, Chess & Kabaddi
 * - Fisher-Yates zero-repeat shuffled deck queue for Photo Quiz (never repeats until 100% asked)
 * - Authentic HD real photographs from Wikipedia REST API with clean SVG initials fallback on error
 */
(function (root) {
  'use strict';

  const CACHE_KEY = 'bc_sports_photos_v25';
  let _cache = {};
  try { _cache = JSON.parse(localStorage.getItem(CACHE_KEY) || '{}') || {}; } catch (e) { _cache = {}; }

  const ATHLETES = [
    // Cricket (14)
    { id: 'sg', name: 'Sunil Gavaskar', bn: 'সুনীল গাভাস্কার', sport: 'Cricket', wiki: 'Sunil_Gavaskar', high: '236*', total: '10,122 Test Runs', trophies: '1983 World Cup' },
    { id: 'st', name: 'Sachin Tendulkar', bn: 'শচীন তেন্ডুলকর', sport: 'Cricket', wiki: 'Sachin_Tendulkar', high: '200* ODI / 248* Test', total: '34,357 Intl Runs (100 Centuries)', trophies: '2011 World Cup, Bharat Ratna' },
    { id: 'msd', name: 'MS Dhoni', bn: 'এম. এস. ধোনি', sport: 'Cricket', wiki: 'MS_Dhoni', high: '183* ODI / 224 Test', total: '17,266 Intl Runs', trophies: 'T20 WC 2007, ODI WC 2011, CT 2013' },
    { id: 'vk', name: 'Virat Kohli', bn: 'বিরাট কোহলি', sport: 'Cricket', wiki: 'Virat_Kohli', high: '183 ODI / 254* Test', total: '27,000+ Intl Runs (50 ODI 100s)', trophies: 'ODI WC 2011, T20 WC 2024' },
    { id: 'rs', name: 'Rohit Sharma', bn: 'রোহিত শর্মা', sport: 'Cricket', wiki: 'Rohit_Sharma', high: '264 ODI (World Record)', total: '19,000+ Intl Runs', trophies: 'T20 WC 2007 & 2024, CT 2013' },
    { id: 'kd', name: 'Kapil Dev', bn: 'কপিল দেব', sport: 'Cricket', wiki: 'Kapil_Dev', high: '175* ODI', total: '434 Test Wkts · 5,248 Runs', trophies: '1983 World Cup Captain' },
    { id: 'sgg', name: 'Sourav Ganguly', bn: 'সৌরভ গাঙ্গুলি', sport: 'Cricket', wiki: 'Sourav_Ganguly', high: '183 ODI / 239 Test', total: '18,575 Intl Runs', trophies: '2002 Champions Trophy' },
    { id: 'jb', name: 'Jasprit Bumrah', bn: 'জসপ্রীত বুমরাহ', sport: 'Cricket', wiki: 'Jasprit_Bumrah', high: '6/19 ODI', total: '400+ Intl Wickets', trophies: 'T20 WC 2024 Player of Tournament' },
    { id: 'sky', name: 'Suryakumar Yadav', bn: 'সূর্যকুমার যাদব', sport: 'Cricket', wiki: 'Suryakumar_Yadav', high: '117 T20I', total: '4 T20I Centuries', trophies: 'T20 WC 2024 · India T20I Captain' },
    { id: 'shg', name: 'Shubman Gill', bn: 'শুভমন গিল', sport: 'Cricket', wiki: 'Shubman_Gill', high: '208 ODI', total: 'Fastest 2000 ODI Runs', trophies: 'U-19 World Cup 2018' },
    { id: 'rd', name: 'Rahul Dravid', bn: 'রাহুল দ্রাবিড়', sport: 'Cricket', wiki: 'Rahul_Dravid', high: '270 Test', total: '24,208 Intl Runs (The Wall)', trophies: '2024 T20 WC Winning Coach' },
    { id: 'ak', name: 'Anil Kumble', bn: 'অনিল কুম্বলে', sport: 'Cricket', wiki: 'Anil_Kumble', high: '10/74 Test Innings', total: '619 Test Wickets', trophies: 'India Highest Test Wkt-Taker' },
    { id: 'sm', name: 'Smriti Mandhana', bn: 'স্মৃতি মান্ধানা', sport: 'Cricket', wiki: 'Smriti_Mandhana', high: '136 ODI', total: '7,000+ Intl Runs', trophies: 'ICC Women’s Cricketer of the Year' },
    { id: 'hk', name: 'Harmanpreet Kaur', bn: 'হরমনপ্রীত কৌর', sport: 'Cricket', wiki: 'Harmanpreet_Kaur', high: '171* ODI WC Semi', total: 'India Women’s Captain', trophies: 'Asian Games Gold 2023' },

    // Football (15)
    { id: 'sc', name: 'Sunil Chhetri', bn: 'সুনীল ছেত্রী', sport: 'Football', wiki: 'Sunil_Chhetri', high: '94 Intl Goals', total: '151 Intl Caps', trophies: '4× SAFF Championship' },
    { id: 'lm', name: 'Lionel Messi', bn: 'লিওনেল মেসি', sport: 'Football', wiki: 'Lionel_Messi', high: '91 Goals in 2012', total: '850+ Career Goals', trophies: '2022 World Cup, 8× Ballon d’Or' },
    { id: 'cr7', name: 'Cristiano Ronaldo', bn: 'ক্রিস্টিয়ানো রোনালদো', sport: 'Football', wiki: 'Cristiano_Ronaldo', high: '900+ Career Goals', total: '130+ Intl Goals', trophies: 'Euro 2016, 5× Ballon d’Or' },
    { id: 'pele', name: 'Pelé', bn: 'পেলে', sport: 'Football', wiki: 'Pel%C3%A9', high: '3× FIFA World Cup', total: '1,279 Goals (inc. friendlies)', trophies: '1958, 1962, 1970 World Cups' },
    { id: 'dm', name: 'Diego Maradona', bn: 'দিয়েগো মারাদোনা', sport: 'Football', wiki: 'Diego_Maradona', high: '1986 Golden Ball', total: '34 Intl Goals for Argentina', trophies: '1986 World Cup' },
    { id: 'km', name: 'Kylian Mbappé', bn: 'কিলিয়ান এমবাপ্পে', sport: 'Football', wiki: 'Kylian_Mbapp%C3%A9', high: 'WC Final Hat-trick', total: '2022 Golden Boot', trophies: '2018 FIFA World Cup' },
    { id: 'nj', name: 'Neymar Jr', bn: 'নেইমার জুনিয়র', sport: 'Football', wiki: 'Neymar', high: '79 Brazil Goals', total: 'Brazil Top Scorer', trophies: 'Olympic Gold 2016, UCL 2015' },
    { id: 'eh', name: 'Erling Haaland', bn: 'আর্লিং হালান্ড', sport: 'Football', wiki: 'Erling_Haaland', high: '36 PL Goals/Season', total: 'Man City Striker', trophies: '2023 UCL Treble' },
    { id: 'zz', name: 'Zinedine Zidane', bn: 'জিনেদিন জিদান', sport: 'Football', wiki: 'Zinedine_Zidane', high: '1998 WC Final Brace', total: 'Ballon d’Or 1998', trophies: '1998 World Cup, Euro 2000' },
    { id: 'bf', name: 'Bhaichung Bhutia', bn: 'বাইচুং ভুটিয়া', sport: 'Football', wiki: 'Bhaichung_Bhutia', high: '100+ India Caps', total: 'Sikkimese Sniper', trophies: 'Nehru Cup, SAFF Titles' },
    { id: 'gss', name: 'Gurpreet Singh Sandhu', bn: 'গুরপ্রীত সিং সান্ধু', sport: 'Football', wiki: 'Gurpreet_Singh_Sandhu', high: 'Arjuna Awardee', total: 'India Goalkeeper', trophies: 'SAFF, Intercontinental Cup' },
    { id: 'r9', name: 'Ronaldo Nazário', bn: 'রোনালদো নাজারিও', sport: 'Football', wiki: 'Ronaldo_(Brazilian_footballer)', high: '2× Ballon d’Or', total: '15 World Cup Goals', trophies: '1994 & 2002 World Cups' },
    { id: 'r10', name: 'Ronaldinho', bn: 'রোনালদিনহো', sport: 'Football', wiki: 'Ronaldinho', high: 'Ballon d’Or 2005', total: '97 Brazil Caps', trophies: '2002 World Cup, UCL 2006' },
    { id: 'lmo', name: 'Luka Modrić', bn: 'লুকা মদ্রিচ', sport: 'Football', wiki: 'Luka_Modri%C4%87', high: 'Ballon d’Or 2018', total: '180+ Croatia Caps', trophies: '6× Champions League' },
    { id: 'msal', name: 'Mohamed Salah', bn: 'মোহাম্মদ সালাহ', sport: 'Football', wiki: 'Mohamed_Salah', high: '3× PL Golden Boot', total: 'Egyptian King', trophies: 'UCL 2019, Premier League' },

    // Olympics (15)
    { id: 'nc', name: 'Neeraj Chopra', bn: 'নীরজ চোপড়া', sport: 'Olympics', wiki: 'Neeraj_Chopra', high: '89.94m Javelin', total: 'Olympic Gold & Silver', trophies: 'Tokyo Gold 2020, Paris Silver 2024' },
    { id: 'mb', name: 'Manu Bhaker', bn: 'মনু ভাকের', sport: 'Olympics', wiki: 'Manu_Bhaker', high: '2× Medals in 1 Games', total: '10m Air Pistol', trophies: 'Paris 2024 Dual Bronze' },
    { id: 'ab', name: 'Abhinav Bindra', bn: 'অভিনব বিন্দ্রা', sport: 'Olympics', wiki: 'Abhinav_Bindra', high: '1st Indiv. Gold', total: '10m Air Rifle', trophies: 'Beijing 2008 Gold' },
    { id: 'ub', name: 'Usain Bolt', bn: 'উসাইন বোল্ট', sport: 'Olympics', wiki: 'Usain_Bolt', high: '9.58s 100m WR', total: '8× Olympic Gold', trophies: '3× Olympic Sprint Triple' },
    { id: 'mp', name: 'Michael Phelps', bn: 'মাইকেল ফেলপস', sport: 'Olympics', wiki: 'Michael_Phelps', high: '28 Olympic Medals', total: '23 Gold Medals', trophies: 'Most Decorated Olympian' },
    { id: 'sb', name: 'Simone Biles', bn: 'সিমোন বাইলস', sport: 'Olympics', wiki: 'Simone_Biles', high: '11 Olympic Medals', total: '7 Gold in Gymnastics', trophies: '30 World Championship Medals' },
    { id: 'mc', name: 'Mary Kom', bn: 'মেরি কম', sport: 'Olympics', wiki: 'Mary_Kom', high: '6× World Champ', total: 'Boxing Legend', trophies: 'London 2012 Bronze' },
    { id: 'sd', name: 'Sushil Kumar', bn: 'সুশীল কুমার', sport: 'Olympics', wiki: 'Sushil_Kumar_(wrestler)', high: '2× Olympic Medalist', total: 'Wrestling', trophies: 'Beijing Bronze, London Silver' },
    { id: 'bl', name: 'Bajrang Punia', bn: 'বজরং পুনিয়া', sport: 'Olympics', wiki: 'Bajrang_Punia', high: '65kg Freestyle', total: '4× World Medalist', trophies: 'Tokyo 2020 Bronze' },
    { id: 'mcw', name: 'Mirabai Chanu', bn: 'মীরাবাঈ চানু', sport: 'Olympics', wiki: 'Mirabai_Chanu', high: '49kg Weightlifting', total: 'CWG Gold 2022', trophies: 'Tokyo 2020 Silver' },
    { id: 'll', name: 'Lovlina Borgohain', bn: 'লভলিনা বরগোহাঁই', sport: 'Olympics', wiki: 'Lovlina_Borgohain', high: 'Welterweight Boxing', total: 'World Gold 2023', trophies: 'Tokyo 2020 Bronze' },
    { id: 'am', name: 'Aman Sehrawat', bn: 'আমান সেহরাওয়াত', sport: 'Olympics', wiki: 'Aman_Sehrawat', high: 'Youngest Ind. Medalist', total: '57kg Wrestling', trophies: 'Paris 2024 Bronze' },
    { id: 'sk', name: 'Swapnil Kusale', bn: 'স্বপ্নিল কুসালে', sport: 'Olympics', wiki: 'Swapnil_Kusale', high: '50m Rifle 3P', total: 'Shooting', trophies: 'Paris 2024 Bronze' },
    { id: 'pt', name: 'P. T. Usha', bn: 'পি. টি. ঊষা', sport: 'Olympics', wiki: 'P._T._Usha', high: 'Payyoli Express', total: '4× Asian Games Gold', trophies: 'IOA President' },
    { id: 'mt', name: 'Milkha Singh', bn: 'মিলখা সিং', sport: 'Olympics', wiki: 'Milkha_Singh', high: 'Flying Sikh', total: '4× Asian Games Gold', trophies: '1958 CWG Gold' },

    // Hockey (10)
    { id: 'mdc', name: 'Major Dhyan Chand', bn: 'মেজর ধ্যানচাঁদ', sport: 'Hockey', wiki: 'Dhyan_Chand', high: '3× Olympic Gold', total: '400+ Intl Goals', trophies: '1928, 1932, 1936 Olympic Gold' },
    { id: 'bs', name: 'Balbir Singh Sr.', bn: 'বলবীর সিং সিনিয়র', sport: 'Hockey', wiki: 'Balbir_Singh_Sr.', high: '5 Goals in 1952 Final', total: '3× Olympic Gold', trophies: '1948, 1952, 1956 Gold' },
    { id: 'prs', name: 'PR Sreejesh', bn: 'পি. আর. শ্রীজেশ', sport: 'Hockey', wiki: 'P._R._Sreejesh', high: 'Great Wall of India', total: '336 Intl Caps', trophies: 'Tokyo & Paris Bronze' },
    { id: 'hs', name: 'Harmanpreet Singh', bn: 'হরমনপ্রীত সিং', sport: 'Hockey', wiki: 'Harmanpreet_Singh', high: '200+ Intl Goals', total: 'India Hockey Captain', trophies: 'Paris 2024 Bronze (Top Scorer)' },
    { id: 'dt', name: 'Dilip Tirkey', bn: 'দিলীপ তিরকে', sport: 'Hockey', wiki: 'Dilip_Tirkey', high: '412 Intl Caps', total: 'Padma Shri', trophies: 'Hockey India President' },
    { id: 'dp', name: 'Dhanraj Pillay', bn: 'ধনরাজ পিল্লাই', sport: 'Hockey', wiki: 'Dhanraj_Pillay', high: '4× Olympics', total: '339 Intl Caps', trophies: 'Asian Games Gold 1998' },
    { id: 'ss', name: 'Sardar Singh', bn: 'সর্দার সিং', sport: 'Hockey', wiki: 'Sardar_Singh', high: 'Youngest Capt. (2008)', total: '314 Intl Caps', trophies: 'Rajiv Gandhi Khel Ratna' },
    { id: 'mpr', name: 'Manpreet Singh', bn: 'মনপ্রীত সিং', sport: 'Hockey', wiki: 'Manpreet_Singh', high: '380+ Intl Caps', total: 'FIH Player of Year 2019', trophies: 'Tokyo & Paris Bronze' },
    { id: 'rr', name: 'Rani Rampal', bn: 'রানী রামপাল', sport: 'Hockey', wiki: 'Rani_Rampal', high: 'Women’s Capt.', total: '250+ Intl Caps', trophies: 'Khel Ratna 2020' },
    { id: 'spu', name: 'Savita Punia', bn: 'সবিতা পুনিয়া', sport: 'Hockey', wiki: 'Savita_Punia', high: '3× FIH Best GK', total: '270+ Intl Caps', trophies: 'CWG Bronze 2022' },

    // Badminton, Tennis, Chess & Kabaddi (8)
    { id: 'pvs', name: 'PV Sindhu', bn: 'পি. ভি. সিন্ধু', sport: 'Badminton', wiki: 'P._V._Sindhu', high: '2× Olympic Medalist', total: 'World Champ Gold 2019', trophies: 'Rio Silver, Tokyo Bronze' },
    { id: 'sn', name: 'Saina Nehwal', bn: 'সাইনা নেহওয়াল', sport: 'Badminton', wiki: 'Saina_Nehwal', high: 'World No. 1 (2015)', total: '24 Intl Titles', trophies: 'London 2012 Bronze' },
    { id: 'ls', name: 'Lakshya Sen', bn: 'লক্ষ্য সেন', sport: 'Badminton', wiki: 'Lakshya_Sen', high: 'CWG 2022 Gold', total: 'Thomas Cup 2022', trophies: 'World Bronze 2021' },
    { id: 'sr', name: 'Satwiksairaj Rankireddy', bn: 'সাত্বিকসাইরাজ রঙ্কিরেড্ডি', sport: 'Badminton', wiki: 'Satwiksairaj_Rankireddy', high: 'World No. 1 Doubles', total: '565 km/h Smash WR', trophies: 'Asian Games Gold 2023' },
    { id: 'smz', name: 'Sania Mirza', bn: 'সানিয়া মির্জা', sport: 'Tennis', wiki: 'Sania_Mirza', high: '6× Grand Slams', total: 'World No. 1 Doubles', trophies: 'Padma Bhushan' },
    { id: 'va', name: 'Viswanathan Anand', bn: 'বিশ্বনাথন আনন্দ', sport: 'Chess', wiki: 'Viswanathan_Anand', high: '5× World Champion', total: 'India’s 1st Grandmaster', trophies: 'Padma Vibhushan' },
    { id: 'dg', name: 'Gukesh Dommaraju', bn: 'ডি. গুকেশ', sport: 'Chess', wiki: 'Gukesh_Dommaraju', high: 'Youngest World Champ', total: 'World Chess Champ 2024', trophies: 'Chess Olympiad Gold' },
    { id: 'pns', name: 'Pardeep Narwal', bn: 'প্রদীপ নরওয়াল', sport: 'Kabaddi', wiki: 'Pardeep_Narwal', high: 'Dubki King', total: '1,700+ PKL Raid Points', trophies: '3× PKL Champion' }
  ];

  let _tab = 'all'; // all | Cricket | Football | Olympics | Hockey | Badminton | quiz
  let _quizQ = null;
  let _quizDeck = [];
  let _quizScore = 0;
  let _quizAsked = 0;
  let _quizPicked = -1;

  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function initialsSvgDataUri(name) {
    const parts = String(name || '?').trim().split(/\s+/);
    const ini = ((parts[0] || '')[0] || '') + ((parts[1] || '')[0] || '');
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="128" height="128" viewBox="0 0 128 128"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#0ea5e9"/><stop offset="100%" stop-color="#4f46e5"/></linearGradient></defs><rect width="128" height="128" rx="20" fill="url(#g)"/><text x="64" y="74" font-family="Arial,sans-serif" font-size="42" font-weight="900" text-anchor="middle" fill="#ffffff">${ini.toUpperCase() || '★'}</text></svg>`;
    return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  }

  function shuffleFY(arr) {
    const out = arr.slice();
    for (let i = out.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = out[i]; out[i] = out[j]; out[j] = tmp;
    }
    return out;
  }

  function nextFromDeck() {
    if (!_quizDeck.length) _quizDeck = shuffleFY(ATHLETES);
    return _quizDeck.pop();
  }

  function loadPhoto(wiki, imgId, fallbackName) {
    const el = document.getElementById(imgId);
    if (el) {
      el.onerror = () => {
        el.src = initialsSvgDataUri(fallbackName);
        el.classList.remove('opacity-0');
      };
    }
    if (!wiki) return;
    if (_cache[wiki]) {
      if (el) { el.src = _cache[wiki]; el.classList.remove('opacity-0'); }
      return;
    }
    if (typeof navigator !== 'undefined' && navigator.onLine === false) return;
    fetch(`https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(wiki)}`)
      .then((r) => r.ok ? r.json() : null)
      .then((d) => {
        const u = (d && d.thumbnail && d.thumbnail.source) || '';
        if (u && /^https:\/\//i.test(u)) {
          _cache[wiki] = u;
          try { localStorage.setItem(CACHE_KEY, JSON.stringify(_cache)); } catch (e) {}
          const cur = document.getElementById(imgId);
          if (cur) { cur.src = u; cur.classList.remove('opacity-0'); }
        }
      }).catch(() => {});
  }

  function speakText(text) {
    const clean = String(text || '').trim();
    if (!clean) return;
    if (typeof window !== 'undefined' && window.speechSynthesis) {
      try { window.speechSynthesis.cancel(); } catch (e) {}
    }
    const lang = (root.getGlobalLang ? root.getGlobalLang() : 'bn');
    const lc = lang === 'hi' ? 'hi-IN' : lang === 'en' ? 'en-IN' : 'bn-IN';
    if (root.NaturalVoiceEngine && root.NaturalVoiceEngine.speak) {
      root.NaturalVoiceEngine.speak(clean, lc, { force: true, mode: 'normal' });
    } else if (root.VoiceEngine && root.VoiceEngine.speak) {
      root.VoiceEngine.speak(clean, lc, { force: true, chime: false });
    }
  }

  function newQuiz() {
    const target = nextFromDeck();
    const distractors = shuffleFY(ATHLETES.filter((a) => a.id !== target.id)).slice(0, 3);
    const opts = shuffleFY([target, ...distractors]);
    _quizQ = { target, opts, ans: opts.findIndex((x) => x.id === target.id) };
    _quizPicked = -1;
    _quizAsked += 1;
    speakText(`এই খেলোয়াড়টি কে? খেলা ${target.sport}, রেকর্ড ${target.high}`);
  }

  function pickQuiz(i) {
    if (!_quizQ || _quizPicked >= 0) return;
    _quizPicked = i;
    const ok = i === _quizQ.ans;
    if (ok) _quizScore += 1;
    speakText(ok ? `সঠিক উত্তর! ${_quizQ.target.bn}` : `সঠিক উত্তর হলো ${_quizQ.target.bn}`);
    rerender();
  }

  function setTab(t) {
    _tab = t;
    if (t === 'quiz') newQuiz();
    rerender();
  }

  function rerender() {
    if (root.UIRenderer && root.Router && root.Router.currentScreen === 'sports-hub') {
      root.UIRenderer.renderScreen('sports-hub');
    }
  }

  function renderScreen() {
    let body = '';
    if (_tab === 'quiz') {
      if (!_quizQ) newQuiz();
      setTimeout(() => loadPhoto(_quizQ.target.wiki, 'sp-quiz-img', _quizQ.target.name), 40);
      body = `
        <div class="glossy-3d-card rounded-3xl p-4 space-y-3 border border-emerald-300/45">
          <div class="flex justify-between text-xs font-black"><span class="text-cyan-200">📸 ফটো কুইজ (${_quizAsked}/${ATHLETES.length})</span><span class="text-amber-300">স্কোর: ${_quizScore}</span></div>
          <div class="text-[11px] font-bold text-emerald-200 text-center">${esc(_quizQ.target.sport)} · রেকর্ড: ${esc(_quizQ.target.high)} · ${esc(_quizQ.target.trophies)}</div>
          <div class="mx-auto w-44 h-44 rounded-2xl overflow-hidden bg-slate-900 border-2 border-emerald-300/50 relative flex items-center justify-center">
            <span class="text-5xl">🏆</span>
            <img id="sp-quiz-img" alt="" class="absolute inset-0 w-full h-full object-cover object-top transition-opacity opacity-0" />
          </div>
          <div class="grid grid-cols-2 gap-2">
            ${_quizQ.opts.map((o, i) => {
              let cls = 'glass-card border-white/20 text-white';
              if (_quizPicked >= 0) {
                if (i === _quizQ.ans) cls = 'bg-emerald-500/35 border-emerald-300 text-emerald-100';
                else if (i === _quizPicked) cls = 'bg-rose-500/35 border-rose-300 text-rose-100';
              }
              return `<button type="button" onclick="SportsAthletes.pickQuiz(${i})" class="btn-3d rounded-xl p-2.5 border text-xs font-black ${cls}">${esc(o.bn)}</button>`;
            }).join('')}
          </div>
          ${_quizPicked >= 0 ? `<button type="button" onclick="SportsAthletes.newQuiz(); SportsAthletes.rerender();" class="btn-3d btn-3d-gold w-full py-2.5 rounded-xl font-black text-xs text-slate-950">পরের প্রশ্ন (Zero-Repeat) ➔</button>` : ''}
        </div>`;
    } else {
      const list = _tab === 'all' ? ATHLETES : ATHLETES.filter((a) => a.sport === _tab);
      setTimeout(() => list.forEach((a, i) => loadPhoto(a.wiki, `sp-img-${i}`, a.name)), 40);
      body = `
        <div class="text-[10px] font-bold text-cyan-200 px-1">মোট ${list.length} জন তারকা খেলোয়াড় (ট্যাপ করে শুনুন)</div>
        <div class="space-y-2.5">
          ${list.map((a, i) => `
            <button type="button" onclick="SportsAthletes.speakText('${esc(a.bn)}, ${esc(a.sport)}। সর্বোচ্চ ${esc(a.high)}। ${esc(a.total)}। সাফল্য ${esc(a.trophies)}')" class="w-full text-left glossy-3d-card rounded-2xl p-3 border border-emerald-400/30 flex items-center gap-3 active:scale-[0.99] transition-transform">
              <div class="relative w-16 h-16 rounded-2xl overflow-hidden bg-slate-900 border border-white/25 shrink-0 flex items-center justify-center text-2xl">
                <span>🏆</span>
                <img id="sp-img-${i}" alt="${esc(a.name)}" class="absolute inset-0 w-full h-full object-cover object-top transition-opacity opacity-0" />
              </div>
              <div class="min-w-0 flex-1 space-y-0.5">
                <div class="flex items-center justify-between gap-2">
                  <div class="font-display font-black text-xs text-white truncate">${esc(a.bn)} 🔊</div>
                  <span class="text-[9px] font-black text-cyan-200 px-1.5 py-0.5 rounded bg-cyan-500/20">${esc(a.sport)}</span>
                </div>
                <div class="text-[10px] text-amber-200 font-bold">সর্বোচ্চ: ${esc(a.high)}</div>
                <div class="text-[9.5px] text-indigo-100/90">${esc(a.total)}</div>
                <div class="text-[9.5px] text-emerald-300">🏆 ${esc(a.trophies)}</div>
              </div>
            </button>`).join('')}
        </div>`;
    }

    return `
      <div class="flex-1 flex flex-col overflow-hidden screen-transition">
        ${root.UIRenderer.renderTopBar({ title: 'খেলাধুলা ও স্পোর্টস' })}
        <div class="flex-1 overflow-y-auto no-scrollbar px-3.5 pb-[88px] pt-2 space-y-2.5">
          <div class="flex gap-1.5 overflow-x-auto no-scrollbar pb-1">
            ${[['all',`সব (${ATHLETES.length})`],['Cricket','ক্রিকেট'],['Football','ফুটবল'],['Olympics','অলিম্পিক'],['Hockey','হকি'],['Badminton','ব্যাডমিন্টন'],['Tennis','টেনিস'],['Chess','দাবা'],['Kabaddi','কবাডি'],['quiz','📸 ফটো কুইজ']].map(([k,l]) => `<button type="button" onclick="SportsAthletes.setTab('${k}')" class="btn-3d px-3 py-1.5 rounded-xl text-[10.5px] font-black whitespace-nowrap border ${_tab === k ? 'bg-emerald-400 text-slate-950 border-white' : 'glass-card text-white border-white/15'}">${l}</button>`).join('')}
          </div>
          ${body}
        </div>
      </div>`;
  }

  root.SportsAthletes = { ATHLETES, renderScreen, setTab, newQuiz, pickQuiz, rerender, speakText };
})(window);
