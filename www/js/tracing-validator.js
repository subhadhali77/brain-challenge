/**
 * Brain Challenge — Dense Multi-Checkpoint Tracing & "Look & Draw" Engine
 * Fixes premature auto-complete bug (e.g., locking after 3 touches on 'ঈ'):
 *  - Builds an exact offscreen pixel skeleton mask (280×230) of the target letter
 *  - Distributes 8–10 checkpoints covering the ENTIRE letter (top matra, curves, stems, tail)
 *  - NEVER locks the canvas mid-stroke while the user's finger is still drawing
 *  - Kids can freely lift their finger between strokes (e.g., body → curve → top matra)
 *  - Supports BOTH "Trace" (dotted guide) and "Look & Draw" (freehand practice alongside Reference Box)
 *  - Includes Clear, Eraser toggle, animated Step-by-Step Replay, and explicit "Check / হয়ে গেছে" button
 *  - Auto-completes ONLY after pointer lift when ALL checkpoints + dense coverage (>=85%) + accuracy (>=76%) are satisfied
 */
(function (root) {
  'use strict';

  const MIN_ACCURACY = 74;
  const AUTO_MIN_ACCURACY = 76;
  const AUTO_MIN_COVERAGE = 0.85;
  const MANUAL_MIN_COVERAGE = 0.72;
  const PATH_TOLERANCE_PX = 22;
  const CHECKPOINT_HIT_RADIUS = 24;
  const FONT_SPEC = 'bold 156px "Hind Siliguri", "Plus Jakarta Sans", sans-serif';

  let _active = null;
  let _replayTimer = null;

  function stopReplay() {
    if (_replayTimer) {
      clearInterval(_replayTimer);
      _replayTimer = null;
    }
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
    octx.fillText(ch, width / 2, height / 2 + 10);
    octx.strokeText(ch, width / 2, height / 2 + 10);
    const img = octx.getImageData(0, 0, width, height).data;

    // Sparse skeleton samples spanning the entire letter (step 5px)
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

    // Wide tolerance hit-mask for fast O(1) on-path checks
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
    hctx.strokeText(ch, width / 2, height / 2 + 10);
    hctx.fillText(ch, width / 2, height / 2 + 10);
    const hitData = hctx.getImageData(0, 0, width, height).data;

    // Distribute 10 checkpoints across the ENTIRE glyph (top matra/crown, curves, mid, bottom tail!)
    const checkpoints = buildDistributedCheckpoints(skeleton, minX, maxX, minY, maxY, 10);
    return { hitData, width, height, skeleton, checkpoints, bounds: { minX, maxX, minY, maxY } };
  }

  function buildDistributedCheckpoints(skeleton, minX, maxX, minY, maxY, targetCount = 10) {
    if (!skeleton.length) return [];
    const bw = Math.max(10, maxX - minX);
    const bh = Math.max(10, maxY - minY);
    const chosen = [];
    const minSepSq = Math.pow(Math.min(bw, bh) * 0.21, 2);

    // Divide bounding box into 4 rows × 3 cols and pick one representative ink point per occupied cell,
    // ensuring top matra / upper horn ('ঈ'!) AND bottom curve / tail are ALWAYS represented!
    const rows = 4;
    const cols = 3;
    const cellCandidates = [];
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const cx = minX + ((c + 0.5) / cols) * bw;
        const cy = minY + ((r + 0.5) / rows) * bh;
        let best = null;
        let bestD = Infinity;
        for (let i = 0; i < skeleton.length; i++) {
          const p = skeleton[i];
          const inRow = p.y >= minY + (r / rows) * bh && p.y <= minY + ((r + 1) / rows) * bh + 1;
          const inCol = p.x >= minX + (c / cols) * bw && p.x <= minX + ((c + 1) / cols) * bw + 1;
          if (!inRow || !inCol) continue;
          const d = (p.x - cx) * (p.x - cx) + (p.y - cy) * (p.y - cy);
          if (d < bestD) { bestD = d; best = p; }
        }
        if (best) cellCandidates.push({ x: best.x, y: best.y, r, c });
      }
    }

    // Order top-to-bottom, left-to-right (natural handwriting feel: top matra/crown → body → tail)
    for (const pt of cellCandidates) {
      if (chosen.length >= targetCount) break;
      const tooClose = chosen.some((k) => {
        const dx = k.x - pt.x;
        const dy = k.y - pt.y;
        return dx * dx + dy * dy < minSepSq;
      });
      if (!tooClose) chosen.push({ x: pt.x, y: pt.y, hit: false });
    }

    // Ensure at least 8 distributed checkpoints using farthest-point sampling if glyph is narrow
    let guard = 0;
    while (chosen.length < Math.min(8, skeleton.length) && guard < 30) {
      guard++;
      let farPt = null;
      let maxMinD = -1;
      for (let i = 0; i < skeleton.length; i += 2) {
        const p = skeleton[i];
        let minD = Infinity;
        for (const k of chosen) {
          const d = (k.x - p.x) * (k.x - p.x) + (k.y - p.y) * (k.y - p.y);
          if (d < minD) minD = d;
        }
        if (minD > maxMinD) { maxMinD = minD; farPt = p; }
      }
      if (farPt) chosen.push({ x: farPt.x, y: farPt.y, hit: false });
      else break;
    }

    return chosen;
  }

  function isOnPath(mask, x, y) {
    const ix = Math.round(x);
    const iy = Math.round(y);
    if (ix < 0 || iy < 0 || ix >= mask.width || iy >= mask.height) return false;
    return mask.hitData[(iy * mask.width + ix) * 4 + 3] > 75;
  }

  function markCoverage(state, x, y) {
    const rSq = 24 * 24;
    const sk = state.mask.skeleton;
    for (let i = 0; i < sk.length; i++) {
      if (sk[i].hit) continue;
      const dx = sk[i].x - x;
      const dy = sk[i].y - y;
      if (dx * dx + dy * dy <= rSq) sk[i].hit = true;
    }
    const cps = state.mask.checkpoints;
    const cpSq = CHECKPOINT_HIT_RADIUS * CHECKPOINT_HIT_RADIUS;
    for (let i = 0; i < cps.length; i++) {
      if (cps[i].hit) continue;
      const dx = cps[i].x - x;
      const dy = cps[i].y - y;
      if (dx * dx + dy * dy <= cpSq) cps[i].hit = true;
    }
  }

  function computeStats(state) {
    const totalPts = state.strokes.reduce((acc, s) => acc + s.pts.length, 0);
    const validPts = state.strokes.reduce((acc, s) => acc + s.pts.filter((p) => p.valid).length, 0);
    const accuracy = totalPts > 0 ? Math.round((validPts / totalPts) * 100) : 0;

    const sk = state.mask.skeleton;
    const skHit = sk.filter((p) => p.hit).length;
    const coverage = sk.length > 0 ? skHit / sk.length : 0;

    const cps = state.mask.checkpoints;
    const cpHit = cps.filter((p) => p.hit).length;

    return {
      totalPts,
      accuracy,
      coverage,
      coveragePct: Math.round(coverage * 100),
      cpHit,
      cpTotal: cps.length
    };
  }

  function renderBoard(state) {
    const { ctx, width, height, ch, mask, strokes, mode, completed, replayIdx, showHintOverlay } = state;
    ctx.clearRect(0, 0, width, height);

    // Subtle practice notebook guidelines (top matra line, mid, baseline)
    ctx.save();
    ctx.strokeStyle = 'rgba(255,255,255,0.08)';
    ctx.lineWidth = 1;
    ctx.setLineDash([4, 6]);
    ctx.beginPath();
    ctx.moveTo(14, height * 0.28); ctx.lineTo(width - 14, height * 0.28);
    ctx.moveTo(14, height * 0.56); ctx.lineTo(width - 14, height * 0.56);
    ctx.moveTo(14, height * 0.80); ctx.lineTo(width - 14, height * 0.80);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();

    // Guide letter (always shown in Trace mode; lightly shown in Look & Draw only after pressing Check hint or on completion)
    if (mode === 'trace' || showHintOverlay || completed) {
      ctx.save();
      ctx.font = FONT_SPEC;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.setLineDash([7, 7]);
      ctx.lineWidth = completed ? 5 : 4;
      ctx.strokeStyle = completed
        ? 'rgba(52, 211, 153, 0.95)'
        : showHintOverlay
          ? 'rgba(251, 191, 36, 0.42)'
          : 'rgba(56, 189, 248, 0.62)';
      ctx.strokeText(ch, width / 2, height / 2 + 10);
      ctx.setLineDash([]);
      ctx.restore();
    }

    // Checkpoints (tiny dots spanning entire letter: matra, curves, tail — emerald when covered, amber when missed)
    if (mode === 'trace' || showHintOverlay) {
      mask.checkpoints.forEach((cp, idx) => {
        ctx.save();
        const activeReplay = replayIdx === idx;
        ctx.beginPath();
        ctx.arc(cp.x, cp.y, activeReplay ? 10 : cp.hit ? 5 : 4.2, 0, Math.PI * 2);
        ctx.fillStyle = activeReplay
          ? '#FDE047'
          : (completed || cp.hit)
            ? '#34D399'
            : showHintOverlay
              ? 'rgba(248, 113, 113, 0.88)'
              : 'rgba(250, 204, 21, 0.72)';
        ctx.fill();
        if (activeReplay) {
          ctx.lineWidth = 2.5;
          ctx.strokeStyle = '#FFFFFF';
          ctx.stroke();
        }
        ctx.restore();
      });
    }

    // User strokes (never erase valid strokes while drawing!)
    for (let s = 0; s < strokes.length; s++) {
      const pts = strokes[s].pts;
      if (pts.length < 2) {
        if (pts.length === 1) {
          ctx.save();
          ctx.beginPath();
          ctx.arc(pts[0].x, pts[0].y, 6, 0, Math.PI * 2);
          ctx.fillStyle = pts[0].valid ? '#FFD700' : 'rgba(248,113,113,0.85)';
          ctx.fill();
          ctx.restore();
        }
        continue;
      }
      for (let i = 1; i < pts.length; i++) {
        const a = pts[i - 1];
        const b = pts[i];
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.lineWidth = 12;
        if (completed) {
          ctx.strokeStyle = '#34D399';
          ctx.shadowColor = '#34D399';
          ctx.shadowBlur = 9;
        } else if (mode === 'look' || b.valid) {
          ctx.strokeStyle = '#FFD700';
          ctx.shadowColor = '#00F0FF';
          ctx.shadowBlur = 8;
        } else {
          ctx.strokeStyle = 'rgba(248, 113, 113, 0.88)';
          ctx.shadowColor = '#EF4444';
          ctx.shadowBlur = 6;
        }
        ctx.stroke();
        ctx.restore();
      }
    }
  }

  function updateMetricsUi(state) {
    const stats = computeStats(state);
    const stepEl = document.getElementById('kids-trace-steps');
    const accEl = document.getElementById('kids-trace-accuracy');
    if (stepEl) {
      stepEl.textContent = `${stats.cpHit}/${stats.cpTotal} · ${stats.coveragePct}%`;
    }
    if (accEl) {
      accEl.textContent = `${stats.accuracy}%`;
      accEl.className = stats.accuracy >= MIN_ACCURACY
        ? 'font-black text-emerald-300 tabular-nums'
        : stats.totalPts > 0
          ? 'font-black text-amber-300 tabular-nums'
          : 'font-bold text-slate-300 tabular-nums';
    }
    return stats;
  }

  function eraseAt(state, x, y) {
    const rSq = 20 * 20;
    const nextStrokes = [];
    for (const s of state.strokes) {
      let chunk = [];
      for (const p of s.pts) {
        const dx = p.x - x;
        const dy = p.y - y;
        if (dx * dx + dy * dy <= rSq) {
          if (chunk.length) { nextStrokes.push({ pts: chunk }); chunk = []; }
        } else {
          chunk.push(p);
        }
      }
      if (chunk.length) nextStrokes.push({ pts: chunk });
    }
    state.strokes = nextStrokes;

    // Recompute skeleton/checkpoint coverage from remaining strokes
    state.mask.skeleton.forEach((p) => { p.hit = false; });
    state.mask.checkpoints.forEach((c) => { c.hit = false; });
    state.strokes.forEach((s) => s.pts.forEach((p) => {
      if (p.valid) markCoverage(state, p.x, p.y);
    }));
  }

  function finishSuccess(state, stats) {
    if (state.completed) return;
    state.completed = true;
    state.showHintOverlay = false;
    state.replayIdx = -1;
    stopReplay();
    renderBoard(state);
    updateMetricsUi(state);
    if (typeof state.onComplete === 'function') {
      state.onComplete({ accuracy: stats.accuracy, coverage: stats.coveragePct });
    }
  }

  function feedbackIncomplete(state, stats) {
    state.showHintOverlay = true;
    renderBoard(state);
    const loc = state.loc;
    const msg = (loc && loc.traceRetry) || 'Follow the dotted path carefully, dear!';
    const stEl = document.getElementById('kids-trace-status');
    if (stEl) stEl.textContent = `${msg} (${stats.cpHit}/${stats.cpTotal})`;
    if (root.VoiceEngine && root.VoiceEngine.chime) root.VoiceEngine.chime('retry');
    if (root.LeoMascot) root.LeoMascot.reactWrong(msg);
    const lc = state.lang === 'bn' ? 'bn-IN' : state.lang === 'hi' ? 'hi-IN' : 'en-IN';
    if (root.VoiceEngine && root.VoiceEngine.isEnabled()) {
      root.VoiceEngine.speak(msg, lc, { rhythm: true, preserveMood: true, chime: false });
    }
  }

  const TracingValidator = {
    MIN_ACCURACY,
    mode: 'trace', // 'trace' | 'look'

    setMode(newMode) {
      this.mode = newMode === 'look' ? 'look' : 'trace';
      if (_active) {
        _active.mode = this.mode;
        _active.showHintOverlay = false;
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
          ? 'btn-3d py-2 rounded-xl text-[11px] font-black bg-rose-500 text-white border border-rose-300'
          : 'btn-3d glass-card py-2 rounded-xl text-[11px] font-bold text-rose-200';
      }
      return _active.tool === 'eraser';
    },

    clear() {
      stopReplay();
      if (!_active) return;
      _active.strokes = [];
      _active.completed = false;
      _active.showHintOverlay = false;
      _active.replayIdx = -1;
      _active.tool = 'pen';
      _active.mask.skeleton.forEach((p) => { p.hit = false; });
      _active.mask.checkpoints.forEach((c) => { c.hit = false; });
      const btn = document.getElementById('kids-eraser-btn');
      if (btn) btn.className = 'btn-3d glass-card py-2 rounded-xl text-[11px] font-bold text-rose-200';
      const stEl = document.getElementById('kids-trace-status');
      if (stEl) stEl.textContent = _active.loc ? _active.loc.tracePrompt(_active.ch) : `Trace "${_active.ch}"`;
      updateMetricsUi(_active);
      renderBoard(_active);
      if (root.LeoMascot && root.LeoMascot.reactListening) {
        root.LeoMascot.reactListening(_active.loc ? _active.loc.tracePrompt(_active.ch) : null);
      }
    },

    // Animated step-by-step replay along all 10 checkpoints (top matra → curves → tail)
    replay() {
      stopReplay();
      if (!_active) return;
      const state = _active;
      const cps = state.mask.checkpoints;
      if (!cps.length) return;
      state.replayIdx = 0;
      state.showHintOverlay = true;
      renderBoard(state);
      if (root.VoiceEngine && root.VoiceEngine.chime) root.VoiceEngine.chime('tap');
      _replayTimer = setInterval(() => {
        if (!_active || _active !== state) { stopReplay(); return; }
        state.replayIdx += 1;
        if (state.replayIdx >= cps.length) {
          stopReplay();
          state.replayIdx = -1;
          state.showHintOverlay = false;
        } else if (root.VoiceEngine && root.VoiceEngine.chime) {
          root.VoiceEngine.chime('tap');
        }
        renderBoard(state);
      }, 360);
    },

    // Explicit "Check / হয়ে গেছে" button verification
    checkNow() {
      if (!_active || _active.completed) return;
      const stats = computeStats(_active);
      const minCov = _active.mode === 'look' ? 0.55 : MANUAL_MIN_COVERAGE;
      const minAcc = _active.mode === 'look' ? 58 : MIN_ACCURACY;
      const minCpRatio = _active.mode === 'look' ? 0.6 : 0.88;
      const ok = stats.totalPts >= 16
        && stats.coverage >= minCov
        && stats.accuracy >= minAcc
        && stats.cpHit >= Math.ceil(stats.cpTotal * minCpRatio);

      if (ok) {
        finishSuccess(_active, stats);
      } else {
        feedbackIncomplete(_active, stats);
      }
    },

    mount(canvas, ch, opts = {}) {
      stopReplay();
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      const width = canvas.width;
      const height = canvas.height;
      const mask = buildGlyphMask(ch, width, height);
      const lang = opts.lang || (root.getGlobalLang ? root.getGlobalLang() : 'bn');
      const loc = root.kt ? root.kt(lang) : null;

      const state = {
        canvas,
        ctx,
        width,
        height,
        ch,
        lang,
        loc,
        mask,
        mode: this.mode || 'trace',
        tool: 'pen',
        strokes: [],
        currentStroke: null,
        isDrawing: false,
        completed: false,
        showHintOverlay: false,
        replayIdx: -1,
        onComplete: opts.onComplete || null
      };
      _active = state;

      const statusEl = document.getElementById('kids-trace-status');
      if (statusEl) statusEl.textContent = loc ? loc.tracePrompt(ch) : `Trace "${ch}"`;
      updateMetricsUi(state);
      renderBoard(state);

      if (root.LeoMascot && root.LeoMascot.reactListening) {
        root.LeoMascot.reactListening(loc ? loc.tracePrompt(ch) : `Trace "${ch}"`);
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
        stopReplay();
        state.replayIdx = -1;
        state.isDrawing = true;
        state.showHintOverlay = false;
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
        if (valid) markCoverage(state, p.x, p.y);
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
        if (valid) markCoverage(state, p.x, p.y);
        // NEVER auto-complete mid-stroke while the user's finger is still on screen!
        updateMetricsUi(state);
        renderBoard(state);
      };

      const end = () => {
        if (!state.isDrawing || state.completed) return;
        state.isDrawing = false;
        state.currentStroke = null;
        if (state.tool === 'eraser') return;

        // Auto-complete ONLY after finger lift when ALL checkpoints + full letter coverage + accuracy are met!
        const stats = computeStats(state);
        if (
          state.mode === 'trace'
          && stats.cpTotal >= 6
          && stats.cpHit === stats.cpTotal
          && stats.coverage >= AUTO_MIN_COVERAGE
          && stats.accuracy >= AUTO_MIN_ACCURACY
        ) {
          finishSuccess(state, stats);
        }
        // Otherwise stay quietly unlocked so the child can finish drawing top matra / remaining curves!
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
