/**
 * Brain Challenge — NaturalAmbientAudio
 * Warm, genuine, high-fidelity ambient audio & realistic organic Foley engine.
 * ZERO harsh/robotic/synthetic arcade beeps ("dhoom-taang / boing / beep")!
 *
 * Features:
 *  - Supports real MP3 ambient tracks if placed in www/audio/ambient-*.mp3
 *  - High-fidelity organic Web Audio physical modeling fallback:
 *      • 'rain'       — Layered pink-noise rainfall, gentle droplet micro-patter & soft distant thunder
 *      • 'breeze'     — Soft swaying breeze & subtle palm-leaf rustle
 *      • 'river'      — Gentle babbling river stream flow
 *      • 'birds'      — Warm dawn breeze + sweet melodic harmonic bird chirping
 *      • 'night'      — Calm night breeze + distant gentle nocturnal pulse
 *      • 'chimes'     — Warm acoustic pentatonic wind-chimes
 *      • 'devotional' — Peaceful tanpura Sa-Pa drone, bansuri flute & soft temple bell (independent toggle/vol!)
 *  - Independent mute toggle & volume slider saved in localStorage
 *  - Automatic soft ducking while voice narration is active
 */
(function (root) {
  'use strict';

  const LS_KEY = 'bc_ambient_audio_v1';
  const LS_CHALISA_KEY = 'bc_chalisa_music_v1';

  const TRACK_MAP = {
    rain: 'audio/ambient-rain.mp3',
    breeze: 'audio/ambient-breeze.mp3',
    'palm-rustle': 'audio/ambient-palm-rustle.mp3',
    river: 'audio/ambient-river.mp3',
    birds: 'audio/ambient-birds.mp3',
    night: 'audio/ambient-night.mp3',
    lullaby: 'audio/ambient-lullaby.mp3',
    chimes: 'audio/ambient-chimes.mp3',
    patriotic: 'audio/ambient-patriotic.mp3',
    'parrot-bee': 'audio/ambient-parrot-bee.mp3',
    devotional: 'audio/ambient-devotional.mp3'
  };

  function loadCfg(key, defVol) {
    try {
      const raw = localStorage.getItem(key);
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          muted: Boolean(parsed.muted),
          volume: typeof parsed.volume === 'number' ? Math.max(0, Math.min(1, parsed.volume)) : defVol
        };
      }
    } catch (e) {}
    return { muted: false, volume: defVol };
  }

  function saveCfg(key, cfg) {
    try { localStorage.setItem(key, JSON.stringify(cfg)); } catch (e) {}
  }

  const _cfg = loadCfg(LS_KEY, 0.42);
  const _chalisaCfg = loadCfg(LS_CHALISA_KEY, 0.48);

  let _ctx = null;
  let _masterGain = null;
  let _activeType = null;
  let _activeScope = 'general'; // 'general' | 'chalisa'
  let _ducked = false;
  let _nodes = [];
  let _timers = [];
  let _audioEl = null;
  let _pinkBuf = null;
  let _brownBuf = null;

  function ensureCtx() {
    const AC = root.AudioContext || root.webkitAudioContext;
    if (!AC) return null;
    if (!_ctx) {
      try { _ctx = new AC(); } catch (e) { return null; }
    }
    if (_ctx.state === 'suspended') {
      try { _ctx.resume().catch(() => {}); } catch (e) {}
    }
    return _ctx;
  }

  function buildNoiseBuffer(ctx, type) {
    const sr = ctx.sampleRate || 44100;
    const len = sr * 4;
    const buf = ctx.createBuffer(1, len, sr);
    const out = buf.getChannelData(0);
    if (type === 'brown') {
      let lastOut = 0;
      for (let i = 0; i < len; i++) {
        const white = Math.random() * 2 - 1;
        out[i] = (lastOut + 0.02 * white) / 1.02;
        lastOut = out[i];
        out[i] *= 2.8;
      }
    } else {
      // Paul Kellet pink noise — warm natural rain/breeze/river spectrum
      let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
      for (let i = 0; i < len; i++) {
        const w = Math.random() * 2 - 1;
        b0 = 0.99886 * b0 + w * 0.0555179;
        b1 = 0.99332 * b1 + w * 0.0750759;
        b2 = 0.96900 * b2 + w * 0.1538520;
        b3 = 0.86650 * b3 + w * 0.3104856;
        b4 = 0.55000 * b4 + w * 0.5329522;
        b5 = -0.7616 * b5 - w * 0.0168980;
        out[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + w * 0.5362) * 0.055;
        b6 = w * 0.115926;
      }
    }
    return buf;
  }

  function activeCfg() {
    return _activeScope === 'chalisa' ? _chalisaCfg : _cfg;
  }

  function effectiveGain() {
    const c = activeCfg();
    if (c.muted || c.volume <= 0) return 0;
    return _ducked ? c.volume * 0.38 : c.volume;
  }

  function applyGain() {
    const gVal = effectiveGain();
    if (_audioEl) {
      try { _audioEl.volume = Math.max(0, Math.min(1, gVal)); } catch (e) {}
    }
    if (_masterGain && _ctx) {
      try {
        _masterGain.gain.cancelScheduledValues(_ctx.currentTime);
        _masterGain.gain.linearRampToValueAtTime(gVal, _ctx.currentTime + 0.25);
      } catch (e) {}
    }
  }

  function clearNodes() {
    _timers.forEach((t) => { clearInterval(t); clearTimeout(t); });
    _timers = [];
    _nodes.forEach((n) => {
      try { if (n.stop) n.stop(); } catch (e) {}
      try { if (n.disconnect) n.disconnect(); } catch (e) {}
    });
    _nodes = [];
    if (_masterGain) {
      try { _masterGain.disconnect(); } catch (e) {}
      _masterGain = null;
    }
  }

  function stop() {
    _activeType = null;
    clearNodes();
    if (_audioEl) {
      try { _audioEl.pause(); _audioEl.currentTime = 0; _audioEl.src = ''; } catch (e) {}
      _audioEl = null;
    }
  }

  function startNoiseLayer(ctx, dest, buffer, filterType, freq, q, gainAmt, lfoFreq, lfoDepth) {
    const src = ctx.createBufferSource();
    src.buffer = buffer;
    src.loop = true;
    const flt = ctx.createBiquadFilter();
    flt.type = filterType;
    flt.frequency.value = freq;
    flt.Q.value = q || 0.7;
    const g = ctx.createGain();
    g.gain.value = gainAmt;
    src.connect(flt);
    flt.connect(g);
    g.connect(dest);
    if (lfoFreq && lfoDepth) {
      const lfo = ctx.createOscillator();
      const lg = ctx.createGain();
      lfo.type = 'sine';
      lfo.frequency.value = lfoFreq;
      lg.gain.value = lfoDepth;
      lfo.connect(lg);
      lg.connect(flt.frequency);
      lfo.start();
      _nodes.push(lfo, lg);
    }
    src.start();
    _nodes.push(src, flt, g);
  }

  // Gentle distant thunder roll (low-pass filtered brown noise swell)
  function triggerSoftThunder(ctx, dest) {
    if (!_activeType || _activeType !== 'rain') return;
    const now = ctx.currentTime;
    const src = ctx.createBufferSource();
    src.buffer = _brownBuf;
    const flt = ctx.createBiquadFilter();
    flt.type = 'lowpass';
    flt.frequency.setValueAtTime(115, now);
    flt.frequency.exponentialRampToValueAtTime(52, now + 3.2);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(0.28, now + 0.85);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 4.4);
    src.connect(flt); flt.connect(g); g.connect(dest);
    src.start(now); src.stop(now + 4.6);
  }

  // Sweet organic dawn bird chirp (soft harmonic syllable warble — zero harshness)
  function triggerBirdChirp(ctx, dest, allowTypes) {
    const valid = allowTypes || ['birds'];
    if (!_activeType || !valid.includes(_activeType)) return;
    const now = ctx.currentTime;
    const base = 1850 + Math.random() * 900;
    const notes = 2 + Math.floor(Math.random() * 2);
    for (let i = 0; i < notes; i++) {
      const t0 = now + i * (0.14 + Math.random() * 0.08);
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      const flt = ctx.createBiquadFilter();
      osc.type = 'sine';
      const f1 = base * (i % 2 === 0 ? 1 : 1.18);
      const f2 = f1 * (1.22 + Math.random() * 0.14);
      osc.frequency.setValueAtTime(f1, t0);
      osc.frequency.exponentialRampToValueAtTime(f2, t0 + 0.055);
      osc.frequency.exponentialRampToValueAtTime(f1 * 0.96, t0 + 0.115);
      flt.type = 'lowpass';
      flt.frequency.value = 3800;
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.linearRampToValueAtTime(0.052, t0 + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.125);
      osc.connect(flt); flt.connect(g); g.connect(dest);
      osc.start(t0); osc.stop(t0 + 0.14);
    }
  }

  // Gentle parrot chirp (two bright curved syllables, warm low-pass filtered)
  function triggerParrotChirp(ctx, dest) {
    if (_activeType && _activeType !== 'parrot-bee') return;
    const now = ctx.currentTime;
    [0, 0.22].forEach((offset, idx) => {
      const t0 = now + offset;
      const osc = ctx.createOscillator();
      const flt = ctx.createBiquadFilter();
      const g = ctx.createGain();
      osc.type = 'triangle';
      const fStart = idx === 0 ? 1520 : 1760;
      osc.frequency.setValueAtTime(fStart, t0);
      osc.frequency.exponentialRampToValueAtTime(fStart * 1.48, t0 + 0.06);
      osc.frequency.exponentialRampToValueAtTime(fStart * 1.08, t0 + 0.15);
      flt.type = 'bandpass';
      flt.frequency.value = 2100;
      flt.Q.value = 1.6;
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.linearRampToValueAtTime(0.075, t0 + 0.018);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.16);
      osc.connect(flt); flt.connect(g); g.connect(dest);
      osc.start(t0); osc.stop(t0 + 0.18);
    });
  }

  // Authentic single-string Ektara pluck (resonant gourd body + gentle pitch bend)
  function playEktaraPluck() {
    if (_cfg.muted || _cfg.volume <= 0.02) return;
    const ctx = ensureCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    const dest = ctx.createGain();
    dest.gain.value = Math.min(0.55, _cfg.volume * 0.8);
    dest.connect(ctx.destination);
    // Fundamental Sa (196 Hz — G3) with characteristic subtle downward twang-settle
    const partials = [
      { mult: 1.0, type: 'triangle', amp: 0.24, dec: 1.85 },
      { mult: 2.0, type: 'sine', amp: 0.11, dec: 1.35 },
      { mult: 3.01, type: 'sine', amp: 0.055, dec: 0.95 },
      { mult: 4.02, type: 'sine', amp: 0.025, dec: 0.55 }
    ];
    const flt = ctx.createBiquadFilter();
    flt.type = 'lowpass';
    flt.frequency.setValueAtTime(1600, now);
    flt.frequency.exponentialRampToValueAtTime(520, now + 1.5);
    flt.connect(dest);
    partials.forEach((p) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = p.type;
      osc.frequency.setValueAtTime(196 * 1.045 * p.mult, now);
      osc.frequency.exponentialRampToValueAtTime(196 * p.mult, now + 0.065);
      osc.frequency.exponentialRampToValueAtTime(196 * 0.992 * p.mult, now + p.dec);
      g.gain.setValueAtTime(0.0001, now);
      g.gain.linearRampToValueAtTime(p.amp, now + 0.009);
      g.gain.exponentialRampToValueAtTime(0.0001, now + p.dec);
      osc.connect(g); g.connect(flt);
      osc.start(now); osc.stop(now + p.dec + 0.05);
    });
  }

  // Warm acoustic wind-chime note
  function triggerWindChime(ctx, dest, notes, gainAmt) {
    const now = ctx.currentTime;
    const f = notes[Math.floor(Math.random() * notes.length)];
    [1, 2.0, 2.99].forEach((mult, idx) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = f * mult;
      const peak = (gainAmt || 0.05) * (idx === 0 ? 1 : idx === 1 ? 0.35 : 0.14);
      g.gain.setValueAtTime(0.0001, now);
      g.gain.linearRampToValueAtTime(peak, now + 0.015);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 2.6 - idx * 0.5);
      osc.connect(g); g.connect(dest);
      osc.start(now); osc.stop(now + 2.8);
    });
  }

  // Gentle temple bell harmonic resonance
  function triggerTempleBell(ctx, dest, vol = 0.08) {
    const now = ctx.currentTime;
    const base = 528; // warm serene temple bell pitch
    const partials = [
      { mult: 1.0, amp: 1.0, dec: 4.2 },
      { mult: 2.01, amp: 0.42, dec: 3.1 },
      { mult: 2.756, amp: 0.25, dec: 2.2 },
      { mult: 4.1, amp: 0.12, dec: 1.5 }
    ];
    partials.forEach((p) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = base * p.mult;
      g.gain.setValueAtTime(0.0001, now);
      g.gain.linearRampToValueAtTime(vol * p.amp, now + 0.018);
      g.gain.exponentialRampToValueAtTime(0.0001, now + p.dec);
      osc.connect(g); g.connect(dest);
      osc.start(now); osc.stop(now + p.dec + 0.1);
    });
  }

  function startOrganicSynth(type) {
    const ctx = ensureCtx();
    if (!ctx) return;
    if (!_pinkBuf) _pinkBuf = buildNoiseBuffer(ctx, 'pink');
    if (!_brownBuf) _brownBuf = buildNoiseBuffer(ctx, 'brown');

    _masterGain = ctx.createGain();
    _masterGain.gain.value = 0.0001;
    _masterGain.connect(ctx.destination);
    _masterGain.gain.linearRampToValueAtTime(effectiveGain(), ctx.currentTime + 0.6);

    if (type === 'rain') {
      // Soft steady rainfall curtain + fine patter + occasional gentle distant thunder
      startNoiseLayer(ctx, _masterGain, _pinkBuf, 'bandpass', 1400, 0.45, 0.55, 0.11, 280);
      startNoiseLayer(ctx, _masterGain, _brownBuf, 'lowpass', 320, 0.7, 0.45, 0.07, 90);
      _timers.push(setInterval(() => triggerSoftThunder(ctx, _masterGain), 14000 + Math.random() * 6000));
      _timers.push(setTimeout(() => triggerSoftThunder(ctx, _masterGain), 4500));
    } else if (type === 'breeze') {
      // Soft natural breeze swaying tall palm fronds
      startNoiseLayer(ctx, _masterGain, _pinkBuf, 'bandpass', 480, 0.9, 0.58, 0.14, 240);
      startNoiseLayer(ctx, _masterGain, _pinkBuf, 'highpass', 1800, 0.5, 0.10, 0.09, 320);
    } else if (type === 'palm-rustle') {
      // Soft dry/green palm leaf rustling ONLY (no harsh whistling wind)
      startNoiseLayer(ctx, _masterGain, _pinkBuf, 'bandpass', 1550, 0.72, 0.34, 0.16, 420);
      startNoiseLayer(ctx, _masterGain, _pinkBuf, 'bandpass', 920, 0.9, 0.18, 0.11, 210);
    } else if (type === 'river') {
      // Gentle babbling river water flow
      startNoiseLayer(ctx, _masterGain, _pinkBuf, 'bandpass', 720, 0.85, 0.48, 0.28, 300);
      startNoiseLayer(ctx, _masterGain, _brownBuf, 'lowpass', 260, 0.6, 0.42, 0.18, 70);
    } else if (type === 'birds') {
      // Genuine sweet dawn birdsong ONLY (no wind noise layer)
      _timers.push(setTimeout(() => triggerBirdChirp(ctx, _masterGain, ['birds']), 450));
      _timers.push(setInterval(() => triggerBirdChirp(ctx, _masterGain, ['birds']), 2200 + Math.random() * 1700));
    } else if (type === 'parrot-bee') {
      // Gentle parrot chirp + soft warm honeybee hum ONLY
      const beeOsc = ctx.createOscillator();
      const beeFlt = ctx.createBiquadFilter();
      const beeGain = ctx.createGain();
      const beeLfo = ctx.createOscillator();
      const beeLfoG = ctx.createGain();
      beeOsc.type = 'triangle';
      beeOsc.frequency.value = 176;
      beeFlt.type = 'bandpass';
      beeFlt.frequency.value = 360;
      beeFlt.Q.value = 2.0;
      beeGain.gain.value = 0.042;
      beeLfo.type = 'sine';
      beeLfo.frequency.value = 0.45;
      beeLfoG.gain.value = 14;
      beeLfo.connect(beeLfoG);
      beeLfoG.connect(beeOsc.frequency);
      beeOsc.connect(beeFlt); beeFlt.connect(beeGain); beeGain.connect(_masterGain);
      beeOsc.start(); beeLfo.start();
      _nodes.push(beeOsc, beeFlt, beeGain, beeLfo, beeLfoG);
      _timers.push(setTimeout(() => triggerParrotChirp(ctx, _masterGain), 550));
      _timers.push(setInterval(() => triggerParrotChirp(ctx, _masterGain), 3100 + Math.random() * 1800));
    } else if (type === 'lullaby' || type === 'night') {
      // Calm night chime / gentle lullaby arpeggio (no harsh wind or arcade noise)
      const lullabyNotes = [523.25, 659.25, 783.99, 659.25, 587.33, 523.25, 392.00, 493.88];
      let li = 0;
      const playNote = () => {
        if (_activeType !== 'lullaby' && _activeType !== 'night') return;
        const now = ctx.currentTime;
        const freq = lullabyNotes[li % lullabyNotes.length];
        li += 1;
        [1, 2].forEach((mult, idx) => {
          const osc = ctx.createOscillator();
          const g = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.value = freq * mult;
          g.gain.setValueAtTime(0.0001, now);
          g.gain.linearRampToValueAtTime(idx === 0 ? 0.048 : 0.015, now + 0.03);
          g.gain.exponentialRampToValueAtTime(0.0001, now + (idx === 0 ? 2.4 : 1.4));
          osc.connect(g); g.connect(_masterGain);
          osc.start(now); osc.stop(now + 2.5);
        });
      };
      _timers.push(setTimeout(playNote, 350));
      _timers.push(setInterval(playNote, 2100));
    } else if (type === 'patriotic') {
      // Serene, dignified Indian instrumental tanpura drone + soft bansuri / sitar melody (NO wind/cartoon!)
      const sa = 138.59; // C#3 warm dignified pitch
      [sa, sa * 1.498, sa * 2].forEach((f, idx) => {
        const osc = ctx.createOscillator();
        const flt = ctx.createBiquadFilter();
        const g = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.value = f;
        flt.type = 'lowpass';
        flt.frequency.value = idx === 2 ? 520 : 380;
        g.gain.value = idx === 2 ? 0.024 : 0.044;
        osc.connect(flt); flt.connect(g); g.connect(_masterGain);
        osc.start();
        _nodes.push(osc, flt, g);
      });
      // Soft Bansuri + Sitar serene phrase (Raga Desh / Bilawal inspired)
      const phrase = [277.18, 311.13, 349.23, 415.30, 349.23, 311.13, 277.18, 246.94];
      let pi = 0;
      const playSerene = () => {
        if (_activeType !== 'patriotic') return;
        const t0 = ctx.currentTime;
        const freq = phrase[pi % phrase.length];
        pi += 1;
        // Bansuri flute tone
        const osc = ctx.createOscillator();
        const flt = ctx.createBiquadFilter();
        const g = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq * 0.994, t0);
        osc.frequency.linearRampToValueAtTime(freq, t0 + 0.18);
        flt.type = 'lowpass';
        flt.frequency.value = 840;
        g.gain.setValueAtTime(0.0001, t0);
        g.gain.linearRampToValueAtTime(0.072, t0 + 0.30);
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + 2.6);
        osc.connect(flt); flt.connect(g); g.connect(_masterGain);
        osc.start(t0); osc.stop(t0 + 2.7);
        // Gentle Sitar harmonic pluck on alternate beats
        if (pi % 2 === 1) {
          const sOsc = ctx.createOscillator();
          const sFlt = ctx.createBiquadFilter();
          const sG = ctx.createGain();
          sOsc.type = 'triangle';
          sOsc.frequency.setValueAtTime(freq * 2, t0 + 0.08);
          sFlt.type = 'bandpass';
          sFlt.frequency.value = freq * 2.5;
          sFlt.Q.value = 2.2;
          sG.gain.setValueAtTime(0.0001, t0 + 0.08);
          sG.gain.linearRampToValueAtTime(0.038, t0 + 0.11);
          sG.gain.exponentialRampToValueAtTime(0.0001, t0 + 1.55);
          sOsc.connect(sFlt); sFlt.connect(sG); sG.connect(_masterGain);
          sOsc.start(t0 + 0.08); sOsc.stop(t0 + 1.6);
        }
      };
      _timers.push(setTimeout(playSerene, 600));
      _timers.push(setInterval(playSerene, 2600));
    } else if (type === 'chimes') {
      // Warm acoustic wind-chimes over soft quiet background
      const penta = [523.25, 587.33, 659.25, 783.99, 880.00, 1046.50];
      _timers.push(setTimeout(() => triggerWindChime(ctx, _masterGain, penta, 0.052), 350));
      _timers.push(setInterval(() => triggerWindChime(ctx, _masterGain, penta, 0.045), 3400 + Math.random() * 1400));
    } else if (type === 'devotional') {
      // Warm Tanpura Sa-Pa drone + serene Bansuri flute + gentle Temple Bell
      const sa = 130.81; // C3
      [sa, sa * 1.498, sa * 2].forEach((f, idx) => {
        const osc = ctx.createOscillator();
        const flt = ctx.createBiquadFilter();
        const g = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.value = f;
        flt.type = 'lowpass';
        flt.frequency.value = idx === 2 ? 620 : 440;
        g.gain.value = idx === 2 ? 0.032 : 0.055;
        osc.connect(flt); flt.connect(g); g.connect(_masterGain);
        osc.start();
        _nodes.push(osc, flt, g);
      });
      // Soft Bansuri flute (Raga Bhupali / Yaman)
      const scale = [261.63, 293.66, 329.63, 392.00, 440.00, 392.00, 329.63, 293.66];
      let step = 0;
      const playBansuri = () => {
        if (_activeType !== 'devotional') return;
        const t0 = ctx.currentTime;
        const freq = scale[step % scale.length];
        step += 1;
        const osc = ctx.createOscillator();
        const flt = ctx.createBiquadFilter();
        const g = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq * 0.992, t0);
        osc.frequency.linearRampToValueAtTime(freq, t0 + 0.16);
        flt.type = 'lowpass';
        flt.frequency.value = 920;
        g.gain.setValueAtTime(0.0001, t0);
        g.gain.linearRampToValueAtTime(0.095, t0 + 0.25);
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + 2.1);
        osc.connect(flt); flt.connect(g); g.connect(_masterGain);
        osc.start(t0); osc.stop(t0 + 2.2);
      };
      _timers.push(setTimeout(() => triggerTempleBell(ctx, _masterGain, 0.065), 250));
      _timers.push(setTimeout(playBansuri, 900));
      _timers.push(setInterval(playBansuri, 2350));
      _timers.push(setInterval(() => triggerTempleBell(ctx, _masterGain, 0.055), 18000));
    }
  }

  function play(type = 'none', scope = 'general') {
    if (!type || type === 'none' || !TRACK_MAP[type]) {
      if (_activeScope === (scope === 'chalisa' ? 'chalisa' : 'general')) stop();
      return;
    }
    const cleanType = type;
    if (_activeType === cleanType && _activeScope === scope) return;
    stop();
    _activeType = cleanType;
    _activeScope = scope === 'chalisa' ? 'chalisa' : 'general';
    if (activeCfg().muted) return;

    // 1. Prefer real MP3 if bundled in www/audio/ambient-*.mp3
    const src = TRACK_MAP[cleanType];
    try {
      const a = new Audio(src);
      a.loop = true;
      a.preload = 'auto';
      a.volume = effectiveGain();
      _audioEl = a;
      let fellBack = false;
      const fallback = () => {
        if (fellBack || _activeType !== cleanType) return;
        fellBack = true;
        if (_audioEl === a) {
          try { a.pause(); a.src = ''; } catch (e) {}
          _audioEl = null;
        }
        startOrganicSynth(cleanType);
      };
      a.onerror = fallback;
      const pr = a.play();
      if (pr && pr.catch) pr.catch(fallback);
    } catch (e) {
      startOrganicSynth(cleanType);
    }
  }

  function setDuck(on) {
    _ducked = Boolean(on);
    applyGain();
  }

  function toggleMute(scope = 'general', fallbackType = 'breeze') {
    const isChalisa = scope === 'chalisa';
    const c = isChalisa ? _chalisaCfg : _cfg;
    c.muted = !c.muted;
    saveCfg(isChalisa ? LS_CHALISA_KEY : LS_KEY, c);
    if (_activeScope === (isChalisa ? 'chalisa' : 'general')) {
      if (c.muted) {
        clearNodes();
        if (_audioEl) { try { _audioEl.pause(); } catch (e) {} }
      } else if (_activeType || fallbackType) {
        const t = _activeType || fallbackType;
        _activeType = null;
        play(t, scope);
      }
    }
    return !c.muted;
  }

  function setVolume(val, scope = 'general') {
    const isChalisa = scope === 'chalisa';
    const c = isChalisa ? _chalisaCfg : _cfg;
    c.volume = Math.max(0, Math.min(1, Number(val) || 0));
    if (c.volume > 0) c.muted = false;
    saveCfg(isChalisa ? LS_CHALISA_KEY : LS_KEY, c);
    if (_activeScope === (isChalisa ? 'chalisa' : 'general')) applyGain();
    return c.volume;
  }

  function getConfig(scope = 'general') {
    const c = scope === 'chalisa' ? _chalisaCfg : _cfg;
    return { muted: c.muted, volume: c.volume };
  }

  // Warm acoustic chime / temple bell (ZERO harsh arcade beeps!)
  function playChime(kind = 'gentle') {
    const c = _cfg;
    if (c.muted || c.volume <= 0.02) return;
    const ctx = ensureCtx();
    if (!ctx) return;
    const dest = ctx.createGain();
    dest.gain.value = Math.min(0.45, c.volume * 0.65);
    dest.connect(ctx.destination);
    if (kind === 'bell') {
      triggerTempleBell(ctx, dest, 0.14);
    } else if (kind === 'success') {
      [523.25, 659.25, 783.99].forEach((f, idx) => {
        const t0 = ctx.currentTime + idx * 0.11;
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.value = f;
        g.gain.setValueAtTime(0.0001, t0);
        g.gain.linearRampToValueAtTime(0.11, t0 + 0.015);
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.9);
        osc.connect(g); g.connect(dest);
        osc.start(t0); osc.stop(t0 + 1.0);
      });
    } else if (kind === 'checkpoint') {
      const t0 = ctx.currentTime;
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = 659.25;
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.linearRampToValueAtTime(0.075, t0 + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.42);
      osc.connect(g); g.connect(dest);
      osc.start(t0); osc.stop(t0 + 0.46);
    } else {
      // gentle soft wood/chime note
      const t0 = ctx.currentTime;
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = 440;
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.linearRampToValueAtTime(0.055, t0 + 0.015);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.35);
      osc.connect(g); g.connect(dest);
      osc.start(t0); osc.stop(t0 + 0.38);
    }
  }

  // Realistic brief subject sound for flashcards & Odd One Out ONLY when authentic
  function playSubjectSound(key) {
    const c = _cfg;
    if (c.muted || c.volume <= 0.02) return;
    const k = String(key || '').toLowerCase();
    const ctx = ensureCtx();
    if (!ctx) return;
    const dest = ctx.createGain();
    dest.gain.value = Math.min(0.45, c.volume * 0.65);
    dest.connect(ctx.destination);
    const now = ctx.currentTime;
    if (k === 'dog') {
      [0, 0.22].forEach((off) => {
        const osc = ctx.createOscillator(), flt = ctx.createBiquadFilter(), g = ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(340, now + off);
        osc.frequency.exponentialRampToValueAtTime(190, now + off + 0.13);
        flt.type = 'lowpass'; flt.frequency.value = 950;
        g.gain.setValueAtTime(0.0001, now + off);
        g.gain.linearRampToValueAtTime(0.14, now + off + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, now + off + 0.15);
        osc.connect(flt); flt.connect(g); g.connect(dest);
        osc.start(now + off); osc.stop(now + off + 0.16);
      });
    } else if (k === 'cat') {
      const osc = ctx.createOscillator(), flt = ctx.createBiquadFilter(), g = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(520, now);
      osc.frequency.exponentialRampToValueAtTime(840, now + 0.18);
      osc.frequency.exponentialRampToValueAtTime(600, now + 0.48);
      flt.type = 'bandpass'; flt.frequency.value = 1100; flt.Q.value = 1.3;
      g.gain.setValueAtTime(0.0001, now);
      g.gain.linearRampToValueAtTime(0.11, now + 0.07);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.52);
      osc.connect(flt); flt.connect(g); g.connect(dest);
      osc.start(now); osc.stop(now + 0.55);
    } else if (k === 'lion' || k === 'tiger') {
      if (!_brownBuf) _brownBuf = buildNoiseBuffer(ctx, 'brown');
      const src = ctx.createBufferSource(), flt = ctx.createBiquadFilter(), g = ctx.createGain();
      src.buffer = _brownBuf;
      flt.type = 'bandpass'; flt.frequency.setValueAtTime(220, now); flt.frequency.exponentialRampToValueAtTime(110, now + 0.8); flt.Q.value = 1.4;
      g.gain.setValueAtTime(0.0001, now); g.gain.linearRampToValueAtTime(0.32, now + 0.14); g.gain.exponentialRampToValueAtTime(0.0001, now + 0.9);
      src.connect(flt); flt.connect(g); g.connect(dest);
      src.start(now); src.stop(now + 0.95);
    } else if (k === 'cow') {
      const osc = ctx.createOscillator(), flt = ctx.createBiquadFilter(), g = ctx.createGain();
      osc.type = 'sawtooth'; osc.frequency.setValueAtTime(142, now); osc.frequency.exponentialRampToValueAtTime(118, now + 0.72);
      flt.type = 'lowpass'; flt.frequency.value = 460;
      g.gain.setValueAtTime(0.0001, now); g.gain.linearRampToValueAtTime(0.095, now + 0.12); g.gain.exponentialRampToValueAtTime(0.0001, now + 0.8);
      osc.connect(flt); flt.connect(g); g.connect(dest);
      osc.start(now); osc.stop(now + 0.82);
    } else if (k === 'honeybee') {
      const osc = ctx.createOscillator(), flt = ctx.createBiquadFilter(), g = ctx.createGain();
      osc.type = 'triangle'; osc.frequency.value = 178;
      flt.type = 'bandpass'; flt.frequency.value = 360; flt.Q.value = 2.0;
      g.gain.setValueAtTime(0.0001, now); g.gain.linearRampToValueAtTime(0.09, now + 0.08); g.gain.exponentialRampToValueAtTime(0.0001, now + 0.75);
      osc.connect(flt); flt.connect(g); g.connect(dest);
      osc.start(now); osc.stop(now + 0.78);
    } else if (k === 'parrot' || k === 'sparrow' || k === 'myna' || k === 'kingfisher' || k === 'pigeon' || k === 'rooster' || k === 'cuckoo') {
      triggerParrotChirp(ctx, dest);
    } else if (k === 'train') {
      if (!_pinkBuf) _pinkBuf = buildNoiseBuffer(ctx, 'pink');
      [0, 0.24, 0.48].forEach((off) => {
        const src = ctx.createBufferSource(), flt = ctx.createBiquadFilter(), g = ctx.createGain();
        src.buffer = _pinkBuf;
        flt.type = 'bandpass'; flt.frequency.value = 620; flt.Q.value = 1.2;
        g.gain.setValueAtTime(0.0001, now + off); g.gain.linearRampToValueAtTime(0.22, now + off + 0.04); g.gain.exponentialRampToValueAtTime(0.0001, now + off + 0.2);
        src.connect(flt); flt.connect(g); g.connect(dest);
        src.start(now + off); src.stop(now + off + 0.22);
      });
    } else if (k === 'duck') {
      [0, 0.22].forEach((off) => {
        const osc = ctx.createOscillator(), flt = ctx.createBiquadFilter(), g = ctx.createGain();
        osc.type = 'triangle'; osc.frequency.setValueAtTime(420, now + off); osc.frequency.exponentialRampToValueAtTime(320, now + off + 0.14);
        flt.type = 'bandpass'; flt.frequency.value = 900; flt.Q.value = 1.8;
        g.gain.setValueAtTime(0.0001, now + off); g.gain.linearRampToValueAtTime(0.11, now + off + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, now + off + 0.16);
        osc.connect(flt); flt.connect(g); g.connect(dest);
        osc.start(now + off); osc.stop(now + off + 0.18);
      });
    } else if (k === 'frog') {
      const osc = ctx.createOscillator(), flt = ctx.createBiquadFilter(), g = ctx.createGain();
      osc.type = 'triangle'; osc.frequency.setValueAtTime(170, now); osc.frequency.exponentialRampToValueAtTime(135, now + 0.2);
      flt.type = 'bandpass'; flt.frequency.value = 420; flt.Q.value = 2.0;
      g.gain.setValueAtTime(0.0001, now); g.gain.linearRampToValueAtTime(0.12, now + 0.03); g.gain.exponentialRampToValueAtTime(0.0001, now + 0.28);
      osc.connect(flt); flt.connect(g); g.connect(dest);
      osc.start(now); osc.stop(now + 0.30);
    } else if (k === 'rain') {
      if (!_pinkBuf) _pinkBuf = buildNoiseBuffer(ctx, 'pink');
      const src = ctx.createBufferSource(), flt = ctx.createBiquadFilter(), g = ctx.createGain();
      src.buffer = _pinkBuf;
      flt.type = 'bandpass'; flt.frequency.value = 1400; flt.Q.value = 0.5;
      g.gain.setValueAtTime(0.0001, now); g.gain.linearRampToValueAtTime(0.28, now + 0.15); g.gain.exponentialRampToValueAtTime(0.0001, now + 0.85);
      src.connect(flt); flt.connect(g); g.connect(dest);
      src.start(now); src.stop(now + 0.9);
    } else {
      // No authentic real sound — play ONLY a clean, soft UI tap chime
      playChime('gentle');
    }
  }

  function renderMiniControl(scope = 'general', fallbackType = 'none', rerenderJs = '') {
    if (!fallbackType || fallbackType === 'none' || !TRACK_MAP[fallbackType]) return '';
    const c = getConfig(scope);
    const labelMap = {
      rain: '🌧️ বৃষ্টি ও মেঘ',
      'palm-rustle': '🌴 তালপাতার মর্মর',
      river: '🌊 নদীর শব্দ',
      birds: '🐦 ভোরের পাখির ডাক',
      'parrot-bee': '🦜 তোতা ও মৌমাছি',
      lullaby: '🌙 শান্ত ঘুমপাড়ানি সুর',
      night: '🌙 রাতের শান্ত সুর',
      chimes: '🎐 মৃদু চাইম',
      patriotic: '🎶 দেশাত্মবোধক সুর',
      devotional: '🪔 ভক্তিমূলক সুর'
    };
    const lbl = labelMap[fallbackType] || '🎵 প্রাকৃতিক সুর';
    return `
      <div class="rounded-2xl bg-slate-900/65 border border-white/15 px-3 py-1.5 flex items-center gap-2">
        <button type="button" onclick="NaturalAmbientAudio.toggleMute('${scope}','${fallbackType}'); ${rerenderJs}" class="text-[11px] font-black px-2 py-1 rounded-xl border shrink-0 ${c.muted ? 'bg-white/10 border-white/20 text-slate-300' : 'bg-emerald-400/20 border-emerald-300/45 text-emerald-200'}">${c.muted ? '🔇 বন্ধ' : '🔊 ' + lbl}</button>
        <input type="range" min="0" max="1" step="0.05" value="${c.muted ? 0 : c.volume.toFixed(2)}" oninput="NaturalAmbientAudio.setVolume(this.value,'${scope}'); if(this.nextElementSibling) this.nextElementSibling.textContent=Math.round(this.value*100)+'%';" class="flex-1 accent-emerald-400 h-1.5" aria-label="Ambient volume" />
        <span class="text-[10px] font-mono text-emerald-200 tabular-nums w-8 text-right">${Math.round((c.muted ? 0 : c.volume) * 100)}%</span>
      </div>
    `;
  }

  root.NaturalAmbientAudio = {
    TRACK_MAP,
    play,
    stop,
    setDuck,
    toggleMute,
    setVolume,
    getConfig,
    playChime,
    playEktaraPluck,
    playSubjectSound,
    renderMiniControl
  };
})(window);
