/**
 * Brain Challenge v23 — Free Fire-Style Slide-Out Side Friend Panel
 * - Real-time Firestore presence (Online / In-Game / Offline) — ZERO fake players
 * - Search players by ID or name, send/accept/reject friend requests
 * - Instant 4-digit Room Code game invites for Carrom, Ludo, Chess, Snakes & Ladders, Archery
 */
(function (root) {
  'use strict';

  const LOCAL_FRIENDS_KEY = 'bc_friends_local_v23';
  let _open = false;
  let _tab = 'friends'; // friends | requests | search | invites
  let _friends = [];
  let _requests = [];
  let _invites = [];
  let _searchResults = [];
  let _searchTerm = '';
  let _unsubPresence = null;
  let _unsubReq = null;
  let _unsubInv = null;
  let _onlineMap = {};

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function myUid() {
    const fb = root.FirebaseBackend;
    return (fb && fb.uid) ? String(fb.uid) : '';
  }

  function myName() {
    const p = root.StateStore && root.StateStore.state && root.StateStore.state.player;
    return String((p && p.name) || 'Player').slice(0, 20);
  }

  function loadLocalFriends() {
    try { return JSON.parse(localStorage.getItem(LOCAL_FRIENDS_KEY) || '[]'); } catch (e) { return []; }
  }
  function saveLocalFriends(list) {
    try { localStorage.setItem(LOCAL_FRIENDS_KEY, JSON.stringify(list.slice(0, 50))); } catch (e) {}
  }

  function setPresence(state = 'online', gameId = '') {
    const fb = root.FirebaseBackend;
    const uid = myUid();
    if (!fb || !fb.db || !uid || typeof fb.db.collection !== 'function') return;
    fb.db.collection('presence').doc(uid).set({
      uid,
      name: myName(),
      status: state, // online | ingame | offline
      gameId: String(gameId || '').slice(0, 24),
      updatedAt: Date.now()
    }, { merge: true }).catch(() => {});
  }

  function bindListeners() {
    const fb = root.FirebaseBackend;
    const uid = myUid();
    if (!fb || !fb.db || typeof fb.db.collection !== 'function' || !uid) return;
    if (!_unsubPresence) {
      try {
        _unsubPresence = fb.db.collection('presence').limit(40).onSnapshot((snap) => {
          const map = {};
          if (snap && snap.forEach) {
            snap.forEach((d) => {
              const data = d.data() || {};
              const fresh = (Date.now() - Number(data.updatedAt || 0)) < 120000;
              map[d.id] = {
                name: String(data.name || 'Player').slice(0, 20),
                status: fresh ? (data.status || 'online') : 'offline',
                gameId: data.gameId || ''
              };
            });
          }
          _onlineMap = map;
          if (_open) renderDrawerContent();
        }, () => {});
      } catch (e) {}
    }
    if (!_unsubReq) {
      try {
        _unsubReq = fb.db.collection('friend_requests').where('toUid', '==', uid).limit(20).onSnapshot((snap) => {
          const arr = [];
          if (snap && snap.forEach) snap.forEach((d) => { const x = d.data() || {}; if (x.status === 'pending') arr.push({ id: d.id, ...x }); });
          _requests = arr;
          if (_open) renderDrawerContent();
        }, () => {});
      } catch (e) {}
    }
    if (!_unsubInv) {
      try {
        _unsubInv = fb.db.collection('game_invites').where('toUid', '==', uid).limit(15).onSnapshot((snap) => {
          const arr = [];
          if (snap && snap.forEach) snap.forEach((d) => {
            const x = d.data() || {};
            if ((Date.now() - Number(x.createdAt || 0)) < 15 * 60 * 1000) arr.push({ id: d.id, ...x });
          });
          _invites = arr;
          if (_open) renderDrawerContent();
        }, () => {});
      } catch (e) {}
    }
  }

  function ensureDrawerShell() {
    if (typeof document === 'undefined') return null;
    let host = document.getElementById('bc-friends-drawer-host');
    if (host) return host;
    host = document.createElement('div');
    host.id = 'bc-friends-drawer-host';
    document.body.appendChild(host);
    return host;
  }

  function renderStatusBadge(st) {
    if (st === 'ingame') return `<span class="inline-flex items-center gap-1 text-[9px] font-black text-amber-300"><span class="w-1.5 h-1.5 rounded-full bg-amber-400"></span>In-Game</span>`;
    if (st === 'online') return `<span class="inline-flex items-center gap-1 text-[9px] font-black text-emerald-300"><span class="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>Online</span>`;
    return `<span class="inline-flex items-center gap-1 text-[9px] font-bold text-slate-400"><span class="w-1.5 h-1.5 rounded-full bg-slate-500"></span>Offline</span>`;
  }

  async function searchPlayers() {
    const inp = document.getElementById('fd-search-inp');
    _searchTerm = inp ? inp.value.trim() : '';
    const fb = root.FirebaseBackend;
    if (!fb || !fb.db || !_searchTerm) { _searchResults = []; renderDrawerContent(); return; }
    try {
      const snap = await fb.db.collection('users').limit(30).get();
      const q = _searchTerm.toLowerCase();
      const out = [];
      snap.forEach((doc) => {
        if (doc.id === myUid()) return;
        const d = doc.data() || {};
        const nm = String(d.name || d.displayName || '').trim();
        const code = String(d.serverCode || doc.id).toLowerCase();
        if (nm.toLowerCase().includes(q) || code.includes(q)) {
          out.push({ uid: doc.id, name: nm || 'Player', code: d.serverCode || doc.id.slice(0, 6).toUpperCase() });
        }
      });
      _searchResults = out.slice(0, 12);
    } catch (e) { _searchResults = []; }
    renderDrawerContent();
  }

  async function sendFriendRequest(toUid, toName) {
    const fb = root.FirebaseBackend;
    const uid = myUid();
    if (!fb || !fb.db || !uid || !toUid) {
      if (root.UIRenderer && root.UIRenderer.showToast) root.UIRenderer.showToast('প্রথমে অনলাইনে সাইন-ইন করুন', '🌐');
      return;
    }
    try {
      await fb.db.collection('friend_requests').add({
        fromUid: uid, fromName: myName(), toUid, toName: String(toName || 'Player').slice(0, 20), status: 'pending', createdAt: Date.now()
      });
      if (root.UIRenderer && root.UIRenderer.showToast) root.UIRenderer.showToast('ফ্রেন্ড রিকোয়েস্ট পাঠানো হয়েছে!', '✅');
    } catch (e) {}
  }

  async function respondRequest(reqId, accept) {
    const req = _requests.find((r) => r.id === reqId);
    const fb = root.FirebaseBackend;
    if (fb && fb.db) {
      fb.db.collection('friend_requests').doc(reqId).set({ status: accept ? 'accepted' : 'rejected' }, { merge: true }).catch(() => {});
    }
    if (accept && req) {
      const next = loadLocalFriends().filter((f) => f.uid !== req.fromUid);
      next.unshift({ uid: req.fromUid, name: req.fromName || 'Player' });
      saveLocalFriends(next);
      _friends = next;
    }
    _requests = _requests.filter((r) => r.id !== reqId);
    renderDrawerContent();
  }

  async function sendGameInvite(toUid, gameId = 'ludo') {
    const code = String(1000 + Math.floor(Math.random() * 9000));
    const fb = root.FirebaseBackend;
    const uid = myUid();
    if (!fb || !fb.db || !uid) {
      if (root.UIRenderer && root.UIRenderer.showToast) root.UIRenderer.showToast(`রুম কোড: ${code}`, '🎮');
      return;
    }
    try {
      await fb.db.collection('game_invites').add({
        fromUid: uid, fromName: myName(), toUid, gameId, roomCode: code, createdAt: Date.now()
      });
      if (root.UIRenderer && root.UIRenderer.showToast) root.UIRenderer.showToast(`ইনভাইট পাঠানো হয়েছে! কোড: ${code}`, '📲');
    } catch (e) {}
  }

  function acceptInvite(invId, gameId, roomCode) {
    _invites = _invites.filter((x) => x.id !== invId);
    close();
    if (root.ArcadeGames && root.ArcadeGames.launch) root.ArcadeGames.launch(gameId);
    setTimeout(() => {
      const cap = root.CrystalArcadePlus;
      if (!cap) return;
      if (gameId === 'ludo' && cap.ludoJoinRoom) cap.ludoJoinRoom(roomCode);
      else if (gameId === 'carrom' && cap.crJoinRoom) cap.crJoinRoom(roomCode);
      else if (gameId === 'snakes-ladders' && cap.snkJoinRoom) cap.snkJoinRoom(roomCode);
      else if (gameId === 'chess' && cap.chJoinRoom) cap.chJoinRoom(roomCode);
    }, 180);
  }

  function renderDrawerContent() {
    const host = ensureDrawerShell();
    if (!host) return;
    if (!_open) { host.innerHTML = ''; return; }
    _friends = loadLocalFriends();
    const uid = myUid();
    const reqBadge = _requests.length ? ` (${_requests.length})` : '';
    const invBadge = _invites.length ? ` (${_invites.length})` : '';

    let body = '';
    if (_tab === 'requests') {
      body = _requests.length
        ? _requests.map((r) => `
          <div class="rounded-xl bg-slate-900/80 border border-white/15 p-2.5 flex items-center justify-between gap-2">
            <span class="text-xs font-bold text-white truncate">${esc(r.fromName || 'Player')}</span>
            <div class="flex gap-1">
              <button type="button" onclick="FriendsDrawer.respondRequest('${esc(r.id)}', true)" class="px-2 py-1 rounded-lg bg-emerald-500 text-slate-950 text-[10px] font-black">✓</button>
              <button type="button" onclick="FriendsDrawer.respondRequest('${esc(r.id)}', false)" class="px-2 py-1 rounded-lg bg-rose-500/80 text-white text-[10px] font-black">✕</button>
            </div>
          </div>`).join('')
        : `<div class="text-center text-[11px] text-slate-400 py-8">কোনো নতুন রিকোয়েস্ট নেই</div>`;
    } else if (_tab === 'invites') {
      body = _invites.length
        ? _invites.map((inv) => `
          <div class="rounded-xl bg-slate-900/80 border border-amber-400/40 p-2.5 space-y-1.5">
            <div class="text-xs font-black text-amber-200">${esc(inv.fromName || 'Friend')} → ${esc(inv.gameId)}</div>
            <div class="flex items-center justify-between gap-2">
              <span class="font-mono text-xs text-cyan-300 font-bold">Code: ${esc(inv.roomCode)}</span>
              <button type="button" onclick="FriendsDrawer.acceptInvite('${esc(inv.id)}','${esc(inv.gameId)}','${esc(inv.roomCode)}')" class="px-2.5 py-1 rounded-lg bg-emerald-500 text-slate-950 text-[10px] font-black">Join</button>
            </div>
          </div>`).join('')
        : `<div class="text-center text-[11px] text-slate-400 py-8">কোনো গেম ইনভাইট নেই</div>`;
    } else if (_tab === 'search') {
      body = `
        <div class="flex gap-1.5 mb-2.5">
          <input id="fd-search-inp" value="${esc(_searchTerm)}" type="text" placeholder="নাম বা ID খুঁজুন..." onkeydown="if(event.key==='Enter')FriendsDrawer.searchPlayers()" class="flex-1 min-w-0 rounded-xl bg-slate-900 border border-white/20 px-2.5 py-1.5 text-xs text-white" />
          <button type="button" onclick="FriendsDrawer.searchPlayers()" class="btn-3d px-3 py-1.5 rounded-xl bg-cyan-400 text-slate-950 text-xs font-black">খুঁজুন</button>
        </div>
        ${_searchResults.length ? _searchResults.map((p) => `
          <div class="rounded-xl bg-slate-900/80 border border-white/15 p-2.5 flex items-center justify-between gap-2 mb-1.5">
            <div class="min-w-0">
              <div class="text-xs font-black text-white truncate">${esc(p.name)}</div>
              <div class="text-[9.5px] text-slate-400 font-mono">${esc(p.code)}</div>
            </div>
            <button type="button" onclick="FriendsDrawer.sendFriendRequest('${esc(p.uid)}','${esc(p.name)}')" class="px-2.5 py-1 rounded-lg bg-amber-400 text-slate-950 text-[10px] font-black shrink-0">+ Add</button>
          </div>`).join('') : `<div class="text-center text-[11px] text-slate-400 py-6">${uid ? 'নাম বা প্লেয়ার ID লিখে খুঁজুন' : 'অনলাইনে খেলতে Profile থেকে Sign-In করুন'}</div>`}
      `;
    } else {
      body = _friends.length
        ? _friends.map((f) => {
          const pres = _onlineMap[f.uid] || { status: 'offline' };
          return `
            <div class="rounded-xl bg-slate-900/80 border border-white/15 p-2.5 flex items-center justify-between gap-2 mb-1.5">
              <div class="min-w-0">
                <div class="text-xs font-black text-white truncate">${esc(f.name)}</div>
                ${renderStatusBadge(pres.status)}
              </div>
              <button type="button" onclick="FriendsDrawer.sendGameInvite('${esc(f.uid)}','ludo')" class="btn-3d px-2.5 py-1 rounded-lg bg-fuchsia-500 text-white text-[10px] font-black shrink-0">Invite</button>
            </div>`;
        }).join('')
        : `<div class="text-center text-[11px] text-slate-300 py-6 space-y-2">
            <div>এখনো কোনো বন্ধু যুক্ত নেই।</div>
            <button type="button" onclick="FriendsDrawer.setTab('search')" class="px-3 py-1.5 rounded-xl bg-cyan-400 text-slate-950 text-[10.5px] font-black">🔍 বন্ধু খুঁজুন</button>
          </div>`;
    }

    host.innerHTML = `
      <div class="fixed inset-0 z-[90] flex justify-end" onclick="if(event.target===this)FriendsDrawer.close()" style="background:rgba(4,2,16,0.58);backdrop-filter:blur(3px);">
        <aside class="w-[82%] max-w-[300px] h-full bg-[#110a2a]/98 border-l border-cyan-400/40 shadow-2xl flex flex-col p-3 pt-5 space-y-2.5">
          <div class="flex items-center justify-between">
            <div>
              <div class="font-display font-black text-sm text-white">👥 বন্ধুরা (Friends)</div>
              <div class="text-[9.5px] text-cyan-200/80">${uid ? '🟢 লাইভ সিঙ্ক চালু' : '🔵 অফলাইন — 4-ডিজিট রুম কোড ব্যবহার করুন'}</div>
            </div>
            <button type="button" onclick="FriendsDrawer.close()" class="w-8 h-8 rounded-xl bg-white/10 text-white font-black">✕</button>
          </div>
          <div class="grid grid-cols-4 gap-1">
            ${[['friends','তালিকা'],['requests','রিক.'+reqBadge],['invites','ইনভাইট'+invBadge],['search','খুঁজুন']].map(([k,l]) => `<button type="button" onclick="FriendsDrawer.setTab('${k}')" class="py-1.5 rounded-xl text-[9.5px] font-black border ${_tab === k ? 'bg-cyan-400 text-slate-950 border-white' : 'bg-white/10 text-indigo-100 border-white/15'}">${l}</button>`).join('')}
          </div>
          <div class="flex-1 overflow-y-auto no-scrollbar">${body}</div>
          <div class="rounded-xl bg-slate-950/75 border border-white/10 p-2 text-[10px] text-slate-300 text-center">
            4-Digit Room Code: <button type="button" onclick="FriendsDrawer.close(); ArcadeGames.openHub();" class="text-amber-300 font-black underline">গেম খুলুন</button>
          </div>
        </aside>
      </div>
    `;
  }

  function open(tab = 'friends') {
    _open = true;
    _tab = tab;
    setPresence('online');
    bindListeners();
    renderDrawerContent();
  }
  function close() {
    _open = false;
    renderDrawerContent();
  }
  function isOpen() { return _open; }
  function setTab(t) { _tab = t; renderDrawerContent(); }
  function renderFab() {
    return `<button type="button" onclick="if(window.SoundManager)SoundManager.click(); FriendsDrawer.open()" aria-label="Friends" class="fixed right-3 bottom-[76px] z-40 btn-3d px-3 py-2 rounded-full bg-gradient-to-r from-cyan-500 to-indigo-600 border-2 border-white/75 text-white font-display font-black text-[11px] shadow-[0_0_20px_rgba(34,211,238,0.45)] flex items-center gap-1.5"><span>👥</span><span>বন্ধু</span></button>`;
  }

  root.FriendsDrawer = {
    open, close, isOpen, setTab, renderFab,
    setPresence, searchPlayers, sendFriendRequest, respondRequest, sendGameInvite, acceptInvite
  };
})(window);
