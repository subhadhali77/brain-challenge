/**
 * Brain Challenge — EpicMusicEngine
 * Dedicated authentic background themes for Ramayana, Mahabharata & Bhagavad Gita:
 *  - Ramayana: Peaceful bansuri flute & tanpura (Raga Bhupali/Yaman) — www/audio/ramayana-theme.mp3 + Web Audio fallback
 *  - Mahabharata: Majestic shankha (conch), mridangam pulse & heroic raga — www/audio/mahabharata-theme.mp3 + fallback
 *  - Gita: Meditative Krishna flute & tanpura drone — www/audio/gita-theme.mp3 + fallback
 * Supports automatic Audio Ducking (lowers music volume to 15% during verse/chapter narration),
 * top Music ON/OFF toggle, and instant stop on exit.
 */
(function (root) {
  'use strict';

  const LS_KEY = 'bc_epic_music_enabled_v1';
  const TRACKS = {
    ramayana: 'audio/ramayana-theme.mp3',
    mahabharata: 'audio/mahabharata-theme.mp3',
    gita: 'audio/gita-theme.mp3'
  };

  let _enabled = true;
  try {
    const raw = localStorage.getItem(LS_KEY);
    if (raw === '0') _enabled = false;
  } catch (e) {}

  let _activeTab = null;
  let _ducked = false;
  let _audio = null;
  let _ctx = null;
  let _masterGain = null;
  let _synthTimer = null;
  let _droneNodes = [];
  let _missing = {};

  let _fadeTimer = null;

  function targetVolume() {
    if (!_enabled) return 0;
    return _ducked ? 0.10 : 0.25; // ~25% background volume, automatically ducks down to 10% during narration
  }

  function applyGain() {
    if (_audio) {
      const target = targetVolume();
      if (_fadeTimer) { clearInterval(_fadeTimer); _fadeTimer = null; }
      const start = typeof _audio.volume === 'number' ? _audio.volume : target;
      const diff = target - start;
      if (Math.abs(diff) < 0.01) {
        try { _audio.volume = target; } catch (e) {}
      } else {
        const steps = 8;
        let i = 0;
        _fadeTimer = setInterval(() => {
          i++;
          if (!_audio) { clearInterval(_fadeTimer); _fadeTimer = null; return; }
          const next = Math.max(0, Math.min(1, start + (diff * i) / steps));
          try { _audio.volume = next; } catch (e) {}
          if (i >= steps) { clearInterval(_fadeTimer); _fadeTimer = null; }
        }, 30);
      }
    }
    if (_masterGain && _ctx) {
      try {
        _masterGain.gain.cancelScheduledValues(_ctx.currentTime);
        _masterGain.gain.linearRampToValueAtTime(_ducked ? 0.08 : 0.20, _ctx.currentTime + 0.25);
      } catch (e) {}
    }
  }

  function stopSynth() {
    if (_synthTimer) { clearInterval(_synthTimer); _synthTimer = null; }
    _droneNodes.forEach((n) => { try { n.stop(); n.disconnect(); } catch (e) {} });
    _droneNodes = [];
  }

  const CUSTOM_DB = 'CustomSongAudio';
  const CUSTOM_STORE = 'songs';
  let _customObjUrl = null;
  let _customDbP = null;
  let _customFlags = {};

  function openDb() {
    if (_customDbP) return _customDbP;
    _customDbP = new Promise((resolve) => {
      try {
        if (typeof indexedDB === 'undefined') return resolve(null);
        const req = indexedDB.open(CUSTOM_DB, 1);
        req.onupgradeneeded = () => {
          const db = req.result;
          if (!db.objectStoreNames.contains(CUSTOM_STORE)) db.createObjectStore(CUSTOM_STORE);
        };
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => resolve(null);
      } catch (e) { resolve(null); }
    });
    return _customDbP;
  }

  async function saveCustomTheme(tab, blob) {
    const db = await openDb();
    if (!db) return false;
    return new Promise((resolve) => {
      try {
        const tx = db.transaction(CUSTOM_STORE, 'readwrite');
        tx.objectStore(CUSTOM_STORE).put(blob, 'epic_' + tab);
        tx.oncomplete = () => { _customFlags[tab] = true; resolve(true); };
        tx.onerror = () => resolve(false);
      } catch (e) { resolve(false); }
    });
  }

  async function getCustomTheme(tab) {
    const db = await openDb();
    if (!db) return null;
    return new Promise((resolve) => {
      try {
        const tx = db.transaction(CUSTOM_STORE, 'readonly');
        const req = tx.objectStore(CUSTOM_STORE).get('epic_' + tab);
        req.onsuccess = () => {
          const b = req.result || null;
          _customFlags[tab] = Boolean(b);
          resolve(b);
        };
        req.onerror = () => resolve(null);
      } catch (e) { resolve(null); }
    });
  }

  function stop() {
    _activeTab = null;
    if (_fadeTimer) { clearInterval(_fadeTimer); _fadeTimer = null; }
    stopSynth();
    if (_audio) {
      try { _audio.pause(); _audio.currentTime = 0; _audio.src = ''; } catch (e) {}
      _audio = null;
    }
    if (_customObjUrl) {
      try { URL.revokeObjectURL(_customObjUrl); } catch (e) {}
      _customObjUrl = null;
    }
  }

  function startSynth(tab) {
    stopSynth();
    try {
      const AC = root.AudioContext || root.webkitAudioContext;
      if (!AC) return;
      if (!_ctx) _ctx = new AC();
      if (_ctx.state === 'suspended') _ctx.resume().catch(() => {});
      _masterGain = _ctx.createGain();
      _masterGain.gain.value = _ducked ? 0.08 : 0.20;
      _masterGain.connect(_ctx.destination);

      // Tanpura Sa–Pa drone (soft meditative sine foundation)
      const saFreq = tab === 'mahabharata' ? 146.83 : tab === 'gita' ? 130.81 : 138.59; // D3 / C3 / C#3
      [saFreq, saFreq * 1.498, saFreq * 2].forEach((f, idx) => {
        const osc = _ctx.createOscillator();
        const g = _ctx.createGain();
        osc.type = 'sine';
        osc.frequency.value = f;
        g.gain.value = idx === 2 ? 0.055 : 0.085;
        osc.connect(g); g.connect(_masterGain);
        osc.start();
        _droneNodes.push(osc);
      });

      // Raga scale frequencies (Bhupali / Yaman / heroic Veer Rasa)
      const raga = tab === 'mahabharata'
        ? [293.66, 329.63, 392.00, 440.00, 523.25, 440.00, 392.00, 329.63] // Heroic majestic pulse
        : tab === 'gita'
          ? [261.63, 293.66, 329.63, 369.99, 392.00, 440.00, 493.88, 392.00] // Raga Yaman Krishna flute
          : [277.18, 311.13, 349.23, 415.30, 466.16, 415.30, 349.23, 311.13]; // Raga Bhupali peaceful bansuri

      let step = 0;
      const playFluteNote = (freq, dur, isHero) => {
        if (!_ctx || !_masterGain || !_enabled) return;
        const t0 = _ctx.currentTime;
        const osc = _ctx.createOscillator();
        const g = _ctx.createGain();
        const flt = _ctx.createBiquadFilter();
        osc.type = isHero ? 'triangle' : 'sine';
        osc.frequency.setValueAtTime(freq * 0.992, t0);
        osc.frequency.linearRampToValueAtTime(freq, t0 + 0.14);
        flt.type = 'lowpass';
        flt.frequency.value = isHero ? 1400 : 980;
        g.gain.setValueAtTime(0.0001, t0);
        g.gain.linearRampToValueAtTime(isHero ? 0.14 : 0.12, t0 + 0.18);
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
        osc.connect(flt); flt.connect(g); g.connect(_masterGain);
        osc.start(t0); osc.stop(t0 + dur + 0.05);
      };

      const playMridangam = () => {
        if (!_ctx || !_masterGain || !_enabled || tab !== 'mahabharata') return;
        const t0 = _ctx.currentTime;
        const osc = _ctx.createOscillator();
        const g = _ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(118, t0);
        osc.frequency.exponentialRampToValueAtTime(62, t0 + 0.22);
        g.gain.setValueAtTime(0.24, t0);
        g.gain.exponentialRampToValueAtTime(0.001, t0 + 0.25);
        osc.connect(g); g.connect(_masterGain);
        osc.start(t0); osc.stop(t0 + 0.28);
      };

      playFluteNote(raga[0], tab === 'mahabharata' ? 1.5 : 1.9, tab === 'mahabharata');
      _synthTimer = setInterval(() => {
        if (!_enabled || !_activeTab) return;
        const note = raga[step % raga.length];
        playFluteNote(note, tab === 'mahabharata' ? 1.4 : 1.9, tab === 'mahabharata');
        if (tab === 'mahabharata' && step % 2 === 0) playMridangam();
        step += 1;
      }, tab === 'mahabharata' ? 1350 : 1950);
    } catch (e) {}
  }

  async function playForTab(tab) {
    const key = TRACKS[tab] ? tab : 'gita';
    if (!_enabled) { _activeTab = key; return; }
    if (_activeTab === key && (_audio || _synthTimer)) return;
    stop();
    _activeTab = key;

    // 1. User-picked custom theme MP3 from IndexedDB
    const customBlob = await getCustomTheme(key);
    if (customBlob && _activeTab === key) {
      try {
        const objUrl = URL.createObjectURL(customBlob);
        _customObjUrl = objUrl;
        const a = new Audio(objUrl);
        a.loop = true;
        a.preload = 'auto';
        a.volume = targetVolume();
        _audio = a;
        const p = a.play();
        if (p && p.catch) p.catch(() => startSynth(key));
        return;
      } catch (e) {}
    }

    // 2. Direct looping MP3 in www/audio/ (works reliably in local Android WebView APK packaging)
    const src = TRACKS[key];
    if (!_missing[src]) {
      try {
        const a = new Audio(src);
        a.loop = true;
        a.preload = 'auto';
        a.volume = targetVolume();
        _audio = a;
        let fellBack = false;
        const fallback = () => {
          if (fellBack || _activeTab !== key) return;
          fellBack = true;
          _missing[src] = true;
          if (_audio === a) {
            try { a.pause(); a.src = ''; } catch (e) {}
            _audio = null;
          }
          startSynth(key);
        };
        a.onerror = fallback;
        const p = a.play();
        if (p && p.catch) p.catch(fallback);
        return;
      } catch (e) { _missing[src] = true; }
    }
    // 3. Raga bansuri/tanpura fallback only when MP3 is absent
    if (_activeTab === key) startSynth(key);
  }

  function pickCustomTheme(tab) {
    const key = TRACKS[tab] ? tab : 'gita';
    try {
      const inp = document.createElement('input');
      inp.type = 'file';
      inp.accept = 'audio/*,.mp3,.m4a,.wav,.ogg';
      inp.onchange = async () => {
        const file = inp.files && inp.files[0];
        if (!file) return;
        const ok = await saveCustomTheme(key, file);
        if (ok) {
          _enabled = true;
          try { localStorage.setItem(LS_KEY, '1'); } catch (e) {}
          stop();
          playForTab(key);
          if (root.UIRenderer && root.UIRenderer.showToast) {
            root.UIRenderer.showToast('🎵 থিম অডিও সেভ হয়েছে!', '✅', 'border-amber-300');
          }
          if (root.UIRenderer && root.Router && root.Router.currentScreen === 'epic-heritage') {
            root.UIRenderer.renderScreen('epic-heritage');
          }
        }
      };
      inp.click();
    } catch (e) {}
  }

  function setDuck(on) {
    _ducked = Boolean(on);
    applyGain();
  }

  function toggle(currentTab) {
    _enabled = !_enabled;
    try { localStorage.setItem(LS_KEY, _enabled ? '1' : '0'); } catch (e) {}
    if (!_enabled) {
      const keep = _activeTab;
      stop();
      _activeTab = keep;
    } else {
      playForTab(currentTab || _activeTab || 'gita');
    }
    return _enabled;
  }

  function isEnabled() { return _enabled; }

  function renderToggleBtn(currentTab) {
    const g = root.getGlobalLang ? root.getGlobalLang() : 'en';
    const key = TRACKS[currentTab] ? currentTab : 'gita';
    const label = _enabled
      ? (g === 'bn' ? '🎵 মিউজিক ON' : g === 'hi' ? '🎵 संगीत ON' : '🎵 Music ON')
      : (g === 'bn' ? '🔇 মিউজিক OFF' : g === 'hi' ? '🔇 संगीत OFF' : '🔇 Music OFF');
    const pickLbl = g === 'bn' ? '🎵 থিম অডিও সেট করুন' : g === 'hi' ? '🎵 थीम ऑडियो चुनें' : '🎵 Set Theme MP3';
    return `<div class="flex items-center gap-1.5 shrink-0">
      <button type="button" onclick="EpicMusicEngine.pickCustomTheme('${key}')" class="btn-3d px-2 py-1.5 rounded-xl border border-cyan-300/40 bg-cyan-500/15 text-[9.5px] font-black text-cyan-100 whitespace-nowrap">${pickLbl}</button>
      <button type="button" onclick="EpicMusicEngine.toggle('${key}'); if(window.UIRenderer) UIRenderer.renderScreen('epic-heritage');" class="btn-3d px-2.5 py-1.5 rounded-xl border text-[10px] font-black shrink-0 ${_enabled ? 'bg-amber-400/25 border-amber-300 text-amber-200' : 'bg-white/10 border-white/20 text-slate-300'}">${label}</button>
    </div>`;
  }

  root.EpicMusicEngine = {
    TRACKS,
    playForTab,
    pickCustomTheme,
    stop,
    setDuck,
    toggle,
    isEnabled,
    renderToggleBtn
  };
})(window);
