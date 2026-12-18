/**
 * Brain Challenge — 100% Real-Player Multiplayer Engine (Firebase Realtime Database)
 *
 * ZERO AI BOTS. Every match pairs real signed-in players connected via RTDB (`rooms/{roomId}`).
 * Includes:
 *  - Safe databaseURL initialization & clear status reporting if RTDB isn't enabled yet.
 *  - Quick Match real-time queue (`matchmaking/{mode}/{uid}`) with atomic pairing.
 *  - Custom Rooms with 6-digit Room Codes, Host Controls (Mode, Duration), and Ready Gate.
 *  - Automatic `onDisconnect().remove()` presence & room cleanup after match end.
 *  - Throttled player transform sync + event-based bullets, gloo walls, grenades, loot, kill feed.
 */
(function (root) {
  'use strict';

  const Catalog = root.BattleCatalog;

  let _rtdb = null;
  let _rtdbError = null;
  let _roomId = null;
  let _roomRef = null;
  let _roomData = null;
  let _queueRef = null;
  let _queueMode = null;
  let _roomUnsub = null;
  let _queueUnsub = null;
  let _eventsUnsub = null;
  let _matchmakingTimer = null;
  let _lastStatePushMs = 0;
  let _seenEventIds = new Set();

  let _callbacks = {
    onRoomUpdate: null,
    onMatchStart: null,
    onEvent: null,
    onStatus: null,
    onError: null,
    onLeft: null
  };

  function getUid() {
    try {
      const u = root.FirebaseBackend && root.FirebaseBackend.auth && root.FirebaseBackend.auth.currentUser;
      return u ? u.uid : null;
    } catch (e) {
      return null;
    }
  }

  function getPlayerName() {
    try {
      const u = root.FirebaseBackend && root.FirebaseBackend.auth && root.FirebaseBackend.auth.currentUser;
      if (u && u.displayName) return u.displayName.split(' ')[0].slice(0, 18);
      if (root.StateStore && root.StateStore.state && root.StateStore.state.player && root.StateStore.state.player.name) {
        return String(root.StateStore.state.player.name).slice(0, 18);
      }
    } catch (e) {}
    return 'Player';
  }

  function getDbUrl() {
    const cfg = root.FIREBASE_CONFIG || {};
    if (cfg.databaseURL) return cfg.databaseURL;
    if (cfg.projectId) return `https://${cfg.projectId}-default-rtdb.firebaseio.com`;
    return null;
  }

  function ensureRtdb() {
    if (_rtdb) return _rtdb;
    if (typeof firebase === 'undefined' || typeof firebase.database !== 'function') {
      _rtdbError = 'Firebase Realtime Database SDK not loaded.';
      return null;
    }
    const uid = getUid();
    if (!uid) {
      _rtdbError = 'Sign in with Google to play real online multiplayer.';
      return null;
    }
    try {
      const dbUrl = getDbUrl();
      if (!firebase.apps.length && root.FIREBASE_CONFIG) {
        firebase.initializeApp(root.FIREBASE_CONFIG);
      }
      _rtdb = dbUrl ? firebase.app().database(dbUrl) : firebase.database();
      _rtdbError = null;
      return _rtdb;
    } catch (e) {
      _rtdbError = 'Realtime Database is not enabled yet in Firebase Console (Project: brain-challenge-subha-77). Create a Realtime Database to activate live multiplayer.';
      return null;
    }
  }

  function checkConnection(timeoutMs = 5000) {
    return new Promise((resolve) => {
      const db = ensureRtdb();
      if (!db) {
        resolve({ ok: false, msg: _rtdbError || 'Realtime Database unavailable.' });
        return;
      }
      let settled = false;
      const timer = setTimeout(() => {
        if (!settled) {
          settled = true;
          resolve({ ok: false, msg: 'Could not reach Firebase Realtime Database. Enable Realtime Database in Firebase Console and deploy database.rules.json.' });
        }
      }, timeoutMs);
      const infoRef = db.ref('.info/connected');
      const handler = (snap) => {
        if (settled) return;
        if (snap.val() === true) {
          settled = true;
          clearTimeout(timer);
          infoRef.off('value', handler);
          resolve({ ok: true, msg: 'Connected to live matchmaking servers!' });
        }
      };
      infoRef.on('value', handler, (err) => {
        if (!settled) {
          settled = true;
          clearTimeout(timer);
          resolve({ ok: false, msg: (err && err.message) || 'Realtime Database connection denied.' });
        }
      });
    });
  }

  function generateRoomCode() {
    return String(Math.floor(100000 + Math.random() * 900000));
  }

  function pickTeam(playersMap, modeId) {
    const mode = Catalog.BATTLE_MODES[modeId] || Catalog.BATTLE_MODES['1v1'];
    let countA = 0;
    let countB = 0;
    Object.values(playersMap || {}).forEach((p) => {
      if (p && p.team === 'A') countA++;
      if (p && p.team === 'B') countB++;
    });
    if (countA <= countB && countA < mode.teamSize) return 'A';
    if (countB < mode.teamSize) return 'B';
    return countA < mode.teamSize ? 'A' : null;
  }

  function buildSpawnPos(team, slotIndex) {
    const B = Catalog.PHYSICS_BOUNDS;
    const y = 340 + (slotIndex % 2) * 180;
    if (team === 'A') return { x: 260 + slotIndex * 90, y };
    return { x: B.WORLD_W - 260 - slotIndex * 90, y };
  }

  function buildPlayerPayload(uid, team, slotIndex, ready) {
    const snap = root.BattleWallet.getSnapshot();
    const spawn = buildSpawnPos(team, slotIndex);
    return {
      uid,
      name: getPlayerName(),
      team,
      ready: Boolean(ready),
      outfit: snap.equipped.outfit,
      weapon: snap.equipped.weapon,
      weaponSkin: snap.equipped.weaponSkin,
      glooSkin: snap.equipped.glooSkin,
      emote: snap.equipped.emote,
      voice: snap.equipped.voice,
      x: spawn.x,
      y: spawn.y,
      vx: 0,
      vy: 0,
      angle: team === 'A' ? 0 : Math.PI,
      jet: false,
      hp: 100,
      armor: 0,
      helmet: 0,
      knocked: false,
      knockedAt: 0,
      reviveBy: '',
      dead: false,
      kills: 0,
      damage: 0,
      activeEmote: '',
      activeEmoteAt: 0,
      activeVoice: '',
      activeVoiceAt: 0,
      joinedAt: firebase.database.ServerValue.TIMESTAMP,
      lastSeen: firebase.database.ServerValue.TIMESTAMP
    };
  }

  function generateInitialLoot() {
    const spots = [
      { id: 'lt_1', x: 600, y: 880, type: 'weapon', itemId: 'wpn_ak47' },
      { id: 'lt_2', x: 1800, y: 880, type: 'weapon', itemId: 'wpn_m4a1' },
      { id: 'lt_3', x: 1200, y: 580, type: 'weapon', itemId: 'wpn_awm' },
      { id: 'lt_4', x: 960, y: 340, type: 'armor', level: 2 },
      { id: 'lt_5', x: 1440, y: 340, type: 'helmet', level: 2 },
      { id: 'lt_6', x: 1200, y: 940, type: 'medkit', amount: 2 },
      { id: 'lt_7', x: 460, y: 560, type: 'gloo', amount: 3 },
      { id: 'lt_8', x: 1940, y: 560, type: 'gloo', amount: 3 },
      { id: 'lt_9', x: 820, y: 740, type: 'armor', level: 3 },
      { id: 'lt_10', x: 1580, y: 740, type: 'weapon', itemId: 'wpn_m1887' },
      { id: 'lt_11', x: 1200, y: 240, type: 'weapon', itemId: 'wpn_plasma' },
      { id: 'lt_12', x: 700, y: 420, type: 'medkit', amount: 1 }
    ];
    const loot = {};
    spots.forEach((s) => { loot[s.id] = { ...s, taken: false }; });
    return loot;
  }

  function setCallbacks(cbs) {
    _callbacks = { ..._callbacks, ...cbs };
  }

  async function leaveQueue() {
    if (_matchmakingTimer) {
      clearInterval(_matchmakingTimer);
      _matchmakingTimer = null;
    }
    if (_queueRef && _queueUnsub) {
      try { _queueRef.parent.off('value', _queueUnsub); } catch (e) {}
    }
    if (_queueRef) {
      try { await _queueRef.remove(); } catch (e) {}
    }
    _queueRef = null;
    _queueUnsub = null;
    _queueMode = null;
  }

  function attachRoomListeners(roomId) {
    const db = ensureRtdb();
    if (!db) return;
    const uid = getUid();
    _roomId = roomId;
    _roomRef = db.ref(`rooms/${roomId}`);
    _seenEventIds.clear();

    // Presence auto-cleanup on disconnect
    const playerRef = _roomRef.child(`players/${uid}`);
    try { playerRef.onDisconnect().remove(); } catch (e) {}

    _roomUnsub = (snap) => {
      const val = snap.val();
      if (!val) {
        cleanupRoomState();
        if (_callbacks.onLeft) _callbacks.onLeft('Room closed.');
        return;
      }
      const prevStatus = _roomData ? _roomData.status : null;
      _roomData = val;
      if (_callbacks.onRoomUpdate) _callbacks.onRoomUpdate(val);

      if (val.status === 'playing' && prevStatus !== 'playing') {
        if (_callbacks.onMatchStart) _callbacks.onMatchStart(val);
      }
    };
    _roomRef.on('value', _roomUnsub, (err) => {
      if (_callbacks.onError) _callbacks.onError((err && err.message) || 'Room sync error.');
    });

    // Listen to incremental combat events (bullets, explosions, kill feed, revives)
    const evRef = _roomRef.child('events').limitToLast(40);
    _eventsUnsub = (snap) => {
      const ev = snap.val();
      const key = snap.key;
      if (!ev || !key || _seenEventIds.has(key)) return;
      _seenEventIds.add(key);
      if (_seenEventIds.size > 300) {
        const first = _seenEventIds.values().next().value;
        _seenEventIds.delete(first);
      }
      if (_callbacks.onEvent) _callbacks.onEvent(key, ev);
    };
    evRef.on('child_added', _eventsUnsub);
  }

  function cleanupRoomState() {
    if (_roomRef && _roomUnsub) {
      try { _roomRef.off('value', _roomUnsub); } catch (e) {}
    }
    if (_roomRef && _eventsUnsub) {
      try { _roomRef.child('events').off('child_added', _eventsUnsub); } catch (e) {}
    }
    _roomUnsub = null;
    _eventsUnsub = null;
    _roomRef = null;
    _roomId = null;
    _roomData = null;
    _seenEventIds.clear();
  }

  async function leaveRoom() {
    await leaveQueue();
    const uid = getUid();
    const ref = _roomRef;
    const data = _roomData;
    cleanupRoomState();
    if (!ref || !uid) return;

    try {
      await ref.child(`players/${uid}`).onDisconnect().cancel();
      await ref.child(`players/${uid}`).remove();

      const snap = await ref.child('players').once('value');
      const remaining = snap.val() || {};
      const keys = Object.keys(remaining);
      if (keys.length === 0) {
        // Auto-cleanup empty room to protect Firebase free-tier quota
        await ref.remove();
      } else if (data && data.hostUid === uid) {
        // Transfer host to next real player
        await ref.child('hostUid').set(keys[0]);
      }
    } catch (e) {}
  }

  async function createCustomRoom(modeId = '1v1', durationSec = 180) {
    const db = ensureRtdb();
    const uid = getUid();
    if (!db || !uid) return { ok: false, msg: _rtdbError || 'Sign in required.' };

    await leaveRoom();
    const mode = Catalog.BATTLE_MODES[modeId] || Catalog.BATTLE_MODES['1v1'];
    const safeDuration = Math.max(120, Math.min(480, Number(durationSec) || mode.defaultDuration));

    let code = generateRoomCode();
    for (let attempt = 0; attempt < 5; attempt++) {
      const existsSnap = await db.ref(`rooms/${code}/hostUid`).once('value');
      if (!existsSnap.exists()) break;
      code = generateRoomCode();
    }

    try {
      const roomPayload = {
        id: code,
        hostUid: uid,
        mode: mode.id,
        duration: safeDuration,
        isCustom: true,
        status: 'waiting',
        createdAt: firebase.database.ServerValue.TIMESTAMP,
        startedAt: 0,
        winnerTeam: '',
        players: {
          [uid]: buildPlayerPayload(uid, 'A', 0, false)
        },
        loot: generateInitialLoot()
      };
      await db.ref(`rooms/${code}`).set(roomPayload);
      attachRoomListeners(code);
      return { ok: true, roomId: code };
    } catch (e) {
      return { ok: false, msg: 'Could not create room. Ensure Firebase Realtime Database is enabled and database.rules.json is deployed.' };
    }
  }

  async function joinCustomRoom(rawCode) {
    const code = String(rawCode || '').replace(/\D/g, '').slice(0, 6);
    if (code.length !== 6) return { ok: false, msg: 'Enter a valid 6-digit Room Code.' };

    const db = ensureRtdb();
    const uid = getUid();
    if (!db || !uid) return { ok: false, msg: _rtdbError || 'Sign in required.' };

    await leaveRoom();
    const roomRef = db.ref(`rooms/${code}`);
    try {
      const snap = await roomRef.once('value');
      if (!snap.exists()) return { ok: false, msg: 'Room code not found. Ask host to double-check.' };
      const data = snap.val();
      if (data.status !== 'waiting') return { ok: false, msg: 'Match already in progress or ended.' };
      const mode = Catalog.BATTLE_MODES[data.mode] || Catalog.BATTLE_MODES['1v1'];
      const players = data.players || {};
      if (!players[uid] && Object.keys(players).length >= mode.maxPlayers) {
        return { ok: false, msg: `Room is full (${mode.maxPlayers}/${mode.maxPlayers} players).` };
      }
      const team = players[uid] ? players[uid].team : pickTeam(players, mode.id);
      if (!team) return { ok: false, msg: 'Both teams are full.' };

      const teamCount = Object.values(players).filter((p) => p && p.team === team && p.uid !== uid).length;
      await roomRef.child(`players/${uid}`).set(buildPlayerPayload(uid, team, teamCount, false));
      attachRoomListeners(code);
      return { ok: true, roomId: code };
    } catch (e) {
      return { ok: false, msg: 'Unable to join room. Check internet & Realtime Database setup.' };
    }
  }

  /**
   * 100% Real-Player Quick Match Queue.
   * Waits for real online players — NEVER adds AI bots.
   */
  async function joinQuickMatch(modeId = '1v1') {
    const db = ensureRtdb();
    const uid = getUid();
    if (!db || !uid) return { ok: false, msg: _rtdbError || 'Sign in required.' };

    await leaveRoom();
    const mode = Catalog.BATTLE_MODES[modeId] || Catalog.BATTLE_MODES['1v1'];
    _queueMode = mode.id;

    try {
      const qNode = db.ref(`matchmaking/${mode.id}`);
      _queueRef = qNode.child(uid);
      await _queueRef.set({
        uid,
        name: getPlayerName(),
        roomId: '',
        joinedAt: firebase.database.ServerValue.TIMESTAMP
      });
      try { _queueRef.onDisconnect().remove(); } catch (e) {}

      if (_callbacks.onStatus) _callbacks.onStatus(`Searching real players for ${mode.label}... (0/${mode.maxPlayers})`);

      _queueUnsub = async (snap) => {
        const all = snap.val() || {};
        const myEntry = all[uid];
        if (!myEntry) return;

        // Assigned to a room by the lowest-uid matchmaker?
        if (myEntry.roomId) {
          const targetRoom = myEntry.roomId;
          await leaveQueue();
          const res = await joinCustomRoom(targetRoom);
          if (res.ok && _callbacks.onStatus) {
            _callbacks.onStatus(`Joined live ${mode.label} lobby!`);
          }
          return;
        }

        const waitingIds = Object.keys(all).filter((k) => all[k] && !all[k].roomId).sort();
        if (_callbacks.onStatus) {
          _callbacks.onStatus(`Waiting for real players (${waitingIds.length}/${mode.maxPlayers}) — No Bots`);
        }

        // Deterministic leader (first sorted UID) creates the real room once enough players are waiting
        if (waitingIds.length >= mode.maxPlayers && waitingIds[0] === uid) {
          const chosen = waitingIds.slice(0, mode.maxPlayers);
          const roomCode = generateRoomCode();
          const playersObj = {};
          chosen.forEach((pUid, idx) => {
            const team = idx % 2 === 0 ? 'A' : 'B';
            const slot = Math.floor(idx / 2);
            playersObj[pUid] = {
              ...buildPlayerPayload(pUid, team, slot, true),
              name: (all[pUid] && all[pUid].name) || 'Player'
            };
          });

          const updates = {};
          updates[`rooms/${roomCode}`] = {
            id: roomCode,
            hostUid: uid,
            mode: mode.id,
            duration: mode.defaultDuration,
            isCustom: false,
            status: 'playing',
            createdAt: firebase.database.ServerValue.TIMESTAMP,
            startedAt: firebase.database.ServerValue.TIMESTAMP,
            winnerTeam: '',
            players: playersObj,
            loot: generateInitialLoot()
          };
          chosen.forEach((pUid) => {
            if (pUid !== uid) {
              updates[`matchmaking/${mode.id}/${pUid}/roomId`] = roomCode;
            }
          });
          await db.ref().update(updates);
          await leaveQueue();
          attachRoomListeners(roomCode);
        }
      };
      qNode.on('value', _queueUnsub, (err) => {
        if (_callbacks.onError) _callbacks.onError((err && err.message) || 'Queue error.');
      });
      return { ok: true };
    } catch (e) {
      await leaveQueue();
      return { ok: false, msg: 'Matchmaking unavailable. Enable Firebase Realtime Database in Console.' };
    }
  }

  async function toggleReady() {
    if (!_roomRef || !_roomData) return;
    const uid = getUid();
    const cur = _roomData.players && _roomData.players[uid];
    if (!cur) return;
    await _roomRef.child(`players/${uid}/ready`).set(!cur.ready);
  }

  async function updateHostSettings({ mode, duration }) {
    if (!_roomRef || !_roomData) return;
    const uid = getUid();
    if (_roomData.hostUid !== uid || _roomData.status !== 'waiting') return;
    const updates = {};
    if (mode && Catalog.BATTLE_MODES[mode]) updates.mode = mode;
    if (duration) updates.duration = Math.max(120, Math.min(480, Number(duration) || 180));
    await _roomRef.update(updates);
  }

  async function startCustomMatch() {
    if (!_roomRef || !_roomData) return { ok: false, msg: 'Not in a room.' };
    const uid = getUid();
    if (_roomData.hostUid !== uid) return { ok: false, msg: 'Only the host can start the match.' };
    const players = Object.values(_roomData.players || {});
    if (players.length < 2) {
      return { ok: false, msg: 'Need at least 2 real players to start! Share the 6-digit Room Code.' };
    }
    const allReady = players.every((p) => p && p.ready);
    if (!allReady) {
      return { ok: false, msg: 'All real players must click Ready before starting.' };
    }
    const hasTeamA = players.some((p) => p.team === 'A');
    const hasTeamB = players.some((p) => p.team === 'B');
    if (!hasTeamA || !hasTeamB) {
      return { ok: false, msg: 'Need players on both teams to start.' };
    }
    await _roomRef.update({
      status: 'playing',
      startedAt: firebase.database.ServerValue.TIMESTAMP,
      loot: generateInitialLoot()
    });
    return { ok: true };
  }

  function pushLocalPlayerState(state, force = false) {
    if (!_roomRef) return;
    const uid = getUid();
    if (!uid) return;
    const now = performance.now();
    if (!force && now - _lastStatePushMs < 65) return; // ~15Hz quota-friendly updates
    _lastStatePushMs = now;

    const payload = {
      x: Math.round(state.x),
      y: Math.round(state.y),
      vx: Math.round(state.vx),
      vy: Math.round(state.vy),
      angle: Number((state.angle || 0).toFixed(2)),
      jet: Boolean(state.jet),
      hp: Math.round(state.hp),
      armor: Math.round(state.armor || 0),
      helmet: Math.round(state.helmet || 0),
      weapon: state.weaponId,
      weaponSkin: state.weaponSkinId,
      knocked: Boolean(state.knocked),
      knockedAt: state.knockedAt || 0,
      reviveBy: state.reviveBy || '',
      dead: Boolean(state.dead),
      kills: state.kills || 0,
      damage: Math.round(state.damage || 0),
      activeEmote: state.activeEmote || '',
      activeEmoteAt: state.activeEmoteAt || 0,
      activeVoice: state.activeVoice || '',
      activeVoiceAt: state.activeVoiceAt || 0,
      lastSeen: firebase.database.ServerValue.TIMESTAMP
    };
    _roomRef.child(`players/${uid}`).update(payload).catch(() => {});
  }

  function pushEvent(eventObj) {
    if (!_roomRef) return;
    const uid = getUid();
    if (!uid) return;
    const ref = _roomRef.child('events').push();
    const id = ref.key;
    _seenEventIds.add(id); // avoid double-processing own event
    ref.set({
      ...eventObj,
      senderUid: uid,
      ts: firebase.database.ServerValue.TIMESTAMP
    }).catch(() => {});
    return id;
  }

  function deployGlooWall(wall) {
    if (!_roomRef) return;
    _roomRef.child(`gloo/${wall.id}`).set(wall).catch(() => {});
  }

  function damageGlooWall(wallId, newHp) {
    if (!_roomRef) return;
    if (newHp <= 0) {
      _roomRef.child(`gloo/${wallId}`).remove().catch(() => {});
    } else {
      _roomRef.child(`gloo/${wallId}/hp`).set(Math.round(newHp)).catch(() => {});
    }
  }

  function claimLoot(lootId) {
    if (!_roomRef) return Promise.resolve(false);
    return _roomRef.child(`loot/${lootId}/taken`).transaction((curr) => {
      if (curr === true) return;
      return true;
    }).then((res) => Boolean(res && res.committed)).catch(() => false);
  }

  function endMatch(winnerTeam) {
    if (!_roomRef) return;
    _roomRef.update({
      status: 'ended',
      winnerTeam: String(winnerTeam || 'DRAW'),
      endedAt: firebase.database.ServerValue.TIMESTAMP
    }).catch(() => {});
    // Schedule room cleanup so RTDB free-tier quota stays clean
    setTimeout(() => {
      if (_roomRef && _roomData && _roomData.status === 'ended') {
        _roomRef.remove().catch(() => {});
      }
    }, 25000);
  }

  root.BattleMP = Object.freeze({
    setCallbacks,
    checkConnection,
    getRtdbError: () => _rtdbError,
    getRoomId: () => _roomId,
    getRoomData: () => _roomData,
    createCustomRoom,
    joinCustomRoom,
    joinQuickMatch,
    leaveQueue,
    leaveRoom,
    toggleReady,
    updateHostSettings,
    startCustomMatch,
    pushLocalPlayerState,
    pushEvent,
    deployGlooWall,
    damageGlooWall,
    claimLoot,
    endMatch
  });
})(window);
