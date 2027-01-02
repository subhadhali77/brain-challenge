/**
 * Brain Challenge v2.6.4 — Game #27: বেবি ড্রাগন বাবল রেসকিউ (Slingshot Educational Bubble Pop)
 * - Bright sunlit fantasy jungle backdrop with sunbeams, layered emerald trees & pollen motes
 * - High-DPI (DPR) razor-sharp HTML5 Canvas locked inside a zero-scroll 100dvh arena
 * - Wooden Y-slingshot with elastic rubber bands (Press & Drag to Aim, Release to Shoot, Tap-to-Swap!)
 * - Pulsing golden target rings highlight every upper bubble matching the launcher expression (+৫০০ সঠিক উত্তর!)
 * - 5 glowing flower baskets at bottom (১০০ | ৫০০ | ১০০০ | ৫০০ | ১০০) with elastic bubble bounce
 * - Expressive animated Baby Dragon mascot (blinking eyes, joyful hops, wing claps, worried brows)
 * - End-of-level bonus cascade ("Tap to Skip!") + নতুন হাই-স্কোর! celebration card
 * - 60fps HTML5 Canvas + Web Audio API SFX + clean RAF lifecycle cleanup + deadlock-proof matching
 */
(function (root) {
  'use strict';

  const PROG_KEY = 'bc_baby_dragon_prog_v25';
  const W = 340;
  const H = 456;
  const COLS = 8;
  const R = 19;
  const ROW_H = R * 1.72;
  const TOP_Y = 34;
  const SLING_X = W / 2;
  const SLING_Y = H - 78;
  const NEXT_X = SLING_X + 58;
  const NEXT_Y = H - 64;
  const MAX_ROWS = 10;
  const BASKET_Y = H - 30;
  const BASKET_SCORES = [100, 500, 1000, 500, 100];
  const BASKET_COLORS = ['#fb7185', '#f59e0b', '#10b981', '#f59e0b', '#fb7185'];

  const COLORS = [
    { id: 0, main: '#ef4444', hi: '#fecaca', deep: '#7f1d1d', glow: 'rgba(239,68,68,.55)' },
    { id: 1, main: '#10b981', hi: '#a7f3d0', deep: '#064e3b', glow: 'rgba(16,185,129,.55)' },
    { id: 2, main: '#f59e0b', hi: '#fef08a', deep: '#78350f', glow: 'rgba(245,158,11,.55)' },
    { id: 3, main: '#3b82f6', hi: '#bfdbfe', deep: '#1e3a8a', glow: 'rgba(59,130,246,.55)' },
    { id: 4, main: '#a855f7', hi: '#e9d5ff', deep: '#581c87', glow: 'rgba(168,85,247,.55)' }
  ];

  const POWERUPS = [
    { id: 'fireball', label: 'ফায়ারবল', icon: '🔥', unlockLv: 1, cost: 2 },
    { id: 'lightning', label: 'বিদ্যুৎ রো', icon: '⚡', unlockLv: 2, cost: 3 },
    { id: 'rainbow', label: 'রেইনবো', icon: '🌈', unlockLv: 3, cost: 3 },
    { id: 'aim', label: 'লং এম +৫', icon: '🎯', unlockLv: 4, cost: 4 }
  ];

  function loadProg() {
    try {
      const p = JSON.parse(localStorage.getItem(PROG_KEY) || '{}') || {};
      return {
        level: Math.max(1, Number(p.level) || 1),
        totalStars: Math.max(0, Number(p.totalStars) || 0),
        bestScore: Math.max(0, Number(p.bestScore) || 0),
        powerups: Object.assign({ fireball: 1, lightning: 0, rainbow: 0, aim: 0 }, p.powerups || {})
      };
    } catch (e) {
      return { level: 1, totalStars: 0, bestScore: 0, powerups: { fireball: 1, lightning: 0, rainbow: 0, aim: 0 } };
    }
  }
  function saveProg(p) {
    try { localStorage.setItem(PROG_KEY, JSON.stringify(p)); } catch (e) {}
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
  function clamp(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }

  /* ---- Procedural Web Audio SFX ---- */
  let _ac = null;
  function ac() {
    try {
      if (!_ac) _ac = new (window.AudioContext || window.webkitAudioContext)();
      if (_ac.state === 'suspended') _ac.resume();
    } catch (e) { _ac = null; }
    return _ac;
  }
  function playSfx(kind, combo = 1) {
    const ctx = ac();
    if (!ctx) return;
    if (root.SoundManager && root.SoundManager.muted) return;
    const now = ctx.currentTime;
    try {
      if (kind === 'pop') {
        const osc = ctx.createOscillator(), g = ctx.createGain();
        osc.connect(g); g.connect(ctx.destination);
        osc.type = 'sine';
        const base = 390 + Math.min(8, combo) * 62;
        osc.frequency.setValueAtTime(base, now);
        osc.frequency.exponentialRampToValueAtTime(base * 2.05, now + 0.085);
        g.gain.setValueAtTime(0.14, now);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
        osc.start(now); osc.stop(now + 0.13);
      } else if (kind === 'shoot') {
        const osc = ctx.createOscillator(), g = ctx.createGain();
        osc.connect(g); g.connect(ctx.destination);
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(210, now);
        osc.frequency.exponentialRampToValueAtTime(520, now + 0.09);
        g.gain.setValueAtTime(0.11, now);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.10);
        osc.start(now); osc.stop(now + 0.11);
      } else if (kind === 'swap') {
        const osc = ctx.createOscillator(), g = ctx.createGain();
        osc.connect(g); g.connect(ctx.destination);
        osc.type = 'sine';
        osc.frequency.setValueAtTime(480, now);
        osc.frequency.exponentialRampToValueAtTime(720, now + 0.07);
        g.gain.setValueAtTime(0.08, now);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
        osc.start(now); osc.stop(now + 0.10);
      } else if (kind === 'bounce') {
        const osc = ctx.createOscillator(), g = ctx.createGain();
        osc.connect(g); g.connect(ctx.destination);
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(300, now);
        osc.frequency.exponentialRampToValueAtTime(195, now + 0.06);
        g.gain.setValueAtTime(0.075, now);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.07);
        osc.start(now); osc.stop(now + 0.08);
      } else if (kind === 'basket') {
        const base = combo >= 1000 ? 784 : combo >= 500 ? 659 : 523;
        const osc = ctx.createOscillator(), g = ctx.createGain();
        osc.connect(g); g.connect(ctx.destination);
        osc.type = 'sine';
        osc.frequency.setValueAtTime(base, now);
        osc.frequency.exponentialRampToValueAtTime(base * 1.4, now + 0.14);
        g.gain.setValueAtTime(0.11, now);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
        osc.start(now); osc.stop(now + 0.19);
      } else if (kind === 'fireball') {
        const osc = ctx.createOscillator(), g = ctx.createGain();
        osc.connect(g); g.connect(ctx.destination);
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(240, now);
        osc.frequency.exponentialRampToValueAtTime(75, now + 0.25);
        g.gain.setValueAtTime(0.13, now);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.26);
        osc.start(now); osc.stop(now + 0.28);
      } else if (kind === 'lightning') {
        const osc = ctx.createOscillator(), g = ctx.createGain();
        osc.connect(g); g.connect(ctx.destination);
        osc.type = 'square';
        osc.frequency.setValueAtTime(920, now);
        osc.frequency.exponentialRampToValueAtTime(190, now + 0.17);
        g.gain.setValueAtTime(0.10, now);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.19);
        osc.start(now); osc.stop(now + 0.20);
      } else if (kind === 'giggle') {
        [523, 659, 784, 1046].forEach((f, i) => {
          const o2 = ctx.createOscillator(), g2 = ctx.createGain();
          o2.connect(g2); g2.connect(ctx.destination);
          o2.type = 'sine';
          const t0 = now + i * 0.065;
          o2.frequency.setValueAtTime(f, t0);
          o2.frequency.exponentialRampToValueAtTime(f * 1.15, t0 + 0.06);
          g2.gain.setValueAtTime(0.095, t0);
          g2.gain.exponentialRampToValueAtTime(0.001, t0 + 0.11);
          o2.start(t0); o2.stop(t0 + 0.12);
        });
      } else if (kind === 'win') {
        [523, 659, 784, 1046, 1318].forEach((f, i) => {
          const o2 = ctx.createOscillator(), g2 = ctx.createGain();
          o2.connect(g2); g2.connect(ctx.destination);
          o2.type = 'triangle';
          const t0 = now + i * 0.09;
          o2.frequency.setValueAtTime(f, t0);
          g2.gain.setValueAtTime(0.13, t0);
          g2.gain.exponentialRampToValueAtTime(0.001, t0 + 0.28);
          o2.start(t0); o2.stop(t0 + 0.30);
        });
      } else if (kind === 'lose') {
        const osc = ctx.createOscillator(), g = ctx.createGain();
        osc.connect(g); g.connect(ctx.destination);
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(240, now);
        osc.frequency.exponentialRampToValueAtTime(105, now + 0.32);
        g.gain.setValueAtTime(0.09, now);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.34);
        osc.start(now); osc.stop(now + 0.35);
      }
    } catch (e) {}
  }

  /* ---- Grid geometry ---- */
  function colsForRow(r) { return (r % 2 === 1) ? COLS - 1 : COLS; }
  function cellPos(r, c) {
    const offX = (r % 2 === 1) ? R : 0;
    return { x: R + 16 + offX + c * (R * 2), y: TOP_Y + R + r * ROW_H };
  }
  function neighbors(r, c) {
    const even = (r % 2 === 0);
    const deltas = even
      ? [[0, -1], [0, 1], [-1, -1], [-1, 0], [1, -1], [1, 0]]
      : [[0, -1], [0, 1], [-1, 0], [-1, 1], [1, 0], [1, 1]];
    const out = [];
    for (const [dr, dc] of deltas) {
      const nr = r + dr, nc = c + dc;
      if (nr >= 0 && nr < MAX_ROWS && nc >= 0 && nc < colsForRow(nr)) out.push([nr, nc]);
    }
    return out;
  }

  /* ---- Math prompt builder for launcher bubble ---- */
  function makeShot(grid, level, colorPoolOverride) {
    const active = [];
    for (let r = 0; r < grid.length; r++) {
      for (let c = 0; c < grid[r].length; c++) {
        if (grid[r][c] && !grid[r][c].dragon) active.push(grid[r][c]);
      }
    }
    const maxC = Math.min(COLORS.length, 3 + Math.floor((level - 1) / 3));
    const pool = colorPoolOverride && colorPoolOverride.length
      ? colorPoolOverride
      : active.length
        ? [...new Set(active.map((x) => x.color))]
        : Array.from({ length: maxC }, (_, i) => i);
    const color = pool[Math.floor(Math.random() * pool.length)];

    // Pick a target number that exists on the board (deadlock-proof!)
    let ans = 1 + Math.floor(Math.random() * 10);
    if (active.length) {
      const matchingColor = active.filter((x) => x.color === color);
      const src = (matchingColor.length ? matchingColor : active);
      ans = src[Math.floor(Math.random() * src.length)].num;
    }

    // Create a crisp short label that fits cleanly inside the slingshot bubble
    let label = bnNum(ans);
    if (ans >= 3 && Math.random() < (level <= 2 ? 0.52 : 0.72)) {
      if (Math.random() < 0.55 && ans <= 18) {
        const a = 1 + Math.floor(Math.random() * (ans - 1));
        const b = ans - a;
        label = `${bnNum(a)}+${bnNum(b)}`;
      } else {
        const add = 1 + Math.floor(Math.random() * 5);
        const top = ans + add;
        if (top <= 20) label = `${bnNum(top)}-${bnNum(add)}`;
      }
    }
    return { color, ans, label };
  }

  /* ---- Game State ---- */
  let _st = {
    level: 1, mode: 'solo', players: 2, turn: 0, scores: [0, 0, 0, 0],
    grid: [],
    curShot: null,
    nextShot: null,
    proj: null,
    falling: [],
    particles: [],
    popups: [],
    baskets: BASKET_SCORES.map((val, i) => ({ val, bounce: 0, flash: 0, color: BASKET_COLORS[i] })),
    pollen: [],
    aimAngle: -Math.PI / 2,
    isAiming: false,
    dragStartX: 0,
    dragStartY: 0,
    dragCurX: SLING_X,
    dragCurY: SLING_Y,
    pointerId: null,
    swapAnim: 0,
    shotsLeft: 26,
    dragonsTotal: 3,
    dragonsLeft: 3,
    score: 0,
    prevBest: 0,
    isNewHigh: false,
    combo: 0,
    dragonMood: 'idle',
    moodTimer: 0,
    dragonSpeech: '',
    activePower: null,
    aimBonus: 0,
    cascadeTimer: 0,
    status: 'playing', // 'playing' | 'cascade' | 'win' | 'lose'
    ttsOn: true,
    shake: 0,
    time: 0
  };
  let _raf = null;
  let _lastTs = 0;

  function initPollen() {
    _st.pollen = Array.from({ length: 18 }, () => ({
      x: Math.random() * W,
      y: Math.random() * H,
      r: 1.4 + Math.random() * 2.2,
      vx: -6 + Math.random() * 12,
      vy: -8 - Math.random() * 12,
      a: 0.25 + Math.random() * 0.5
    }));
  }

  function makeLevelGrid(level) {
    const grid = [];
    const numColors = Math.min(COLORS.length, 3 + Math.floor((level - 1) / 3));
    const maxNum = Math.min(20, 8 + level * 2);
    const fillRows = Math.min(6, 4 + Math.floor((level - 1) / 3));
    let dragonsPlaced = 0;
    const targetDragons = Math.min(6, 2 + Math.floor((level - 1) / 2) + (level >= 3 ? 1 : 0));

    for (let r = 0; r < MAX_ROWS; r++) {
      const cnt = colsForRow(r);
      const row = new Array(cnt).fill(null);
      if (r < fillRows) {
        for (let c = 0; c < cnt; c++) {
          if (level % 3 === 0 && r === fillRows - 1 && (c === 0 || c === cnt - 1)) continue;
          const color = Math.floor(Math.random() * numColors);
          const num = 1 + Math.floor(Math.random() * maxNum);
          row[c] = { color, num, dragon: false, pulse: Math.random() * Math.PI * 2 };
        }
      }
      grid.push(row);
    }

    // Place cute Baby Dragons in top rows so popping/dropping rescues them
    for (let tries = 0; tries < 90 && dragonsPlaced < targetDragons; tries++) {
      const rr = Math.floor(Math.random() * Math.min(3, fillRows - 1));
      const cc = 1 + Math.floor(Math.random() * Math.max(1, colsForRow(rr) - 2));
      if (grid[rr][cc] && !grid[rr][cc].dragon) {
        grid[rr][cc].dragon = true;
        dragonsPlaced++;
      }
    }
    if (dragonsPlaced === 0 && grid[0][2]) { grid[0][2].dragon = true; dragonsPlaced = 1; }
    return { grid, dragonsTotal: dragonsPlaced };
  }

  function countDragons() {
    let n = 0;
    for (let r = 0; r < _st.grid.length; r++) {
      for (let c = 0; c < _st.grid[r].length; c++) {
        if (_st.grid[r][c] && _st.grid[r][c].dragon) n++;
      }
    }
    return n;
  }

  function activeColors() {
    const s = new Set();
    for (let r = 0; r < _st.grid.length; r++) {
      for (let c = 0; c < _st.grid[r].length; c++) {
        if (_st.grid[r][c] && !_st.grid[r][c].dragon) s.add(_st.grid[r][c].color);
      }
    }
    return [...s];
  }

  function ensureShotsMatchBoard() {
    let hasMatch = false;
    for (let r = 0; r < _st.grid.length; r++) {
      for (let c = 0; c < _st.grid[r].length; c++) {
        const cell = _st.grid[r][c];
        if (cell && !cell.dragon && _st.curShot && (cell.color === _st.curShot.color || cell.num === _st.curShot.ans)) {
          hasMatch = true; break;
        }
      }
      if (hasMatch) break;
    }
    if (!hasMatch && _st.status === 'playing') {
      _st.curShot = makeShot(_st.grid, _st.level);
    }
  }

  function init(levelArg) {
    stopLoop();
    const prog = loadProg();
    const level = Math.max(1, Number(levelArg) || prog.level || 1);
    const { grid, dragonsTotal } = makeLevelGrid(level);
    _st = {
      level,
      mode: _st.mode || 'solo',
      players: _st.players || 2,
      turn: 0,
      scores: [0, 0, 0, 0],
      grid,
      curShot: null,
      nextShot: null,
      proj: null,
      falling: [],
      particles: [],
      popups: [],
      baskets: BASKET_SCORES.map((val, i) => ({ val, bounce: 0, flash: 0, color: BASKET_COLORS[i] })),
      pollen: [],
      aimAngle: -Math.PI / 2,
      isAiming: false,
      dragStartX: 0,
      dragStartY: 0,
      dragCurX: SLING_X,
      dragCurY: SLING_Y,
      pointerId: null,
      swapAnim: 0,
      shotsLeft: 24 + Math.min(12, Math.floor(level / 2)),
      dragonsTotal,
      dragonsLeft: dragonsTotal,
      score: 0,
      prevBest: prog.bestScore || 0,
      isNewHigh: false,
      combo: 0,
      dragonMood: 'idle',
      moodTimer: 0,
      dragonSpeech: '',
      activePower: null,
      aimBonus: 0,
      cascadeTimer: 0,
      status: 'playing',
      ttsOn: _st.ttsOn !== false,
      shake: 0,
      time: 0
    };
    initPollen();
    _st.curShot = makeShot(grid, level);
    _st.nextShot = makeShot(grid, level);
    updateHudDom();
  }

  function addPopup(x, y, text, color, scale = 1) {
    _st.particles.push(...Array.from({ length: 5 }, () => {
      const a = Math.random() * Math.PI * 2;
      const spd = 45 + Math.random() * 90;
      return { x, y, vx: Math.cos(a) * spd, vy: Math.sin(a) * spd - 20, r: 2.5 + Math.random() * 2.5, life: 0.45, color };
    }));
    _st.popups.push({ x, y, text, color, life: 1.05, scale });
  }

  function burstParticles(x, y, color, count = 11) {
    for (let i = 0; i < count; i++) {
      const a = (Math.PI * 2 * i) / count + Math.random() * 0.4;
      const spd = 55 + Math.random() * 125;
      _st.particles.push({ x, y, vx: Math.cos(a) * spd, vy: Math.sin(a) * spd, r: 2.8 + Math.random() * 3.2, life: 0.52, color });
    }
  }

  function setDragonMood(mood, speech, secs) {
    _st.dragonMood = mood;
    _st.dragonSpeech = speech || '';
    _st.moodTimer = secs || 1.6;
  }

  function spawnFallingBubble(r, c, cell, extraVy = -45) {
    const pos = cellPos(r, c);
    _st.falling.push({
      x: pos.x,
      y: pos.y,
      vx: -48 + Math.random() * 96,
      vy: extraVy - Math.random() * 45,
      color: cell.color,
      num: cell.num,
      dragon: cell.dragon,
      bounced: false,
      bonusShot: false
    });
  }

  function dropFloating() {
    const visited = new Set();
    const queue = [];
    for (let c = 0; c < colsForRow(0); c++) {
      if (_st.grid[0][c]) { queue.push([0, c]); visited.add(`0,${c}`); }
    }
    while (queue.length) {
      const [r, c] = queue.shift();
      for (const [nr, nc] of neighbors(r, c)) {
        const k = `${nr},${nc}`;
        if (!visited.has(k) && _st.grid[nr][nc]) { visited.add(k); queue.push([nr, nc]); }
      }
    }
    let dropped = 0;
    for (let r = 0; r < _st.grid.length; r++) {
      for (let c = 0; c < _st.grid[r].length; c++) {
        const cell = _st.grid[r][c];
        if (cell && !visited.has(`${r},${c}`)) {
          spawnFallingBubble(r, c, cell, -35);
          _st.grid[r][c] = null;
          dropped++;
          if (cell.dragon) {
            _st.score += 500;
            addPopup(cellPos(r, c).x, cellPos(r, c).y, '🐉 মুক্ত! +৫০০', '#fef08a', 1.15);
            setDragonMood('laugh', '', 2.0);
            playSfx('giggle');
          }
        }
      }
    }
    return dropped;
  }

  function findSnapSpot(px, py) {
    let best = null, bestD = Infinity;
    for (let r = 0; r < MAX_ROWS; r++) {
      for (let c = 0; c < colsForRow(r); c++) {
        if (_st.grid[r][c]) continue;
        const p = cellPos(r, c);
        const d = Math.hypot(p.x - px, p.y - py);
        if (d < bestD) { bestD = d; best = [r, c]; }
      }
    }
    return best || [0, 0];
  }

  function resolveLanding(px, py, shot) {
    const [sr, sc] = findSnapSpot(px, py);
    if (shot.power === 'fireball') {
      const center = cellPos(sr, sc);
      let cleared = 0;
      for (let r = 0; r < MAX_ROWS; r++) {
        for (let c = 0; c < colsForRow(r); c++) {
          const cell = _st.grid[r][c];
          if (!cell) continue;
          const p = cellPos(r, c);
          if (Math.hypot(p.x - center.x, p.y - center.y) <= R * 3.1) {
            burstParticles(p.x, p.y, '#fb923c', 10);
            spawnFallingBubble(r, c, cell, -60);
            if (cell.dragon) setDragonMood('laugh', '', 2.0);
            _st.grid[r][c] = null;
            cleared++;
          }
        }
      }
      playSfx('fireball');
      _st.shake = 7;
      _st.score += cleared * 120;
      addPopup(center.x, center.y, `🔥 +${bnNum(cleared * 120)}`, '#fdba74', 1.2);
      dropFloating();
      afterShot();
      return;
    }

    if (shot.power === 'lightning') {
      const targetRow = clamp(sr, 0, MAX_ROWS - 1);
      let cleared = 0;
      for (let c = 0; c < colsForRow(targetRow); c++) {
        const cell = _st.grid[targetRow][c];
        if (!cell) continue;
        const p = cellPos(targetRow, c);
        burstParticles(p.x, p.y, '#38bdf8', 10);
        spawnFallingBubble(targetRow, c, cell, -55);
        if (cell.dragon) setDragonMood('laugh', '', 2.0);
        _st.grid[targetRow][c] = null;
        cleared++;
      }
      playSfx('lightning');
      _st.shake = 6;
      _st.score += cleared * 140;
      addPopup(W / 2, cellPos(targetRow, 0).y, `⚡ +${bnNum(cleared * 140)}`, '#7dd3fc', 1.2);
      dropFloating();
      afterShot();
      return;
    }

    const matchColor = shot.color;
    const matchNum = shot.ans;
    _st.grid[sr][sc] = { color: matchColor, num: matchNum, dragon: false, pulse: 0 };

    // Flood-fill matching by color OR matching number (or rainbow wildcard!)
    const visited = new Set([`${sr},${sc}`]);
    const queue = [[sr, sc]];
    const group = [[sr, sc]];
    while (queue.length) {
      const [r, c] = queue.shift();
      for (const [nr, nc] of neighbors(r, c)) {
        const k = `${nr},${nc}`;
        const cell = _st.grid[nr][nc];
        if (!visited.has(k) && cell) {
          const isMatch = shot.power === 'rainbow'
            ? !cell.dragon
            : (cell.color === matchColor || cell.num === matchNum || cell.dragon);
          if (isMatch && !cell.dragon) {
            visited.add(k);
            queue.push([nr, nc]);
            group.push([nr, nc]);
          } else if (cell.dragon && (cell.color === matchColor || cell.num === matchNum || shot.power === 'rainbow')) {
            visited.add(k);
            group.push([nr, nc]);
          }
        }
      }
    }

    // Direct math-answer match bonus (+৫০০ সঠিক উত্তর!)
    const mathHits = [];
    if (shot.power !== 'rainbow') {
      for (const [nr, nc] of neighbors(sr, sc)) {
        const cell = _st.grid[nr][nc];
        if (cell && !cell.dragon && cell.num === matchNum) mathHits.push([nr, nc]);
      }
    }
    const mathBonusTriggered = mathHits.length > 0;

    if (group.length >= 3 || shot.power === 'rainbow' || mathBonusTriggered) {
      _st.combo++;
      let rescued = 0;
      const p0 = cellPos(sr, sc);
      for (const [gr, gc] of group) {
        const cell = _st.grid[gr][gc];
        if (!cell) continue;
        const cp = cellPos(gr, gc);
        burstParticles(cp.x, cp.y, COLORS[cell.color].main, 8);
        if (cell.dragon) {
          rescued++;
          addPopup(cp.x, cp.y - 10, '🐉 উদ্ধার!', '#fef08a', 1.2);
        } else {
          spawnFallingBubble(gr, gc, cell, -30);
        }
        _st.grid[gr][gc] = null;
      }
      const dropped = dropFloating();
      const mult = Math.min(10, Math.max(1, _st.combo));
      const mathBonusPts = mathBonusTriggered ? 500 : 0;
      const pts = (group.length * 80 + dropped * 100 + rescued * 450) * mult + mathBonusPts;
      _st.score += pts;
      playSfx(rescued > 0 || mathBonusTriggered || _st.combo >= 2 ? 'giggle' : 'pop', _st.combo);
      if (mathBonusTriggered) {
        burstParticles(p0.x, p0.y, '#fde047', 12);
        addPopup(p0.x, p0.y - 16, '+৫০০ সঠিক উত্তর!', '#fde047', 1.18);
      }
      addPopup(p0.x, p0.y + 4, `+${bnNum(pts)}${mult > 1 ? ` ×${bnNum(mult)}` : ''}`, '#fef08a', mult >= 2 ? 1.18 : 1.0);
      if (rescued > 0 || mathBonusTriggered || _st.combo >= 2 || dropped >= 2) {
        setDragonMood('laugh', '', 1.9);
      }
    } else {
      _st.combo = 0;
      playSfx('bounce');
      if (_st.shotsLeft <= 4) {
        setDragonMood('worried', '', 1.4);
      }
    }
    afterShot();
  }

  function afterShot() {
    _st.dragonsLeft = countDragons();
    if (_st.mode !== 'solo') {
      _st.scores[_st.turn] = (_st.scores[_st.turn] || 0);
      _st.turn = (_st.turn + 1) % _st.players;
    }

    if (_st.mode === 'room' && root.CrystalArcadePlus && root.CrystalArcadePlus.FriendRooms) {
      _st.scores[_st.turn] = Math.max(_st.scores[_st.turn] || 0, _st.score);
      root.CrystalArcadePlus.FriendRooms.push({ scores: _st.scores, level: _st.level, turn: _st.turn, dragonsLeft: _st.dragonsLeft });
    }

    if (_st.dragonsLeft === 0) {
      if (_st.shotsLeft > 0) {
        _st.status = 'cascade';
        _st.cascadeTimer = 0.08;
        setDragonMood('laugh', '', 3.0);
        playSfx('giggle');
      } else {
        completeWin();
      }
      updateHudDom();
      return;
    }

    // Check overflow row
    const bottomCrowded = _st.grid[MAX_ROWS - 1].some(Boolean);
    if (_st.shotsLeft <= 0 || bottomCrowded) {
      _st.status = 'lose';
      setDragonMood('worried', '', 3.0);
      playSfx('lose');
      updateHudDom();
      redrawUi();
      return;
    }

    if (_st.shotsLeft <= 4 && _st.dragonMood !== 'laugh') {
      setDragonMood('worried', '', 2.2);
    }

    _st.curShot = _st.nextShot || makeShot(_st.grid, _st.level);
    _st.nextShot = makeShot(_st.grid, _st.level);
    ensureShotsMatchBoard();
    updateHudDom();
  }

  function completeWin() {
    if (_st.status === 'win') return;
    _st.status = 'win';
    const prog = loadProg();
    const prevBest = prog.bestScore || 0;
    const isNewHigh = _st.score > prevBest;
    _st.prevBest = prevBest;
    _st.isNewHigh = isNewHigh;
    const starsEarned = _st.shotsLeft >= 8 ? 3 : _st.shotsLeft >= 3 ? 2 : 1;
    prog.level = Math.max(prog.level, _st.level + 1);
    prog.totalStars = (prog.totalStars || 0) + starsEarned;
    prog.bestScore = Math.max(prevBest, _st.score);
    saveProg(prog);
    if (root.AchievementSystem && root.AchievementSystem.recordWin) {
      root.AchievementSystem.recordWin({ source: 'arcade', stars: starsEarned, xp: 35 + starsEarned * 15 });
    }
    playSfx('win');
    setDragonMood('laugh', '', 5.0);
    // Victory confetti burst
    for (let i = 0; i < 36; i++) {
      burstParticles(40 + Math.random() * (W - 80), 80 + Math.random() * 140, COLORS[i % COLORS.length].main, 2);
    }
    updateHudDom();
    redrawUi();
  }

  function skipCascade() {
    if (_st.status !== 'cascade') return;
    const bonus = _st.shotsLeft * 350;
    _st.score += bonus;
    _st.shotsLeft = 0;
    addPopup(W / 2, H / 2, `বোনাস +${bnNum(bonus)}!`, '#fde047', 1.3);
    completeWin();
  }

  function fireShot(angle) {
    if (_st.status !== 'playing' || _st.proj || _st.shotsLeft <= 0 || !_st.curShot) return;
    const safeAngle = clamp(angle, -Math.PI + 0.18, -0.18);
    const spd = 610;
    _st.proj = {
      x: SLING_X,
      y: SLING_Y,
      vx: Math.cos(safeAngle) * spd,
      vy: Math.sin(safeAngle) * spd,
      color: _st.curShot.color,
      ans: _st.curShot.ans,
      label: _st.curShot.label,
      power: _st.activePower
    };
    _st.activePower = null;
    _st.shotsLeft--;
    _st.isAiming = false;
    _st.dragCurX = SLING_X;
    _st.dragCurY = SLING_Y;
    playSfx('shoot');
    updateHudDom();
  }

  function swapShots() {
    if (_st.status !== 'playing' || _st.proj || !_st.curShot || !_st.nextShot) return;
    const tmp = _st.curShot;
    _st.curShot = _st.nextShot;
    _st.nextShot = tmp;
    _st.swapAnim = 1.0;
    playSfx('swap');
  }

  /* ---- Pointer Handlers (Press & Drag to Aim, Release to Shoot, Tap to Swap) ---- */
  function canvasCoords(e) {
    const cv = document.getElementById('bd-canvas');
    if (!cv) return { x: SLING_X, y: SLING_Y };
    const rect = cv.getBoundingClientRect();
    return {
      x: (e.clientX - rect.left) * (W / rect.width),
      y: (e.clientY - rect.top) * (H / rect.height)
    };
  }

  function onPointerDown(e) {
    if (!e) return;
    ac(); // Always unlock Web Audio API on first user gesture
    if (_st.status === 'cascade') { skipCascade(); return; }
    if (_st.status !== 'playing' || _st.proj) return;
    if (_st.mode === 'room' && root.CrystalArcadePlus && root.CrystalArcadePlus.FriendRooms && !root.CrystalArcadePlus.FriendRooms.isMyTurn(_st.turn)) {
      if (root.UIRenderer && root.UIRenderer.showToast) root.UIRenderer.showToast('প্রতিপক্ষের চাল চলছে...', '⏳');
      return;
    }
    const p = canvasCoords(e);
    // Tap-to-swap on Next bubble
    if (Math.hypot(p.x - NEXT_X, p.y - NEXT_Y) <= 24) {
      swapShots();
      return;
    }
    _st.isAiming = true;
    _st.pointerId = e.pointerId != null ? e.pointerId : null;
    _st.dragStartX = p.x;
    _st.dragStartY = p.y;
    _st.dragCurX = clamp(p.x, 30, W - 30);
    _st.dragCurY = clamp(p.y, 40, H - 40);
    // Compute initial aim from upward drag vs pull-back slingshot
    updateAimFromPoint(p.x, p.y);
    const cv = document.getElementById('bd-canvas');
    if (cv && cv.setPointerCapture && e.pointerId != null) {
      try { cv.setPointerCapture(e.pointerId); } catch (err) {}
    }
  }

  function updateAimFromPoint(px, py) {
    // Intuitive dual feel: dragging ABOVE slingshot points toward finger; dragging BELOW slingshot pulls back!
    let dx = px - SLING_X;
    let dy = py - SLING_Y;
    if (dy > 14) {
      // Slingshot pull-back vector (inverted!)
      dx = -dx;
      dy = -dy;
    }
    if (Math.hypot(dx, dy) >= 8) {
      _st.aimAngle = clamp(Math.atan2(dy, dx), -Math.PI + 0.18, -0.18);
    }
    _st.dragCurX = px;
    _st.dragCurY = py;
  }

  function onPointerMove(e) {
    if (!_st.isAiming || _st.status !== 'playing' || _st.proj) return;
    if (_st.pointerId != null && e.pointerId != null && e.pointerId !== _st.pointerId) return;
    const p = canvasCoords(e);
    updateAimFromPoint(p.x, p.y);
  }

  function onPointerUp(e) {
    if (!_st.isAiming) return;
    const p = canvasCoords(e);
    const moved = Math.hypot(p.x - _st.dragStartX, p.y - _st.dragStartY);
    const tappedLauncher = moved < 10 && Math.hypot(p.x - SLING_X, p.y - SLING_Y) <= 30;
    _st.isAiming = false;
    _st.pointerId = null;

    if (_st.status !== 'playing' || _st.proj) return;
    if (tappedLauncher) {
      swapShots();
      return;
    }
    // Only fire on intentional drag (prevents accidental tap firing!)
    if (moved >= 10) {
      updateAimFromPoint(p.x, p.y);
      fireShot(_st.aimAngle);
    }
  }

  function pointerAim(e, isDown) {
    if (isDown) onPointerDown(e);
    else onPointerMove(e);
  }
  function answerMath() { /* Kept as safe API stub; quiz box removed in v2.6.2 */ }

  /* ---- Power-ups ---- */
  function usePowerup(id) {
    if (_st.status !== 'playing' || _st.proj) return;
    const prog = loadProg();
    const def = POWERUPS.find((p) => p.id === id);
    if (!def) return;
    if ((prog.powerups[id] || 0) > 0) {
      prog.powerups[id]--;
      saveProg(prog);
    } else if (prog.totalStars >= def.cost) {
      prog.totalStars -= def.cost;
      saveProg(prog);
    } else {
      watchAdPowerup(id);
      return;
    }
    if (id === 'aim') {
      _st.aimBonus = Math.min(8, _st.aimBonus + 5);
      addPopup(SLING_X, SLING_Y - 26, '🎯 লং এম +৫!', '#7dd3fc', 1.1);
    } else {
      _st.activePower = id;
      addPopup(SLING_X, SLING_Y - 26, `${def.icon} ${def.label} সক্রিয়!`, '#fde047', 1.1);
    }
    playSfx('swap');
    redrawUi();
  }

  function watchAdPowerup(id) {
    const def = POWERUPS.find((p) => p.id === id);
    const grant = () => {
      ac();
      if (_st.status === 'playing' && !_st.proj) {
        if (id === 'aim') {
          _st.aimBonus = Math.min(8, _st.aimBonus + 5);
          addPopup(SLING_X, SLING_Y - 26, '🎯 লং এম +৫!', '#7dd3fc', 1.12);
        } else {
          // Immediately equip glowing orb right into the slingshot launcher!
          _st.activePower = id;
          if (def) addPopup(SLING_X, SLING_Y - 26, `${def.icon} ${def.label} প্রস্তুত!`, '#fde047', 1.15);
        }
        playSfx('swap');
      } else {
        const prog = loadProg();
        prog.powerups[id] = (prog.powerups[id] || 0) + 1;
        saveProg(prog);
      }
      redrawUi();
    };
    if (root.AdMobEngine && root.AdMobEngine.showRewardedAd) {
      root.AdMobEngine.showRewardedAd(grant);
    } else {
      grant();
    }
  }

  /* ---- Simulation Update ---- */
  function update(dt) {
    _st.time += dt;
    if (_st.shake > 0) _st.shake = Math.max(0, _st.shake - dt * 22);
    if (_st.swapAnim > 0) _st.swapAnim = Math.max(0, _st.swapAnim - dt * 5.2);
    if (_st.moodTimer > 0) {
      _st.moodTimer -= dt;
      if (_st.moodTimer <= 0 && _st.status === 'playing') {
        _st.dragonMood = _st.shotsLeft <= 4 ? 'worried' : 'idle';
        _st.dragonSpeech = '';
      }
    }

    // Floating sunlit pollen motes
    for (const m of _st.pollen) {
      m.x += m.vx * dt; m.y += m.vy * dt;
      if (m.y < -6) { m.y = H + 6; m.x = Math.random() * W; }
      if (m.x < -6) m.x = W + 6;
      if (m.x > W + 6) m.x = -6;
    }

    // Basket spring-back
    for (const b of _st.baskets) {
      if (b.bounce > 0) b.bounce = Math.max(0, b.bounce - dt * 4.5);
      if (b.flash > 0) b.flash = Math.max(0, b.flash - dt * 2.8);
    }

    // End-of-level bonus cascade
    if (_st.status === 'cascade') {
      _st.cascadeTimer -= dt;
      if (_st.cascadeTimer <= 0) {
        if (_st.shotsLeft > 0) {
          _st.shotsLeft--;
          const bi = Math.floor(Math.random() * _st.baskets.length);
          const bw = W / _st.baskets.length;
          _st.falling.push({
            x: SLING_X,
            y: SLING_Y,
            vx: ((bi + 0.5) * bw - SLING_X) * 1.9 + (-18 + Math.random() * 36),
            vy: -260 - Math.random() * 80,
            color: Math.floor(Math.random() * COLORS.length),
            num: 1 + Math.floor(Math.random() * 12),
            dragon: false,
            bounced: false,
            bonusShot: true
          });
          playSfx('shoot');
          _st.cascadeTimer = 0.16;
          updateHudDom();
        } else if (!_st.falling.some((f) => f.bonusShot)) {
          completeWin();
        }
      }
    }

    // Active shot projectile
    if (_st.proj) {
      const p = _st.proj;
      const steps = 3;
      const sdt = dt / steps;
      for (let s = 0; s < steps; s++) {
        p.x += p.vx * sdt;
        p.y += p.vy * sdt;
        if (p.x <= R + 4) { p.x = R + 4; p.vx = Math.abs(p.vx); playSfx('bounce'); }
        if (p.x >= W - R - 4) { p.x = W - R - 4; p.vx = -Math.abs(p.vx); playSfx('bounce'); }
        if (p.y <= TOP_Y + R) {
          const hit = p;
          _st.proj = null;
          resolveLanding(hit.x, TOP_Y + R, hit);
          break;
        }
        let collided = false;
        for (let r = 0; r < MAX_ROWS && !collided; r++) {
          for (let c = 0; c < colsForRow(r); c++) {
            const cell = _st.grid[r][c];
            if (!cell) continue;
            const cp = cellPos(r, c);
            if (Math.hypot(cp.x - p.x, cp.y - p.y) <= R * 1.84) {
              const hit = p;
              _st.proj = null;
              resolveLanding(hit.x, hit.y, hit);
              collided = true;
              break;
            }
          }
        }
        if (collided) break;
      }
    }

    // Falling bubbles into 5 glowing flower baskets with elastic bounce!
    const bw = W / _st.baskets.length;
    for (let i = _st.falling.length - 1; i >= 0; i--) {
      const f = _st.falling[i];
      f.vy += 680 * dt;
      f.x += f.vx * dt;
      f.y += f.vy * dt;
      if (f.x < R) { f.x = R; f.vx = Math.abs(f.vx) * 0.72; }
      if (f.x > W - R) { f.x = W - R; f.vx = -Math.abs(f.vx) * 0.72; }
      if (f.y >= BASKET_Y - 12 && f.vy > 0) {
        const bi = clamp(Math.floor(f.x / bw), 0, _st.baskets.length - 1);
        const basket = _st.baskets[bi];
        if (!f.bounced) {
          f.bounced = true;
          f.vy = -175 - Math.random() * 55;
          f.vx *= 0.45;
          basket.bounce = 1.0;
          basket.flash = 1.0;
          _st.score += basket.val;
          playSfx('basket', basket.val);
          addPopup((bi + 0.5) * bw, BASKET_Y - 28, `+${bnNum(basket.val)}`, basket.val >= 1000 ? '#6ee7b7' : '#fde047', basket.val >= 1000 ? 1.15 : 0.96);
          updateHudDom();
        } else {
          burstParticles(f.x, BASKET_Y - 4, basket.color, 6);
          _st.falling.splice(i, 1);
        }
      } else if (f.y > H + 30) {
        _st.falling.splice(i, 1);
      }
    }

    // Particles
    for (let i = _st.particles.length - 1; i >= 0; i--) {
      const pt = _st.particles[i];
      pt.x += pt.vx * dt; pt.y += pt.vy * dt;
      pt.vy += 200 * dt;
      pt.life -= dt;
      if (pt.life <= 0) _st.particles.splice(i, 1);
    }

    // Floating score popups
    for (let i = _st.popups.length - 1; i >= 0; i--) {
      const pp = _st.popups[i];
      pp.y -= 42 * dt;
      pp.life -= dt;
      if (pp.life <= 0) _st.popups.splice(i, 1);
    }
  }

  /* ---- Rendering (Sunlit Fantasy Jungle + Slingshot + 5 Flower Baskets + Mascot) ---- */
  function drawBackground(ctx) {
    // Bright sunlit jungle sky gradient
    const sky = ctx.createLinearGradient(0, 0, 0, H);
    sky.addColorStop(0, '#0ea5e9');
    sky.addColorStop(0.28, '#38bdf8');
    sky.addColorStop(0.55, '#86efac');
    sky.addColorStop(0.84, '#22c55e');
    sky.addColorStop(1, '#14532d');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, W, H);

    // Warm sun glow + rotating soft sunbeams
    ctx.save();
    const sunGrad = ctx.createRadialGradient(W * 0.5, 42, 8, W * 0.5, 42, 190);
    sunGrad.addColorStop(0, 'rgba(254,249,195,0.88)');
    sunGrad.addColorStop(0.4, 'rgba(253,224,71,0.28)');
    sunGrad.addColorStop(1, 'rgba(253,224,71,0)');
    ctx.fillStyle = sunGrad;
    ctx.fillRect(0, 0, W, 240);

    for (let i = 0; i < 4; i++) {
      ctx.fillStyle = 'rgba(254,249,195,0.12)';
      const bx = 25 + i * 85 + Math.sin(_st.time * 0.6 + i) * 14;
      ctx.beginPath();
      ctx.moveTo(bx, 0);
      ctx.lineTo(bx + 34, 0);
      ctx.lineTo(bx + 96, H);
      ctx.lineTo(bx + 28, H);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();

    // Distant emerald canopy hills
    ctx.fillStyle = '#15803d';
    ctx.beginPath();
    ctx.moveTo(0, H - 115);
    ctx.quadraticCurveTo(60, H - 165, 135, H - 122);
    ctx.quadraticCurveTo(225, H - 178, W, H - 118);
    ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.closePath();
    ctx.fill();

    // Soft tree trunks on left/right edges
    ctx.fillStyle = '#713f12';
    ctx.fillRect(-4, 48, 20, H - 48);
    ctx.fillRect(W - 16, 56, 20, H - 56);
    // Canopy leaves top frame
    ctx.fillStyle = '#166534';
    for (let i = 0; i < 9; i++) {
      ctx.beginPath();
      ctx.arc(i * 44, 14 + (i % 2) * 8, 28, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = '#22c55e';
    for (let i = 0; i < 8; i++) {
      ctx.beginPath();
      ctx.arc(20 + i * 44, 12 + (i % 2) * 6, 19, 0, Math.PI * 2);
      ctx.fill();
    }

    // Floating sunlit pollen sparkles
    for (const m of _st.pollen) {
      ctx.fillStyle = `rgba(254,249,195,${m.a})`;
      ctx.beginPath();
      ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function drawBubble(ctx, x, y, r, colorIdx, label, isDragon, power, pulse = 0) {
    const col = power === 'fireball'
      ? { main: '#f97316', hi: '#fef08a', deep: '#7c2d12' }
      : power === 'lightning'
        ? { main: '#0ea5e9', hi: '#e0f2fe', deep: '#0c4a6e' }
        : power === 'rainbow'
          ? { main: '#ec4899', hi: '#fef08a', deep: '#6d28d9' }
          : COLORS[colorIdx % COLORS.length];

    ctx.save();
    // Soft drop shadow
    ctx.fillStyle = 'rgba(0,0,0,0.22)';
    ctx.beginPath();
    ctx.arc(x, y + 3, r, 0, Math.PI * 2);
    ctx.fill();

    // Glossy 3D sphere gradient
    const grad = ctx.createRadialGradient(x - r * 0.34, y - r * 0.36, r * 0.14, x, y, r);
    grad.addColorStop(0, col.hi);
    grad.addColorStop(0.55, col.main);
    grad.addColorStop(1, col.deep);
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();

    if (isDragon) {
      // Glowing rescue aura around trapped Baby Dragon bubble
      const glowA = 0.55 + Math.sin(_st.time * 5 + pulse) * 0.25;
      ctx.strokeStyle = `rgba(254,240,138,${glowA})`;
      ctx.lineWidth = 3;
      ctx.stroke();
      // Cute mini Baby Dragon face peeking inside
      ctx.fillStyle = '#34d399';
      ctx.beginPath(); ctx.arc(x, y + 2, r * 0.56, 0, Math.PI * 2); ctx.fill();
      // Tiny golden horns
      ctx.fillStyle = '#fde047';
      ctx.beginPath(); ctx.moveTo(x - 6, y - 5); ctx.lineTo(x - 9, y - 13); ctx.lineTo(x - 2, y - 8); ctx.fill();
      ctx.beginPath(); ctx.moveTo(x + 6, y - 5); ctx.lineTo(x + 9, y - 13); ctx.lineTo(x + 2, y - 8); ctx.fill();
      // Big friendly eyes
      ctx.fillStyle = '#0f172a';
      ctx.beginPath(); ctx.arc(x - 4.2, y + 1, 2.2, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(x + 4.2, y + 1, 2.2, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#fff';
      ctx.beginPath(); ctx.arc(x - 4.8, y + 0.2, 0.9, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(x + 3.6, y + 0.2, 0.9, 0, Math.PI * 2); ctx.fill();
      // Smile
      ctx.strokeStyle = '#064e3b'; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.arc(x, y + 4.2, 3.6, 0.2, Math.PI - 0.2); ctx.stroke();
    } else {
      ctx.strokeStyle = 'rgba(255,255,255,0.62)';
      ctx.lineWidth = 1.4;
      ctx.stroke();

      const text = power === 'fireball' ? '🔥'
        : power === 'lightning' ? '⚡'
          : power === 'rainbow' ? '🌈'
            : String(label != null ? label : '');
      const fSize = text.length >= 4 ? 11.5 : text.length === 3 ? 13 : 15;
      ctx.font = `900 ${fSize}px "Hind Siliguri", "Plus Jakarta Sans", sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.lineWidth = 3;
      ctx.strokeStyle = 'rgba(15,23,42,0.72)';
      ctx.strokeText(text, x, y + 1);
      ctx.fillStyle = '#ffffff';
      ctx.fillText(text, x, y + 1);
    }

    // Top specular glass highlight
    ctx.fillStyle = 'rgba(255,255,255,0.52)';
    ctx.beginPath();
    ctx.ellipse(x - r * 0.34, y - r * 0.42, r * 0.28, r * 0.14, -0.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawBaskets(ctx) {
    const bw = W / _st.baskets.length;
    for (let i = 0; i < _st.baskets.length; i++) {
      const b = _st.baskets[i];
      const cx = (i + 0.5) * bw;
      const squash = Math.sin(b.bounce * Math.PI) * 5;
      const by = BASKET_Y + squash;
      ctx.save();
      // Basket glow when bubble lands
      if (b.flash > 0) {
        ctx.fillStyle = `rgba(254,240,138,${b.flash * 0.55})`;
        ctx.beginPath();
        ctx.ellipse(cx, by - 4, bw * 0.48, 22, 0, 0, Math.PI * 2);
        ctx.fill();
      }
      // Woven petal basket body
      ctx.fillStyle = b.color;
      ctx.beginPath();
      ctx.roundRect(cx - bw * 0.42, by - 8, bw * 0.84, 30 - squash * 0.5, 10);
      ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,0.85)';
      ctx.lineWidth = 2;
      ctx.stroke();

      // Glowing flower petals on rim
      const petOffsets = [-16, 0, 16];
      petOffsets.forEach((ox) => {
        ctx.fillStyle = '#fef9c3';
        ctx.beginPath(); ctx.arc(cx + ox, by - 8, 5.2, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#fb923c';
        ctx.beginPath(); ctx.arc(cx + ox, by - 8, 2.2, 0, Math.PI * 2); ctx.fill();
      });

      // Score value in Bengali digits
      ctx.font = '900 12.5px "Hind Siliguri", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = '#ffffff';
      ctx.strokeStyle = 'rgba(15,23,42,0.65)';
      ctx.lineWidth = 2.6;
      const lbl = bnNum(b.val);
      ctx.strokeText(lbl, cx, by + 9);
      ctx.fillText(lbl, cx, by + 9);
      ctx.restore();
    }
  }

  function drawSlingshotAndAim(ctx) {
    // Dotted wall-reflection trajectory while aiming!
    if (_st.isAiming && _st.status === 'playing' && !_st.proj) {
      let x = SLING_X, y = SLING_Y;
      let vx = Math.cos(_st.aimAngle) * 11;
      let vy = Math.sin(_st.aimAngle) * 11;
      const maxSteps = 34 + _st.aimBonus * 4;
      ctx.save();
      for (let i = 0; i < maxSteps; i++) {
        x += vx; y += vy;
        if (x <= R + 4) { x = R + 4; vx = Math.abs(vx); }
        if (x >= W - R - 4) { x = W - R - 4; vx = -Math.abs(vx); }
        if (y <= TOP_Y + R) break;
        let hit = false;
        for (let r = 0; r < MAX_ROWS && !hit; r++) {
          for (let c = 0; c < colsForRow(r); c++) {
            const cell = _st.grid[r][c];
            if (!cell) continue;
            const cp = cellPos(r, c);
            if (Math.hypot(cp.x - x, cp.y - y) <= R * 1.75) { hit = true; break; }
          }
        }
        if (hit) {
          ctx.strokeStyle = 'rgba(254,240,138,0.95)';
          ctx.lineWidth = 2.2;
          ctx.beginPath(); ctx.arc(x, y, R * 0.85, 0, Math.PI * 2); ctx.stroke();
          break;
        }
        if (i % 2 === 0) {
          const alpha = Math.max(0.22, 0.92 - i / (maxSteps + 10));
          ctx.fillStyle = `rgba(255,255,255,${alpha})`;
          ctx.beginPath(); ctx.arc(x, y, 3.6 - i * 0.04, 0, Math.PI * 2); ctx.fill();
        }
      }
      ctx.restore();
    }

    // Back wooden Y-slingshot fork
    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = '#713f12';
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.moveTo(SLING_X, H - 36);
    ctx.lineTo(SLING_X, SLING_Y + 20);
    ctx.stroke();
    ctx.lineWidth = 8.5;
    ctx.beginPath();
    ctx.moveTo(SLING_X, SLING_Y + 20);
    ctx.quadraticCurveTo(SLING_X - 24, SLING_Y + 12, SLING_X - 24, SLING_Y - 10);
    ctx.moveTo(SLING_X, SLING_Y + 20);
    ctx.quadraticCurveTo(SLING_X + 24, SLING_Y + 12, SLING_X + 24, SLING_Y - 10);
    ctx.stroke();

    // Inner wood highlight
    ctx.strokeStyle = '#a16207';
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.moveTo(SLING_X - 2, SLING_Y + 18);
    ctx.quadraticCurveTo(SLING_X - 22, SLING_Y + 11, SLING_X - 23, SLING_Y - 9);
    ctx.stroke();

    // Stretched rubber bands to active bubble
    const pullX = _st.isAiming ? clamp(SLING_X - Math.cos(_st.aimAngle) * 16, SLING_X - 20, SLING_X + 20) : SLING_X;
    const pullY = _st.isAiming ? clamp(SLING_Y - Math.sin(_st.aimAngle) * 16, SLING_Y - 8, SLING_Y + 22) : SLING_Y;
    ctx.strokeStyle = '#fde047';
    ctx.lineWidth = 3.8;
    ctx.beginPath();
    ctx.moveTo(SLING_X - 24, SLING_Y - 8);
    ctx.lineTo(pullX, pullY);
    ctx.lineTo(SLING_X + 24, SLING_Y - 8);
    ctx.stroke();
    ctx.restore();

    // Next bubble (Tap-to-Swap!)
    if (_st.nextShot) {
      const swapShift = _st.swapAnim > 0 ? Math.sin(_st.swapAnim * Math.PI) * 10 : 0;
      ctx.save();
      ctx.fillStyle = 'rgba(255,255,255,0.28)';
      ctx.beginPath(); ctx.arc(NEXT_X, NEXT_Y, 19, 0, Math.PI * 2); ctx.fill();
      drawBubble(ctx, NEXT_X - swapShift, NEXT_Y - swapShift * 0.5, 14.5, _st.nextShot.color, _st.nextShot.label, false, null);
      ctx.font = '800 9px "Hind Siliguri", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillStyle = '#fef9c3';
      ctx.fillText('বদল', NEXT_X, NEXT_Y + 25);
      ctx.restore();
    }

    // Active slingshot launcher bubble with math/counting prompt RIGHT ON IT!
    if (_st.curShot && !_st.proj) {
      const scalePop = _st.swapAnim > 0 ? 1 + Math.sin(_st.swapAnim * Math.PI) * 0.22 : 1;
      drawBubble(ctx, pullX, pullY, (R + 2) * scalePop, _st.curShot.color, _st.curShot.label, false, _st.activePower);
      if (!_st.isAiming && _st.status === 'playing') {
        ctx.save();
        ctx.font = '800 9.5px "Hind Siliguri", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillStyle = '#fef08a';
        ctx.strokeStyle = 'rgba(15,23,42,0.75)';
        ctx.lineWidth = 2.6;
        const hint = 'টেনে লক্ষ্য করে ছাড়ুন!';
        ctx.strokeText(hint, SLING_X, SLING_Y + 34);
        ctx.fillText(hint, SLING_X, SLING_Y + 34);
        ctx.restore();
      }
    }
  }

  function drawDragonMascot(ctx) {
    const mx = 60;
    const my = H - 70;
    const laughBounce = _st.dragonMood === 'laugh' ? Math.abs(Math.sin(_st.time * 12)) * 9 : 0;
    const worriedShake = _st.dragonMood === 'worried' ? Math.sin(_st.time * 28) * 2.2 : 0;
    const bob = Math.sin(_st.time * 3) * 2.5 - laughBounce;
    const cx = mx + worriedShake;
    const cy = my + bob;

    ctx.save();
    // Little fluttering wings
    const wingAng = _st.dragonMood === 'laugh' ? Math.sin(_st.time * 18) * 0.45 : Math.sin(_st.time * 4) * 0.14;
    ctx.fillStyle = '#6ee7b7';
    ctx.save(); ctx.translate(cx - 16, cy); ctx.rotate(-0.4 - wingAng);
    ctx.beginPath(); ctx.ellipse(-7, 0, 10, 6, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore();
    ctx.save(); ctx.translate(cx + 16, cy); ctx.rotate(0.4 + wingAng);
    ctx.beginPath(); ctx.ellipse(7, 0, 10, 6, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore();

    // Cute chubby emerald Baby Dragon body
    const bodyGrad = ctx.createRadialGradient(cx - 6, cy - 8, 4, cx, cy, 22);
    bodyGrad.addColorStop(0, '#6ee7b7');
    bodyGrad.addColorStop(0.7, '#10b981');
    bodyGrad.addColorStop(1, '#047857');
    ctx.fillStyle = bodyGrad;
    ctx.beginPath(); ctx.arc(cx, cy, 20, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#d1fae5'; ctx.lineWidth = 1.6; ctx.stroke();

    // Cream belly
    ctx.fillStyle = '#fef3c7';
    ctx.beginPath(); ctx.ellipse(cx, cy + 7, 11, 8, 0, 0, Math.PI * 2); ctx.fill();

    // Golden horns
    ctx.fillStyle = '#fde047';
    ctx.beginPath(); ctx.moveTo(cx - 10, cy - 14); ctx.lineTo(cx - 14, cy - 26); ctx.lineTo(cx - 4, cy - 18); ctx.fill();
    ctx.beginPath(); ctx.moveTo(cx + 10, cy - 14); ctx.lineTo(cx + 14, cy - 26); ctx.lineTo(cx + 4, cy - 18); ctx.fill();

    // Eyes & expression
    if (_st.dragonMood === 'laugh') {
      ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 2.4; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.arc(cx - 6.5, cy - 3, 4.2, Math.PI + 0.3, -0.3); ctx.stroke();
      ctx.beginPath(); ctx.arc(cx + 6.5, cy - 3, 4.2, Math.PI + 0.3, -0.3); ctx.stroke();
      // Open laughing mouth
      ctx.fillStyle = '#f43f5e';
      ctx.beginPath(); ctx.arc(cx, cy + 2, 5, 0, Math.PI); ctx.fill();
    } else if (_st.dragonMood === 'worried') {
      ctx.fillStyle = '#0f172a';
      ctx.beginPath(); ctx.arc(cx - 6.5, cy - 2.5, 3, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(cx + 6.5, cy - 2.5, 3, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#064e3b'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(cx - 10, cy - 9); ctx.lineTo(cx - 3, cy - 7); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx + 10, cy - 9); ctx.lineTo(cx + 3, cy - 7); ctx.stroke();
      ctx.beginPath(); ctx.arc(cx, cy + 5, 4, Math.PI + 0.4, -0.4); ctx.stroke();
      // Tiny blue sweat drop
      ctx.fillStyle = '#38bdf8';
      ctx.beginPath(); ctx.arc(cx + 15, cy - 10, 3.2, 0, Math.PI * 2); ctx.fill();
    } else {
      // Expressive blinking idle eyes (no static speech text)
      const isBlinking = (Math.sin(_st.time * 1.1) > 0.96);
      if (isBlinking) {
        ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 2.2; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(cx - 9.5, cy - 3); ctx.lineTo(cx - 3.5, cy - 3); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(cx + 3.5, cy - 3); ctx.lineTo(cx + 9.5, cy - 3); ctx.stroke();
      } else {
        ctx.fillStyle = '#0f172a';
        ctx.beginPath(); ctx.arc(cx - 6.5, cy - 3, 3.2, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(cx + 6.5, cy - 3, 3.2, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#fff';
        ctx.beginPath(); ctx.arc(cx - 7.3, cy - 4, 1.2, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(cx + 5.7, cy - 4, 1.2, 0, Math.PI * 2); ctx.fill();
      }
      ctx.strokeStyle = '#064e3b'; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.arc(cx, cy + 2, 4.2, 0.2, Math.PI - 0.2); ctx.stroke();
    }
    ctx.restore();
  }

  function renderCanvas() {
    const cv = document.getElementById('bd-canvas');
    if (!cv) return;
    const ctx = cv.getContext('2d');
    if (!ctx) return;
    const dpr = Math.min(window.devicePixelRatio || 2, 3);
    const rect = cv.getBoundingClientRect();
    const cssW = Math.max(200, Math.round(rect.width || W));
    const cssH = Math.max(260, Math.round(rect.height || H));
    const targetW = Math.round(cssW * dpr);
    const targetH = Math.round(cssH * dpr);
    if (cv.width !== targetW || cv.height !== targetH) { cv.width = targetW; cv.height = targetH; }
    ctx.setTransform(targetW / W, 0, 0, targetH / H, 0, 0);

    ctx.save();
    if (_st.shake > 0) {
      ctx.translate((Math.random() - 0.5) * _st.shake, (Math.random() - 0.5) * _st.shake);
    }

    drawBackground(ctx);

    // Subtle danger threshold line
    ctx.save();
    ctx.strokeStyle = 'rgba(255,255,255,0.34)';
    ctx.setLineDash([5, 6]);
    ctx.beginPath(); ctx.moveTo(14, TOP_Y + (MAX_ROWS - 1) * ROW_H); ctx.lineTo(W - 14, TOP_Y + (MAX_ROWS - 1) * ROW_H); ctx.stroke();
    ctx.restore();

    // Grid bubbles + pulsing golden target ring on bubbles matching launcher expression!
    const targetAns = (_st.curShot && _st.status === 'playing') ? _st.curShot.ans : null;
    const ringPulse = 0.55 + Math.sin(_st.time * 7) * 0.45;
    for (let r = 0; r < MAX_ROWS; r++) {
      for (let c = 0; c < colsForRow(r); c++) {
        const cell = _st.grid[r][c];
        if (!cell) continue;
        const p = cellPos(r, c);
        if (targetAns != null && !cell.dragon && cell.num === targetAns) {
          ctx.save();
          ctx.strokeStyle = '#fde047';
          ctx.globalAlpha = ringPulse;
          ctx.lineWidth = 3.2;
          ctx.shadowColor = '#fde047';
          ctx.shadowBlur = 10;
          ctx.beginPath();
          ctx.arc(p.x, p.y, R + 2.2 + ringPulse * 1.4, 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();
        }
        drawBubble(ctx, p.x, p.y, R - 0.5, cell.color, bnNum(cell.num), cell.dragon, null, cell.pulse);
      }
    }

    // Falling bubbles
    for (const f of _st.falling) {
      drawBubble(ctx, f.x, f.y, R - 1, f.color, bnNum(f.num), f.dragon, null);
    }

    drawBaskets(ctx);
    drawDragonMascot(ctx);
    drawSlingshotAndAim(ctx);

    // Active shot projectile
    if (_st.proj) {
      drawBubble(ctx, _st.proj.x, _st.proj.y, R, _st.proj.color, _st.proj.label, false, _st.proj.power);
    }

    // Particles
    for (const pt of _st.particles) {
      ctx.globalAlpha = clamp(pt.life * 2, 0, 1);
      ctx.fillStyle = pt.color;
      ctx.beginPath(); ctx.arc(pt.x, pt.y, pt.r, 0, Math.PI * 2); ctx.fill();
    }
    ctx.globalAlpha = 1;

    // Floating score popups
    for (const pp of _st.popups) {
      ctx.save();
      ctx.globalAlpha = clamp(pp.life * 1.3, 0, 1);
      ctx.font = `900 ${Math.round(14 * (pp.scale || 1))}px "Hind Siliguri", sans-serif`;
      ctx.textAlign = 'center';
      ctx.strokeStyle = 'rgba(15,23,42,0.85)';
      ctx.lineWidth = 3.2;
      ctx.strokeText(pp.text, pp.x, pp.y);
      ctx.fillStyle = pp.color;
      ctx.fillText(pp.text, pp.x, pp.y);
      ctx.restore();
    }

    // Tap-to-Skip banner during bonus cascade
    if (_st.status === 'cascade') {
      ctx.save();
      ctx.fillStyle = 'rgba(15,23,42,0.72)';
      ctx.beginPath(); ctx.roundRect(W / 2 - 86, H / 2 - 22, 172, 42, 21); ctx.fill();
      ctx.strokeStyle = '#fde047'; ctx.lineWidth = 2; ctx.stroke();
      ctx.font = '900 13px "Hind Siliguri", sans-serif';
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillStyle = '#fef08a';
      ctx.fillText('বোনাস ক্যাসকেড! Tap to Skip!', W / 2, H / 2 - 1);
      ctx.restore();
    }

    ctx.restore();
  }

  function updateHudDom() {
    const d = document.getElementById('bd-dragons');
    const s = document.getElementById('bd-shots');
    const sc = document.getElementById('bd-score');
    if (d) d.textContent = `${bnNum(_st.dragonsLeft)}/${bnNum(_st.dragonsTotal)}`;
    if (s) s.textContent = bnNum(_st.shotsLeft);
    if (sc) sc.textContent = bnNum(_st.score);
  }

  function stopLoop() {
    if (_raf) { cancelAnimationFrame(_raf); _raf = null; }
  }

  function startLoop() {
    stopLoop();
    const cv = document.getElementById('bd-canvas');
    if (!cv) return;
    // Synchronous first-frame paint (eliminates black flash!)
    renderCanvas();
    _lastTs = performance.now();
    const tick = (now) => {
      const liveCv = document.getElementById('bd-canvas');
      if (!liveCv || !liveCv.isConnected || document.hidden) {
        _raf = null;
        return;
      }
      const dt = Math.min(0.05, Math.max(0.004, (now - _lastTs) / 1000));
      _lastTs = now;
      update(dt);
      renderCanvas();
      _raf = requestAnimationFrame(tick);
    };
    _raf = requestAnimationFrame(tick);
  }

  function setMode(mode, players) {
    _st.mode = mode === 'room' ? 'room' : mode === 'pass' ? 'pass' : 'solo';
    if (players) _st.players = Number(players) === 4 ? 4 : 2;
    init(_st.level);
    redrawUi();
  }
  function createRoom() {
    if (root.CrystalArcadePlus && root.CrystalArcadePlus.FriendRooms) {
      _st.mode = 'room';
      _st.players = 2;
      _st.turn = 0;
      root.CrystalArcadePlus.FriendRooms.create('baby-dragon', { scores: _st.scores, level: _st.level, turn: _st.turn, dragonsLeft: _st.dragonsLeft }, (r) => {
        if (r && typeof r === 'object') {
          if (Array.isArray(r.scores)) _st.scores = r.scores;
          if (typeof r.turn === 'number') _st.turn = r.turn;
          redrawUi();
        }
      });
      redrawUi();
    }
  }
  function joinRoom(c) {
    if (root.CrystalArcadePlus && root.CrystalArcadePlus.FriendRooms) {
      root.CrystalArcadePlus.FriendRooms.join('baby-dragon', c, (r) => {
        if (r && typeof r === 'object') {
          if (Array.isArray(r.scores)) _st.scores = r.scores;
          if (typeof r.turn === 'number') _st.turn = r.turn;
          redrawUi();
        }
      });
      _st.mode = 'room';
      _st.players = 2;
      redrawUi();
    }
  }
  function toggleTts() { _st.ttsOn = !_st.ttsOn; redrawUi(); }
  function redrawUi() {
    if (root.UIRenderer && root.Router && root.Router.currentScreen === 'arcade-play') {
      root.UIRenderer.renderScreen('arcade-play', { gameId: 'baby-dragon' });
    }
  }

  function render() {
    if (!_st.grid || !_st.grid.length) init(loadProg().level);
    const prog = loadProg();
    setTimeout(startLoop, 20);
    const roomPanel = (_st.mode === 'room' && root.CrystalArcadePlus && root.CrystalArcadePlus.FriendRooms)
      ? root.CrystalArcadePlus.FriendRooms.renderRoomPanel('baby-dragon', 'Baby Dragon Bubble', 'BabyDragonBubble.createRoom()', 'BabyDragonBubble.joinRoom')
      : '';
    const turnBanner = (_st.mode === 'room' && root.CrystalArcadePlus && root.CrystalArcadePlus.FriendRooms)
      ? root.CrystalArcadePlus.FriendRooms.roomTurnBanner(_st.turn)
      : '';

    return `
      <header class="flex items-center justify-between gap-2 px-2.5 py-1.5 shrink-0 bg-slate-950/80 backdrop-blur-md border-b border-white/10">
        <div class="flex items-center gap-1 shrink-0">
          <button type="button" onclick="BabyDragonBubble.cleanup(); if(window.SoundManager)SoundManager.click(); ArcadeGames.openHub()" class="btn-3d w-8 h-8 rounded-xl glass-card flex items-center justify-center text-white text-sm">←</button>
          <button type="button" onclick="BabyDragonBubble.cleanup(); if(window.SoundManager)SoundManager.click(); Router.navigate('home')" class="btn-3d w-8 h-8 rounded-xl glass-card flex items-center justify-center text-white text-xs">🏠</button>
        </div>
        <div class="min-w-0 text-center flex-1">
          <h1 class="font-display font-black text-[12px] text-white truncate">🐉 বেবি ড্রাগন বাবল রেসকিউ</h1>
          <div class="text-[9.5px] font-bold text-amber-300 tabular-nums">Lv ${bnNum(_st.level)} · ★ ${bnNum(prog.totalStars)} · সেরা ${bnNum(prog.bestScore)}</div>
        </div>
        <button type="button" onclick="BabyDragonBubble.toggleTts()" class="w-8 h-8 rounded-xl glass-card border border-white/20 text-xs flex items-center justify-center">${_st.ttsOn ? '🔊' : '🔇'}</button>
      </header>
      <div class="bc-arena-body justify-between px-2 py-1 gap-1 relative">
        <div class="space-y-1 shrink-0">
          <div class="grid grid-cols-3 gap-1">
            ${[['solo','⭐ সোলো'],['pass','👥 2–4P'],['room','🌐 রুম']].map(([k,l]) => `<button type="button" onclick="BabyDragonBubble.setMode('${k}')" class="btn-3d py-1 rounded-xl text-[10px] font-black border ${_st.mode === k ? 'bg-emerald-400 text-slate-950 border-white' : 'glass-card text-white border-white/15'}">${l}</button>`).join('')}
          </div>
          ${roomPanel}
          ${turnBanner}
          <div class="grid grid-cols-3 gap-1 text-center text-[10px] font-black">
            <div class="rounded-xl bg-slate-950/75 border border-emerald-400/40 py-0.5">🐉 <span id="bd-dragons" class="text-emerald-300">${bnNum(_st.dragonsLeft)}/${bnNum(_st.dragonsTotal)}</span></div>
            <div class="rounded-xl bg-slate-950/75 border border-amber-400/40 py-0.5">🎯 চাল: <span id="bd-shots" class="text-amber-300">${bnNum(_st.shotsLeft)}</span></div>
            <div class="rounded-xl bg-slate-950/75 border border-cyan-400/40 py-0.5">🏆 <span id="bd-score" class="text-cyan-300">${bnNum(_st.score)}</span></div>
          </div>
        </div>

        <div class="flex-1 min-h-0 flex items-center justify-center py-0.5">
          <div class="rounded-2xl overflow-hidden border-2 border-emerald-400/75 shadow-[0_0_24px_rgba(16,185,129,0.34)] bg-sky-500 touch-none h-full max-w-full" style="aspect-ratio:${W}/${H};">
            <canvas id="bd-canvas" width="${W}" height="${H}" class="w-full h-full block cursor-crosshair select-none touch-none"
              onpointerdown="BabyDragonBubble.onPointerDown(event)"
              onpointermove="BabyDragonBubble.onPointerMove(event)"
              onpointerup="BabyDragonBubble.onPointerUp(event)"
              onpointercancel="BabyDragonBubble.onPointerUp(event)"></canvas>
          </div>
        </div>

        <div class="grid grid-cols-4 gap-1 shrink-0">
          ${POWERUPS.map((p) => {
            const cnt = prog.powerups[p.id] || 0;
            const locked = _st.level < p.unlockLv && prog.totalStars < p.cost && cnt <= 0;
            return `<button type="button" onclick="${locked ? `BabyDragonBubble.watchAdPowerup('${p.id}')` : `BabyDragonBubble.usePowerup('${p.id}')`}" class="btn-3d rounded-xl py-1 px-0.5 text-center border ${_st.activePower === p.id ? 'bg-amber-400 text-slate-950 border-white ring-2 ring-yellow-200' : locked ? 'bg-slate-900/80 border-white/15 text-slate-400' : 'glass-card border-cyan-300/40 text-white'}">
              <div class="text-sm leading-none">${p.icon}</div>
              <div class="text-[8.5px] font-black mt-0.5 truncate">${esc(p.label)}</div>
              <div class="text-[8px] font-bold text-amber-300">${cnt > 0 ? `×${bnNum(cnt)}` : locked ? '🎬 অ্যাড' : `${bnNum(p.cost)}★`}</div>
            </button>`;
          }).join('')}
        </div>

        ${_st.status === 'win' ? `
          <div class="absolute inset-0 z-30 flex items-center justify-center bg-slate-950/75 backdrop-blur-sm p-4">
            <div class="glossy-3d-card w-full max-w-xs rounded-3xl p-4 text-center space-y-2 border-2 ${_st.isNewHigh ? 'border-amber-300 shadow-[0_0_28px_rgba(253,224,71,0.5)]' : 'border-emerald-400'}">
              <div class="text-4xl">${_st.isNewHigh ? '🏆🐉✨' : '🐉✨'}</div>
              ${_st.isNewHigh ? `<div class="inline-block px-3 py-1 rounded-full bg-gradient-to-r from-amber-300 to-orange-400 text-slate-950 font-display font-black text-xs">🎉 নতুন হাই-স্কোর!</div>` : ''}
              <div class="font-display font-black text-base text-emerald-300">লেভেল ${bnNum(_st.level)} জয়! বেবি ড্রাগন মুক্ত!</div>
              <div class="text-xs font-bold text-amber-100">স্কোর: ${bnNum(_st.score)} · আগের সেরা: ${bnNum(_st.prevBest)}</div>
              <button type="button" onclick="BabyDragonBubble.init(${_st.level + 1}); BabyDragonBubble.redrawUi();" class="btn-3d btn-3d-gold w-full py-2.5 rounded-xl font-black text-xs text-slate-950">পরবর্তী লেভেল (${bnNum(_st.level + 1)}) ➔</button>
            </div>
          </div>` : ''}
        ${_st.status === 'lose' ? `
          <div class="absolute inset-0 z-30 flex items-center justify-center bg-slate-950/75 backdrop-blur-sm p-4">
            <div class="glossy-3d-card w-full max-w-xs rounded-3xl p-4 text-center space-y-2 border-2 border-rose-400">
              <div class="text-3xl">😢</div>
              <div class="font-display font-black text-sm text-rose-200">চাল শেষ! আবার চেষ্টা করো</div>
              <button type="button" onclick="BabyDragonBubble.init(${_st.level}); BabyDragonBubble.redrawUi();" class="btn-3d btn-3d-pink w-full py-2.5 rounded-xl font-black text-xs text-white">🔄 আবার খেলো</button>
            </div>
          </div>` : ''}
      </div>
    `;
  }

  function cleanup() { stopLoop(); }

  root.BabyDragonBubble = {
    init, render, cleanup,
    onPointerDown, onPointerMove, onPointerUp,
    pointerAim, answerMath, usePowerup, watchAdPowerup,
    setMode, createRoom, joinRoom, toggleTts, redrawUi, skipCascade, POWERUPS
  };
})(window);
