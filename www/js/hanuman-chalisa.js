/**
 * Brain Challenge — Hanuman Chalisa Module (হনুমান চালিশা)
 * Accessible inside "প্রার্থনা ও মন্ত্র" (Prayers & Mantras) tab:
 *  - Opening 2 Dohas + ALL 40 complete Chaupais (2 Chaupais per clutter-free slide!) + Closing Doha
 *  - Large crystal-clear Bengali font with generous spacing
 *  - Real-time line-by-line voice highlighting + simple Bengali meaning (সরল অর্থ)
 *  - "ধীরে শুনুন (Slow 0.8x)" speed toggle for easy memorization by kids & elders
 *  - Next / Previous / Auto-Advance + Slide jump strip
 *  - Warm saffron-golden animated background with softly glowing diya (প্রদীপ) & drifting marigold/lotus petals
 *  - Separate independent devotional music toggle & volume (tanpura, bansuri flute & temple bell)
 */
(function (root) {
  'use strict';

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  const SLIDES = [
    {
      label: 'প্রারম্ভিক দোহা',
      lines: [
        'শ্রীগুরু চরণ সরোজ রজ, নিজ মনু মুকুরু সুধারি।',
        'বরণউঁ রঘুবর বিমল যসু, জো দায়কু ফল চারি॥',
        'বুদ্ধিহীন তনু জানিকে, সুমিরৌঁ পবন-কুমার।',
        'বল বুদ্ধি বিদ্যা দেহু মোহিঁ, হরহু কলেস বিকার॥'
      ],
      meaning: 'শ্রীগুরুদেবের চরণধূলিতে মনকে পবিত্র করে আমি শ্রী রামের নির্মল যশ বর্ণনা করছি। হে পবনপুত্র হনুমান, নিজেকে বুদ্ধিহীন জেনে আপনাকে স্মরণ করছি — আমাকে বল, বুদ্ধি ও বিদ্যা দান করে সকল কষ্ট দূর করুন।'
    },
    {
      label: 'চৌপাই ১–২',
      lines: [
        'জয় হনুমান জ্ঞান গুণ সাগর। জয় কপীস তিহুঁ লোক উজাগর॥',
        'রাম দূত অতুলিত বল ধামা। অঞ্জনি-পুত্র পবনসুত নামা॥'
      ],
      meaning: 'জ্ঞান ও গুণের সাগর হনুমানজির জয় হোক! তিন লোকে তাঁর কীর্তি উজ্জ্বল। তিনি শ্রীরামের দূত, অসীম শক্তির আধার, মাতা অঞ্জনি ও পবনদেবের পুত্র।'
    },
    {
      label: 'চৌপাই ৩–৪',
      lines: [
        'মহাবীর বিক্রম বজরঙ্গী। কুমতি নিবার সুমতি কে সঙ্গী॥',
        'কঞ্চন বরন বিরাজ সুবেসা। কানন কুণ্ডল কুঞ্চিত কেসা॥'
      ],
      meaning: 'আপনি মহাবীর ও বজ্রের মতো শক্তিশালী। আপনি কুচিন্তা দূর করে সদ্‌বুদ্ধি দেন। আপনার গায়ের রং সোনার মতো উজ্জ্বল, কানে কুণ্ডল ও চুল কোঁকড়ানো।'
    },
    {
      label: 'চৌপাই ৫–৬',
      lines: [
        'হাথ বজ্র ঔ ধ্বজা বিরাজৈ। কাঁধে মূঁজ জনেউ সাজৈ॥',
        'শঙ্কর সুবন কেসরীনন্দন। তেজ প্রতাপ মহা জগ বন্দন॥'
      ],
      meaning: 'আপনার হাতে বজ্রগদা ও ধ্বজা, কাঁধে পবিত্র উপবীত শোভা পায়। আপনি শিবের অংশ ও কেসরীর নন্দন; আপনার তেজ ও প্রতাপ সমগ্র জগতের বন্দনীয়।'
    },
    {
      label: 'চৌপাই ৭–৮',
      lines: [
        'বিদ্যাবান গুণী অতি চাতুর। রাম কাজ করিবে কো আতুর॥',
        'প্রভু চরিত্র সুনিবে কো রসিয়া। রাম লখন সীতা মন বসিয়া॥'
      ],
      meaning: 'আপনি পরম বিদ্বান, গুণী ও বুদ্ধিমান; সর্বদা শ্রীরামের কাজে ব্যাকুল। প্রভু রামের কথা শুনতে আপনি ভালোবাসেন এবং রাম-লক্ষ্মণ-সীতা আপনার হৃদয়ে বাস করেন।'
    },
    {
      label: 'চৌপাই ৯–১০',
      lines: [
        'সূক্ষ্ম রূপ ধরি সিয়হিঁ দিখাওয়া। বিকট রূপ ধরি লঙ্ক জরাওয়া॥',
        'ভীম রূপ ধরি অসুর সংহারে। রামচন্দ্র কে কাজ সঁবারে॥'
      ],
      meaning: 'ছোট রূপ ধরে আপনি মা সীতাকে দেখা দিয়েছেন এবং বিশাল রূপ ধরে লঙ্কা দহন করেছেন। ভয়ঙ্কর রূপে অসুরদের বিনাশ করে শ্রীরামের কাজ সফল করেছেন।'
    },
    {
      label: 'চৌপাই ১১–১২',
      lines: [
        'লায়ে সঞ্জীবন লখন জিয়ায়ে। শ্রী রঘুবীর হরষি উর লায়ে॥',
        'রঘুপতি কীন্হী বহুত বড়াঈ। তুম মম প্রিয় ভরতহি সম ভাঈ॥'
      ],
      meaning: 'সঞ্জীবনী ঔষধি এনে আপনি লক্ষ্মণকে প্রাণ দিয়েছেন; শ্রীরাম আনন্দে আপনাকে বুকে জড়িয়ে বলেছেন — তুমি ভরতের মতোই আমার প্রিয় ভাই।'
    },
    {
      label: 'চৌপাই ১৩–১৪',
      lines: [
        'সহস বদন তুম্হরো যস গাবৈঁ। অস কহি শ্রীপতি কণ্ঠ লগাবৈঁ॥',
        'সনকাদিক ব্রহ্মাদি মুনীসা। নারদ সারদ সহিত অহীসা॥'
      ],
      meaning: 'সহস্র মুখে তোমার যশ কীর্তিত হোক — বলে শ্রীরাম আপনাকে আলিঙ্গন করেছেন। সনক, ব্রহ্মা, নারদ, সরস্বতী ও শেষনাগও আপনার গুণ গান করেন।'
    },
    {
      label: 'চৌপাই ১৫–১৬',
      lines: [
        'যম কুবের দিগপাল জহাঁ তে। কবি কোবিদ কহি সকে কহাঁ তে॥',
        'তুম উপকার সুগ্রীবহিঁ কীন্হা। রাম মিলায়ে রাজ পদ দীন্হা॥'
      ],
      meaning: 'যম, কুবের, দিগপাল কিংবা কবিরাও আপনার মহিমা পুরোপুরি বর্ণনা করতে পারেন না। আপনি সুগ্রীবকে শ্রীরামের সঙ্গে মিলিয়ে রাজপদ ফিরিয়ে দিয়েছেন।'
    },
    {
      label: 'চৌপাই ১৭–১৮',
      lines: [
        'তুম্হরো মন্ত্র বিভীষণ মানা। লঙ্কেশ্বর ভয়ে সব জগ জানা॥',
        'যুগ সহস্র যোজন পর ভানু। লীল্যো তাহি মধুর ফল জানু॥'
      ],
      meaning: 'আপনার পরামর্শ মেনেই বিভীষণ লঙ্কার রাজা হন। শৈশবে বহু যোজন দূরের সূর্যকে আপনি মিষ্টি ফল ভেবে গিলে ফেলেছিলেন।'
    },
    {
      label: 'চৌপাই ১৯–২০',
      lines: [
        'প্রভু মুদ্রিকা মেলি মুখ মাহীঁ। জলধি লাঁঘি গয়ে অচরজ নাহীঁ॥',
        'দুর্গম কাজ জগত কে জেতে। সুগম অনুগ্রহ তুম্হরে তেতে॥'
      ],
      meaning: 'শ্রীরামের আংটি মুখে নিয়ে আপনি অনায়াসে বিশাল সমুদ্র পার হয়েছিলেন। জগতের যত কঠিন কাজ, আপনার কৃপায় সবই সহজ হয়ে যায়।'
    },
    {
      label: 'চৌপাই ২১–২২',
      lines: [
        'রাম দুআরে তুম রখবারে। হোত ন আজ্ঞা বিনু পৈসারে॥',
        'সব সুখ লহৈ তুম্হারী সরনা। তুম রক্ষক কাহূ কো ডর না॥'
      ],
      meaning: 'আপনি শ্রীরামের দরজার প্রহরী; আপনার কৃপা ছাড়া প্রবেশ সম্ভব নয়। আপনার আশ্রয়ে সকল সুখ মেলে এবং আপনি রক্ষক হলে কোনো ভয় থাকে না।'
    },
    {
      label: 'চৌপাই ২৩–২৪',
      lines: [
        'আপন তেজ সম্হারো আপৈ। তীনৌঁ লোক হাঁক তেঁ কাঁপৈ॥',
        'ভূত পিশাচ নিকট নহিঁ আবৈ। মহাবীর জব নাম সুনাবৈ॥'
      ],
      meaning: 'আপনার মহাতেজ কেবল আপনিই সামলাতে পারেন; আপনার ডাকে তিন লোক কেঁপে ওঠে। মহাবীর আপনার নাম শুনলে কোনো অশুভ শক্তি কাছে আসতে পারে না।'
    },
    {
      label: 'চৌপাই ২৫–২৬',
      lines: [
        'নাসৈ রোগ হরৈ সব পীরা। জপত নিরন্তর হনুমত বীরা॥',
        'সঙ্কট তেঁ হনুমান ছুড়াবৈ। মন ক্রম বচন ধ্যান জো লাবৈ॥'
      ],
      meaning: 'নিরন্তর আপনার নাম জপ করলে রোগ ও সব কষ্ট দূর হয়। মন, কর্ম ও বাক্যে যিনি আপনাকে স্মরণ করেন, তিনি সব বিপদ থেকে মুক্তি পান।'
    },
    {
      label: 'চৌপাই ২৭–২৮',
      lines: [
        'সব পর রাম তপস্বী রাজা। তিন কে কাজ সকল তুম সাজা॥',
        'ঔর মনোরথ জো কোই লাবৈ। সোই অমিত জীবন ফল পাবৈ॥'
      ],
      meaning: 'সবার ওপর তপস্বী রাজা শ্রীরাম, আর তাঁর সব কাজ আপনিই সম্পন্ন করেন। যে ভক্ত যে কোনো সৎ ইচ্ছা নিয়ে আসে, আপনার কৃপায় তা পূর্ণ হয়।'
    },
    {
      label: 'চৌপাই ২৯–৩০',
      lines: [
        'চারোঁ যুগ পরতাপ তুম্হারা। হৈ পরসিদ্ধ জগত উজিয়ারা॥',
        'সাধু-সন্ত কে তুম রখবারে। অসুর নিকন্দন রাম দুলারে॥'
      ],
      meaning: 'সত্য, ত্রেতা, দ্বাপর ও কলি — চার যুগেই আপনার প্রতাপ উজ্জ্বল। আপনি সাধু-সন্তদের রক্ষক, অসুর বিনাশক ও শ্রীরামের পরম প্রিয়।'
    },
    {
      label: 'চৌপাই ৩১–৩২',
      lines: [
        'অষ্ট সিদ্ধি নৌ নিধি কে দাতা। অস বর দীন জানকী মাতা॥',
        'রাম রসায়ন তুম্হরে পাসা। সদা রহো রঘুপতি কে দাসা॥'
      ],
      meaning: 'মা সীতা আপনাকে বর দিয়েছেন — আপনি অষ্টসিদ্ধি ও নবনিধির দাতা। আপনার কাছেই রয়েছে রামনামের অমৃত রসায়ন; আপনি সর্বদা শ্রীরামের সেবক।'
    },
    {
      label: 'চৌপাই ৩৩–৩৪',
      lines: [
        'তুম্হরে ভজন রাম কো পাবৈ। জনম-জনম কে দুখ বিসরাবৈ॥',
        'অন্ত কাল রঘুবর পুর জাঈ। জহাঁ জন্ম হরি-ভক্ত কহাঈ॥'
      ],
      meaning: 'আপনার ভজন করলে শ্রীরামকে পাওয়া যায় এবং জন্ম-জন্মান্তরের দুঃখ দূর হয়। জীবনে শেষে ভক্ত শান্তি লাভ করেন ও হরিভক্ত রূপে খ্যাত হন।'
    },
    {
      label: 'চৌপাই ৩৫–৩৬',
      lines: [
        'ঔর দেবতা চিত্ত ন ধরঈ। হনুমত সেই সর্ব সুখ করঈ॥',
        'সঙ্কট কটৈ মিটৈ সব পীরা। জো সুমিরৈ হনুমত বলবীরা॥'
      ],
      meaning: 'একাগ্র চিত্তে হনুমানজিকে স্মরণ করলেই সকল সুখ লাভ হয়। বলবীর হনুমানের নাম স্মরণে সব বিপদ ও ব্যথা-বেদনা দূর হয়ে যায়।'
    },
    {
      label: 'চৌপাই ৩৭–৩৮',
      lines: [
        'জয় জয় জয় হনুমান গোসাঈঁ। কৃপা করহু গুরুদেব কী নাঈঁ॥',
        'জো শত বার পাঠ কর কোঈ। ছূটহি বন্দি মহা সুখ হোঈ॥'
      ],
      meaning: 'হে স্বামী হনুমান, আপনার জয় হোক! গুরুদেবের মতো আমাদের ওপর কৃপা করুন। যিনি শ্রদ্ধাভরে এটি একশত বার পাঠ করেন, তিনি সকল বন্ধন থেকে মুক্ত হয়ে মহা সুখ পান।'
    },
    {
      label: 'চৌপাই ৩৯–৪০',
      lines: [
        'জো যহ পড়ৈ হনুমান চালীসা। হোয় সিদ্ধি সাখী গৌরীসা॥',
        'তুলসীদাস সদা হরি চেরা। কীজৈ নাথ হৃদয় মহঁ ডেরা॥'
      ],
      meaning: 'যিনি এই হনুমান চালিশা পাঠ করেন, ভগবান শিবের আশীর্বাদে তাঁর সিদ্ধি লাভ হয়। তুলসীদাস বলছেন — আমি সর্বদা ভগবানের সেবক; হে নাথ, আমার হৃদয়ে বাস করুন।'
    },
    {
      label: 'সমাপনী দোহা',
      lines: [
        'পবনতনয় সঙ্কট হরণ, মঙ্গল মূরতি রূপ।',
        'রাম লখন সীতা সহিত, হৃদয় বসহু সুর ভূপ॥'
      ],
      meaning: 'হে পবনপুত্র, বিপদ দূরকারী ও মঙ্গলময় মূর্তি! শ্রীরাম, লক্ষ্মণ ও মাতা সীতাকে সঙ্গে নিয়ে আপনি সর্বদা আমার হৃদয়ে বিরাজ করুন।'
    }
  ];

  let _isOpen = false;
  let _slideIdx = 0;
  let _lineIdx = -1;
  let _slowMode = false; // 0.8x slow memorization toggle
  let _autoAdvance = true;
  let _isReading = false;
  let _tok = 0;
  let _bgRaf = null;

  // Custom Audio (IndexedDB CustomSongAudio key 'hanuman_chalisa') + Lyric Timing/Text Sync
  const CUSTOM_DB = 'CustomSongAudio';
  const CUSTOM_STORE = 'songs';
  const CUSTOM_AUDIO_KEY = 'hanuman_chalisa';
  const HC_SYNC_LS_KEY = 'bc_chalisa_sync_v1';
  let _customDbP = null;
  let _hasCustomAudio = false;
  let _hcAudioEl = null;
  let _hcObjUrl = null;
  let _syncAdjustMode = false;
  let _editingLineIdx = -1;
  let _hcSync = { offsets: {}, texts: {} }; // offsets: { "slide_line": sec }, texts: { "slide_line": str }

  try {
    const raw = localStorage.getItem(HC_SYNC_LS_KEY);
    if (raw) {
      const p = JSON.parse(raw);
      if (p && typeof p === 'object') {
        _hcSync = { offsets: p.offsets || {}, texts: p.texts || {} };
      }
    }
  } catch (e) {}

  function saveHcSync() {
    try { localStorage.setItem(HC_SYNC_LS_KEY, JSON.stringify(_hcSync)); } catch (e) {}
  }

  function lineKey(sIdx, lIdx) { return `${sIdx}_${lIdx}`; }

  function getSlideLine(sIdx, lIdx) {
    const slide = SLIDES[sIdx];
    if (!slide || !slide.lines[lIdx]) return '';
    const custom = _hcSync.texts && _hcSync.texts[lineKey(sIdx, lIdx)];
    return (typeof custom === 'string' && custom.trim()) ? custom : slide.lines[lIdx];
  }

  function getLineOffset(sIdx, lIdx) {
    const v = _hcSync.offsets && _hcSync.offsets[lineKey(sIdx, lIdx)];
    return typeof v === 'number' && isFinite(v) ? v : 0;
  }

  function openSongDb() {
    if (_customDbP) return _customDbP;
    _customDbP = new Promise((resolve) => {
      try {
        if (typeof indexedDB === 'undefined') return resolve(null);
        const req = indexedDB.open(CUSTOM_DB, 1);
        req.onupgradeneeded = () => {
          const db = req.result;
          if (!db.objectStoreNames.contains(CUSTOM_STORE)) db.createObjectStore(CUSTOM_STORE);
        };
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => resolve(null);
      } catch (e) { resolve(null); }
    });
    return _customDbP;
  }

  async function saveCustomAudio(blob) {
    const db = await openSongDb();
    if (!db) return false;
    return new Promise((resolve) => {
      try {
        const tx = db.transaction(CUSTOM_STORE, 'readwrite');
        tx.objectStore(CUSTOM_STORE).put(blob, CUSTOM_AUDIO_KEY);
        tx.oncomplete = () => { _hasCustomAudio = true; resolve(true); };
        tx.onerror = () => resolve(false);
      } catch (e) { resolve(false); }
    });
  }

  async function getCustomAudio() {
    const db = await openSongDb();
    if (!db) return null;
    return new Promise((resolve) => {
      try {
        const tx = db.transaction(CUSTOM_STORE, 'readonly');
        const req = tx.objectStore(CUSTOM_STORE).get(CUSTOM_AUDIO_KEY);
        req.onsuccess = () => {
          const b = req.result || null;
          _hasCustomAudio = Boolean(b);
          resolve(b);
        };
        req.onerror = () => resolve(null);
      } catch (e) { resolve(null); }
    });
  }

  async function removeCustomAudio() {
    const db = await openSongDb();
    if (!db) return false;
    return new Promise((resolve) => {
      try {
        const tx = db.transaction(CUSTOM_STORE, 'readwrite');
        tx.objectStore(CUSTOM_STORE).delete(CUSTOM_AUDIO_KEY);
        tx.oncomplete = () => { _hasCustomAudio = false; resolve(true); };
        tx.onerror = () => resolve(false);
      } catch (e) { resolve(false); }
    });
  }

  function stopCustomAudio() {
    if (_hcAudioEl) {
      try { _hcAudioEl.pause(); _hcAudioEl.src = ''; } catch (e) {}
      _hcAudioEl = null;
    }
    if (_hcObjUrl) {
      try { URL.revokeObjectURL(_hcObjUrl); } catch (e) {}
      _hcObjUrl = null;
    }
  }

  function pickCustomAudio() {
    try {
      const inp = document.createElement('input');
      inp.type = 'file';
      inp.accept = 'audio/*,.mp3,.m4a,.wav,.ogg';
      inp.onchange = async () => {
        const file = inp.files && inp.files[0];
        if (!file) return;
        const ok = await saveCustomAudio(file);
        if (ok && root.UIRenderer && root.UIRenderer.showToast) {
          root.UIRenderer.showToast('🎵 হনুমান চালিশার অডিও সেভ হয়েছে!', '✅', 'border-emerald-400');
        }
        redraw();
        setTimeout(startDevotionalBg, 50);
      };
      inp.click();
    } catch (e) {}
  }

  async function clearCustomAudio() {
    stopCustomAudio();
    await removeCustomAudio();
    if (root.UIRenderer && root.UIRenderer.showToast) {
      root.UIRenderer.showToast('কাস্টম অডিও সরানো হয়েছে।', '🗑️', 'border-amber-300');
    }
    redraw();
    setTimeout(startDevotionalBg, 50);
  }

  function playCustomTrack() {
    return new Promise(async (resolve) => {
      const blob = await getCustomAudio();
      if (!blob) return resolve(false);
      try {
        stopCustomAudio();
        const url = URL.createObjectURL(blob);
        _hcObjUrl = url;
        const a = new Audio(url);
        a.volume = (root.HumanVoiceEngine && typeof root.HumanVoiceEngine.getBgVolume === 'function')
          ? Math.max(0.2, Math.min(1, root.HumanVoiceEngine.getBgVolume() * 1.4))
          : 0.9;
        _hcAudioEl = a;
        if (root.NaturalAmbientAudio && root.NaturalAmbientAudio.stop) root.NaturalAmbientAudio.stop();
        a.onended = () => { stopCustomAudio(); _isReading = false; redraw(); setTimeout(startDevotionalBg, 40); resolve(true); };
        a.onerror = () => { stopCustomAudio(); resolve(false); };
        await a.play();
        resolve(true);
      } catch (e) { stopCustomAudio(); resolve(false); }
    });
  }

  function toggleSyncAdjust() {
    _syncAdjustMode = !_syncAdjustMode;
    _editingLineIdx = -1;
    if (root.SoundManager) root.SoundManager.click();
    redraw();
    setTimeout(startDevotionalBg, 50);
  }

  function nudgeLineOffset(sIdx, lIdx, delta) {
    const k = lineKey(sIdx, lIdx);
    const next = Number((getLineOffset(sIdx, lIdx) + Number(delta || 0)).toFixed(1));
    _hcSync.offsets[k] = next;
    saveHcSync();
    const badge = document.querySelector(`[data-hc-off="${lIdx}"]`);
    if (badge) badge.textContent = `${next >= 0 ? '+' : ''}${next.toFixed(1)}s`;
    return true;
  }

  function openLineEdit(lIdx) {
    _editingLineIdx = _editingLineIdx === lIdx ? -1 : lIdx;
    redraw();
    setTimeout(() => {
      startDevotionalBg();
      const inp = document.getElementById(`hc-edit-inp-${lIdx}`);
      if (inp) { inp.focus(); try { inp.select(); } catch (e) {} }
    }, 50);
  }

  function editLineText(sIdx, lIdx, newText) {
    const slide = SLIDES[sIdx];
    if (!slide || !slide.lines[lIdx]) return false;
    const k = lineKey(sIdx, lIdx);
    const clean = String(newText == null ? '' : newText).trim();
    if (!clean || clean === slide.lines[lIdx]) delete _hcSync.texts[k];
    else _hcSync.texts[k] = clean;
    saveHcSync();
    _editingLineIdx = -1;
    redraw();
    setTimeout(startDevotionalBg, 50);
    return true;
  }

  function resetSync() {
    _hcSync = { offsets: {}, texts: {} };
    _editingLineIdx = -1;
    saveHcSync();
    redraw();
    setTimeout(startDevotionalBg, 50);
    if (root.UIRenderer && root.UIRenderer.showToast) {
      root.UIRenderer.showToast('⏱️ ডিফল্ট টাইমিং ও লেখা রিসেট হয়েছে।', '✅', 'border-cyan-300');
    }
  }

  function stopBgAnim() {
    if (_bgRaf) { cancelAnimationFrame(_bgRaf); _bgRaf = null; }
  }

  // Warm saffron-golden canvas with glowing flickering diya (প্রদীপ) & drifting marigold/lotus petals
  function startDevotionalBg() {
    stopBgAnim();
    const canvas = document.getElementById('hc-bg-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const petals = Array.from({ length: 16 }, () => ({
      x: Math.random() * 360,
      y: Math.random() * 520,
      r: 4 + Math.random() * 5,
      sp: 0.35 + Math.random() * 0.45,
      dr: (Math.random() - 0.5) * 0.6,
      rot: Math.random() * Math.PI * 2,
      col: Math.random() > 0.38 ? '#f59e0b' : '#f472b6'
    }));

    function draw() {
      if (!canvas.isConnected) { stopBgAnim(); return; }
      const dpr = Math.min(2, root.devicePixelRatio || 1);
      const W = canvas.clientWidth || 340;
      const H = canvas.clientHeight || 420;
      if (canvas.width !== Math.round(W * dpr) || canvas.height !== Math.round(H * dpr)) {
        canvas.width = Math.round(W * dpr);
        canvas.height = Math.round(H * dpr);
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const t = performance.now() / 1000;

      // Warm saffron-golden radial glow
      const bg = ctx.createLinearGradient(0, 0, 0, H);
      bg.addColorStop(0, '#431407');
      bg.addColorStop(0.5, '#7c2d12');
      bg.addColorStop(1, '#2a0f08');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);

      const glowR = 115 + Math.sin(t * 2.5) * 10;
      const rg = ctx.createRadialGradient(W / 2, H - 48, 8, W / 2, H - 48, glowR);
      rg.addColorStop(0, 'rgba(253,224,71,0.52)');
      rg.addColorStop(0.5, 'rgba(251,146,60,0.20)');
      rg.addColorStop(1, 'rgba(251,146,60,0)');
      ctx.fillStyle = rg; ctx.fillRect(0, 0, W, H);

      // Drifting marigold & lotus petals
      petals.forEach((p) => {
        p.y += p.sp;
        p.x += Math.sin(t + p.rot) * 0.45 + p.dr * 0.15;
        p.rot += 0.012;
        if (p.y > H + 12) { p.y = -12; p.x = Math.random() * W; }
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.col;
        ctx.globalAlpha = 0.72;
        ctx.beginPath(); ctx.ellipse(0, 0, p.r, p.r * 0.55, 0, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      });

      // Softly glowing diya (প্রদীপ) at bottom center
      const dx = W / 2, dy = H - 28;
      ctx.fillStyle = '#b45309';
      ctx.beginPath(); ctx.ellipse(dx, dy, 28, 10, 0, 0, Math.PI); ctx.fill();
      ctx.fillStyle = '#d97706';
      ctx.beginPath(); ctx.ellipse(dx, dy - 2, 24, 5, 0, 0, Math.PI * 2); ctx.fill();
      // Flickering flame
      const flk = Math.sin(t * 9) * 2;
      ctx.fillStyle = '#fb923c';
      ctx.beginPath(); ctx.moveTo(dx, dy - 34 + flk * 0.5); ctx.quadraticCurveTo(dx + 10, dy - 14, dx, dy - 5); ctx.quadraticCurveTo(dx - 10, dy - 14, dx, dy - 34 + flk * 0.5); ctx.fill();
      ctx.fillStyle = '#fef08a';
      ctx.beginPath(); ctx.moveTo(dx, dy - 24 + flk * 0.3); ctx.quadraticCurveTo(dx + 5, dy - 12, dx, dy - 6); ctx.quadraticCurveTo(dx - 5, dy - 12, dx, dy - 24 + flk * 0.3); ctx.fill();

      _bgRaf = requestAnimationFrame(draw);
    }
    _bgRaf = requestAnimationFrame(draw);
  }

  function startChalisaAudio() {
    if (root.NaturalAmbientAudio) root.NaturalAmbientAudio.play('devotional', 'chalisa');
  }

  function stopChalisa() {
    _tok += 1;
    _isReading = false;
    _lineIdx = -1;
    stopBgAnim();
    stopCustomAudio();
    if (root.HumanVoiceEngine) root.HumanVoiceEngine.stop();
    if (root.NaturalVoiceEngine) root.NaturalVoiceEngine.stop();
    if (root.NaturalAmbientAudio) root.NaturalAmbientAudio.stop();
  }

  function open() {
    _isOpen = true;
    getCustomAudio().then((b) => { if (b && _isOpen) { redraw(); setTimeout(startDevotionalBg, 50); } });
    redraw();
    setTimeout(() => {
      if (!_isOpen) return;
      startChalisaAudio();
      if (root.NaturalAmbientAudio) root.NaturalAmbientAudio.playChime('bell');
      startDevotionalBg();
    }, 50);
  }

  function forceClose() {
    stopChalisa();
    _isOpen = false;
  }

  function close() {
    forceClose();
    redraw();
  }

  function goSlide(idx) {
    _tok += 1;
    _isReading = false;
    _lineIdx = -1;
    _editingLineIdx = -1;
    _slideIdx = Math.max(0, Math.min(SLIDES.length - 1, idx));
    if (root.HumanVoiceEngine) root.HumanVoiceEngine.stop();
    redraw();
    setTimeout(startDevotionalBg, 50);
  }

  function toggleSlow() { _slowMode = !_slowMode; redraw(); setTimeout(startDevotionalBg, 50); }
  function toggleAutoAdvance() { _autoAdvance = !_autoAdvance; redraw(); setTimeout(startDevotionalBg, 50); }

  function highlightLine(idx) {
    document.querySelectorAll('[data-hc-line]').forEach((el) => {
      const i = Number(el.getAttribute('data-hc-line'));
      el.className = i === idx
        ? 'w-full rounded-2xl px-3.5 py-2.5 bg-amber-300/30 border border-amber-200 text-amber-50 font-black text-lg leading-relaxed transition-all shadow-lg'
        : 'w-full rounded-2xl px-3.5 py-2 text-amber-100/95 font-bold text-lg leading-relaxed transition-all hover:bg-white/10';
    });
  }

  function speakLine(sIdx, lIdx) {
    const txt = getSlideLine(sIdx, lIdx);
    if (!txt) return;
    const rate = _slowMode ? 0.80 : 0.90;
    if (root.HumanVoiceEngine) {
      root.HumanVoiceEngine.speak(txt, 'bn-IN', { force: true, mode: 'mantra', rate, pitch: 1.02 });
    } else if (root.NaturalVoiceEngine) {
      root.NaturalVoiceEngine.speak(txt, 'bn-IN', { force: true, mode: 'mantra', rate, pitch: 1.02 });
    }
  }

  async function readCurrentSlide(autoLoop = true) {
    if (_isReading) {
      _tok += 1;
      _isReading = false;
      stopCustomAudio();
      if (root.HumanVoiceEngine) root.HumanVoiceEngine.stop();
      if (root.NaturalAmbientAudio) root.NaturalAmbientAudio.setDuck(false);
      redraw(); setTimeout(startDevotionalBg, 50);
      return;
    }
    const myTok = ++_tok;
    _isReading = true;
    const playBtn = document.getElementById('hc-play-btn');
    if (playBtn) playBtn.textContent = '⏹ থামান';

    // Prefer user-selected custom audio MP3 if available
    if (_hasCustomAudio) {
      const ok = await playCustomTrack();
      if (ok) return;
    }

    if (root.NaturalAmbientAudio) root.NaturalAmbientAudio.setDuck(true);

    while (_isReading && myTok === _tok) {
      const slide = SLIDES[_slideIdx];
      for (let i = 0; i < slide.lines.length; i++) {
        if (myTok !== _tok) break;
        _lineIdx = i;
        highlightLine(i);
        const lineText = getSlideLine(_slideIdx, i);
        const offMs = Math.max(0, Math.round(getLineOffset(_slideIdx, i) * 1000));
        const rate = _slowMode ? 0.80 : 0.90;
        if (root.HumanVoiceEngine) {
          await root.HumanVoiceEngine.speak(lineText, 'bn-IN', { force: true, mode: 'mantra', rate, pitch: 1.02 });
        } else if (root.NaturalVoiceEngine) {
          await root.NaturalVoiceEngine.speak(lineText, 'bn-IN', { force: true, mode: 'mantra', rate, pitch: 1.02 });
        } else {
          await new Promise((r) => setTimeout(r, 2400));
        }
        if (myTok !== _tok) break;
        await new Promise((r) => setTimeout(r, (_slowMode ? 480 : 320) + offMs));
      }
      if (myTok !== _tok) break;
      if (autoLoop && _autoAdvance && _slideIdx < SLIDES.length - 1) {
        _slideIdx += 1;
        _lineIdx = -1;
        redraw();
        setTimeout(startDevotionalBg, 40);
        await new Promise((r) => setTimeout(r, 550));
      } else {
        break;
      }
    }
    if (myTok === _tok) {
      _isReading = false;
      _lineIdx = -1;
      if (root.NaturalAmbientAudio) root.NaturalAmbientAudio.setDuck(false);
      redraw(); setTimeout(startDevotionalBg, 40);
    }
  }

  function redraw() {
    const cur = root.Router && root.Router.currentScreen;
    if (root.UIRenderer && (cur === 'adarshalipi' || cur === 'prayers')) {
      root.UIRenderer.renderScreen(cur);
    }
  }

  function renderLauncherCard() {
    return `
      <button type="button" onclick="HanumanChalisa.open()" class="btn-3d w-full rounded-3xl p-4 bg-gradient-to-r from-amber-700 via-orange-600 to-amber-700 border-2 border-amber-300/80 shadow-xl flex items-center justify-between gap-3 text-left mb-3">
        <div class="flex items-center gap-3 min-w-0">
          <div class="w-14 h-14 rounded-2xl bg-amber-300/25 border border-amber-200/70 flex items-center justify-center text-3xl shrink-0">🪔</div>
          <div class="min-w-0">
            <div class="font-display font-black text-base text-amber-50">শ্রী হনুমান চালিশা</div>
            <div class="text-[11px] font-semibold text-amber-100/90 leading-snug">দোহা + সম্পূর্ণ ৪০ চৌপাই · সরল অর্থ, ধীরে পাঠ ও ভক্তিমূলক তানপুরা-বাঁশি সুর</div>
          </div>
        </div>
        <span class="px-3 py-1.5 rounded-xl bg-amber-200 text-amber-950 font-black text-xs shrink-0">পড়ুন →</span>
      </button>
    `;
  }

  function renderScreen() {
    const slide = SLIDES[_slideIdx] || SLIDES[0];
    setTimeout(startDevotionalBg, 60);
    const ambientCtrl = root.NaturalAmbientAudio
      ? root.NaturalAmbientAudio.renderMiniControl('chalisa', 'devotional', 'setTimeout(()=>HanumanChalisa.startDevotionalBg(),40)')
      : '';
    return `
      <div class="space-y-3">
        <div class="flex items-center justify-between gap-2">
          <button type="button" onclick="HanumanChalisa.close()" class="btn-3d px-3 py-1.5 rounded-xl glass-card border border-amber-300/40 text-xs font-black text-amber-200">← প্রার্থনায় ফিরুন</button>
          <div class="px-3 py-1 rounded-full bg-amber-500/20 border border-amber-300/50 text-[11px] font-black text-amber-100">পদ ${_slideIdx + 1}/${SLIDES.length} · ${esc(slide.label)}</div>
        </div>

        ${ambientCtrl}
        ${root.HumanVoiceEngine && root.HumanVoiceEngine.renderSpeedVolumeBar ? root.HumanVoiceEngine.renderSpeedVolumeBar('hc') : ''}

        <div class="flex items-center gap-2">
          <button type="button" onclick="HanumanChalisa.pickCustomAudio()" class="btn-3d flex-1 py-2 px-3 rounded-xl bg-amber-400/15 border border-amber-300/45 text-[10.5px] font-black text-amber-200">${_hasCustomAudio ? '🎵 ফোন থেকে অডিও পরিবর্তন করুন' : '🎵 ফোন থেকে অডিও সেট করুন (Select Audio from Device)'}</button>
          ${_hasCustomAudio ? `<button type="button" onclick="HanumanChalisa.clearCustomAudio()" class="btn-3d px-3 py-2 rounded-xl bg-rose-500/20 border border-rose-400/40 text-[10.5px] font-black text-rose-200">🗑️</button>` : ''}
        </div>

        <div class="flex items-center justify-between gap-2">
          <button type="button" onclick="HanumanChalisa.toggleSyncAdjust()" class="px-2.5 py-1 rounded-full text-[9.5px] font-bold border transition-all ${_syncAdjustMode ? 'bg-emerald-400/25 border-emerald-300 text-emerald-200' : 'bg-white/5 border-white/15 text-slate-200'}">${_syncAdjustMode ? '⏱️ লিরিক টাইমিং অ্যাডজাস্ট: চালু' : '⏱️ লিরিক টাইমিং অ্যাডজাস্ট'}</button>
          ${_syncAdjustMode ? `<button type="button" onclick="HanumanChalisa.resetSync()" class="px-2.5 py-1 rounded-full text-[9.5px] font-bold bg-rose-500/15 border border-rose-300/35 text-rose-200">↺ রিসেট</button>` : ''}
        </div>

        <div class="relative rounded-3xl overflow-hidden border-2 border-amber-300/65 shadow-2xl min-h-[370px] flex flex-col justify-between p-4">
          <canvas id="hc-bg-canvas" class="absolute inset-0 w-full h-full block"></canvas>
          <div class="relative z-10 flex items-center justify-between gap-2 flex-wrap">
            <span class="px-2.5 py-1 rounded-full bg-black/35 border border-amber-200/40 text-[10.5px] font-black text-amber-200">🪔 ${esc(slide.label)}</span>
            <div class="flex items-center gap-1.5">
              <button type="button" onclick="HanumanChalisa.toggleSlow()" class="px-2.5 py-1 rounded-full text-[10px] font-black border ${_slowMode ? 'bg-amber-300 text-amber-950 border-white' : 'bg-black/35 text-amber-100 border-amber-200/40'}">🐢 ধীরে (0.8x)</button>
              <button type="button" onclick="HanumanChalisa.toggleAutoAdvance()" class="px-2.5 py-1 rounded-full text-[10px] font-black border ${_autoAdvance ? 'bg-emerald-400/85 text-slate-950 border-white' : 'bg-black/35 text-slate-200 border-white/25'}">↻ অটো</button>
            </div>
          </div>

          <div class="relative z-10 my-4 space-y-2 text-center bg-black/28 backdrop-blur-[2px] rounded-2xl p-3.5 border border-amber-200/25">
            ${slide.lines.map((rawLn, idx) => {
              const ln = getSlideLine(_slideIdx, idx);
              const off = getLineOffset(_slideIdx, idx);
              if (!_syncAdjustMode) {
                return `<button type="button" data-hc-line="${idx}" onclick="HanumanChalisa.speakLine(${_slideIdx}, ${idx})" class="w-full rounded-2xl px-3.5 py-2 ${_lineIdx === idx ? 'bg-amber-300/30 border border-amber-200 text-amber-50 font-black' : 'text-amber-100/95 font-bold hover:bg-white/10'} text-lg leading-relaxed transition-all">${esc(ln)}</button>`;
              }
              const isEd = _editingLineIdx === idx;
              return `
                <div data-hc-line="${idx}" class="w-full rounded-2xl px-3 py-2 ${_lineIdx === idx ? 'bg-amber-300/30 border border-amber-200 text-amber-50 font-black' : 'text-amber-100/95 font-bold bg-black/20'} space-y-1.5">
                  <div role="button" tabindex="0" onclick="HanumanChalisa.speakLine(${_slideIdx}, ${idx})" class="text-base leading-relaxed cursor-pointer">${esc(ln)}</div>
                  <div class="flex items-center justify-center gap-1.5 flex-wrap">
                    <span data-hc-off="${idx}" class="text-[10px] font-mono px-1.5 py-0.5 rounded-md bg-black/40 text-amber-200">${off >= 0 ? '+' : ''}${off.toFixed(1)}s</span>
                    <button type="button" onclick="HanumanChalisa.nudgeLineOffset(${_slideIdx}, ${idx}, -0.5)" class="px-2 py-0.5 rounded-md bg-white/15 border border-white/25 text-[10px] font-black text-cyan-200">−0.5s</button>
                    <button type="button" onclick="HanumanChalisa.nudgeLineOffset(${_slideIdx}, ${idx}, 0.5)" class="px-2 py-0.5 rounded-md bg-white/15 border border-white/25 text-[10px] font-black text-cyan-200">+0.5s</button>
                    <button type="button" onclick="HanumanChalisa.openLineEdit(${idx})" class="px-2 py-0.5 rounded-md bg-amber-400/25 border border-amber-300/50 text-[10px] font-black text-amber-100">✏️</button>
                  </div>
                  ${isEd ? `
                    <div class="flex items-center gap-1.5 pt-1">
                      <input id="hc-edit-inp-${idx}" type="text" value="${esc(ln)}" onkeydown="if(event.key==='Enter')HanumanChalisa.editLineText(${_slideIdx},${idx},this.value)" class="flex-1 rounded-lg bg-slate-950/90 border border-amber-300/60 px-2.5 py-1.5 text-xs text-white" />
                      <button type="button" onclick="HanumanChalisa.editLineText(${_slideIdx}, ${idx}, document.getElementById('hc-edit-inp-${idx}').value)" class="px-2.5 py-1.5 rounded-lg bg-emerald-400 text-slate-950 text-[10px] font-black">✓</button>
                      <button type="button" onclick="HanumanChalisa.openLineEdit(-1)" class="px-2 py-1.5 rounded-lg bg-white/10 text-slate-200 text-[10px] font-black">✕</button>
                    </div>
                  ` : ''}
                </div>
              `;
            }).join('')}
          </div>

          <div class="relative z-10 mb-7 rounded-2xl bg-black/45 border border-amber-300/35 px-3.5 py-2.5 text-center">
            <div class="text-[10px] font-black text-amber-300 mb-0.5">সরল অর্থ:</div>
            <div class="text-xs text-amber-50 leading-relaxed">${esc(slide.meaning)}</div>
          </div>
        </div>

        <div class="grid grid-cols-3 gap-2">
          <button type="button" ${_slideIdx === 0 ? 'disabled' : ''} onclick="HanumanChalisa.goSlide(${_slideIdx - 1})" class="btn-3d py-2.5 rounded-xl glass-card border border-white/20 text-xs font-black text-white ${_slideIdx === 0 ? 'opacity-40' : ''}">← আগের পদ</button>
          <button id="hc-play-btn" type="button" onclick="HanumanChalisa.readCurrentSlide(true)" class="btn-3d btn-3d-gold py-2.5 rounded-xl font-display font-black text-xs text-slate-950">${_isReading ? '⏹ থামান' : '▶️ শুনুন'}</button>
          <button type="button" ${_slideIdx >= SLIDES.length - 1 ? 'disabled' : ''} onclick="HanumanChalisa.goSlide(${_slideIdx + 1})" class="btn-3d py-2.5 rounded-xl glass-card border border-white/20 text-xs font-black text-white ${_slideIdx >= SLIDES.length - 1 ? 'opacity-40' : ''}">পরের পদ →</button>
        </div>

        <div class="flex gap-1 overflow-x-auto no-scrollbar pb-1">
          ${SLIDES.map((s, idx) => `
            <button type="button" onclick="HanumanChalisa.goSlide(${idx})" class="px-2.5 py-1.5 rounded-lg text-[10px] font-bold whitespace-nowrap shrink-0 border ${_slideIdx === idx ? 'bg-amber-400 text-slate-950 border-white font-black' : 'bg-white/5 text-amber-100/80 border-white/15'}">${idx + 1}</button>
          `).join('')}
        </div>
      </div>
    `;
  }

  root.HanumanChalisa = {
    SLIDES,
    isOpen: () => _isOpen,
    open,
    close,
    forceClose,
    stop: stopChalisa,
    goSlide,
    toggleSlow,
    toggleAutoAdvance,
    readCurrentSlide,
    speakLine,
    pickCustomAudio,
    clearCustomAudio,
    toggleSyncAdjust,
    nudgeLineOffset,
    openLineEdit,
    editLineText,
    resetSync,
    startDevotionalBg,
    renderLauncherCard,
    renderScreen
  };
})(window);
