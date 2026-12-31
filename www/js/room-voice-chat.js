/**
 * Brain Challenge — Ephemeral WebRTC P2P Voice, Quick Emoji/Text Chat & Global Auto-Pause Lifecycle
 * - Direct WebRTC P2P audio (stun:stun.l.google.com:19302) with ZERO server recording
 * - Ephemeral DataChannel quick emoji & short text bubbles (auto-fade after 4s, vanish on exit)
 * - Automatic deletion of temporary room signaling doc on exit
 * - Global screen-lock / minimize auto-pause (visibilitychange, pagehide, blur, Capacitor appStateChange)
 */
(function (root) {
  'use strict';

  const ICE_CFG = { iceServers: [{ urls: 'stun:stun.l.google.com:19302' }] };
  const QUICK_EMOJIS = ['😂', '🔥', '👏', '😱', '❤️'];
  const SIGNAL_COL = 'room_signals';

  let _pc = null;
  let _dc = null;
  let _localStream = null;
  let _remoteAudio = null;
  let _unsubSig = null;
  let _unsubChat = null;
  let _roomCode = '';
  let _role = 'host';
  let _micOn = false;
  let _spkOn = true;
  let _chatOpen = false;
  let _status = 'idle'; // idle | connecting | live | error
  let _messages = []; // { id, text, from, ts }
  let _chatLog = []; // { sender, text, ts }
  let _fadeTimers = [];
  let _waveRaf = null;
  let _meterCtx = null;
  let _meterAnalyser = null;
  let _wasPausedByLifecycle = false;

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function ensureStyles() {
    if (typeof document === 'undefined' || document.getElementById('rvc-style')) return;
    const st = document.createElement('style');
    st.id = 'rvc-style';
    st.textContent = `
      @keyframes rvcFadePop {
        0% { transform: translate3d(0, 8px, 0) scale(0.92); opacity: 0; }
        12% { transform: translate3d(0, 0, 0) scale(1); opacity: 1; }
        82% { transform: translate3d(0, 0, 0) scale(1); opacity: 1; }
        100% { transform: translate3d(0, -10px, 0) scale(0.94); opacity: 0; }
      }
      .rvc-bubble { animation: rvcFadePop 4s ease forwards; will-change: transform, opacity; }
    `;
    document.head.appendChild(st);
  }

  function updateStatusUI() {
    const dot = document.getElementById('rvc-status-dot');
    const micBtn = document.getElementById('rvc-mic-btn');
    const spkBtn = document.getElementById('rvc-spk-btn');
    if (dot) {
      dot.className = _status === 'live'
        ? 'w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]'
        : _status === 'connecting'
          ? 'w-2 h-2 rounded-full bg-amber-400 animate-pulse'
          : 'w-2 h-2 rounded-full bg-slate-500';
    }
    if (micBtn) {
      micBtn.className = _micOn
        ? 'btn-3d px-2 py-1 rounded-xl bg-emerald-500 text-slate-950 font-black text-[10px]'
        : 'btn-3d px-2 py-1 rounded-xl bg-white/10 text-slate-200 font-black text-[10px] border border-white/15';
      micBtn.textContent = _micOn ? '🎤 ON' : '🎙️ OFF';
    }
    if (spkBtn) {
      spkBtn.className = _spkOn
        ? 'btn-3d px-2 py-1 rounded-xl bg-cyan-500/25 border border-cyan-300/50 text-cyan-100 font-black text-[10px]'
        : 'btn-3d px-2 py-1 rounded-xl bg-rose-500/20 border border-rose-300/40 text-rose-200 font-black text-[10px]';
      spkBtn.textContent = _spkOn ? '🔊' : '🔇';
    }
  }

  function pushEphemeralBubble(text, from = 'me') {
    const clean = String(text || '').trim().slice(0, 60);
    if (!clean) return;
    ensureStyles();
    const id = 'm_' + Date.now() + '_' + Math.floor(Math.random() * 999);
    _messages.push({ id, text: clean, from, ts: Date.now() });
    if (_messages.length > 4) _messages = _messages.slice(-4);
    renderBubbles();
    const tid = setTimeout(() => {
      _messages = _messages.filter((m) => m.id !== id);
      renderBubbles();
      _fadeTimers = _fadeTimers.filter((x) => x !== tid);
    }, 4050);
    _fadeTimers.push(tid);
  }

  function renderBubbles() {
    const box = document.getElementById('rvc-bubbles');
    if (!box) return;
    box.innerHTML = _messages.map((m) => `
      <div class="rvc-bubble px-2.5 py-1 rounded-full text-[11px] font-black shadow-lg ${m.from === 'me' ? 'bg-amber-400/95 text-slate-950 self-end' : 'bg-cyan-500/90 text-slate-950 self-start'}">${esc(m.text)}</div>
    `).join('');
  }

  function getSigRef(code) {
    const fb = root.FirebaseBackend;
    if (!fb || !fb.db || typeof fb.db.collection !== 'function' || !code) return null;
    return fb.db.collection(SIGNAL_COL).doc(String(code).toUpperCase());
  }

  async function ensurePeerConnection() {
    if (_pc) return _pc;
    if (typeof root.RTCPeerConnection !== 'function') {
      _status = 'error';
      updateStatusUI();
      return null;
    }
    const pc = new root.RTCPeerConnection(ICE_CFG);
    _pc = pc;
    _status = 'connecting';
    updateStatusUI();

    pc.onconnectionstatechange = () => {
      if (pc.connectionState === 'connected') _status = 'live';
      else if (pc.connectionState === 'failed' || pc.connectionState === 'closed') _status = 'idle';
      updateStatusUI();
    };
    pc.ontrack = (ev) => {
      if (!_remoteAudio && typeof document !== 'undefined') {
        _remoteAudio = document.createElement('audio');
        _remoteAudio.autoplay = true;
        _remoteAudio.playsInline = true;
        _remoteAudio.muted = !_spkOn;
        document.body.appendChild(_remoteAudio);
      }
      if (_remoteAudio && ev.streams && ev.streams[0]) {
        _remoteAudio.srcObject = ev.streams[0];
        _remoteAudio.muted = !_spkOn;
        _remoteAudio.play().catch(() => {});
      }
    };
    pc.onicecandidate = (ev) => {
      if (!ev.candidate || !_roomCode) return;
      const ref = getSigRef(_roomCode);
      if (ref) {
        const field = _role === 'host' ? 'hostIce' : 'guestIce';
        ref.set({ [field]: JSON.stringify(ev.candidate), updatedAt: Date.now() }, { merge: true }).catch(() => {});
      }
    };

    if (_role === 'host') {
      _dc = pc.createDataChannel('ephemeral-chat', { ordered: true });
      bindDataChannel(_dc);
    } else {
      pc.ondatachannel = (ev) => {
        _dc = ev.channel;
        bindDataChannel(_dc);
      };
    }
    return pc;
  }

  function bindDataChannel(dc) {
    if (!dc) return;
    dc.onopen = () => { _status = 'live'; updateStatusUI(); };
    dc.onmessage = (ev) => {
      try {
        const msg = JSON.parse(String(ev.data || '{}'));
        if (msg && msg.text) pushEphemeralBubble(msg.text, 'peer');
      } catch (e) {}
    };
    dc.onclose = () => { if (_status === 'live') _status = 'idle'; updateStatusUI(); };
  }

  async function joinRoom(code, role = 'host') {
    const clean = String(code || '').replace(/[^A-Za-z0-9]/g, '').toUpperCase().slice(0, 6);
    if (clean.length !== 6) return;
    if (_roomCode === clean && _pc) return;
    leave(false);
    _roomCode = clean;
    _role = role === 'guest' ? 'guest' : 'host';
    const pc = await ensurePeerConnection();
    const ref = getSigRef(_roomCode);
    if (!pc || !ref) return;

    try {
      if (_role === 'host') {
        const offer = await pc.createOffer({ offerToReceiveAudio: true });
        await pc.setLocalDescription(offer);
        await ref.set({
          offer: JSON.stringify(offer),
          updatedAt: Date.now(),
          expiresAt: Date.now() + 2 * 60 * 60 * 1000
        }, { merge: true });
      }
      _unsubSig = ref.onSnapshot(async (doc) => {
        if (!doc || !doc.exists || !_pc) return;
        const d = doc.data() || {};
        try {
          if (_role === 'guest' && d.offer && !_pc.remoteDescription) {
            await _pc.setRemoteDescription(new root.RTCSessionDescription(JSON.parse(d.offer)));
            const answer = await _pc.createAnswer();
            await _pc.setLocalDescription(answer);
            await ref.set({ answer: JSON.stringify(answer), updatedAt: Date.now() }, { merge: true });
          } else if (_role === 'host' && d.answer && !_pc.remoteDescription) {
            await _pc.setRemoteDescription(new root.RTCSessionDescription(JSON.parse(d.answer)));
          }
          const iceStr = _role === 'host' ? d.guestIce : d.hostIce;
          if (iceStr && _pc.remoteDescription) {
            await _pc.addIceCandidate(new root.RTCIceCandidate(JSON.parse(iceStr))).catch(() => {});
          }
        } catch (e) {}
      }, () => {});
    } catch (e) {}
  }

  function stopWaveMeter() {
    if (_waveRaf) { cancelAnimationFrame(_waveRaf); _waveRaf = null; }
    try { if (_meterCtx && _meterCtx.close) _meterCtx.close().catch(() => {}); } catch (e) {}
    _meterCtx = null; _meterAnalyser = null;
    const bars = typeof document !== 'undefined' ? document.querySelectorAll('.rvc-wave-bar') : [];
    bars.forEach((b) => { b.style.height = '4px'; });
  }

  function startWaveMeter(stream) {
    stopWaveMeter();
    if (!stream || typeof root.AudioContext !== 'function' && typeof root.webkitAudioContext !== 'function') return;
    try {
      const AC = root.AudioContext || root.webkitAudioContext;
      _meterCtx = new AC();
      const src = _meterCtx.createMediaStreamSource(stream);
      _meterAnalyser = _meterCtx.createAnalyser();
      _meterAnalyser.fftSize = 32;
      src.connect(_meterAnalyser);
      const buf = new Uint8Array(_meterAnalyser.frequencyBinCount);
      const tick = () => {
        if (!_meterAnalyser || (typeof document !== 'undefined' && document.hidden)) { stopWaveMeter(); return; }
        _meterAnalyser.getByteFrequencyData(buf);
        const bars = document.querySelectorAll('.rvc-wave-bar');
        bars.forEach((b, i) => {
          const v = buf[Math.min(buf.length - 1, i + 1)] || 0;
          b.style.height = `${Math.max(4, Math.min(18, 4 + Math.round((v / 255) * 14)))}px`;
        });
        _waveRaf = requestAnimationFrame(tick);
      };
      _waveRaf = requestAnimationFrame(tick);
    } catch (e) {}
  }

  function getChatColRef(code) {
    const fb = root.FirebaseBackend;
    if (!fb || !fb.db || typeof fb.db.collection !== 'function' || !code) return null;
    return fb.db.collection('arcade_rooms').doc(String(code).toUpperCase()).collection('messages');
  }

  function bindChatListener(code) {
    if (typeof _unsubChat === 'function') { try { _unsubChat(); } catch (e) {} _unsubChat = null; }
    const col = getChatColRef(code);
    if (!col || !col.orderBy) return;
    try {
      _unsubChat = col.orderBy('ts', 'desc').limit(18).onSnapshot((snap) => {
        if (!snap || !snap.docs) return;
        const rows = snap.docs.map((d) => d.data() || {}).reverse();
        _chatLog = rows;
        renderChatLog();
      }, () => {});
    } catch (e) {}
  }

  function renderChatLog() {
    const el = document.getElementById('rvc-chat-log');
    if (!el) return;
    if (!_chatLog.length) {
      el.innerHTML = `<div class="text-[10px] text-slate-400 text-center py-2">বন্ধুর সাথে এখানে চ্যাট করুন…</div>`;
      return;
    }
    el.innerHTML = _chatLog.map((m) => `
      <div class="text-[10.5px] leading-snug"><span class="font-black text-amber-300">${esc(m.sender || 'Player')}:</span> <span class="text-white">${esc(m.text || '')}</span></div>
    `).join('');
    el.scrollTop = el.scrollHeight;
  }

  function toggleChat() {
    _chatOpen = !_chatOpen;
    const panel = document.getElementById('rvc-chat-drawer');
    if (panel) panel.classList.toggle('hidden', !_chatOpen);
    if (_chatOpen) renderChatLog();
  }

  function getMyDisplayName() {
    try {
      const p = root.StateStore && root.StateStore.state && root.StateStore.state.player;
      return String((p && p.name) || 'Player').slice(0, 18);
    } catch (e) { return 'Player'; }
  }

  async function toggleMic() {
    if (!_micOn) {
      if (!root.navigator || !root.navigator.mediaDevices || !root.navigator.mediaDevices.getUserMedia) {
        if (root.UIRenderer && root.UIRenderer.showToast) root.UIRenderer.showToast('মাইক অনুমতি পাওয়া যায়নি', '🎙️');
        return false;
      }
      try {
        _localStream = await root.navigator.mediaDevices.getUserMedia({ audio: true, video: false });
        _micOn = true;
        startWaveMeter(_localStream);
        if (_pc) {
          _localStream.getTracks().forEach((tr) => _pc.addTrack(tr, _localStream));
          // Clean renegotiation when turning mic on mid-call
          if (_role === 'host' && _pc.signalingState === 'stable') {
            try {
              const offer = await _pc.createOffer();
              await _pc.setLocalDescription(offer);
              const ref = getSigRef(_roomCode);
              if (ref) await ref.set({ offer: JSON.stringify(offer), updatedAt: Date.now() }, { merge: true });
            } catch (e) {}
          }
        }
        pushEphemeralBubble('🎤 মাইক চালু', 'me');
      } catch (e) {
        _micOn = false;
        if (root.UIRenderer && root.UIRenderer.showToast) root.UIRenderer.showToast('মাইক অনুমতি দিন', '⚠️');
      }
    } else {
      stopWaveMeter();
      if (_localStream) {
        _localStream.getTracks().forEach((t) => t.stop());
        _localStream = null;
      }
      _micOn = false;
      pushEphemeralBubble('🎙️ মাইক বন্ধ', 'me');
    }
    updateStatusUI();
    return _micOn;
  }

  function toggleSpeaker() {
    _spkOn = !_spkOn;
    if (_remoteAudio) _remoteAudio.muted = !_spkOn;
    updateStatusUI();
    return _spkOn;
  }

  function sendQuick(text) {
    const clean = String(text || '').trim().slice(0, 80);
    if (!clean) return;
    pushEphemeralBubble(clean, 'me');
    if (_dc && _dc.readyState === 'open') {
      try { _dc.send(JSON.stringify({ text: clean, ts: Date.now() })); } catch (e) {}
    }
    const col = _roomCode ? getChatColRef(_roomCode) : null;
    if (col && typeof col.add === 'function') {
      col.add({ sender: getMyDisplayName(), text: clean, ts: Date.now() }).catch(() => {});
    } else {
      _chatLog.push({ sender: getMyDisplayName(), text: clean, ts: Date.now() });
      if (_chatLog.length > 18) _chatLog = _chatLog.slice(-18);
      renderChatLog();
    }
  }

  function sendTextFromUI() {
    const inp = document.getElementById('rvc-chat-inp');
    if (!inp) return;
    const val = inp.value.trim();
    if (!val) return;
    sendQuick(val);
    inp.value = '';
  }

  function leave(deleteSignal = true) {
    stopWaveMeter();
    _fadeTimers.forEach((id) => clearTimeout(id));
    _fadeTimers = [];
    _messages = [];
    _chatLog = [];
    renderBubbles();
    if (typeof _unsubSig === 'function') { try { _unsubSig(); } catch (e) {} _unsubSig = null; }
    if (typeof _unsubChat === 'function') { try { _unsubChat(); } catch (e) {} _unsubChat = null; }
    if (deleteSignal && _roomCode) {
      const ref = getSigRef(_roomCode);
      if (ref && typeof ref.delete === 'function') ref.delete().catch(() => {});
    }
    if (_dc) { try { _dc.close(); } catch (e) {} _dc = null; }
    if (_pc) { try { _pc.close(); } catch (e) {} _pc = null; }
    if (_localStream) { _localStream.getTracks().forEach((t) => t.stop()); _localStream = null; }
    if (_remoteAudio) { try { _remoteAudio.pause(); _remoteAudio.srcObject = null; _remoteAudio.remove(); } catch (e) {} _remoteAudio = null; }
    _roomCode = '';
    _micOn = false;
    _status = 'idle';
    updateStatusUI();
  }

  function renderFloatingBar(roomCode) {
    const code = String(roomCode || '').trim().toUpperCase();
    if (code && code.length === 6 && _roomCode !== code) {
      setTimeout(() => {
        joinRoom(code, (root.CrystalArcadePlus && root.CrystalArcadePlus.FriendRooms && root.CrystalArcadePlus.FriendRooms.role) || 'host');
        bindChatListener(code);
      }, 80);
    }
    ensureStyles();
    return `
      <div id="rvc-floating-wrap" class="rounded-2xl bg-slate-950/90 border border-cyan-400/45 p-2 space-y-1.5 shadow-[0_6px_22px_rgba(34,211,238,0.2)]">
        <div id="rvc-bubbles" class="flex flex-col gap-1 min-h-0"></div>
        <div class="flex items-center justify-between gap-1.5 flex-wrap">
          <div class="flex items-center gap-1.5">
            <span id="rvc-status-dot" class="w-2 h-2 rounded-full ${_status === 'live' ? 'bg-emerald-400' : 'bg-amber-400'}"></span>
            <button id="rvc-mic-btn" type="button" onclick="RoomVoiceChat.toggleMic()" class="btn-3d px-2 py-1 rounded-xl ${_micOn ? 'bg-emerald-500 text-slate-950' : 'bg-white/10 text-slate-200 border border-white/15'} font-black text-[10px]">${_micOn ? '🎤 ON' : '🎙️ OFF'}</button>
            <div id="rvc-wave" class="flex items-end gap-0.5 h-5 px-0.5" aria-hidden="true">
              <span class="rvc-wave-bar w-1 bg-emerald-400 rounded-full transition-all" style="height:4px;"></span>
              <span class="rvc-wave-bar w-1 bg-cyan-400 rounded-full transition-all" style="height:4px;"></span>
              <span class="rvc-wave-bar w-1 bg-amber-300 rounded-full transition-all" style="height:4px;"></span>
              <span class="rvc-wave-bar w-1 bg-cyan-400 rounded-full transition-all" style="height:4px;"></span>
              <span class="rvc-wave-bar w-1 bg-emerald-400 rounded-full transition-all" style="height:4px;"></span>
            </div>
            <button id="rvc-spk-btn" type="button" onclick="RoomVoiceChat.toggleSpeaker()" class="btn-3d px-2 py-1 rounded-xl ${_spkOn ? 'bg-cyan-500/25 border border-cyan-300/50 text-cyan-100' : 'bg-rose-500/20 border border-rose-300/40 text-rose-200'} font-black text-[10px]">${_spkOn ? '🔊' : '🔇'}</button>
            <button type="button" onclick="RoomVoiceChat.toggleChat()" class="btn-3d px-2 py-1 rounded-xl bg-indigo-500/30 border border-indigo-300/45 text-indigo-100 font-black text-[10px]">💬</button>
          </div>
          <div class="flex items-center gap-1">
            ${QUICK_EMOJIS.map((em) => `<button type="button" onclick="RoomVoiceChat.sendQuick('${em}')" class="btn-3d w-7 h-7 rounded-lg bg-white/10 border border-white/15 text-sm flex items-center justify-center">${em}</button>`).join('')}
          </div>
        </div>
        <div id="rvc-chat-drawer" class="${_chatOpen ? '' : 'hidden'} rounded-xl bg-slate-900/90 border border-white/15 p-2 space-y-1.5">
          <div id="rvc-chat-log" class="max-h-24 overflow-y-auto no-scrollbar space-y-1"></div>
          <div class="flex gap-1.5">
            <input id="rvc-chat-inp" type="text" maxlength="80" placeholder="ছোট মেসেজ লিখুন..." onkeydown="if(event.key==='Enter')RoomVoiceChat.sendTextFromUI()" class="flex-1 min-w-0 rounded-xl bg-white/10 border border-white/20 px-2.5 py-1 text-[10.5px] text-white placeholder-slate-400 focus:outline-none focus:border-cyan-300" />
            <button type="button" onclick="RoomVoiceChat.sendTextFromUI()" class="btn-3d px-2.5 py-1 rounded-xl bg-amber-400 text-slate-950 font-black text-[10px]">পাঠান</button>
          </div>
        </div>
      </div>
    `;
  }

  /* --------------------------------------------------------------------------
   * GLOBAL AUTO-PAUSE ALL AUDIO & TTS ON SCREEN LOCK / APP MINIMIZE
   * -------------------------------------------------------------------------- */
  function pauseAllAudioNow() {
    _wasPausedByLifecycle = true;
    stopWaveMeter();
    try { if ('speechSynthesis' in root) root.speechSynthesis.cancel(); } catch (e) {}
    try {
      if (root.Capacitor && root.Capacitor.Plugins && root.Capacitor.Plugins.TextToSpeech) {
        root.Capacitor.Plugins.TextToSpeech.stop().catch(() => {});
      }
    } catch (e) {}
    try { if (root.HumanVoiceEngine && root.HumanVoiceEngine.stop) root.HumanVoiceEngine.stop(); } catch (e) {}
    try { if (root.NaturalVoiceEngine && root.NaturalVoiceEngine.stop) root.NaturalVoiceEngine.stop(); } catch (e) {}
    try { if (root.VoiceEngine && root.VoiceEngine.stop) root.VoiceEngine.stop(); } catch (e) {}
    try { if (root.EpicMusicEngine && root.EpicMusicEngine.suspendAudio) root.EpicMusicEngine.suspendAudio(); } catch (e) {}
    try { if (root.RhymesStudio && root.RhymesStudio.suspendAudio) root.RhymesStudio.suspendAudio(); } catch (e) {}
    try { if (root.CrystalArcadePlus && root.CrystalArcadePlus.CrystalAudio && root.CrystalArcadePlus.CrystalAudio.ctx && root.CrystalArcadePlus.CrystalAudio.ctx.state === 'running') root.CrystalArcadePlus.CrystalAudio.ctx.suspend().catch(() => {}); } catch (e) {}
    try { if (root.NaturalAmbientAudio && root.NaturalAmbientAudio.stop) root.NaturalAmbientAudio.stop(); } catch (e) {}
    try {
      if (typeof document !== 'undefined' && document.querySelectorAll) {
        document.querySelectorAll('audio').forEach((el) => { try { if (!el.paused) el.pause(); } catch (e) {} });
      }
    } catch (e) {}
  }

  function resumeActiveAudioIfAllowed() {
    if (!_wasPausedByLifecycle) return;
    _wasPausedByLifecycle = false;
    try {
      if (root.EpicMusicEngine && root.EpicMusicEngine.resumeAudio && root.EpicMusicEngine.isEnabled && root.EpicMusicEngine.isEnabled()) {
        root.EpicMusicEngine.resumeAudio();
      }
    } catch (e) {}
    try { if (root.RhymesStudio && root.RhymesStudio.resumeAudio) root.RhymesStudio.resumeAudio(); } catch (e) {}
  }

  if (typeof document !== 'undefined' && document.addEventListener) {
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) pauseAllAudioNow();
      else resumeActiveAudioIfAllowed();
    });
  }
  if (typeof root !== 'undefined' && root.addEventListener) {
    root.addEventListener('pagehide', pauseAllAudioNow);
    root.addEventListener('blur', pauseAllAudioNow);
    root.addEventListener('focus', resumeActiveAudioIfAllowed);
  }
  // Capacitor @capacitor/app appStateChange listener for native Android screen lock / Home button
  try {
    if (root.Capacitor && root.Capacitor.Plugins && root.Capacitor.Plugins.App && root.Capacitor.Plugins.App.addListener) {
      root.Capacitor.Plugins.App.addListener('appStateChange', (state) => {
        if (!state || !state.isActive) pauseAllAudioNow();
        else resumeActiveAudioIfAllowed();
      });
    }
  } catch (e) {}

  root.RoomVoiceChat = {
    QUICK_EMOJIS,
    joinRoom,
    leave,
    toggleMic,
    toggleSpeaker,
    toggleChat,
    sendQuick,
    sendTextFromUI,
    renderFloatingBar,
    pauseAllAudioNow,
    resumeActiveAudioIfAllowed
  };
})(window);
