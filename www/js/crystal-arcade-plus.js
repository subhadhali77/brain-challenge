/**
 * Brain Challenge — Crystal Arcade Plus (Pure Procedural HTML5 Canvas 2D + Web Audio API)
 * Lightweight, zero-bloat premium dark-neon / crystal-glass games:
 *  1. Crystal-Glass Water Color Sort Puzzle (tilted pouring, bubbles, meniscus, musical notes ♪♫, soundwave bars, crystal tung-tung-tung & water acoustics)
 *  2. Classic & Junior Chess (dark marble + gold/cyan neon, legal moves, check/checkmate, AI, 2P, Friend Room Code)
 *  3. 4-Player Ludo Arena (2-4 players, AI bots, Pass & Play, Friend Room Code, 3D dice)
 *  4. Snakes & Ladders (10x10 glassmorphic board, glowing snakes & golden ladders, 2-4 players, AI bots, Friend Room Code)
 *  5. Junior 4x4 & Classic 9x9 Sudoku (infinite procedural generator, conflict highlight, hint)
 *  + Shared 6-digit Firebase Room Code Sync & WhatsApp/Native Share helper
 */
(function (root) {
  'use strict';

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function getLang() {
    return root.getGlobalLang ? root.getGlobalLang() : 'en';
  }

  function rewardGameWin(gameId, stars = 2, xp = 25) {
    if (root.AchievementSystem && root.AchievementSystem.recordWin) {
      root.AchievementSystem.recordWin({ source: 'arcade', stars, xp });
    }
    if (root.AchievementSystem && root.AchievementSystem.spawnConfetti) {
      root.AchievementSystem.spawnConfetti(34);
    }
    if (root.AdMobEngine && root.AdMobEngine.recordLevelComplete) {
      root.AdMobEngine.recordLevelComplete();
    }
    try {
      const key = 'bc_arcade_levels_v1';
      const lv = JSON.parse(localStorage.getItem(key) || '{}');
      lv[gameId] = (Number(lv[gameId]) || 1) + 1;
      localStorage.setItem(key, JSON.stringify(lv));
    } catch (e) {}
  }

  function getLv(gameId) {
    try {
      const lv = JSON.parse(localStorage.getItem('bc_arcade_levels_v1') || '{}');
      return Math.max(1, Number(lv[gameId]) || 1);
    } catch (e) { return 1; }
  }

  /* --------------------------------------------------------------------------
   * A. CRYSTAL & NATURAL WATER WEB AUDIO ENGINE (Zero harsh synthetic beeps)
   * -------------------------------------------------------------------------- */
  const CrystalAudio = {
    ctx: null,
    enabled: true,
    ensure() {
      if (!this.enabled) return null;
      const AC = root.AudioContext || root.webkitAudioContext;
      if (!AC) return null;
      if (!this.ctx) this.ctx = new AC();
      if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
      return this.ctx;
    },
    getVol() {
      const s = root.StateStore && root.StateStore.state && root.StateStore.state.settings;
      if (s && s.soundEnabled === false) return 0;
      if (s && typeof s.sfxVolume === 'number') return Math.max(0, Math.min(1, s.sfxVolume));
      const bg = (root.HumanVoiceEngine && typeof root.HumanVoiceEngine.getBgVolume === 'function')
        ? root.HumanVoiceEngine.getBgVolume()
        : 0.65;
      return Math.max(0.18, Math.min(1, bg * 1.25));
    },
    tapTung(pitchMult = 1.0) {
      const ctx = this.ensure();
      if (!ctx) return;
      const t = ctx.currentTime;
      const v = this.getVol() * 0.22;
      const base = 784 * pitchMult; // G5 crystal glass ping
      [1, 2.01, 3.04].forEach((m, i) => {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(base * m, t);
        const amp = i === 0 ? v : i === 1 ? v * 0.36 : v * 0.14;
        g.gain.setValueAtTime(0.0001, t);
        g.gain.linearRampToValueAtTime(amp, t + 0.008);
        g.gain.exponentialRampToValueAtTime(0.0001, t + (i === 0 ? 0.42 : 0.22));
        osc.connect(g); g.connect(ctx.destination);
        osc.start(t); osc.stop(t + 0.45);
      });
    },
    playWaterPour(fillStart = 0.2, fillEnd = 0.8, dur = 0.65) {
      const ctx = this.ensure();
      if (!ctx) return;
      const t0 = ctx.currentTime;
      const v = this.getVol();

      // 1. Soft bandpass filtered noise for realistic water flow
      const bufLen = Math.floor(ctx.sampleRate * dur);
      const buf = ctx.createBuffer(1, bufLen, ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < bufLen; i++) data[i] = (Math.random() * 2 - 1) * 0.55;
      const noise = ctx.createBufferSource();
      noise.buffer = buf;
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.Q.value = 3.2;
      bp.frequency.setValueAtTime(620 + fillStart * 720, t0);
      bp.frequency.linearRampToValueAtTime(760 + fillEnd * 980, t0 + dur);
      const ng = ctx.createGain();
      ng.gain.setValueAtTime(0.0001, t0);
      ng.gain.linearRampToValueAtTime(v * 0.14, t0 + 0.06);
      ng.gain.setValueAtTime(v * 0.13, t0 + dur * 0.72);
      ng.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      noise.connect(bp); bp.connect(ng); ng.connect(ctx.destination);
      noise.start(t0); noise.stop(t0 + dur + 0.02);

      // 2. Resonant rising bubble drops + crystal "tung-tung-tung" harmonic chimes
      const steps = 4;
      for (let k = 0; k < steps; k++) {
        const dt = t0 + (k / steps) * (dur * 0.82);
        const r = fillStart + (fillEnd - fillStart) * (k / steps);
        const bFreq = 380 + r * 520 + (k % 2) * 35;
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(bFreq, dt);
        osc.frequency.exponentialRampToValueAtTime(bFreq * 1.38, dt + 0.08);
        g.gain.setValueAtTime(0.0001, dt);
        g.gain.linearRampToValueAtTime(v * 0.11, dt + 0.015);
        g.gain.exponentialRampToValueAtTime(0.0001, dt + 0.11);
        osc.connect(g); g.connect(ctx.destination);
        osc.start(dt); osc.stop(dt + 0.13);

        // Soft harmonic crystal "tung"
        const pingNotes = [523.25, 659.25, 783.99, 1046.5];
        const ch = ctx.createOscillator();
        const cg = ctx.createGain();
        ch.type = 'sine';
        ch.frequency.setValueAtTime(pingNotes[k % pingNotes.length], dt + 0.03);
        cg.gain.setValueAtTime(0.0001, dt + 0.03);
        cg.gain.linearRampToValueAtTime(v * 0.08, dt + 0.04);
        cg.gain.exponentialRampToValueAtTime(0.0001, dt + 0.34);
        ch.connect(cg); cg.connect(ctx.destination);
        ch.start(dt + 0.03); ch.stop(dt + 0.36);
      }
    },
    playCrystalArpeggio() {
      const ctx = this.ensure();
      if (!ctx) return;
      const t0 = ctx.currentTime;
      const v = this.getVol() * 0.17;
      const notes = [523.25, 659.25, 783.99, 1046.5, 1318.5, 1567.98];
      notes.forEach((f, i) => {
        const dt = t0 + i * 0.085;
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(f, dt);
        g.gain.setValueAtTime(0.0001, dt);
        g.gain.linearRampToValueAtTime(v, dt + 0.01);
        g.gain.exponentialRampToValueAtTime(0.0001, dt + 0.72);
        osc.connect(g); g.connect(ctx.destination);
        osc.start(dt); osc.stop(dt + 0.75);
      });
    },
    playSlide(freq = 440) {
      const ctx = this.ensure();
      if (!ctx) return;
      const t0 = ctx.currentTime;
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, t0);
      osc.frequency.exponentialRampToValueAtTime(freq * 1.18, t0 + 0.09);
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.linearRampToValueAtTime(this.getVol() * 0.12, t0 + 0.015);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.14);
      osc.connect(g); g.connect(ctx.destination);
      osc.start(t0); osc.stop(t0 + 0.15);
    },
    playDiceRoll() {
      const ctx = this.ensure();
      if (!ctx) return;
      const t0 = ctx.currentTime;
      const v = this.getVol() * 0.14;
      for (let i = 0; i < 6; i++) {
        const dt = t0 + i * 0.068;
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(240 + Math.random() * 210, dt);
        osc.frequency.exponentialRampToValueAtTime(105, dt + 0.045);
        g.gain.setValueAtTime(v, dt);
        g.gain.exponentialRampToValueAtTime(0.0001, dt + 0.052);
        osc.connect(g); g.connect(ctx.destination);
        osc.start(dt); osc.stop(dt + 0.058);
      }
    },
    playStepTick(stepIdx = 0) {
      const ctx = this.ensure();
      if (!ctx) return;
      const t0 = ctx.currentTime;
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'triangle';
      const base = 620 + (stepIdx % 5) * 42;
      osc.frequency.setValueAtTime(base, t0);
      osc.frequency.exponentialRampToValueAtTime(280, t0 + 0.045);
      g.gain.setValueAtTime(this.getVol() * 0.16, t0);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.055);
      osc.connect(g); g.connect(ctx.destination);
      osc.start(t0); osc.stop(t0 + 0.06);
    },
    playCapture() {
      const ctx = this.ensure();
      if (!ctx) return;
      const t0 = ctx.currentTime;
      [420, 620, 880].forEach((f, i) => {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(f, t0 + i * 0.04);
        osc.frequency.exponentialRampToValueAtTime(f * 0.55, t0 + i * 0.04 + 0.12);
        g.gain.setValueAtTime(this.getVol() * 0.09, t0 + i * 0.04);
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + i * 0.04 + 0.14);
        osc.connect(g); g.connect(ctx.destination);
        osc.start(t0 + i * 0.04); osc.stop(t0 + i * 0.04 + 0.16);
      });
    },
    playLadderClimb() {
      const ctx = this.ensure();
      if (!ctx) return;
      const t0 = ctx.currentTime;
      [392, 493.88, 587.33, 783.99, 987.77].forEach((f, i) => {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(f, t0 + i * 0.075);
        g.gain.setValueAtTime(this.getVol() * 0.13, t0 + i * 0.075);
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + i * 0.075 + 0.22);
        osc.connect(g); g.connect(ctx.destination);
        osc.start(t0 + i * 0.075); osc.stop(t0 + i * 0.075 + 0.24);
      });
    },
    playSnakeBite() {
      const ctx = this.ensure();
      if (!ctx) return;
      const t0 = ctx.currentTime;
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(480, t0);
      osc.frequency.exponentialRampToValueAtTime(115, t0 + 0.42);
      g.gain.setValueAtTime(this.getVol() * 0.11, t0);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.45);
      osc.connect(g); g.connect(ctx.destination);
      osc.start(t0); osc.stop(t0 + 0.48);
    },
    playWoodClack(strength = 0.7) {
      const ctx = this.ensure();
      if (!ctx) return;
      const t0 = ctx.currentTime;
      const s = Math.max(0.2, Math.min(1, strength));
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(920 + Math.random() * 240, t0);
      osc.frequency.exponentialRampToValueAtTime(220, t0 + 0.048);
      g.gain.setValueAtTime(this.getVol() * 0.18 * s, t0);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.055);
      osc.connect(g); g.connect(ctx.destination);
      osc.start(t0); osc.stop(t0 + 0.06);
    },
    playPocketDrop() {
      const ctx = this.ensure();
      if (!ctx) return;
      const t0 = ctx.currentTime;
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(340, t0);
      osc.frequency.exponentialRampToValueAtTime(95, t0 + 0.18);
      g.gain.setValueAtTime(this.getVol() * 0.24, t0);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.22);
      osc.connect(g); g.connect(ctx.destination);
      osc.start(t0); osc.stop(t0 + 0.24);
    }
  };

  /* --------------------------------------------------------------------------
   * B. FRIEND ROOM CODE MULTIPLAYER ENGINE (Firebase Firestore + Offline Fallback)
   * -------------------------------------------------------------------------- */
  const ROOM_TTL_MS = 60 * 60 * 1000; // Auto-expire rooms after 1 hour
  const VALID_ROOM_RE = /^[A-Za-z0-9]{4,6}$/;
  const ALLOWED_GAMES = new Set(['water-sort', 'chess', 'ludo', 'snakes-ladders', 'carrom', 'neon-xo', 'matrix-flip', 'sudoku', 'word-rocket', 'math-bridge', 'arrow-tap', 'flag-explorer', 'archery', 'baby-dragon']);
  let _timers = [];
  function trackTimeout(fn, ms) {
    const id = setTimeout(() => { _timers = _timers.filter((x) => x !== id); fn(); }, ms);
    _timers.push(id);
    return id;
  }
  function clearAllTimers() {
    _timers.forEach((id) => clearTimeout(id));
    _timers = [];
  }

  const FriendRooms = {
    code: '',
    gameId: '',
    role: 'host', // host | guest
    status: '',
    hostUid: '',
    guestUid: '',
    unsub: null,
    onRemoteState: null,

    genCode() {
      return String(1000 + Math.floor(Math.random() * 9000));
    },

    sanitizeCode(input) {
      return String(input || '').replace(/[^A-Za-z0-9]/g, '').toUpperCase().slice(0, 6);
    },

    isValidCode(code) {
      return VALID_ROOM_RE.test(String(code || ''));
    },

    myUid() {
      const fb = root.FirebaseBackend;
      return (fb && fb.uid) ? String(fb.uid) : this.role;
    },

    playerIndex() {
      return this.role === 'guest' ? 1 : 0;
    },

    playerLabel() {
      return this.role === 'guest' ? 'P2' : 'P1';
    },

    isMyTurn(turnIdx) {
      if (!this.code) return true;
      const t = Number(turnIdx) || 0;
      return this.role === 'guest' ? t % 2 === 1 : t % 2 === 0;
    },

    roomTurnBanner(turnIdx) {
      if (!this.code) return '';
      if (this.isMyTurn(turnIdx)) {
        return `<div class="text-center text-[10px] font-black text-emerald-200 bg-emerald-500/20 border border-emerald-300/45 rounded-xl py-0.5 px-2 shrink-0">🟢 আপনার চাল (${this.playerLabel()})!</div>`;
      }
      return `<div class="text-center text-[10px] font-black text-rose-200 bg-rose-500/20 border border-rose-300/45 rounded-xl py-0.5 px-2 shrink-0">⏳ প্রতিপক্ষের চাল চলছে...</div>`;
    },

    leave() {
      if (typeof this.unsub === 'function') {
        try { this.unsub(); } catch (e) {}
      }
      if (root.RoomVoiceChat && root.RoomVoiceChat.leave) {
        try { root.RoomVoiceChat.leave(true); } catch (e) {}
      }
      this.unsub = null;
      this.code = '';
      this.status = '';
      this.hostUid = '';
      this.guestUid = '';
      this.onRemoteState = null;
    },

    create(gameId, initialState, onUpdate) {
      if (!ALLOWED_GAMES.has(gameId)) return '';
      this.leave();
      this.code = this.genCode();
      this.gameId = gameId;
      this.role = 'host';
      this.hostUid = this.myUid();
      this.guestUid = '';
      this.onRemoteState = onUpdate;
      const now = Date.now();
      const fb = root.FirebaseBackend;
      if (fb && fb.db && typeof fb.db.collection === 'function') {
        try {
          this.status = 'live';
          const ref = fb.db.collection('arcade_rooms').doc(this.code);
          const payload = JSON.stringify(initialState).slice(0, 16000);
          ref.set({
            gameId,
            hostUid: this.hostUid,
            guestUid: '',
            stateJson: payload,
            updatedBy: this.hostUid,
            turnOwnerUid: this.hostUid,
            updatedAt: now,
            expiresAt: now + ROOM_TTL_MS
          }).catch(() => {});
          this.unsub = ref.onSnapshot((doc) => {
            if (!doc || !doc.exists) return;
            const d = doc.data() || {};
            if (d.expiresAt && Number(d.expiresAt) < Date.now()) {
              this.leave();
              return;
            }
            if (d.guestUid && !this.guestUid) {
              this.guestUid = String(d.guestUid);
              redrawArcade();
            }
            if (d.updatedBy === this.myUid()) return;
            try {
              const parsed = JSON.parse(d.stateJson || '{}');
              if (this.onRemoteState && parsed && typeof parsed === 'object') this.onRemoteState(parsed);
            } catch (e) {}
          }, () => { this.status = 'local'; });
        } catch (e) { this.status = 'local'; }
      } else {
        this.status = 'local';
      }
      return this.code;
    },

    join(gameId, codeInput, onUpdate) {
      const clean = this.sanitizeCode(codeInput);
      if (!this.isValidCode(clean) || !ALLOWED_GAMES.has(gameId)) return false;
      this.leave();
      this.code = clean;
      this.gameId = gameId;
      this.role = 'guest';
      this.guestUid = this.myUid();
      this.onRemoteState = onUpdate;
      const fb = root.FirebaseBackend;
      if (fb && fb.db && typeof fb.db.collection === 'function') {
        try {
          this.status = 'live';
          const ref = fb.db.collection('arcade_rooms').doc(this.code);
          ref.get().then((snap) => {
            if (!snap || !snap.exists) return;
            const d = snap.data() || {};
            if (d.expiresAt && Number(d.expiresAt) < Date.now()) {
              ref.delete().catch(() => {});
              this.leave();
              if (root.UIRenderer && root.UIRenderer.showToast) root.UIRenderer.showToast('এই রুমের মেয়াদ শেষ হয়ে গেছে!', '⏳');
              return;
            }
            if (d.gameId && d.gameId !== gameId) return;
            this.hostUid = String(d.hostUid || '');
            if (!d.guestUid) {
              ref.set({ guestUid: this.guestUid, updatedAt: Date.now() }, { merge: true }).catch(() => {});
            }
            try {
              const parsed = JSON.parse(d.stateJson || '{}');
              if (this.onRemoteState && parsed && typeof parsed === 'object') this.onRemoteState(parsed);
            } catch (e) {}
          }).catch(() => {});
          this.unsub = ref.onSnapshot((doc) => {
            if (!doc || !doc.exists) return;
            const d = doc.data() || {};
            if (d.expiresAt && Number(d.expiresAt) < Date.now()) { this.leave(); return; }
            if (d.updatedBy === this.myUid()) return;
            try {
              const parsed = JSON.parse(d.stateJson || '{}');
              if (this.onRemoteState && parsed && typeof parsed === 'object') this.onRemoteState(parsed);
            } catch (e) {}
          }, () => { this.status = 'local'; });
        } catch (e) { this.status = 'local'; }
      } else {
        this.status = 'local';
      }
      return true;
    },

    push(stateObj) {
      if (!this.code || !this.isValidCode(this.code) || !ALLOWED_GAMES.has(this.gameId)) return;
      const payload = JSON.stringify(stateObj);
      if (payload.length > 16000) return;
      const now = Date.now();
      const fb = root.FirebaseBackend;
      if (fb && fb.db && typeof fb.db.collection === 'function') {
        try {
          fb.db.collection('arcade_rooms').doc(this.code).set({
            gameId: this.gameId,
            hostUid: this.hostUid || this.myUid(),
            guestUid: this.guestUid || '',
            stateJson: payload,
            updatedBy: this.myUid(),
            updatedAt: now,
            expiresAt: now + ROOM_TTL_MS
          }, { merge: true }).catch(() => {});
        } catch (e) {}
      }
    },

    share(gameTitle, code) {
      const c = this.sanitizeCode(code || this.code);
      if (!c) return;
      const cleanTitle = String(gameTitle || 'Game').replace(/[<>]/g, '');
      const msg = `🎮 আসো "${cleanTitle}" খেলি! আমার ৪-ডিজিট রুম কোড: ${c}\n(Brain Challenge → Friends Room → Join ${c})`;
      if (root.SocialPolish && root.SocialPolish.share) {
        root.SocialPolish.share({ title: `${cleanTitle} Room #${c}`, text: msg });
      } else if (navigator.share) {
        navigator.share({ title: cleanTitle, text: msg }).catch(() => {});
      }
    },

    renderRoomPanel(gameId, gameTitle, createFnName, joinFnName) {
      const g = getLang();
      const inpId = `room-inp-${esc(gameId)}`;
      const safeCreate = String(createFnName || '');
      const safeJoin = String(joinFnName || '');
      const connected = !!(this.code && this.gameId === gameId);
      if (connected) {
        const sideDrawer = (root.RoomVoiceChat && (root.RoomVoiceChat.renderSideDrawer ? root.RoomVoiceChat.renderSideDrawer(this.code) : (root.RoomVoiceChat.renderFloatingBar ? root.RoomVoiceChat.renderFloatingBar(this.code) : ''))) || '';
        return `
          <div class="flex items-center justify-between gap-1.5 rounded-xl px-2.5 py-1 bg-slate-950/80 border border-cyan-400/45 shrink-0">
            <div class="flex items-center gap-1.5 min-w-0 text-[10px] font-black text-cyan-200">
              <span class="w-2 h-2 rounded-full ${this.status === 'live' ? 'bg-emerald-400' : 'bg-sky-400'} shrink-0"></span>
              <span class="truncate">Room: <span class="text-amber-300 font-mono tracking-widest">${esc(this.code)}</span> • P1 vs P2 (${this.playerLabel()})</span>
            </div>
            <div class="flex items-center gap-1 shrink-0">
              <button type="button" onclick="CrystalArcadePlus.FriendRooms.share('${esc(gameTitle)}','${esc(this.code)}')" class="btn-3d px-2 py-0.5 rounded-lg bg-emerald-500 text-slate-950 text-[9.5px] font-black">শেয়ার</button>
              <button type="button" onclick="CrystalArcadePlus.FriendRooms.leave(); CrystalArcadePlus.redrawArcade();" class="btn-3d px-2 py-0.5 rounded-lg bg-rose-500/80 text-white text-[9.5px] font-black">✕</button>
            </div>
          </div>
          ${sideDrawer}
        `;
      }
      return `
        <div class="rounded-2xl p-2 bg-slate-950/75 border border-cyan-400/40 space-y-1.5 shrink-0">
          <div class="flex items-center gap-1.5">
            <button type="button" onclick="${esc(safeCreate)}" class="btn-3d px-2.5 py-1 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-950 text-[10px] font-black shrink-0">+ রুম তৈরি</button>
            <input id="${inpId}" type="text" maxlength="6" placeholder="4-digit code" class="flex-1 min-w-0 rounded-xl bg-slate-900 border border-white/25 px-2 py-1 text-[11px] font-mono uppercase text-white text-center tracking-widest" style="user-select:text;-webkit-user-select:text;" />
            <button type="button" onclick="${esc(safeJoin)}(document.getElementById('${inpId}').value)" class="btn-3d px-2.5 py-1 rounded-xl bg-fuchsia-500 text-white text-[10px] font-black shrink-0">Join</button>
          </div>
          <div class="text-[9px] text-slate-300 text-center">${g === 'bn' ? '🌐 বন্ধুদের সাথে ৪-ডিজিট রুম কোডে লাইভ খেলুন' : '🌐 Play live with a 4-digit room code'}</div>
          ${root.FriendsDrawer && typeof root.FriendsDrawer.renderInlineOnlineBar === 'function' ? root.FriendsDrawer.renderInlineOnlineBar(gameId) : ''}
        </div>
      `;
    }
  };

  function redrawArcade() {
    if (root.UIRenderer && root.Router && root.Router.currentScreen === 'arcade-play') {
      root.UIRenderer.renderScreen('arcade-play');
    }
  }

  const GAME_RULES = {
    carrom: {
      title: 'ক্যারাম বোর্ডের আসল নিয়মাবলি',
      lines: [
        '• ক্লাসিক সাদা-কালো মোড: P1 শুধুমাত্র সাদা কয়েন এবং P2/AI শুধুমাত্র কালো কয়েন ফেলবে।',
        '• কুইন (লাল রানী): রানী ফেলার পরের চালেই নিজের একটি কয়েন ফেলে কভার করতে হবে (+৫০), না হলে রানী বোর্ডের মাঝে ফিরে যাবে।',
        '• ফাউল পেনাল্টি: স্ট্রাইকার পকেটে পড়ে গেলে ১টি নিজের কয়েন ফেরত অথবা ১০ পয়েন্ট কাটা যাবে ও চাল বদলাবে।',
        '• সঠিক কয়েন পকেটে ফেললে আপনি আবার চাল ("আবার আপনার চাল!") পাবেন।'
      ]
    },
    snakes: {
      title: 'সাপ-লুডোর আসল নিয়মাবলি',
      lines: [
        '• ১ থেকে ১০০ পর্যন্ত ধাপে ধাপে এগোতে হবে; যে আগে ১০০ নম্বরে পৌঁছাবে সে বিজয়ী।',
        '• মইয়ের নিচে পৌঁছালে উপরে উঠে যাবে; সাপের মুখে পড়লে লেজে নেমে আসবে।',
        '• ডাইসে ৬ পড়লে বোনাস রোল পাওয়া যায়। ১০০ পার করতে হলে ঠিক প্রয়োজনীয় সংখ্যাই পড়তে হবে।'
      ]
    },
    ludo: {
      title: '৪-প্লেয়ার লুডোর আসল নিয়মাবলি',
      lines: [
        '• ঘর থেকে গুটি বের করতে ডাইসে ৬ পড়তে হবে।',
        '• ৬ পড়লে বা অন্যের গুটি কাটলে অতিরিক্ত ১টি চাল পাওয়া যাবে।',
        '• তারকা (★) চিহ্নিত নিরাপদ ঘরে কোনো গুটি কাটা যায় না।',
        '• ৪টি গুটিই প্রথমে কেন্দ্রে (হোম) পৌঁছাতে পারলে বিজয়ী!'
      ]
    },
    chess: {
      title: 'দাবার আসল নিয়মাবলি',
      lines: [
        '• প্রতিটি চাল বৈধ (Legal) হতে হবে; রাজাকে চেক থেকে বাঁচানো বাধ্যতামূলক।',
        '• সৈন্য (Pawn) শেষ সারিতে পৌঁছালে রানী (Queen)-তে উন্নীত হয়।',
        '• প্রতিপক্ষের রাজাকে চেকমেট করলে জয়; কোনো চাল না থেকে চেক না থাকলে স্টেলমেট (ড্র)।'
      ]
    }
  };

  function showRules(gameKey) {
    const r = GAME_RULES[gameKey];
    if (!r || typeof document === 'undefined') return;
    let host = document.getElementById('cap-rules-modal');
    if (!host) {
      host = document.createElement('div');
      host.id = 'cap-rules-modal';
      document.body.appendChild(host);
    }
    host.innerHTML = `
      <div class="fixed inset-0 z-[98] flex items-center justify-center p-4" onclick="if(event.target===this)CrystalArcadePlus.closeRules()" style="background:rgba(4,2,18,0.8);backdrop-filter:blur(6px);">
        <div class="w-full max-w-[360px] rounded-3xl bg-[#110a2a] border-2 border-amber-300/55 p-4 space-y-3 shadow-2xl">
          <div class="flex items-center justify-between gap-2">
            <div class="font-display font-black text-sm text-amber-200">📖 ${esc(r.title)}</div>
            <button type="button" onclick="CrystalArcadePlus.closeRules()" class="w-8 h-8 rounded-xl bg-white/10 text-white font-black">✕</button>
          </div>
          <div class="space-y-2 text-xs text-slate-100 leading-relaxed">
            ${r.lines.map((ln) => `<div class="rounded-xl bg-slate-950/60 border border-white/10 p-2">${esc(ln)}</div>`).join('')}
          </div>
          <button type="button" onclick="CrystalArcadePlus.closeRules()" class="btn-3d btn-3d-gold w-full py-2 rounded-xl font-black text-xs text-slate-950">বুঝেছি</button>
        </div>
      </div>`;
  }
  function closeRules() {
    const host = typeof document !== 'undefined' && document.getElementById('cap-rules-modal');
    if (host) host.innerHTML = '';
  }

  function gameTopBar(icon, title, lv, rightHtml = '') {
    return `
      <header class="flex items-center justify-between gap-2 px-3 pt-3 pb-2 shrink-0 bg-slate-950/70 backdrop-blur-md border-b border-white/10">
        <div class="flex items-center gap-1.5 shrink-0">
          <button type="button" onclick="CrystalArcadePlus.cleanup(); if(window.SoundManager)SoundManager.click(); ArcadeGames.openHub()" class="btn-3d w-9 h-9 rounded-xl glass-card flex items-center justify-center text-white text-base">←</button>
          <button type="button" onclick="CrystalArcadePlus.cleanup(); if(window.SoundManager)SoundManager.click(); Router.navigate('home')" class="btn-3d w-9 h-9 rounded-xl glass-card flex items-center justify-center text-white text-sm">🏠</button>
        </div>
        <div class="min-w-0 text-center flex-1">
          <h1 class="font-display font-black text-[13px] text-white truncate">${icon} ${esc(title)}</h1>
          <div class="text-[10px] font-bold text-amber-300 tabular-nums">Lv ${lv}</div>
        </div>
        <div class="shrink-0">${rightHtml}</div>
      </header>
    `;
  }

  /* ==========================================================================
   * 1. CRYSTAL-GLASS WATER COLOR SORT PUZZLE
   * ========================================================================== */
  const WS_COLORS = [
    { id: 0, main: '#06b6d4', hi: '#67e8f9', deep: '#0e7490', glow: 'rgba(34,211,238,0.65)' }, // Cyan
    { id: 1, main: '#ec4899', hi: '#f9a8d4', deep: '#9d174d', glow: 'rgba(236,72,153,0.65)' }, // Pink
    { id: 2, main: '#f59e0b', hi: '#fde68a', deep: '#b45309', glow: 'rgba(251,191,36,0.65)' }, // Gold
    { id: 3, main: '#10b981', hi: '#6ee7b7', deep: '#047857', glow: 'rgba(16,185,129,0.65)' }, // Emerald
    { id: 4, main: '#8b5cf6', hi: '#ddd6fe', deep: '#5b21b6', glow: 'rgba(139,92,246,0.65)' }, // Violet
    { id: 5, main: '#ef4444', hi: '#fca5a5', deep: '#991b1b', glow: 'rgba(239,68,68,0.65)' },  // Ruby
    { id: 6, main: '#3b82f6', hi: '#93c5fd', deep: '#1d4ed8', glow: 'rgba(59,130,246,0.65)' }, // Sapphire
    { id: 7, main: '#f97316', hi: '#fdba74', deep: '#c2410c', glow: 'rgba(249,115,22,0.65)' }  // Tangerine
  ];

  const BN_LETTERS = ['অ','আ','ই','ঈ','উ','ঊ','ঋ','এ','ঐ','ও','ঔ','ক','খ','গ','ঘ','ঙ','চ','ছ','জ','ঝ','ঞ','ট','ঠ','ড','ঢ','ণ','ত','থ','দ','ধ','ন','প','ফ','ব','ভ','ম','য','র','ল','শ','ষ','স','হ','ড়','ঢ়','য়','ৎ','ং','ঃ','ঁ'];
  const EN_LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
  const HI_LETTERS = ['अ','आ','इ','ई','उ','ऊ','ऋ','ए','ऐ','ओ','औ','अं','अः','क','ख','ग','घ','ङ','च','छ','ज','झ','ञ','ट','ठ','ड','ढ','ण','त','थ','द','ध','न','प','फ','ब','भ','म','य','र','ल','व','श','ष','स','ह','क्ष','त्र','ज्ञ'];

  const WS_EDU_MODES = {
    alphabet: {
      label: '🔤 বর্ণ সর্ট (BN/EN/HI)',
      groups: [
        ...BN_LETTERS.map((ch) => ({ labels: [ch, ch, ch, ch], say: ch, lang: 'bn-IN' })),
        ...EN_LETTERS.map((ch) => ({ labels: [ch, ch.toLowerCase(), ch, ch.toLowerCase()], say: `${ch} ${ch.toLowerCase()}`, lang: 'en-IN' })),
        ...HI_LETTERS.map((ch) => ({ labels: [ch, ch, ch, ch], say: ch, lang: 'hi-IN' }))
      ]
    },
    math: {
      label: '🔢 সংখ্যা ও অঙ্ক',
      groups: [
        { labels: ['2+3','5','1+4','5'], say: 'পাঁচ', lang: 'bn-IN' },
        { labels: ['3+3','6','4+2','6'], say: 'ছয়', lang: 'bn-IN' },
        { labels: ['5+2','7','3+4','7'], say: 'সাত', lang: 'bn-IN' },
        { labels: ['4+4','8','6+2','8'], say: 'আট', lang: 'bn-IN' },
        { labels: ['5+4','9','6+3','9'], say: 'নয়', lang: 'bn-IN' },
        { labels: ['5+5','10','7+3','10'], say: 'দশ', lang: 'bn-IN' },
        { labels: ['2+1','3','4-1','3'], say: 'তিন', lang: 'bn-IN' },
        { labels: ['2+2','4','6-2','4'], say: 'চার', lang: 'bn-IN' },
        { labels: ['6+5','11','8+3','11'], say: 'এগারো', lang: 'bn-IN' },
        { labels: ['6+6','12','9+3','12'], say: 'বারো', lang: 'bn-IN' },
        { labels: ['3×5','15','10+5','15'], say: 'পনেরো', lang: 'bn-IN' },
        { labels: ['4×5','20','12+8','20'], say: 'বিশ', lang: 'bn-IN' }
      ]
    },
    word: {
      label: '📝 শব্দ গঠন (Word)',
      groups: [
        { labels: ['আ','ম','=','আম'], say: 'আ যোগ ম সমান আম', word: 'আম (Mango)', wiki: 'Mango', lang: 'bn-IN' },
        { labels: ['ক','ল','ম','কলম'], say: 'ক ল ম কলম', word: 'কলম (Pen)', wiki: 'Pen', lang: 'bn-IN' },
        { labels: ['C','A','T','CAT'], say: 'C A T, Cat', word: 'CAT (বিড়াল)', wiki: 'Cat', lang: 'en-IN' },
        { labels: ['A','P','L','E'], say: 'A P P L E, Apple', word: 'APPLE (আপেল)', wiki: 'Apple', lang: 'en-IN' },
        { labels: ['क','म','ल','कमल'], say: 'क म ल कमल', word: 'कमल (Lotus)', wiki: 'Nelumbo_nucifera', lang: 'hi-IN' },
        { labels: ['S','T','A','R'], say: 'S T A R, Star', word: 'STAR (তারা)', wiki: 'Star', lang: 'en-IN' },
        { labels: ['B','O','O','K'], say: 'B O O K, Book', word: 'BOOK (বই)', wiki: 'Book', lang: 'en-IN' },
        { labels: ['T','R','E','E'], say: 'T R E E, Tree', word: 'TREE (গাছ)', wiki: 'Tree', lang: 'en-IN' },
        { labels: ['ফ','ু','ল','ফুল'], say: 'ফ ফুল', word: 'ফুল (Flower)', wiki: 'Flower', lang: 'bn-IN' },
        { labels: ['B','I','R','D'], say: 'B I R D, Bird', word: 'BIRD (পাখি)', wiki: 'Bird', lang: 'en-IN' },
        { labels: ['জ','ল','=','জল'], say: 'জ ল জল', word: 'জল (Water)', wiki: 'Water', lang: 'bn-IN' },
        { labels: ['F','I','S','H'], say: 'F I S H, Fish', word: 'FISH (মাছ)', wiki: 'Fish', lang: 'en-IN' }
      ]
    },
    mixed: {
      label: '✨ মিশ্র (BN·EN·HI)',
      groups: [
        { labels: ['অ','অ','অ','অ'], say: 'অ', lang: 'bn-IN' },
        { labels: ['A','a','A','a'], say: 'A', lang: 'en-IN' },
        { labels: ['क','क','क','क'], say: 'क', lang: 'hi-IN' },
        { labels: ['2+3','5','1+4','5'], say: 'পাঁচ', lang: 'bn-IN' },
        { labels: ['★','★','★','★'], say: 'তারা', lang: 'bn-IN' },
        { labels: ['C','A','T','CAT'], say: 'Cat', word: 'CAT (বিড়াল)', wiki: 'Cat', lang: 'en-IN' },
        { labels: ['ক','ক','ক','ক'], say: 'ক', lang: 'bn-IN' },
        { labels: ['3+3','6','4+2','6'], say: 'ছয়', lang: 'bn-IN' },
        { labels: ['♥','♥','♥','♥'], say: 'হৃদয়', lang: 'bn-IN' },
        { labels: ['ग','ग','ग','ग'], say: 'ग', lang: 'hi-IN' },
        { labels: ['M','m','M','m'], say: 'M', lang: 'en-IN' },
        { labels: ['◆','◆','◆','◆'], say: 'হীরা', lang: 'bn-IN' }
      ]
    }
  };

  let _ws = {
    mode: 'solo', // solo | ai | 2p | room
    eduMode: 'alphabet', // alphabet | math | word | mixed
    diff: 'easy', // easy | medium | hard
    soundOn: true,
    tubes: [],
    initialTubes: [],
    slotLabels: {},
    cap: 4,
    sel: -1,
    moves: 0,
    turn: 0, // for 2p
    status: 'play',
    extraAdded: false,
    pourAnim: null, // { from, to, colorId, count, startTs, dur }
    notes: [],
    bubbles: Array.from({ length: 22 }, () => ({ t: Math.random(), x: Math.random(), y: Math.random(), r: 1 + Math.random() * 2.2, s: 0.12 + Math.random() * 0.25 })),
    hintPair: null,
    raf: null,
    tubeRects: []
  };

  function wsClone(tubes) { return tubes.map((t) => t.slice()); }

  function wsIsTubeComplete(tube, cap = 4) {
    return Array.isArray(tube) && tube.length === cap && tube.every((c) => c === tube[0]);
  }

  function wsIsSolved(tubes, cap = 4) {
    return tubes.every((t) => t.length === 0 || wsIsTubeComplete(t, cap));
  }

  function wsCanPour(tubes, from, to, cap = 4) {
    if (_ws.status !== 'play') return 0;
    if (from === to || from < 0 || to < 0 || from >= tubes.length || to >= tubes.length) return 0;
    const s = tubes[from], d = tubes[to];
    // Lock completed tubes so they can never be tapped or poured into/out of
    if (wsIsTubeComplete(s, cap) || wsIsTubeComplete(d, cap)) return 0;
    if (!s.length || d.length >= cap) return 0;
    const col = s[s.length - 1];
    if (d.length && d[d.length - 1] !== col) return 0;
    let run = 0;
    for (let i = s.length - 1; i >= 0 && s[i] === col; i--) run++;
    if (d.length === 0 && run === s.length) return 0;
    return Math.min(run, cap - d.length);
  }

  function wsTubeTargetForLevel(diff, lv) {
    // Dynamic 4–10 tubes across levels so every level feels fresh
    const level = Math.max(1, Number(lv) || 1);
    let totalTubes;
    if (level === 1) totalTubes = 4;
    else if (level === 2) totalTubes = 5;
    else if (level === 3) totalTubes = 6;
    else if (level === 4) totalTubes = 7;
    else if (level <= 6) totalTubes = 8;
    else if (level <= 8) totalTubes = 9;
    else totalTubes = 10;
    if (diff === 'hard') totalTubes = Math.min(10, totalTubes + 1);
    else if (diff === 'easy' && level <= 2) totalTubes = 4;
    const empties = totalTubes >= 9 ? 2 : 1;
    const nCol = Math.max(2, Math.min(WS_COLORS.length, totalTubes - empties));
    const finalEmpties = totalTubes - nCol;
    return { nCol, empties: finalEmpties, totalTubes };
  }

  function wsSeedHash(str) {
    let h = 2166136261 >>> 0;
    const s = String(str || '1');
    for (let i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  function wsMulberry32(seed) {
    let a = seed >>> 0;
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function wsGetGroupForColor(colId, eduMode, level) {
    const modeDef = WS_EDU_MODES[eduMode || _ws.eduMode] || WS_EDU_MODES.alphabet;
    const lv = Math.max(1, Number(level != null ? level : (_ws.level || getLv('water-sort'))));
    const len = modeDef.groups.length;
    if (!len) return null;
    if ((eduMode || _ws.eduMode) === 'alphabet') {
      // Rotate smoothly through BN, EN, and HI pools as levels advance
      const offset = ((lv - 1) * 3) % len;
      return modeDef.groups[(colId + offset) % len];
    }
    const offset = ((lv - 1) * 2) % len;
    return modeDef.groups[(colId + offset) % len];
  }

  function wsGenerate(diff, level, eduMode) {
    const lv = Math.max(1, Number(level) || getLv('water-sort'));
    const em = eduMode || _ws.eduMode || 'alphabet';
    const cfg = wsTubeTargetForLevel(diff, lv);
    const nCol = cfg.nCol;
    const empties = cfg.empties;
    const cap = 4;
    const rng = wsMulberry32(wsSeedHash(`${lv}|${em}|${diff}`));
    // Build a deterministic solvable shuffle (also guarantees distinct layout per level)
    let pool = [];
    for (let c = 0; c < nCol; c++) for (let k = 0; k < cap; k++) pool.push(c);
    for (let pass = 0; pass < 4; pass++) {
      for (let i = pool.length - 1; i > 0; i--) {
        const j = Math.floor(rng() * (i + 1));
        const tmp = pool[i]; pool[i] = pool[j]; pool[j] = tmp;
      }
    }
    const tubes = [];
    for (let c = 0; c < nCol; c++) tubes.push(pool.slice(c * cap, (c + 1) * cap));
    for (let e = 0; e < empties; e++) tubes.push([]);
    if (wsIsSolved(tubes, cap) && tubes.length >= 2 && tubes[0].length && tubes[1].length) {
      const a = tubes[0].pop(); tubes[0].push(tubes[1].pop()); tubes[1].push(a);
    }
    return tubes;
  }

  function initWaterSort(resetDiff) {
    if (resetDiff) _ws.diff = resetDiff;
    if (_ws.raf) { cancelAnimationFrame(_ws.raf); _ws.raf = null; }
    _ws.level = getLv('water-sort');
    _ws.tubes = wsGenerate(_ws.diff, _ws.level, _ws.eduMode);
    _ws.initialTubes = wsClone(_ws.tubes);
    _ws.sel = -1;
    _ws.moves = 0;
    _ws.turn = 0;
    _ws.status = 'play';
    _ws.extraAdded = false;
    _ws.pourAnim = null;
    _ws.notes = [];
    _ws.hintPair = null;
    CrystalAudio.enabled = _ws.soundOn;
  }

  function wsRestart() {
    _ws.tubes = wsClone(_ws.initialTubes);
    _ws.sel = -1;
    _ws.moves = 0;
    _ws.status = 'play';
    _ws.pourAnim = null;
    _ws.hintPair = null;
    if (_ws.soundOn) CrystalAudio.tapTung(0.95);
    wsDrawLoopStart();
    redrawArcade();
  }

  function wsToggleSound() {
    _ws.soundOn = !_ws.soundOn;
    CrystalAudio.enabled = _ws.soundOn;
    if (_ws.soundOn) CrystalAudio.tapTung(1.15);
    redrawArcade();
  }

  function wsSetMode(m) {
    _ws.mode = m;
    if (m !== 'room') FriendRooms.leave();
    initWaterSort();
    redrawArcade();
  }

  function wsSetDiff(d) {
    initWaterSort(d);
    if (_ws.soundOn) CrystalAudio.tapTung(1.05);
    redrawArcade();
  }

  function wsSetEduMode(em) {
    if (!WS_EDU_MODES[em]) return;
    _ws.eduMode = em;
    initWaterSort();
    if (_ws.soundOn) CrystalAudio.tapTung(1.08);
    redrawArcade();
  }

  function wsAddExtraTube() {
    if (_ws.status !== 'play' || _ws.extraAdded || _ws.tubes.length >= 12) return;
    _ws.tubes.push([]);
    _ws.extraAdded = true;
    if (_ws.soundOn) CrystalAudio.tapTung(1.3);
    if (root.UIRenderer && root.UIRenderer.showToast) {
      root.UIRenderer.showToast('🧪 নতুন ক্রিস্টাল টিউব যোগ হয়েছে!', '✨', 'border-cyan-300');
    }
    wsDrawLoopStart();
    redrawArcade();
  }

  function wsFindHint() {
    let best = null;
    for (let i = 0; i < _ws.tubes.length; i++) {
      for (let j = 0; j < _ws.tubes.length; j++) {
        const cnt = wsCanPour(_ws.tubes, i, j, _ws.cap);
        if (cnt > 0) {
          const d = _ws.tubes[j];
          const score = (d.length > 0 ? 10 : 1) + cnt * 2;
          if (!best || score > best.score) best = { from: i, to: j, score };
        }
      }
    }
    return best;
  }

  function wsHint() {
    if (_ws.status !== 'play') return;
    const h = wsFindHint();
    if (!h) {
      if (root.UIRenderer && root.UIRenderer.showToast) root.UIRenderer.showToast('💡 আর চাল নেই — "নতুন টিউব" নাও বা আবার শুরু করো!', '🧪');
      return;
    }
    _ws.hintPair = [h.from, h.to];
    _ws.sel = h.from;
    if (_ws.soundOn) CrystalAudio.tapTung(1.22);
    wsDrawLoopStart();
  }

  function wsSpeakGroupDone(colId) {
    const grp = wsGetGroupForColor(colId, _ws.eduMode, _ws.level);
    if (!grp || !grp.say) return;
    const ttsLang = grp.lang || 'bn-IN';
    const phrase = grp.word ? `${grp.say}!` : `${grp.say} সম্পূর্ণ হয়েছে`;
    if (root.NaturalVoiceEngine && root.NaturalVoiceEngine.speak) {
      root.NaturalVoiceEngine.speak(phrase, ttsLang, { force: true, mode: 'rhyme' });
    } else if (root.VoiceEngine && root.VoiceEngine.speak) {
      root.VoiceEngine.speak(phrase, ttsLang, { force: true, chime: false });
    }
    if (grp.word && root.UIRenderer && root.UIRenderer.showToast) {
      root.UIRenderer.showToast(`✨ ${grp.word}`, '📸', 'border-amber-300');
    }
    if (grp.wiki && typeof fetch === 'function' && (typeof navigator === 'undefined' || navigator.onLine !== false)) {
      fetch(`https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(grp.wiki)}`)
        .then((r) => r.ok ? r.json() : null)
        .then((d) => {
          const url = d && d.thumbnail && d.thumbnail.source;
          if (!url || !/^https:\/\//i.test(url)) return;
          if (root.UIRenderer && root.UIRenderer.showModal) {
            root.UIRenderer.showModal(`
              <div class="text-center space-y-2">
                <img src="${esc(url)}" alt="${esc(grp.word)}" class="w-36 h-36 mx-auto rounded-2xl object-cover border-2 border-amber-300 shadow-lg" />
                <div class="font-display font-black text-base text-amber-200">${esc(grp.word)}</div>
                <button type="button" onclick="UIRenderer.closeModal()" class="btn-3d btn-3d-gold px-5 py-2 rounded-xl text-xs font-black text-slate-950">চালিয়ে যাও ✓</button>
              </div>
            `);
          }
        }).catch(() => {});
    }
  }

  function wsExecutePour(from, to) {
    if (_ws.status !== 'play') return false;
    const cnt = wsCanPour(_ws.tubes, from, to, _ws.cap);
    if (!cnt) return false;
    const s = _ws.tubes[from];
    const d = _ws.tubes[to];
    const colId = s[s.length - 1];
    const fillStart = d.length / _ws.cap;
    const fillEnd = (d.length + cnt) / _ws.cap;
    const dur = 540;

    _ws.sel = -1;
    _ws.hintPair = null;
    _ws.pourAnim = { from, to, colorId: colId, count: cnt, startTs: performance.now(), dur, applied: false };

    const toRect = _ws.tubeRects[to] || { cx: 170, y: 120 };
    for (let k = 0; k < 5; k++) {
      _ws.notes.push({
        x: toRect.cx + (Math.random() - 0.5) * 28,
        y: toRect.y + 8 + Math.random() * 14,
        vx: (Math.random() - 0.5) * 18,
        vy: -34 - Math.random() * 24,
        glyph: k % 2 === 0 ? '♪' : '♫',
        color: WS_COLORS[colId % WS_COLORS.length].hi,
        born: performance.now() + k * 70,
        life: 950
      });
    }

    if (_ws.soundOn) CrystalAudio.playWaterPour(fillStart, fillEnd, dur / 1000);
    trackTimeout(() => {
      for (let i = 0; i < cnt; i++) d.push(s.pop());
      _ws.moves += 1;
      _ws.turn = 1 - _ws.turn;
      if (_ws.pourAnim) _ws.pourAnim.applied = true;

      if (wsIsTubeComplete(d, _ws.cap)) {
        if (_ws.soundOn) CrystalAudio.playCrystalArpeggio();
        wsSpeakGroupDone(d[0]);
      }
      if (wsIsSolved(_ws.tubes, _ws.cap)) {
        _ws.status = 'win';
        _ws.sel = -1;
        _ws.hintPair = null;
        if (_ws.soundOn) CrystalAudio.playCrystalArpeggio();
        rewardGameWin('water-sort', 3, 30);
      }
      if (_ws.mode === 'room') FriendRooms.push({ tubes: _ws.tubes, moves: _ws.moves, turn: _ws.turn });
      redrawArcade();
      wsDrawLoopStart();
      if (_ws.status === 'play' && _ws.mode === 'ai' && _ws.turn === 1) {
        trackTimeout(() => {
          if (_ws.status !== 'play' || _ws.pourAnim) return;
          const aiMove = wsFindHint();
          if (aiMove) wsExecutePour(aiMove.from, aiMove.to);
        }, 420);
      }
    }, Math.round(dur * 0.72));

    trackTimeout(() => { _ws.pourAnim = null; wsDrawLoopStart(); }, dur + 80);
    wsDrawLoopStart();
    return true;
  }

  function wsTapTube(idx) {
    if (_ws.status !== 'play' || _ws.pourAnim) return;
    if (idx < 0 || idx >= _ws.tubes.length) return;
    // Locked completed tubes cannot be tapped at all
    if (wsIsTubeComplete(_ws.tubes[idx], _ws.cap)) return;
    if (_ws.sel === -1) {
      if (!_ws.tubes[idx].length) return;
      _ws.sel = idx;
      if (_ws.soundOn) CrystalAudio.tapTung(0.95 + idx * 0.05);
      wsDrawLoopStart();
      return;
    }
    if (_ws.sel === idx) {
      _ws.sel = -1;
      if (_ws.soundOn) CrystalAudio.tapTung(0.82);
      wsDrawLoopStart();
      return;
    }
    if (wsCanPour(_ws.tubes, _ws.sel, idx, _ws.cap) > 0) {
      wsExecutePour(_ws.sel, idx);
    } else {
      if (_ws.tubes[idx].length && !wsIsTubeComplete(_ws.tubes[idx], _ws.cap)) {
        _ws.sel = idx;
        if (_ws.soundOn) CrystalAudio.tapTung(0.95 + idx * 0.05);
      } else {
        _ws.sel = -1;
      }
      wsDrawLoopStart();
    }
  }

  function drawRoundedTube(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x, y + h - r);
    ctx.arcTo(x, y + h, x + r, y + h, r);
    ctx.lineTo(x + w - r, y + h);
    ctx.arcTo(x + w, y + h, x + w, y + h - r, r);
    ctx.lineTo(x + w, y);
    ctx.closePath();
  }

  function drawWaterSortFrame() {
    if (typeof document !== 'undefined' && document.hidden) { _ws.raf = null; return; }
    const canvas = document.getElementById('ws-canvas');
    if (!canvas || !canvas.isConnected) { _ws.raf = null; return; }
    const dpr = Math.min(2, root.devicePixelRatio || 1);
    const W = Math.max(300, canvas.clientWidth || 330);
    const H = 310;
    if (canvas.width !== Math.round(W * dpr) || canvas.height !== Math.round(H * dpr)) {
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
    }
    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const now = performance.now();

    // Sleek dark obsidian neon studio background matching Neon Tic-Tac-Toe
    const bg = ctx.createRadialGradient(W * 0.5, H * 0.35, 16, W * 0.5, H * 0.5, W * 0.78);
    bg.addColorStop(0, '#1e1b4b');
    bg.addColorStop(0.55, '#0b1026');
    bg.addColorStop(1, '#05040f');
    ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);

    // Subtle ambient bokeh sparkles
    for (let i = 0; i < 6; i++) {
      const bx = (Math.sin(now * 0.0004 + i * 2.1) * 0.4 + 0.5) * W;
      const by = (Math.cos(now * 0.0003 + i * 1.4) * 0.32 + 0.45) * H;
      const rg = ctx.createRadialGradient(bx, by, 2, bx, by, 54);
      rg.addColorStop(0, i % 2 === 0 ? 'rgba(34,211,238,0.11)' : 'rgba(236,72,153,0.10)');
      rg.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = rg; ctx.fillRect(0, 0, W, H);
    }

    const total = _ws.tubes.length;
    const cols = total <= 5 ? total : Math.ceil(total / 2);
    const rows = total <= 5 ? 1 : 2;
    const tubeW = Math.min(48, Math.floor((W - 44 - (cols - 1) * 14) / cols));
    const tubeH = rows === 1 ? 168 : 112;
    const gapX = Math.max(10, Math.min(20, Math.floor((W - 36 - cols * tubeW) / Math.max(1, cols - 1))));
    const rackPad = 14;

    _ws.tubeRects = [];
    for (let r = 0; r < rows; r++) {
      const startIdx = r * cols;
      const rowCount = Math.min(cols, total - startIdx);
      const rowW = rowCount * tubeW + (rowCount - 1) * gapX;
      const x0 = (W - rowW) / 2;
      const y0 = rows === 1 ? 82 : (r === 0 ? 32 : 168);

      // Translucent crystal glass rack shelf
      const shelfY = y0 + tubeH - 2;
      ctx.save();
      const sg = ctx.createLinearGradient(0, shelfY, 0, shelfY + 14);
      sg.addColorStop(0, 'rgba(148,210,255,0.34)');
      sg.addColorStop(1, 'rgba(56,189,248,0.06)');
      ctx.fillStyle = sg;
      ctx.strokeStyle = 'rgba(125,211,252,0.42)';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.roundRect ? ctx.roundRect(x0 - rackPad, shelfY, rowW + rackPad * 2, 12, 6) : ctx.rect(x0 - rackPad, shelfY, rowW + rackPad * 2, 12);
      ctx.fill(); ctx.stroke();
      ctx.restore();

      for (let c = 0; c < rowCount; c++) {
        const i = startIdx + c;
        const tx = x0 + c * (tubeW + gapX);
        const isSel = _ws.sel === i;
        const ty = y0 - (isSel ? 18 : 0);
        _ws.tubeRects[i] = { x: tx, y: ty, w: tubeW, h: tubeH, cx: tx + tubeW / 2 };

        // Exact tilt physics: target right (dest.x > tx) tilts clockwise (+50deg); target left tilts counter-clockwise (-50deg)
        let drawX = tx, drawY = ty, rot = 0;
        if (_ws.pourAnim && _ws.pourAnim.from === i) {
          const p = Math.min(1, (now - _ws.pourAnim.startTs) / _ws.pourAnim.dur);
          const ease = p < 0.25 ? p / 0.25 : p > 0.78 ? (1 - p) / 0.22 : 1;
          const dest = _ws.tubeRects[_ws.pourAnim.to];
          const targetRight = !dest || dest.x > tx;
          const targetX = dest ? dest.x + (targetRight ? -tubeW * 0.65 : tubeW * 0.65) : tx;
          const targetY = dest ? Math.max(16, dest.y - 44) : ty - 24;
          drawX = tx + (targetX - tx) * ease;
          drawY = ty + (targetY - ty) * ease;
          rot = (targetRight ? 1 : -1) * (50 * Math.PI / 180) * ease;
        }

        const tube = _ws.tubes[i] || [];
        const topCol = tube.length ? WS_COLORS[tube[tube.length - 1] % WS_COLORS.length] : null;
        const isHint = _ws.hintPair && (_ws.hintPair[0] === i || _ws.hintPair[1] === i);

        ctx.save();
        ctx.translate(drawX + tubeW / 2, drawY + tubeH / 2);
        ctx.rotate(rot);
        ctx.translate(-tubeW / 2, -tubeH / 2);

        const rad = tubeW / 2 - 2;

        // Luminous colored rim glow under selected / hint / completed tube
        if (isSel || isHint || (tube.length === _ws.cap && tube.every((x) => x === tube[0]))) {
          ctx.shadowColor = isHint ? '#fde047' : (topCol ? topCol.glow : 'rgba(56,189,248,0.8)');
          ctx.shadowBlur = 18;
        }

        // Clip interior of crystal glass tube for layered liquid
        ctx.save();
        drawRoundedTube(ctx, 2, 4, tubeW - 4, tubeH - 6, rad - 2);
        ctx.clip();

        // Dark translucent glass interior
        const gi = ctx.createLinearGradient(0, 0, tubeW, 0);
        gi.addColorStop(0, 'rgba(255,255,255,0.12)');
        gi.addColorStop(0.5, 'rgba(15,23,42,0.38)');
        gi.addColorStop(1, 'rgba(125,211,252,0.16)');
        ctx.fillStyle = gi; ctx.fillRect(0, 0, tubeW, tubeH);

        const segH = (tubeH - 18) / _ws.cap;
        const modeDef = WS_EDU_MODES[_ws.eduMode] || WS_EDU_MODES.alphabet;
        const isLockedTube = wsIsTubeComplete(tube, _ws.cap);
        for (let sIdx = 0; sIdx < tube.length; sIdx++) {
          const colId = tube[sIdx];
          const colObj = WS_COLORS[colId % WS_COLORS.length];
          const ly = tubeH - 3 - (sIdx + 1) * segH;
          const lg = ctx.createLinearGradient(0, ly, tubeW, ly + segH);
          lg.addColorStop(0, colObj.hi);
          lg.addColorStop(0.35, colObj.main);
          lg.addColorStop(1, colObj.deep);
          ctx.fillStyle = lg;
          ctx.fillRect(0, ly, tubeW, segH + 1);

          // Glowing floating educational character / math expression inside each liquid layer
          const grp = wsGetGroupForColor(colId, _ws.eduMode, _ws.level);
          const chLbl = grp ? grp.labels[sIdx % grp.labels.length] : '';
          if (chLbl) {
            ctx.save();
            ctx.font = `900 ${chLbl.length > 2 ? Math.max(9, Math.round(tubeW * 0.24)) : Math.max(12, Math.round(tubeW * 0.34))}px "Hind Siliguri", sans-serif`;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillStyle = 'rgba(15,23,42,0.72)';
            ctx.fillText(chLbl, tubeW / 2 + 0.8, ly + segH / 2 + 1.2);
            ctx.fillStyle = '#ffffff';
            ctx.fillText(chLbl, tubeW / 2, ly + segH / 2 + 0.5);
            ctx.restore();
          }

          // Curved meniscus glossy surface on topmost liquid layer
          if (sIdx === tube.length - 1) {
            const wave = Math.sin(now * 0.005 + i) * 1.4;
            ctx.fillStyle = colObj.hi;
            ctx.beginPath();
            ctx.ellipse(tubeW / 2, ly + 1 + wave * 0.4, tubeW / 2 - 2, 4.2, 0, 0, Math.PI * 2);
            ctx.fill();
          }
        }
        if (isLockedTube) {
          ctx.save();
          ctx.font = 'bold 14px sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText('🔒', tubeW / 2, 16);
          ctx.restore();
        }

        // Subtle rising luminous bubbles inside filled liquid
        if (tube.length) {
          const fillTop = tubeH - 3 - tube.length * segH;
          _ws.bubbles.forEach((b, bi) => {
            if (bi % total !== i) return;
            const prog = ((now * 0.0005 * (1 + b.s) + b.t) % 1);
            const by = tubeH - 8 - prog * Math.max(8, tubeH - 10 - fillTop);
            const bx = 8 + b.x * (tubeW - 16) + Math.sin(now * 0.004 + bi) * 1.5;
            ctx.fillStyle = 'rgba(255,255,255,0.52)';
            ctx.beginPath(); ctx.arc(bx, by, b.r, 0, Math.PI * 2); ctx.fill();
          });
        }
        ctx.restore();

        // Outer crystal glass walls + glossy specular reflection streak
        drawRoundedTube(ctx, 1, 3, tubeW - 2, tubeH - 4, rad);
        ctx.strokeStyle = isHint ? '#fde047' : isSel ? '#67e8f9' : 'rgba(224,242,254,0.68)';
        ctx.lineWidth = isSel || isHint ? 2.6 : 1.7;
        ctx.stroke();

        // Glowing rim ellipse at mouth of glass tube
        ctx.beginPath();
        ctx.ellipse(tubeW / 2, 3.5, tubeW / 2 - 0.5, 4.5, 0, 0, Math.PI * 2);
        ctx.strokeStyle = topCol ? topCol.hi : 'rgba(186,230,253,0.85)';
        ctx.lineWidth = 2;
        ctx.stroke();

        // Specular crystal highlight vertical band
        ctx.fillStyle = 'rgba(255,255,255,0.28)';
        ctx.beginPath();
        ctx.roundRect ? ctx.roundRect(7, 12, 4.2, tubeH - 36, 2) : ctx.rect(7, 12, 4.2, tubeH - 36);
        ctx.fill();

        ctx.restore();
      }
    }

    // Curved luminous pouring liquid stream + miniature soundwave bars!
    if (_ws.pourAnim) {
      const p = Math.min(1, (now - _ws.pourAnim.startTs) / _ws.pourAnim.dur);
      if (p > 0.14 && p < 0.86) {
        const dest = _ws.tubeRects[_ws.pourAnim.to];
        const src = _ws.tubeRects[_ws.pourAnim.from];
        if (dest && src) {
          const colObj = WS_COLORS[_ws.pourAnim.colorId % WS_COLORS.length];
          const sx = dest.cx + (src.x > dest.x ? 12 : -12);
          const sy = Math.max(24, dest.y - 26);
          const fillH = (_ws.tubes[_ws.pourAnim.to].length / _ws.cap) * (dest.h - 20);
          const ey = dest.y + dest.h - 10 - fillH;

          ctx.save();
          ctx.shadowColor = colObj.glow;
          ctx.shadowBlur = 14;
          ctx.strokeStyle = colObj.main;
          ctx.lineWidth = 7;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(sx, sy);
          ctx.quadraticCurveTo(dest.cx, sy + 16, dest.cx, ey);
          ctx.stroke();
          ctx.strokeStyle = colObj.hi;
          ctx.lineWidth = 2.5;
          ctx.stroke();

          // Miniature animated soundwave bars beside stream!
          const bx0 = dest.cx + (src.x > dest.x ? -28 : 18);
          for (let k = 0; k < 4; k++) {
            const bh = 6 + Math.abs(Math.sin(now * 0.018 + k * 1.1)) * 16;
            ctx.fillStyle = '#67e8f9';
            ctx.fillRect(bx0 + k * 4.5, dest.y - 6 - bh / 2, 2.5, bh);
          }
          ctx.restore();
        }
      }
    }

    // Floating glowing musical notes ♪ ♫
    _ws.notes = _ws.notes.filter((n) => now - n.born < n.life);
    _ws.notes.forEach((n) => {
      if (now < n.born) return;
      const age = (now - n.born) / n.life;
      const alpha = Math.max(0, 1 - age);
      const px = n.x + (n.vx * age);
      const py = n.y + (n.vy * age);
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.font = 'bold 17px sans-serif';
      ctx.fillStyle = n.color;
      ctx.shadowColor = n.color;
      ctx.shadowBlur = 10;
      ctx.fillText(n.glyph, px, py);
      ctx.restore();
    });

    // Keep animating smoothly while pouring, floating notes, or bubbles shimmer
    _ws.raf = requestAnimationFrame(drawWaterSortFrame);
  }

  function wsDrawLoopStart() {
    if (_ws.raf) cancelAnimationFrame(_ws.raf);
    _ws.raf = requestAnimationFrame(drawWaterSortFrame);
  }

  function wsHandleCanvasClick(e) {
    const canvas = document.getElementById('ws-canvas');
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const pt = (e.touches && e.touches[0]) || (e.changedTouches && e.changedTouches[0]) || e;
    const x = pt.clientX - rect.left;
    const y = pt.clientY - rect.top;
    for (let i = 0; i < _ws.tubeRects.length; i++) {
      const tr = _ws.tubeRects[i];
      if (!tr) continue;
      if (x >= tr.x - 8 && x <= tr.x + tr.w + 8 && y >= tr.y - 24 && y <= tr.y + tr.h + 12) {
        wsTapTube(i);
        return;
      }
    }
  }

  function wsCreateRoom() {
    const code = FriendRooms.create('water-sort', { tubes: _ws.tubes, moves: _ws.moves, turn: _ws.turn }, (remote) => {
      if (remote && Array.isArray(remote.tubes)) {
        _ws.tubes = remote.tubes;
        _ws.moves = remote.moves || _ws.moves;
        _ws.turn = remote.turn || 0;
        redrawArcade();
        wsDrawLoopStart();
      }
    });
    if (root.UIRenderer && root.UIRenderer.showToast) root.UIRenderer.showToast(`🌐 Room Code: ${code}`, '✨', 'border-cyan-300');
    redrawArcade();
  }
  function wsJoinRoom(code) {
    if (!FriendRooms.join('water-sort', code, (remote) => {
      if (remote && Array.isArray(remote.tubes)) {
        _ws.tubes = remote.tubes;
        _ws.moves = remote.moves || _ws.moves;
        _ws.turn = remote.turn || 0;
        redrawArcade();
        wsDrawLoopStart();
      }
    })) {
      if (root.UIRenderer && root.UIRenderer.showToast) root.UIRenderer.showToast('সঠিক ৬-সংখ্যার কোড লিখুন!', '⚠️');
      return;
    }
    _ws.mode = 'room';
    redrawArcade();
  }

  function renderWaterSort() {
    if (!_ws.tubes.length) initWaterSort();
    setTimeout(wsDrawLoopStart, 40);
    return `
      ${gameTopBar('🧪', 'ওয়াটার কালার সর্ট পাজল', getLv('water-sort'), `<span class="text-xs font-black text-cyan-300 tabular-nums">চাল: ${_ws.moves}</span>`)}
      <div class="flex-1 overflow-y-auto no-scrollbar px-3.5 pb-[86px] pt-2 space-y-2.5">
        <div class="grid grid-cols-3 gap-1.5">
          ${[['ai', '🤖 বনাম AI'], ['2p', '👥 2-প্লেয়ার'], ['room', '🌐 বন্ধুদের সাথে']].map(([k, lbl]) => `
            <button type="button" onclick="CrystalArcadePlus.wsSetMode('${k}')" class="btn-3d py-2 rounded-xl text-[10.5px] font-black border ${_ws.mode === k ? 'bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-950 border-white' : 'glass-card text-white border-white/15'}">${lbl}</button>
          `).join('')}
        </div>

        ${_ws.mode === 'room' ? FriendRooms.renderRoomPanel('water-sort', 'Water Color Sort', 'CrystalArcadePlus.wsCreateRoom()', 'CrystalArcadePlus.wsJoinRoom') : ''}

        <div class="grid grid-cols-2 gap-1.5">
          ${Object.entries(WS_EDU_MODES).map(([k, v]) => `
            <button type="button" onclick="CrystalArcadePlus.wsSetEduMode('${k}')" class="btn-3d py-1.5 rounded-xl text-[10.5px] font-black border ${_ws.eduMode === k ? 'bg-gradient-to-r from-amber-400 to-orange-500 text-slate-950 border-white' : 'glass-card text-amber-100 border-white/15'}">${v.label}</button>
          `).join('')}
        </div>

        <div class="flex items-center justify-between gap-2 flex-wrap">
          <div class="flex gap-1.5">
            ${[['easy', 'সহজ'], ['medium', 'মাঝারি'], ['hard', 'কঠিন']].map(([d, lbl]) => `
              <button type="button" onclick="CrystalArcadePlus.wsSetDiff('${d}')" class="btn-3d px-3 py-1 rounded-full text-[10.5px] font-black border ${_ws.diff === d ? 'bg-amber-400 text-slate-950 border-white' : 'glass-card text-indigo-100 border-white/15'}">${lbl}</button>
            `).join('')}
          </div>
          <button type="button" onclick="CrystalArcadePlus.wsToggleSound()" class="btn-3d px-2.5 py-1 rounded-full text-[10px] font-black border ${_ws.soundOn ? 'bg-emerald-500/25 border-emerald-300 text-emerald-200 shadow-[0_0_12px_rgba(16,185,129,0.4)]' : 'bg-white/5 border-white/15 text-slate-300'}">${_ws.soundOn ? '🔊 জলের মিষ্টি শব্দ চালু' : '🔇 শব্দ বন্ধ'}</button>
        </div>

        <div class="rounded-3xl overflow-hidden border-2 border-cyan-400/50 shadow-[0_0_28px_rgba(34,211,238,0.22)] bg-[#05040f]">
          <canvas id="ws-canvas" onclick="CrystalArcadePlus.wsHandleCanvasClick(event)" class="w-full block cursor-pointer" style="height:310px;"></canvas>
        </div>

        ${_ws.status === 'win' ? `
          <div class="rounded-2xl p-3 bg-emerald-500/20 border-2 border-emerald-300 text-center space-y-2">
            <div class="font-display font-black text-sm text-emerald-200">🎉 অসাধারণ! সব ক্রিস্টাল টিউব সাজানো হয়েছে! (+৩ ⭐)</div>
            <button type="button" onclick="CrystalArcadePlus.initWaterSort(); CrystalArcadePlus.redrawArcade();" class="btn-3d btn-3d-gold w-full py-2.5 rounded-xl font-black text-xs text-slate-950">পরের লেভেল →</button>
          </div>
        ` : ''}

        <div class="grid grid-cols-3 gap-2">
          <button type="button" onclick="CrystalArcadePlus.wsRestart()" class="btn-3d py-2.5 rounded-2xl glass-card border border-white/20 text-[11px] font-black text-white">🔄 আবার শুরু</button>
          <button type="button" ${_ws.status !== 'play' ? 'disabled' : ''} onclick="CrystalArcadePlus.wsHint()" class="btn-3d py-2.5 rounded-2xl bg-amber-400/20 border border-amber-300/60 text-[11px] font-black text-amber-200 ${_ws.status !== 'play' ? 'opacity-40' : ''}">💡 ইঙ্গিত</button>
          <button type="button" ${_ws.extraAdded || _ws.status !== 'play' ? 'disabled' : ''} onclick="CrystalArcadePlus.wsAddExtraTube()" class="btn-3d py-2.5 rounded-2xl bg-cyan-500/20 border border-cyan-300/55 text-[11px] font-black text-cyan-200 ${_ws.extraAdded || _ws.status !== 'play' ? 'opacity-40' : ''}">➕ নতুন টিউব</button>
        </div>
      </div>
    `;
  }

  /* ==========================================================================
   * 2. CLASSIC & JUNIOR CHESS (Dark Marble & Gold/Cyan Neon)
   * ========================================================================== */
  const CHESS_GLYPHS = {
    wp: '♙', wr: '♖', wn: '♘', wb: '♗', wq: '♕', wk: '♔',
    bp: '♟', br: '♜', bn: '♞', bb: '♝', bq: '♛', bk: '♚'
  };
  const PIECE_VAL = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 100 };

  let _ch = {
    mode: 'ai', diff: 'easy', theme: 'ivory', board: [], turn: 'w', sel: -1, legal: [], lastMove: null, status: 'play', msg: '',
    timers: { w: 300, b: 300 }, lastTick: Date.now()
  };

  function chToggleTheme() {
    _ch.theme = _ch.theme === 'ivory' ? 'obsidian' : 'ivory';
    CrystalAudio.tapTung(1.1);
    redrawArcade();
  }

  function initChess() {
    const back = ['r', 'n', 'b', 'q', 'k', 'b', 'n', 'r'];
    const b = Array(64).fill('');
    for (let c = 0; c < 8; c++) {
      b[c] = 'b' + back[c];
      b[8 + c] = 'bp';
      b[48 + c] = 'wp';
      b[56 + c] = 'w' + back[c];
    }
    _ch = {
      mode: _ch.mode || 'ai', diff: _ch.diff || 'easy', theme: _ch.theme || 'ivory',
      board: b, turn: 'w', sel: -1, legal: [], lastMove: null, status: 'play', msg: '',
      timers: { w: 300, b: 300 }, lastTick: Date.now()
    };
  }

  function chMovesFor(b, idx, checkSafety = true) {
    const p = b[idx];
    if (!p) return [];
    const col = p[0], type = p[1];
    const r = Math.floor(idx / 8), c = idx % 8;
    const moves = [];
    const add = (tr, tc) => {
      if (tr < 0 || tr > 7 || tc < 0 || tc > 7) return false;
      const ti = tr * 8 + tc;
      if (b[ti] && b[ti][0] === col) return false;
      moves.push(ti);
      return !b[ti];
    };
    if (type === 'p') {
      const dir = col === 'w' ? -1 : 1;
      const nr = r + dir;
      if (nr >= 0 && nr <= 7 && !b[nr * 8 + c]) {
        moves.push(nr * 8 + c);
        if ((col === 'w' && r === 6) || (col === 'b' && r === 1)) {
          if (!b[(r + dir * 2) * 8 + c]) moves.push((r + dir * 2) * 8 + c);
        }
      }
      [-1, 1].forEach((dc) => {
        const tc = c + dc;
        if (nr >= 0 && nr <= 7 && tc >= 0 && tc <= 7) {
          const ti = nr * 8 + tc;
          if (b[ti] && b[ti][0] !== col) moves.push(ti);
        }
      });
    } else if (type === 'n') {
      [[-2,-1],[-2,1],[-1,-2],[-1,2],[1,-2],[1,2],[2,-1],[2,1]].forEach(([dr,dc]) => add(r+dr, c+dc));
    } else if (type === 'k') {
      for (let dr = -1; dr <= 1; dr++) for (let dc = -1; dc <= 1; dc++) if (dr || dc) add(r+dr, c+dc);
    } else {
      const dirs = [];
      if (type === 'b' || type === 'q') dirs.push([-1,-1],[-1,1],[1,-1],[1,1]);
      if (type === 'r' || type === 'q') dirs.push([-1,0],[1,0],[0,-1],[0,1]);
      dirs.forEach(([dr, dc]) => {
        let tr = r + dr, tc = c + dc;
        while (add(tr, tc)) { tr += dr; tc += dc; }
      });
    }
    if (!checkSafety) return moves;
    return moves.filter((to) => {
      const nb = b.slice();
      nb[to] = nb[idx]; nb[idx] = '';
      return !chInCheck(nb, col);
    });
  }

  function chInCheck(b, col) {
    const kIdx = b.indexOf(col + 'k');
    if (kIdx < 0) return true;
    const opp = col === 'w' ? 'b' : 'w';
    for (let i = 0; i < 64; i++) {
      if (b[i] && b[i][0] === opp) {
        if (chMovesFor(b, i, false).includes(kIdx)) return true;
      }
    }
    return false;
  }

  function chAllMoves(b, col) {
    const out = [];
    for (let i = 0; i < 64; i++) {
      if (b[i] && b[i][0] === col) {
        chMovesFor(b, i, true).forEach((to) => out.push({ from: i, to }));
      }
    }
    return out;
  }

  function chApplyMove(from, to) {
    const p = _ch.board[from];
    _ch.board[to] = p;
    _ch.board[from] = '';
    // Pawn auto-promotion to Queen
    if (p[1] === 'p' && (Math.floor(to / 8) === 0 || Math.floor(to / 8) === 7)) {
      _ch.board[to] = p[0] + 'q';
    }
    _ch.lastMove = [from, to];
    _ch.sel = -1;
    _ch.legal = [];
    _ch.turn = _ch.turn === 'w' ? 'b' : 'w';
    CrystalAudio.playSlide(480);

    const nextMoves = chAllMoves(_ch.board, _ch.turn);
    const inChk = chInCheck(_ch.board, _ch.turn);
    if (!nextMoves.length) {
      if (inChk) {
        const winner = _ch.turn === 'w' ? 'Black' : 'White';
        _ch.status = 'mate';
        _ch.msg = `👑 কিস্তিমাত! ${winner === 'White' ? 'সাদা (Gold)' : 'কালো (Cyan)'} জয়ী!`;
        CrystalAudio.playCrystalArpeggio();
        if (winner === 'White' || _ch.mode !== 'ai') rewardGameWin('chess', 3, 40);
      } else {
        _ch.status = 'draw';
        _ch.msg = '🤝 খেলা ড্র (Stalemate)!';
      }
    } else if (inChk) {
      _ch.msg = '⚡ কিস্তি (CHECK)!';
      CrystalAudio.playCapture();
    } else {
      _ch.msg = '';
    }
    const elapsed = Math.min(30, Math.floor((Date.now() - (_ch.lastTick || Date.now())) / 1000));
    const prevSide = _ch.turn === 'w' ? 'b' : 'w';
    if (_ch.timers) _ch.timers[prevSide] = Math.max(0, (_ch.timers[prevSide] || 300) - elapsed);
    _ch.lastTick = Date.now();
    if (_ch.mode === 'room') FriendRooms.push({ board: _ch.board, turn: _ch.turn, lastMove: _ch.lastMove, msg: _ch.msg, status: _ch.status });
    redrawArcade();

    if (_ch.status === 'play' && _ch.mode === 'ai' && _ch.turn === 'b') {
      setTimeout(() => {
        if (_ch.status !== 'play' || _ch.turn !== 'b') return;
        const mvs = chAllMoves(_ch.board, 'b');
        if (!mvs.length) return;
        let pick = mvs[Math.floor(Math.random() * mvs.length)];
        if (_ch.diff !== 'easy') {
          let bestSc = -999;
          mvs.forEach((m) => {
            const cap = _ch.board[m.to];
            let sc = cap ? PIECE_VAL[cap[1]] * 10 : 0;
            const tr = Math.floor(m.to / 8), tc = m.to % 8;
            sc += (3.5 - Math.abs(3.5 - tr)) * 0.4 + (3.5 - Math.abs(3.5 - tc)) * 0.4 + Math.random() * 0.8;
            if (sc > bestSc) { bestSc = sc; pick = m; }
          });
        }
        chApplyMove(pick.from, pick.to);
      }, 360);
    }
  }

  function chTap(idx) {
    if (_ch.status !== 'play') return;
    if (_ch.mode === 'ai' && _ch.turn === 'b') return;
    if (_ch.mode === 'room' && !FriendRooms.isMyTurn(_ch.turn === 'w' ? 0 : 1)) {
      if (root.UIRenderer && root.UIRenderer.showToast) root.UIRenderer.showToast('প্রতিপক্ষের চাল চলছে...', '⏳');
      return;
    }
    if (_ch.legal.includes(idx) && _ch.sel >= 0) {
      chApplyMove(_ch.sel, idx);
      return;
    }
    const p = _ch.board[idx];
    if (p && p[0] === _ch.turn) {
      _ch.sel = idx;
      _ch.legal = chMovesFor(_ch.board, idx, true);
      CrystalAudio.tapTung(1.05);
      redrawArcade();
    } else {
      _ch.sel = -1;
      _ch.legal = [];
      redrawArcade();
    }
  }

  function chSetMode(m, d) {
    _ch.mode = m;
    if (d) _ch.diff = d;
    if (m !== 'room') FriendRooms.leave();
    initChess();
    redrawArcade();
  }
  function chCreateRoom() {
    FriendRooms.create('chess', { board: _ch.board, turn: _ch.turn, lastMove: _ch.lastMove, msg: _ch.msg, status: _ch.status }, (r) => {
      if (r && Array.isArray(r.board)) { _ch.board = r.board; _ch.turn = r.turn || 'w'; _ch.lastMove = r.lastMove || null; _ch.msg = r.msg || ''; _ch.status = r.status || 'play'; _ch.sel = -1; _ch.legal = []; redrawArcade(); }
    });
    _ch.mode = 'room';
    redrawArcade();
  }
  function chJoinRoom(c) {
    FriendRooms.join('chess', c, (r) => {
      if (r && Array.isArray(r.board)) { _ch.board = r.board; _ch.turn = r.turn || 'w'; _ch.lastMove = r.lastMove || null; _ch.msg = r.msg || ''; _ch.status = r.status || 'play'; _ch.sel = -1; _ch.legal = []; redrawArcade(); }
    });
    _ch.mode = 'room'; redrawArcade();
  }

  function fmtClock(sec) {
    const s = Math.max(0, Math.floor(sec || 0));
    return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
  }
  function renderChess() {
    if (!_ch.board.length) initChess();
    const isIvory = _ch.theme !== 'obsidian';
    const sqDark = isIvory ? 'bg-[#7f1d1d]' : 'bg-[#0f294a]';
    const sqLight = isIvory ? 'bg-[#fef3c7]' : 'bg-[#cbd5e1]';
    const frameBg = isIvory ? 'bg-[#2a0a0a] border-amber-400/70' : 'bg-[#071426] border-cyan-400/70';
    return `
      ${gameTopBar('♟️', 'ক্লাসিক ও জুনিয়র দাবা', getLv('chess'), `<div class="flex items-center gap-1"><button type="button" onclick="CrystalArcadePlus.showRules('chess')" class="px-2 py-1 rounded-xl bg-amber-400/20 border border-amber-300/45 text-[10px] font-black text-amber-200">?</button><button type="button" onclick="CrystalArcadePlus.chToggleTheme()" class="px-2 py-1 rounded-xl glass-card border border-white/25 text-[9.5px] font-black text-amber-200">🎨</button></div>`)}
      <div class="bc-arena-body justify-between px-2.5 py-1 gap-1.5">
        <div class="space-y-1 shrink-0">
          <div class="grid grid-cols-2 gap-1.5 text-center text-[10px] font-black">
            <div class="rounded-xl py-0.5 px-2 border ${_ch.turn === 'w' ? 'bg-amber-400/25 border-amber-300 text-amber-200' : 'bg-slate-900/60 border-white/10 text-slate-300'}">♔ সাদা (P1) · ⏱ ${fmtClock(_ch.timers && _ch.timers.w)}</div>
            <div class="rounded-xl py-0.5 px-2 border ${_ch.turn === 'b' ? 'bg-cyan-400/25 border-cyan-300 text-cyan-200' : 'bg-slate-900/60 border-white/10 text-slate-300'}">♚ কালো (P2) · ⏱ ${fmtClock(_ch.timers && _ch.timers.b)}</div>
          </div>
          <div class="grid grid-cols-3 gap-1">
            ${[['ai', '🤖 AI'], ['2p', '👥 2P'], ['room', '🌐 রুম']].map(([k, l]) => `
              <button type="button" onclick="CrystalArcadePlus.chSetMode('${k}')" class="btn-3d py-1 rounded-xl text-[10px] font-black border ${_ch.mode === k ? 'bg-amber-400 text-slate-950 border-white' : 'glass-card text-white border-white/15'}">${l}</button>
            `).join('')}
          </div>
          ${_ch.mode === 'ai' ? `<div class="grid grid-cols-3 gap-1">${[['easy','সহজ'],['medium','মাঝারি'],['hard','কঠিন']].map(([d,l]) => `<button type="button" onclick="CrystalArcadePlus.chSetMode('ai','${d}')" class="py-0.5 rounded-lg text-[9.5px] font-black border ${_ch.diff === d ? 'bg-cyan-400 text-slate-950 border-white' : 'glass-card text-slate-200 border-white/10'}">${l}</button>`).join('')}</div>` : ''}
          ${_ch.mode === 'room' ? FriendRooms.renderRoomPanel('chess', 'Chess Master', 'CrystalArcadePlus.chCreateRoom()', 'CrystalArcadePlus.chJoinRoom') : ''}
          ${_ch.mode === 'room' ? FriendRooms.roomTurnBanner(_ch.turn === 'w' ? 0 : 1) : ''}
          ${_ch.msg ? `<div class="text-center text-[10.5px] font-black text-amber-200 bg-amber-500/20 border border-amber-300/50 rounded-xl py-0.5">${esc(_ch.msg)}</div>` : ''}
        </div>
        <div class="flex-1 min-h-0 flex items-center justify-center">
          <div class="rounded-2xl p-1.5 ${frameBg} border-2 shadow-2xl w-full aspect-square" style="max-width:min(100%, 54dvh, 360px); max-height:100%;">
            <div class="grid grid-cols-8 gap-0 w-full h-full rounded-xl overflow-hidden border border-white/15">
              ${_ch.board.map((p, i) => {
                const r = Math.floor(i / 8), c = i % 8;
                const dark = (r + c) % 2 === 1;
                const isSel = _ch.sel === i;
                const isLegal = _ch.legal.includes(i);
                const isLast = _ch.lastMove && (_ch.lastMove[0] === i || _ch.lastMove[1] === i);
                const bg = isSel ? 'bg-amber-400/70' : isLast ? 'bg-cyan-500/40' : (dark ? sqDark : sqLight);
                const pCol = p ? (p[0] === 'w' ? 'text-white drop-shadow-[0_1px_3px_rgba(0,0,0,0.95)]' : 'text-slate-950 drop-shadow-[0_0_2px_rgba(255,255,255,0.6)]') : '';
                return `<button type="button" onclick="CrystalArcadePlus.chTap(${i})" class="aspect-square relative flex items-center justify-center ${bg} text-[clamp(18px,5.6vw,25px)] leading-none">${p ? `<span class="${pCol}">${CHESS_GLYPHS[p]}</span>` : ''}${isLegal ? `<span class="absolute w-3 h-3 rounded-full ${p ? 'ring-2 ring-rose-500' : 'bg-cyan-400/85 shadow-[0_0_8px_#22d3ee]'}"></span>` : ''}</button>`;
              }).join('')}
            </div>
          </div>
        </div>
        <button type="button" onclick="CrystalArcadePlus.initChess(); CrystalArcadePlus.redrawArcade();" class="btn-3d btn-3d-gold w-full py-2 rounded-xl font-black text-xs text-slate-950 shrink-0">🔄 নতুন খেলা</button>
      </div>
    `;
  }

  /* ==========================================================================
   * 3. 4-PLAYER LUDO ARENA (2-4 Players, AI Bots, Pass & Play, Room Code)
   * ========================================================================== */
  const LUDO_COLORS = [
    { name: 'লাল', hex: '#f43f5e', cls: 'bg-rose-500', text: 'text-rose-300' },
    { name: 'নীল', hex: '#22d3ee', cls: 'bg-cyan-400', text: 'text-cyan-300' },
    { name: 'সোনালি', hex: '#facc15', cls: 'bg-amber-400', text: 'text-amber-300' },
    { name: 'সবুজ', hex: '#10b981', cls: 'bg-emerald-400', text: 'text-emerald-300' }
  ];
  // 52-cell ring starting positions per color (every player travels 0..50 on track + 51..56 home)
  let _ludo = {
    mode: 'pass', // pass | ai | room
    count: 4,
    turn: 0,
    dice: 6,
    rolled: false,
    tokens: [[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0]], // 0 = yard, 1..56 = progress, 57 = finished
    winner: -1,
    msg: 'ডাইস ঘোরান!'
  };

  function initLudo(count) {
    if (count) _ludo.count = Math.max(2, Math.min(4, count));
    _ludo.turn = 0; _ludo.dice = 6; _ludo.rolled = false; _ludo.winner = -1;
    _ludo.tokens = [[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0]];
    _ludo.msg = `${LUDO_COLORS[0].name} প্লেয়ার ডাইস ঘোরান!`;
  }
  function ludoCanMove(p, ti, d) {
    const pos = _ludo.tokens[p][ti];
    if (pos === 57) return false;
    if (pos === 0) return d === 6;
    return pos + d <= 57;
  }
  function ludoNextTurn(extra) {
    if (!extra) _ludo.turn = (_ludo.turn + 1) % _ludo.count;
    _ludo.rolled = false;
    _ludo.msg = `${LUDO_COLORS[_ludo.turn].name} প্লেয়ারের চাল!`;
    if (_ludo.mode === 'room') FriendRooms.push(_ludo);
    redrawArcade();
    if (_ludo.winner < 0 && _ludo.mode === 'ai' && _ludo.turn > 0) {
      setTimeout(() => { if (_ludo.winner < 0 && _ludo.turn > 0) ludoRoll(); }, 550);
    }
  }
  let _ludoRolling = false;
  let _ludoMoving = false;
  function ensureDiceStyles() {
    if (typeof document === 'undefined' || document.getElementById('bc-dice-style')) return;
    const st = document.createElement('style');
    st.id = 'bc-dice-style';
    st.textContent = `
      @keyframes bcDiceTumble {
        0% { transform: rotateX(0deg) rotateY(0deg) scale(1); }
        25% { transform: rotateX(180deg) rotateY(90deg) scale(1.16); }
        50% { transform: rotateX(360deg) rotateY(220deg) scale(1.06); }
        75% { transform: rotateX(540deg) rotateY(300deg) scale(1.18); }
        100% { transform: rotateX(720deg) rotateY(360deg) scale(1); }
      }
      @keyframes bcBadgePop {
        0% { transform: scale(0.35); opacity: 0; }
        55% { transform: scale(1.2); opacity: 1; }
        100% { transform: scale(1); opacity: 1; }
      }
      .bc-dice-spin { animation: bcDiceTumble 0.52s cubic-bezier(0.22,1,0.36,1); }
      .bc-badge-pop { animation: bcBadgePop 0.36s cubic-bezier(0.22,1,0.36,1); }
    `;
    document.head.appendChild(st);
  }

  function ludoMoveToken(ti) {
    if (!_ludo.rolled || _ludo.winner >= 0 || _ludoMoving) return;
    if (_ludo.mode === 'room' && !FriendRooms.isMyTurn(_ludo.turn)) return;
    const p = _ludo.turn;
    const d = _ludo.dice;
    if (!ludoCanMove(p, ti, d)) return;
    _ludoMoving = true;
    const startPos = _ludo.tokens[p][ti];
    const targetPos = startPos === 0 ? 1 : startPos + d;
    const steps = startPos === 0 ? 1 : d;
    let done = 0;

    const hop = () => {
      if (_ludo.winner >= 0) { _ludoMoving = false; return; }
      done += 1;
      _ludo.tokens[p][ti] = startPos === 0 ? 1 : startPos + done;
      CrystalAudio.playStepTick(done);
      drawLudoBoard();
      if (done < steps) {
        trackTimeout(hop, 155);
        return;
      }
      // Reached destination — check capture
      const np = targetPos;
      let captured = false;
      if (np >= 1 && np <= 51) {
        const globalCell = (np - 1 + p * 13) % 52;
        const safeCells = [0, 8, 13, 21, 26, 34, 39, 47];
        if (!safeCells.includes(globalCell)) {
          for (let op = 0; op < _ludo.count; op++) {
            if (op === p) continue;
            for (let ot = 0; ot < 4; ot++) {
              const opos = _ludo.tokens[op][ot];
              if (opos >= 1 && opos <= 51 && ((opos - 1 + op * 13) % 52) === globalCell) {
                _ludo.tokens[op][ot] = 0;
                captured = true;
                CrystalAudio.playCapture();
              }
            }
          }
        }
      }
      _ludoMoving = false;
      if (_ludo.tokens[p].every((x) => x === 57)) {
        _ludo.winner = p;
        _ludo.msg = `🏆 ${LUDO_COLORS[p].name} প্লেয়ার চ্যাম্পিয়ন!`;
        CrystalAudio.playCrystalArpeggio();
        rewardGameWin('ludo', 3, 35);
        if (_ludo.mode === 'room') FriendRooms.push({ tokens: _ludo.tokens, turn: _ludo.turn, dice: _ludo.dice, rolled: false, winner: _ludo.winner, msg: _ludo.msg, count: _ludo.count });
        redrawArcade();
        return;
      }
      ludoNextTurn(d === 6 || captured);
    };
    trackTimeout(hop, 80);
  }

  function ludoRoll() {
    if (_ludo.rolled || _ludo.winner >= 0 || _ludoRolling || _ludoMoving) return;
    if (_ludo.mode === 'room' && !FriendRooms.isMyTurn(_ludo.turn)) {
      if (root.UIRenderer && root.UIRenderer.showToast) root.UIRenderer.showToast('প্রতিপক্ষের চাল চলছে...', '⏳');
      return;
    }
    ensureDiceStyles();
    _ludoRolling = true;
    CrystalAudio.playDiceRoll();
    const dBtn = document.getElementById('ludo-dice-btn');
    if (dBtn) { dBtn.classList.remove('bc-dice-spin'); void dBtn.offsetWidth; dBtn.classList.add('bc-dice-spin'); }
    const d = 1 + Math.floor(Math.random() * 6);
    trackTimeout(() => {
      _ludoRolling = false;
      _ludo.dice = d;
      _ludo.rolled = true;
      const valid = [0,1,2,3].filter((ti) => ludoCanMove(_ludo.turn, ti, d));
      if (!valid.length) {
        _ludo.msg = `🎲 ${d} উঠেছে — কোনো চাল নেই!`;
        if (_ludo.mode === 'room') FriendRooms.push({ tokens: _ludo.tokens, turn: _ludo.turn, dice: _ludo.dice, rolled: _ludo.rolled, winner: _ludo.winner, msg: _ludo.msg, count: _ludo.count });
        redrawArcade();
        trackTimeout(() => ludoNextTurn(false), 680);
        return;
      }
      _ludo.msg = `🎲 ${d} উঠেছে! গুটি বেছে নাও।`;
      if (_ludo.mode === 'room') FriendRooms.push({ tokens: _ludo.tokens, turn: _ludo.turn, dice: _ludo.dice, rolled: _ludo.rolled, winner: _ludo.winner, msg: _ludo.msg, count: _ludo.count });
      redrawArcade();
      if ((_ludo.mode === 'ai' && _ludo.turn > 0) || valid.length === 1) {
        trackTimeout(() => { if (_ludo.rolled && _ludo.winner < 0) ludoMoveToken(valid[0]); }, 480);
      }
    }, 520);
  }
  function ludoSetMode(m, count) {
    _ludo.mode = m;
    if (m !== 'room') FriendRooms.leave();
    initLudo(count || _ludo.count);
    redrawArcade();
  }
  function ludoCreateRoom() {
    initLudo(2);
    FriendRooms.create('ludo', { tokens: _ludo.tokens, turn: _ludo.turn, dice: _ludo.dice, rolled: _ludo.rolled, winner: _ludo.winner, msg: _ludo.msg, count: _ludo.count }, (r) => {
      if (r && Array.isArray(r.tokens)) {
        _ludo.tokens = r.tokens; _ludo.turn = Number(r.turn) || 0; _ludo.dice = Number(r.dice) || 6; _ludo.rolled = !!r.rolled;
        _ludo.winner = typeof r.winner === 'number' ? r.winner : -1; if (r.msg) _ludo.msg = r.msg; if (r.count) _ludo.count = r.count;
        redrawArcade();
      }
    });
    _ludo.mode = 'room';
    redrawArcade();
  }
  function ludoJoinRoom(c) {
    FriendRooms.join('ludo', c, (r) => {
      if (r && Array.isArray(r.tokens)) {
        _ludo.tokens = r.tokens; _ludo.turn = Number(r.turn) || 0; _ludo.dice = Number(r.dice) || 6; _ludo.rolled = !!r.rolled;
        _ludo.winner = typeof r.winner === 'number' ? r.winner : -1; if (r.msg) _ludo.msg = r.msg; if (r.count) _ludo.count = r.count;
        redrawArcade();
      }
    });
    _ludo.mode = 'room'; redrawArcade();
  }

  // Exact 52-cell outer cross-shaped Ludo track coordinates on 15x15 grid ([row, col])
  const LUDO_TRACK_52 = [
    [6,1],[6,2],[6,3],[6,4],[6,5],
    [5,6],[4,6],[3,6],[2,6],[1,6],[0,6],
    [0,7],
    [0,8],[1,8],[2,8],[3,8],[4,8],[5,8],
    [6,9],[6,10],[6,11],[6,12],[6,13],[6,14],
    [7,14],
    [8,14],[8,13],[8,12],[8,11],[8,10],[8,9],
    [9,8],[10,8],[11,8],[12,8],[13,8],[14,8],
    [14,7],
    [14,6],[13,6],[12,6],[11,6],[10,6],[9,6],
    [8,5],[8,4],[8,3],[8,2],[8,1],[8,0],
    [7,0],[6,0]
  ];
  const LUDO_HOME_LANES = [
    [[7,1],[7,2],[7,3],[7,4],[7,5]],        // P0 Red (Top-Left yard, starts at track[0])
    [[1,7],[2,7],[3,7],[4,7],[5,7]],        // P1 Blue/Cyan (Top-Right yard, starts at track[13])
    [[7,13],[7,12],[7,11],[7,10],[7,9]],    // P2 Gold (Bottom-Right yard, starts at track[26])
    [[13,7],[12,7],[11,7],[10,7],[9,7]]     // P3 Green (Bottom-Left yard, starts at track[39])
  ];
  const LUDO_YARD_SLOTS = [
    [[1.6,1.6],[1.6,3.4],[3.4,1.6],[3.4,3.4]],       // Red Top-Left
    [[1.6,10.6],[1.6,12.4],[3.4,10.6],[3.4,12.4]],   // Blue Top-Right
    [[10.6,10.6],[10.6,12.4],[12.4,10.6],[12.4,12.4]], // Gold Bottom-Right
    [[10.6,1.6],[10.6,3.4],[12.4,1.6],[12.4,3.4]]    // Green Bottom-Left
  ];
  const LUDO_SAFE_IDX = [0, 8, 13, 21, 26, 34, 39, 47];
  let _ludoTokenHits = [];

  function ludoTokenGridPos(p, ti, pos) {
    if (pos === 0) return LUDO_YARD_SLOTS[p][ti];
    if (pos >= 1 && pos <= 51) return LUDO_TRACK_52[(pos - 1 + p * 13) % 52];
    if (pos >= 52 && pos <= 56) return LUDO_HOME_LANES[p][pos - 52];
    const finOff = [[7,6.65],[6.65,7],[7,7.35],[7.35,7]][p];
    return [finOff[0] + (ti % 2 - 0.5) * 0.25, finOff[1] + (Math.floor(ti / 2) - 0.5) * 0.25];
  }

  function drawLudoBoard() {
    const canvas = document.getElementById('ludo-canvas');
    if (!canvas || !canvas.isConnected) return;
    const dpr = Math.min(3, root.devicePixelRatio || 2);
    const rect = canvas.getBoundingClientRect();
    const size = Math.max(180, Math.min(360, Math.floor(Math.min(rect.width || 300, rect.height || rect.width || 300))));
    canvas.width = Math.round(size * dpr);
    canvas.height = Math.round(size * dpr);
    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const cs = size / 15;

    // Clean warm ivory-slate classic board surface
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(0, 0, size, size);

    // Draw 15x15 base tiles
    for (let r = 0; r < 15; r++) {
      for (let c = 0; c < 15; c++) {
        ctx.fillStyle = '#f8fafc';
        ctx.fillRect(c * cs + 0.5, r * cs + 0.5, cs - 1, cs - 1);
      }
    }

    // Draw 4 Colored Home Yards (6x6 corners)
    const yards = [
      { r: 0, c: 0, col: '#e11d48', lite: '#ffe4e6' }, // P0 Red
      { r: 0, c: 9, col: '#0891b2', lite: '#cffafe' }, // P1 Cyan
      { r: 9, c: 9, col: '#d97706', lite: '#fef3c7' }, // P2 Gold
      { r: 9, c: 0, col: '#059669', lite: '#d1fae5' }  // P3 Green
    ];
    yards.forEach((y, p) => {
      const x = y.c * cs, yy = y.r * cs, w = 6 * cs;
      ctx.fillStyle = y.col;
      ctx.fillRect(x, yy, w, w);
      ctx.fillStyle = _ludo.turn === p && _ludo.winner < 0 ? '#ffffff' : y.lite;
      ctx.fillRect(x + cs * 0.9, yy + cs * 0.9, w - cs * 1.8, w - cs * 1.8);
      ctx.strokeStyle = y.col;
      ctx.lineWidth = _ludo.turn === p ? 2.5 : 1.2;
      ctx.strokeRect(x + cs * 0.9, yy + cs * 0.9, w - cs * 1.8, w - cs * 1.8);
      // 4 circular token base wells
      LUDO_YARD_SLOTS[p].forEach(([sr, sc]) => {
        ctx.beginPath();
        ctx.arc((sc + 0.5) * cs, (sr + 0.5) * cs, cs * 0.62, 0, Math.PI * 2);
        ctx.fillStyle = y.col + '33';
        ctx.fill();
        ctx.strokeStyle = y.col;
        ctx.lineWidth = 1.6;
        ctx.stroke();
      });
    });

    // Draw Home Stretch Lanes (5 tiles each)
    LUDO_HOME_LANES.forEach((lane, p) => {
      ctx.fillStyle = LUDO_COLORS[p].hex;
      lane.forEach(([r, c]) => ctx.fillRect(c * cs + 0.5, r * cs + 0.5, cs - 1, cs - 1));
    });

    // Draw 52 outer track tiles + color starts + safe stars
    LUDO_TRACK_52.forEach(([r, c], idx) => {
      const startPlayer = idx === 0 ? 0 : idx === 13 ? 1 : idx === 26 ? 2 : idx === 39 ? 3 : -1;
      ctx.fillStyle = startPlayer >= 0 ? LUDO_COLORS[startPlayer].hex : '#f1f5f9';
      ctx.fillRect(c * cs + 0.5, r * cs + 0.5, cs - 1, cs - 1);
      ctx.strokeStyle = '#94a3b8';
      ctx.lineWidth = 0.6;
      ctx.strokeRect(c * cs + 0.5, r * cs + 0.5, cs - 1, cs - 1);
      if (LUDO_SAFE_IDX.includes(idx)) {
        ctx.fillStyle = startPlayer >= 0 ? '#ffffff' : '#f59e0b';
        ctx.font = `bold ${Math.round(cs * 0.62)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('★', (c + 0.5) * cs, (r + 0.54) * cs);
      }
    });

    // Center Finish Triangle (4 colorful triangles)
    const cx = 7.5 * cs, cy = 7.5 * cs;
    const xL = 6 * cs, xR = 9 * cs, yT = 6 * cs, yB = 9 * cs;
    const tris = [
      { pts: [[xL, yT], [xL, yB], [cx, cy]], col: '#e11d48' }, // Red Left
      { pts: [[xL, yT], [xR, yT], [cx, cy]], col: '#0891b2' }, // Cyan Top
      { pts: [[xR, yT], [xR, yB], [cx, cy]], col: '#d97706' }, // Gold Right
      { pts: [[xL, yB], [xR, yB], [cx, cy]], col: '#059669' }  // Green Bottom
    ];
    tris.forEach((tr) => {
      ctx.beginPath();
      ctx.moveTo(tr.pts[0][0], tr.pts[0][1]);
      ctx.lineTo(tr.pts[1][0], tr.pts[1][1]);
      ctx.lineTo(tr.pts[2][0], tr.pts[2][1]);
      ctx.closePath();
      ctx.fillStyle = tr.col;
      ctx.fill();
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 1;
      ctx.stroke();
    });
    ctx.fillStyle = '#fef08a';
    ctx.font = `bold ${Math.round(cs * 0.9)}px sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('🏆', cx, cy);

    // Draw glossy animated tokens & store hit-boxes for direct canvas taps
    _ludoTokenHits = [];
    for (let p = 0; p < _ludo.count; p++) {
      for (let ti = 0; ti < 4; ti++) {
        const pos = _ludo.tokens[p][ti];
        const [gr, gc] = ludoTokenGridPos(p, ti, pos);
        const tx = (gc + 0.5) * cs;
        const ty = (gr + 0.5) * cs;
        const isCan = (_ludo.turn === p && _ludo.rolled && _ludo.winner < 0 && ludoCanMove(p, ti, _ludo.dice));
        const rad = pos === 0 ? cs * 0.42 : cs * 0.36;

        ctx.save();
        if (isCan) {
          // Glowing active turn ring under movable pawns (no cluttered numbers)
          ctx.shadowColor = '#fde047';
          ctx.shadowBlur = 14;
          ctx.beginPath();
          ctx.arc(tx, ty, rad + 4.5, 0, Math.PI * 2);
          ctx.strokeStyle = '#fde047';
          ctx.lineWidth = 2.6;
          ctx.stroke();
        }
        // 3D Pawn drop shadow
        ctx.beginPath();
        ctx.arc(tx, ty + 2, rad, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(0,0,0,0.38)';
        ctx.fill();
        // Glossy 3D radial sphere pawn
        const pg = ctx.createRadialGradient(tx - rad * 0.3, ty - rad * 0.32, rad * 0.12, tx, ty, rad);
        pg.addColorStop(0, '#ffffff');
        pg.addColorStop(0.32, LUDO_COLORS[p].hex);
        pg.addColorStop(1, '#0f172a');
        ctx.beginPath();
        ctx.arc(tx, ty, rad, 0, Math.PI * 2);
        ctx.fillStyle = pg;
        ctx.fill();
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 1.8;
        ctx.stroke();
        // Specular sheen highlight
        ctx.beginPath();
        ctx.arc(tx - rad * 0.3, ty - rad * 0.3, rad * 0.26, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255,255,255,0.6)';
        ctx.fill();
        ctx.restore();

        _ludoTokenHits.push({ p, ti, x: tx, y: ty, r: rad + 8 });
      }
    }
  }

  function ludoCanvasTap(e) {
    const canvas = document.getElementById('ludo-canvas');
    if (!canvas || !_ludo.rolled || _ludo.winner >= 0) return;
    if (_ludo.mode === 'room' && !FriendRooms.isMyTurn(_ludo.turn)) return;
    const rect = canvas.getBoundingClientRect();
    const pt = (e.touches && e.touches[0]) || e;
    const x = pt.clientX - rect.left;
    const y = pt.clientY - rect.top;
    for (const hit of _ludoTokenHits) {
      if (hit.p !== _ludo.turn) continue;
      if (Math.hypot(x - hit.x, y - hit.y) <= hit.r) {
        ludoMoveToken(hit.ti);
        return;
      }
    }
  }

  function renderLudo() {
    const activeCol = LUDO_COLORS[_ludo.turn];
    const locked = _ludo.mode === 'room' && !FriendRooms.isMyTurn(_ludo.turn);
    trackTimeout(drawLudoBoard, 30);
    return `
      ${gameTopBar('🎲', '৪-প্লেয়ার লুডো অ্যারেনা', getLv('ludo'), `<div class="flex items-center gap-1"><button type="button" onclick="CrystalArcadePlus.showRules('ludo')" class="px-2 py-0.5 rounded-lg bg-amber-400/20 border border-amber-300/45 text-[10px] font-black text-amber-200">?</button><span class="text-xs font-black ${activeCol.text}">●</span></div>`)}
      <div class="bc-arena-body justify-between px-2.5 py-1 gap-1">
        <div class="space-y-1 shrink-0">
          <div class="grid grid-cols-3 gap-1">
            ${[['ai','🤖 AI'],['pass','👥 Pass'],['room','🌐 রুম']].map(([k,l]) => `<button type="button" onclick="CrystalArcadePlus.ludoSetMode('${k}')" class="btn-3d py-1 rounded-xl text-[10px] font-black border ${_ludo.mode === k ? 'bg-cyan-400 text-slate-950 border-white' : 'glass-card text-white border-white/15'}">${l}</button>`).join('')}
          </div>
          <div class="flex items-center justify-center gap-1.5">
            ${[2,3,4].map((n) => `<button type="button" onclick="CrystalArcadePlus.ludoSetMode('${_ludo.mode}',${n})" class="px-2.5 py-0.5 rounded-full text-[9.5px] font-black border ${_ludo.count === n ? 'bg-amber-400 text-slate-950 border-white' : 'glass-card text-indigo-100 border-white/15'}">${n} জন</button>`).join('')}
          </div>
          ${_ludo.mode === 'room' ? FriendRooms.renderRoomPanel('ludo', '4-Player Ludo Arena', 'CrystalArcadePlus.ludoCreateRoom()', 'CrystalArcadePlus.ludoJoinRoom') : ''}
          ${_ludo.mode === 'room' ? FriendRooms.roomTurnBanner(_ludo.turn) : ''}
          <div class="text-center text-[10.5px] font-black text-amber-200 truncate">${esc(_ludo.msg)}</div>
        </div>

        <div class="flex-1 min-h-0 flex items-center justify-center">
          <div class="rounded-2xl overflow-hidden border-2 border-amber-300/65 shadow-[0_0_24px_rgba(251,191,36,0.28)] bg-slate-950 aspect-square w-full" style="max-width:min(100%, 48dvh, 344px); max-height:100%;">
            <canvas id="ludo-canvas" onclick="CrystalArcadePlus.ludoCanvasTap(event)" class="w-full h-full block cursor-pointer"></canvas>
          </div>
        </div>

        <div class="flex items-center justify-center gap-2.5 shrink-0">
          <div class="relative">
            <button id="ludo-dice-btn" type="button" ${locked ? 'disabled' : ''} onclick="CrystalArcadePlus.ludoRoll()" class="btn-3d w-14 h-14 rounded-2xl ${locked ? 'opacity-50 grayscale' : ''} bg-gradient-to-br from-amber-300 via-orange-400 to-rose-500 border-2 border-white shadow-[0_0_16px_rgba(251,191,36,0.45)] flex items-center justify-center text-3xl text-slate-950 font-black">${['','⚀','⚁','⚂','⚃','⚄','⚅'][_ludo.dice] || '🎲'}</button>
            ${_ludo.rolled ? `<span class="bc-badge-pop absolute -top-2 -right-2 w-6 h-6 rounded-full bg-emerald-400 border-2 border-white text-slate-950 text-[10px] font-black flex items-center justify-center shadow-lg">${_ludo.dice}</span>` : ''}
          </div>
          <div class="text-left space-y-1 min-w-0">
            <div class="text-[10.5px] font-black text-white truncate">${locked ? 'প্রতিপক্ষের চাল চলছে...' : (_ludo.rolled ? `🎲 ${_ludo.dice} উঠেছে — গুটি ট্যাপ!` : 'ডাইস ছুঁড়ুন!')}</div>
            <div class="flex gap-1 flex-wrap">
              ${_ludo.tokens[_ludo.turn].map((pos, ti) => {
                const can = !locked && _ludo.rolled && _ludo.winner < 0 && ludoCanMove(_ludo.turn, ti, _ludo.dice);
                return `<button type="button" ${can ? '' : 'disabled'} onclick="CrystalArcadePlus.ludoMoveToken(${ti})" class="btn-3d px-2 py-0.5 rounded-lg text-[9.5px] font-black border ${can ? `${activeCol.cls} border-white text-slate-950` : 'bg-white/10 border-white/15 text-slate-400'}">G${ti + 1}${pos === 57 ? '🏁' : pos === 0 ? '🏠' : ':' + pos}</button>`;
              }).join('')}
            </div>
          </div>
          <button type="button" onclick="CrystalArcadePlus.initLudo(${_ludo.count}); CrystalArcadePlus.redrawArcade();" class="btn-3d w-10 h-10 rounded-xl glass-card border border-white/20 text-sm font-black text-white shrink-0">🔄</button>
        </div>
      </div>
    `;
  }

  /* ==========================================================================
   * 4. SNAKES & LADDERS (সাপ-লুডো — 10x10 Glassmorphic Board)
   * ========================================================================== */
  const LADDERS = { 4: 25, 13: 46, 33: 49, 42: 63, 50: 69, 62: 81, 74: 92 };
  const SNAKES = { 27: 5, 40: 3, 43: 18, 54: 31, 66: 45, 76: 58, 89: 53, 99: 41 };
  let _snk = { mode: 'pass', count: 2, turn: 0, dice: 1, pos: [1, 1, 1, 1], winner: -1, msg: 'ডাইস ঘোরান!' };

  function initSnakes(count) {
    if (count) _snk.count = Math.max(2, Math.min(4, count));
    _snk.turn = 0; _snk.dice = 1; _snk.pos = [1, 1, 1, 1]; _snk.winner = -1;
    _snk.msg = `${LUDO_COLORS[0].name} প্লেয়ার ডাইস ঘোরান!`;
  }
  let _snkRolling = false;
  let _snkMoving = false;
  function snkRoll() {
    if (_snk.winner >= 0 || _snkRolling || _snkMoving) return;
    if (_snk.mode === 'room' && !FriendRooms.isMyTurn(_snk.turn)) {
      if (root.UIRenderer && root.UIRenderer.showToast) root.UIRenderer.showToast('প্রতিপক্ষের চাল চলছে...', '⏳');
      return;
    }
    ensureDiceStyles();
    _snkRolling = true;
    CrystalAudio.playDiceRoll();
    const cDice = document.getElementById('snk-center-dice');
    if (cDice) {
      cDice.classList.remove('opacity-0', 'scale-75', 'pointer-events-none', 'bc-dice-spin');
      cDice.classList.add('opacity-100', 'scale-100');
      void cDice.offsetWidth;
      cDice.classList.add('bc-dice-spin');
    }
    const d = 1 + Math.floor(Math.random() * 6);
    trackTimeout(() => {
      _snkRolling = false;
      _snk.dice = d;
      const p = _snk.turn;
      const startPos = _snk.pos[p];
      const rawTarget = startPos + d;
      if (rawTarget > 100) {
        if (d === 6) {
          _snk.msg = `${LUDO_COLORS[p].name}: ${d} উঠেছে — ১০০ ছাড়াবে, তবু আরেকটা সুযোগ!`;
        } else {
          _snk.msg = `${LUDO_COLORS[p].name}: ${d} উঠেছে — ১০০ ছাড়াবে!`;
          _snk.turn = (_snk.turn + 1) % _snk.count;
        }
        if (_snk.mode === 'room') FriendRooms.push({ pos: _snk.pos, turn: _snk.turn, dice: _snk.dice, winner: _snk.winner, msg: _snk.msg, count: _snk.count });
        redrawArcade();
        if (_snk.winner < 0 && _snk.mode === 'ai' && _snk.turn > 0) {
          trackTimeout(() => { if (_snk.winner < 0 && _snk.turn > 0 && !_snkRolling && !_snkMoving) snkRoll(); }, 580);
        }
        return;
      }
      _snkMoving = true;
      let step = 0;
      const hop = () => {
        if (_snk.winner >= 0) { _snkMoving = false; return; }
        step += 1;
        _snk.pos[p] = startPos + step;
        CrystalAudio.playStepTick(step);
        drawSnakesBoard();
        if (step < d) { trackTimeout(hop, 150); return; }
        let note = `${LUDO_COLORS[p].name}: ${d} উঠেছে`;
        let finalPos = rawTarget;
        if (LADDERS[rawTarget]) {
          finalPos = LADDERS[rawTarget];
          note += ' → 🪜 মইয়ে উঠে গেল!';
          CrystalAudio.playLadderClimb();
        } else if (SNAKES[rawTarget]) {
          finalPos = SNAKES[rawTarget];
          note += ' → 🐍 সাপে কাটল!';
          CrystalAudio.playSnakeBite();
        }
        _snk.pos[p] = finalPos;
        _snkMoving = false;
        if (finalPos === 100) {
          _snk.winner = p;
          _snk.msg = `🏆 ${LUDO_COLORS[p].name} প্লেয়ার ১০০ ঘরে পৌঁছে জিতেছে!`;
          CrystalAudio.playCrystalArpeggio();
          rewardGameWin('snakes-ladders', 3, 25);
        } else if (d === 6) {
          _snk.msg = `${note} · 🎉 ৬ উঠেছে — আবার চাল!`;
        } else {
          _snk.msg = note;
          _snk.turn = (_snk.turn + 1) % _snk.count;
        }
        if (_snk.mode === 'room') FriendRooms.push({ pos: _snk.pos, turn: _snk.turn, dice: _snk.dice, winner: _snk.winner, msg: _snk.msg, count: _snk.count });
        redrawArcade();
        if (_snk.winner < 0 && _snk.mode === 'ai' && _snk.turn > 0) {
          trackTimeout(() => { if (_snk.winner < 0 && _snk.turn > 0 && !_snkRolling && !_snkMoving) snkRoll(); }, 580);
        }
      };
      trackTimeout(hop, 90);
    }, 520);
  }
  function snkSetMode(m, count) { _snk.mode = m; if (m !== 'room') FriendRooms.leave(); initSnakes(count || _snk.count); redrawArcade(); }
  function snkCreateRoom() {
    initSnakes(2);
    FriendRooms.create('snakes-ladders', { pos: _snk.pos, turn: _snk.turn, dice: _snk.dice, winner: _snk.winner, msg: _snk.msg, count: _snk.count }, (r) => {
      if (r && Array.isArray(r.pos)) {
        _snk.pos = r.pos; _snk.turn = Number(r.turn) || 0; _snk.dice = Number(r.dice) || 1;
        _snk.winner = typeof r.winner === 'number' ? r.winner : -1; if (r.msg) _snk.msg = r.msg; if (r.count) _snk.count = r.count;
        redrawArcade();
      }
    });
    _snk.mode = 'room';
    redrawArcade();
  }
  function snkJoinRoom(c) {
    FriendRooms.join('snakes-ladders', c, (r) => {
      if (r && Array.isArray(r.pos)) {
        _snk.pos = r.pos; _snk.turn = Number(r.turn) || 0; _snk.dice = Number(r.dice) || 1;
        _snk.winner = typeof r.winner === 'number' ? r.winner : -1; if (r.msg) _snk.msg = r.msg; if (r.count) _snk.count = r.count;
        redrawArcade();
      }
    });
    _snk.mode = 'room'; redrawArcade();
  }

  function snkCellCenter(num, cs) {
    const idx = Math.max(0, Math.min(99, num - 1));
    const row = Math.floor(idx / 10);
    const colInRow = idx % 10;
    const col = row % 2 === 0 ? colInRow : 9 - colInRow;
    const drawRow = 9 - row;
    return { x: (col + 0.5) * cs, y: (drawRow + 0.5) * cs };
  }

  function drawSnakesBoard() {
    const canvas = document.getElementById('snk-canvas');
    if (!canvas || !canvas.isConnected) return;
    const dpr = Math.min(3, root.devicePixelRatio || 2);
    const rect = canvas.getBoundingClientRect();
    const size = Math.max(180, Math.min(360, Math.floor(Math.min(rect.width || 300, rect.height || rect.width || 300))));
    canvas.width = Math.round(size * dpr);
    canvas.height = Math.round(size * dpr);
    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const cs = size / 10;

    // 1. Crisp 10x10 glassmorphic numbered board (strict Boustrophedon zigzag: 1–10 L→R, 11–20 R→L, ..., 91–100 R→L)
    for (let row = 9; row >= 0; row--) {
      const goesRight = row % 2 === 0;
      for (let col = 0; col < 10; col++) {
        const num = goesRight ? row * 10 + col + 1 : row * 10 + (10 - col);
        const drawRow = 9 - row;
        const x = col * cs, y = drawRow * cs;
        const alt = (row + col) % 2 === 0;
        const isTurnStep = (goesRight && col === 9 && num < 100) || (!goesRight && col === 0 && num < 100);
        ctx.fillStyle = num === 100 ? '#f59e0b' : (alt ? '#1e1b4b' : '#0f172a');
        ctx.fillRect(x, y, cs, cs);
        ctx.strokeStyle = 'rgba(148,163,184,0.22)';
        ctx.lineWidth = 0.8;
        ctx.strokeRect(x, y, cs, cs);
        ctx.fillStyle = num === 100 ? '#0f172a' : 'rgba(226,232,240,0.88)';
        ctx.font = `bold ${Math.round(cs * 0.28)}px sans-serif`;
        ctx.textAlign = 'left';
        ctx.textBaseline = 'top';
        ctx.fillText(String(num), x + 2.5, y + 2);
        // Subtle zigzag direction arrows on row turns & row start
        if (isTurnStep) {
          ctx.fillStyle = 'rgba(56,189,248,0.65)';
          ctx.font = `bold ${Math.round(cs * 0.24)}px sans-serif`;
          ctx.textAlign = 'right';
          ctx.textBaseline = 'bottom';
          ctx.fillText('↑', x + cs - 2, y + cs - 1);
        } else if ((goesRight && col === 0) || (!goesRight && col === 9)) {
          ctx.fillStyle = 'rgba(251,191,36,0.52)';
          ctx.font = `bold ${Math.round(cs * 0.22)}px sans-serif`;
          ctx.textAlign = 'right';
          ctx.textBaseline = 'bottom';
          ctx.fillText(goesRight ? '→' : '←', x + cs - 2, y + cs - 1);
        }
      }
    }

    // 2. 3D Glowing Golden Ladders
    Object.entries(LADDERS).forEach(([fromS, toS]) => {
      const a = snkCellCenter(Number(fromS), cs);
      const b = snkCellCenter(Number(toS), cs);
      const dx = b.x - a.x, dy = b.y - a.y;
      const len = Math.hypot(dx, dy) || 1;
      const nx = (-dy / len) * (cs * 0.16);
      const ny = (dx / len) * (cs * 0.16);

      ctx.save();
      ctx.shadowColor = 'rgba(251,191,36,0.75)';
      ctx.shadowBlur = 10;
      ctx.strokeStyle = '#fbbf24';
      ctx.lineWidth = 3.6;
      ctx.lineCap = 'round';
      // Rails
      ctx.beginPath(); ctx.moveTo(a.x + nx, a.y + ny); ctx.lineTo(b.x + nx, b.y + ny); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(a.x - nx, a.y - ny); ctx.lineTo(b.x - nx, b.y - ny); ctx.stroke();
      // Rungs
      const rungs = Math.max(4, Math.floor(len / (cs * 0.42)));
      ctx.strokeStyle = '#fef08a';
      ctx.lineWidth = 2.4;
      for (let i = 1; i < rungs; i++) {
        const t = i / rungs;
        const rx = a.x + dx * t, ry = a.y + dy * t;
        ctx.beginPath(); ctx.moveTo(rx + nx, ry + ny); ctx.lineTo(rx - nx, ry - ny); ctx.stroke();
      }
      ctx.restore();
    });

    // 3. Curved Patterned Coiled Snakes (head, eyes, forked tongue, body pattern)
    const snakeColors = ['#ef4444', '#ec4899', '#8b5cf6', '#f97316', '#10b981', '#06b6d4', '#e11d48', '#a855f7'];
    Object.entries(SNAKES).forEach(([headS, tailS], si) => {
      const h = snkCellCenter(Number(headS), cs);
      const t = snkCellCenter(Number(tailS), cs);
      const dx = t.x - h.x, dy = t.y - h.y;
      const len = Math.hypot(dx, dy) || 1;
      const px = -dy / len, py = dx / len;
      const amp = Math.min(24, len * 0.19) * (si % 2 === 0 ? 1 : -1);
      const c1x = h.x + dx * 0.33 + px * amp;
      const c1y = h.y + dy * 0.33 + py * amp;
      const c2x = h.x + dx * 0.66 - px * amp;
      const c2y = h.y + dy * 0.66 - py * amp;
      const bodyCol = snakeColors[si % snakeColors.length];

      ctx.save();
      ctx.shadowColor = bodyCol;
      ctx.shadowBlur = 7;
      // Outer dark rim
      ctx.strokeStyle = '#0f172a';
      ctx.lineWidth = 9.5;
      ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(h.x, h.y); ctx.bezierCurveTo(c1x, c1y, c2x, c2y, t.x, t.y); ctx.stroke();
      // Main curved snake body
      ctx.strokeStyle = bodyCol;
      ctx.lineWidth = 6.5;
      ctx.stroke();
      // Patterned diamond stripe dashes
      ctx.strokeStyle = 'rgba(254,240,138,0.75)';
      ctx.lineWidth = 2.4;
      ctx.setLineDash([4, 6]);
      ctx.stroke();
      ctx.setLineDash([]);

      // Snake head + eyes + tongue
      ctx.fillStyle = bodyCol;
      ctx.beginPath(); ctx.arc(h.x, h.y, 7.5, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 1; ctx.stroke();
      ctx.fillStyle = '#ffffff';
      ctx.beginPath(); ctx.arc(h.x - 2.6, h.y - 2, 1.8, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(h.x + 2.6, h.y - 2, 1.8, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#0f172a';
      ctx.beginPath(); ctx.arc(h.x - 2.6, h.y - 2, 0.85, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(h.x + 2.6, h.y - 2, 0.85, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#fb7185'; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(h.x, h.y + 7); ctx.lineTo(h.x, h.y + 12); ctx.moveTo(h.x, h.y + 12); ctx.lineTo(h.x - 2.5, h.y + 15); ctx.moveTo(h.x, h.y + 12); ctx.lineTo(h.x + 2.5, h.y + 15); ctx.stroke();
      ctx.restore();
    });

    // 4. Glossy Player Tokens
    for (let p = 0; p < _snk.count; p++) {
      const c = snkCellCenter(_snk.pos[p], cs);
      const ox = (p % 2 - 0.5) * 8;
      const oy = (Math.floor(p / 2) - 0.5) * 8;
      ctx.save();
      ctx.shadowColor = LUDO_COLORS[p].hex;
      ctx.shadowBlur = 10;
      ctx.beginPath();
      ctx.arc(c.x + ox, c.y + oy, 6.2, 0, Math.PI * 2);
      ctx.fillStyle = LUDO_COLORS[p].hex;
      ctx.fill();
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.restore();
    }
  }

  function renderSnakes() {
    const locked = _snk.mode === 'room' && !FriendRooms.isMyTurn(_snk.turn);
    trackTimeout(drawSnakesBoard, 30);
    return `
      ${gameTopBar('🐍', 'সাপ-লুডো (Snakes & Ladders)', getLv('snakes-ladders'), `<div class="flex items-center gap-1"><button type="button" onclick="CrystalArcadePlus.showRules('snakes')" class="px-2 py-0.5 rounded-lg bg-emerald-400/20 border border-emerald-300/45 text-[10px] font-black text-emerald-200">?</button><span class="text-xs font-black ${LUDO_COLORS[_snk.turn].text}">●</span></div>`)}
      <div class="bc-arena-body justify-between px-2.5 py-1 gap-1">
        <div class="space-y-1 shrink-0">
          <div class="grid grid-cols-3 gap-1">
            ${[['ai','🤖 AI'],['pass','👥 Pass'],['room','🌐 রুম']].map(([k,l]) => `<button type="button" onclick="CrystalArcadePlus.snkSetMode('${k}')" class="btn-3d py-1 rounded-xl text-[10px] font-black border ${_snk.mode === k ? 'bg-emerald-400 text-slate-950 border-white' : 'glass-card text-white border-white/15'}">${l}</button>`).join('')}
          </div>
          <div class="flex items-center justify-center gap-1.5">
            ${[2,3,4].map((n) => `<button type="button" onclick="CrystalArcadePlus.snkSetMode('${_snk.mode}',${n})" class="px-2.5 py-0.5 rounded-full text-[9.5px] font-black border ${_snk.count === n ? 'bg-amber-400 text-slate-950 border-white' : 'glass-card text-indigo-100 border-white/15'}">${n} জন</button>`).join('')}
          </div>
          ${_snk.mode === 'room' ? FriendRooms.renderRoomPanel('snakes-ladders', 'Snakes & Ladders', 'CrystalArcadePlus.snkCreateRoom()', 'CrystalArcadePlus.snkJoinRoom') : ''}
          ${_snk.mode === 'room' ? FriendRooms.roomTurnBanner(_snk.turn) : ''}
          <div class="text-center text-[10.5px] font-black text-amber-200 truncate">${esc(_snk.msg)}</div>
        </div>
        <div class="flex-1 min-h-0 flex items-center justify-center">
          <div class="relative rounded-2xl overflow-hidden border-2 border-emerald-400/55 shadow-[0_0_24px_rgba(16,185,129,0.22)] bg-[#090418] aspect-square w-full" style="max-width:min(100%, 48dvh, 344px); max-height:100%;">
            <canvas id="snk-canvas" class="w-full h-full block"></canvas>
          </div>
        </div>
        <div class="flex items-center justify-center gap-2 shrink-0">
          <div id="snk-center-dice" class="w-12 h-12 shrink-0 rounded-2xl bg-gradient-to-br from-amber-200 via-yellow-400 to-orange-500 border-2 border-white shadow-[0_0_16px_rgba(251,191,36,0.5)] flex flex-col items-center justify-center transition-all duration-200">
            <span class="text-2xl leading-none text-slate-950 font-black">${['','⚀','⚁','⚂','⚃','⚄','⚅'][_snk.dice] || '🎲'}</span>
            <span class="text-[9px] font-black text-slate-950 leading-none">${_snk.dice || '-'}</span>
          </div>
          <button id="snk-dice-btn" type="button" ${locked ? 'disabled' : ''} onclick="CrystalArcadePlus.snkRoll()" class="btn-3d btn-3d-gold ${locked ? 'opacity-50 grayscale' : ''} px-5 py-2.5 rounded-2xl font-display font-black text-xs text-slate-950 flex items-center gap-1.5"><span class="text-lg leading-none">🎲</span><span>${locked ? 'অপেক্ষা...' : 'ডাইস ঘোরান'}</span></button>
          <button type="button" onclick="CrystalArcadePlus.initSnakes(${_snk.count}); CrystalArcadePlus.redrawArcade();" class="btn-3d px-3 py-2.5 rounded-2xl glass-card border border-white/20 text-xs font-black text-white">🔄</button>
        </div>
      </div>
    `;
  }

  /* ==========================================================================
   * 5. JUNIOR 4x4 & CLASSIC 9x9 SUDOKU (Procedural Infinite Generator)
   * ========================================================================== */
  let _sdk = { size: 4, sol: [], grid: [], fixed: [], sel: -1, status: 'play' };

  function buildSudoku(size) {
    const box = size === 4 ? 2 : 3;
    const base = [];
    for (let r = 0; r < size; r++) {
      const row = [];
      for (let c = 0; c < size; c++) row.push(((r * box + Math.floor(r / box) + c) % size) + 1);
      base.push(row);
    }
    // Shuffle digits randomly
    const digits = Array.from({ length: size }, (_, i) => i + 1).sort(() => Math.random() - 0.5);
    const sol = [];
    for (let r = 0; r < size; r++) for (let c = 0; c < size; c++) sol.push(digits[base[r][c] - 1]);
    const holes = size === 4 ? 6 : 38;
    const grid = sol.slice();
    const idxs = Array.from({ length: size * size }, (_, i) => i).sort(() => Math.random() - 0.5);
    for (let k = 0; k < holes; k++) grid[idxs[k]] = 0;
    const fixed = grid.map((v) => v > 0);
    return { sol, grid, fixed };
  }

  function initSudoku(size) {
    const s = size || _sdk.size || 4;
    const p = buildSudoku(s);
    _sdk = { size: s, sol: p.sol, grid: p.grid, fixed: p.fixed, sel: -1, status: 'play' };
  }
  function sdkSelect(i) { _sdk.sel = i; CrystalAudio.tapTung(1.05); redrawArcade(); }
  function sdkPut(num) {
    if (_sdk.sel < 0 || _sdk.fixed[_sdk.sel] || _sdk.status !== 'play') return;
    _sdk.grid[_sdk.sel] = num;
    CrystalAudio.tapTung(num ? 0.92 + num * 0.05 : 0.72);
    if (_sdk.grid.every((v, i) => v === _sdk.sol[i])) {
      _sdk.status = 'win';
      CrystalAudio.playCrystalArpeggio();
      rewardGameWin('sudoku', 3, 30);
    }
    redrawArcade();
  }
  function sdkHint() {
    const empty = _sdk.grid.findIndex((v, i) => v !== _sdk.sol[i]);
    if (empty < 0) return;
    _sdk.grid[empty] = _sdk.sol[empty];
    _sdk.sel = empty;
    CrystalAudio.tapTung(1.3);
    if (_sdk.grid.every((v, i) => v === _sdk.sol[i])) { _sdk.status = 'win'; CrystalAudio.playCrystalArpeggio(); rewardGameWin('sudoku', 2, 20); }
    redrawArcade();
  }

  function renderSudoku() {
    if (!_sdk.grid.length) initSudoku(4);
    const n = _sdk.size;
    const box = n === 4 ? 2 : 3;
    return `
      ${gameTopBar('🔢', 'সুডোকু (Junior 4×4 / Classic 9×9)', getLv('sudoku'), `<button type="button" onclick="CrystalArcadePlus.sdkHint()" class="px-2.5 py-1 rounded-xl bg-amber-400/20 border border-amber-300/50 text-[10.5px] font-black text-amber-200">💡 ইঙ্গিত</button>`)}
      <div class="flex-1 overflow-y-auto no-scrollbar px-3.5 pb-[86px] pt-2 space-y-3">
        <div class="grid grid-cols-2 gap-2">
          <button type="button" onclick="CrystalArcadePlus.initSudoku(4); CrystalArcadePlus.redrawArcade();" class="btn-3d py-2 rounded-xl text-xs font-black border ${n === 4 ? 'bg-cyan-400 text-slate-950 border-white' : 'glass-card text-white border-white/15'}">🌱 জুনিয়র 4×4</button>
          <button type="button" onclick="CrystalArcadePlus.initSudoku(9); CrystalArcadePlus.redrawArcade();" class="btn-3d py-2 rounded-xl text-xs font-black border ${n === 9 ? 'bg-fuchsia-500 text-white border-white' : 'glass-card text-white border-white/15'}">🧠 ক্লাসিক 9×9</button>
        </div>
        <div class="mx-auto rounded-2xl p-2 bg-[#090418] border-2 border-cyan-400/50 shadow-[0_0_24px_rgba(34,211,238,0.2)]" style="max-width:348px;">
          <div class="grid gap-1" style="grid-template-columns:repeat(${n},minmax(0,1fr));">
            ${_sdk.grid.map((v, i) => {
              const r = Math.floor(i / n), c = i % n;
              const wrong = v > 0 && v !== _sdk.sol[i];
              const isSel = _sdk.sel === i;
              const br = (c + 1) % box === 0 && c < n - 1 ? 'border-r-2 border-r-amber-300/60' : '';
              const bb = (r + 1) % box === 0 && r < n - 1 ? 'border-b-2 border-b-amber-300/60' : '';
              return `<button type="button" onclick="CrystalArcadePlus.sdkSelect(${i})" class="aspect-square rounded-lg flex items-center justify-center font-display font-black ${n === 4 ? 'text-2xl' : 'text-sm'} border ${br} ${bb} ${isSel ? 'bg-cyan-400/35 border-cyan-300 text-white' : _sdk.fixed[i] ? 'bg-white/12 border-white/15 text-amber-200' : wrong ? 'bg-rose-500/30 border-rose-400 text-rose-200' : 'bg-slate-900/70 border-white/10 text-cyan-200'}">${v || ''}</button>`;
            }).join('')}
          </div>
        </div>
        <div class="grid gap-1.5" style="grid-template-columns:repeat(${n === 4 ? 5 : 5},minmax(0,1fr));">
          ${Array.from({ length: n }, (_, k) => `<button type="button" onclick="CrystalArcadePlus.sdkPut(${k + 1})" class="btn-3d py-2.5 rounded-xl bg-indigo-500/35 border border-cyan-300/40 font-display font-black text-base text-white">${k + 1}</button>`).join('')}
          <button type="button" onclick="CrystalArcadePlus.sdkPut(0)" class="btn-3d py-2.5 rounded-xl bg-rose-500/25 border border-rose-400/40 text-xs font-black text-rose-200">⌫</button>
        </div>
        ${_sdk.status === 'win' ? `<div class="rounded-2xl p-3 bg-emerald-500/20 border border-emerald-300 text-center font-black text-xs text-emerald-200">🎉 সুডোকু সম্পূর্ণ! (+৩ ⭐)</div>` : ''}
        <button type="button" onclick="CrystalArcadePlus.initSudoku(${n}); CrystalArcadePlus.redrawArcade();" class="btn-3d btn-3d-gold w-full py-2.5 rounded-2xl font-black text-xs text-slate-950">🔄 নতুন পাজল</button>
      </div>
    `;
  }

  /* ==========================================================================
   * 6. REALISTIC CARROM BOARD (ক্যারাম — Aim-line, Friction, Rebounds, Wood Audio)
   * ========================================================================== */
  const CR_RACKS = [
    { id: 'classic', label: '⭕ গোল', name: 'Classic Circle' },
    { id: 'diamond', label: '💎 ডায়মন্ড', name: 'Diamond' },
    { id: 'star', label: '⭐ তারা', name: 'Star Rack' },
    { id: 'triangle', label: '🔺 ত্রিভুজ', name: 'Triangle' },
    { id: 'cross', label: '✚ চ্যালেঞ্জ', name: 'Challenge Cross' }
  ];
  let _cr = {
    mode: 'pass', ruleMode: 'classic', turn: 0, score: [0, 0], pottedOwn: [0, 0], pieces: [], striker: null,
    rackIdx: 0,
    queenPending: false, queenOwner: -1, queenShotsLeft: 0,
    shotRegularPocketed: false, shotQueenPocketed: false, shotFoul: false, shotOwnPocketed: false,
    aiming: false, aimX: 0, aimY: 0, dragX: 0, dragY: 0, moving: false,
    raf: null, msg: 'স্ট্রাইকার টেনে লক্ষ্য ঠিক করো!', winner: -1
  };
  const CR_SIZE = 320;
  const CR_POCKET_R = 19;
  const CR_FRICTION = 0.982;

  function crCreatePieces(rackId) {
    const c = CR_SIZE / 2;
    const id = rackId || CR_RACKS[_cr.rackIdx % CR_RACKS.length].id;
    const out = [{ id: 'queen', kind: 'queen', x: c, y: c, vx: 0, vy: 0, r: 10, alive: true }];
    const pushCoin = (cid, kind, x, y) => out.push({ id: cid, kind, x, y, vx: 0, vy: 0, r: 10, alive: true });
    if (id === 'diamond') {
      const pts = [[0,-25],[25,0],[0,25],[-25,0],[0,-50],[50,0],[0,50],[-50,0],[26,-26],[26,26],[-26,26],[-26,-26]];
      pts.forEach(([dx, dy], i) => pushCoin('d' + i, i % 2 === 0 ? 'white' : 'black', c + dx, c + dy));
    } else if (id === 'star') {
      for (let i = 0; i < 5; i++) {
        const a = (i * Math.PI * 2) / 5 - Math.PI / 2;
        pushCoin('s1_' + i, 'white', c + Math.cos(a) * 26, c + Math.sin(a) * 26);
        pushCoin('s2_' + i, 'black', c + Math.cos(a) * 50, c + Math.sin(a) * 50);
      }
      for (let i = 0; i < 2; i++) pushCoin('s3_' + i, i === 0 ? 'white' : 'black', c + (i === 0 ? -36 : 36), c + 24);
    } else if (id === 'triangle') {
      let idx = 0;
      for (let row = 1; row <= 4; row++) {
        for (let col = 0; col < row; col++) {
          const x = c + (col - (row - 1) / 2) * 23;
          const y = c - 38 + row * 21;
          if (Math.hypot(x - c, y - c) < 16) continue;
          pushCoin('t' + idx, idx % 2 === 0 ? 'white' : 'black', x, y);
          idx++;
        }
      }
    } else if (id === 'cross') {
      [[-24,0],[24,0],[0,-24],[0,24],[-48,0],[48,0],[0,-48],[0,48],[-30,-30],[30,-30],[-30,30],[30,30]].forEach(([dx, dy], i) => {
        pushCoin('x' + i, i % 2 === 0 ? 'white' : 'black', c + dx, c + dy);
      });
    } else {
      for (let i = 0; i < 6; i++) {
        const a = (i * Math.PI) / 3;
        pushCoin('w' + i, i % 2 === 0 ? 'white' : 'black', c + Math.cos(a) * 23, c + Math.sin(a) * 23);
      }
      for (let i = 0; i < 6; i++) {
        const a = (i * Math.PI) / 3 + Math.PI / 6;
        pushCoin('b' + i, i % 2 === 0 ? 'black' : 'white', c + Math.cos(a) * 44, c + Math.sin(a) * 44);
      }
    }
    return out;
  }

  function crResetStriker(turnIdx) {
    _cr.striker = { x: CR_SIZE / 2, y: turnIdx === 0 ? CR_SIZE - 56 : 56, vx: 0, vy: 0, r: 13, alive: true };
  }

  function initCarrom(mode, forceRackIdx) {
    if (_cr.raf) { cancelAnimationFrame(_cr.raf); _cr.raf = null; }
    if (_cr.aiTimer) { clearTimeout(_cr.aiTimer); _cr.aiTimer = null; }
    if (mode) _cr.mode = mode;
    if (typeof forceRackIdx === 'number') _cr.rackIdx = forceRackIdx % CR_RACKS.length;
    else _cr.rackIdx = (getLv('carrom') - 1 + _cr.rackIdx) % CR_RACKS.length;
    _cr.turn = 0; _cr.score = [0, 0]; _cr.pottedOwn = [0, 0]; _cr.winner = -1; _cr.moving = false; _cr.aiming = false;
    _cr.queenPending = false; _cr.queenOwner = -1; _cr.queenShotsLeft = 0;
    _cr.shotRegularPocketed = false; _cr.shotQueenPocketed = false; _cr.shotFoul = false;
    _cr.pieces = crCreatePieces(CR_RACKS[_cr.rackIdx].id);
    crResetStriker(0);
    _cr.msg = `${CR_RACKS[_cr.rackIdx].label} র‍্যাক — পিছনে টেনে স্ট্রাইকার ছাড়ো!`;
  }

  function crSetRack(idx) {
    _cr.rackIdx = Math.max(0, Math.min(CR_RACKS.length - 1, idx));
    initCarrom(_cr.mode, _cr.rackIdx);
    redrawArcade();
  }
  function crSlideStriker(val) {
    if (_cr.moving || !_cr.striker) return;
    if (_cr.mode === 'room' && !FriendRooms.isMyTurn(_cr.turn)) return;
    _cr.striker.x = Math.max(54, Math.min(CR_SIZE - 54, Number(val) || CR_SIZE / 2));
    drawCarrom();
  }
  function crAnnounceTurn(msg) {
    if (root.VoiceEngine && root.VoiceEngine.speak) {
      root.VoiceEngine.speak(msg, 'bn-IN', { force: false, chime: false });
    }
  }

  function crSnapshotState() {
    return {
      pieces: _cr.pieces.map((p) => ({ id: p.id, kind: p.kind, x: Math.round(p.x * 10) / 10, y: Math.round(p.y * 10) / 10, r: p.r, alive: !!p.alive })),
      score: _cr.score.slice(),
      turn: _cr.turn,
      pottedOwn: _cr.pottedOwn ? _cr.pottedOwn.slice() : [0, 0],
      queenPending: !!_cr.queenPending,
      queenOwner: _cr.queenOwner,
      queenShotsLeft: _cr.queenShotsLeft || 0,
      ruleMode: _cr.ruleMode,
      rackIdx: _cr.rackIdx,
      winner: _cr.winner,
      msg: _cr.msg
    };
  }

  function crApplyRemote(r) {
    if (!r || typeof r !== 'object') return;
    if (Array.isArray(r.pieces) && r.pieces.length) {
      _cr.pieces = r.pieces.map((p) => ({ id: p.id, kind: p.kind, x: Number(p.x) || 0, y: Number(p.y) || 0, vx: 0, vy: 0, r: Number(p.r) || 10, alive: !!p.alive }));
    }
    if (Array.isArray(r.score)) _cr.score = r.score;
    if (typeof r.turn === 'number') _cr.turn = r.turn;
    if (Array.isArray(r.pottedOwn)) _cr.pottedOwn = r.pottedOwn;
    if (typeof r.queenPending === 'boolean') _cr.queenPending = r.queenPending;
    if (typeof r.queenOwner === 'number') _cr.queenOwner = r.queenOwner;
    if (typeof r.queenShotsLeft === 'number') _cr.queenShotsLeft = r.queenShotsLeft;
    if (r.ruleMode) _cr.ruleMode = r.ruleMode;
    if (typeof r.rackIdx === 'number') _cr.rackIdx = r.rackIdx;
    if (typeof r.winner === 'number') _cr.winner = r.winner;
    if (r.msg) _cr.msg = r.msg;
    _cr.moving = false;
    _cr.aiming = false;
    crResetStriker(_cr.turn);
    redrawArcade();
  }

  function crSetMode(m) {
    if (m !== 'room') FriendRooms.leave();
    initCarrom(m);
    redrawArcade();
  }
  function crSetRuleMode(rm) {
    _cr.ruleMode = rm === 'freestyle' ? 'freestyle' : 'classic';
    initCarrom(_cr.mode, _cr.rackIdx);
    _cr.msg = _cr.ruleMode === 'classic'
      ? 'ক্লাসিক সাদা-কালো: P1 সাদা · P2/AI কালো কয়েন!'
      : 'ফ্রি-স্টাইল পয়েন্ট: যেকোনো কয়েন ফেললেই পয়েন্ট!';
    redrawArcade();
  }
  function crCreateRoom() {
    initCarrom('room', _cr.rackIdx);
    FriendRooms.create('carrom', crSnapshotState(), crApplyRemote);
    redrawArcade();
  }
  function crJoinRoom(c) {
    FriendRooms.join('carrom', c, crApplyRemote);
    _cr.mode = 'room'; redrawArcade();
  }

  function crGetCanvasPos(e) {
    const cv = document.getElementById('carrom-canvas');
    if (!cv) return null;
    const rect = cv.getBoundingClientRect();
    const pt = (e.touches && e.touches[0]) || (e.changedTouches && e.changedTouches[0]) || e;
    return { x: (pt.clientX - rect.left) * (CR_SIZE / rect.width), y: (pt.clientY - rect.top) * (CR_SIZE / rect.height) };
  }

  function crAiShoot() {
    _cr.aiTimer = null;
    if (_cr.winner >= 0 || _cr.moving || _cr.mode !== 'ai' || _cr.turn !== 1) return;
    const alive = _cr.pieces.filter((p) => p.alive);
    if (!alive.length || !_cr.striker) return;
    crResetStriker(1);
    // In Classic Black-and-White mode, AI strictly targets ONLY Black coins (unless Queen is available)
    const ownColor = _cr.ruleMode === 'classic' ? 'black' : null;
    const validCoins = ownColor
      ? alive.filter((p) => p.kind === ownColor || (p.kind === 'queen' && !(_cr.queenPending && _cr.queenOwner === 1)))
      : alive;
    const aiPool = validCoins.length ? validCoins : alive;
    const forward = aiPool.filter((p) => p.y > 76);
    const pool = forward.length ? forward : aiPool;
    let target = pool[0];
    if (_cr.queenPending && _cr.queenOwner === 1) {
      const reg = pool.filter((p) => p.kind === (ownColor || p.kind) && p.kind !== 'queen');
      if (reg.length) target = reg.reduce((a, b) => Math.hypot(a.x - _cr.striker.x, a.y - _cr.striker.y) < Math.hypot(b.x - _cr.striker.x, b.y - _cr.striker.y) ? a : b);
    } else {
      target = pool.reduce((a, b) => {
        const da = Math.hypot(a.x - _cr.striker.x, a.y - _cr.striker.y) - (a.kind === 'queen' ? 28 : 0);
        const db = Math.hypot(b.x - _cr.striker.x, b.y - _cr.striker.y) - (b.kind === 'queen' ? 28 : 0);
        return da < db ? a : b;
      });
    }
    let desiredX = Math.max(58, Math.min(CR_SIZE - 58, target.x + (Math.random() - 0.5) * 32));
    // Avoid overlapping striker directly on a coin sitting on the baseline
    if (Math.abs(target.y - _cr.striker.y) < 28 && Math.abs(desiredX - target.x) < 26) {
      desiredX = desiredX < CR_SIZE / 2 ? Math.min(CR_SIZE - 58, desiredX + 42) : Math.max(58, desiredX - 42);
    }
    _cr.striker.x = desiredX;
    let dx = target.x - _cr.striker.x;
    let dy = target.y - _cr.striker.y;
    if (Math.hypot(dx, dy) < 8) { dx = CR_SIZE / 2 - _cr.striker.x; dy = 110; }
    // Ensure a valid forward bank/direct shot if target was behind the AI baseline
    const ang = dy < 6 && !forward.length
      ? Math.atan2(120, (CR_SIZE / 2 - _cr.striker.x) + (Math.random() - 0.5) * 40)
      : Math.atan2(dy, dx) + (Math.random() - 0.5) * 0.08;
    const power = 11.8 + Math.random() * 4.0;
    _cr.striker.vx = Math.cos(ang) * power;
    _cr.striker.vy = Math.sin(ang) * power;
    _cr.shotRegularPocketed = false;
    _cr.shotQueenPocketed = false;
    _cr.shotFoul = false;
    _cr.moving = true;
    CrystalAudio.playWoodClack(0.85);
    _cr.msg = '🤖 AI স্ট্রাইক করছে...';
    drawCarrom();
    if (!_cr.raf) _cr.raf = requestAnimationFrame(crStepPhysics);
  }

  function crScheduleAiIfNeeded() {
    if (_cr.winner < 0 && _cr.mode === 'ai' && _cr.turn === 1 && !_cr.moving) {
      _cr.msg = '🤖 AI ভাবছে...';
      if (_cr.aiTimer) return;
      _cr.aiTimer = trackTimeout(() => {
        _cr.aiTimer = null;
        if (_cr.winner < 0 && _cr.mode === 'ai' && _cr.turn === 1 && !_cr.moving) crAiShoot();
      }, 900);
    }
  }

  function crPointerDown(e) {
    if (_cr.moving || _cr.winner >= 0 || !_cr.striker) return;
    if (_cr.mode === 'ai' && _cr.turn === 1) return;
    if (_cr.mode === 'room' && !FriendRooms.isMyTurn(_cr.turn)) {
      if (root.UIRenderer && root.UIRenderer.showToast) root.UIRenderer.showToast('প্রতিপক্ষের চাল চলছে...', '⏳');
      return;
    }
    const pt = crGetCanvasPos(e);
    if (!pt) return;
    if (Math.hypot(pt.x - _cr.striker.x, pt.y - _cr.striker.y) < 38) {
      e.preventDefault();
      _cr.aiming = true; _cr.dragX = pt.x; _cr.dragY = pt.y;
      drawCarrom();
    } else if (Math.abs(pt.y - _cr.striker.y) < 28 && pt.x > 52 && pt.x < CR_SIZE - 52) {
      _cr.striker.x = pt.x;
      drawCarrom();
    }
  }
  function crPointerMove(e) {
    if (!_cr.aiming) return;
    e.preventDefault();
    const pt = crGetCanvasPos(e);
    if (!pt) return;
    _cr.dragX = pt.x; _cr.dragY = pt.y;
    drawCarrom();
  }
  function crPointerUp() {
    if (!_cr.aiming || !_cr.striker) return;
    _cr.aiming = false;
    const dx = _cr.striker.x - _cr.dragX;
    const dy = _cr.striker.y - _cr.dragY;
    const power = Math.min(18, Math.hypot(dx, dy) * 0.24);
    if (power < 1.8) { drawCarrom(); return; }
    const ang = Math.atan2(dy, dx);
    _cr.striker.vx = Math.cos(ang) * power;
    _cr.striker.vy = Math.sin(ang) * power;
    _cr.shotRegularPocketed = false;
    _cr.shotQueenPocketed = false;
    _cr.shotFoul = false;
    _cr.moving = true;
    CrystalAudio.playWoodClack(power / 18);
    if (!_cr.raf) _cr.raf = requestAnimationFrame(crStepPhysics);
  }

  function crReturnQueenToCenter() {
    const q = _cr.pieces.find((p) => p.kind === 'queen');
    if (q) {
      q.alive = true; q.vx = 0; q.vy = 0;
      q.x = CR_SIZE / 2; q.y = CR_SIZE / 2;
    }
  }

  function crReturnOwnCoinToCenter(playerIdx) {
    if (!_cr.pottedOwn || _cr.pottedOwn[playerIdx] <= 0) return false;
    const myKind = playerIdx === 0 ? 'white' : 'black';
    const dead = _cr.pieces.find((p) => !p.alive && p.kind === myKind);
    if (!dead) return false;
    dead.alive = true;
    dead.vx = 0;
    dead.vy = 0;
    dead.x = CR_SIZE / 2 + (Math.random() - 0.5) * 26;
    dead.y = CR_SIZE / 2 + (Math.random() - 0.5) * 26;
    _cr.pottedOwn[playerIdx] = Math.max(0, _cr.pottedOwn[playerIdx] - 1);
    _cr.score[playerIdx] = Math.max(0, _cr.score[playerIdx] - 20);
    return true;
  }

  function crStepPhysics() {
    if (typeof document !== 'undefined' && document.hidden) { _cr.raf = null; return; }
    const cv = document.getElementById('carrom-canvas');
    if (!cv || !cv.isConnected) { _cr.raf = null; return; }
    const all = [_cr.striker, ..._cr.pieces.filter((p) => p.alive)];
    const pockets = [[16,16],[CR_SIZE-16,16],[16,CR_SIZE-16],[CR_SIZE-16,CR_SIZE-16]];
    const wall = 14;

    for (const b of all) {
      b.x += b.vx; b.y += b.vy;
      b.vx *= CR_FRICTION; b.vy *= CR_FRICTION;
      if (Math.hypot(b.vx, b.vy) < 0.08) { b.vx = 0; b.vy = 0; }
      if (b.x - b.r < wall) { b.x = wall + b.r; b.vx = Math.abs(b.vx) * 0.84; CrystalAudio.playWoodClack(0.35); }
      if (b.x + b.r > CR_SIZE - wall) { b.x = CR_SIZE - wall - b.r; b.vx = -Math.abs(b.vx) * 0.84; CrystalAudio.playWoodClack(0.35); }
      if (b.y - b.r < wall) { b.y = wall + b.r; b.vy = Math.abs(b.vy) * 0.84; CrystalAudio.playWoodClack(0.35); }
      if (b.y + b.r > CR_SIZE - wall) { b.y = CR_SIZE - wall - b.r; b.vy = -Math.abs(b.vy) * 0.84; CrystalAudio.playWoodClack(0.35); }
    }

    // Elastic multi-piece collision rebounds
    for (let i = 0; i < all.length; i++) {
      for (let j = i + 1; j < all.length; j++) {
        const a = all[i], b = all[j];
        const dx = b.x - a.x, dy = b.y - a.y;
        const dist = Math.hypot(dx, dy);
        const minD = a.r + b.r;
        if (dist > 0 && dist < minD) {
          const nx = dx / dist, ny = dy / dist;
          const overlap = (minD - dist) * 0.5;
          a.x -= nx * overlap; a.y -= ny * overlap;
          b.x += nx * overlap; b.y += ny * overlap;
          const dvx = a.vx - b.vx, dvy = a.vy - b.vy;
          const vn = dvx * nx + dvy * ny;
          if (vn > 0) {
            const imp = vn * 0.92;
            a.vx -= imp * nx; a.vy -= imp * ny;
            b.vx += imp * nx; b.vy += imp * ny;
            if (Math.abs(vn) > 0.6) CrystalAudio.playWoodClack(Math.min(1, Math.abs(vn) / 10));
          }
        }
      }
    }

    // Corner pockets detection
    for (const p of _cr.pieces) {
      if (!p.alive) continue;
      for (const [px, py] of pockets) {
        if (Math.hypot(p.x - px, p.y - py) < CR_POCKET_R) {
          p.alive = false; p.vx = 0; p.vy = 0;
          if (p.kind === 'queen') {
            _cr.shotQueenPocketed = true;
            _cr.queenPending = true;
            _cr.queenOwner = _cr.turn;
            _cr.queenShotsLeft = 1; // Must cover on same shot or next shot
          } else if (_cr.ruleMode === 'classic') {
            const myKind = _cr.turn === 0 ? 'white' : 'black';
            if (p.kind === myKind) {
              _cr.shotRegularPocketed = true;
              _cr.pottedOwn[_cr.turn] = (_cr.pottedOwn[_cr.turn] || 0) + 1;
              _cr.score[_cr.turn] += 20;
            } else {
              // Opponent's coin goes to opponent & does not retain turn
              const opp = 1 - _cr.turn;
              _cr.pottedOwn[opp] = (_cr.pottedOwn[opp] || 0) + 1;
              _cr.score[opp] += 20;
            }
          } else {
            _cr.shotRegularPocketed = true;
            _cr.pottedOwn[_cr.turn] = (_cr.pottedOwn[_cr.turn] || 0) + 1;
            _cr.score[_cr.turn] += p.kind === 'white' ? 20 : 10;
          }
          CrystalAudio.playPocketDrop();
        }
      }
    }
    for (const [px, py] of pockets) {
      if (Math.hypot(_cr.striker.x - px, _cr.striker.y - py) < CR_POCKET_R) {
        _cr.striker.vx = 0; _cr.striker.vy = 0;
        _cr.shotFoul = true;
        CrystalAudio.playPocketDrop();
      }
    }

    drawCarrom();
    const stillMoving = all.some((b) => Math.abs(b.vx) > 0.08 || Math.abs(b.vy) > 0.08);
    if (stillMoving) {
      _cr.raf = requestAnimationFrame(crStepPhysics);
    } else {
      _cr.raf = null; _cr.moving = false;
      let statusNote = '';
      // Queen Cover Rule Resolution
      if (_cr.queenPending && _cr.queenOwner === _cr.turn) {
        if (_cr.shotFoul) {
          crReturnQueenToCenter();
          _cr.queenPending = false; _cr.queenOwner = -1; _cr.queenShotsLeft = 0;
          statusNote = 'ফাউল! কভার হয়নি, রানী ফিরে এসেছে।';
        } else if (_cr.shotRegularPocketed) {
          _cr.score[_cr.turn] += 50;
          _cr.queenPending = false; _cr.queenOwner = -1; _cr.queenShotsLeft = 0;
          statusNote = '👑 কুইন কভার সফল! (+৫০)';
        } else if (_cr.shotQueenPocketed) {
          statusNote = '❤️ রানী পকেট হয়েছে! পরের চালেই একটি কয়েন ফেলে কভার করো।';
        } else {
          _cr.queenShotsLeft -= 1;
          if (_cr.queenShotsLeft <= 0) {
            crReturnQueenToCenter();
            _cr.queenPending = false; _cr.queenOwner = -1;
            statusNote = 'কভার হয়নি! রানী ফিরে এসেছে।';
          }
        }
      }
      let foulText = '';
      if (_cr.shotFoul) {
        if (crReturnOwnCoinToCenter(_cr.turn)) {
          foulText = 'ফাউল! ১টি নিজের কয়েন বোর্ডে ফিরে এসেছে!';
        } else {
          _cr.score[_cr.turn] = Math.max(0, _cr.score[_cr.turn] - 10);
          foulText = 'ফাউল! (-১০ পয়েন্ট)';
        }
      }
      const retainTurn = !_cr.shotFoul && (_cr.shotRegularPocketed || _cr.shotQueenPocketed);
      const whitesLeft = _cr.pieces.filter((p) => p.alive && p.kind === 'white').length;
      const blacksLeft = _cr.pieces.filter((p) => p.alive && p.kind === 'black').length;
      const classicDone = _cr.ruleMode === 'classic' && (whitesLeft === 0 || blacksLeft === 0);

      // Guard Classic win: if Queen is still pending uncovered on board, return Queen first
      if (classicDone && _cr.queenPending && _cr.queenOwner >= 0) {
        if (!_cr.shotRegularPocketed) {
          crReturnQueenToCenter();
          _cr.queenPending = false; _cr.queenOwner = -1; _cr.queenShotsLeft = 0;
        }
      }

      if (_cr.pieces.every((p) => !p.alive) || (classicDone && !_cr.queenPending)) {
        _cr.winner = classicDone ? (whitesLeft === 0 ? 0 : 1) : (_cr.score[0] >= _cr.score[1] ? 0 : 1);
        _cr.msg = `🏆 P${_cr.winner + 1} বিজয়ী! (${_cr.score[0]} - ${_cr.score[1]})`;
        CrystalAudio.playCrystalArpeggio();
        rewardGameWin('carrom', 3, 35);
      } else {
        if (!retainTurn) _cr.turn = 1 - _cr.turn;
        const who = (_cr.mode === 'ai' && _cr.turn === 1) ? 'AI' : `P${_cr.turn + 1}`;
        if (foulText && statusNote) _cr.msg = `${foulText} · ${statusNote} · ${who} এর চাল`;
        else if (foulText) _cr.msg = `${foulText} · ${who} এর চাল!`;
        else if (statusNote) _cr.msg = statusNote + (retainTurn ? ` · আবার আপনার চাল!` : ` · ${who} এর চাল`);
        else _cr.msg = retainTurn ? `🎯 দারুণ শট! আবার আপনার চাল! (${who})` : `${who} এর চাল!`;
        crAnnounceTurn(retainTurn ? `${who}, আবার আপনার চাল` : `${who} এর চাল`);
        crResetStriker(_cr.turn);
      }
      if (_cr.mode === 'room') FriendRooms.push(crSnapshotState());
      crScheduleAiIfNeeded();
      redrawArcade();
    }
  }

  function drawCarrom() {
    const cv = document.getElementById('carrom-canvas');
    if (!cv || !cv.isConnected) return;
    const dpr = Math.min(2, root.devicePixelRatio || 1);
    cv.width = Math.round(CR_SIZE * dpr); cv.height = Math.round(CR_SIZE * dpr);
    const ctx = cv.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // 3D Glossy Rosewood frame + warm polished ivory playing surface
    const frameGrad = ctx.createLinearGradient(0, 0, CR_SIZE, CR_SIZE);
    frameGrad.addColorStop(0, '#5a180b'); frameGrad.addColorStop(0.5, '#3b0d06'); frameGrad.addColorStop(1, '#712110');
    ctx.fillStyle = frameGrad; ctx.fillRect(0, 0, CR_SIZE, CR_SIZE);
    const boardGrad = ctx.createRadialGradient(CR_SIZE/2, CR_SIZE/2, 20, CR_SIZE/2, CR_SIZE/2, CR_SIZE*0.7);
    boardGrad.addColorStop(0, '#fff7e6'); boardGrad.addColorStop(1, '#e6cc9b');
    ctx.fillStyle = boardGrad; ctx.fillRect(14, 14, CR_SIZE - 28, CR_SIZE - 28);
    ctx.strokeStyle = '#7c2d12'; ctx.lineWidth = 2.4; ctx.strokeRect(14, 14, CR_SIZE - 28, CR_SIZE - 28);

    // 4 Corner Pockets with brass rims
    [[18,18],[CR_SIZE-18,18],[18,CR_SIZE-18],[CR_SIZE-18,CR_SIZE-18]].forEach(([x,y]) => {
      ctx.beginPath(); ctx.arc(x, y, CR_POCKET_R, 0, Math.PI * 2);
      ctx.fillStyle = '#09090b'; ctx.fill();
      ctx.strokeStyle = '#d97706'; ctx.lineWidth = 2.2; ctx.stroke();
    });

    // Baselines & center circle
    ctx.strokeStyle = 'rgba(120,53,15,0.45)'; ctx.lineWidth = 1.6;
    [56, CR_SIZE - 56].forEach((by) => {
      ctx.beginPath(); ctx.moveTo(54, by - 9); ctx.lineTo(CR_SIZE - 54, by - 9); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(54, by + 9); ctx.lineTo(CR_SIZE - 54, by + 9); ctx.stroke();
    });
    ctx.beginPath(); ctx.arc(CR_SIZE / 2, CR_SIZE / 2, 46, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.arc(CR_SIZE / 2, CR_SIZE / 2, 16, 0, Math.PI * 2); ctx.strokeStyle = '#dc2626'; ctx.stroke();

    // Striker Aim-line
    if (_cr.aiming && _cr.striker) {
      const dx = _cr.striker.x - _cr.dragX, dy = _cr.striker.y - _cr.dragY;
      ctx.save();
      ctx.strokeStyle = '#0ea5e9'; ctx.lineWidth = 3; ctx.setLineDash([6, 5]);
      ctx.beginPath();
      ctx.moveTo(_cr.striker.x, _cr.striker.y);
      ctx.lineTo(_cr.striker.x + dx * 2.1, _cr.striker.y + dy * 2.1);
      ctx.stroke();
      ctx.restore();
    }

    // Pieces (white, black, queen)
    for (const p of _cr.pieces) {
      if (!p.alive) continue;
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.kind === 'queen' ? '#e11d48' : p.kind === 'white' ? '#fef9c3' : '#1e293b';
      ctx.fill();
      ctx.strokeStyle = p.kind === 'white' ? '#a16207' : '#ffffff'; ctx.lineWidth = 1.6; ctx.stroke();
    }
    // Glossy Striker
    if (_cr.striker) {
      ctx.beginPath(); ctx.arc(_cr.striker.x, _cr.striker.y, _cr.striker.r, 0, Math.PI * 2);
      ctx.fillStyle = '#06b6d4'; ctx.fill();
      ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 2.4; ctx.stroke();
    }
  }

  function renderCarrom() {
    if (!_cr.pieces.length) initCarrom();
    const locked = _cr.mode === 'room' && !FriendRooms.isMyTurn(_cr.turn);
    trackTimeout(drawCarrom, 35);
    crScheduleAiIfNeeded();
    return `
      ${gameTopBar('🎯', 'ক্যারাম বোর্ড অ্যারেনা', getLv('carrom'), `<div class="flex items-center gap-1"><button type="button" onclick="CrystalArcadePlus.showRules('carrom')" class="px-2 py-0.5 rounded-lg bg-amber-400/20 border border-amber-300/45 text-[10px] font-black text-amber-200">?</button><span class="text-xs font-black text-amber-300 tabular-nums">${_cr.score[0]}-${_cr.score[1]}</span></div>`)}
      <div class="bc-arena-body justify-between px-2.5 py-1 gap-1">
        <div class="space-y-1 shrink-0">
          <div class="grid grid-cols-3 gap-1">
            ${[['pass','👥 2P'],['ai','🤖 AI'],['room','🌐 রুম']].map(([k,l]) => `<button type="button" onclick="CrystalArcadePlus.crSetMode('${k}')" class="btn-3d py-1 rounded-xl text-[10px] font-black border ${_cr.mode === k ? 'bg-cyan-400 text-slate-950 border-white' : 'glass-card text-white border-white/15'}">${l}</button>`).join('')}
          </div>
          <div class="grid grid-cols-2 gap-1">
            <button type="button" onclick="CrystalArcadePlus.crSetRuleMode('classic')" class="btn-3d py-0.5 rounded-lg text-[9.5px] font-black border ${_cr.ruleMode === 'classic' ? 'bg-amber-400 text-slate-950 border-white' : 'glass-card text-amber-100 border-white/15'}">⚪⚫ ক্লাসিক</button>
            <button type="button" onclick="CrystalArcadePlus.crSetRuleMode('freestyle')" class="btn-3d py-0.5 rounded-lg text-[9.5px] font-black border ${_cr.ruleMode === 'freestyle' ? 'bg-emerald-400 text-slate-950 border-white' : 'glass-card text-emerald-100 border-white/15'}">🎯 ফ্রি-স্টাইল</button>
          </div>
          ${_cr.mode === 'room' ? FriendRooms.renderRoomPanel('carrom', 'Carrom Board', 'CrystalArcadePlus.crCreateRoom()', 'CrystalArcadePlus.crJoinRoom') : ''}
          ${_cr.mode === 'room' ? FriendRooms.roomTurnBanner(_cr.turn) : ''}
          <div class="flex items-center justify-center gap-1 flex-wrap">
            ${CR_RACKS.map((rk, i) => `<button type="button" onclick="CrystalArcadePlus.crSetRack(${i})" class="px-1.5 py-0.5 rounded-full text-[8.5px] font-black border ${_cr.rackIdx === i ? 'bg-amber-400 text-slate-950 border-white' : 'glass-card text-amber-100 border-white/15'}">${rk.label}</button>`).join('')}
          </div>
          <div class="text-center text-[10px] font-black text-amber-200 truncate">${esc(_cr.msg)}</div>
        </div>
        <div class="flex-1 min-h-0 flex items-center justify-center">
          <div class="rounded-2xl overflow-hidden border-2 border-amber-400/70 shadow-2xl aspect-square w-full" style="max-width:min(100%, 48dvh, ${CR_SIZE}px); max-height:100%;">
            <canvas id="carrom-canvas" class="w-full h-full block touch-none cursor-pointer"
              onmousedown="CrystalArcadePlus.crPointerDown(event)" onmousemove="CrystalArcadePlus.crPointerMove(event)" onmouseup="CrystalArcadePlus.crPointerUp()"
              ontouchstart="CrystalArcadePlus.crPointerDown(event)" ontouchmove="CrystalArcadePlus.crPointerMove(event)" ontouchend="CrystalArcadePlus.crPointerUp()"></canvas>
          </div>
        </div>
        <div class="flex items-center gap-2 shrink-0">
          <div class="flex-1 rounded-xl bg-slate-950/75 border border-amber-400/40 px-2.5 py-1">
            <div class="flex justify-between text-[9px] font-black text-amber-200"><span>${locked ? '⏳ অপেক্ষা...' : '◀ স্ট্রাইকার স্লাইডার'}</span><span>Queen=50</span></div>
            <input type="range" ${locked ? 'disabled' : ''} min="54" max="${CR_SIZE - 54}" value="${Math.round((_cr.striker && _cr.striker.x) || CR_SIZE / 2)}" oninput="CrystalArcadePlus.crSlideStriker(this.value)" class="w-full accent-amber-400 h-4" />
          </div>
          <button type="button" onclick="CrystalArcadePlus.initCarrom('${_cr.mode}', ${(_cr.rackIdx + 1) % CR_RACKS.length}); CrystalArcadePlus.redrawArcade();" class="btn-3d btn-3d-gold px-3 py-2.5 rounded-xl font-black text-[10.5px] text-slate-950 shrink-0">🔄 নতুন</button>
        </div>
      </div>
    `;
  }

  function cleanup() {
    if (_ws.raf) { cancelAnimationFrame(_ws.raf); _ws.raf = null; }
    if (_cr.raf) { cancelAnimationFrame(_cr.raf); _cr.raf = null; }
    if (_cr.aiTimer) { clearTimeout(_cr.aiTimer); _cr.aiTimer = null; }
    _ludoRolling = false; _ludoMoving = false;
    _snkRolling = false; _snkMoving = false;
    clearAllTimers();
    if (root.RoomVoiceChat && root.RoomVoiceChat.leave) {
      try { root.RoomVoiceChat.leave(true); } catch (e) {}
    }
  }

  if (typeof document !== 'undefined' && document.addEventListener) {
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        if (_ws.raf) { cancelAnimationFrame(_ws.raf); _ws.raf = null; }
        if (_cr.raf) { cancelAnimationFrame(_cr.raf); _cr.raf = null; }
      } else {
        if (document.getElementById('ws-canvas')) wsDrawLoopStart();
        if (document.getElementById('carrom-canvas') && _cr.moving) _cr.raf = requestAnimationFrame(crStepPhysics);
      }
    });
  }

  root.CrystalArcadePlus = {
    CrystalAudio,
    FriendRooms,
    cleanup,
    redrawArcade,
    // Water Sort (Educational 4-Mode Infinite)
    initWaterSort, renderWaterSort, wsGenerate, wsGetGroupForColor, wsTubeTargetForLevel, wsHandleCanvasClick, wsTapTube, wsRestart, wsHint, wsAddExtraTube, wsToggleSound, wsSetMode, wsSetEduMode, wsSetDiff, wsCreateRoom, wsJoinRoom, WS_EDU_MODES, wsIsTubeComplete,
    // Chess
    initChess, renderChess, chTap, chSetMode, chToggleTheme, chCreateRoom, chJoinRoom,
    // Ludo
    initLudo, renderLudo, drawLudoBoard, ludoCanvasTap, ludoRoll, ludoMoveToken, ludoSetMode, ludoCreateRoom, ludoJoinRoom,
    // Snakes & Ladders
    initSnakes, renderSnakes, drawSnakesBoard, snkRoll, snkSetMode, snkCreateRoom, snkJoinRoom,
    // Carrom Board
    initCarrom, renderCarrom, drawCarrom, crSetMode, crSetRuleMode, crSetRack, crSlideStriker, CR_RACKS, crCreateRoom, crJoinRoom, crPointerDown, crPointerMove, crPointerUp, crAiShoot,
    // Rules Modal
    showRules, closeRules,
    // Sudoku
    initSudoku, renderSudoku, sdkSelect, sdkPut, sdkHint
  };
  root.UniversalFriendsInviteBar = {
    render: (gameId, gameTitle, createFnName, joinFnName) => FriendRooms.renderRoomPanel(gameId, gameTitle, createFnName, joinFnName)
  };
})(window);
