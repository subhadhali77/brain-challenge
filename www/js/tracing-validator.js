/**
 * Brain Challenge — Strict Sequential Checkpoint Tracing Engine (হাতেখড়ি / অক্ষর লেখা)
 * Prevents random scribbling from completing any letter/number:
 *  - Builds an exact offscreen glyph mask of the target Bengali vowel, consonant, or number
 *  - Places sequential NUMBERED catching points (1 -> 2 -> 3 -> ... -> N) along the exact stroke path
 *  - FIRST shows an animated hand/pen tracing the exact stroke order with numbered directional arrows
 *  - STRICT SEQUENTIAL VALIDATION: The child's finger MUST follow the path and hit checkpoints IN ORDER
 *    (skipping ahead or scribbling far off-path does NOT count as complete!)
 *  - Gently guides the child back to the active glowing checkpoint with visual arrow & soft cue
 *  - Rewards full completion with Stars + warm acoustic chime (ZERO harsh beeps)
 */
(function (root) {
  'use strict';

  const MIN_ACCURACY = 70;
  const PATH_TOLERANCE_PX = 24;
  const CHECKPOINT_HIT_RADIUS = 28;
  const FONT_SPEC = 'bold 162px "Hind Siliguri", "Plus Jakarta Sans", sans-serif';

  let _active = null;
  let _animRaf = null;
  let _animTimer = null;

  function stopAnim() {
    if (_animRaf) { cancelAnimationFrame(_animRaf); _animRaf = null; }
    if (_animTimer) { clearInterval(_animTimer); _animTimer = null; }
  }

  function buildGlyphMask(ch, width, height) {
    const off = document.createElement('canvas');
    off.width = width;
    off.height = height;
    const octx = off.getContext('2d');
    octx.clearRect(0, 0, width, height);
    octx.font = FONT_SPEC;
    octx.textAlign = 'center';
    octx.textBaseline = 'middle';
    octx.lineWidth = 6;
    octx.strokeStyle = '#ffffff';
    octx.fillStyle = '#ffffff';
    octx.fillText(ch, width / 2, height / 2 + 8);
    octx.strokeText(ch, width / 2, height / 2 + 8);
    const img = octx.getImageData(0, 0, width, height).data;

    const skeleton = [];
    let minX = width, maxX = 0, minY = height, maxY = 0;
    for (let y = 6; y < height - 6; y += 5) {
      for (let x = 6; x < width - 6; x += 5) {
        if (img[(y * width + x) * 4 + 3] > 110) {
          skeleton.push({ x, y, hit: false });
          if (x < minX) minX = x;
          if (x > maxX) maxX = x;
          if (y < minY) minY = y;
          if (y > maxY) maxY = y;
        }
      }
    }

    // Tolerance mask for strict on-path stroke validation
    const hit = document.createElement('canvas');
    hit.width = width;
    hit.height = height;
    const hctx = hit.getContext('2d');
    hctx.font = FONT_SPEC;
    hctx.textAlign = 'center';
    hctx.textBaseline = 'middle';
    hctx.lineWidth = PATH_TOLERANCE_PX * 2;
    hctx.lineJoin = 'round';
    hctx.lineCap = 'round';
    hctx.strokeStyle = '#ffffff';
    hctx.fillStyle = '#ffffff';
    hctx.strokeText(ch, width / 2, height / 2 + 8);
    hctx.fillText(ch, width / 2, height / 2 + 8);
    const hitData = hctx.getImageData(0, 0, width, height).data;

    const checkpoints = buildSequentialCheckpoints(skeleton, minX, maxX, minY, maxY, 8);
    return { hitData, width, height, skeleton, checkpoints, bounds: { minX, maxX, minY, maxY } };
  }

  // Orders 6–8 checkpoints along natural handwriting stroke order (top-left/matra -> body curves -> right stem/tail)
  function buildSequentialCheckpoints(skeleton, minX, maxX, minY, maxY, targetCount = 8) {
    if (!skeleton.length) return [];
    const bw = Math.max(12, maxX - minX);
    const bh = Math.max(12, maxY - minY);
    const raw = [];
    const rows = 3, cols = 3;
    const minSepSq = Math.pow(Math.min(bw, bh) * 0.24, 2);

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const cx = minX + ((c + 0.5) / cols) * bw;
        const cy = minY + ((r + 0.5) / rows) * bh;
        let best = null, bestD = Infinity;
        for (let i = 0; i < skeleton.length; i++) {
          const p = skeleton[i];
          const inR = p.y >= minY + (r / rows) * bh && p.y <= minY + ((r + 1) / rows) * bh + 1;
          const inC = p.x >= minX + (c / cols) * bw && p.x <= minX + ((c + 1) / cols) * bw + 1;
          if (!inR || !inC) continue;
          const d = (p.x - cx) * (p.x - cx) + (p.y - cy) * (p.y - cy);
          if (d < bestD) { bestD = d; best = p; }
        }
        if (best) raw.push({ x: best.x, y: best.y });
      }
    }

    // Deduplicate nearby points
    const pts = [];
    for (const pt of raw) {
      if (pts.length >= targetCount) break;
      if (!pts.some((k) => (k.x - pt.x) ** 2 + (k.y - pt.y) ** 2 < minSepSq)) {
        pts.push({ x: pt.x, y: pt.y, hit: false });
      }
    }

    // Guarantee at least 6 points even for simple narrow digits like '১'
    let guard = 0;
    while (pts.length < Math.min(6, skeleton.length) && guard < 24) {
      guard++;
      let farPt = null, maxMinD = -1;
      for (let i = 0; i < skeleton.length; i += 2) {
        const p = skeleton[i];
        let minD = Infinity;
        for (const k of pts) {
          const d = (k.x - p.x) ** 2 + (k.y - p.y) ** 2;
          if (d < minD) minD = d;
        }
        if (minD > maxMinD) { maxMinD = minD; farPt = p; }
      }
      if (farPt) pts.push({ x: farPt.x, y: farPt.y, hit: false });
      else break;
    }

    // Natural greedy ordering: start at topmost-leftmost point, walk nearest-neighbor
    if (pts.length <= 1) return pts;
    pts.sort((a, b) => (a.y - b.y) * 1.4 + (a.x - b.x));
    const ordered = [pts.shift()];
    while (pts.length) {
      const last = ordered[ordered.length - 1];
      let bestIdx = 0, bestD = Infinity;
      for (let i = 0; i < pts.length; i++) {
        const d = (pts[i].x - last.x) ** 2 + (pts[i].y - last.y) ** 2;
        if (d < bestD) { bestD = d; bestIdx = i; }
      }
      ordered.push(pts.splice(bestIdx, 1)[0]);
    }
    return ordered.map((p, idx) => ({ x: p.x, y: p.y, order: idx + 1, hit: false }));
  }

  function isOnPath(mask, x, y) {
    const ix = Math.round(x), iy = Math.round(y);
    if (ix < 0 || iy < 0 || ix >= mask.width || iy >= mask.height) return false;
    return mask.hitData[(iy * mask.width + ix) * 4 + 3] > 70;
  }

  function markCoverageAndCheckpoints(state, x, y, onValidPath) {
    const rSq = 24 * 24;
    const sk = state.mask.skeleton;
    for (let i = 0; i < sk.length; i++) {
      if (sk[i].hit) continue;
      if ((sk[i].x - x) ** 2 + (sk[i].y - y) ** 2 <= rSq) sk[i].hit = true;
    }
    if (!onValidPath) return 'off';

    const cps = state.mask.checkpoints;
    const nextIdx = state.nextCpIdx;
    if (nextIdx >= cps.length) return 'done';

    const hitSq = CHECKPOINT_HIT_RADIUS * CHECKPOINT_HIT_RADIUS;
    const target = cps[nextIdx];
    if ((target.x - x) ** 2 + (target.y - y) ** 2 <= hitSq) {
      target.hit = true;
      state.nextCpIdx = nextIdx + 1;
      state.lastHintMsg = '';
      if (root.NaturalAmbientAudio && root.NaturalAmbientAudio.playChime) {
        root.NaturalAmbientAudio.playChime('checkpoint');
      }
      return 'hit';
    }

    // Detect if child skipped ahead to a later checkpoint before hitting current active one
    for (let j = nextIdx + 1; j < cps.length; j++) {
      if (!cps[j].hit && (cps[j].x - x) ** 2 + (cps[j].y - y) ** 2 <= hitSq * 0.72) {
        state.lastHintMsg = `আগে ${nextIdx + 1} নম্বর বিন্দু ছুঁয়ে যাও!`;
        return 'skip';
      }
    }
    return 'on';
  }

  function computeStats(state) {
    const totalPts = state.strokes.reduce((acc, s) => acc + s.pts.length, 0);
    const validPts = state.strokes.reduce((acc, s) => acc + s.pts.filter((p) => p.valid).length, 0);
    const accuracy = totalPts > 0 ? Math.round((validPts / totalPts) * 100) : 0;
    const sk = state.mask.skeleton;
    const coverage = sk.length > 0 ? sk.filter((p) => p.hit).length / sk.length : 0;
    const cps = state.mask.checkpoints;
    const cpHit = cps.filter((c) => c.hit).length;
    return {
      totalPts,
      accuracy,
      coverage,
      coveragePct: Math.round(coverage * 100),
      cpHit,
      cpTotal: cps.length
    };
  }

  function drawArrow(ctx, x1, y1, x2, y2, color, width = 2.6) {
    const ang = Math.atan2(y2 - y1, x2 - x1);
    const len = Math.hypot(x2 - x1, y2 - y1);
    if (len < 16) return;
    const sx = x1 + Math.cos(ang) * 12;
    const sy = y1 + Math.sin(ang) * 12;
    const ex = x2 - Math.cos(ang) * 14;
    const ey = y2 - Math.sin(ang) * 14;
    ctx.save();
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = width;
    ctx.setLineDash([5, 4]);
    ctx.beginPath();
    ctx.moveTo(sx, sy);
    ctx.lineTo(ex, ey);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.beginPath();
    ctx.moveTo(ex, ey);
    ctx.lineTo(ex - Math.cos(ang - 0.5) * 9, ey - Math.sin(ang - 0.5) * 9);
    ctx.lineTo(ex - Math.cos(ang + 0.5) * 9, ey - Math.sin(ang + 0.5) * 9);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function renderBoard(state) {
    const { ctx, width, height, ch, mask, strokes, mode, completed, guidePos, nextCpIdx, showDemo } = state;
    ctx.clearRect(0, 0, width, height);

    // Warm notebook ruling lines (matra / mid / base)
    ctx.save();
    ctx.strokeStyle = 'rgba(255,255,255,0.10)';
    ctx.lineWidth = 1.2;
    ctx.setLineDash([5, 6]);
    [0.26, 0.52, 0.78].forEach((f) => {
      ctx.beginPath(); ctx.moveTo(14, height * f); ctx.lineTo(width - 14, height * f); ctx.stroke();
    });
    ctx.setLineDash([]);
    ctx.restore();

    // Dotted target glyph outline
    if (mode === 'trace' || completed || showDemo) {
      ctx.save();
      ctx.font = FONT_SPEC;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = completed ? 'rgba(52,211,153,0.18)' : 'rgba(56,189,248,0.12)';
      ctx.fillText(ch, width / 2, height / 2 + 8);
      ctx.setLineDash([6, 6]);
      ctx.lineWidth = completed ? 5 : 3.5;
      ctx.strokeStyle = completed ? 'rgba(52,211,153,0.95)' : 'rgba(125,211,252,0.72)';
      ctx.strokeText(ch, width / 2, height / 2 + 8);
      ctx.setLineDash([]);
      ctx.restore();
    }

    // User strokes
    for (let s = 0; s < strokes.length; s++) {
      const pts = strokes[s].pts;
      for (let i = 1; i < pts.length; i++) {
        const a = pts[i - 1], b = pts[i];
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.lineWidth = 12;
        if (completed) {
          ctx.strokeStyle = '#34D399';
        } else if (mode === 'look' || b.valid) {
          ctx.strokeStyle = '#FACC15';
        } else {
          ctx.strokeStyle = 'rgba(248,113,113,0.82)';
        }
        ctx.stroke();
        ctx.restore();
      }
    }

    // Directional guide arrows between sequential checkpoints
    const cps = mask.checkpoints;
    if (!completed && (mode === 'trace' || showDemo)) {
      for (let i = 0; i < cps.length - 1; i++) {
        const isCurrentSeg = i === nextCpIdx - 1 || (nextCpIdx === 0 && i === 0);
        const col = cps[i + 1].hit
          ? 'rgba(52,211,153,0.75)'
          : isCurrentSeg
            ? 'rgba(253,224,71,0.95)'
            : 'rgba(148,163,184,0.38)';
        drawArrow(ctx, cps[i].x, cps[i].y, cps[i + 1].x, cps[i + 1].y, col, isCurrentSeg ? 3 : 1.8);
      }
    }

    // Sequential NUMBERED catching points (1 -> 2 -> 3 -> ...)
    if (!completed && (mode === 'trace' || showDemo)) {
      cps.forEach((cp, idx) => {
        const isNext = idx === nextCpIdx;
        ctx.save();
        if (isNext) {
          ctx.beginPath();
          ctx.arc(cp.x, cp.y, 17, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(250,204,21,0.28)';
          ctx.fill();
        }
        ctx.beginPath();
        ctx.arc(cp.x, cp.y, isNext ? 11 : 9, 0, Math.PI * 2);
        ctx.fillStyle = cp.hit ? '#10B981' : isNext ? '#FACC15' : '#334155';
        ctx.fill();
        ctx.lineWidth = isNext ? 2.5 : 1.5;
        ctx.strokeStyle = cp.hit ? '#D1FAE5' : isNext ? '#FFFFFF' : 'rgba(255,255,255,0.45)';
        ctx.stroke();
        ctx.font = 'bold 10px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = cp.hit || isNext ? '#0F172A' : '#E2E8F0';
        ctx.fillText(String(idx + 1), cp.x, cp.y + 0.5);
        ctx.restore();
      });
    }

    // Animated hand/pen tracing demo guide
    if (showDemo && guidePos) {
      ctx.save();
      ctx.beginPath();
      ctx.arc(guidePos.x, guidePos.y, 14, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(253,224,71,0.38)';
      ctx.fill();
      ctx.font = '24px serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('✍️', guidePos.x + 10, guidePos.y - 10);
      ctx.restore();
    }
  }

  function updateMetricsUi(state) {
    const stats = computeStats(state);
    const stepEl = document.getElementById('kids-trace-steps');
    const accEl = document.getElementById('kids-trace-accuracy');
    const statusEl = document.getElementById('kids-trace-status');
    if (stepEl) stepEl.textContent = `${stats.cpHit}/${stats.cpTotal} · ${stats.coveragePct}%`;
    if (accEl) {
      accEl.textContent = `${stats.accuracy}%`;
      accEl.className = stats.accuracy >= MIN_ACCURACY
        ? 'font-black text-emerald-300 tabular-nums'
        : stats.totalPts > 0
          ? 'font-black text-amber-300 tabular-nums'
          : 'font-bold text-slate-300 tabular-nums';
    }
    if (statusEl && !state.completed) {
      if (state.lastHintMsg) {
        statusEl.textContent = `👉 ${state.lastHintMsg}`;
      } else if (state.nextCpIdx < state.mask.checkpoints.length) {
        statusEl.textContent = `ক্রম মেনে ${state.nextCpIdx + 1} নম্বর জ্বলন্ত বিন্দুতে আঙুল চালাও (${state.ch})`;
      } else {
        statusEl.textContent = `দারুণ! "${state.ch}" সম্পূর্ণ করতে "হয়ে গেছে" চাপো ✨`;
      }
    }
    return stats;
  }

  function eraseAt(state, x, y) {
    const rSq = 22 * 22;
    const nextStrokes = [];
    for (const s of state.strokes) {
      let chunk = [];
      for (const p of s.pts) {
        if ((p.x - x) ** 2 + (p.y - y) ** 2 <= rSq) {
          if (chunk.length) { nextStrokes.push({ pts: chunk }); chunk = []; }
        } else {
          chunk.push(p);
        }
      }
      if (chunk.length) nextStrokes.push({ pts: chunk });
    }
    state.strokes = nextStrokes;
    // Re-evaluate sequential checkpoints strictly from remaining valid strokes
    state.mask.skeleton.forEach((p) => { p.hit = false; });
    state.mask.checkpoints.forEach((c) => { c.hit = false; });
    state.nextCpIdx = 0;
    state.lastHintMsg = '';
    state.strokes.forEach((s) => s.pts.forEach((p) => {
      if (p.valid) markCoverageAndCheckpoints(state, p.x, p.y, true);
    }));
  }

  function finishSuccess(state, stats) {
    if (state.completed) return;
    state.completed = true;
    state.showDemo = false;
    state.guidePos = null;
    stopAnim();
    renderBoard(state);
    const statusEl = document.getElementById('kids-trace-status');
    if (statusEl) statusEl.textContent = `🎉 শাবাশ! "${state.ch}" নিখুঁত হয়েছে! (+২ স্টার)`;
    if (root.NaturalAmbientAudio && root.NaturalAmbientAudio.playChime) {
      root.NaturalAmbientAudio.playChime('success');
    }
    if (root.AchievementSystem && root.AchievementSystem.recordWin) {
      root.AchievementSystem.recordWin({ source: 'arcade', stars: 2, xp: 20 });
    }
    if (typeof state.onComplete === 'function') {
      state.onComplete({ accuracy: stats.accuracy, coverage: stats.coveragePct });
    }
  }

  function playAnimatedGuide(state) {
    stopAnim();
    if (!state || !state.mask.checkpoints.length) return;
    const cps = state.mask.checkpoints;
    state.showDemo = true;
    const startTs = Date.now();
    const segMs = 560;
    const totalMs = Math.max(segMs, (cps.length - 1) * segMs);

    const tick = () => {
      if (_active !== state || state.completed) { stopAnim(); return; }
      const elapsed = Date.now() - startTs;
      if (elapsed >= totalMs + 350) {
        state.showDemo = false;
        state.guidePos = null;
        renderBoard(state);
        return;
      }
      const p = Math.min(1, elapsed / totalMs);
      const posF = p * (cps.length - 1);
      const idx = Math.min(cps.length - 2, Math.floor(posF));
      const frac = posF - idx;
      state.guidePos = {
        x: cps[idx].x + (cps[idx + 1].x - cps[idx].x) * frac,
        y: cps[idx].y + (cps[idx + 1].y - cps[idx].y) * frac
      };
      renderBoard(state);
      _animRaf = requestAnimationFrame(tick);
    };
    _animRaf = requestAnimationFrame(tick);
  }

  const TracingValidator = {
    MIN_ACCURACY,
    mode: 'trace',

    setMode(newMode) {
      this.mode = newMode === 'look' ? 'look' : 'trace';
      if (_active) {
        _active.mode = this.mode;
        renderBoard(_active);
      }
      document.querySelectorAll('[data-trace-mode]').forEach((btn) => {
        const active = btn.getAttribute('data-trace-mode') === this.mode;
        btn.className = active
          ? 'flex-1 py-1.5 rounded-xl text-[11px] font-black bg-amber-400 text-slate-950 shadow'
          : 'flex-1 py-1.5 rounded-xl text-[11px] font-bold glass-card text-sky-100';
      });
    },

    toggleEraser() {
      if (!_active) return false;
      _active.tool = _active.tool === 'eraser' ? 'pen' : 'eraser';
      const btn = document.getElementById('kids-eraser-btn');
      if (btn) {
        btn.className = _active.tool === 'eraser'
          ? 'btn-3d py-2 px-3 rounded-xl text-[11px] font-black bg-rose-500 text-white border border-rose-300'
          : 'btn-3d glass-card py-2 px-3 rounded-xl text-[11px] font-bold text-rose-200';
      }
      return _active.tool === 'eraser';
    },

    clear() {
      stopAnim();
      if (!_active) return;
      _active.strokes = [];
      _active.completed = false;
      _active.showDemo = false;
      _active.guidePos = null;
      _active.tool = 'pen';
      _active.nextCpIdx = 0;
      _active.lastHintMsg = '';
      _active.mask.skeleton.forEach((p) => { p.hit = false; });
      _active.mask.checkpoints.forEach((c) => { c.hit = false; });
      updateMetricsUi(_active);
      renderBoard(_active);
    },

    replay() {
      if (!_active) return;
      playAnimatedGuide(_active);
    },

    checkNow() {
      if (!_active || _active.completed) return;
      const stats = computeStats(_active);
      const allSequential = _active.nextCpIdx >= stats.cpTotal;
      const strictOk = _active.mode === 'look'
        ? (stats.totalPts >= 16 && stats.coverage >= 0.55 && stats.accuracy >= 55)
        : (allSequential && stats.totalPts >= 18 && stats.accuracy >= MIN_ACCURACY && stats.coverage >= 0.62);

      if (strictOk) {
        finishSuccess(_active, stats);
      } else {
        _active.lastHintMsg = allSequential
          ? 'লাইনটা আরেকটু নিখুঁতভাবে সম্পূর্ণ করো!'
          : `ক্রম মেনে ${_active.nextCpIdx + 1} নম্বর বিন্দু থেকে এগিয়ে যাও!`;
        updateMetricsUi(_active);
        renderBoard(_active);
        if (root.NaturalAmbientAudio) root.NaturalAmbientAudio.playChime('gentle');
        if (root.HumanVoiceEngine) {
          root.HumanVoiceEngine.speak(_active.lastHintMsg, 'bn-IN', { force: true, mode: 'rhyme' });
        }
      }
    },

    mount(canvas, ch, opts = {}) {
      stopAnim();
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      const width = canvas.width;
      const height = canvas.height;
      const mask = buildGlyphMask(ch, width, height);
      const lang = opts.lang || (root.getGlobalLang ? root.getGlobalLang() : 'bn');

      const state = {
        canvas, ctx, width, height, ch, lang, mask,
        mode: this.mode || 'trace',
        tool: 'pen',
        strokes: [],
        currentStroke: null,
        isDrawing: false,
        completed: false,
        nextCpIdx: 0,
        lastHintMsg: '',
        showDemo: false,
        guidePos: null,
        onComplete: opts.onComplete || null
      };
      _active = state;
      updateMetricsUi(state);
      renderBoard(state);

      // Automatically play the step-by-step animated hand/pen stroke guide first!
      if (opts.autoGuide !== false) {
        setTimeout(() => { if (_active === state && !state.strokes.length) playAnimatedGuide(state); }, 250);
      }

      const getPos = (e) => {
        const rect = canvas.getBoundingClientRect();
        const pt = (e.touches && e.touches[0]) || (e.changedTouches && e.changedTouches[0]) || e;
        return {
          x: (pt.clientX - rect.left) * (width / rect.width),
          y: (pt.clientY - rect.top) * (height / rect.height)
        };
      };

      const start = (e) => {
        if (state.completed) return;
        e.preventDefault();
        stopAnim();
        state.showDemo = false;
        state.guidePos = null;
        state.isDrawing = true;
        const p = getPos(e);
        if (state.tool === 'eraser') {
          eraseAt(state, p.x, p.y);
          updateMetricsUi(state);
          renderBoard(state);
          return;
        }
        const valid = isOnPath(state.mask, p.x, p.y);
        state.currentStroke = { pts: [{ x: p.x, y: p.y, valid }] };
        state.strokes.push(state.currentStroke);
        const res = markCoverageAndCheckpoints(state, p.x, p.y, valid);
        if (res === 'off') state.lastHintMsg = `দাগের ভেতর থাকো — ${state.nextCpIdx + 1} নম্বর বিন্দু ছোঁও!`;
        updateMetricsUi(state);
        renderBoard(state);
      };

      const move = (e) => {
        if (!state.isDrawing || state.completed) return;
        e.preventDefault();
        const p = getPos(e);
        if (state.tool === 'eraser') {
          eraseAt(state, p.x, p.y);
          updateMetricsUi(state);
          renderBoard(state);
          return;
        }
        if (!state.currentStroke) return;
        const prev = state.currentStroke.pts[state.currentStroke.pts.length - 1];
        if (prev && Math.hypot(p.x - prev.x, p.y - prev.y) < 2.2) return;
        const valid = isOnPath(state.mask, p.x, p.y);
        state.currentStroke.pts.push({ x: p.x, y: p.y, valid });
        markCoverageAndCheckpoints(state, p.x, p.y, valid);
        updateMetricsUi(state);
        renderBoard(state);
      };

      const end = () => {
        if (!state.isDrawing || state.completed) return;
        state.isDrawing = false;
        state.currentStroke = null;
        if (state.tool === 'eraser') return;
        const stats = computeStats(state);
        // Complete ONLY after ALL sequential checkpoints are hit in exact order + strong path accuracy!
        if (
          state.mode === 'trace'
          && stats.cpTotal >= 5
          && state.nextCpIdx >= stats.cpTotal
          && stats.coverage >= 0.65
          && stats.accuracy >= MIN_ACCURACY
        ) {
          finishSuccess(state, stats);
        }
      };

      canvas.onmousedown = start;
      canvas.onmousemove = move;
      window.onmouseup = end;
      canvas.ontouchstart = start;
      canvas.ontouchmove = move;
      canvas.ontouchend = end;
    },

    getActiveState() { return _active; }
  };

  root.TracingValidator = TracingValidator;
})(window);
