/**
 * Brain Challenge — Strict Multi-Waypoint Handwriting Tracing Validator
 * Prevents fake praise on random scribbles or off-path touches:
 *  - Builds an offscreen pixel mask of the exact target glyph (280×230)
 *  - Enforces ordered stroke checkpoints (Step 1 → Step 2 → Step 3) along the actual skeleton
 *  - Requires >= 78% stroke accuracy inside the dotted path tolerance + all 3 checkpoints
 *  - Off-path / stray strokes render in soft coral red
 *  - Incomplete/off-path attempts trigger LEO ENCOURAGING_RETRY head-shake + localized voice
 *  - Successful completion triggers CELEBRATING clapping + confetti + complete letter rhyme
 */
(function (root) {
  'use strict';

  const MIN_ACCURACY = 78;
  const PATH_TOLERANCE_PX = 21; // generous for kids' fingers, strict enough to catch scribbles
  const WAYPOINT_RADIUS_PX = 34;
  const MIN_ONPATH_POINTS = 18;
  const FONT_SPEC = 'bold 156px "Hind Siliguri", "Plus Jakarta Sans", sans-serif';

  // Curated pedagogical 3-step ordered checkpoints (normalized 0..1 inside 280x230 canvas)
  const CURATED_WAYPOINTS = {
    'অ': [[0.42, 0.30], [0.50, 0.56], [0.68, 0.52]],
    'আ': [[0.34, 0.30], [0.50, 0.56], [0.74, 0.48]],
    'ই': [[0.38, 0.28], [0.50, 0.54], [0.62, 0.72]],
    'ক': [[0.34, 0.30], [0.52, 0.52], [0.69, 0.54]],
    'খ': [[0.38, 0.30], [0.48, 0.60], [0.66, 0.46]],
    'গ': [[0.36, 0.36], [0.52, 0.60], [0.68, 0.42]],
    'স': [[0.34, 0.30], [0.50, 0.58], [0.68, 0.50]],
    'A': [[0.50, 0.22], [0.34, 0.68], [0.66, 0.68]],
    'B': [[0.36, 0.24], [0.58, 0.38], [0.56, 0.68]],
    'C': [[0.64, 0.30], [0.36, 0.52], [0.64, 0.72]],
    'O': [[0.50, 0.24], [0.34, 0.52], [0.66, 0.52]],
    'S': [[0.62, 0.28], [0.50, 0.52], [0.38, 0.72]],
    'अ': [[0.34, 0.34], [0.52, 0.56], [0.68, 0.44]],
    'आ': [[0.30, 0.34], [0.54, 0.56], [0.74, 0.46]],
    'क': [[0.34, 0.34], [0.50, 0.56], [0.68, 0.52]]
  };

  let _active = null;

  function buildGlyphMask(ch, width, height) {
    const off = document.createElement('canvas');
    off.width = width;
    off.height = height;
    const octx = off.getContext('2d');
    octx.clearRect(0, 0, width, height);
    octx.font = FONT_SPEC;
    octx.textAlign = 'center';
    octx.textBaseline = 'middle';
    // Fill slightly expanded silhouette + stroke so tolerance accurately covers the dotted letter
    octx.lineWidth = 10;
    octx.strokeStyle = '#ffffff';
    octx.fillStyle = '#ffffff';
    octx.fillText(ch, width / 2, height / 2 + 8);
    octx.strokeText(ch, width / 2, height / 2 + 8);
    const img = octx.getImageData(0, 0, width, height).data;

    // Extract sparse skeleton points (step 4px for fast nearest-distance lookup)
    const skeleton = [];
    for (let y = 8; y < height - 8; y += 4) {
      for (let x = 8; x < width - 8; x += 4) {
        const a = img[(y * width + x) * 4 + 3];
        if (a > 120) skeleton.push({ x, y });
      }
    }

    // Build wide tolerance hit-mask (fast O(1) distance check on every touchmove)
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

    // Build 3 ordered waypoints snapped directly onto actual skeleton pixels
    const waypoints = deriveWaypoints(ch, skeleton, width, height);
    return { hitData, width, height, skeleton, waypoints };
  }

  function snapToNearest(tx, ty, skeleton) {
    if (!skeleton.length) return { x: tx, y: ty };
    let best = skeleton[0];
    let bestD = Infinity;
    for (let i = 0; i < skeleton.length; i++) {
      const p = skeleton[i];
      const dx = p.x - tx;
      const dy = p.y - ty;
      const d = dx * dx + dy * dy;
      if (d < bestD) { bestD = d; best = p; }
    }
    return { x: best.x, y: best.y };
  }

  function deriveWaypoints(ch, skeleton, width, height) {
    if (CURATED_WAYPOINTS[ch]) {
      return CURATED_WAYPOINTS[ch].map(([nx, ny]) => snapToNearest(nx * width, ny * height, skeleton));
    }
    if (skeleton.length < 3) {
      return [
        { x: width * 0.36, y: height * 0.34 },
        { x: width * 0.50, y: height * 0.54 },
        { x: width * 0.64, y: height * 0.66 }
      ];
    }
    // Derive 3 well-separated checkpoints along reading order (top-left → middle → bottom/right)
    let minX = width, maxX = 0, minY = height, maxY = 0;
    for (const p of skeleton) {
      if (p.x < minX) minX = p.x;
      if (p.x > maxX) maxX = p.x;
      if (p.y < minY) minY = p.y;
      if (p.y > maxY) maxY = p.y;
    }
    const targets = [
      [minX + (maxX - minX) * 0.22, minY + (maxY - minY) * 0.20],
      [minX + (maxX - minX) * 0.50, minY + (maxY - minY) * 0.55],
      [minX + (maxX - minX) * 0.78, minY + (maxY - minY) * 0.68]
    ];
    return targets.map(([tx, ty]) => snapToNearest(tx, ty, skeleton));
  }

  function isOnPath(mask, x, y) {
    const ix = Math.round(x);
    const iy = Math.round(y);
    if (ix < 0 || iy < 0 || ix >= mask.width || iy >= mask.height) return false;
    return mask.hitData[(iy * mask.width + ix) * 4 + 3] > 80;
  }

  function renderBoard(state) {
    const { ctx, width, height, ch, mask, segments, nextStep, completed, pulseMissed } = state;
    ctx.clearRect(0, 0, width, height);

    // Subtle soft grid guidance
    ctx.save();
    ctx.strokeStyle = 'rgba(255,255,255,0.06)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(width / 2, 12); ctx.lineTo(width / 2, height - 12);
    ctx.moveTo(14, height / 2 + 8); ctx.lineTo(width - 14, height / 2 + 8);
    ctx.stroke();
    ctx.restore();

    // Dotted target letter skeleton
    ctx.save();
    ctx.font = FONT_SPEC;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.setLineDash([8, 8]);
    ctx.lineWidth = completed ? 5 : 4;
    ctx.strokeStyle = completed ? 'rgba(52, 211, 153, 0.95)' : 'rgba(56, 189, 248, 0.65)';
    ctx.strokeText(ch, width / 2, height / 2 + 8);
    ctx.setLineDash([]);
    ctx.restore();

    // Draw recorded user strokes (gold/cyan for valid path, soft coral red for stray off-path!)
    for (let i = 0; i < segments.length; i++) {
      const seg = segments[i];
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(seg.x1, seg.y1);
      ctx.lineTo(seg.x2, seg.y2);
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      if (seg.valid) {
        ctx.lineWidth = 13;
        ctx.strokeStyle = completed ? '#34D399' : '#FFD700';
        ctx.shadowColor = completed ? '#34D399' : '#00F0FF';
        ctx.shadowBlur = 10;
      } else {
        ctx.lineWidth = 10;
        ctx.strokeStyle = 'rgba(248, 113, 113, 0.88)';
        ctx.shadowColor = '#EF4444';
        ctx.shadowBlur = 8;
      }
      ctx.stroke();
      ctx.restore();
    }

    // Draw ordered numbered waypoints (Step 1 → Step 2 → Step 3)
    mask.waypoints.forEach((wp, idx) => {
      const isDone = completed || idx < nextStep;
      const isCurrent = !completed && idx === nextStep;
      ctx.save();
      if (isCurrent) {
        ctx.beginPath();
        ctx.arc(wp.x, wp.y, pulseMissed ? 17 : 15, 0, Math.PI * 2);
        ctx.fillStyle = pulseMissed ? 'rgba(248, 113, 113, 0.35)' : 'rgba(56, 189, 248, 0.28)';
        ctx.fill();
      }
      ctx.beginPath();
      ctx.arc(wp.x, wp.y, 11, 0, Math.PI * 2);
      ctx.fillStyle = isDone ? '#10B981' : isCurrent ? '#FACC15' : 'rgba(15, 23, 42, 0.86)';
      ctx.strokeStyle = isDone ? '#D1FAE5' : isCurrent ? '#FFFFFF' : 'rgba(56, 189, 248, 0.8)';
      ctx.lineWidth = 2;
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isDone ? '#052E16' : isCurrent ? '#0F172A' : '#E0F2FE';
      ctx.font = 'bold 11px "Plus Jakarta Sans", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(isDone ? '✓' : String(idx + 1), wp.x, wp.y + 0.5);
      ctx.restore();
    });
  }

  function updateMetricsUi(state) {
    const stepEl = document.getElementById('kids-trace-steps');
    const accEl = document.getElementById('kids-trace-accuracy');
    const acc = state.totalPts > 0 ? Math.round((state.onPathPts / state.totalPts) * 100) : 0;
    if (stepEl) {
      stepEl.textContent = state.completed
        ? '✓ 1 → 2 → 3'
        : `Step ${Math.min(state.nextStep + 1, 3)} / 3`;
    }
    if (accEl) {
      accEl.textContent = `${acc}%`;
      accEl.className = acc >= MIN_ACCURACY
        ? 'font-black text-emerald-300 tabular-nums'
        : state.totalPts > 0
          ? 'font-black text-rose-300 tabular-nums'
          : 'font-bold text-slate-300 tabular-nums';
    }
    return acc;
  }

  const TracingValidator = {
    MIN_ACCURACY,

    mount(canvas, ch, opts = {}) {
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
        segments: [],
        nextStep: 0,
        totalPts: 0,
        onPathPts: 0,
        offPathPts: 0,
        isDrawing: false,
        lastPt: null,
        completed: false,
        pulseMissed: false,
        onComplete: opts.onComplete || null
      };
      _active = state;

      // Reset status & progress UI cleanly on every new letter
      const statusEl = document.getElementById('kids-trace-status');
      if (statusEl) {
        statusEl.textContent = loc ? loc.tracePrompt(ch) : `Trace "${ch}"`;
      }
      updateMetricsUi(state);
      renderBoard(state);

      // Put LEO in attentive LISTENING_TRACING state (pointing paw toward canvas)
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

      const checkWaypointAdvance = (p) => {
        if (state.nextStep >= state.mask.waypoints.length) return;
        const wp = state.mask.waypoints[state.nextStep];
        const dx = p.x - wp.x;
        const dy = p.y - wp.y;
        if (dx * dx + dy * dy <= WAYPOINT_RADIUS_PX * WAYPOINT_RADIUS_PX) {
          state.nextStep += 1;
          state.pulseMissed = false;
          if (root.VoiceEngine && root.VoiceEngine.chime) root.VoiceEngine.chime('tap');
        }
      };

      const start = (e) => {
        if (state.completed) return;
        e.preventDefault();
        state.isDrawing = true;
        state.pulseMissed = false;
        const p = getPos(e);
        state.lastPt = p;
        const valid = isOnPath(state.mask, p.x, p.y);
        state.totalPts += 1;
        if (valid) {
          state.onPathPts += 1;
          checkWaypointAdvance(p);
        } else {
          state.offPathPts += 1;
        }
        updateMetricsUi(state);
        renderBoard(state);
      };

      const move = (e) => {
        if (!state.isDrawing || state.completed) return;
        e.preventDefault();
        const p = getPos(e);
        if (!state.lastPt) { state.lastPt = p; return; }
        const dist = Math.hypot(p.x - state.lastPt.x, p.y - state.lastPt.y);
        if (dist < 2.2) return;

        const valid = isOnPath(state.mask, p.x, p.y);
        state.segments.push({ x1: state.lastPt.x, y1: state.lastPt.y, x2: p.x, y2: p.y, valid });
        state.lastPt = p;
        state.totalPts += 1;
        if (valid) {
          state.onPathPts += 1;
          checkWaypointAdvance(p);
        } else {
          state.offPathPts += 1;
        }
        updateMetricsUi(state);
        renderBoard(state);
      };

      const end = () => {
        if (!state.isDrawing || state.completed) return;
        state.isDrawing = false;
        state.lastPt = null;
        if (state.totalPts < 4) return;

        const acc = updateMetricsUi(state);
        const allStepsHit = state.nextStep >= state.mask.waypoints.length;
        const enoughStroke = state.onPathPts >= MIN_ONPATH_POINTS;

        if (allStepsHit && enoughStroke && acc >= MIN_ACCURACY) {
          state.completed = true;
          state.pulseMissed = false;
          renderBoard(state);
          updateMetricsUi(state);
          if (typeof state.onComplete === 'function') state.onComplete({ accuracy: acc });
          return;
        }

        // Strict validation: reject random scribbles, off-path strokes, or early lifts!
        const severeOffPath = state.offPathPts > 4 && acc < MIN_ACCURACY;
        const liftedAfterAttempt = state.totalPts >= 12;
        if (severeOffPath || (liftedAfterAttempt && (!allStepsHit || acc < MIN_ACCURACY))) {
          state.pulseMissed = true;
          renderBoard(state);
          const retryMsg = (state.loc && state.loc.traceRetry) || 'Follow the dotted path carefully, friend!';
          const statusEl2 = document.getElementById('kids-trace-status');
          if (statusEl2) statusEl2.textContent = retryMsg;
          if (root.VoiceEngine && root.VoiceEngine.chime) root.VoiceEngine.chime('retry');
          if (root.LeoMascot) root.LeoMascot.reactWrong(retryMsg);
          const lc = state.lang === 'bn' ? 'bn-IN' : state.lang === 'hi' ? 'hi-IN' : 'en-IN';
          if (root.VoiceEngine && root.VoiceEngine.isEnabled()) {
            root.VoiceEngine.speak(retryMsg, lc, { rhythm: true, preserveMood: true, chime: false });
          }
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
