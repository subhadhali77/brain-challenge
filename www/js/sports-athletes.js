/**
 * Brain Challenge v23 — Dedicated Standalone "খেলাধুলা ও স্পোর্টস (Sports & Athletes)"
 * - Authentic HD real photographs from Wikipedia REST API (NO cartoons!)
 * - Legendary & current athletes across Cricket, Football, Hockey, Olympics & Badminton
 * - Stats cards (highest score, total runs/goals/records, major trophies) + unlimited Photo Quiz
 */
(function (root) {
  'use strict';

  const CACHE_KEY = 'bc_sports_photos_v23';
  let _cache = {};
  try { _cache = JSON.parse(localStorage.getItem(CACHE_KEY) || '{}') || {}; } catch (e) { _cache = {}; }

  const ATHLETES = [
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
    { id: 'sc', name: 'Sunil Chhetri', bn: 'সুনীল ছেত্রী', sport: 'Football', wiki: 'Sunil_Chhetri', high: '94 Intl Goals', total: '151 Intl Caps', trophies: '4× SAFF Championship' },
    { id: 'lm', name: 'Lionel Messi', bn: 'লিওনেল মেসি', sport: 'Football', wiki: 'Lionel_Messi', high: '91 Goals in 2012', total: '850+ Career Goals', trophies: '2022 World Cup, 8× Ballon d’Or' },
    { id: 'cr7', name: 'Cristiano Ronaldo', bn: 'ক্রিস্টিয়ানো রোনালদো', sport: 'Football', wiki: 'Cristiano_Ronaldo', high: '900+ Career Goals', total: '130+ Intl Goals', trophies: 'Euro 2016, 5× Ballon d’Or' },
    { id: 'nc', name: 'Neeraj Chopra', bn: 'নীরজ চোপড়া', sport: 'Olympics', wiki: 'Neeraj_Chopra', high: '89.94m Javelin', total: 'Olympic Gold & Silver', trophies: 'Tokyo Gold 2020, World Champ 2023' },
    { id: 'pvs', name: 'PV Sindhu', bn: 'পি. ভি. সিন্ধু', sport: 'Olympics', wiki: 'P._V._Sindhu', high: '2× Olympic Medalist', total: 'World Champ Gold 2019', trophies: 'Rio Silver, Tokyo Bronze' },
    { id: 'mdc', name: 'Major Dhyan Chand', bn: 'মেজর ধ্যানচাঁদ', sport: 'Hockey', wiki: 'Dhyan_Chand', high: '3× Olympic Gold', total: '400+ Intl Goals', trophies: '1928, 1932, 1936 Olympic Gold' },
    { id: 'mb', name: 'Manu Bhaker', bn: 'মনু ভাকের', sport: 'Olympics', wiki: 'Manu_Bhaker', high: '2× Medals in 1 Games', total: '10m Air Pistol', trophies: 'Paris 2024 Dual Bronze' },
    { id: 'va', name: 'Viswanathan Anand', bn: 'বিশ্বনাথন আনন্দ', sport: 'Chess', wiki: 'Viswanathan_Anand', high: '5× World Champion', total: 'India’s 1st Grandmaster', trophies: 'Padma Vibhushan' }
  ];

  let _tab = 'all'; // all | Cricket | Football | Olympics | Hockey | quiz
  let _quizQ = null;
  let _quizScore = 0;
  let _quizPicked = -1;

  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function loadPhoto(wiki, imgId) {
    if (!wiki) return;
    if (_cache[wiki]) {
      const el = document.getElementById(imgId);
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
          const el = document.getElementById(imgId);
          if (el) { el.src = u; el.classList.remove('opacity-0'); }
        }
      }).catch(() => {});
  }

  function newQuiz() {
    const target = ATHLETES[Math.floor(Math.random() * ATHLETES.length)];
    const distractors = ATHLETES.filter((a) => a.id !== target.id).sort(() => Math.random() - 0.5).slice(0, 3);
    const opts = [target, ...distractors].sort(() => Math.random() - 0.5);
    _quizQ = { target, opts, ans: opts.findIndex((x) => x.id === target.id) };
    _quizPicked = -1;
  }

  function pickQuiz(i) {
    if (!_quizQ || _quizPicked >= 0) return;
    _quizPicked = i;
    if (i === _quizQ.ans) _quizScore += 1;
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
      setTimeout(() => loadPhoto(_quizQ.target.wiki, 'sp-quiz-img'), 40);
      body = `
        <div class="glossy-3d-card rounded-3xl p-4 space-y-3 border border-emerald-300/45">
          <div class="flex justify-between text-xs font-black"><span class="text-cyan-200">📸 ছবি দেখে খেলোয়াড় ও রেকর্ড চেনো</span><span class="text-amber-300">স্কোর: ${_quizScore}</span></div>
          <div class="text-[11px] font-bold text-emerald-200 text-center">রেকর্ড: ${esc(_quizQ.target.high)} · ${esc(_quizQ.target.trophies)}</div>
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
          ${_quizPicked >= 0 ? `<button type="button" onclick="SportsAthletes.newQuiz(); SportsAthletes.rerender();" class="btn-3d btn-3d-gold w-full py-2.5 rounded-xl font-black text-xs text-slate-950">পরের প্রশ্ন ➔</button>` : ''}
        </div>`;
    } else {
      const list = _tab === 'all' ? ATHLETES : ATHLETES.filter((a) => a.sport === _tab);
      setTimeout(() => list.forEach((a, i) => loadPhoto(a.wiki, `sp-img-${i}`)), 40);
      body = `
        <div class="space-y-2.5">
          ${list.map((a, i) => `
            <div class="glossy-3d-card rounded-2xl p-3 border border-emerald-400/30 flex items-center gap-3">
              <div class="relative w-16 h-16 rounded-2xl overflow-hidden bg-slate-900 border border-white/25 shrink-0 flex items-center justify-center text-2xl">
                <span>🏆</span>
                <img id="sp-img-${i}" alt="${esc(a.name)}" class="absolute inset-0 w-full h-full object-cover object-top transition-opacity opacity-0" />
              </div>
              <div class="min-w-0 flex-1 space-y-0.5">
                <div class="flex items-center justify-between gap-2">
                  <div class="font-display font-black text-xs text-white truncate">${esc(a.bn)}</div>
                  <span class="text-[9px] font-black text-cyan-200 px-1.5 py-0.5 rounded bg-cyan-500/20">${esc(a.sport)}</span>
                </div>
                <div class="text-[10px] text-amber-200 font-bold">সর্বোচ্চ: ${esc(a.high)}</div>
                <div class="text-[9.5px] text-indigo-100/90">${esc(a.total)}</div>
                <div class="text-[9.5px] text-emerald-300">🏆 ${esc(a.trophies)}</div>
              </div>
            </div>`).join('')}
        </div>`;
    }

    return `
      <div class="flex-1 flex flex-col overflow-hidden screen-transition">
        ${root.UIRenderer.renderTopBar({ title: 'খেলাধুলা ও স্পোর্টস' })}
        <div class="flex-1 overflow-y-auto no-scrollbar px-3.5 pb-[88px] pt-2 space-y-2.5">
          <div class="flex gap-1.5 overflow-x-auto no-scrollbar pb-1">
            ${[['all','সব'],['Cricket','ক্রিকেট'],['Football','ফুটবল'],['Olympics','অলিম্পিক'],['Hockey','হকি'],['quiz','📸 ফটো কুইজ']].map(([k,l]) => `<button type="button" onclick="SportsAthletes.setTab('${k}')" class="btn-3d px-3 py-1.5 rounded-xl text-[10.5px] font-black whitespace-nowrap border ${_tab === k ? 'bg-emerald-400 text-slate-950 border-white' : 'glass-card text-white border-white/15'}">${l}</button>`).join('')}
          </div>
          ${body}
        </div>
      </div>`;
  }

  root.SportsAthletes = { ATHLETES, renderScreen, setTab, newQuiz, pickQuiz, rerender };
})(window);
