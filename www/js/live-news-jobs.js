/**
 * Brain Challenge v2.6.2 — "LIVE তাজা খবর ও সরকারি চাকরি"
 * - Bengali-first live news & exam alerts via CORS-safe RSS-to-JSON (Google News Bengali hl=bn&gl=IN&ceid=IN:bn)
 *   with optional বাংলা / English toggle
 * - City / State selector (কলকাতা/পশ্চিমবঙ্গ default, মুম্বাই, দিল্লি, বেঙ্গালুরু, সর্বভারতীয়)
 * - Dedicated tabs: স্থানীয় ও রাজ্য খবর | দেশ-বিদেশের জরুরি খবর | সরকারি চাকরি ও পরীক্ষা
 * - Full Article & Job Detail Reader Sheet (multi-paragraph summary, source, timestamp, Bengali TTS readout,
 *   structured Govt Job details: Post Name, Qualification, Age Limit, Last Date, Official Portal link)
 * - localStorage offline caching (bc_live_news_cache_v26)
 */
(function (root) {
  'use strict';

  const CACHE_KEY = 'bc_live_news_cache_v26';
  const CITY_KEY = 'bc_news_city_v26';
  const LANG_KEY = 'bc_news_lang_v26';
  const MAX_AGE_MS = 21 * 24 * 60 * 60 * 1000;
  const RSS2JSON_BASE = 'https://api.rss2json.com/v1/api.json?rss_url=';

  const CITIES = [
    { id: 'kolkata', labelBn: 'কলকাতা / পশ্চিমবঙ্গ', labelEn: 'Kolkata / WB', qBn: 'কলকাতা পশ্চিমবঙ্গ খবর', qEn: 'Kolkata West Bengal news', psc: 'WBPSC' },
    { id: 'mumbai', labelBn: 'মুম্বাই / মহারাষ্ট্র', labelEn: 'Mumbai / MH', qBn: 'মুম্বাই মহারাষ্ট্র খবর', qEn: 'Mumbai Maharashtra news', psc: 'MPSC' },
    { id: 'delhi', labelBn: 'দিল্লি (NCR)', labelEn: 'Delhi (NCR)', qBn: 'দিল্লি খবর', qEn: 'Delhi NCR news', psc: 'DSSSB' },
    { id: 'bengaluru', labelBn: 'বেঙ্গালুরু / কর্ণাটক', labelEn: 'Bengaluru / KA', qBn: 'বেঙ্গালুরু কর্ণাটক খবর', qEn: 'Bengaluru Karnataka news', psc: 'KPSC' },
    { id: 'india', labelBn: 'সর্বভারতীয়', labelEn: 'All India', qBn: 'ভারত জরুরি খবর', qEn: 'India breaking news', psc: 'UPSC' }
  ];

  // Reliable official exam portals for structured Govt Job detail sheets
  const OFFICIAL_PORTALS = [
    { match: /wbpsc|psc\s*wb|পশ্চিমবঙ্গ\s*পাবলিক/i, name: 'WBPSC Official Portal', url: 'https://psc.wb.gov.in', defaultPost: 'পশ্চিমবঙ্গ রাজ্য সরকারি পদ (WBPSC)' },
    { match: /wbp|wbprb|পুলিশ/i, name: 'WB Police Recruitment Board', url: 'https://prb.wb.gov.in', defaultPost: 'কনস্টেবল / SI (পশ্চিমবঙ্গ পুলিশ)' },
    { match: /ssc|staff\s*selection/i, name: 'SSC Official Portal', url: 'https://ssc.gov.in', defaultPost: 'SSC CGL / CHSL / GD / MTS' },
    { match: /rrb|rail|রেল/i, name: 'Railway Recruitment Board', url: 'https://www.rrbapply.gov.in', defaultPost: 'RRB NTPC / Group-D / ALP' },
    { match: /ibps|sbi|bank|ব্যাংক/i, name: 'IBPS Banking Portal', url: 'https://www.ibps.in', defaultPost: 'ব্যাংক PO / Clerk নিয়োগ' },
    { match: /upsc|ias|ips/i, name: 'UPSC Official Portal', url: 'https://upsc.gov.in', defaultPost: 'UPSC Civil Services / NDA / CDS' },
    { match: /tet|primary|school|শিক্ষক/i, name: 'WBBPE / NCTE Portal', url: 'https://wbbpe.wb.gov.in', defaultPost: 'শিক্ষক নিয়োগ / TET পরীক্ষা' }
  ];

  let _open = false;
  let _tab = 'local'; // local | national | jobs
  let _newsLang = loadPref(LANG_KEY, 'bn'); // bn | en
  let _cityId = loadPref(CITY_KEY, 'kolkata');
  let _items = loadCache();
  let _loading = false;
  let _lastFetchedKey = '';
  let _lastFetchedTs = 0;
  let _detailItem = null;
  let _speaking = false;

  function loadPref(k, fallback) {
    try { return localStorage.getItem(k) || fallback; } catch (e) { return fallback; }
  }
  function savePref(k, v) {
    try { localStorage.setItem(k, String(v || '')); } catch (e) {}
  }

  function loadCache() {
    try {
      const raw = JSON.parse(localStorage.getItem(CACHE_KEY) || '[]');
      return Array.isArray(raw) ? raw.filter((x) => x && x.title) : [];
    } catch (e) { return []; }
  }
  function saveCache(items) {
    try { localStorage.setItem(CACHE_KEY, JSON.stringify((items || []).slice(0, 60))); } catch (e) {}
  }

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function bnNum(n) {
    const d = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
    return String(n).replace(/\d/g, (x) => d[Number(x)] || x);
  }

  function safeUrl(u) {
    const s = String(u || '').trim();
    return /^https:\/\//i.test(s) ? s : '';
  }

  function stripHtml(s) {
    return String(s || '')
      .replace(/<[^>]*>/g, ' ')
      .replace(/&nbsp;/gi, ' ')
      .replace(/&amp;/gi, '&')
      .replace(/&quot;/gi, '"')
      .replace(/&#39;/gi, "'")
      .replace(/\s+/g, ' ')
      .trim();
  }

  function getCityObj(id) {
    return CITIES.find((c) => c.id === (id || _cityId)) || CITIES[0];
  }

  function relativeTime(ts) {
    const n = Number(ts || 0);
    if (!n) return _newsLang === 'bn' ? 'সর্বশেষ আপডেট' : 'Latest Update';
    const diff = Math.max(0, Date.now() - n);
    const mins = Math.floor(diff / 60000);
    if (_newsLang === 'bn') {
      if (mins < 5) return 'আজকে • এইমাত্র';
      if (mins < 60) return `আজকে • ${bnNum(mins)} মিনিট আগে`;
      const hrs = Math.floor(mins / 60);
      if (hrs < 24) return `আজকে • ${bnNum(hrs)} ঘণ্টা আগে`;
      const days = Math.floor(hrs / 24);
      if (days === 1) return 'গতকাল';
      return `${bnNum(days)} দিন আগে`;
    }
    if (mins < 5) return 'Just now';
    if (mins < 60) return `${mins}m ago`;
    const hrs = Math.floor(mins / 60);
    if (hrs < 24) return `${hrs}h ago`;
    const days = Math.floor(hrs / 24);
    return days === 1 ? 'Yesterday' : `${days}d ago`;
  }

  function extractJobMeta(title, desc, link) {
    const hay = `${title} ${desc}`;
    const portal = OFFICIAL_PORTALS.find((p) => p.match.test(hay)) || {
      name: 'National Career Service (NCS)',
      url: 'https://www.ncs.gov.in',
      defaultPost: _newsLang === 'bn' ? 'সরকারি নিয়োগ বিজ্ঞপ্তি' : 'Govt Recruitment Notice'
    };
    const qualMatch = hay.match(/(মাধ্যমিক|উচ্চমাধ্যমিক|স্নাতক|ডিপ্লোমা|ইঞ্জিনিয়ারিং|10th|12th|Graduate|Degree|B\.Tech|Diploma|Madhyamik|HS)/i);
    const ageMatch = hay.match(/(\d{2}\s*[-–থেকেto]+\s*\d{2}\s*(বছর|years|yrs)?)/i);
    const dateMatch = hay.match(/(\d{1,2}\s*(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec|জানুয়ারি|ফেব্রুয়ারি|মার্চ|এপ্রিল|মে|জুন|জুলাই|আগস্ট|সেপ্টেম্বর|অক্টোবর|নভেম্বর|ডিসেম্বর)[a-zA-Z\s,0-9]{0,12})/i);
    return {
      postName: title.slice(0, 90) || portal.defaultPost,
      qualification: qualMatch ? qualMatch[1] : (_newsLang === 'bn' ? 'অফিশিয়াল নোটিশ অনুযায়ী (মাধ্যমিক/স্নাতক)' : 'As per official notification'),
      ageLimit: ageMatch ? ageMatch[1] : (_newsLang === 'bn' ? 'সাধারণত ১৮–৩০ বছর (সংরক্ষণে ছাড়)' : 'Typically 18–30 yrs (relaxation applies)'),
      lastDate: dateMatch ? dateMatch[1].trim() : (_newsLang === 'bn' ? 'অফিশিয়াল পোর্টালে তারিখ দেখুন' : 'Check official portal deadline'),
      portalName: portal.name,
      portalUrl: safeUrl(portal.url) || safeUrl(link) || 'https://www.ncs.gov.in'
    };
  }

  function buildFullParagraphs(title, rawDesc, source, tab, cityLabel) {
    const cleanDesc = stripHtml(rawDesc || '').replace(new RegExp(title.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i'), '').trim();
    const paragraphs = [];
    if (cleanDesc && cleanDesc.length > 24) {
      paragraphs.push(cleanDesc);
    }
    if (_newsLang === 'bn') {
      if (tab === 'jobs') {
        paragraphs.push(`এই নিয়োগ ও পরীক্ষা সংক্রান্ত বিজ্ঞপ্তিটি "${source}" সূত্রে প্রকাশিত হয়েছে। আবেদন করার আগে নিচের অফিশিয়াল পোর্টাল লিঙ্কে গিয়ে সম্পূর্ণ নোটিফিকেশন, শূন্যপদের সংখ্যা ও পরীক্ষার সিলেবাস মিলিয়ে নেওয়ার পরামর্শ দেওয়া হচ্ছে।`);
        paragraphs.push('প্রস্তুতির টিপস: এই অ্যাপের লাইভ কারেন্ট অ্যাফেয়ার্স, ভারতের সব রাজ্যের তথ্য ও কুইজ বিভাগ থেকে প্রতিদিন অনুশীলন করুন।');
      } else if (tab === 'local') {
        paragraphs.push(`${cityLabel} অঞ্চলের এই গুরুত্বপূর্ণ খবরটি "${source}" থেকে সংগৃহীত। মূল প্রতিবেদন ও সর্বশেষ আপডেটের জন্য নিচের লিঙ্কে ক্লিক করুন অথবা "খবরটি শুনুন" বাটনে ট্যাপ করে সম্পূর্ণ সারাংশটি বাংলায় শুনে নিন।`);
      } else {
        paragraphs.push(`দেশ-বিদেশের জরুরি এই সংবাদটি "${source}" সূত্রে পাওয়া গেছে। প্রতিযোগিতামূলক পরীক্ষা (WBPSC, SSC, Railway, UPSC) ও সাধারণ জ্ঞানের জন্য এই ধরনের গুরুত্বপূর্ণ ঘটনাগুলি মনে রাখা খুবই উপকারী।`);
      }
    } else {
      paragraphs.push(tab === 'jobs'
        ? `This recruitment update was surfaced from "${source}". Always verify eligibility, vacancy counts, and exam dates on the official portal link below before applying.`
        : `Reported via "${source}". Tap Listen below for a spoken audio readout, or open the official source link to read the complete story.`);
    }
    return paragraphs;
  }

  function buildFeedsForCurrentSelection() {
    const city = getCityObj();
    if (_newsLang === 'bn') {
      return [
        {
          source: `Google News (${city.labelBn})`,
          tab: 'local',
          cityId: city.id,
          url: `https://news.google.com/rss/search?q=${encodeURIComponent(city.qBn)}&hl=bn&gl=IN&ceid=IN:bn`
        },
        {
          source: 'Google News বাংলা (দেশ-বিদেশ)',
          tab: 'national',
          cityId: 'india',
          url: 'https://news.google.com/rss?hl=bn&gl=IN&ceid=IN:bn'
        },
        {
          source: 'সরকারি চাকরি ও পরীক্ষা বাংলা',
          tab: 'jobs',
          cityId: city.id,
          url: `https://news.google.com/rss/search?q=${encodeURIComponent(city.psc + ' WBPSC WBP SSC Railway Banking UPSC সরকারি চাকরি নিয়োগ')}&hl=bn&gl=IN&ceid=IN:bn`
        }
      ];
    }
    return [
      {
        source: `Google News (${city.labelEn})`,
        tab: 'local',
        cityId: city.id,
        url: `https://news.google.com/rss/search?q=${encodeURIComponent(city.qEn)}&hl=en-IN&gl=IN&ceid=IN:en`
      },
      {
        source: 'Google News India',
        tab: 'national',
        cityId: 'india',
        url: 'https://news.google.com/rss?hl=en-IN&gl=IN&ceid=IN:en'
      },
      {
        source: 'Govt Jobs Alert',
        tab: 'jobs',
        cityId: city.id,
        url: `https://news.google.com/rss/search?q=${encodeURIComponent(city.psc + ' SSC UPSC RRB WBPSC Banking recruitment India')}&hl=en-IN&gl=IN&ceid=IN:en`
      }
    ];
  }

  function parseRss2Json(data, source, defaultTab, cityId) {
    if (!data || data.status !== 'ok' || !Array.isArray(data.items)) return [];
    const cityLabel = _newsLang === 'bn' ? getCityObj(cityId).labelBn : getCityObj(cityId).labelEn;
    return data.items.slice(0, 14).map((it, idx) => {
      const rawTitle = stripHtml(it.title || '');
      // Strip trailing " - Source Name" from Google News titles cleanly
      const splitIdx = rawTitle.lastIndexOf(' - ');
      const title = splitIdx > 18 ? rawTitle.slice(0, splitIdx).trim() : rawTitle;
      const derivedSrc = splitIdx > 18 ? rawTitle.slice(splitIdx + 3).trim() : source;
      const desc = stripHtml(it.description || it.content || '');
      const parsedTs = Date.parse(it.pubDate || '') || Date.now();
      const isJob = defaultTab === 'jobs' || /wbpsc|wbp|ssc|upsc|rrb|ibps|sbi|tet|recruit|vacancy|exam|admit card|নিয়োগ|নিয়োগ|চাকরি|পরীক্ষা|শূন্যপদ|भर्ती/i.test(title + ' ' + desc);
      const tab = isJob ? 'jobs' : defaultTab;
      const link = safeUrl(it.link || '');
      return {
        id: `${tab}_${cityId}_${idx}_${parsedTs}`,
        title,
        summary: desc.slice(0, 260) || title,
        paragraphs: buildFullParagraphs(title, desc, derivedSrc || source, tab, cityLabel),
        source: derivedSrc || source,
        link,
        tab,
        cityId,
        lang: _newsLang,
        jobMeta: tab === 'jobs' ? extractJobMeta(title, desc, link) : null,
        ts: Number.isFinite(parsedTs) ? parsedTs : Date.now()
      };
    }).filter((x) => x.title);
  }

  function filterFresh(arr) {
    const valid = (Array.isArray(arr) ? arr : []).filter((x) => x && x.title);
    const cutoff = Date.now() - MAX_AGE_MS;
    const recent = valid.filter((x) => Number(x.ts || 0) >= cutoff);
    const pool = recent.length ? recent : valid;
    return pool.sort((a, b) => Number(b.ts || 0) - Number(a.ts || 0));
  }

  async function refresh(manual = false) {
    if (_loading) return;
    if (typeof navigator !== 'undefined' && navigator.onLine === false) {
      if (manual && root.UIRenderer && root.UIRenderer.showToast) {
        root.UIRenderer.showToast(_items.length ? 'অফলাইন — সংরক্ষিত খবর দেখানো হচ্ছে' : 'অফলাইন আছেন — ইন্টারনেট চালু করুন', '📡');
      }
      renderModal();
      return;
    }
    _loading = true;
    renderModal();
    const collected = [];
    const feeds = buildFeedsForCurrentSelection();

    // 1. Official Firestore /live_news collection (if available)
    const fb = root.FirebaseBackend;
    if (fb && fb.db && typeof fb.db.collection === 'function') {
      try {
        const snap = await fb.db.collection('live_news').orderBy('ts', 'desc').limit(25).get();
        if (snap && snap.forEach) {
          snap.forEach((d) => {
            const x = d.data() || {};
            if (!x.title) return;
            const tab = x.tab === 'jobs' ? 'jobs' : (x.cityId && x.cityId === _cityId ? 'local' : 'national');
            const summary = stripHtml(x.summary || '');
            collected.push({
              id: d.id || `fs_${Date.now()}`,
              title: String(x.title || ''),
              summary,
              paragraphs: buildFullParagraphs(String(x.title || ''), summary, String(x.source || 'Official'), tab, getCityObj().labelBn),
              source: String(x.source || 'Official'),
              link: safeUrl(x.link || ''),
              tab,
              cityId: x.cityId || 'india',
              lang: x.lang || 'bn',
              jobMeta: tab === 'jobs' ? extractJobMeta(String(x.title || ''), summary, safeUrl(x.link || '')) : null,
              ts: Number(x.ts || Date.parse(x.pubDate || '') || Date.now())
            });
          });
        }
      } catch (e) {}
    }

    // 2. Parallel CORS-safe RSS-to-JSON requests (Bengali-first Google News)
    await Promise.all(feeds.map(async (feed) => {
      try {
        const ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
        const tid = ctrl ? setTimeout(() => ctrl.abort(), 6500) : null;
        const resp = await fetch(RSS2JSON_BASE + encodeURIComponent(feed.url), ctrl ? { signal: ctrl.signal } : undefined);
        if (tid) clearTimeout(tid);
        if (resp && resp.ok) {
          const json = await resp.json();
          collected.push(...parseRss2Json(json, feed.source, feed.tab, feed.cityId));
        }
      } catch (e) {}
    }));

    const seen = new Set();
    const merged = filterFresh(collected).filter((item) => {
      const key = item.title.toLowerCase().slice(0, 68);
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });

    if (merged.length) {
      // Keep items from other cities/languages minimal while prioritizing current fetch
      const others = _items.filter((x) => !(x.lang === _newsLang && x.cityId === _cityId)).slice(0, 15);
      _items = [...merged, ...others].slice(0, 60);
      saveCache(_items);
    }
    _lastFetchedKey = `${_newsLang}_${_cityId}`;
    _lastFetchedTs = Date.now();
    _loading = false;
    if (manual && root.UIRenderer && root.UIRenderer.showToast) {
      root.UIRenderer.showToast(
        merged.length ? `${bnNum(merged.length)}টি তাজা খবর ও আপডেট লোড হয়েছে!` : 'সংযোগে সমস্যা — পরে আবার চেষ্টা করুন',
        merged.length ? '📰' : '⏳'
      );
    }
    renderModal();
  }

  function getFilteredForTab() {
    const langMatches = _items.filter((x) => !x.lang || x.lang === _newsLang);
    const pool = langMatches.length ? langMatches : _items;
    if (_tab === 'jobs') return pool.filter((x) => x.tab === 'jobs');
    if (_tab === 'local') {
      const loc = pool.filter((x) => x.tab === 'local' && (!x.cityId || x.cityId === _cityId));
      return loc.length ? loc : pool.filter((x) => x.tab !== 'jobs');
    }
    return pool.filter((x) => x.tab === 'national' || (x.tab !== 'jobs' && x.cityId === 'india'));
  }

  function stopSpeaking() {
    _speaking = false;
    if (typeof window !== 'undefined' && window.speechSynthesis) {
      try { window.speechSynthesis.cancel(); } catch (e) {}
    }
    if (root.NaturalVoiceEngine && root.NaturalVoiceEngine.stop) root.NaturalVoiceEngine.stop();
    if (root.VoiceEngine && root.VoiceEngine.stop) root.VoiceEngine.stop();
  }

  function speakText(text, langCode) {
    stopSpeaking();
    _speaking = true;
    const lc = langCode || (_newsLang === 'bn' ? 'bn-IN' : 'en-IN');
    if (root.NaturalVoiceEngine && root.NaturalVoiceEngine.speak) {
      root.NaturalVoiceEngine.speak(text, lc, { force: true, mode: 'normal' });
    } else if (root.VoiceEngine && root.VoiceEngine.speak) {
      root.VoiceEngine.speak(text, lc, { force: true, chime: false });
    }
  }

  function speakItem(idx) {
    const item = getFilteredForTab()[idx];
    if (!item) return;
    const paras = Array.isArray(item.paragraphs) ? item.paragraphs.join(' ') : (item.summary || '');
    speakText(`${item.source}। ${item.title}। ${paras}`, item.lang === 'en' ? 'en-IN' : 'bn-IN');
  }

  function speakDetail() {
    if (!_detailItem) return;
    const paras = Array.isArray(_detailItem.paragraphs) ? _detailItem.paragraphs.join(' ') : (_detailItem.summary || '');
    const jobText = _detailItem.jobMeta
      ? `পদের নাম: ${_detailItem.jobMeta.postName}। যোগ্যতা: ${_detailItem.jobMeta.qualification}। বয়সসীমা: ${_detailItem.jobMeta.ageLimit}। শেষ তারিখ: ${_detailItem.jobMeta.lastDate}।`
      : '';
    speakText(`${_detailItem.source}। ${_detailItem.title}। ${paras} ${jobText}`, _detailItem.lang === 'en' ? 'en-IN' : 'bn-IN');
  }

  function openDetail(idx) {
    const item = getFilteredForTab()[idx];
    if (!item) return;
    _detailItem = item;
    if (root.SoundManager) root.SoundManager.click();
    renderModal();
  }

  function closeDetail() {
    stopSpeaking();
    _detailItem = null;
    renderModal();
  }

  function ensureHost() {
    if (typeof document === 'undefined') return null;
    let h = document.getElementById('bc-live-news-jobs-host');
    if (!h) {
      h = document.createElement('div');
      h.id = 'bc-live-news-jobs-host';
      document.body.appendChild(h);
    }
    return h;
  }

  function open(tab = 'local') {
    _open = true;
    _detailItem = null;
    _tab = tab === 'news' ? 'local' : tab;
    renderModal();
    const key = `${_newsLang}_${_cityId}`;
    if (_lastFetchedKey !== key || (Date.now() - _lastFetchedTs) > 8 * 60 * 1000) {
      refresh(false);
    }
  }

  function close() {
    stopSpeaking();
    _open = false;
    _detailItem = null;
    const h = document.getElementById('bc-live-news-jobs-host');
    if (h) h.innerHTML = '';
  }

  function setTab(t) {
    _detailItem = null;
    _tab = t;
    renderModal();
  }

  function setCity(cityId) {
    _cityId = cityId;
    savePref(CITY_KEY, cityId);
    _detailItem = null;
    if (root.SoundManager) root.SoundManager.click();
    refresh(false);
  }

  function toggleLang() {
    _newsLang = _newsLang === 'bn' ? 'en' : 'bn';
    savePref(LANG_KEY, _newsLang);
    _detailItem = null;
    if (root.SoundManager) root.SoundManager.click();
    refresh(false);
  }

  function renderDetailSheet() {
    const it = _detailItem;
    if (!it) return '';
    const paras = Array.isArray(it.paragraphs) && it.paragraphs.length ? it.paragraphs : [it.summary || it.title];
    const jm = it.jobMeta;
    const cityLabel = _newsLang === 'bn' ? getCityObj(it.cityId).labelBn : getCityObj(it.cityId).labelEn;
    return `
      <div class="p-3.5 space-y-3" style="line-height:1.6;">
        <div class="flex items-center justify-between gap-2">
          <button type="button" onclick="LiveNewsJobs.closeDetail()" class="btn-3d px-3 py-1.5 rounded-xl bg-white/10 border border-white/20 text-xs font-black text-cyan-200">← ${_newsLang === 'bn' ? 'তালিকায় ফিরুন' : 'Back to List'}</button>
          <span class="px-2.5 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-[10px] font-black text-emerald-200">${esc(cityLabel)}</span>
        </div>

        <article class="rounded-2xl bg-slate-900/95 border border-emerald-400/40 p-4 space-y-3">
          <div class="flex items-center justify-between gap-2 flex-wrap">
            <span class="text-[10px] font-black text-cyan-300">${esc(it.source)}</span>
            <span class="text-[10px] font-bold text-amber-300">${esc(relativeTime(it.ts))}</span>
          </div>
          <h3 class="font-display font-black text-sm text-white" style="line-height:1.55;padding-inline:2px;">${esc(it.title)}</h3>

          <div class="flex items-center gap-2">
            <button type="button" onclick="LiveNewsJobs.speakDetail()" class="btn-3d btn-3d-gold flex-1 py-2.5 rounded-xl text-xs font-black text-slate-950">🔊 ${_newsLang === 'bn' ? 'খবরটি শুনুন' : 'Listen to Story'}</button>
            <button type="button" onclick="LiveNewsJobs.stopSpeaking()" class="btn-3d px-3 py-2.5 rounded-xl bg-rose-500/25 border border-rose-300/40 text-xs font-black text-rose-100">⏹</button>
          </div>

          <div class="space-y-2.5 text-[12.5px] text-slate-100" style="line-height:1.65;padding-inline:3px;">
            ${paras.map((p) => `<p>${esc(p)}</p>`).join('')}
          </div>

          ${jm ? `
            <div class="rounded-2xl bg-indigo-950/75 border border-amber-300/45 p-3 space-y-2 text-[11.5px]">
              <div class="font-display font-black text-amber-300 text-xs">🏛️ ${_newsLang === 'bn' ? 'সরকারি চাকরির বিস্তারিত তথ্য' : 'Official Job Summary'}</div>
              <div><b class="text-cyan-200">${_newsLang === 'bn' ? 'পদের নাম:' : 'Post:'}</b> ${esc(jm.postName)}</div>
              <div><b class="text-cyan-200">${_newsLang === 'bn' ? 'যোগ্যতা:' : 'Qualification:'}</b> ${esc(jm.qualification)}</div>
              <div><b class="text-cyan-200">${_newsLang === 'bn' ? 'বয়সসীমা:' : 'Age Limit:'}</b> ${esc(jm.ageLimit)}</div>
              <div><b class="text-cyan-200">${_newsLang === 'bn' ? 'শেষ তারিখ:' : 'Last Date:'}</b> ${esc(jm.lastDate)}</div>
              ${safeUrl(jm.portalUrl) ? `<a href="${esc(jm.portalUrl)}" target="_blank" rel="noopener noreferrer" class="btn-3d mt-1 block w-full text-center py-2 rounded-xl bg-emerald-500 text-slate-950 font-black text-[11px]">🔗 ${esc(jm.portalName)} খুলুন ↗</a>` : ''}
            </div>
          ` : ''}

          ${safeUrl(it.link) ? `<a href="${esc(it.link)}" target="_blank" rel="noopener noreferrer" class="btn-3d block w-full text-center py-2.5 rounded-xl bg-cyan-500/25 border border-cyan-300/50 text-cyan-100 font-black text-[11px]">🌐 ${_newsLang === 'bn' ? 'মূল সংবাদটি সম্পূর্ণ পড়ুন (Source) ↗' : 'Read Full Article at Source ↗'}</a>` : ''}
        </article>
      </div>
    `;
  }

  function renderModal() {
    const host = ensureHost();
    if (!host) return;
    if (!_open) { host.innerHTML = ''; return; }

    const list = getFilteredForTab();
    const isBn = _newsLang === 'bn';
    let body = '';

    if (_detailItem) {
      body = renderDetailSheet();
    } else if (_loading && !list.length) {
      body = `<div class="py-10 px-4 text-center text-xs font-bold text-cyan-200 animate-pulse" style="line-height:1.6;">⏳ ${isBn ? 'বাংলায় তাজা খবর ও সরকারি চাকরির আপডেট লোড হচ্ছে...' : 'Loading latest news & job alerts...'}</div>`;
    } else if (!list.length) {
      body = `
        <div class="rounded-2xl bg-slate-900/80 border border-white/15 p-5 text-center space-y-2.5" style="line-height:1.6;">
          <div class="text-2xl">📡</div>
          <div class="text-xs font-black text-white">${isBn ? 'এই মুহূর্তে কোনো আপডেট লোড করা যায়নি।' : 'No items loaded right now.'}</div>
          <div class="text-[11px] text-slate-300">${isBn ? 'ইন্টারনেট সংযোগ চালু রেখে নিচের Refresh বাটনে ট্যাপ করুন।' : 'Please check your connection and tap Refresh.'}</div>
          <button type="button" onclick="LiveNewsJobs.refresh(true)" class="btn-3d px-4 py-2 rounded-xl bg-cyan-400 text-slate-950 text-xs font-black">🔄 ${isBn ? 'আবার Refresh করুন' : 'Refresh Again'}</button>
        </div>
        ${_tab === 'jobs' ? `
          <div class="mt-3 rounded-2xl bg-indigo-950/75 border border-amber-300/40 p-3.5 space-y-2">
            <div class="text-xs font-black text-amber-200">🏛️ ${isBn ? 'সরকারি চাকরির অফিশিয়াল পোর্টালসমূহ (অফলাইন লিঙ্ক)' : 'Official Govt Exam Portals'}</div>
            <div class="grid grid-cols-2 gap-1.5">
              ${OFFICIAL_PORTALS.slice(0, 6).map((p) => `<a href="${esc(p.url)}" target="_blank" rel="noopener noreferrer" class="btn-3d px-2.5 py-2 rounded-xl bg-slate-900/85 border border-white/15 text-[10px] font-bold text-cyan-200 text-center">${esc(p.name.replace(' Official Portal', ''))} ↗</a>`).join('')}
            </div>
          </div>
        ` : ''}
      `;
    } else {
      body = `<div class="space-y-2.5">
        ${_loading ? `<div class="text-center text-[10.5px] font-bold text-cyan-200 animate-pulse pb-1">🔄 ${isBn ? 'নতুন আপডেট খোঁজা হচ্ছে...' : 'Refreshing...'}</div>` : ''}
        ${list.map((it, idx) => `
          <div class="rounded-2xl bg-slate-900/90 border border-emerald-400/35 p-3 space-y-1.5 cursor-pointer hover:border-amber-300/60 transition" onclick="LiveNewsJobs.openDetail(${idx})">
            <div class="flex items-center justify-between gap-2 flex-wrap">
              <span class="px-2 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-[9.5px] font-black text-emerald-200">${esc(it.source)}</span>
              <span class="text-[9.5px] font-bold text-amber-300">${esc(relativeTime(it.ts))}</span>
            </div>
            <div class="text-xs font-black text-white" style="line-height:1.55;padding-inline:2px;">${esc(it.title)}</div>
            ${it.summary ? `<div class="text-[11px] text-slate-200/90 line-clamp-2" style="line-height:1.5;padding-inline:2px;">${esc(it.summary)}</div>` : ''}
            <div class="flex items-center justify-between gap-2 pt-1">
              <button type="button" onclick="event.stopPropagation(); LiveNewsJobs.speakItem(${idx})" class="btn-3d px-3 py-1 rounded-lg bg-amber-400/25 border border-amber-300/50 text-[10px] font-black text-amber-100">🔊 ${isBn ? 'শুনুন' : 'Listen'}</button>
              <span class="text-[10px] font-black text-cyan-300">${isBn ? (it.tab === 'jobs' ? 'বিস্তারিত ও আবেদন ➔' : 'সম্পূর্ণ পড়ুন ➔') : 'Read More ➔'}</span>
            </div>
          </div>`).join('')}
      </div>`;
    }

    host.innerHTML = `
      <div class="fixed inset-0 z-[95] flex items-center justify-center p-2.5 sm:p-4" onclick="if(event.target===this)LiveNewsJobs.close()" style="background:rgba(4,2,16,0.82);backdrop-filter:blur(6px);">
        <div class="w-full max-w-[440px] max-h-[88dvh] rounded-3xl bg-[#100926] border-2 border-emerald-400/45 shadow-2xl flex flex-col overflow-hidden">
          <div class="flex items-center justify-between gap-2 px-3.5 py-2.5 bg-slate-950/85 border-b border-white/10 shrink-0">
            <div class="min-w-0">
              <div class="font-display font-black text-sm text-white truncate" style="line-height:1.4;">🔴 ${isBn ? 'LIVE তাজা খবর ও সরকারি চাকরি' : 'LIVE Fresh News & Govt Jobs'}</div>
              <div class="text-[9.5px] text-emerald-200/90">${isBn ? 'বাংলা Google News · রাজ্য ও কেন্দ্রীয় চাকরির অ্যালার্ট' : 'Google News India · State & Central Govt Jobs'}</div>
            </div>
            <div class="flex items-center gap-1.5 shrink-0">
              <button type="button" onclick="LiveNewsJobs.toggleLang()" class="btn-3d px-2 py-1 rounded-xl bg-amber-400/20 border border-amber-300/50 text-[10px] font-black text-amber-200">${isBn ? 'EN' : 'বাংলা'}</button>
              <button type="button" onclick="LiveNewsJobs.refresh(true)" class="btn-3d px-2 py-1 rounded-xl bg-cyan-400/20 border border-cyan-300/50 text-[10px] font-black text-cyan-100">🔄</button>
              <button type="button" onclick="LiveNewsJobs.close()" class="w-8 h-8 rounded-xl bg-white/10 text-white font-black">✕</button>
            </div>
          </div>

          ${!_detailItem ? `
            <div class="px-3 pt-2 shrink-0 space-y-1.5">
              <div class="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
                <span class="text-[9.5px] font-black text-slate-300 shrink-0">📍 ${isBn ? 'শহর:' : 'City:'}</span>
                ${CITIES.map((c) => `<button type="button" onclick="LiveNewsJobs.setCity('${c.id}')" class="btn-3d px-2.5 py-1 rounded-full text-[9.5px] font-black shrink-0 border ${_cityId === c.id ? 'bg-amber-400 text-slate-950 border-white' : 'bg-slate-900/90 text-slate-200 border-white/15'}">${isBn ? c.labelBn : c.labelEn}</button>`).join('')}
              </div>
              <div class="grid grid-cols-3 gap-1.5">
                ${[
                  ['local', isBn ? 'স্থানীয় ও রাজ্য' : 'Local & State'],
                  ['national', isBn ? 'দেশ-বিদেশের খবর' : 'National & World'],
                  ['jobs', isBn ? 'সরকারি চাকরি' : 'Govt Jobs']
                ].map(([k, l]) => `<button type="button" onclick="LiveNewsJobs.setTab('${k}')" class="btn-3d py-1.5 px-1 rounded-xl text-[10px] font-black border ${_tab === k ? 'bg-emerald-400 text-slate-950 border-white' : 'glass-card text-white border-white/15'}" style="line-height:1.35;">${l}</button>`).join('')}
              </div>
            </div>
          ` : ''}

          <div class="flex-1 overflow-y-auto overflow-x-hidden no-scrollbar p-3">${body}</div>
        </div>
      </div>`;
  }

  function renderHomeCard() {
    const city = getCityObj();
    return `
      <button type="button" onclick="if(window.SoundManager)SoundManager.click(); LiveNewsJobs.open('local')" class="w-full btn-3d rounded-full px-4 py-2.5 bg-gradient-to-r from-emerald-600/85 via-teal-600/85 to-cyan-600/85 border border-emerald-300/60 shadow-[0_6px_22px_rgba(16,185,129,0.28)] flex items-center justify-between gap-2 text-left">
        <div class="flex items-center gap-2 min-w-0">
          <span class="w-2.5 h-2.5 rounded-full bg-rose-400 animate-pulse shrink-0"></span>
          <span class="font-display font-black text-[11px] text-white truncate" style="line-height:1.45;">LIVE তাজা খবর ও সরকারি চাকরি · ${esc(city.labelBn)}</span>
        </div>
        <span class="text-[11px] font-black text-amber-200 shrink-0">➔</span>
      </button>`;
  }

  root.LiveNewsJobs = {
    MAX_AGE_MS, CITIES, OFFICIAL_PORTALS,
    filterFresh, refresh, open, close, setTab, setCity, toggleLang,
    openDetail, closeDetail, speakItem, speakDetail, stopSpeaking, renderHomeCard
  };
})(window);
