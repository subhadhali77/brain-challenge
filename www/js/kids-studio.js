/**
 * Brain Challenge — KidsStudio (Interactive Tracing, Drawing & Coloring Book, Odd One Out, Word Builder)
 * Preserves all existing features & uses only warm acoustic chimes (ZERO harsh synthetic beeps).
 */
(function (root) {
  'use strict';

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function speakBn(text, mode = 'rhyme') {
    if (root.HumanVoiceEngine) return root.HumanVoiceEngine.speak(text, 'bn-IN', { force: true, mode, pitch: 1.04 });
    if (root.NaturalVoiceEngine) return root.NaturalVoiceEngine.speak(text, 'bn-IN', { force: true, mode, pitch: 1.04 });
    if (root.VoiceEngine) return root.VoiceEngine.speak(text, 'bn-IN', { force: true, chime: false });
  }

  function chime(kind = 'gentle') {
    if (root.NaturalAmbientAudio && root.NaturalAmbientAudio.playChime) root.NaturalAmbientAudio.playChime(kind);
  }

  /* --------------------------------------------------------------------------
   * 3.1 STRICT CHECKPOINT TRACING BOARD (স্বরবর্ণ অ–ঔ, ব্যঞ্জনবর্ণ ক–ঁ, সংখ্যা ১–১০)
   * -------------------------------------------------------------------------- */
  const SWAR_LIST = ['অ','আ','ই','ঈ','উ','ঊ','ঋ','এ','ঐ','ও','ঔ'];
  const BYANJON_LIST = ['ক','খ','গ','ঘ','ঙ','চ','ছ','জ','ঝ','ঞ','ট','ঠ','ড','ঢ','ণ','ত','থ','দ','ধ','ন','প','ফ','ব','ভ','ম','য','র','ল','শ','ষ','স','হ','ড়','ঢ়','য়','ৎ','ং','ঃ','ঁ'];
  const NUM_LIST = ['১','২','৩','৪','৫','৬','৭','৮','৯','১০'];

  const WORD_TRACE_LIST = ['আম', 'জাম', 'কাঁঠাল', 'মা', 'বাবা', 'বই', 'Apple', 'Ball', 'Cat'];
  let _customNum = 1;
  let _customText = 'আম';

  let _traceGroup = 'swar'; // 'swar' | 'byanjon' | 'num' | 'words' | 'custom'
  let _traceChar = 'অ';

  function toBnNum(n) {
    return String(n).replace(/[0-9]/g, (d) => '০১২৩৪৫৬৭৮৯'[Number(d)]);
  }

  function activeTraceList() {
    if (_traceGroup === 'byanjon') return BYANJON_LIST;
    if (_traceGroup === 'num') return Array.from({ length: 12 }, (_, i) => toBnNum(Math.max(1, _customNum) + i));
    if (_traceGroup === 'words') return WORD_TRACE_LIST;
    if (_traceGroup === 'custom') return [_customText || 'অ'];
    return SWAR_LIST;
  }

  function setTraceGroup(grp) {
    _traceGroup = ['swar', 'byanjon', 'num', 'words', 'custom'].includes(grp) ? grp : 'swar';
    _traceChar = activeTraceList()[0];
    chime('gentle');
    redrawHost();
  }

  function setCustomTraceInput(val) {
    const clean = String(val || '').trim().slice(0, 14);
    if (!clean) return;
    _customText = clean;
    _traceGroup = 'custom';
    _traceChar = clean;
    redrawHost();
  }

  function stepUnlimitedNum(delta) {
    _customNum = Math.max(1, _customNum + delta);
    _traceGroup = 'num';
    _traceChar = toBnNum(_customNum);
    redrawHost();
  }

  function setTraceChar(ch) {
    if (SWAR_LIST.includes(ch)) _traceGroup = 'swar';
    else if (WORD_TRACE_LIST.includes(ch)) _traceGroup = 'words';
    else if (BYANJON_LIST.includes(ch)) _traceGroup = 'byanjon';
    _traceChar = ch;
    speakBn(`${ch}। এসো, নম্বর দেখে "${ch}" লিখি।`);
    redrawHost();
  }

  function stepTraceChar(delta) {
    const list = activeTraceList();
    const idx = Math.max(0, list.indexOf(_traceChar));
    const next = list[(idx + delta + list.length) % list.length];
    setTraceChar(next);
  }

  function mountTracingBoard() {
    const canvas = document.getElementById('ks-trace-canvas');
    if (!canvas || !root.TracingValidator) return;
    root.TracingValidator.mount(canvas, _traceChar, {
      lang: 'bn',
      autoGuide: true,
      onComplete: () => {
        if (root.UIRenderer && root.UIRenderer.showToast) {
          root.UIRenderer.showToast(`🎉 শাবাশ! "${_traceChar}" নিখুঁত লেখা হয়েছে! (+২ স্টার)`, '⭐', 'border-emerald-400');
        }
        speakBn(`শাবাশ! তুমি দারুণভাবে ${_traceChar} লিখেছো।`);
      }
    });
  }

  function renderTracing() {
    const list = activeTraceList();
    setTimeout(mountTracingBoard, 60);
    return `
      <div class="space-y-3">
        <div class="grid grid-cols-5 gap-1">
          <button type="button" onclick="KidsStudio.setTraceGroup('swar')" class="btn-3d py-2 rounded-xl text-[9.5px] font-black border ${_traceGroup === 'swar' ? 'bg-amber-400 text-slate-950 border-amber-200' : 'glass-card text-amber-100 border-white/15'}">স্বরবর্ণ</button>
          <button type="button" onclick="KidsStudio.setTraceGroup('byanjon')" class="btn-3d py-2 rounded-xl text-[9.5px] font-black border ${_traceGroup === 'byanjon' ? 'bg-cyan-400 text-slate-950 border-cyan-200' : 'glass-card text-cyan-100 border-white/15'}">ব্যঞ্জন</button>
          <button type="button" onclick="KidsStudio.setTraceGroup('num')" class="btn-3d py-2 rounded-xl text-[9.5px] font-black border ${_traceGroup === 'num' ? 'bg-emerald-400 text-slate-950 border-emerald-200' : 'glass-card text-emerald-100 border-white/15'}">১→∞</button>
          <button type="button" onclick="KidsStudio.setTraceGroup('words')" class="btn-3d py-2 rounded-xl text-[9.5px] font-black border ${_traceGroup === 'words' ? 'bg-fuchsia-400 text-slate-950 border-fuchsia-200' : 'glass-card text-fuchsia-100 border-white/15'}">শব্দ</button>
          <button type="button" onclick="KidsStudio.setTraceGroup('custom')" class="btn-3d py-2 rounded-xl text-[9.5px] font-black border ${_traceGroup === 'custom' ? 'bg-rose-400 text-slate-950 border-rose-200' : 'glass-card text-rose-100 border-white/15'}">সলেট</button>
        </div>

        ${_traceGroup === 'num' ? `
          <div class="flex items-center gap-1.5 justify-center">
            <button type="button" onclick="KidsStudio.stepUnlimitedNum(-10)" class="btn-3d px-2.5 py-1 rounded-xl glass-card text-xs font-black text-emerald-200">−১০</button>
            <span class="text-[11px] font-black text-emerald-300">আনলিমিটেড সংখ্যা: ${toBnNum(_customNum)} – ${toBnNum(_customNum + 11)}</span>
            <button type="button" onclick="KidsStudio.stepUnlimitedNum(10)" class="btn-3d px-2.5 py-1 rounded-xl bg-emerald-500 text-slate-950 text-xs font-black">+১০</button>
          </div>
        ` : _traceGroup === 'custom' ? `
          <div class="flex items-center gap-1.5">
            <input id="ks-custom-slate-inp" type="text" maxlength="14" value="${esc(_customText)}" placeholder="যেকোনো নাম, শব্দ বা সংখ্যা লিখুন..." class="flex-1 rounded-xl bg-slate-950 border border-cyan-400/50 px-3 py-1.5 text-xs font-bold text-white" style="user-select:text;-webkit-user-select:text;" />
            <button type="button" onclick="KidsStudio.setCustomTraceInput(document.getElementById('ks-custom-slate-inp').value)" class="btn-3d px-3 py-1.5 rounded-xl bg-amber-400 text-slate-950 text-xs font-black">ডট গাইড ✓</button>
          </div>
        ` : ''}

        <div class="flex gap-1.5 overflow-x-auto no-scrollbar pb-1">
          ${list.map((ch) => `
            <button type="button" onclick="KidsStudio.setTraceChar('${esc(ch)}')" class="btn-3d min-w-[40px] h-10 px-2 rounded-xl font-display font-black text-base shrink-0 border ${_traceChar === ch ? 'bg-gradient-to-br from-amber-300 to-orange-500 text-slate-950 border-white' : 'glass-card text-white border-white/15'}">${esc(ch)}</button>
          `).join('')}
        </div>

        <div class="glossy-3d-card rounded-3xl p-3 border border-cyan-300/40 space-y-2.5">
          <div class="flex items-center justify-between gap-2">
            <div class="flex items-center gap-2">
              <span class="w-10 h-10 rounded-xl bg-amber-400/20 border border-amber-300/50 flex items-center justify-center font-display font-black text-2xl text-amber-200">${_traceChar}</span>
              <div>
                <div class="text-xs font-black text-white">হাতেখড়ি বোর্ড</div>
                <div id="kids-trace-status" class="text-[10.5px] font-semibold text-cyan-200 leading-tight">হালকা ডটেড দাগের উপর দিয়ে "${_traceChar}" লেখো!</div>
              </div>
            </div>
            <button type="button" onclick="KidsStudio.speakBn('${_traceChar}. হালকা ডটেড দাগের উপর দিয়ে লেখো.')" class="btn-3d w-9 h-9 rounded-xl bg-amber-400 text-slate-950 font-black text-sm shrink-0">🔊</button>
          </div>

          <div class="grid grid-cols-2 gap-2">
            <button type="button" data-trace-mode="trace" onclick="TracingValidator.setMode('trace')" class="py-1.5 rounded-xl text-[11px] font-black bg-amber-400 text-slate-950 shadow">✍️ দাগ মেনে লেখো</button>
            <button type="button" data-trace-mode="look" onclick="TracingValidator.setMode('look')" class="py-1.5 rounded-xl text-[11px] font-bold glass-card text-sky-100">👀 দেখে নিজে লেখো</button>
          </div>

          <div class="rounded-2xl bg-slate-950/90 border-2 border-indigo-400/45 overflow-hidden relative flex items-center justify-center">
            <canvas id="ks-trace-canvas" width="300" height="250" class="w-full touch-none block" style="max-width:340px; height:250px;"></canvas>
          </div>

          <div class="flex items-center justify-between text-[11px] px-1">
            <span class="text-slate-300">কভারেজ: <strong id="kids-trace-steps" class="text-amber-300 tabular-nums">0%</strong></span>
            <span class="text-slate-300">সঠিকতা: <strong id="kids-trace-accuracy" class="text-slate-300 tabular-nums">0%</strong></span>
          </div>

          <div class="grid grid-cols-4 gap-1.5">
            <button type="button" onclick="TracingValidator.replay()" class="btn-3d py-2 rounded-xl bg-cyan-500/20 border border-cyan-300/45 text-[10.5px] font-black text-cyan-100">▶️ গাইড</button>
            <button id="kids-eraser-btn" type="button" onclick="TracingValidator.toggleEraser()" class="btn-3d glass-card py-2 rounded-xl text-[10.5px] font-bold text-rose-200">🧽 রাবার</button>
            <button type="button" onclick="TracingValidator.clear()" class="btn-3d glass-card py-2 rounded-xl text-[10.5px] font-bold text-slate-200">↺ মুছুন</button>
            <button type="button" onclick="TracingValidator.checkNow()" class="btn-3d btn-3d-gold py-2 rounded-xl text-[10.5px] font-black text-slate-950">✓ হয়ে গেছে</button>
          </div>

          <div class="grid grid-cols-2 gap-2 pt-1">
            <button type="button" onclick="KidsStudio.stepTraceChar(-1)" class="btn-3d py-2 rounded-xl glass-card text-xs font-black text-white">← আগেরটি</button>
            <button type="button" onclick="KidsStudio.stepTraceChar(1)" class="btn-3d py-2 rounded-xl bg-indigo-500/40 border border-indigo-300/45 text-xs font-black text-white">পরেরটি →</button>
          </div>
        </div>
      </div>
    `;
  }

  /* --------------------------------------------------------------------------
   * 3.2 KIDS FREEHAND DRAWING & COLORING BOOK STUDIO (ছবি আঁকা ও রঙ করার খাতা)
   * -------------------------------------------------------------------------- */
  const PALETTE = ['#EF4444','#F97316','#FACC15','#22C55E','#06B6D4','#2563EB','#8B5CF6','#EC4899','#92400E','#0F172A','#64748B','#FFFFFF'];
  const COLORING_CATEGORIES = [
    { id: 'nature', label: 'প্রকৃতি ও ঘরবাড়ি', icon: '🏡' },
    { id: 'animals', label: 'পশু ও পাখি', icon: '🦋' },
    { id: 'fruits', label: 'ফল ও ফুল', icon: '🌸' },
    { id: 'vehicles', label: 'যানবাহন', icon: '🚗' },
    { id: 'shapes', label: 'জ্যামিতিক শেপ', icon: '🔷' },
    { id: 'festive', label: 'উৎসব ও খেলনা', icon: '🪁' }
  ];

  const COLORING_PAGES = [
    // nature (7)
    { id: 'palm', cat: 'nature', label: 'তালগাছ', icon: '🌴' },
    { id: 'house', cat: 'nature', label: 'ঘরবাড়ি', icon: '🏠' },
    { id: 'sun', cat: 'nature', label: 'সূর্য', icon: '☀️' },
    { id: 'cloud_rain', cat: 'nature', label: 'মেঘ ও বৃষ্টি', icon: '🌧️' },
    { id: 'mountain', cat: 'nature', label: 'পাহাড়', icon: '⛰️' },
    { id: 'rainbow', cat: 'nature', label: 'রংধনু', icon: '🌈' },
    { id: 'moon_stars', cat: 'nature', label: 'চাঁদ ও তারা', icon: '🌙' },
    // animals (7)
    { id: 'fish', cat: 'animals', label: 'মাছ', icon: '🐟' },
    { id: 'butterfly', cat: 'animals', label: 'প্রজাপতি', icon: '🦋' },
    { id: 'cat', cat: 'animals', label: 'বিড়াল', icon: '🐱' },
    { id: 'duck', cat: 'animals', label: 'হাঁস', icon: '🦆' },
    { id: 'elephant', cat: 'animals', label: 'হাতি', icon: '🐘' },
    { id: 'bird', cat: 'animals', label: 'পাখি', icon: '🐦' },
    { id: 'turtle', cat: 'animals', label: 'কচ্ছপ', icon: '🐢' },
    // fruits (7)
    { id: 'apple', cat: 'fruits', label: 'আপেল', icon: '🍎' },
    { id: 'mango', cat: 'fruits', label: 'আম', icon: '🥭' },
    { id: 'banana', cat: 'fruits', label: 'কলা', icon: '🍌' },
    { id: 'grapes', cat: 'fruits', label: 'আঙুর', icon: '🍇' },
    { id: 'flower', cat: 'fruits', label: 'ফুল', icon: '🌸' },
    { id: 'lotus', cat: 'fruits', label: 'পদ্ম', icon: '🪷' },
    { id: 'sunflower', cat: 'fruits', label: 'সূর্যমুখী', icon: '🌻' },
    // vehicles (7)
    { id: 'boat', cat: 'vehicles', label: 'নৌকা', icon: '⛵' },
    { id: 'car', cat: 'vehicles', label: 'গাড়ি', icon: '🚗' },
    { id: 'bus', cat: 'vehicles', label: 'বাস', icon: '🚌' },
    { id: 'train', cat: 'vehicles', label: 'ট্রেন', icon: '🚂' },
    { id: 'airplane', cat: 'vehicles', label: 'উড়োজাহাজ', icon: '✈️' },
    { id: 'rocket', cat: 'vehicles', label: 'রকেট', icon: '🚀' },
    { id: 'bicycle', cat: 'vehicles', label: 'সাইকেল', icon: '🚲' },
    // shapes (7)
    { id: 'circle_art', cat: 'shapes', label: 'বৃত্ত নকশা', icon: '⭕' },
    { id: 'star', cat: 'shapes', label: 'তারা', icon: '⭐' },
    { id: 'heart', cat: 'shapes', label: 'হৃদয়', icon: '❤️' },
    { id: 'triangle', cat: 'shapes', label: 'ত্রিভুজ', icon: '🔺' },
    { id: 'hexagon', cat: 'shapes', label: 'ষড়ভুজ', icon: '⬡' },
    { id: 'diamond', cat: 'shapes', label: 'হীরা', icon: '💎' },
    { id: 'mandala', cat: 'shapes', label: 'মন্ডলা আর্ট', icon: '✳️' },
    // festive (7)
    { id: 'kite', cat: 'festive', label: 'ঘুড়ি', icon: '🪁' },
    { id: 'balloon', cat: 'festive', label: 'বেলুন', icon: '🎈' },
    { id: 'diya', cat: 'festive', label: 'প্রদীপ', icon: '🪔' },
    { id: 'umbrella', cat: 'festive', label: 'ছাতা', icon: '☂️' },
    { id: 'gift', cat: 'festive', label: 'উপহার', icon: '🎁' },
    { id: 'icecream', cat: 'festive', label: 'আইসক্রিম', icon: '🍦' },
    { id: 'drum', cat: 'festive', label: 'ঢোল', icon: '🥁' }
  ];

  let _drawMode = 'free'; // 'free' | 'color'
  let _drawColor = '#EF4444';
  let _brushSize = 8;
  let _isEraser = false;
  let _useBucket = false;
  let _colorCat = 'fruits';
  let _colorPage = 'apple';
  let _mandalaSeed = 1;
  let _undoStack = [];
  let _drawCtx = null;

  function seededRand(seed) {
    let s = seed % 2147483647;
    if (s <= 0) s += 2147483646;
    return () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
  }

  function drawRegularPoly(ctx, cx, cy, r, sides, rot = -Math.PI / 2) {
    ctx.beginPath();
    for (let i = 0; i < sides; i++) {
      const a = rot + (i * Math.PI * 2) / sides;
      const x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r;
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.closePath(); ctx.stroke();
  }

  function drawStar(ctx, cx, cy, outerR, innerR, pts = 5) {
    ctx.beginPath();
    for (let i = 0; i < pts * 2; i++) {
      const r = i % 2 === 0 ? outerR : innerR;
      const a = -Math.PI / 2 + (i * Math.PI) / pts;
      const x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r;
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.closePath(); ctx.stroke();
  }

  function drawMandalaOutline(ctx, cx, cy, seed) {
    const rnd = seededRand(seed);
    const petals = 6 + Math.floor(rnd() * 6) * 2; // 6,8,10,12,14,16
    const layers = 2 + Math.floor(rnd() * 2);
    ctx.beginPath(); ctx.arc(cx, cy, 108, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.arc(cx, cy, 86, 0, Math.PI * 2); ctx.stroke();
    for (let l = 0; l < layers; l++) {
      const dist = l === 0 ? 52 : 76;
      const pw = l === 0 ? 22 : 14;
      const ph = l === 0 ? 12 + rnd() * 6 : 10 + rnd() * 5;
      for (let i = 0; i < petals; i++) {
        const a = (i * Math.PI * 2) / petals + l * (Math.PI / petals);
        ctx.save();
        ctx.translate(cx + Math.cos(a) * dist, cy + Math.sin(a) * dist);
        ctx.rotate(a);
        ctx.beginPath(); ctx.ellipse(0, 0, pw, ph, 0, 0, Math.PI * 2); ctx.stroke();
        ctx.restore();
      }
    }
    ctx.beginPath(); ctx.arc(cx, cy, 28, 0, Math.PI * 2); ctx.fillStyle = '#FFFFFF'; ctx.fill(); ctx.stroke();
    drawStar(ctx, cx, cy, 24, 11, Math.min(8, petals));
  }

  function drawOutlineOnCanvas(ctx, pageId, w, h) {
    ctx.save();
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#111827';
    ctx.lineWidth = 3.5;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    const cx = w / 2, cy = h / 2;
    if (pageId === 'apple') {
      ctx.beginPath();
      ctx.moveTo(cx, cy - 52);
      ctx.bezierCurveTo(cx - 42, cy - 82, cx - 95, cy - 28, cx - 68, cy + 42);
      ctx.bezierCurveTo(cx - 50, cy + 84, cx - 10, cy + 82, cx, cy + 68);
      ctx.bezierCurveTo(cx + 10, cy + 82, cx + 50, cy + 84, cx + 68, cy + 42);
      ctx.bezierCurveTo(cx + 95, cy - 28, cx + 42, cy - 82, cx, cy - 52);
      ctx.closePath(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx, cy - 52); ctx.quadraticCurveTo(cx + 6, cy - 88, cx + 16, cy - 92); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx + 4, cy - 68); ctx.quadraticCurveTo(cx + 42, cy - 102, cx + 56, cy - 72); ctx.quadraticCurveTo(cx + 28, cy - 50, cx + 4, cy - 68); ctx.closePath(); ctx.stroke();
    } else if (pageId === 'fish') {
      ctx.beginPath(); ctx.ellipse(cx - 12, cy, 80, 48, 0, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx + 66, cy); ctx.lineTo(cx + 114, cy - 42); ctx.lineTo(cx + 104, cy); ctx.lineTo(cx + 114, cy + 42); ctx.closePath(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx - 32, cy - 44); ctx.quadraticCurveTo(cx, cy - 82, cx + 28, cy - 44); ctx.closePath(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx - 24, cy + 44); ctx.quadraticCurveTo(cx, cy + 74, cx + 22, cy + 44); ctx.closePath(); ctx.stroke();
      ctx.beginPath(); ctx.arc(cx - 56, cy - 10, 9, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.arc(cx - 58, cy - 10, 3, 0, Math.PI * 2); ctx.fillStyle = '#111827'; ctx.fill();
      ctx.beginPath(); ctx.arc(cx - 34, cy, 34, -0.7, 0.7); ctx.stroke();
    } else if (pageId === 'flower') {
      for (let i = 0; i < 6; i++) {
        const a = (i * Math.PI * 2) / 6;
        ctx.save(); ctx.translate(cx + Math.cos(a) * 44, cy - 18 + Math.sin(a) * 44); ctx.rotate(a);
        ctx.beginPath(); ctx.ellipse(0, 0, 28, 20, 0, 0, Math.PI * 2); ctx.stroke(); ctx.restore();
      }
      ctx.beginPath(); ctx.arc(cx, cy - 18, 22, 0, Math.PI * 2); ctx.fillStyle = '#FFFFFF'; ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx, cy + 54); ctx.lineTo(cx, cy + 116); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx, cy + 88); ctx.quadraticCurveTo(cx - 52, cy + 56, cx - 56, cy + 92); ctx.quadraticCurveTo(cx - 28, cy + 108, cx, cy + 88); ctx.closePath(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx, cy + 88); ctx.quadraticCurveTo(cx + 52, cy + 56, cx + 56, cy + 92); ctx.quadraticCurveTo(cx + 28, cy + 108, cx, cy + 88); ctx.closePath(); ctx.stroke();
    } else if (pageId === 'butterfly') {
      ctx.beginPath(); ctx.ellipse(cx - 52, cy - 26, 46, 36, -0.35, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(cx + 52, cy - 26, 46, 36, 0.35, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(cx - 40, cy + 32, 34, 28, 0.35, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(cx + 40, cy + 32, 34, 28, -0.35, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(cx, cy + 4, 12, 54, 0, 0, Math.PI * 2); ctx.fillStyle = '#FFFFFF'; ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.arc(cx, cy - 58, 12, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx - 6, cy - 68); ctx.quadraticCurveTo(cx - 26, cy - 96, cx - 32, cy - 86); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx + 6, cy - 68); ctx.quadraticCurveTo(cx + 26, cy - 96, cx + 32, cy - 86); ctx.stroke();
    } else if (pageId === 'boat') {
      ctx.beginPath(); ctx.moveTo(cx - 98, cy + 28); ctx.lineTo(cx + 98, cy + 28); ctx.lineTo(cx + 64, cy + 72); ctx.lineTo(cx - 64, cy + 72); ctx.closePath(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx, cy + 28); ctx.lineTo(cx, cy - 82); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx - 4, cy - 78); ctx.lineTo(cx - 76, cy + 16); ctx.lineTo(cx - 4, cy + 16); ctx.closePath(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx + 4, cy - 68); ctx.lineTo(cx + 66, cy + 16); ctx.lineTo(cx + 4, cy + 16); ctx.closePath(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(14, cy + 76); ctx.quadraticCurveTo(cx - 60, cy + 62, cx, cy + 76); ctx.quadraticCurveTo(cx + 60, cy + 90, w - 14, cy + 76); ctx.stroke();
    } else if (pageId === 'palm') {
      ctx.beginPath(); ctx.moveTo(cx - 12, cy + 104); ctx.quadraticCurveTo(cx - 4, cy + 10, cx - 6, cy - 34); ctx.lineTo(cx + 6, cy - 34); ctx.quadraticCurveTo(cx + 8, cy + 10, cx + 14, cy + 104); ctx.closePath(); ctx.stroke();
      const fronds = [[-82,-54],[-68,-94],[-18,-108],[24,-104],[72,-88],[84,-46]];
      fronds.forEach(([dx, dy]) => {
        ctx.beginPath(); ctx.moveTo(cx, cy - 34);
        ctx.quadraticCurveTo(cx + dx * 0.55, cy + dy * 1.05, cx + dx, cy + dy + 22);
        ctx.quadraticCurveTo(cx + dx * 0.45, cy + dy * 0.55, cx, cy - 34);
        ctx.closePath(); ctx.stroke();
      });
      ctx.beginPath(); ctx.arc(cx - 10, cy - 22, 10, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.arc(cx + 10, cy - 22, 10, 0, Math.PI * 2); ctx.stroke();
    } else if (pageId === 'house') {
      ctx.strokeRect(cx - 72, cy - 6, 144, 92);
      ctx.beginPath(); ctx.moveTo(cx - 92, cy - 6); ctx.lineTo(cx, cy - 88); ctx.lineTo(cx + 92, cy - 6); ctx.closePath(); ctx.stroke();
      ctx.strokeRect(cx - 18, cy + 32, 36, 54);
      ctx.strokeRect(cx - 56, cy + 16, 26, 26);
      ctx.strokeRect(cx + 30, cy + 16, 26, 26);
      ctx.strokeRect(cx + 36, cy - 66, 22, 36);
    } else if (pageId === 'sun') {
      ctx.beginPath(); ctx.arc(cx, cy, 48, 0, Math.PI * 2); ctx.stroke();
      for (let i = 0; i < 12; i++) {
        const a = (i * Math.PI * 2) / 12;
        ctx.save(); ctx.translate(cx + Math.cos(a) * 78, cy + Math.sin(a) * 78); ctx.rotate(a);
        ctx.beginPath(); ctx.moveTo(-16, -9); ctx.lineTo(18, 0); ctx.lineTo(-16, 9); ctx.closePath(); ctx.stroke(); ctx.restore();
      }
      ctx.beginPath(); ctx.arc(cx - 16, cy - 8, 5, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.arc(cx + 16, cy - 8, 5, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.arc(cx, cy + 6, 18, 0.2, Math.PI - 0.2); ctx.stroke();
    } else if (pageId === 'cloud_rain') {
      ctx.beginPath(); ctx.moveTo(cx - 66, cy - 4); ctx.arc(cx - 46, cy - 28, 30, Math.PI * 0.6, Math.PI * 1.65); ctx.arc(cx, cy - 48, 36, Math.PI * 0.95, Math.PI * 1.95); ctx.arc(cx + 46, cy - 26, 28, Math.PI * 1.25, Math.PI * 0.45); ctx.closePath(); ctx.stroke();
      [[-50, 26], [-18, 44], [18, 28], [50, 46]].forEach(([dx, dy]) => {
        ctx.beginPath(); ctx.moveTo(cx + dx, cy + dy); ctx.quadraticCurveTo(cx + dx + 13, cy + dy + 24, cx + dx, cy + dy + 34); ctx.quadraticCurveTo(cx + dx - 13, cy + dy + 24, cx + dx, cy + dy); ctx.closePath(); ctx.stroke();
      });
    } else if (pageId === 'mountain') {
      ctx.beginPath(); ctx.moveTo(cx - 132, cy + 88); ctx.lineTo(cx - 46, cy - 66); ctx.lineTo(cx + 42, cy + 88); ctx.closePath(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx - 26, cy + 88); ctx.lineTo(cx + 58, cy - 42); ctx.lineTo(cx + 136, cy + 88); ctx.closePath(); ctx.stroke();
      ctx.beginPath(); ctx.arc(cx + 84, cy - 72, 26, 0, Math.PI * 2); ctx.stroke();
    } else if (pageId === 'rainbow') {
      [110, 92, 74, 56, 38].forEach((r) => {
        ctx.beginPath(); ctx.arc(cx, cy + 68, r, Math.PI, 0); ctx.stroke();
      });
      ctx.beginPath(); ctx.moveTo(cx - 110, cy + 68); ctx.lineTo(cx + 110, cy + 68); ctx.stroke();
    } else if (pageId === 'moon_stars') {
      ctx.beginPath(); ctx.arc(cx - 16, cy, 62, 0.5, Math.PI * 2 - 0.5); ctx.quadraticCurveTo(cx - 2, cy, cx - 16 + Math.cos(0.5) * 62, cy + Math.sin(0.5) * 62); ctx.closePath(); ctx.stroke();
      drawStar(ctx, cx + 68, cy - 44, 24, 10, 5);
      drawStar(ctx, cx + 82, cy + 28, 18, 8, 5);
      drawStar(ctx, cx + 32, cy + 68, 15, 7, 5);
    } else if (pageId === 'cat') {
      ctx.beginPath(); ctx.arc(cx, cy + 8, 60, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx - 50, cy - 22); ctx.lineTo(cx - 58, cy - 82); ctx.lineTo(cx - 14, cy - 48); ctx.closePath(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx + 50, cy - 22); ctx.lineTo(cx + 58, cy - 82); ctx.lineTo(cx + 14, cy - 48); ctx.closePath(); ctx.stroke();
      ctx.beginPath(); ctx.arc(cx - 22, cy - 6, 8, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.arc(cx + 22, cy - 6, 8, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx - 8, cy + 12); ctx.lineTo(cx + 8, cy + 12); ctx.lineTo(cx, cy + 22); ctx.closePath(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx - 32, cy + 20); ctx.lineTo(cx - 82, cy + 14); ctx.moveTo(cx - 32, cy + 28); ctx.lineTo(cx - 82, cy + 34); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx + 32, cy + 20); ctx.lineTo(cx + 82, cy + 14); ctx.moveTo(cx + 32, cy + 28); ctx.lineTo(cx + 82, cy + 34); ctx.stroke();
    } else if (pageId === 'duck') {
      ctx.beginPath(); ctx.ellipse(cx + 6, cy + 24, 72, 42, 0, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.arc(cx - 48, cy - 36, 30, 0, Math.PI * 2); ctx.fillStyle = '#FFFFFF'; ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx - 76, cy - 34); ctx.lineTo(cx - 108, cy - 24); ctx.lineTo(cx - 76, cy - 16); ctx.closePath(); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(cx + 14, cy + 22, 34, 20, -0.2, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.arc(cx - 56, cy - 42, 5, 0, Math.PI * 2); ctx.stroke();
    } else if (pageId === 'elephant') {
      ctx.beginPath(); ctx.ellipse(cx - 66, cy - 4, 34, 46, -0.2, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(cx + 66, cy - 4, 34, 46, 0.2, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.arc(cx, cy - 10, 52, 0, Math.PI * 2); ctx.fillStyle = '#FFFFFF'; ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.rect(cx - 12, cy + 12, 24, 76); ctx.fillStyle = '#FFFFFF'; ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.arc(cx - 20, cy - 20, 7, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.arc(cx + 20, cy - 20, 7, 0, Math.PI * 2); ctx.stroke();
    } else if (pageId === 'bird') {
      ctx.beginPath(); ctx.ellipse(cx, cy + 10, 56, 38, -0.2, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.arc(cx - 46, cy - 28, 26, 0, Math.PI * 2); ctx.fillStyle = '#FFFFFF'; ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx - 72, cy - 28); ctx.lineTo(cx - 98, cy - 18); ctx.lineTo(cx - 70, cy - 12); ctx.closePath(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx + 48, cy - 4); ctx.lineTo(cx + 104, cy - 28); ctx.lineTo(cx + 96, cy + 16); ctx.closePath(); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(cx + 4, cy + 12, 28, 16, 0.2, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.arc(cx - 52, cy - 32, 4, 0, Math.PI * 2); ctx.stroke();
    } else if (pageId === 'turtle') {
      ctx.beginPath(); ctx.arc(cx, cy + 12, 68, Math.PI, 0); ctx.closePath(); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(cx - 84, cy + 6, 20, 14, 0, 0, Math.PI * 2); ctx.stroke();
      ctx.strokeRect(cx - 44, cy + 12, 24, 30);
      ctx.strokeRect(cx + 20, cy + 12, 24, 30);
      drawRegularPoly(ctx, cx, cy - 18, 22, 6);
    } else if (pageId === 'mango') {
      ctx.beginPath(); ctx.moveTo(cx - 10, cy - 68);
      ctx.bezierCurveTo(cx + 68, cy - 72, cx + 82, cy + 18, cx + 10, cy + 78);
      ctx.bezierCurveTo(cx - 38, cy + 100, cx - 72, cy + 56, cx - 50, cy + 16);
      ctx.bezierCurveTo(cx - 34, cy - 16, cx - 64, cy - 64, cx - 10, cy - 68);
      ctx.closePath(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx - 6, cy - 68); ctx.quadraticCurveTo(cx + 38, cy - 102, cx + 62, cy - 72); ctx.quadraticCurveTo(cx + 24, cy - 48, cx - 6, cy - 68); ctx.closePath(); ctx.stroke();
    } else if (pageId === 'banana') {
      ctx.beginPath(); ctx.moveTo(cx - 66, cy - 52);
      ctx.quadraticCurveTo(cx + 8, cy + 48, cx + 76, cy + 36);
      ctx.quadraticCurveTo(cx + 12, cy + 102, cx - 80, cy - 12);
      ctx.closePath(); ctx.stroke();
    } else if (pageId === 'grapes') {
      const pts = [[-26,-34],[0,-34],[26,-34],[-38,-8],[-12,-8],[14,-8],[40,-8],[-26,18],[0,18],[26,18],[-12,44],[14,44],[0,68]];
      pts.forEach(([dx, dy]) => { ctx.beginPath(); ctx.arc(cx + dx, cy + dy, 16, 0, Math.PI * 2); ctx.fillStyle = '#FFFFFF'; ctx.fill(); ctx.stroke(); });
      ctx.beginPath(); ctx.moveTo(cx, cy - 50); ctx.lineTo(cx, cy - 86); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(cx + 26, cy - 74, 24, 12, -0.35, 0, Math.PI * 2); ctx.stroke();
    } else if (pageId === 'lotus') {
      [-1.0, -0.5, 0, 0.5, 1.0].forEach((ang, i) => {
        ctx.save(); ctx.translate(cx, cy + 30); ctx.rotate(ang);
        ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(-22, -48, 0, i === 2 ? -96 : -78); ctx.quadraticCurveTo(22, -48, 0, 0); ctx.closePath(); ctx.fillStyle = '#FFFFFF'; ctx.fill(); ctx.stroke();
        ctx.restore();
      });
      ctx.beginPath(); ctx.ellipse(cx, cy + 42, 86, 18, 0, 0, Math.PI * 2); ctx.stroke();
    } else if (pageId === 'sunflower') {
      for (let i = 0; i < 12; i++) {
        const a = (i * Math.PI * 2) / 12;
        ctx.save(); ctx.translate(cx + Math.cos(a) * 58, cy + Math.sin(a) * 58); ctx.rotate(a);
        ctx.beginPath(); ctx.ellipse(0, 0, 26, 12, 0, 0, Math.PI * 2); ctx.stroke(); ctx.restore();
      }
      ctx.beginPath(); ctx.arc(cx, cy, 38, 0, Math.PI * 2); ctx.fillStyle = '#FFFFFF'; ctx.fill(); ctx.stroke();
    } else if (pageId === 'car') {
      ctx.beginPath(); ctx.roundRect ? ctx.roundRect(cx - 104, cy - 4, 208, 52, 16) : ctx.rect(cx - 104, cy - 4, 208, 52); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx - 64, cy - 4); ctx.lineTo(cx - 34, cy - 52); ctx.lineTo(cx + 42, cy - 52); ctx.lineTo(cx + 72, cy - 4); ctx.closePath(); ctx.stroke();
      ctx.beginPath(); ctx.arc(cx - 56, cy + 48, 22, 0, Math.PI * 2); ctx.fillStyle = '#FFFFFF'; ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.arc(cx + 56, cy + 48, 22, 0, Math.PI * 2); ctx.fillStyle = '#FFFFFF'; ctx.fill(); ctx.stroke();
    } else if (pageId === 'bus') {
      ctx.strokeRect(cx - 108, cy - 48, 216, 92);
      for (let i = 0; i < 4; i++) ctx.strokeRect(cx - 94 + i * 48, cy - 32, 36, 30);
      ctx.beginPath(); ctx.arc(cx - 62, cy + 46, 22, 0, Math.PI * 2); ctx.fillStyle = '#FFFFFF'; ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.arc(cx + 62, cy + 46, 22, 0, Math.PI * 2); ctx.fillStyle = '#FFFFFF'; ctx.fill(); ctx.stroke();
    } else if (pageId === 'train') {
      ctx.strokeRect(cx - 98, cy - 16, 134, 62);
      ctx.strokeRect(cx - 98, cy - 62, 64, 46);
      ctx.strokeRect(cx + 4, cy - 58, 24, 42);
      ctx.beginPath(); ctx.arc(cx - 68, cy + 48, 22, 0, Math.PI * 2); ctx.fillStyle = '#FFFFFF'; ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.arc(cx - 12, cy + 48, 18, 0, Math.PI * 2); ctx.fillStyle = '#FFFFFF'; ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.arc(cx + 30, cy + 48, 18, 0, Math.PI * 2); ctx.fillStyle = '#FFFFFF'; ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.arc(cx + 16, cy - 82, 16, 0, Math.PI * 2); ctx.stroke();
    } else if (pageId === 'airplane') {
      ctx.beginPath(); ctx.ellipse(cx, cy, 102, 24, 0, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx - 12, cy - 16); ctx.lineTo(cx - 46, cy - 78); ctx.lineTo(cx + 12, cy - 18); ctx.closePath(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx - 12, cy + 16); ctx.lineTo(cx - 46, cy + 78); ctx.lineTo(cx + 12, cy + 18); ctx.closePath(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx - 88, cy - 14); ctx.lineTo(cx - 108, cy - 54); ctx.lineTo(cx - 66, cy - 18); ctx.closePath(); ctx.stroke();
    } else if (pageId === 'rocket') {
      ctx.beginPath(); ctx.moveTo(cx, cy - 96); ctx.quadraticCurveTo(cx + 44, cy - 26, cx + 32, cy + 54); ctx.lineTo(cx - 32, cy + 54); ctx.quadraticCurveTo(cx - 44, cy - 26, cx, cy - 96); ctx.closePath(); ctx.stroke();
      ctx.beginPath(); ctx.arc(cx, cy - 18, 18, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx - 32, cy + 20); ctx.lineTo(cx - 68, cy + 68); ctx.lineTo(cx - 32, cy + 54); ctx.closePath(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx + 32, cy + 20); ctx.lineTo(cx + 68, cy + 68); ctx.lineTo(cx + 32, cy + 54); ctx.closePath(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx - 18, cy + 54); ctx.lineTo(cx, cy + 102); ctx.lineTo(cx + 18, cy + 54); ctx.closePath(); ctx.stroke();
    } else if (pageId === 'bicycle') {
      ctx.beginPath(); ctx.arc(cx - 68, cy + 32, 36, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.arc(cx + 68, cy + 32, 36, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx - 68, cy + 32); ctx.lineTo(cx - 12, cy + 32); ctx.lineTo(cx + 26, cy - 18); ctx.lineTo(cx - 30, cy - 18); ctx.closePath(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx + 68, cy + 32); ctx.lineTo(cx + 26, cy - 18); ctx.lineTo(cx + 14, cy - 42); ctx.stroke();
    } else if (pageId === 'circle_art') {
      [96, 72, 48, 24].forEach((r) => { ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.stroke(); });
      for (let i = 0; i < 8; i++) {
        const a = (i * Math.PI) / 4;
        ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.cos(a) * 96, cy + Math.sin(a) * 96); ctx.stroke();
      }
    } else if (pageId === 'star') {
      drawStar(ctx, cx, cy, 94, 42, 5);
      drawStar(ctx, cx, cy, 42, 18, 5);
    } else if (pageId === 'heart') {
      ctx.beginPath(); ctx.moveTo(cx, cy + 78);
      ctx.bezierCurveTo(cx - 118, cy + 16, cx - 96, cy - 86, cx, cy - 28);
      ctx.bezierCurveTo(cx + 96, cy - 86, cx + 118, cy + 16, cx, cy + 78);
      ctx.closePath(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx, cy + 44);
      ctx.bezierCurveTo(cx - 68, cy + 8, cx - 54, cy - 48, cx, cy - 12);
      ctx.bezierCurveTo(cx + 54, cy - 48, cx + 68, cy + 8, cx, cy + 44);
      ctx.closePath(); ctx.stroke();
    } else if (pageId === 'triangle') {
      drawRegularPoly(ctx, cx, cy + 12, 98, 3);
      drawRegularPoly(ctx, cx, cy + 12, 56, 3, Math.PI / 2);
    } else if (pageId === 'hexagon') {
      drawRegularPoly(ctx, cx, cy, 92, 6);
      drawRegularPoly(ctx, cx, cy, 56, 6, 0);
      ctx.beginPath(); ctx.arc(cx, cy, 26, 0, Math.PI * 2); ctx.stroke();
    } else if (pageId === 'diamond') {
      ctx.beginPath(); ctx.moveTo(cx - 62, cy - 46); ctx.lineTo(cx + 62, cy - 46); ctx.lineTo(cx + 96, cy - 8); ctx.lineTo(cx, cy + 88); ctx.lineTo(cx - 96, cy - 8); ctx.closePath(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx - 96, cy - 8); ctx.lineTo(cx + 96, cy - 8); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx - 42, cy - 8); ctx.lineTo(cx, cy + 88); ctx.lineTo(cx + 42, cy - 8); ctx.lineTo(cx, cy - 46); ctx.closePath(); ctx.stroke();
    } else if (pageId === 'mandala') {
      drawMandalaOutline(ctx, cx, cy, _mandalaSeed);
    } else if (pageId === 'kite') {
      ctx.beginPath(); ctx.moveTo(cx, cy - 88); ctx.lineTo(cx + 68, cy - 14); ctx.lineTo(cx, cy + 60); ctx.lineTo(cx - 68, cy - 14); ctx.closePath(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx, cy - 88); ctx.lineTo(cx, cy + 60); ctx.moveTo(cx - 68, cy - 14); ctx.lineTo(cx + 68, cy - 14); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx, cy + 60); ctx.lineTo(cx - 24, cy + 94); ctx.lineTo(cx + 24, cy + 94); ctx.closePath(); ctx.stroke();
    } else if (pageId === 'balloon') {
      ctx.beginPath(); ctx.ellipse(cx, cy - 26, 62, 74, 0, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx - 10, cy + 48); ctx.lineTo(cx + 10, cy + 48); ctx.lineTo(cx, cy + 60); ctx.closePath(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx, cy + 60); ctx.quadraticCurveTo(cx + 24, cy + 84, cx - 8, cy + 112); ctx.stroke();
    } else if (pageId === 'diya') {
      ctx.beginPath(); ctx.moveTo(cx - 92, cy + 18); ctx.quadraticCurveTo(cx, cy + 86, cx + 92, cy + 18); ctx.closePath(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx, cy - 82); ctx.quadraticCurveTo(cx + 38, cy - 22, cx, cy + 16); ctx.quadraticCurveTo(cx - 38, cy - 22, cx, cy - 82); ctx.closePath(); ctx.stroke();
    } else if (pageId === 'umbrella') {
      ctx.beginPath(); ctx.arc(cx, cy + 6, 86, Math.PI, 0); ctx.closePath(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx, cy - 80); ctx.lineTo(cx, cy + 6); ctx.moveTo(cx - 42, cy - 68); ctx.lineTo(cx - 36, cy + 6); ctx.moveTo(cx + 42, cy - 68); ctx.lineTo(cx + 36, cy + 6); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx, cy + 6); ctx.lineTo(cx, cy + 78); ctx.arc(cx - 14, cy + 78, 14, 0, Math.PI); ctx.stroke();
    } else if (pageId === 'gift') {
      ctx.strokeRect(cx - 68, cy - 18, 136, 98);
      ctx.strokeRect(cx - 76, cy - 42, 152, 24);
      ctx.strokeRect(cx - 14, cy - 42, 28, 122);
      ctx.beginPath(); ctx.ellipse(cx - 28, cy - 58, 28, 16, -0.35, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(cx + 28, cy - 58, 28, 16, 0.35, 0, Math.PI * 2); ctx.stroke();
    } else if (pageId === 'icecream') {
      ctx.beginPath(); ctx.moveTo(cx - 42, cy - 4); ctx.lineTo(cx, cy + 98); ctx.lineTo(cx + 42, cy - 4); ctx.closePath(); ctx.stroke();
      ctx.beginPath(); ctx.arc(cx, cy - 28, 44, 0, Math.PI * 2); ctx.fillStyle = '#FFFFFF'; ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.arc(cx, cy - 66, 26, 0, Math.PI * 2); ctx.fillStyle = '#FFFFFF'; ctx.fill(); ctx.stroke();
    } else {
      // drum (ঢোল)
      ctx.beginPath(); ctx.roundRect ? ctx.roundRect(cx - 86, cy - 42, 172, 84, 24) : ctx.rect(cx - 86, cy - 42, 172, 84); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(cx - 72, cy, 20, 42, 0, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(cx + 72, cy, 20, 42, 0, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx - 56, cy - 40); ctx.lineTo(cx - 22, cy + 40); ctx.lineTo(cx + 12, cy - 40); ctx.lineTo(cx + 48, cy + 40); ctx.stroke();
    }
    ctx.restore();
  }

  let _savedCanvasSnapshot = null; // Preserves user's drawing when toggling tools or re-rendering
  let _savedCanvasKey = '';

  function snapshotCanvas() {
    const canvas = document.getElementById('ks-draw-canvas');
    if (!canvas || !_drawCtx) return;
    try {
      _savedCanvasSnapshot = _drawCtx.getImageData(0, 0, canvas.width, canvas.height);
      _savedCanvasKey = _drawMode === 'color' ? `color:${_colorPage}:${_mandalaSeed}` : 'free';
    } catch (e) {}
  }

  // Fast scanline flood fill with anti-aliased edge protection (never wipes canvas or leaks through strokes)
  function floodFill(ctx, w, h, startX, startY, hexColor) {
    const img = ctx.getImageData(0, 0, w, h);
    const data = img.data;
    const sx = Math.max(0, Math.min(w - 1, Math.floor(startX)));
    const sy = Math.max(0, Math.min(h - 1, Math.floor(startY)));
    const idx0 = (sy * w + sx) * 4;
    const tr = data[idx0], tg = data[idx0 + 1], tb = data[idx0 + 2], ta = data[idx0 + 3];

    // Normalize transparent pixels to canvas paper white
    const effTr = ta < 16 ? 255 : tr;
    const effTg = ta < 16 ? 253 : tg;
    const effTb = ta < 16 ? 247 : tb;

    // Never flood over dark outline strokes
    const startLum = 0.299 * effTr + 0.587 * effTg + 0.114 * effTb;
    if (ta > 120 && startLum < 82) return false;

    const hex = String(hexColor || '#22C55E').replace('#', '');
    const nr = parseInt(hex.slice(0, 2), 16) || 0;
    const ng = parseInt(hex.slice(2, 4), 16) || 0;
    const nb = parseInt(hex.slice(4, 6), 16) || 0;
    if (ta > 200 && Math.abs(effTr - nr) < 8 && Math.abs(effTg - ng) < 8 && Math.abs(effTb - nb) < 8) return false;

    const tol = 32;
    const isMatch = (pos) => {
      const a = data[pos + 3];
      const r = a < 16 ? 255 : data[pos];
      const g = a < 16 ? 253 : data[pos + 1];
      const b = a < 16 ? 247 : data[pos + 2];
      // Treat any dark outline pixel as a hard barrier
      const lum = 0.299 * r + 0.587 * g + 0.114 * b;
      if (a > 120 && lum < 105 && startLum > 140) return false;
      const dr = r - effTr;
      const dg = g - effTg;
      const db = b - effTb;
      return (dr * dr + dg * dg + db * db) <= tol * tol * 3;
    };

    const visited = new Uint8Array(w * h);
    const filled = [];
    const stack = [sx, sy];

    while (stack.length >= 2) {
      const y = stack.pop();
      let x = stack.pop();
      if (y < 0 || y >= h) continue;

      let left = x;
      while (left > 0 && !visited[y * w + (left - 1)] && isMatch((y * w + (left - 1)) * 4)) left--;
      let right = x;
      while (right < w - 1 && !visited[y * w + (right + 1)] && isMatch((y * w + (right + 1)) * 4)) right++;

      let addedUp = false;
      let addedDown = false;
      for (let cx = left; cx <= right; cx++) {
        const p = y * w + cx;
        if (visited[p]) continue;
        const pos = p * 4;
        if (!isMatch(pos)) continue;
        visited[p] = 1;
        data[pos] = nr; data[pos + 1] = ng; data[pos + 2] = nb; data[pos + 3] = 255;
        filled.push(p);

        if (y > 0) {
          const upMatch = !visited[(y - 1) * w + cx] && isMatch(((y - 1) * w + cx) * 4);
          if (upMatch && !addedUp) { stack.push(cx, y - 1); addedUp = true; }
          else if (!upMatch) addedUp = false;
        }
        if (y < h - 1) {
          const dnMatch = !visited[(y + 1) * w + cx] && isMatch(((y + 1) * w + cx) * 4);
          if (dnMatch && !addedDown) { stack.push(cx, y + 1); addedDown = true; }
          else if (!dnMatch) addedDown = false;
        }
      }
    }

    // Soft 1-pixel anti-alias fringe seal so hand-drawn curves leave zero ugly white halo
    for (let i = 0; i < filled.length; i++) {
      const p = filled[i];
      const y = Math.floor(p / w);
      const x = p - y * w;
      const nbs = [[x - 1, y], [x + 1, y], [x, y - 1], [x, y + 1]];
      for (let k = 0; k < 4; k++) {
        const nx = nbs[k][0], ny = nbs[k][1];
        if (nx < 0 || ny < 0 || nx >= w || ny >= h) continue;
        const np = ny * w + nx;
        if (visited[np]) continue;
        const npos = np * 4;
        const a = data[npos + 3];
        const lum = 0.299 * data[npos] + 0.587 * data[npos + 1] + 0.114 * data[npos + 2];
        // Fill light anti-aliased fringe pixels, NEVER overwrite crisp dark outline strokes
        if (a > 120 && lum > 110 && lum < 235) {
          data[npos] = Math.round(nr * 0.68 + data[npos] * 0.32);
          data[npos + 1] = Math.round(ng * 0.68 + data[npos + 1] * 0.32);
          data[npos + 2] = Math.round(nb * 0.68 + data[npos + 2] * 0.32);
          data[npos + 3] = 255;
        }
      }
    }

    ctx.putImageData(img, 0, 0);
    return filled.length > 0;
  }

  function pushUndo(canvas) {
    if (!canvas || !_drawCtx) return;
    try {
      _undoStack.push(_drawCtx.getImageData(0, 0, canvas.width, canvas.height));
      if (_undoStack.length > 15) _undoStack.shift();
    } catch (e) {}
  }

  function syncToolbarDom() {
    const bBtn = document.getElementById('ks-bucket-btn');
    if (bBtn) {
      bBtn.className = `btn-3d px-2.5 py-1.5 rounded-xl text-[10px] font-black border ${_useBucket && !_isEraser ? 'bg-cyan-400 text-slate-950 border-white' : 'glass-card text-white border-white/15'}`;
    }
    const eBtn = document.getElementById('ks-eraser-btn');
    if (eBtn) {
      eBtn.className = `btn-3d px-2.5 py-1.5 rounded-xl text-[10px] font-black border ${_isEraser ? 'bg-rose-500 text-white border-rose-200' : 'glass-card text-rose-200 border-white/15'}`;
    }
    document.querySelectorAll('[data-ks-col]').forEach((el) => {
      const active = el.getAttribute('data-ks-col') === _drawColor && !_isEraser;
      el.classList.toggle('ring-2', active);
      el.classList.toggle('ring-white', active);
      el.classList.toggle('scale-110', active);
    });
  }

  function mountDrawingCanvas() {
    const canvas = document.getElementById('ks-draw-canvas');
    if (!canvas) return;
    const dpr = Math.max(1, Math.min(2, root.devicePixelRatio || 1));
    const cssW = Math.max(280, Math.round(canvas.clientWidth || 320));
    const cssH = 260;
    const targetW = Math.round(cssW * dpr);
    const targetH = Math.round(cssH * dpr);
    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW;
      canvas.height = targetH;
    }
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    _drawCtx = ctx;

    const currentKey = _drawMode === 'color' ? `color:${_colorPage}:${_mandalaSeed}` : 'free';
    if (_savedCanvasSnapshot && _savedCanvasKey === currentKey && _savedCanvasSnapshot.width === canvas.width && _savedCanvasSnapshot.height === canvas.height) {
      ctx.putImageData(_savedCanvasSnapshot, 0, 0);
    } else {
      _undoStack = [];
      if (_drawMode === 'color') drawOutlineOnCanvas(ctx, _colorPage, canvas.width, canvas.height);
      else { ctx.fillStyle = '#FFFDF7'; ctx.fillRect(0, 0, canvas.width, canvas.height); }
      snapshotCanvas();
    }

    let drawing = false;
    let last = null;
    const getPos = (e) => {
      const rect = canvas.getBoundingClientRect();
      const pt = (e.touches && e.touches[0]) || (e.changedTouches && e.changedTouches[0]) || e;
      const sx = rect.width > 0 ? canvas.width / rect.width : 1;
      const sy = rect.height > 0 ? canvas.height / rect.height : 1;
      return {
        x: Math.max(0, Math.min(canvas.width - 1, (pt.clientX - rect.left) * sx)),
        y: Math.max(0, Math.min(canvas.height - 1, (pt.clientY - rect.top) * sy))
      };
    };

    const down = (e) => {
      e.preventDefault();
      const p = getPos(e);
      pushUndo(canvas);
      if (_useBucket && !_isEraser) {
        floodFill(ctx, canvas.width, canvas.height, p.x, p.y, _drawColor);
        snapshotCanvas();
        chime('gentle');
        return;
      }
      drawing = true;
      last = p;
      const brushPx = (_isEraser ? _brushSize * 1.8 : _brushSize) * dpr;
      ctx.beginPath();
      ctx.arc(p.x, p.y, brushPx / 2, 0, Math.PI * 2);
      ctx.fillStyle = _isEraser ? '#FFFDF7' : _drawColor;
      ctx.fill();
    };
    const move = (e) => {
      if (!drawing) return;
      e.preventDefault();
      const p = getPos(e);
      const brushPx = (_isEraser ? _brushSize * 1.8 : _brushSize) * dpr;
      ctx.beginPath();
      ctx.moveTo(last.x, last.y);
      ctx.lineTo(p.x, p.y);
      ctx.strokeStyle = _isEraser ? '#FFFDF7' : _drawColor;
      ctx.lineWidth = brushPx;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.stroke();
      last = p;
    };
    const up = () => {
      if (drawing) { drawing = false; last = null; snapshotCanvas(); }
    };

    canvas.onmousedown = down; canvas.onmousemove = move; window.onmouseup = up;
    canvas.ontouchstart = down; canvas.ontouchmove = move; canvas.ontouchend = up;
    syncToolbarDom();
  }

  function setDrawMode(m) {
    snapshotCanvas();
    _drawMode = m === 'color' ? 'color' : 'free';
    _isEraser = false;
    _useBucket = _drawMode === 'color';
    _savedCanvasSnapshot = null;
    _savedCanvasKey = '';
    chime('gentle');
    redrawHost();
  }
  function setColorCat(catId) {
    _colorCat = catId;
    const first = COLORING_PAGES.find((p) => p.cat === catId);
    if (first) _colorPage = first.id;
    _isEraser = false;
    _useBucket = true;
    _savedCanvasSnapshot = null;
    _savedCanvasKey = '';
    chime('gentle');
    redrawHost();
  }
  function generateMandala() {
    _drawMode = 'color';
    _colorCat = 'shapes';
    _colorPage = 'mandala';
    _mandalaSeed = Math.floor(Math.random() * 99999) + 1;
    _isEraser = false;
    _useBucket = true;
    _savedCanvasSnapshot = null;
    _savedCanvasKey = '';
    chime('gentle');
    redrawHost();
  }
  function setColorPage(id) {
    _colorPage = id;
    _isEraser = false;
    _useBucket = true;
    _savedCanvasSnapshot = null;
    _savedCanvasKey = '';
    chime('gentle');
    redrawHost();
  }
  function setDrawColor(hex) { _drawColor = hex; _isEraser = false; syncToolbarDom(); }
  function setBrushSize(sz) { _brushSize = Number(sz) || 8; _isEraser = false; _useBucket = false; syncToolbarDom(); }
  function toggleDrawEraser() { _isEraser = !_isEraser; if (_isEraser) _useBucket = false; chime('gentle'); syncToolbarDom(); }
  function toggleBucket() { _useBucket = !_useBucket; _isEraser = false; chime('gentle'); syncToolbarDom(); }
  function undoDraw() {
    const canvas = document.getElementById('ks-draw-canvas');
    if (!canvas || !_drawCtx || !_undoStack.length) return;
    _drawCtx.putImageData(_undoStack.pop(), 0, 0);
    snapshotCanvas();
    chime('gentle');
  }
  function clearDraw() {
    const canvas = document.getElementById('ks-draw-canvas');
    if (!canvas || !_drawCtx) return;
    pushUndo(canvas);
    if (_drawMode === 'color') drawOutlineOnCanvas(_drawCtx, _colorPage, canvas.width, canvas.height);
    else { _drawCtx.fillStyle = '#FFFDF7'; _drawCtx.fillRect(0, 0, canvas.width, canvas.height); }
    snapshotCanvas();
  }
  function finishArtwork() {
    chime('success');
    if (root.AchievementSystem && root.AchievementSystem.recordWin) {
      root.AchievementSystem.recordWin({ source: 'lesson', stars: 1, xp: 15, quiet: true });
    }
    if (root.UIRenderer && root.UIRenderer.showToast) {
      root.UIRenderer.showToast('🎨 বাহ! দারুণ ছবি এঁকেছো! (+১ স্টার)', '⭐', 'border-amber-300');
    }
    speakBn('বাহ! তুমি খুব সুন্দর ছবি এঁকেছো!');
  }

  function renderDrawingStudio() {
    setTimeout(mountDrawingCanvas, 60);
    const catPages = COLORING_PAGES.filter((pg) => pg.cat === _colorCat);
    return `
      <div class="space-y-2.5">
        <div class="grid grid-cols-2 gap-2">
          <button type="button" onclick="KidsStudio.setDrawMode('free')" class="btn-3d py-2 rounded-xl text-xs font-black border ${_drawMode === 'free' ? 'bg-amber-400 text-slate-950 border-amber-200' : 'glass-card text-white border-white/15'}">✏️ নিজে আঁকি</button>
          <button type="button" onclick="KidsStudio.setDrawMode('color')" class="btn-3d py-2 rounded-xl text-xs font-black border ${_drawMode === 'color' ? 'bg-pink-400 text-slate-950 border-pink-200' : 'glass-card text-white border-white/15'}">🖍️ রঙ করি (${COLORING_PAGES.length}+ ছবি)</button>
        </div>

        ${_drawMode === 'color' ? `
          <div class="flex gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
            ${COLORING_CATEGORIES.map((c) => `
              <button type="button" onclick="KidsStudio.setColorCat('${c.id}')" class="btn-3d px-2.5 py-1.5 rounded-xl text-[10.5px] font-bold whitespace-nowrap shrink-0 border ${_colorCat === c.id ? 'bg-amber-400 text-slate-950 border-white font-black' : 'glass-card text-amber-100 border-white/15'}">${c.icon} ${c.label}</button>
            `).join('')}
          </div>
          <div class="flex gap-1.5 overflow-x-auto no-scrollbar pb-1 items-center">
            ${catPages.map((pg) => `
              <button type="button" onclick="KidsStudio.setColorPage('${pg.id}')" class="btn-3d px-3 py-1.5 rounded-xl text-[11px] font-bold whitespace-nowrap shrink-0 border ${_colorPage === pg.id ? 'bg-cyan-400 text-slate-950 border-white font-black' : 'glass-card text-white border-white/15'}">${pg.icon} ${pg.label}</button>
            `).join('')}
            <button type="button" onclick="KidsStudio.generateMandala()" class="btn-3d px-3 py-1.5 rounded-xl text-[10.5px] font-black whitespace-nowrap shrink-0 bg-gradient-to-r from-fuchsia-500 to-amber-400 text-slate-950 border border-white/70">✨ নতুন শেপ তৈরি করো</button>
          </div>
        ` : ''}

        <div class="rounded-3xl overflow-hidden border-2 border-amber-300/60 shadow-2xl bg-white">
          <canvas id="ks-draw-canvas" width="320" height="260" class="w-full touch-none block" style="height:260px;"></canvas>
        </div>

        <div class="glossy-3d-card rounded-2xl p-2.5 border border-white/20 space-y-2">
          <div class="grid grid-cols-6 gap-2 justify-items-center">
            ${PALETTE.map((hex) => `
              <button type="button" data-ks-col="${hex}" onclick="KidsStudio.setDrawColor('${hex}')" class="w-8 h-8 rounded-full border border-slate-300 shadow transition-transform ${_drawColor === hex && !_isEraser ? 'ring-2 ring-white scale-110' : ''}" style="background:${hex};" aria-label="Color ${hex}"></button>
            `).join('')}
          </div>

          <div class="flex items-center gap-1.5 flex-wrap justify-between">
            <div class="flex items-center gap-1">
              ${[4, 8, 14, 22].map((sz) => `
                <button type="button" onclick="KidsStudio.setBrushSize(${sz})" class="w-8 h-8 rounded-xl bg-white/10 border border-white/20 flex items-center justify-center"><span class="rounded-full bg-white" style="width:${Math.min(18, sz)}px;height:${Math.min(18, sz)}px;"></span></button>
              `).join('')}
            </div>
            <div class="flex items-center gap-1.5">
              <button id="ks-bucket-btn" type="button" onclick="KidsStudio.toggleBucket()" class="btn-3d px-2.5 py-1.5 rounded-xl text-[10px] font-black border ${_useBucket && !_isEraser ? 'bg-cyan-400 text-slate-950 border-white' : 'glass-card text-white border-white/15'}">🪣 ভরুন</button>
              <button id="ks-eraser-btn" type="button" onclick="KidsStudio.toggleDrawEraser()" class="btn-3d px-2.5 py-1.5 rounded-xl text-[10px] font-black border ${_isEraser ? 'bg-rose-500 text-white border-rose-200' : 'glass-card text-rose-200 border-white/15'}">🧽 রাবার</button>
              <button type="button" onclick="KidsStudio.undoDraw()" class="btn-3d px-2.5 py-1.5 rounded-xl glass-card text-[10px] font-bold text-white border border-white/15">↩</button>
              <button type="button" onclick="KidsStudio.clearDraw()" class="btn-3d px-2.5 py-1.5 rounded-xl glass-card text-[10px] font-bold text-amber-200 border border-white/15">মুছুন</button>
            </div>
          </div>

          <button type="button" onclick="KidsStudio.finishArtwork()" class="btn-3d btn-3d-gold w-full py-2 rounded-xl text-xs font-display font-black text-slate-950">✨ দারুণ হয়েছে! স্টার নাও</button>
        </div>
      </div>
    `;
  }

  /* --------------------------------------------------------------------------
   * 3.3 ODD ONE OUT VISUAL GAME (অমিল খোঁজো)
   * -------------------------------------------------------------------------- */
  const ODD_POOLS = [
    { groupBn: 'ফল', items: [{ k:'mango', kind:'fruits' },{ k:'banana', kind:'fruits' },{ k:'apple', kind:'fruits' },{ k:'orange', kind:'fruits' },{ k:'grapes', kind:'fruits' }], odds: [{ k:'car', kind:'vehicles' },{ k:'bus', kind:'vehicles' },{ k:'lion', kind:'animals' }] },
    { groupBn: 'পাখি', items: [{ k:'parrot', kind:'birds' },{ k:'peacock', kind:'birds' },{ k:'sparrow', kind:'birds' },{ k:'crow', kind:'birds' },{ k:'kingfisher', kind:'birds' }], odds: [{ k:'dolphin', kind:'sea' },{ k:'tiger', kind:'animals' },{ k:'train', kind:'vehicles' }] },
    { groupBn: 'যানবাহন', items: [{ k:'car', kind:'vehicles' },{ k:'bus', kind:'vehicles' },{ k:'train', kind:'vehicles' },{ k:'airplane', kind:'vehicles' },{ k:'bicycle', kind:'vehicles' }], odds: [{ k:'mango', kind:'fruits' },{ k:'fl_rose', kind:'flowers' },{ k:'owl', kind:'birds' }] },
    { groupBn: 'ফুল', items: [{ k:'fl_rose', kind:'flowers' },{ k:'fl_lotus', kind:'flowers' },{ k:'fl_sunflower', kind:'flowers' },{ k:'fl_marigold', kind:'flowers' },{ k:'fl_hibiscus', kind:'flowers' }], odds: [{ k:'crab', kind:'sea' },{ k:'bus', kind:'vehicles' },{ k:'elephant', kind:'animals' }] },
    { groupBn: 'জলজ প্রাণী', items: [{ k:'whale', kind:'sea' },{ k:'dolphin', kind:'sea' },{ k:'octopus', kind:'sea' },{ k:'shark', kind:'sea' },{ k:'turtle', kind:'sea' }], odds: [{ k:'eagle', kind:'birds' },{ k:'apple', kind:'fruits' },{ k:'lion', kind:'animals' }] },
    { groupBn: 'স্থলজ প্রাণী', items: [{ k:'lion', kind:'animals' },{ k:'tiger', kind:'animals' },{ k:'elephant', kind:'animals' },{ k:'deer', kind:'animals' },{ k:'rabbit', kind:'animals' }], odds: [{ k:'helicopter', kind:'vehicles' },{ k:'fl_lotus', kind:'flowers' },{ k:'shark', kind:'sea' }] },
    { groupBn: 'পোকামাকড়', items: [{ k:'butterfly', kind:'insects' },{ k:'honeybee', kind:'insects' },{ k:'ant', kind:'insects' },{ k:'ladybug', kind:'insects' },{ k:'firefly', kind:'insects' }], odds: [{ k:'banana', kind:'fruits' },{ k:'sailboat', kind:'vehicles' },{ k:'cow', kind:'animals' }] }
  ];

  let _oddRound = null;
  let _oddScore = 0;
  let _oddStatus = ''; // '' | 'win' | 'wrong'

  function findCatalogItem(ref) {
    const wc = root.WorldCatalog;
    if (!wc || !wc.CATEGORIES || !wc.CATEGORIES[ref.kind]) return { key: ref.k, en: ref.k, bn: ref.k, icon: '❓' };
    return wc.CATEGORIES[ref.kind].list.find((it) => it.key === ref.k) || wc.CATEGORIES[ref.kind].list[0];
  }

  function newOddRound() {
    const pool = ODD_POOLS[Math.floor(Math.random() * ODD_POOLS.length)];
    const shuffled = pool.items.slice().sort(() => Math.random() - 0.5).slice(0, 3);
    const oddRef = pool.odds[Math.floor(Math.random() * pool.odds.length)];
    const cards = [
      ...shuffled.map((r) => ({ item: findCatalogItem(r), kind: r.kind, isOdd: false })),
      { item: findCatalogItem(oddRef), kind: oddRef.kind, isOdd: true }
    ].sort(() => Math.random() - 0.5);
    _oddRound = { groupBn: pool.groupBn, cards };
    _oddStatus = '';
    speakBn('নিচের চারটি ছবির মধ্যে কোনটি আলাদা? খুঁজে ট্যাপ করো।');
  }

  function pickOddCard(idx) {
    if (!_oddRound || _oddStatus === 'win') return;
    const picked = _oddRound.cards[idx];
    if (!picked) return;
    if (picked.isOdd) {
      _oddScore += 1;
      _oddStatus = 'win';
      if (root.NaturalAmbientAudio && root.NaturalAmbientAudio.playSubjectSound) {
        root.NaturalAmbientAudio.playSubjectSound(picked.item.key);
      }
      chime('success');
      if (root.AchievementSystem && root.AchievementSystem.recordWin) {
        root.AchievementSystem.recordWin({ source: 'arcade', stars: 1, xp: 12, quiet: true });
      }
      speakBn(`শাবাশ! ${picked.item.bn} এখানে আলাদা! বাকি তিনটিই হলো ${_oddRound.groupBn}।`);
      redrawHost();
    } else {
      _oddStatus = 'wrong';
      if (root.NaturalAmbientAudio && root.NaturalAmbientAudio.playSubjectSound) {
        root.NaturalAmbientAudio.playSubjectSound(picked.item.key);
      }
      speakBn(`${picked.item.bn} তো ${_oddRound.groupBn}! অন্য ছবিটি দেখো তো।`);
      redrawHost();
    }
  }

  function nextOddRound() { newOddRound(); redrawHost(); }

  function renderOddOneOut() {
    if (!_oddRound) newOddRound();
    const wc = root.WorldCatalog;
    return `
      <div class="space-y-3">
        <div class="glossy-3d-card rounded-2xl p-3 border border-amber-300/45 flex items-center justify-between gap-2">
          <div>
            <div class="font-display font-black text-sm text-amber-200">🔎 অমিল খোঁজো</div>
            <div class="text-[11px] text-slate-200">কোন ছবিটি অন্য তিনটির চেয়ে আলাদা?</div>
          </div>
          <div class="px-3 py-1 rounded-xl bg-amber-400/20 border border-amber-300/40 font-black text-xs text-amber-200">স্কোর: ${_oddScore}</div>
        </div>

        <div class="grid grid-cols-2 gap-3">
          ${_oddRound.cards.map((c, idx) => {
            // Uniform crisp visual style across all 4 cards (never mix real photos with flat emojis)
            const vec = root.WorldVectorIcons && root.WorldVectorIcons.render ? root.WorldVectorIcons.render(c.item.key, c.kind, 'w-20 h-20') : '';
            const art = vec || (wc && wc.renderIllustration ? wc.renderIllustration(c.item, c.kind, 'w-20 h-20') : `<div class="w-20 h-20 rounded-2xl bg-slate-800 flex items-center justify-center text-3xl">${esc(c.item.icon || '❓')}</div>`);
            const ring = _oddStatus === 'win' && c.isOdd ? 'border-emerald-400 ring-4 ring-emerald-400/45 bg-emerald-950/60' : 'border-white/20';
            return `
              <button type="button" onclick="KidsStudio.pickOddCard(${idx})" class="btn-3d glossy-3d-card rounded-3xl p-4 border-2 ${ring} flex flex-col items-center justify-center gap-2 text-center">
                ${art}
                <div class="font-display font-black text-sm text-white">${esc(c.item.bn)}</div>
              </button>
            `;
          }).join('')}
        </div>

        ${_oddStatus === 'win' ? `
          <div class="glossy-3d-card rounded-2xl p-3 border-2 border-emerald-400 text-center space-y-2">
            <div class="font-display font-black text-sm text-emerald-300">🎉 সঠিক উত্তর! বাকি তিনটিই হলো ${_oddRound.groupBn}!</div>
            <button type="button" onclick="KidsStudio.nextOddRound()" class="btn-3d btn-3d-gold w-full py-2.5 rounded-xl font-display font-black text-xs text-slate-950">পরের প্রশ্ন →</button>
          </div>
        ` : _oddStatus === 'wrong' ? `
          <div class="rounded-2xl bg-amber-500/15 border border-amber-300/40 p-2.5 text-center text-xs font-bold text-amber-200">আবার চেষ্টা করো — মনোযোগ দিয়ে দেখো কোনটি আলাদা! 😊</div>
        ` : ''}
        <button type="button" onclick="KidsStudio.speakBn('নিচের চারটি ছবির মধ্যে কোনটি আলাদা? খুঁজে ট্যাপ করো।')" class="btn-3d glass-card w-full py-2 rounded-xl text-xs font-bold text-cyan-200 border border-cyan-300/35">🔊 নির্দেশনা আবার শোনো</button>
      </div>
    `;
  }

  /* --------------------------------------------------------------------------
   * 3.4 BENGALI WORD BUILDER (শব্দ গঠন — লেটার টাইল গেম)
   * -------------------------------------------------------------------------- */
  const WORD_PUZZLES = [
    { word: 'আম', tiles: ['আ','ম'], icon: '🥭', clue: 'ফলের রাজা মিষ্টি ফল' },
    { word: 'জল', tiles: ['জ','ল'], icon: '💧', clue: 'তৃষ্ণা পেলে আমরা পান করি' },
    { word: 'বই', tiles: ['ব','ই'], icon: '📚', clue: 'আমরা যা পড়ে জ্ঞান অর্জন করি' },
    { word: 'ফল', tiles: ['ফ','ল'], icon: '🍎', clue: 'গাছে ধরে, খেতে খুব পুষ্টিকর' },
    { word: 'ঘর', tiles: ['ঘ','র'], icon: '🏠', clue: 'আমরা যেখানে সবাই মিলে থাকি' },
    { word: 'বক', tiles: ['ব','ক'], icon: '🦢', clue: 'সাদা রঙের লম্বা পায়ের পাখি' },
    { word: 'কলা', tiles: ['ক','লা'], icon: '🍌', clue: 'হলুদ রঙের মিষ্টি নরম ফল' },
    { word: 'ফুল', tiles: ['ফু','ল'], icon: '🌸', clue: 'বাগানে ফোটে ও সুগন্ধ ছড়ায়' },
    { word: 'মাছ', tiles: ['মা','ছ'], icon: '🐟', clue: 'জলের মধ্যে সাঁতার কেটে থাকে' },
    { word: 'চাঁদ', tiles: ['চাঁ','দ'], icon: '🌙', clue: 'রাতের আকাশে স্নিগ্ধ আলো দেয়' },
    { word: 'পাখি', tiles: ['পা','খি'], icon: '🐦', clue: 'ডানা মেলে আকাশে উড়ে যায়' },
    { word: 'নদী', tiles: ['ন','দী'], icon: '🌊', clue: 'বয়ে চলে সাগরের দিকে' },
    { word: 'ধান', tiles: ['ধা','ন'], icon: '🌾', clue: 'মাঠে ফলে, চাল হয় তা থেকে' },
    { word: 'গরু', tiles: ['গ','রু'], icon: '🐄', clue: 'আমাদের পুষ্টিকর দুধ দেয়' },
    { word: 'বাঘ', tiles: ['বা','ঘ'], icon: '🐅', clue: 'আমাদের জাতীয় প্রাণী' },
    { word: 'তালা', tiles: ['তা','লা'], icon: '🔒', clue: 'দরজা বন্ধ রাখতে লাগে' },
    { word: 'হাঁস', tiles: ['হাঁ','স'], icon: '🦆', clue: 'পুকুরে ভেসে চলে প্যাঁক-প্যাঁক ডাকে' },
    { word: 'গাছ', tiles: ['গা','ছ'], icon: '🌳', clue: 'আমাদের ছায়া ও অক্সিজেন দেয়' },
    { word: 'মেঘ', tiles: ['মে','ঘ'], icon: '☁️', clue: 'আকাশে ভেসে বৃষ্টি নামায়' },
    { word: 'খাতা', tiles: ['খা','তা'], icon: '📓', clue: 'যার পাতায় আমরা লিখি' }
  ];
  const DISTRACTORS = ['ক','খ','গ','প','ন','ম','স','র','ত','চ','দ','ল'];

  let _wbIdx = 0;
  let _wbChosen = [];
  let _wbBank = [];
  let _wbDone = false;

  function initWordRound(idx) {
    _wbIdx = (idx + WORD_PUZZLES.length) % WORD_PUZZLES.length;
    const p = WORD_PUZZLES[_wbIdx];
    const extras = DISTRACTORS.filter((d) => !p.tiles.includes(d)).sort(() => Math.random() - 0.5).slice(0, 3);
    _wbBank = [...p.tiles.map((t, i) => ({ t, id: `ok_${i}` })), ...extras.map((t, i) => ({ t, id: `ex_${i}` }))].sort(() => Math.random() - 0.5);
    _wbChosen = [];
    _wbDone = false;
  }

  function pickWbTile(bankIdx) {
    if (_wbDone) return;
    const item = _wbBank[bankIdx];
    const p = WORD_PUZZLES[_wbIdx];
    if (!item || _wbChosen.some((c) => c.id === item.id) || _wbChosen.length >= p.tiles.length) return;
    _wbChosen.push(item);
    speakBn(item.t);
    if (_wbChosen.length === p.tiles.length) {
      const built = _wbChosen.map((c) => c.t).join('');
      if (built === p.word) {
        _wbDone = true;
        chime('success');
        if (root.AchievementSystem && root.AchievementSystem.recordWin) {
          root.AchievementSystem.recordWin({ source: 'arcade', stars: 1, xp: 15, quiet: true });
        }
        speakBn(`দারুণ! তুমি সঠিক শব্দ বানিয়েছো: ${p.word}!`);
      } else {
        chime('gentle');
        speakBn('প্রায় হয়ে গেছে! আরেকবার চেষ্টা করো।');
      }
    }
    redrawHost();
  }

  function clearWb() { _wbChosen = []; _wbDone = false; chime('gentle'); redrawHost(); }
  function nextWb() { initWordRound(_wbIdx + 1); speakBn(WORD_PUZZLES[_wbIdx].clue); redrawHost(); }

  function renderWordBuilder() {
    if (!_wbBank.length) initWordRound(0);
    const p = WORD_PUZZLES[_wbIdx];
    return `
      <div class="space-y-3">
        <div class="glossy-3d-card rounded-3xl p-4 border border-cyan-300/40 text-center space-y-2">
          <div class="flex items-center justify-between text-[11px] font-bold text-cyan-200">
            <span>🧩 শব্দ গঠন (${_wbIdx + 1}/${WORD_PUZZLES.length})</span>
            <button type="button" onclick="KidsStudio.speakBn('${esc(p.clue)}। শব্দটি হলো ${p.word}।')" class="px-2 py-0.5 rounded-lg bg-amber-400/20 text-amber-200">🔊 শুনুন</button>
          </div>
          <div class="text-5xl py-1">${p.icon}</div>
          <div class="text-xs font-bold text-amber-100">${esc(p.clue)}</div>
          <div class="flex items-center justify-center gap-2 pt-2">
            ${p.tiles.map((_, slot) => {
              const chosen = _wbChosen[slot];
              return `<div class="w-16 h-16 rounded-2xl border-2 flex items-center justify-center font-display font-black text-2xl ${chosen ? (_wbDone ? 'bg-emerald-500/35 border-emerald-300 text-emerald-100' : 'bg-amber-400/25 border-amber-300 text-amber-100') : 'bg-slate-900/70 border-dashed border-white/30 text-slate-500'}">${chosen ? esc(chosen.t) : '?'}</div>`;
            }).join('')}
          </div>
        </div>

        <div class="grid grid-cols-5 gap-2">
          ${_wbBank.map((b, i) => {
            const used = _wbChosen.some((c) => c.id === b.id);
            return `<button type="button" ${used ? 'disabled' : ''} onclick="KidsStudio.pickWbTile(${i})" class="btn-3d h-14 rounded-2xl font-display font-black text-xl border ${used ? 'opacity-30 bg-slate-800 border-white/10 text-slate-400' : 'bg-gradient-to-br from-indigo-500 to-purple-700 border-white/30 text-white shadow-lg'}">${esc(b.t)}</button>`;
          }).join('')}
        </div>

        <div class="grid grid-cols-2 gap-2">
          <button type="button" onclick="KidsStudio.clearWb()" class="btn-3d py-2.5 rounded-xl glass-card text-xs font-black text-rose-200 border border-rose-300/30">↺ আবার সাজাও</button>
          <button type="button" onclick="KidsStudio.nextWb()" class="btn-3d btn-3d-gold py-2.5 rounded-xl text-xs font-display font-black text-slate-950">${_wbDone ? 'পরের শব্দ →' : 'অন্য শব্দ →'}</button>
        </div>
      </div>
    `;
  }

  function redrawHost() {
    if (root.UIRenderer && root.Router && root.Router.currentScreen === 'adarshalipi') {
      root.UIRenderer.renderScreen('adarshalipi');
    }
  }

  root.KidsStudio = {
    COLORING_CATEGORIES, COLORING_PAGES,
    renderTracing, setTraceGroup, setTraceChar, stepTraceChar, setCustomTraceInput, stepUnlimitedNum,
    renderDrawingStudio, setDrawMode, setColorCat, setColorPage, generateMandala, setDrawColor, setBrushSize, toggleDrawEraser, toggleBucket, undoDraw, clearDraw, finishArtwork,
    renderOddOneOut, pickOddCard, nextOddRound,
    renderWordBuilder, pickWbTile, clearWb, nextWb,
    speakBn
  };
})(window);
