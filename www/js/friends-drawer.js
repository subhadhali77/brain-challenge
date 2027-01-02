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
  let _unsubFriends = null;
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
    if (!_unsubFriends) {
      try {
        _unsubFriends = fb.db.collection('users').doc(uid).collection('friends').limit(60).onSnapshot((snap) => {
          const arr = [];
          if (snap && snap.forEach) {
            snap.forEach((d) => {
              const x = d.data() || {};
              arr.push({
                uid: d.id,
                name: String(x.name || 'Friend').slice(0, 24),
                playerCode: x.playerCode || ''
              });
            });
          }
          // Merge remote mutual friends with local cache so offline view stays fresh
          const merged = new Map();
          loadLocalFriends().forEach((f) => { if (f && f.uid) merged.set(f.uid, f); });
          arr.forEach((f) => merged.set(f.uid, f));
          _friends = [...merged.values()];
          saveLocalFriends(_friends);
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
            if ((Date.now() - Number(x.createdAt || 0)) < 60 * 60 * 1000) arr.push({ id: d.id, ...x });
          });
          const prevCount = _invites.length;
          _invites = arr;
          if (arr.length > prevCount && root.UIRenderer && root.UIRenderer.showToast) {
            const newest = arr[arr.length - 1];
            root.UIRenderer.showToast(`🎮 ${newest.fromName || 'বন্ধু'} "${newest.gameId}" খেলতে ডাকছে!`, '📲', 'border-amber-300');
          }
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
      const q = _searchTerm.toLowerCase();
      const qUpper = _searchTerm.toUpperCase();
      const seen = new Set();
      const out = [];
      const pushDoc = (doc) => {
        if (!doc || doc.id === myUid() || seen.has(doc.id)) return;
        const d = doc.data() || {};
        const nm = String(d.name || d.displayName || '').trim();
        const codeRaw = String(d.playerCode || d.referralCode || d.serverCode || doc.id.slice(0, 6).toUpperCase());
        seen.add(doc.id);
        out.push({ uid: doc.id, name: nm || 'Player', code: codeRaw });
      };
      // Fast exact match when searching by permanent BC-XXXXXX Player UID
      if (/^BC-\d{6}$/i.test(qUpper) && typeof fb.db.collection('users').where === 'function') {
        try {
          const exact = await fb.db.collection('users').where('playerCode', '==', qUpper).limit(5).get();
          exact.forEach(pushDoc);
        } catch (e) {}
      }
      const snap = await fb.db.collection('users').limit(60).get();
      snap.forEach((doc) => {
        if (doc.id === myUid() || seen.has(doc.id)) return;
        const d = doc.data() || {};
        const nm = String(d.name || d.displayName || '').trim();
        const codes = [d.playerCode, d.referralCode, d.serverCode, doc.id].filter(Boolean).map((x) => String(x).toLowerCase());
        if (nm.toLowerCase().includes(q) || codes.some((c) => c.includes(q))) {
          pushDoc(doc);
        }
      });
      _searchResults = out.slice(0, 14);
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
    const uid = myUid();
    const myCode = (fb && fb.ensurePlayerCode) ? fb.ensurePlayerCode() : '';
    if (fb && fb.db) {
      try {
        await fb.db.collection('friend_requests').doc(reqId).set({
          status: accept ? 'accepted' : 'rejected',
          respondedAt: Date.now()
        }, { merge: true });
      } catch (e) {}
      // Bilateral mutual friend sync: write to BOTH users/{uidB}/friends/{uidA} AND users/{uidA}/friends/{uidB}
      if (accept && req && req.fromUid && uid) {
        const now = Date.now();
        const writes = [
          fb.db.collection('users').doc(uid).collection('friends').doc(req.fromUid).set({
            uid: req.fromUid,
            name: String(req.fromName || 'Friend').slice(0, 24),
            acceptedAt: now
          }, { merge: true }).catch(() => {}),
          fb.db.collection('users').doc(req.fromUid).collection('friends').doc(uid).set({
            uid,
            name: myName(),
            playerCode: myCode,
            acceptedAt: now
          }, { merge: true }).catch(() => {})
        ];
        await Promise.all(writes);
      }
    }
    if (accept && req) {
      const next = loadLocalFriends().filter((f) => f.uid !== req.fromUid);
      next.unshift({ uid: req.fromUid, name: req.fromName || 'Player' });
      saveLocalFriends(next);
      _friends = next;
      if (root.UIRenderer && root.UIRenderer.showToast) {
        root.UIRenderer.showToast(`${req.fromName || 'বন্ধু'} এখন আপনার বন্ধু তালিকায় যুক্ত!`, '🤝');
      }
    }
    _requests = _requests.filter((r) => r.id !== reqId);
    renderDrawerContent();
  }

  async function sendGameInvite(toUid, gameId = 'ludo', existingCode = '') {
    const code = existingCode || String(1000 + Math.floor(Math.random() * 9000));
    const fb = root.FirebaseBackend;
    const uid = myUid();
    if (!fb || !fb.db || !uid) {
      if (root.UIRenderer && root.UIRenderer.showToast) root.UIRenderer.showToast(`রুম কোড: ${code}`, '🎮');
      return code;
    }
    try {
      await fb.db.collection('game_invites').add({
        fromUid: uid, fromName: myName(), toUid, gameId, roomCode: code, createdAt: Date.now()
      });
      if (root.UIRenderer && root.UIRenderer.showToast) root.UIRenderer.showToast(`ইনভাইট পাঠানো হয়েছে! কোড: ${code}`, '📲');
    } catch (e) {}
    return code;
  }

  async function quickInvite(toUid, gameId) {
    const cap = root.CrystalArcadePlus;
    let code = '';
    if (cap) {
      if (gameId === 'ludo' && cap.ludoCreateRoom) { cap.ludoCreateRoom(); code = cap.FriendRooms.code; }
      else if (gameId === 'carrom' && cap.crCreateRoom) { cap.crCreateRoom(); code = cap.FriendRooms.code; }
      else if (gameId === 'snakes-ladders' && cap.snkCreateRoom) { cap.snkCreateRoom(); code = cap.FriendRooms.code; }
      else if (gameId === 'chess' && cap.chCreateRoom) { cap.chCreateRoom(); code = cap.FriendRooms.code; }
      else if (gameId === 'water-sort' && cap.wsCreateRoom) { cap.wsCreateRoom(); code = cap.FriendRooms.code; }
      else if (gameId === 'baby-dragon' && root.BabyDragonBubble && root.BabyDragonBubble.createRoom) { root.BabyDragonBubble.createRoom(); code = cap.FriendRooms.code; }
      else if (gameId === 'neon-xo' && root.ArcadeGames && root.ArcadeGames.xoCreateRoom) { root.ArcadeGames.xoCreateRoom(); code = cap.FriendRooms.code; }
    }
    await sendGameInvite(toUid, gameId, code);
  }

  function renderInlineOnlineBar(gameId) {
    const list = loadLocalFriends();
    const onlineFriends = list.filter((f) => (_onlineMap[f.uid] || {}).status === 'online' || (_onlineMap[f.uid] || {}).status === 'ingame');
    const items = onlineFriends.length ? onlineFriends : list.slice(0, 4);
    if (!items.length) {
      return `
        <div class="flex items-center justify-between gap-2 pt-1.5 border-t border-white/10">
          <span class="text-[9.5px] text-cyan-200/80">অনলাইন বন্ধুকে সরাসরি ইনভাইট করো</span>
          <button type="button" onclick="FriendsDrawer.open('search')" class="px-2 py-1 rounded-lg bg-white/10 border border-white/20 text-[9.5px] font-black text-cyan-200">+ বন্ধু যোগ করো</button>
        </div>
      `;
    }
    return `
      <div class="pt-1.5 border-t border-white/10 space-y-1">
        <div class="text-[9.5px] font-black text-emerald-300">🟢 বন্ধুদের ইনভাইট (${onlineFriends.length} অনলাইন)</div>
        <div class="flex gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
          ${items.map((f) => {
            const isOn = ((_onlineMap[f.uid] || {}).status === 'online' || (_onlineMap[f.uid] || {}).status === 'ingame');
            return `<div class="shrink-0 flex items-center gap-1.5 px-2 py-1 rounded-xl bg-slate-900/90 border ${isOn ? 'border-emerald-400/50' : 'border-white/15'}">
              <span class="w-2 h-2 rounded-full ${isOn ? 'bg-emerald-400 animate-pulse' : 'bg-slate-500'}"></span>
              <span class="text-[10px] font-bold text-white max-w-[74px] truncate">${esc(f.name || 'Friend')}</span>
              <button type="button" onclick="FriendsDrawer.quickInvite('${esc(f.uid)}','${esc(gameId)}')" class="px-1.5 py-0.5 rounded-lg bg-emerald-500 text-slate-950 text-[9px] font-black">খেলুন (Invite)</button>
            </div>`;
          }).join('')}
        </div>
      </div>
    `;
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
      else if (gameId === 'water-sort' && cap.wsJoinRoom) cap.wsJoinRoom(roomCode);
      else if (gameId === 'baby-dragon' && root.BabyDragonBubble && root.BabyDragonBubble.joinRoom) root.BabyDragonBubble.joinRoom(roomCode);
      else if (gameId === 'neon-xo' && root.ArcadeGames && root.ArcadeGames.xoJoinRoom) root.ArcadeGames.xoJoinRoom(roomCode);
    }, 180);
  }

  function renderDrawerContent() {
    const host = ensureDrawerShell();
    if (!host) return;
    if (!_open) { host.innerHTML = ''; return; }
    // Prefer real-time Firestore list merged with local cache
    if (!_friends.length) _friends = loadLocalFriends();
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
              <button type="button" onclick="FriendsDrawer.quickInvite('${esc(f.uid)}','ludo')" class="btn-3d px-2.5 py-1 rounded-lg bg-emerald-500 text-slate-950 text-[10px] font-black shrink-0">খেলুন (Invite)</button>
            </div>`;
        }).join('')
        : `<div class="text-center text-[11px] text-slate-300 py-6 space-y-2">
            <div>এখনো কোনো বন্ধু যুক্ত নেই।</div>
            <button type="button" onclick="FriendsDrawer.setTab('search')" class="px-3 py-1.5 rounded-xl bg-cyan-400 text-slate-950 text-[10.5px] font-black">🔍 বন্ধু খুঁজুন</button>
          </div>`;
    }

    const myCode = (root.FirebaseBackend && root.FirebaseBackend.ensurePlayerCode)
      ? root.FirebaseBackend.ensurePlayerCode()
      : 'BC-100001';
    host.innerHTML = `
      <div class="fixed inset-0 z-[90] flex justify-end" onclick="if(event.target===this)FriendsDrawer.close()" style="background:rgba(4,2,16,0.58);backdrop-filter:blur(3px);">
        <aside class="w-[88vw] max-w-[330px] h-full bg-[#110a2a]/98 border-l border-cyan-400/40 shadow-2xl flex flex-col p-3 pt-5 space-y-2.5">
          <div class="flex items-center justify-between gap-2">
            <div class="min-w-0">
              <div class="font-display font-black text-sm text-white">👥 বন্ধুরা (Friends)</div>
              <div class="text-[9.5px] text-cyan-200/80">${uid ? '🟢 লাইভ ফায়ারবেস সিঙ্ক চালু' : '🔵 অফলাইন — 4-ডিজিট রুম কোড ব্যবহার করুন'}</div>
            </div>
            <button type="button" onclick="FriendsDrawer.close()" class="w-8 h-8 rounded-xl bg-white/10 text-white font-black shrink-0">✕</button>
          </div>
          <div class="rounded-xl bg-slate-950/80 border border-amber-300/40 px-2.5 py-2 flex items-center justify-between gap-2">
            <div class="min-w-0">
              <div class="text-[8.5px] font-bold text-slate-400 uppercase">আমার Player ID</div>
              <div class="font-mono font-black text-xs text-amber-300 tracking-wider truncate">${esc(myCode)}</div>
            </div>
            <div class="flex items-center gap-1 shrink-0">
              <button type="button" onclick="if(window.FirebaseBackend&&FirebaseBackend.copyPlayerCode)FirebaseBackend.copyPlayerCode()" class="btn-3d px-2 py-1 rounded-lg bg-emerald-500 text-slate-950 text-[9.5px] font-black">Copy</button>
              <button type="button" onclick="if(window.FirebaseBackend&&FirebaseBackend.sharePlayerCode)FirebaseBackend.sharePlayerCode()" class="btn-3d px-2 py-1 rounded-lg bg-cyan-400 text-slate-950 text-[9.5px] font-black">Share</button>
            </div>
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
    open, close, isOpen, setTab, renderFab, renderInlineOnlineBar,
    setPresence, searchPlayers, sendFriendRequest, respondRequest, sendGameInvite, quickInvite, acceptInvite
  };
})(window);
