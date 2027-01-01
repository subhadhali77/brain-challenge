/**
 * Brain Challenge v23 — Standalone 3D Archery Game (তীর-ধনুক)
 * - Glossy 3D concentric target board with distance shading & bullseye glow
 * - Real-time wind speed indicator affecting arrow flight drift
 * - Smooth bow-pull tension physics (pull down/back to charge & aim, release to shoot)
 * - Crisp Web Audio bow-twang, arrow-whoosh & bullseye thud SFX synced with SFX Volume
 */
(function (root) {
  'use strict';

  const W = 320;
  const H = 370;
  const TARGET_R = 58;
  const ARROWS_PER_ROUND = 8;

  let _st = {
    level: 1,
    score: 0,
    arrowsLeft: ARROWS_PER_ROUND,
    wind: 0,
    targetX: W / 2,
    targetDir: 1,
    pulling: false,
    pullStartX: 0,
    pullStartY: 0,
    pullX: 0,
    pullY: 0,
    arrow: null, // { x, y, vx, vy, active }
    hits: [], // { x, y, pts }
    raf: null,
    msg: 'ধনুক পিছনে টেনে লক্ষ্য ঠিক করো!',
    done: false
  };

  function getSfxVol() {
    const s = root.StateStore && root.StateStore.state && root.StateStore.state.settings;
    if (s && s.soundEnabled === false) return 0;
    return s && typeof s.sfxVolume === 'number' ? Math.max(0, Math.min(1, s.sfxVolume)) : 0.8;
  }

  function playArcherySfx(kind) {
    const v = getSfxVol();
    if (v <= 0.01) return;
    const AC = root.AudioContext || root.webkitAudioContext;
    if (!AC) return;
    try {
      const ctx = (root.CrystalArcadePlus && root.CrystalArcadePlus.CrystalAudio && root.CrystalArcadePlus.CrystalAudio.ensure()) || new AC();
      const t = ctx.currentTime;
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      if (kind === 'release') {
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(220, t);
        osc.frequency.exponentialRampToValueAtTime(75, t + 0.16);
        g.gain.setValueAtTime(v * 0.16, t);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 0.18);
      } else if (kind === 'bullseye') {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(660, t);
        osc.frequency.exponentialRampToValueAtTime(1320, t + 0.14);
        g.gain.setValueAtTime(v * 0.22, t);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 0.34);
      } else {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(140, t);
        osc.frequency.exponentialRampToValueAtTime(55, t + 0.12);
        g.gain.setValueAtTime(v * 0.2, t);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 0.14);
      }
      osc.connect(g); g.connect(ctx.destination);
      osc.start(t); osc.stop(t + 0.36);
    } catch (e) {}
  }

  function randomizeWind() {
    const mag = Math.min(4.8, 0.4 + (_st.level - 1) * 0.45);
    _st.wind = Math.round(((Math.random() * 2 - 1) * mag) * 10) / 10;
  }

  function init(level) {
    if (_st.raf) { cancelAnimationFrame(_st.raf); _st.raf = null; }
    _st.level = Math.max(1, Number(level) || 1);
    _st.score = 0;
    _st.arrowsLeft = ARROWS_PER_ROUND;
    _st.targetX = W / 2;
    _st.targetDir = 1;
    _st.pulling = false;
    _st.arrow = null;
    _st.hits = [];
    _st.done = false;
    _st.msg = 'নিচে ধনুক পিছনে টেনে তীর ছাড়ো!';
    randomizeWind();
  }

  function getPt(e) {
    const cv = document.getElementById('archery-canvas');
    if (!cv) return null;
    const rect = cv.getBoundingClientRect();
    const p = (e.touches && e.touches[0]) || (e.changedTouches && e.changedTouches[0]) || e;
    return { x: (p.clientX - rect.left) * (W / rect.width), y: (p.clientY - rect.top) * (H / rect.height) };
  }

  function pointerDown(e) {
    if (_st.done || (_st.arrow && _st.arrow.active)) return;
    const p = getPt(e);
    if (!p || p.y < 180) return;
    e.preventDefault();
    _st.pulling = true;
    _st.pullStartX = p.x;
    _st.pullStartY = p.y;
    _st.pullX = p.x;
    _st.pullY = p.y;
    draw();
  }

  function pointerMove(e) {
    if (!_st.pulling) return;
    e.preventDefault();
    const p = getPt(e);
    if (!p) return;
    _st.pullX = p.x;
    _st.pullY = p.y;
    draw();
  }

  function pointerUp() {
    if (!_st.pulling) return;
    _st.pulling = false;
    const dx = _st.pullStartX - _st.pullX;
    const dy = _st.pullStartY - _st.pullY;
    const tension = Math.min(1, Math.hypot(dx, dy) / 110);
    if (tension < 0.14 || dy < 8) { draw(); return; }
    const power = 7.5 + tension * 9.5;
    const ang = Math.atan2(-Math.abs(dy), dx);
    _st.arrow = { x: W / 2, y: H - 56, vx: Math.cos(ang) * power * 0.65, vy: Math.sin(ang) * power, active: true };
    _st.arrowsLeft -= 1;
    playArcherySfx('release');
    if (!_st.raf) _st.raf = requestAnimationFrame(step);
  }

  function step() {
    if (typeof document !== 'undefined' && document.hidden) { _st.raf = null; return; }
    const cv = document.getElementById('archery-canvas');
    if (!cv || !cv.isConnected) { _st.raf = null; return; }

    if (_st.level >= 2) {
      const spd = Math.min(2.2, 0.55 + (_st.level - 2) * 0.28);
      _st.targetX += _st.targetDir * spd;
      if (_st.targetX > W - 72 || _st.targetX < 72) _st.targetDir *= -1;
    }

    if (_st.arrow && _st.arrow.active) {
      _st.arrow.vx += _st.wind * 0.032;
      _st.arrow.x += _st.arrow.vx;
      _st.arrow.y += _st.arrow.vy;

      if (_st.arrow.y <= 92) {
        const dist = Math.hypot(_st.arrow.x - _st.targetX, _st.arrow.y - 90);
        let pts = 0;
        if (dist <= 13) { pts = 100; _st.msg = '🎯 BULLSEYE! +100 পয়েন্ট!'; playArcherySfx('bullseye'); }
        else if (dist <= 27) { pts = 60; _st.msg = '🔥 দারুণ শট! +60'; playArcherySfx('hit'); }
        else if (dist <= 42) { pts = 30; _st.msg = '👍 ভালো! +30'; playArcherySfx('hit'); }
        else if (dist <= TARGET_R) { pts = 10; _st.msg = '✓ লক্ষ্য লেগেছে! +10'; playArcherySfx('hit'); }
        else { _st.msg = '💨 লক্ষ্য ফসকে গেছে! বাতাস দেখে মারো।'; }
        _st.score += pts;
        if (dist <= TARGET_R + 10) _st.hits.push({ x: _st.arrow.x - _st.targetX, y: _st.arrow.y - 90, pts });
        _st.arrow.active = false;
        randomizeWind();

        if (_st.arrowsLeft <= 0) {
          _st.done = true;
          const stars = _st.score >= 420 ? 3 : _st.score >= 220 ? 2 : 1;
          if (root.AchievementSystem && root.AchievementSystem.recordWin) {
            root.AchievementSystem.recordWin({ source: 'arcade', stars, xp: 20 + Math.round(_st.score / 20) });
          }
          if (stars >= 2 && root.AchievementSystem && root.AchievementSystem.spawnConfetti) {
            root.AchievementSystem.spawnConfetti(28);
          }
        }
        draw();
        if (root.UIRenderer && root.Router && root.Router.currentScreen === 'arcade-play') {
          setTimeout(() => { root.UIRenderer.renderScreen('arcade-play', { gameId: 'archery' }); }, 160);
        }
        _st.raf = null;
        return;
      }
      if (_st.arrow.x < -20 || _st.arrow.x > W + 20 || _st.arrow.y < -20) {
        _st.arrow.active = false;
        _st.msg = '💨 বাইরে গেছে!';
        randomizeWind();
      }
    }

    draw();
    if ((_st.arrow && _st.arrow.active) || _st.level >= 2) {
      _st.raf = requestAnimationFrame(step);
    } else {
      _st.raf = null;
    }
  }

  function draw() {
    const cv = document.getElementById('archery-canvas');
    if (!cv || !cv.isConnected) return;
    const dpr = Math.min(2, root.devicePixelRatio || 1);
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
    const ctx = cv.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // Rich evening arena backdrop
    const bg = ctx.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0, '#0f172a'); bg.addColorStop(0.55, '#1e1b4b'); bg.addColorStop(1, '#064e3b');
    ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);

    // Wooden target stand legs
    ctx.strokeStyle = '#78350f'; ctx.lineWidth = 6;
    ctx.beginPath(); ctx.moveTo(_st.targetX - 36, 130); ctx.lineTo(_st.targetX - 48, 178); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(_st.targetX + 36, 130); ctx.lineTo(_st.targetX + 48, 178); ctx.stroke();

    // 3D Glossy concentric target board
    const rings = [
      [TARGET_R, '#f8fafc'], [46, '#0f172a'], [35, '#0ea5e9'], [24, '#ef4444'], [12, '#facc15']
    ];
    rings.forEach(([r, col]) => {
      ctx.beginPath(); ctx.arc(_st.targetX, 90, r, 0, Math.PI * 2);
      ctx.fillStyle = col; ctx.fill();
      ctx.strokeStyle = 'rgba(0,0,0,0.22)'; ctx.lineWidth = 1; ctx.stroke();
    });

    // Previous stuck arrows
    _st.hits.forEach((h) => {
      ctx.beginPath(); ctx.arc(_st.targetX + h.x, 90 + h.y, 3.2, 0, Math.PI * 2);
      ctx.fillStyle = '#0f172a'; ctx.fill();
      ctx.strokeStyle = '#fde047'; ctx.lineWidth = 1.4; ctx.stroke();
    });

    // Aim trajectory hint while pulling bow
    if (_st.pulling) {
      const dx = _st.pullStartX - _st.pullX, dy = _st.pullStartY - _st.pullY;
      const tension = Math.min(1, Math.hypot(dx, dy) / 110);
      ctx.save();
      ctx.strokeStyle = '#fde047'; ctx.lineWidth = 2.5; ctx.setLineDash([5, 5]);
      ctx.beginPath(); ctx.moveTo(W / 2, H - 56);
      ctx.lineTo(W / 2 + dx * 1.4, H - 56 - Math.abs(dy) * 1.6);
      ctx.stroke();
      ctx.restore();
      // Power bar
      ctx.fillStyle = 'rgba(15,23,42,0.7)'; ctx.fillRect(W / 2 - 48, H - 20, 96, 8);
      ctx.fillStyle = tension > 0.75 ? '#ef4444' : '#34d399';
      ctx.fillRect(W / 2 - 48, H - 20, Math.round(96 * tension), 8);
    }

    // 3D Curved Bow at bottom
    const pullOff = _st.pulling ? Math.min(34, Math.hypot(_st.pullStartX - _st.pullX, _st.pullStartY - _st.pullY) * 0.35) : 0;
    ctx.strokeStyle = '#f59e0b'; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.arc(W / 2, H - 22, 46, Math.PI * 1.15, Math.PI * 1.85); ctx.stroke();
    ctx.strokeStyle = '#e2e8f0'; ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(W / 2 - 41, H - 44);
    ctx.lineTo(W / 2, H - 44 + pullOff);
    ctx.lineTo(W / 2 + 41, H - 44);
    ctx.stroke();

    // Active Arrow
    const ax = _st.arrow && _st.arrow.active ? _st.arrow.x : W / 2;
    const ay = _st.arrow && _st.arrow.active ? _st.arrow.y : H - 56 + pullOff;
    ctx.strokeStyle = '#fef3c7'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(ax, ay + 24); ctx.lineTo(ax, ay - 8); ctx.stroke();
    ctx.fillStyle = '#38bdf8';
    ctx.beginPath(); ctx.moveTo(ax, ay - 14); ctx.lineTo(ax - 5, ay - 4); ctx.lineTo(ax + 5, ay - 4); ctx.closePath(); ctx.fill();
  }

  function cleanup() {
    if (_st.raf) { cancelAnimationFrame(_st.raf); _st.raf = null; }
  }

  function render() {
    setTimeout(() => { draw(); if (_st.level >= 2 && !_st.raf && !_st.done) _st.raf = requestAnimationFrame(step); }, 35);
    const windLabel = _st.wind === 0 ? 'স্থির (0.0)' : _st.wind > 0 ? `→ ${_st.wind.toFixed(1)} m/s` : `← ${Math.abs(_st.wind).toFixed(1)} m/s`;
    return `
      <header class="flex items-center justify-between gap-2 px-3 pt-3 pb-2 shrink-0 bg-slate-950/70 backdrop-blur-md border-b border-white/10">
        <div class="flex items-center gap-1.5">
          <button type="button" onclick="ArcheryGame.cleanup(); ArcadeGames.openHub()" class="btn-3d w-9 h-9 rounded-xl glass-card flex items-center justify-center text-white">←</button>
          <button type="button" onclick="ArcheryGame.cleanup(); Router.navigate('home')" class="btn-3d w-9 h-9 rounded-xl glass-card flex items-center justify-center text-white text-sm">🏠</button>
        </div>
        <div class="text-center">
          <h1 class="font-display font-black text-sm text-white">🏹 তীর-ধনুক (Archery)</h1>
          <div class="text-[10px] font-bold text-amber-300">Lv ${_st.level} · তীর: ${_st.arrowsLeft}/${ARROWS_PER_ROUND}</div>
        </div>
        <span class="text-xs font-black text-cyan-300 tabular-nums">${_st.score}</span>
      </header>
      <div class="flex-1 overflow-y-auto no-scrollbar px-3 pb-[88px] pt-2 space-y-2">
        <div class="flex items-center justify-between rounded-xl px-3 py-1.5 bg-slate-950/70 border border-cyan-400/35 text-[11px] font-black">
          <span class="text-cyan-200">🌬️ বাতাস: ${windLabel}</span>
          <span class="text-amber-300">🏆 স্কোর: ${_st.score}</span>
        </div>
        <div class="text-center text-xs font-black text-amber-200">${_st.msg}</div>
        <div class="mx-auto rounded-2xl overflow-hidden border-2 border-amber-400/60 shadow-2xl" style="width:${W}px;max-width:100%;">
          <canvas id="archery-canvas" class="w-full block touch-none cursor-pointer" style="height:${H}px;"
            onmousedown="ArcheryGame.pointerDown(event)" onmousemove="ArcheryGame.pointerMove(event)" onmouseup="ArcheryGame.pointerUp()"
            ontouchstart="ArcheryGame.pointerDown(event)" ontouchmove="ArcheryGame.pointerMove(event)" ontouchend="ArcheryGame.pointerUp()"></canvas>
        </div>
        <div class="grid grid-cols-2 gap-2">
          <button type="button" onclick="ArcheryGame.init(${_st.level}); ArcadeGames.launch('archery')" class="btn-3d glass-card py-2.5 rounded-2xl text-xs font-black text-white">🔄 আবার খেলো</button>
          <button type="button" onclick="ArcheryGame.init(${_st.level + 1}); ArcadeGames.launch('archery')" class="btn-3d btn-3d-gold py-2.5 rounded-2xl text-xs font-black text-slate-950">Lv ${_st.level + 1} ➔</button>
        </div>
      </div>
    `;
  }

  root.ArcheryGame = { init, render, draw, cleanup, pointerDown, pointerMove, pointerUp };
})(window);
