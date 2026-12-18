/**
 * Brain Challenge — Zero-Asset Battle Audio & Voice Dialogue Engine
 * Uses Web Audio API synthesis + SpeechSynthesis / Capacitor TextToSpeech fallbacks.
 */
(function (root) {
  'use strict';

  const BattleAudio = {
    ctx: null,
    noiseBuffer: null,
    lastJetSoundAt: 0,

    isEnabled() {
      try {
        return !(root.StateStore && root.StateStore.state && root.StateStore.state.settings && root.StateStore.state.settings.soundEnabled === false);
      } catch (e) {
        return true;
      }
    },

    unlock() {
      if (!this.isEnabled()) return null;
      try {
        if (!this.ctx) {
          const AC = root.AudioContext || root.webkitAudioContext;
          if (!AC) return null;
          this.ctx = new AC();
        }
        if (this.ctx.state === 'suspended') {
          this.ctx.resume().catch(() => {});
        }
        if (!this.noiseBuffer && this.ctx) {
          const len = this.ctx.sampleRate * 0.6;
          const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
          const data = buf.getChannelData(0);
          for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
          this.noiseBuffer = buf;
        }
        return this.ctx;
      } catch (e) {
        return null;
      }
    },

    tone(freqStart, freqEnd, dur, type = 'triangle', gainPeak = 0.14, delay = 0) {
      const ctx = this.unlock();
      if (!ctx) return;
      const now = ctx.currentTime + delay;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(Math.max(40, freqStart), now);
      if (freqEnd !== freqStart) {
        osc.frequency.exponentialRampToValueAtTime(Math.max(30, freqEnd), now + dur);
      }
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(gainPeak, now + 0.008);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + dur + 0.03);
    },

    noise(dur, filterFreq = 1200, filterType = 'bandpass', gainPeak = 0.16, delay = 0) {
      const ctx = this.unlock();
      if (!ctx || !this.noiseBuffer) return;
      const now = ctx.currentTime + delay;
      const src = ctx.createBufferSource();
      src.buffer = this.noiseBuffer;
      const filter = ctx.createBiquadFilter();
      filter.type = filterType;
      filter.frequency.setValueAtTime(filterFreq, now);
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(gainPeak, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);
      src.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      src.start(now);
      src.stop(now + dur + 0.03);
    },

    shoot(soundType) {
      if (!this.isEnabled()) return;
      switch (soundType) {
        case 'shotgun':
          this.noise(0.18, 650, 'lowpass', 0.25);
          this.tone(170, 52, 0.16, 'sawtooth', 0.18);
          break;
        case 'sniper':
          this.noise(0.24, 1800, 'bandpass', 0.26);
          this.tone(420, 68, 0.22, 'sawtooth', 0.16);
          break;
        case 'plasma':
          this.tone(920, 180, 0.16, 'sine', 0.16);
          this.tone(620, 120, 0.14, 'square', 0.08, 0.02);
          break;
        case 'ar':
          this.noise(0.08, 1300, 'bandpass', 0.18);
          this.tone(240, 80, 0.07, 'square', 0.09);
          break;
        case 'smg':
          this.noise(0.055, 1900, 'bandpass', 0.13);
          this.tone(310, 110, 0.045, 'triangle', 0.07);
          break;
        default:
          this.noise(0.07, 1500, 'bandpass', 0.14);
          this.tone(360, 110, 0.06, 'triangle', 0.1);
      }
    },

    jetpackTick() {
      const now = performance.now();
      if (now - this.lastJetSoundAt < 110) return;
      this.lastJetSoundAt = now;
      this.noise(0.12, 360, 'lowpass', 0.05);
    },

    glooDeploy() {
      this.tone(280, 880, 0.18, 'sine', 0.14);
      this.tone(540, 1240, 0.14, 'triangle', 0.09, 0.05);
    },

    glooBreak() {
      this.noise(0.22, 2600, 'highpass', 0.18);
      this.tone(600, 120, 0.18, 'triangle', 0.1);
    },

    explosion() {
      this.noise(0.45, 340, 'lowpass', 0.3);
      this.tone(110, 32, 0.4, 'sawtooth', 0.22);
    },

    hit() {
      this.tone(1100, 720, 0.045, 'triangle', 0.11);
    },

    knockdown() {
      this.tone(420, 140, 0.28, 'sawtooth', 0.15);
      this.tone(280, 90, 0.24, 'triangle', 0.12, 0.12);
    },

    pickup() {
      this.tone(520, 780, 0.08, 'sine', 0.12);
      this.tone(780, 1040, 0.12, 'sine', 0.12, 0.06);
    },

    medkit() {
      this.tone(440, 660, 0.14, 'sine', 0.12);
      this.tone(660, 880, 0.18, 'sine', 0.13, 0.12);
    },

    reload() {
      this.tone(360, 260, 0.06, 'square', 0.06);
      this.tone(480, 620, 0.07, 'square', 0.06, 0.18);
    },

    purchase() {
      this.tone(587, 587, 0.09, 'triangle', 0.14, 0);
      this.tone(880, 880, 0.11, 'triangle', 0.15, 0.08);
      this.tone(1174, 1174, 0.22, 'sine', 0.16, 0.16);
    },

    booyah() {
      const notes = [523, 659, 784, 1046];
      notes.forEach((n, i) => this.tone(n, n, 0.22, 'triangle', 0.16, i * 0.1));
    },

    async speakDialogue(voiceObj) {
      if (!voiceObj || !voiceObj.text) return;
      this.tone(660, 990, 0.08, 'sine', 0.1);
      if (!this.isEnabled()) return;

      // Try Capacitor native TTS first on Android
      try {
        if (root.Capacitor && root.Capacitor.Plugins && root.Capacitor.Plugins.TextToSpeech) {
          await root.Capacitor.Plugins.TextToSpeech.speak({
            text: voiceObj.text,
            lang: 'en-US',
            rate: voiceObj.rate || 1.05,
            pitch: voiceObj.pitch || 1.1,
            volume: 0.9
          });
          return;
        }
      } catch (e) {}

      // Web SpeechSynthesis fallback
      try {
        if ('speechSynthesis' in root && typeof SpeechSynthesisUtterance !== 'undefined') {
          root.speechSynthesis.cancel();
          const u = new SpeechSynthesisUtterance(voiceObj.text);
          u.lang = 'en-US';
          u.rate = voiceObj.rate || 1.05;
          u.pitch = voiceObj.pitch || 1.1;
          u.volume = 0.9;
          root.speechSynthesis.speak(u);
        }
      } catch (e) {}
    }
  };

  root.BattleAudio = BattleAudio;
})(window);
