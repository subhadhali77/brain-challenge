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

  let _traceGroup = 'swar'; // 'swar' | 'byanjon' | 'num'
  let _traceChar = 'অ';

  function activeTraceList() {
    if (_traceGroup === 'byanjon') return BYANJON_LIST;
    if (_traceGroup === 'num') return NUM_LIST;
    return SWAR_LIST;
  }

  function setTraceGroup(grp) {
    _traceGroup = grp === 'byanjon' ? 'byanjon' : grp === 'num' ? 'num' : 'swar';
    _traceChar = activeTraceList()[0];
    chime('gentle');
    redrawHost();
  }

  function setTraceChar(ch) {
    if (SWAR_LIST.includes(ch)) _traceGroup = 'swar';
    else if (NUM_LIST.includes(ch)) _traceGroup = 'num';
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
        <div class="grid grid-cols-3 gap-1.5">
          <button type="button" onclick="KidsStudio.setTraceGroup('swar')" class="btn-3d py-2 rounded-xl text-[11px] font-black border ${_traceGroup === 'swar' ? 'bg-amber-400 text-slate-950 border-amber-200' : 'glass-card text-amber-100 border-white/15'}">স্বরবর্ণ (অ–ঔ)</button>
          <button type="button" onclick="KidsStudio.setTraceGroup('byanjon')" class="btn-3d py-2 rounded-xl text-[11px] font-black border ${_traceGroup === 'byanjon' ? 'bg-cyan-400 text-slate-950 border-cyan-200' : 'glass-card text-cyan-100 border-white/15'}">ব্যঞ্জনবর্ণ (ক–ঁ)</button>
          <button type="button" onclick="KidsStudio.setTraceGroup('num')" class="btn-3d py-2 rounded-xl text-[11px] font-black border ${_traceGroup === 'num' ? 'bg-emerald-400 text-slate-950 border-emerald-200' : 'glass-card text-emerald-100 border-white/15'}">সংখ্যা (১–১০)</button>
        </div>

        <div class="flex gap-1.5 overflow-x-auto no-scrollbar pb-1">
          ${list.map((ch) => `
            <button type="button" onclick="KidsStudio.setTraceChar('${ch}')" class="btn-3d min-w-[40px] h-10 px-2 rounded-xl font-display font-black text-base shrink-0 border ${_traceChar === ch ? 'bg-gradient-to-br from-amber-300 to-orange-500 text-slate-950 border-white' : 'glass-card text-white border-white/15'}">${ch}</button>
          `).join('')}
        </div>

        <div class="glossy-3d-card rounded-3xl p-3 border border-cyan-300/40 space-y-2.5">
          <div class="flex items-center justify-between gap-2">
            <div class="flex items-center gap-2">
              <span class="w-10 h-10 rounded-xl bg-amber-400/20 border border-amber-300/50 flex items-center justify-center font-display font-black text-2xl text-amber-200">${_traceChar}</span>
              <div>
                <div class="text-xs font-black text-white">হাতেখড়ি বোর্ড</div>
                <div id="kids-trace-status" class="text-[10.5px] font-semibold text-cyan-200 leading-tight">ক্রম মেনে ১ নম্বর বিন্দু থেকে লেখো!</div>
              </div>
            </div>
            <button type="button" onclick="KidsStudio.speakBn('${_traceChar}। ক্রম মেনে নম্বর ছুঁয়ে লেখো।')" class="btn-3d w-9 h-9 rounded-xl bg-amber-400 text-slate-950 font-black text-sm shrink-0">🔊</button>
          </div>

          <div class="grid grid-cols-2 gap-2">
            <button type="button" data-trace-mode="trace" onclick="TracingValidator.setMode('trace')" class="py-1.5 rounded-xl text-[11px] font-black bg-amber-400 text-slate-950 shadow">✍️ দাগ মেনে লেখো</button>
            <button type="button" data-trace-mode="look" onclick="TracingValidator.setMode('look')" class="py-1.5 rounded-xl text-[11px] font-bold glass-card text-sky-100">👀 দেখে নিজে লেখো</button>
          </div>

          <div class="rounded-2xl bg-slate-950/90 border-2 border-indigo-400/45 overflow-hidden relative flex items-center justify-center">
            <canvas id="ks-trace-canvas" width="300" height="250" class="w-full touch-none block" style="max-width:340px; height:250px;"></canvas>
          </div>

          <div class="flex items-center justify-between text-[11px] px-1">
            <span class="text-slate-300">চেকপয়েন্ট ও কভারেজ: <strong id="kids-trace-steps" class="text-amber-300 tabular-nums">0/8 · 0%</strong></span>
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
  const COLORING_PAGES = [
    { id: 'apple', label: 'আপেল', icon: '🍎' },
    { id: 'fish', label: 'মাছ', icon: '🐟' },
    { id: 'flower', label: 'ফুল', icon: '🌸' },
    { id: 'butterfly', label: 'প্রজাপতি', icon: '🦋' },
    { id: 'boat', label: 'নৌকা', icon: '⛵' },
    { id: 'palm', label: 'তালগাছ', icon: '🌴' }
  ];

  let _drawMode = 'free'; // 'free' | 'color'
  let _drawColor = '#EF4444';
  let _brushSize = 8;
  let _isEraser = false;
  let _useBucket = true;
  let _colorPage = 'apple';
  let _undoStack = [];
  let _drawCtx = null;

  function drawOutlineOnCanvas(ctx, pageId, w, h) {
    ctx.save();
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#111827';
    ctx.lineWidth = 4;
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
      ctx.beginPath();
      ctx.ellipse(cx - 12, cy, 80, 48, 0, 0, Math.PI * 2); ctx.stroke();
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
      // Upper wings
      ctx.beginPath(); ctx.ellipse(cx - 52, cy - 26, 46, 36, -0.35, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(cx + 52, cy - 26, 46, 36, 0.35, 0, Math.PI * 2); ctx.stroke();
      // Lower wings
      ctx.beginPath(); ctx.ellipse(cx - 40, cy + 32, 34, 28, 0.35, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(cx + 40, cy + 32, 34, 28, -0.35, 0, Math.PI * 2); ctx.stroke();
      // Body & head
      ctx.beginPath(); ctx.ellipse(cx, cy + 4, 12, 54, 0, 0, Math.PI * 2); ctx.fillStyle = '#FFFFFF'; ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.arc(cx, cy - 58, 12, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx - 6, cy - 68); ctx.quadraticCurveTo(cx - 26, cy - 96, cx - 32, cy - 86); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx + 6, cy - 68); ctx.quadraticCurveTo(cx + 26, cy - 96, cx + 32, cy - 86); ctx.stroke();
    } else if (pageId === 'boat') {
      // Hull
      ctx.beginPath(); ctx.moveTo(cx - 98, cy + 28); ctx.lineTo(cx + 98, cy + 28); ctx.lineTo(cx + 64, cy + 72); ctx.lineTo(cx - 64, cy + 72); ctx.closePath(); ctx.stroke();
      // Mast
      ctx.beginPath(); ctx.moveTo(cx, cy + 28); ctx.lineTo(cx, cy - 82); ctx.stroke();
      // Sails
      ctx.beginPath(); ctx.moveTo(cx - 4, cy - 78); ctx.lineTo(cx - 76, cy + 16); ctx.lineTo(cx - 4, cy + 16); ctx.closePath(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx + 4, cy - 68); ctx.lineTo(cx + 66, cy + 16); ctx.lineTo(cx + 4, cy + 16); ctx.closePath(); ctx.stroke();
      // Water line
      ctx.beginPath(); ctx.moveTo(14, cy + 76); ctx.quadraticCurveTo(cx - 60, cy + 62, cx, cy + 76); ctx.quadraticCurveTo(cx + 60, cy + 90, w - 14, cy + 76); ctx.stroke();
    } else {
      // Palm tree (তালগাছ)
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
    }
    ctx.restore();
  }

  // Fast iterative flood fill for Coloring Book paint bucket
  function floodFill(ctx, w, h, startX, startY, hexColor) {
    const img = ctx.getImageData(0, 0, w, h);
    const data = img.data;
    const sx = Math.floor(startX), sy = Math.floor(startY);
    if (sx < 0 || sy < 0 || sx >= w || sy >= h) return;
    const idx0 = (sy * w + sx) * 4;
    const tr = data[idx0], tg = data[idx0 + 1], tb = data[idx0 + 2];
    // Never overwrite dark outline strokes
    if (tr < 70 && tg < 70 && tb < 70) return;

    const hex = hexColor.replace('#', '');
    const nr = parseInt(hex.slice(0, 2), 16);
    const ng = parseInt(hex.slice(2, 4), 16);
    const nb = parseInt(hex.slice(4, 6), 16);
    if (Math.abs(tr - nr) < 10 && Math.abs(tg - ng) < 10 && Math.abs(tb - nb) < 10) return;

    const match = (pos) => Math.abs(data[pos] - tr) < 38 && Math.abs(data[pos + 1] - tg) < 38 && Math.abs(data[pos + 2] - tb) < 38;
    const stack = [[sx, sy]];
    const visited = new Uint8Array(w * h);
    while (stack.length) {
      const [x, y] = stack.pop();
      if (x < 0 || y < 0 || x >= w || y >= h) continue;
      const p = y * w + x;
      if (visited[p]) continue;
      const pos = p * 4;
      if (!match(pos)) continue;
      visited[p] = 1;
      data[pos] = nr; data[pos + 1] = ng; data[pos + 2] = nb; data[pos + 3] = 255;
      stack.push([x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]);
    }
    ctx.putImageData(img, 0, 0);
  }

  function pushUndo(canvas) {
    if (!canvas || !_drawCtx) return;
    try {
      _undoStack.push(_drawCtx.getImageData(0, 0, canvas.width, canvas.height));
      if (_undoStack.length > 15) _undoStack.shift();
    } catch (e) {}
  }

  function mountDrawingCanvas() {
    const canvas = document.getElementById('ks-draw-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    _drawCtx = ctx;
    _undoStack = [];
    if (_drawMode === 'color') drawOutlineOnCanvas(ctx, _colorPage, canvas.width, canvas.height);
    else { ctx.fillStyle = '#FFFDF7'; ctx.fillRect(0, 0, canvas.width, canvas.height); }

    let drawing = false;
    let last = null;
    const getPos = (e) => {
      const rect = canvas.getBoundingClientRect();
      const pt = (e.touches && e.touches[0]) || (e.changedTouches && e.changedTouches[0]) || e;
      return { x: (pt.clientX - rect.left) * (canvas.width / rect.width), y: (pt.clientY - rect.top) * (canvas.height / rect.height) };
    };

    const down = (e) => {
      e.preventDefault();
      const p = getPos(e);
      pushUndo(canvas);
      if (_drawMode === 'color' && _useBucket && !_isEraser) {
        floodFill(ctx, canvas.width, canvas.height, p.x, p.y, _drawColor);
        chime('gentle');
        return;
      }
      drawing = true;
      last = p;
      ctx.beginPath();
      ctx.arc(p.x, p.y, (_isEraser ? _brushSize * 1.8 : _brushSize) / 2, 0, Math.PI * 2);
      ctx.fillStyle = _isEraser ? '#FFFFFF' : _drawColor;
      ctx.fill();
    };
    const move = (e) => {
      if (!drawing) return;
      e.preventDefault();
      const p = getPos(e);
      ctx.beginPath();
      ctx.moveTo(last.x, last.y);
      ctx.lineTo(p.x, p.y);
      ctx.strokeStyle = _isEraser ? '#FFFFFF' : _drawColor;
      ctx.lineWidth = _isEraser ? _brushSize * 1.8 : _brushSize;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.stroke();
      last = p;
    };
    const up = () => { drawing = false; last = null; };

    canvas.onmousedown = down; canvas.onmousemove = move; window.onmouseup = up;
    canvas.ontouchstart = down; canvas.ontouchmove = move; canvas.ontouchend = up;
  }

  function setDrawMode(m) { _drawMode = m === 'color' ? 'color' : 'free'; _isEraser = false; chime('gentle'); redrawHost(); }
  function setColorPage(id) { _colorPage = id; _isEraser = false; _useBucket = true; chime('gentle'); redrawHost(); }
  function setDrawColor(hex) { _drawColor = hex; _isEraser = false; document.querySelectorAll('[data-ks-col]').forEach((el) => { el.classList.toggle('ring-2', el.getAttribute('data-ks-col') === hex); el.classList.toggle('ring-white', el.getAttribute('data-ks-col') === hex); el.classList.toggle('scale-110', el.getAttribute('data-ks-col') === hex); }); }
  function setBrushSize(sz) { _brushSize = Number(sz) || 8; _isEraser = false; _useBucket = false; }
  function toggleDrawEraser() { _isEraser = !_isEraser; chime('gentle'); redrawHost(); }
  function toggleBucket() { _useBucket = !_useBucket; _isEraser = false; chime('gentle'); redrawHost(); }
  function undoDraw() {
    const canvas = document.getElementById('ks-draw-canvas');
    if (!canvas || !_drawCtx || !_undoStack.length) return;
    _drawCtx.putImageData(_undoStack.pop(), 0, 0);
    chime('gentle');
  }
  function clearDraw() {
    const canvas = document.getElementById('ks-draw-canvas');
    if (!canvas || !_drawCtx) return;
    pushUndo(canvas);
    if (_drawMode === 'color') drawOutlineOnCanvas(_drawCtx, _colorPage, canvas.width, canvas.height);
    else { _drawCtx.fillStyle = '#FFFDF7'; _drawCtx.fillRect(0, 0, canvas.width, canvas.height); }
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
    return `
      <div class="space-y-2.5">
        <div class="grid grid-cols-2 gap-2">
          <button type="button" onclick="KidsStudio.setDrawMode('free')" class="btn-3d py-2 rounded-xl text-xs font-black border ${_drawMode === 'free' ? 'bg-amber-400 text-slate-950 border-amber-200' : 'glass-card text-white border-white/15'}">✏️ নিজে আঁকি</button>
          <button type="button" onclick="KidsStudio.setDrawMode('color')" class="btn-3d py-2 rounded-xl text-xs font-black border ${_drawMode === 'color' ? 'bg-pink-400 text-slate-950 border-pink-200' : 'glass-card text-white border-white/15'}">🖍️ রঙ করি (৬ ছবি)</button>
        </div>

        ${_drawMode === 'color' ? `
          <div class="flex gap-1.5 overflow-x-auto no-scrollbar pb-1">
            ${COLORING_PAGES.map((pg) => `
              <button type="button" onclick="KidsStudio.setColorPage('${pg.id}')" class="btn-3d px-3 py-1.5 rounded-xl text-[11px] font-bold whitespace-nowrap shrink-0 border ${_colorPage === pg.id ? 'bg-cyan-400 text-slate-950 border-white font-black' : 'glass-card text-white border-white/15'}">${pg.icon} ${pg.label}</button>
            `).join('')}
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
              ${_drawMode === 'color' ? `<button type="button" onclick="KidsStudio.toggleBucket()" class="btn-3d px-2.5 py-1.5 rounded-xl text-[10px] font-black border ${_useBucket && !_isEraser ? 'bg-cyan-400 text-slate-950 border-white' : 'glass-card text-white border-white/15'}">🪣 ভরুন</button>` : ''}
              <button type="button" onclick="KidsStudio.toggleDrawEraser()" class="btn-3d px-2.5 py-1.5 rounded-xl text-[10px] font-black border ${_isEraser ? 'bg-rose-500 text-white border-rose-200' : 'glass-card text-rose-200 border-white/15'}">🧽 রাবার</button>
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
   * 3.3 ODD ONE OUT VISUAL GAME (বেমানান ছবি খোঁজো)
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
            <div class="font-display font-black text-sm text-amber-200">🔎 বেমানান ছবি খোঁজো</div>
            <div class="text-[11px] text-slate-200">কোন ছবিটি অন্য তিনটির চেয়ে আলাদা?</div>
          </div>
          <div class="px-3 py-1 rounded-xl bg-amber-400/20 border border-amber-300/40 font-black text-xs text-amber-200">স্কোর: ${_oddScore}</div>
        </div>

        <div class="grid grid-cols-2 gap-3">
          ${_oddRound.cards.map((c, idx) => {
            const art = wc && wc.renderIllustration ? wc.renderIllustration(c.item, c.kind, 'w-20 h-20') : `<div class="text-4xl">${esc(c.item.icon || '❓')}</div>`;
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
    renderTracing, setTraceGroup, setTraceChar, stepTraceChar,
    renderDrawingStudio, setDrawMode, setColorPage, setDrawColor, setBrushSize, toggleDrawEraser, toggleBucket, undoDraw, clearDraw, finishArtwork,
    renderOddOneOut, pickOddCard, nextOddRound,
    renderWordBuilder, pickWbTile, clearWb, nextWb,
    speakBn
  };
})(window);
