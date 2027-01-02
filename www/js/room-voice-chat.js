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
  let _sideOpen = false;
  let _unread = 0;
  let _status = 'idle'; // idle | connecting | live | error
  let _messages = []; // { id, text, from, ts }
  let _chatLog = []; // { sender, text, ts }
  let _fadeTimers = [];
  let _waveRaf = null;
  let _meterCtx = null;
  let _meterAnalyser = null;
  let _wasPausedByLifecycle = false;
  let _voiceRec = null;
  let _isRecordingNote = false;
  let _lastSeenMsgTs = 0;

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
    pushUnreadIfClosed(from);
    renderBubbles();
    const tid = setTimeout(() => {
      _messages = _messages.filter((m) => m.id !== id);
      renderBubbles();
      _fadeTimers = _fadeTimers.filter((x) => x !== tid);
    }, 4050);
    _fadeTimers.push(tid);
  }

  function renderBubbles() {
    const html = _messages.map((m) => `
      <div class="rvc-bubble px-2.5 py-1 rounded-full text-[11px] font-black shadow-lg ${m.from === 'me' ? 'bg-amber-400/95 text-slate-950 self-end' : 'bg-cyan-500/90 text-slate-950 self-start'}">${esc(m.text)}</div>
    `).join('');
    const box = document.getElementById('rvc-bubbles');
    if (box) box.innerHTML = html;
    const toast = document.getElementById('rvc-toast-bubbles');
    if (toast) toast.innerHTML = html;
    const badge = document.getElementById('rvc-side-unread');
    if (badge) {
      if (_unread > 0 && !_sideOpen) {
        badge.textContent = _unread > 9 ? '9+' : String(_unread);
        badge.classList.remove('hidden');
      } else {
        badge.classList.add('hidden');
      }
    }
  }

  function pushUnreadIfClosed(from) {
    if (!_sideOpen && from !== 'me') {
      _unread += 1;
      const badge = document.getElementById('rvc-side-unread');
      if (badge) {
        badge.textContent = _unread > 9 ? '9+' : String(_unread);
        badge.classList.remove('hidden');
      }
    }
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
    if (clean.length < 4 || clean.length > 6) return;
    if (_roomCode === clean && _pc) return;
    leave(false);
    _roomCode = clean;
    _role = role === 'guest' ? 'guest' : 'host';
    bindChatListener(clean);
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
        const newest = rows.length ? rows[rows.length - 1] : null;
        if (newest && Number(newest.ts || 0) > _lastSeenMsgTs) {
          if (_lastSeenMsgTs > 0 && newest.senderUid && newest.senderUid !== getMyUid()) {
            if (newest.type === 'emote') {
              pushEphemeralBubble(`${newest.sender || 'বন্ধু'}: ${newest.text || ''}`, 'peer');
            } else if (newest.type === 'voice-audio' || newest.type === 'voice-text') {
              pushEphemeralBubble(`🎙️ ${newest.sender || 'বন্ধু'}: ${newest.text || 'ভয়েস মেসেজ'}`, 'peer');
            } else if (newest.text) {
              pushEphemeralBubble(`${newest.sender || 'বন্ধু'}: ${newest.text}`, 'peer');
            }
          }
          _lastSeenMsgTs = Number(newest.ts || Date.now());
        }
        _chatLog = rows;
        renderChatLog();
      }, () => {});
    } catch (e) {}
  }

  function getMyUid() {
    try {
      return (root.FirebaseBackend && root.FirebaseBackend.uid) ? String(root.FirebaseBackend.uid) : _role;
    } catch (e) { return _role; }
  }

  function renderChatLog() {
    const el = document.getElementById('rvc-chat-log');
    if (!el) return;
    if (!_chatLog.length) {
      el.innerHTML = `<div class="text-[10px] text-slate-400 text-center py-2">বন্ধুর সাথে এখানে চ্যাট বা ভয়েস নোট পাঠান…</div>`;
      return;
    }
    el.innerHTML = _chatLog.map((m) => {
      const sender = esc(m.sender || 'Player');
      if (m.type === 'voice-audio' && typeof m.audioData === 'string' && /^data:audio\//i.test(m.audioData)) {
        return `<div class="text-[10px] leading-snug space-y-0.5"><span class="font-black text-emerald-300">🎙️ ${sender}:</span> <audio controls preload="none" src="${m.audioData.replace(/"/g, '')}" class="w-full h-7 mt-0.5"></audio></div>`;
      }
      if (m.type === 'voice-text') {
        return `<div class="text-[10.5px] leading-snug"><span class="font-black text-emerald-300">🗣️ ${sender}:</span> <span class="text-emerald-100 italic">${esc(m.text || '')}</span></div>`;
      }
      if (m.type === 'emote') {
        return `<div class="text-[10.5px] leading-snug"><span class="font-black text-fuchsia-300">${sender}:</span> <span class="text-base align-middle">${esc(m.text || '')}</span></div>`;
      }
      return `<div class="text-[10.5px] leading-snug"><span class="font-black text-amber-300">${sender}:</span> <span class="text-white">${esc(m.text || '')}</span></div>`;
    }).join('');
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

  function pushChatMessage(payload) {
    const msg = Object.assign({
      sender: getMyDisplayName(),
      senderUid: getMyUid(),
      ts: Date.now(),
      type: 'text'
    }, payload || {});
    _lastSeenMsgTs = Math.max(_lastSeenMsgTs, msg.ts);
    const col = _roomCode ? getChatColRef(_roomCode) : null;
    if (col && typeof col.add === 'function') {
      col.add(msg).catch(() => {});
    } else {
      _chatLog.push(msg);
      if (_chatLog.length > 18) _chatLog = _chatLog.slice(-18);
      renderChatLog();
    }
  }

  function sendQuick(text, isEmote = false) {
    const clean = String(text || '').trim().slice(0, 80);
    if (!clean) return;
    const type = isEmote || QUICK_EMOJIS.includes(clean) ? 'emote' : 'text';
    pushEphemeralBubble(clean, 'me');
    if (_dc && _dc.readyState === 'open') {
      try { _dc.send(JSON.stringify({ text: clean, type, ts: Date.now() })); } catch (e) {}
    }
    pushChatMessage({ text: clean, type });
  }

  function toggleVoiceNote() {
    const btn = document.getElementById('rvc-vnote-btn');
    if (_isRecordingNote && _voiceRec) {
      try { _voiceRec.stop(); } catch (e) {}
      _isRecordingNote = false;
      if (btn) btn.textContent = '🗣️ ভয়েস নোট';
      return;
    }
    const SR = root.SpeechRecognition || root.webkitSpeechRecognition;
    if (SR) {
      try {
        const rec = new SR();
        rec.lang = 'bn-IN';
        rec.interimResults = false;
        rec.maxAlternatives = 1;
        _voiceRec = rec;
        _isRecordingNote = true;
        if (btn) btn.textContent = '⏹ শুনছি...';
        rec.onresult = (ev) => {
          const txt = ev && ev.results && ev.results[0] && ev.results[0][0] ? ev.results[0][0].transcript : '';
          if (txt && txt.trim()) {
            pushEphemeralBubble(`🗣️ ${txt.trim().slice(0, 50)}`, 'me');
            pushChatMessage({ text: txt.trim().slice(0, 120), type: 'voice-text' });
            _chatOpen = true;
            const panel = document.getElementById('rvc-chat-drawer');
            if (panel) panel.classList.remove('hidden');
          }
        };
        rec.onerror = () => {
          startAudioClipFallback();
        };
        rec.onend = () => {
          _isRecordingNote = false;
          _voiceRec = null;
          const b2 = document.getElementById('rvc-vnote-btn');
          if (b2) b2.textContent = '🗣️ ভয়েস নোট';
        };
        rec.start();
        return;
      } catch (e) {}
    }
    startAudioClipFallback();
  }

  async function startAudioClipFallback() {
    const btn = document.getElementById('rvc-vnote-btn');
    if (!root.navigator || !root.navigator.mediaDevices || !root.navigator.mediaDevices.getUserMedia || typeof root.MediaRecorder !== 'function') {
      if (root.UIRenderer && root.UIRenderer.showToast) root.UIRenderer.showToast('ভয়েস নোট সাপোর্ট নেই — চ্যাটে লিখুন', '🎙️');
      return;
    }
    try {
      const stream = await root.navigator.mediaDevices.getUserMedia({ audio: true });
      const chunks = [];
      const mr = new root.MediaRecorder(stream);
      _voiceRec = mr;
      _isRecordingNote = true;
      if (btn) btn.textContent = '⏹ রেকর্ড হচ্ছে...';
      mr.ondataavailable = (ev) => { if (ev.data && ev.data.size > 0) chunks.push(ev.data); };
      mr.onstop = () => {
        stream.getTracks().forEach((t) => t.stop());
        _isRecordingNote = false;
        _voiceRec = null;
        const b2 = document.getElementById('rvc-vnote-btn');
        if (b2) b2.textContent = '🗣️ ভয়েস নোট';
        const blob = new Blob(chunks, { type: mr.mimeType || 'audio/webm' });
        if (blob.size > 48000) {
          if (root.UIRenderer && root.UIRenderer.showToast) root.UIRenderer.showToast('ভয়েস নোট খুব বড় (সর্বোচ্চ ৩ সেকেন্ড)', '⏳');
          return;
        }
        const reader = new FileReader();
        reader.onloadend = () => {
          const dataUrl = String(reader.result || '');
          if (/^data:audio\//i.test(dataUrl)) {
            pushEphemeralBubble('🎙️ ভয়েস মেসেজ পাঠানো হয়েছে', 'me');
            pushChatMessage({ text: 'ভয়েস মেসেজ', type: 'voice-audio', audioData: dataUrl });
            _chatOpen = true;
            const panel = document.getElementById('rvc-chat-drawer');
            if (panel) panel.classList.remove('hidden');
          }
        };
        reader.readAsDataURL(blob);
      };
      mr.start();
      setTimeout(() => { if (_isRecordingNote && _voiceRec === mr) { try { mr.stop(); } catch (e) {} } }, 3200);
    } catch (e) {
      _isRecordingNote = false;
      if (btn) btn.textContent = '🗣️ ভয়েস নোট';
      if (root.UIRenderer && root.UIRenderer.showToast) root.UIRenderer.showToast('মাইক অনুমতি দিন', '⚠️');
    }
  }

  function sendTextFromUI() {
    const inp = document.getElementById('rvc-chat-inp');
    if (!inp) return;
    const val = inp.value.trim();
    if (!val) return;
    sendQuick(val, false);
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
    _sideOpen = false;
    _unread = 0;
    _status = 'idle';
    updateStatusUI();
  }

  function toggleSideDrawer(forceState) {
    _sideOpen = typeof forceState === 'boolean' ? forceState : !_sideOpen;
    if (_sideOpen) {
      _unread = 0;
      _chatOpen = true;
    }
    const drawer = document.getElementById('rvc-side-drawer');
    if (drawer) drawer.classList.toggle('bc-open', _sideOpen);
    const backdrop = document.getElementById('rvc-side-backdrop');
    if (backdrop) backdrop.classList.toggle('hidden', !_sideOpen);
    const chatDrawer = document.getElementById('rvc-chat-drawer');
    if (chatDrawer && _sideOpen) chatDrawer.classList.remove('hidden');
    const badge = document.getElementById('rvc-side-unread');
    if (badge) badge.classList.add('hidden');
  }

  function ensureRoomBound(roomCode) {
    const code = String(roomCode || '').trim().toUpperCase();
    if (code && code.length >= 4 && code.length <= 6 && _roomCode !== code) {
      setTimeout(() => {
        joinRoom(code, (root.CrystalArcadePlus && root.CrystalArcadePlus.FriendRooms && root.CrystalArcadePlus.FriendRooms.role) || 'host');
        bindChatListener(code);
      }, 80);
    }
    return code;
  }

  function renderSideDrawer(roomCode) {
    const code = ensureRoomBound(roomCode);
    if (!code) return '';
    ensureStyles();
    return `
      <div id="rvc-toast-bubbles" class="fixed right-12 top-[11%] z-[87] pointer-events-none flex flex-col items-end gap-1 max-w-[70vw]"></div>
      <button id="rvc-side-tab" type="button" onclick="RoomVoiceChat.toggleSideDrawer()" aria-label="চ্যাট ও ভয়েস" class="btn-3d fixed right-0 top-[44%] -translate-y-1/2 z-[89] flex flex-col items-center gap-1 py-2.5 px-1.5 rounded-l-2xl bg-slate-950/90 border border-r-0 border-cyan-400/70 shadow-[-4px_0_18px_rgba(34,211,238,0.32)] text-white">
        <span class="text-sm leading-none">💬</span>
        <span class="text-xs leading-none">${_micOn ? '🎤' : '🎙️'}</span>
        <span id="rvc-side-unread" class="${_unread > 0 && !_sideOpen ? '' : 'hidden'} min-w-[16px] h-4 px-1 rounded-full bg-rose-500 text-white text-[9px] font-black flex items-center justify-center">${_unread > 9 ? '9+' : _unread}</span>
      </button>
      <div id="rvc-side-backdrop" onclick="RoomVoiceChat.toggleSideDrawer(false)" class="${_sideOpen ? '' : 'hidden'} fixed inset-0 z-[87] bg-slate-950/35 backdrop-blur-[1px]"></div>
      <aside id="rvc-side-drawer" class="bc-side-drawer ${_sideOpen ? 'bc-open' : ''} flex flex-col p-3 gap-2.5 text-white">
        <div class="flex items-center justify-between border-b border-white/15 pb-2 shrink-0">
          <div class="flex items-center gap-2 min-w-0">
            <span id="rvc-status-dot" class="w-2.5 h-2.5 rounded-full ${_status === 'live' ? 'bg-emerald-400 shadow-[0_0_8px_#34d399]' : 'bg-amber-400'}"></span>
            <div class="min-w-0">
              <div class="text-xs font-black text-cyan-200 truncate">লাইভ চ্যাট ও ভয়েস</div>
              <div class="text-[9.5px] font-mono text-amber-300 tracking-widest">ROOM #${esc(code)}</div>
            </div>
          </div>
          <button type="button" onclick="RoomVoiceChat.toggleSideDrawer(false)" class="btn-3d w-7 h-7 rounded-xl bg-white/10 border border-white/15 text-xs font-black">✕</button>
        </div>
        <div class="rounded-2xl bg-white/5 border border-cyan-400/30 p-2 space-y-2 shrink-0">
          <div class="flex items-center justify-between gap-1.5">
            <button id="rvc-mic-btn" type="button" onclick="RoomVoiceChat.toggleMic()" class="btn-3d px-2.5 py-1.5 rounded-xl ${_micOn ? 'bg-emerald-500 text-slate-950' : 'bg-white/10 text-slate-200 border border-white/15'} font-black text-[10.5px]">${_micOn ? '🎤 ON' : '🎙️ OFF'}</button>
            <div id="rvc-wave" class="flex items-end gap-0.5 h-5 px-1" aria-hidden="true">
              <span class="rvc-wave-bar w-1 bg-emerald-400 rounded-full transition-all" style="height:4px;"></span>
              <span class="rvc-wave-bar w-1 bg-cyan-400 rounded-full transition-all" style="height:4px;"></span>
              <span class="rvc-wave-bar w-1 bg-amber-300 rounded-full transition-all" style="height:4px;"></span>
              <span class="rvc-wave-bar w-1 bg-cyan-400 rounded-full transition-all" style="height:4px;"></span>
              <span class="rvc-wave-bar w-1 bg-emerald-400 rounded-full transition-all" style="height:4px;"></span>
            </div>
            <button id="rvc-spk-btn" type="button" onclick="RoomVoiceChat.toggleSpeaker()" class="btn-3d px-2.5 py-1.5 rounded-xl ${_spkOn ? 'bg-cyan-500/25 border border-cyan-300/50 text-cyan-100' : 'bg-rose-500/20 border border-rose-300/40 text-rose-200'} font-black text-[10.5px]">${_spkOn ? '🔊' : '🔇'}</button>
          </div>
          <button id="rvc-vnote-btn" type="button" onclick="RoomVoiceChat.toggleVoiceNote()" class="btn-3d w-full py-1.5 rounded-xl bg-emerald-500/25 border border-emerald-300/50 text-emerald-100 font-black text-[10.5px]">🗣️ ভয়েস নোট পাঠান</button>
        </div>
        <div class="shrink-0">
          <div class="text-[9.5px] font-black text-amber-200 mb-1">কুইক ইমোজি</div>
          <div class="grid grid-cols-5 gap-1.5">
            ${QUICK_EMOJIS.map((em) => `<button type="button" onclick="RoomVoiceChat.sendQuick('${em}', true)" class="btn-3d h-9 rounded-xl bg-white/10 border border-white/15 text-lg flex items-center justify-center">${em}</button>`).join('')}
          </div>
        </div>
        <div id="rvc-bubbles" class="flex flex-col gap-1 min-h-0 shrink-0"></div>
        <div id="rvc-chat-drawer" class="flex-1 min-h-0 flex flex-col rounded-2xl bg-slate-900/90 border border-white/15 p-2 gap-2">
          <div id="rvc-chat-log" class="flex-1 min-h-0 overflow-y-auto no-scrollbar space-y-1.5">${_chatLog.map((m) => `<div class="text-[10.5px] rounded-xl px-2 py-1 ${m.sender === 'me' ? 'bg-amber-400/20 text-amber-100 text-right' : 'bg-cyan-500/20 text-cyan-100 text-left'}">${esc(m.text)}</div>`).join('')}</div>
          <div class="flex gap-1.5 shrink-0">
            <input id="rvc-chat-inp" type="text" maxlength="80" placeholder="ছোট মেসেজ লিখুন..." onkeydown="if(event.key==='Enter')RoomVoiceChat.sendTextFromUI()" style="user-select:text;-webkit-user-select:text;" class="flex-1 min-w-0 rounded-xl bg-white/10 border border-white/20 px-2.5 py-1.5 text-[11px] text-white placeholder-slate-400 focus:outline-none focus:border-cyan-300" />
            <button type="button" onclick="RoomVoiceChat.sendTextFromUI()" class="btn-3d px-3 py-1.5 rounded-xl bg-amber-400 text-slate-950 font-black text-[10.5px]">পাঠান</button>
          </div>
        </div>
      </aside>
    `;
  }

  function renderFloatingBar(roomCode) {
    return renderSideDrawer(roomCode);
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
    toggleSideDrawer,
    toggleVoiceNote,
    sendQuick,
    sendTextFromUI,
    renderSideDrawer,
    renderFloatingBar,
    pauseAllAudioNow,
    resumeActiveAudioIfAllowed
  };
})(window);
