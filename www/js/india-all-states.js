/**
 * Brain Challenge v23 — India & All 28 States + 8 UTs Leadership Encyclopedia & Photo Quiz
 * - Space-saving Central Government + 28 States & 8 UTs Dropdown Selector
 * - Real portrait photos fetched from Wikipedia REST API with offline caching & clean fallback cards
 * - Interactive "Guess the Leader & Portfolio by Photo" quiz mode
 */
(function (root) {
  'use strict';

  const CACHE_KEY = 'bc_all_leaders_photos_v23';
  let _cache = {};
  try { _cache = JSON.parse(localStorage.getItem(CACHE_KEY) || '{}') || {}; } catch (e) { _cache = {}; }

  const CENTRAL = [
    { role: 'প্রধানমন্ত্রী (Prime Minister)', name: 'Narendra Modi', bn: 'নরেন্দ্র মোদি', tenure: '2014–Present', wiki: 'Narendra_Modi', icon: '🇮🇳' },
    { role: 'রাষ্ট্রপতি (President)', name: 'Droupadi Murmu', bn: 'দ্রৌপদী মুর্মু', tenure: '2022–Present', wiki: 'Droupadi_Murmu', icon: '🏛️' },
    { role: 'উপ-রাষ্ট্রপতি (Vice President)', name: 'C. P. Radhakrishnan', bn: 'সি. পি. রাধাকৃষ্ণন', tenure: '2025–Present', wiki: 'C._P._Radhakrishnan', icon: '⚖️' },
    { role: 'ক্রীড়া ও যুবকল্যাণ মন্ত্রী (Sports)', name: 'Mansukh Mandaviya', bn: 'মনসুখ মান্ডব্য', tenure: '2024–Present', wiki: 'Mansukh_Mandaviya', icon: '🏅' },
    { role: 'খাদ্য ও ক্রেতা সুরক্ষা মন্ত্রী (Food)', name: 'Pralhad Joshi', bn: 'প্রহ্লাদ জোশী', tenure: '2024–Present', wiki: 'Pralhad_Joshi', icon: '🌾' },
    { role: 'স্বরাষ্ট্রমন্ত্রী (Home Affairs)', name: 'Amit Shah', bn: 'অমিত শাহ', tenure: '2019–Present', wiki: 'Amit_Shah', icon: '🛡️' },
    { role: 'প্রতিরক্ষামন্ত্রী (Defence)', name: 'Rajnath Singh', bn: 'রাজনাথ সিং', tenure: '2019–Present', wiki: 'Rajnath_Singh', icon: '🎖️' },
    { role: 'অর্থমন্ত্রী (Finance)', name: 'Nirmala Sitharaman', bn: 'নির্মলা সীতারমন', tenure: '2019–Present', wiki: 'Nirmala_Sitharaman', icon: '💰' }
  ];

  // All 28 States + 8 Union Territories (36 total entries) — Verified 2026–2027 updates
  const STATES_UT = [
    { st: 'পশ্চিমবঙ্গ (West Bengal)', cm: 'Suvendu Adhikari', gov: 'R. N. Ravi', sports: 'Dr. Indranil Khan', food: 'Ashok Kirtania', wiki: 'Suvendu_Adhikari' },
    { st: 'অন্ধ্রপ্রদেশ (Andhra Pradesh)', cm: 'N. Chandrababu Naidu', gov: 'S. Abdul Nazeer', sports: 'M. Ramprasad Reddy', food: 'Nadendla Manohar', wiki: 'N._Chandrababu_Naidu' },
    { st: 'অরুণাচল প্রদেশ (Arunachal Pradesh)', cm: 'Pema Khandu', gov: 'K. T. Parnaik', sports: 'Kento Jini', food: 'Civil Supplies Portfolio (CM Office)', wiki: 'Pema_Khandu' },
    { st: 'আসাম (Assam)', cm: 'Himanta Biswa Sarma', gov: 'Lakshman Prasad Acharya', sports: 'Nandita Gorlosa', food: 'Ranjeet Kumar Dass', wiki: 'Himanta_Biswa_Sarma' },
    { st: 'বিহার (Bihar)', cm: 'Samrat Choudhary', gov: 'Arif Mohammad Khan', sports: 'Surendra Mehta', food: 'Leshi Singh', wiki: 'Samrat_Choudhary' },
    { st: 'ছত্তিশগড় (Chhattisgarh)', cm: 'Vishnu Deo Sai', gov: 'Ramen Deka', sports: 'Tank Ram Verma', food: 'Dayaldas Baghel', wiki: 'Vishnu_Deo_Sai' },
    { st: 'গোয়া (Goa)', cm: 'Pramod Sawant', gov: 'P. S. Sreedharan Pillai', sports: 'Govind Gaude', food: 'Ravi Naik', wiki: 'Pramod_Sawant' },
    { st: 'গুজরাট (Gujarat)', cm: 'Bhupendra Patel', gov: 'Acharya Devvrat', sports: 'Harsh Sanghavi', food: 'Kunvarji Bavaliya', wiki: 'Bhupendra_Patel' },
    { st: 'হরিয়ানা (Haryana)', cm: 'Nayab Singh Saini', gov: 'Bandaru Dattatreya', sports: 'Gaurav Gautam', food: 'Rajesh Nagar', wiki: 'Nayab_Singh_Saini' },
    { st: 'হিমাচল প্রদেশ (Himachal Pradesh)', cm: 'Sukhvinder Singh Sukhu', gov: 'Shiv Pratap Shukla', sports: 'Vikramaditya Singh', food: 'Food & Civil Supplies Portfolio', wiki: 'Sukhvinder_Singh_Sukhu' },
    { st: 'ঝাড়খণ্ড (Jharkhand)', cm: 'Hemant Soren', gov: 'Santosh Gangwar', sports: 'Sudivya Kumar', food: 'Irfan Ansari', wiki: 'Hemant_Soren' },
    { st: 'কর্ণাটক (Karnataka)', cm: 'Siddaramaiah', gov: 'Thawar Chand Gehlot', sports: 'B. Nagendra', food: 'K. H. Muniyappa', wiki: 'Siddaramaiah' },
    { st: 'কেরালা (Kerala)', cm: 'Pinarayi Vijayan', gov: 'Rajendra Arlekar', sports: 'V. Abdurahiman', food: 'G. R. Anil', wiki: 'Pinarayi_Vijayan' },
    { st: 'মধ্যপ্রদেশ (Madhya Pradesh)', cm: 'Mohan Yadav', gov: 'Mangubhai Patel', sports: 'Vishvas Sarang', food: 'Govind Singh Rajput', wiki: 'Mohan_Yadav' },
    { st: 'মহারাষ্ট্র (Maharashtra)', cm: 'Devendra Fadnavis', gov: 'Jishnu Dev Varma', sports: 'Manikrao Kokate', food: 'Dhananjay Munde', wiki: 'Devendra_Fadnavis' },
    { st: 'মণিপুর (Manipur)', cm: 'Yumnam Khemchand Singh', gov: 'Ajay Kumar Bhalla', sports: 'Govindas Konthoujam', food: 'L. Susindro Meitei', wiki: 'Yumnam_Khemchand_Singh' },
    { st: 'মেঘালয় (Meghalaya)', cm: 'Conrad Sangma', gov: 'C. H. Vijayashankar', sports: 'Shakliar Warjri', food: 'Comingone Ymbon', wiki: 'Conrad_Sangma' },
    { st: 'মিজোরাম (Mizoram)', cm: 'Lalduhoma', gov: 'Vijay Kumar Singh', sports: 'Lalnghinglova Hmar', food: 'B. Lalchhanzova', wiki: 'Lalduhoma' },
    { st: 'নাগাল্যান্ড (Nagaland)', cm: 'Neiphiu Rio', gov: 'La. Ganesan', sports: 'S. Keoshu Yimkhiung', food: 'K. Tokugha Sukhalu', wiki: 'Neiphiu_Rio' },
    { st: 'ওড়িশা (Odisha)', cm: 'Mohan Charan Majhi', gov: 'Hari Babu Kambhampati', sports: 'Suryabanshi Suraj', food: 'Krushna Chandra Patra', wiki: 'Mohan_Charan_Majhi' },
    { st: 'পাঞ্জাব (Punjab)', cm: 'Bhagwant Mann', gov: 'Gulab Chand Kataria', sports: 'Gurmeet Singh Meet Hayer', food: 'Lal Chand Kataruchak', wiki: 'Bhagwant_Mann' },
    { st: 'রাজস্থান (Rajasthan)', cm: 'Bhajan Lal Sharma', gov: 'Haribhau Bagde', sports: 'Rajyavardhan Rathore', food: 'Sumit Godara', wiki: 'Bhajan_Lal_Sharma' },
    { st: 'সিকিম (Sikkim)', cm: 'Prem Singh Tamang', gov: 'Om Prakash Mathur', sports: 'Raju Basnet', food: 'Bhim Hang Limboo', wiki: 'Prem_Singh_Tamang' },
    { st: 'তামিলনাড়ু (Tamil Nadu)', cm: 'M. K. Stalin', gov: 'Rajendra Vishwanath Arlekar', sports: 'Udhayanidhi Stalin', food: 'R. Sakkarapani', wiki: 'M._K._Stalin' },
    { st: 'তেলেঙ্গানা (Telangana)', cm: 'Revanth Reddy', gov: 'Jishnu Dev Varma', sports: 'Vakiti Srihari', food: 'N. Uttam Kumar Reddy', wiki: 'Revanth_Reddy' },
    { st: 'ত্রিপুরা (Tripura)', cm: 'Manik Saha', gov: 'Indra Sena Reddy Nallu', sports: 'Tinku Roy', food: 'Sushanta Chowdhury', wiki: 'Manik_Saha' },
    { st: 'উত্তরপ্রদেশ (Uttar Pradesh)', cm: 'Yogi Adityanath', gov: 'Anandiben Patel', sports: 'Girish Chandra Yadav', food: 'Satish Chandra Sharma', wiki: 'Yogi_Adityanath' },
    { st: 'উত্তরাখণ্ড (Uttarakhand)', cm: 'Pushkar Singh Dhami', gov: 'Gurmit Singh', sports: 'Rekha Arya', food: 'Rekha Arya', wiki: 'Pushkar_Singh_Dhami' },
    // 8 Union Territories (verified person portraits instead of scenery pages)
    { st: 'দিল্লি (NCT Delhi - UT)', cm: 'Rekha Gupta', gov: 'V. K. Saxena (LG)', sports: 'Ashish Sood', food: 'Manjinder Singh Sirsa', wiki: 'Rekha_Gupta' },
    { st: 'পুদুচেরি (Puducherry - UT)', cm: 'N. Rangaswamy', gov: 'K. Kailashnathan (LG)', sports: 'A. Namassivayam', food: 'S. Thirumurugan', wiki: 'N._Rangaswamy' },
    { st: 'জম্মু ও কাশ্মীর (J&K - UT)', cm: 'Omar Abdullah', gov: 'Manoj Sinha (LG)', sports: 'Satish Sharma', food: 'Satish Sharma', wiki: 'Omar_Abdullah' },
    { st: 'আন্দামান ও নিকোবর (UT)', cm: 'D. K. Joshi (Administrator / LG)', gov: 'D. K. Joshi (LG)', sports: 'Secretary, Youth & Sports', food: 'Secretary, Civil Supplies', wiki: 'D._K._Joshi' },
    { st: 'চণ্ডীগড় (UT)', cm: 'Gulab Chand Kataria (Administrator)', gov: 'Gulab Chand Kataria', sports: 'Home Secretary (Sports)', food: 'Director, Food & Supplies', wiki: 'Gulab_Chand_Kataria' },
    { st: 'দাদরা ও নগর হাভেলি ও দমন-দিউ (UT)', cm: 'Praful Patel (Administrator)', gov: 'Praful Patel', sports: 'Secretary, Sports & Youth', food: 'Secretary, Civil Supplies', wiki: 'Praful_Patel' },
    { st: 'লাক্ষাদ্বীপ (UT)', cm: 'Praful Patel (Administrator)', gov: 'Praful Patel', sports: 'Director, Sports & Youth', food: 'Director, Food & Civil Supplies', wiki: 'Praful_Patel' },
    { st: 'লাদাখ (UT)', cm: 'B. D. Mishra (Administrator / LG)', gov: 'B. D. Mishra (LG)', sports: 'Secretary, Youth & Sports', food: 'Secretary, Food & Supplies', wiki: 'B._D._Mishra' }
  ];

  let _selStateIdx = 0;
  let _mode = 'study'; // study | quiz
  let _quizQ = null;
  let _quizScore = 0;
  let _quizPicked = -1;

  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function initialsSvg(name) {
    const parts = String(name || 'L').trim().split(/\s+/);
    const ini = ((parts[0] || '')[0] || '') + ((parts[1] || '')[0] || '');
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="128" height="128" viewBox="0 0 128 128"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#f59e0b"/><stop offset="100%" stop-color="#7c3aed"/></linearGradient></defs><rect width="128" height="128" rx="20" fill="url(#g)"/><text x="64" y="74" font-family="Arial,sans-serif" font-size="42" font-weight="900" text-anchor="middle" fill="#ffffff">${ini.toUpperCase() || 'IN'}</text></svg>`;
    return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  }

  function loadWikiPhoto(wiki, imgId, fallbackName) {
    const el = document.getElementById(imgId);
    if (el) {
      el.onerror = () => { el.src = initialsSvg(fallbackName || wiki); el.classList.remove('opacity-0'); };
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

  let _synced = false;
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

  function syncFromFirestore() {
    if (_synced) return;
    _synced = true;
    const fb = root.FirebaseBackend;
    if (!fb || !fb.db || typeof fb.db.collection !== 'function') return;
    fb.db.collection('leadership_data').doc('current').get().then((snap) => {
      if (!snap || !snap.exists) return;
      const d = snap.data() || {};
      if (Array.isArray(d.central) && d.central.length) {
        CENTRAL.length = 0; d.central.forEach((x) => CENTRAL.push(x));
      }
      if (Array.isArray(d.states) && d.states.length) {
        STATES_UT.length = 0; d.states.forEach((x) => STATES_UT.push(x));
      }
      rerender();
    }).catch(() => {});
  }

  let _quizDeck = [];
  function shuffleDeck(arr) {
    const out = arr.slice();
    for (let i = out.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = out[i]; out[i] = out[j]; out[j] = tmp;
    }
    return out;
  }

  function newPhotoQuiz() {
    const pool = [...CENTRAL.map((c) => ({ name: c.bn, role: c.role, wiki: c.wiki })), ...STATES_UT.map((s) => ({ name: s.cm, role: `${s.st} মুখ্যমন্ত্রী / প্রধান`, wiki: s.wiki }))];
    if (!_quizDeck.length) _quizDeck = shuffleDeck(pool);
    const target = _quizDeck.pop();
    const others = shuffleDeck(pool.filter((x) => x.name !== target.name)).slice(0, 3);
    const opts = shuffleDeck([target, ...others]);
    _quizQ = { target, opts, ans: opts.findIndex((x) => x.name === target.name) };
    _quizPicked = -1;
    speakText(`${target.role} কে?`);
  }

  function pickQuiz(i) {
    if (!_quizQ || _quizPicked >= 0) return;
    _quizPicked = i;
    const ok = i === _quizQ.ans;
    if (ok) _quizScore += 1;
    speakText(ok ? `সঠিক উত্তর! ${_quizQ.target.name}` : `সঠিক উত্তর হলো ${_quizQ.target.name}`);
    rerender();
  }

  function rerender() {
    if (root.UIRenderer && root.Router && root.Router.currentScreen === 'leaders-encyclopedia') {
      root.UIRenderer.renderScreen('leaders-encyclopedia');
    }
  }

  function setMode(m) {
    _mode = m;
    if (m === 'quiz') newPhotoQuiz();
    rerender();
  }

  function setStateIdx(idx) {
    _selStateIdx = Math.max(0, Math.min(STATES_UT.length - 1, Number(idx) || 0));
    rerender();
  }

  function renderScreen() {
    const st = STATES_UT[_selStateIdx];
    let body = '';
    if (_mode === 'quiz') {
      if (!_quizQ) newPhotoQuiz();
      setTimeout(() => loadWikiPhoto(_quizQ.target.wiki, 'le-quiz-img'), 40);
      body = `
        <div class="glossy-3d-card rounded-3xl p-4 space-y-3 border border-amber-300/45">
          <div class="flex justify-between text-xs font-black"><span class="text-cyan-200">📸 ছবি দেখে নেতা ও পদ চেনো</span><span class="text-amber-300">স্কোর: ${_quizScore}</span></div>
          <div class="text-xs font-bold text-indigo-100 text-center">${esc(_quizQ.target.role)} কে?</div>
          <div class="mx-auto w-44 h-44 rounded-2xl overflow-hidden bg-slate-900 border-2 border-cyan-300/45 flex items-center justify-center relative">
            <span class="text-5xl">🏛️</span>
            <img id="le-quiz-img" alt="" class="absolute inset-0 w-full h-full object-cover transition-opacity duration-300 opacity-0" />
          </div>
          <div class="grid grid-cols-2 gap-2">
            ${_quizQ.opts.map((o, i) => {
              let cls = 'glass-card border-white/20 text-white';
              if (_quizPicked >= 0) {
                if (i === _quizQ.ans) cls = 'bg-emerald-500/35 border-emerald-300 text-emerald-100';
                else if (i === _quizPicked) cls = 'bg-rose-500/35 border-rose-300 text-rose-100';
              }
              return `<button type="button" onclick="IndiaAllStates.pickQuiz(${i})" class="btn-3d rounded-xl p-2.5 border text-xs font-black ${cls}">${esc(o.name)}</button>`;
            }).join('')}
          </div>
          ${_quizPicked >= 0 ? `<button type="button" onclick="IndiaAllStates.newPhotoQuiz(); IndiaAllStates.rerender();" class="btn-3d btn-3d-gold w-full py-2.5 rounded-xl font-black text-xs text-slate-950">পরের প্রশ্ন ➔</button>` : ''}
        </div>`;
    } else {
      syncFromFirestore();
      setTimeout(() => {
        CENTRAL.forEach((c, i) => loadWikiPhoto(c.wiki, `le-c-img-${i}`, c.name));
        loadWikiPhoto(st.wiki, 'le-st-img', st.cm);
      }, 40);
      body = `
        <div class="space-y-3">
          <div class="glossy-3d-card rounded-2xl p-3 border border-amber-300/40 space-y-2">
            <div class="flex items-center justify-between"><span class="text-xs font-black text-amber-200">🇮🇳 কেন্দ্রীয় সরকার (Central Government)</span><span class="text-[9.5px] text-cyan-200">🔊 ট্যাপ করে শুনুন</span></div>
            <div class="grid grid-cols-2 gap-2">
              ${CENTRAL.map((c, i) => `
                <button type="button" onclick="IndiaAllStates.speakText('${esc(c.role)} ${esc(c.bn)}, কার্যকাল ${esc(c.tenure)}')" class="text-left rounded-xl bg-slate-950/65 border border-white/10 active:scale-95 transition-transform p-2 flex items-center gap-2">
                  <div class="relative w-10 h-10 rounded-lg overflow-hidden bg-slate-800 shrink-0 flex items-center justify-center">
                    <span>${c.icon}</span>
                    <img id="le-c-img-${i}" alt="" class="absolute inset-0 w-full h-full object-cover opacity-0 transition-opacity" />
                  </div>
                  <div class="min-w-0">
                    <div class="text-[10px] font-black text-white truncate">${esc(c.bn)}</div>
                    <div class="text-[8.5px] text-cyan-200 truncate">${esc(c.role)}</div>
                    <div class="text-[8.5px] text-amber-300">${esc(c.tenure)}</div>
                  </div>
                </button>`).join('')}
            </div>
          </div>

          <div class="glossy-3d-card rounded-2xl p-3 border border-cyan-300/45 space-y-2.5">
            <div class="flex items-center justify-between gap-2">
              <span class="text-xs font-black text-cyan-200">🗺️ ২৮টি রাজ্য ও ৮টি কেন্দ্রশাসিত অঞ্চল (${STATES_UT.length})</span>
              <button type="button" onclick="IndiaAllStates.speakText('${esc(st.st)}। মুখ্যমন্ত্রী ${esc(st.cm)}। রাজ্যপাল ${esc(st.gov)}। ক্রীড়া মন্ত্রী ${esc(st.sports)}। খাদ্য মন্ত্রী ${esc(st.food)}')" class="px-2 py-1 rounded-lg bg-cyan-400/20 border border-cyan-300/50 text-[10px] font-black text-cyan-200 shrink-0">🔊 শুনুন</button>
            </div>
            <select onchange="IndiaAllStates.setStateIdx(this.value)" class="w-full rounded-xl bg-slate-950 border border-cyan-400/50 px-3 py-2 text-xs font-bold text-white">
              ${STATES_UT.map((s, i) => `<option value="${i}" ${i === _selStateIdx ? 'selected' : ''}>${esc(s.st)}</option>`).join('')}
            </select>
            <div onclick="IndiaAllStates.speakText('${esc(st.st)}। মুখ্যমন্ত্রী ${esc(st.cm)}। রাজ্যপাল ${esc(st.gov)}। ক্রীড়া মন্ত্রী ${esc(st.sports)}। খাদ্য মন্ত্রী ${esc(st.food)}')" class="cursor-pointer rounded-xl bg-slate-950/75 border border-white/15 p-3 flex items-center gap-3 active:scale-[0.99] transition-transform">
              <div class="relative w-16 h-16 rounded-2xl overflow-hidden bg-slate-800 shrink-0 flex items-center justify-center text-3xl">
                <span>🏛️</span>
                <img id="le-st-img" alt="" class="absolute inset-0 w-full h-full object-cover opacity-0 transition-opacity" />
              </div>
              <div class="space-y-0.5 text-[11px] min-w-0">
                <div class="font-black text-amber-200 truncate">${esc(st.st)}</div>
                <div class="text-white"><b>মুখ্যমন্ত্রী / প্রধান:</b> ${esc(st.cm)}</div>
                <div class="text-cyan-200"><b>রাজ্যপাল / LG:</b> ${esc(st.gov)}</div>
                <div class="text-emerald-200"><b>ক্রীড়া মন্ত্রী:</b> ${esc(st.sports)}</div>
                <div class="text-orange-200"><b>খাদ্য মন্ত্রী:</b> ${esc(st.food)}</div>
              </div>
            </div>
          </div>
        </div>`;
    }

    return `
      <div class="flex-1 flex flex-col overflow-hidden screen-transition">
        ${root.UIRenderer.renderTopBar({ title: 'ভারত ও রাজ্য নেতৃত্ব' })}
        <div class="flex-1 overflow-y-auto no-scrollbar px-3.5 pb-[88px] pt-2 space-y-2.5">
          <div class="grid grid-cols-2 gap-2">
            <button type="button" onclick="IndiaAllStates.setMode('study')" class="btn-3d py-2 rounded-xl text-xs font-black border ${_mode === 'study' ? 'bg-amber-400 text-slate-950 border-white' : 'glass-card text-white border-white/15'}">📖 নেতৃত্ব তালিকা</button>
            <button type="button" onclick="IndiaAllStates.setMode('quiz')" class="btn-3d py-2 rounded-xl text-xs font-black border ${_mode === 'quiz' ? 'bg-cyan-400 text-slate-950 border-white' : 'glass-card text-white border-white/15'}">📸 ফটো কুইজ</button>
          </div>
          ${body}
        </div>
      </div>`;
  }

  root.IndiaAllStates = {
    CENTRAL, STATES_UT, renderScreen, setMode, setStateIdx, newPhotoQuiz, pickQuiz, rerender, speakText, syncFromFirestore
  };
})(window);
