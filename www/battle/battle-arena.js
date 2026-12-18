/**
 * Brain Challenge — 2D Landscape Battle Arena (Mini Militia + Free Fire)
 *
 * Pure HTML5 Canvas, zero external assets, 100% real-player multiplayer synced via BattleMP.
 * Features:
 *  - Auto Landscape orientation lock + CSS rotated full-screen fallback on Portrait screens.
 *  - Multi-touch dual-stick controls (Left: Move + Jetpack / Right: 360° laser aim + auto-fire).
 *  - Quick-action buttons: Gloo Wall, Medkit (+75 HP/2s), Grenade, Reload, Switch Weapon, Emote/Voice.
 *  - Map Loot Crates, Deployable Gloo Walls, Shrinking Safe Zone, Knockdown & Squad Revive (2v2/4v4).
 *  - End-of-Match Booyah Screen with MVP, Kills, Damage Dealt, and Firestore Rank Points update.
 */
(function (root) {
  'use strict';

  const Catalog = root.BattleCatalog;
  const B = Catalog.PHYSICS_BOUNDS;
  const esc = (s) => root.BattleAntiCheat.escapeHtml(s);

  // Multi-level neon arena geometry (2400 x 1200)
  const PLATFORMS = [
    // Ground floor segments with slight elevation steps
    { x: 0, y: 1080, w: 2400, h: 120, kind: 'ground' },
    // Mid outer wings
    { x: 140, y: 840, w: 420, h: 28, kind: 'steel' },
    { x: 1840, y: 840, w: 420, h: 28, kind: 'steel' },
    // Inner low bunkers
    { x: 640, y: 920, w: 260, h: 26, kind: 'neon' },
    { x: 1500, y: 920, w: 260, h: 26, kind: 'neon' },
    // Center stepped fortress
    { x: 980, y: 980, w: 440, h: 24, kind: 'steel' },
    { x: 1020, y: 780, w: 360, h: 24, kind: 'neon' },
    { x: 1090, y: 600, w: 220, h: 22, kind: 'gold' },
    // Side vertical bridges
    { x: 340, y: 600, w: 320, h: 24, kind: 'steel' },
    { x: 1740, y: 600, w: 320, h: 24, kind: 'steel' },
    // Upper sky decks
    { x: 680, y: 440, w: 320, h: 22, kind: 'neon' },
    { x: 1400, y: 440, w: 320, h: 22, kind: 'neon' },
    { x: 1080, y: 290, w: 240, h: 22, kind: 'gold' },
    // High corner ledges
    { x: 160, y: 380, w: 260, h: 22, kind: 'steel' },
    { x: 1980, y: 380, w: 260, h: 22, kind: 'steel' },
    // Solid tactical pillars (vertical cover)
    { x: 820, y: 820, w: 28, h: 100, kind: 'cover' },
    { x: 1552, y: 820, w: 28, h: 100, kind: 'cover' }
  ];

  const JUMP_PADS = [
    { x: 520, y: 1068, w: 72, power: -760 },
    { x: 1808, y: 1068, w: 72, power: -760 },
    { x: 1164, y: 1068, w: 72, power: -680 }
  ];

  let _rootEl = null;
  let _canvas = null;
  let _ctx = null;
  let _rafId = null;
  let _lastFrameMs = 0;
  let _matchEnded = false;
  let _matchStartServerMs = 0;
  let _matchDurationSec = 180;
  let _modeId = '1v1';
  let _matchId = '';
  let _myUid = '';
  let _isRotatedFallback = false;

  // Local player physics/combat state
  let _me = null;
  let _loadout = []; // [primary, secondary]
  let _activeSlot = 0;
  let _ammo = [12, 12];
  let _reloading = false;
  let _reloadEndMs = 0;
  let _lastShotMs = 0;
  let _lastGlooMs = 0;
  let _glooCount = 3;
  let _medkitCount = 2;
  let _grenadeCount = 2;
  let _healing = false;
  let _healEndMs = 0;
  let _revivingTargetUid = '';
  let _reviveStartMs = 0;
  let _lastZoneDmgMs = 0;
  let _hitMarkerAlpha = 0;
  let _damageFlashAlpha = 0;
  let _shakePower = 0;

  // World entities
  let _bullets = [];
  let _grenades = [];
  let _particles = [];
  let _floatTexts = [];
  let _killFeed = [];
  let _remotePlayers = {};
  let _glooWalls = {};
  let _loot = {};
  let _safeZone = { x: B.WORLD_W / 2, y: B.WORLD_H / 2 - 40, radius: 1380, minRadius: 150 };
  let _cam = { x: 0, y: 0 };
  let _wheelOpen = false;

  // Dual-stick touch state + keyboard fallback
  const _leftStick = { active: false, pointerId: null, originX: 0, originY: 0, dx: 0, dy: 0 };
  const _rightStick = { active: false, pointerId: null, originX: 0, originY: 0, dx: 0, dy: 0 };
  const _keys = {};

  function lockLandscape() {
    try {
      if (root.screen && root.screen.orientation && root.screen.orientation.lock) {
        root.screen.orientation.lock('landscape').catch(() => {});
      }
    } catch (e) {}
    try {
      if (root.AdMobEngine && root.AdMobEngine.plugin && root.AdMobEngine.plugin.hideBanner) {
        root.AdMobEngine.plugin.hideBanner().catch(() => {});
      }
    } catch (e) {}
  }

  function unlockOrientation() {
    try {
      if (root.screen && root.screen.orientation && root.screen.orientation.unlock) {
        root.screen.orientation.unlock();
      }
    } catch (e) {}
    try {
      if (root.AdMobEngine && root.AdMobEngine.plugin && root.AdMobEngine.initialized) {
        root.AdMobEngine.showBanner();
      }
    } catch (e) {}
  }

  function updateLayoutSize() {
    if (!_rootEl || !_canvas) return;
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    // If device viewport is Portrait (vh > vw), rotate arena container 90° for full-screen landscape play
    _isRotatedFallback = vh > vw;
    if (_isRotatedFallback) {
      _rootEl.style.width = `${vh}px`;
      _rootEl.style.height = `${vw}px`;
      _rootEl.style.left = `${(vw - vh) / 2}px`;
      _rootEl.style.top = `${(vh - vw) / 2}px`;
      _rootEl.style.transform = 'rotate(90deg)';
      _rootEl.style.transformOrigin = 'center center';
    } else {
      _rootEl.style.width = `${vw}px`;
      _rootEl.style.height = `${vh}px`;
      _rootEl.style.left = '0px';
      _rootEl.style.top = '0px';
      _rootEl.style.transform = 'none';
    }
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const cw = _isRotatedFallback ? vh : vw;
    const ch = _isRotatedFallback ? vw : vh;
    _canvas.width = Math.max(320, Math.floor(cw * dpr));
    _canvas.height = Math.max(200, Math.floor(ch * dpr));
    _canvas.style.width = `${cw}px`;
    _canvas.style.height = `${ch}px`;
    _ctx = _canvas.getContext('2d');
    _ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function toArenaPoint(clientX, clientY) {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    if (_isRotatedFallback) {
      // Map portrait screen touches to 90deg clockwise rotated container
      return { x: clientY, y: vw - clientX };
    }
    return { x: clientX, y: clientY };
  }

  function start(roomData) {
    stop();
    lockLandscape();

    const user = root.FirebaseBackend && root.FirebaseBackend.auth && root.FirebaseBackend.auth.currentUser;
    if (!user || !roomData) return;

    if (root.Router) root.Router.currentScreen = 'battle-arena';
    _myUid = user.uid;
    _matchId = `${roomData.id}_${Date.now().toString(36)}`;
    _modeId = roomData.mode || '1v1';
    _matchDurationSec = Number(roomData.duration) || (Catalog.BATTLE_MODES[_modeId] || Catalog.BATTLE_MODES['1v1']).defaultDuration;
    _matchStartServerMs = Date.now();
    _matchEnded = false;
    _wheelOpen = false;

    const snap = root.BattleWallet.getSnapshot();
    const primaryW = Catalog.getWeapon(snap.equipped.weapon);
    const secondaryW = primaryW.id === 'wpn_m9' ? Catalog.getWeapon('wpn_mp5') : Catalog.getWeapon('wpn_m9');
    _loadout = [primaryW.id, secondaryW.id];
    _activeSlot = 0;
    _ammo = [primaryW.magSize, secondaryW.magSize];
    _reloading = false;
    _healing = false;
    _glooCount = 3;
    _medkitCount = 2;
    _grenadeCount = 2;
    _revivingTargetUid = '';
    _bullets = [];
    _grenades = [];
    _particles = [];
    _floatTexts = [];
    _killFeed = [];
    _remotePlayers = {};
    _glooWalls = roomData.gloo || {};
    _loot = roomData.loot || {};

    const myRoomObj = (roomData.players && roomData.players[_myUid]) || {};
    _me = {
      uid: _myUid,
      name: myRoomObj.name || 'Player',
      team: myRoomObj.team || 'A',
      outfit: snap.equipped.outfit,
      weaponId: _loadout[0],
      weaponSkinId: snap.equipped.weaponSkin,
      glooSkinId: snap.equipped.glooSkin,
      x: myRoomObj.x || (myRoomObj.team === 'B' ? B.WORLD_W - 280 : 280),
      y: myRoomObj.y || 400,
      vx: 0,
      vy: 0,
      angle: myRoomObj.team === 'B' ? Math.PI : 0,
      jet: false,
      fuel: 100,
      onGround: false,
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
      activeVoiceAt: 0
    };
    _remotePlayers = { ...(roomData.players || {}) };
    delete _remotePlayers[_myUid];

    buildDOM();
    updateLayoutSize();
    window.addEventListener('resize', updateLayoutSize);
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    bindControls();

    // Wire real-time listeners
    root.BattleMP.setCallbacks({
      onRoomUpdate: (data) => {
        if (!data || _matchEnded) return;
        _glooWalls = data.gloo || {};
        _loot = data.loot || {};
        const nextRemote = {};
        Object.keys(data.players || {}).forEach((uid) => {
          if (uid !== _myUid) {
            nextRemote[uid] = data.players[uid];
          }
        });
        _remotePlayers = nextRemote;
        if (data.status === 'ended' && !_matchEnded) {
          showEndScreen(data.winnerTeam || 'DRAW', data.players || {});
        }
      },
      onEvent: (id, ev) => handleRemoteEvent(ev)
    });

    if (root.BattleAudio) root.BattleAudio.unlock();
    _lastFrameMs = performance.now();
    _rafId = requestAnimationFrame(loop);
  }

  function stop() {
    if (_rafId) {
      cancelAnimationFrame(_rafId);
      _rafId = null;
    }
    window.removeEventListener('resize', updateLayoutSize);
    window.removeEventListener('keydown', onKeyDown);
    window.removeEventListener('keyup', onKeyUp);
    if (_rootEl && _rootEl.parentNode) _rootEl.parentNode.removeChild(_rootEl);
    _rootEl = null;
    _canvas = null;
    _ctx = null;
    _leftStick.active = false;
    _rightStick.active = false;
    unlockOrientation();
  }

  function buildDOM() {
    const el = document.createElement('div');
    el.id = 'battle-arena-root';
    el.className = 'fixed z-[200] bg-[#070412] overflow-hidden select-none touch-none';
    el.style.cssText = 'position:fixed;z-index:200;top:0;left:0;width:100vw;height:100vh;background:#070412;overflow:hidden;touch-action:none;user-select:none;';

    el.innerHTML = `
      <canvas id="battle-canvas" style="display:block;width:100%;height:100%;"></canvas>

      <!-- Top HUD -->
      <div style="position:absolute;top:8px;left:12px;right:12px;display:flex;justify-content:space-between;align-items:flex-start;pointer-events:none;z-index:10;">
        <div style="display:flex;flex-direction:column;gap:4px;min-width:170px;">
          <div style="display:flex;align-items:center;gap:6px;background:rgba(11,7,25,0.82);border:1px solid rgba(0,240,255,0.45);border-radius:12px;padding:4px 10px;">
            <span style="font-size:11px;font-weight:800;color:#00F0FF;" id="hud-hp-txt">HP 100</span>
            <div style="flex:1;height:7px;background:#1E293B;border-radius:99px;overflow:hidden;min-width:75px;">
              <div id="hud-hp-bar" style="width:100%;height:100%;background:linear-gradient(90deg,#10B981,#00F0FF);"></div>
            </div>
          </div>
          <div style="display:flex;align-items:center;gap:6px;background:rgba(11,7,25,0.75);border:1px solid rgba(251,191,36,0.4);border-radius:10px;padding:2px 8px;">
            <span style="font-size:9px;font-weight:800;color:#FBBF24;">JET</span>
            <div style="flex:1;height:5px;background:#1E293B;border-radius:99px;overflow:hidden;min-width:55px;">
              <div id="hud-fuel-bar" style="width:100%;height:100%;background:linear-gradient(90deg,#F59E0B,#FF2E93);"></div>
            </div>
            <span id="hud-armor-txt" style="font-size:9px;font-weight:800;color:#93C5FD;">🛡0</span>
          </div>
        </div>

        <div style="display:flex;flex-direction:column;align-items:center;gap:3px;">
          <div style="display:flex;align-items:center;gap:10px;background:rgba(11,7,25,0.86);border:1px solid rgba(157,78,221,0.55);border-radius:99px;padding:4px 14px;font-family:Orbitron,sans-serif;">
            <span style="color:#00F0FF;font-size:12px;font-weight:900;" id="hud-score-a">A 0</span>
            <span style="color:#FFD700;font-size:13px;font-weight:900;" id="hud-timer">03:00</span>
            <span style="color:#FF2E93;font-size:12px;font-weight:900;" id="hud-score-b">0 B</span>
          </div>
          <div id="hud-zone-txt" style="font-size:9px;font-weight:800;color:#FDA4AF;text-shadow:0 1px 4px #000;">SAFE ZONE ACTIVE</div>
        </div>

        <div style="display:flex;flex-direction:column;align-items:flex-end;gap:4px;">
          <div style="display:flex;align-items:center;gap:6px;pointer-events:auto;">
            <div id="hud-weapon-pill" style="background:rgba(11,7,25,0.82);border:1px solid rgba(255,215,0,0.45);border-radius:10px;padding:4px 9px;font-size:10px;font-weight:800;color:#FFD700;">M9 • 12/12</div>
            <button id="btn-arena-exit" style="background:rgba(244,63,94,0.85);color:#fff;border:1px solid #FDA4AF;border-radius:10px;padding:4px 10px;font-size:10px;font-weight:900;cursor:pointer;">EXIT</button>
          </div>
          <div id="hud-kill-feed" style="display:flex;flex-direction:column;align-items:flex-end;gap:2px;max-width:210px;"></div>
        </div>
      </div>

      <!-- Left Virtual Joystick Zone -->
      <div id="joy-left-zone" style="position:absolute;left:0;bottom:0;width:44%;height:72%;z-index:8;touch-action:none;">
        <div id="joy-left-base" style="position:absolute;left:28px;bottom:26px;width:112px;height:112px;border-radius:50%;background:rgba(0,240,255,0.08);border:2px solid rgba(0,240,255,0.38);display:flex;align-items:center;justify-content:center;pointer-events:none;">
          <div id="joy-left-knob" style="width:48px;height:48px;border-radius:50%;background:radial-gradient(circle,#00F0FF,#0284C7);box-shadow:0 0 16px rgba(0,240,255,0.75);transform:translate(0,0);"></div>
        </div>
        <div style="position:absolute;left:42px;bottom:142px;font-size:9px;font-weight:800;color:rgba(0,240,255,0.72);pointer-events:none;">MOVE • UP = JETPACK</div>
      </div>

      <!-- Right Virtual Joystick Zone (360° Aim + Auto-Fire) -->
      <div id="joy-right-zone" style="position:absolute;right:0;bottom:0;width:44%;height:72%;z-index:8;touch-action:none;">
        <div id="joy-right-base" style="position:absolute;right:34px;bottom:26px;width:112px;height:112px;border-radius:50%;background:rgba(255,46,147,0.09);border:2px solid rgba(255,46,147,0.45);display:flex;align-items:center;justify-content:center;pointer-events:none;">
          <div id="joy-right-knob" style="width:48px;height:48px;border-radius:50%;background:radial-gradient(circle,#FF2E93,#9D174D);box-shadow:0 0 16px rgba(255,46,147,0.8);display:flex;align-items:center;justify-content:center;font-size:16px;color:#fff;">🎯</div>
        </div>
      </div>

      <!-- Quick-Action Buttons Around Right Stick -->
      <div style="position:absolute;right:156px;bottom:24px;display:flex;gap:8px;align-items:flex-end;z-index:12;">
        <button id="btn-act-gloo" class="battle-act-btn" style="border-color:#00F0FF;background:rgba(14,116,144,0.82);">🛡<span id="cnt-gloo">3</span></button>
        <button id="btn-act-med" class="battle-act-btn" style="border-color:#10B981;background:rgba(6,95,70,0.85);">➕<span id="cnt-med">2</span></button>
        <button id="btn-act-gren" class="battle-act-btn" style="border-color:#F97316;background:rgba(154,52,18,0.85);">💣<span id="cnt-gren">2</span></button>
      </div>
      <div style="position:absolute;right:24px;bottom:146px;display:flex;gap:8px;z-index:12;">
        <button id="btn-act-reload" class="battle-act-btn" style="width:42px;height:42px;font-size:14px;border-color:#FACC15;background:rgba(113,63,18,0.85);">🔄</button>
        <button id="btn-act-switch" class="battle-act-btn" style="width:42px;height:42px;font-size:14px;border-color:#A855F7;background:rgba(88,28,135,0.85);">🔫</button>
        <button id="btn-act-wheel" class="battle-act-btn" style="width:42px;height:42px;font-size:14px;border-color:#FF2E93;background:rgba(131,24,67,0.85);">💬</button>
      </div>

      <!-- Revive Button (Shown only near knocked teammate) -->
      <button id="btn-act-revive" style="display:none;position:absolute;left:50%;bottom:84px;transform:translateX(-50%);z-index:15;background:linear-gradient(135deg,#10B981,#059669);color:#fff;font-weight:900;font-size:12px;padding:10px 20px;border-radius:99px;border:2px solid #A7F3D0;box-shadow:0 0 22px rgba(16,185,129,0.8);">HOLD TO REVIVE TEAMMATE</button>

      <!-- Progress Ring Banner (Medkit / Revive) -->
      <div id="hud-action-progress" style="display:none;position:absolute;left:50%;bottom:44px;transform:translateX(-50%);z-index:14;background:rgba(11,7,25,0.9);border:1px solid #10B981;border-radius:99px;padding:4px 14px;min-width:150px;text-align:center;">
        <div id="hud-action-label" style="font-size:10px;font-weight:900;color:#6EE7B7;">HEALING...</div>
        <div style="height:5px;background:#1E293B;border-radius:99px;overflow:hidden;margin-top:3px;">
          <div id="hud-action-fill" style="width:0%;height:100%;background:#10B981;"></div>
        </div>
      </div>

      <!-- Knocked Overlay -->
      <div id="hud-knocked-bar" style="display:none;position:absolute;left:50%;top:58px;transform:translateX(-50%);z-index:15;background:rgba(190,18,60,0.92);border:2px solid #FDA4AF;border-radius:14px;padding:6px 16px;font-size:11px;font-weight:900;color:#fff;">KNOCKED DOWN — WAIT FOR TEAMMATE REVIVE!</div>

      <!-- Emote / Voice Quick Wheel -->
      <div id="battle-emote-wheel" style="display:none;position:absolute;right:20px;bottom:196px;z-index:20;background:rgba(14,8,34,0.95);border:1px solid rgba(255,46,147,0.65);border-radius:16px;padding:8px;width:210px;box-shadow:0 12px 32px rgba(0,0,0,0.7);">
        <div style="font-size:9px;font-weight:900;color:#00F0FF;margin-bottom:4px;text-align:center;">EMOTE & VOICE WHEEL</div>
        <div id="wheel-items" style="display:grid;grid-template-columns:repeat(2,1fr);gap:5px;"></div>
      </div>

      <!-- End-of-Match Booyah Overlay -->
      <div id="battle-end-overlay" style="display:none;position:absolute;inset:0;z-index:40;background:rgba(7,4,18,0.9);backdrop-filter:blur(8px);display:none;flex-direction:column;align-items:center;justify-content:center;padding:18px;text-align:center;"></div>
    `;

    // Add tiny CSS rule for action buttons
    if (!document.getElementById('battle-arena-style')) {
      const st = document.createElement('style');
      st.id = 'battle-arena-style';
      st.textContent = `.battle-act-btn{position:relative;width:48px;height:48px;border-radius:50%;border:2px solid #fff;color:#fff;font-size:18px;font-weight:900;display:flex;align-items:center;justify-content:center;box-shadow:0 4px 14px rgba(0,0,0,0.55);cursor:pointer;touch-action:manipulation;}.battle-act-btn span{position:absolute;bottom:-3px;right:-3px;background:#0F172A;border:1px solid #fff;border-radius:99px;font-size:9px;padding:0 5px;color:#FFD700;}.battle-act-btn:active{transform:scale(0.92);}`;
      document.head.appendChild(st);
    }

    document.body.appendChild(el);
    _rootEl = el;
    _canvas = el.querySelector('#battle-canvas');
    _ctx = _canvas.getContext('2d');
    renderWheelItems();
  }

  function renderWheelItems() {
    const wrap = _rootEl && _rootEl.querySelector('#wheel-items');
    if (!wrap) return;
    const snap = root.BattleWallet.getSnapshot();
    const emotes = Catalog.EMOTES.filter((e) => snap.unlockedItems.includes(e.id)).slice(0, 2);
    const voices = Catalog.VOICE_LINES.filter((v) => snap.unlockedItems.includes(v.id)).slice(0, 4);
    wrap.innerHTML = [
      ...emotes.map((e) => `<button data-emote="${e.id}" style="background:#1F1247;border:1px solid ${e.color};color:#fff;border-radius:8px;padding:5px;font-size:10px;font-weight:800;cursor:pointer;">${e.icon} ${esc(e.name)}</button>`),
      ...voices.map((v) => `<button data-voice="${v.id}" style="background:#1E293B;border:1px solid #00F0FF;color:#E0F2FE;border-radius:8px;padding:5px;font-size:9px;font-weight:800;cursor:pointer;">${v.icon} ${esc(v.text)}</button>`)
    ].join('');
    wrap.querySelectorAll('[data-emote]').forEach((b) => {
      b.onclick = () => triggerEmote(b.getAttribute('data-emote'));
    });
    wrap.querySelectorAll('[data-voice]').forEach((b) => {
      b.onclick = () => triggerVoice(b.getAttribute('data-voice'));
    });
  }

  function triggerEmote(emoteId) {
    if (!_me) return;
    _me.activeEmote = emoteId;
    _me.activeEmoteAt = Date.now();
    _wheelOpen = false;
    toggleWheelUI();
    if (root.BattleAudio) root.BattleAudio.pickup();
    root.BattleMP.pushLocalPlayerState(_me, true);
  }

  function triggerVoice(voiceId) {
    if (!_me) return;
    const v = Catalog.getVoiceLine(voiceId);
    _me.activeVoice = v.id;
    _me.activeVoiceAt = Date.now();
    _wheelOpen = false;
    toggleWheelUI();
    if (root.BattleAudio) root.BattleAudio.speakDialogue(v);
    root.BattleMP.pushLocalPlayerState(_me, true);
  }

  function toggleWheelUI() {
    const w = _rootEl && _rootEl.querySelector('#battle-emote-wheel');
    if (w) w.style.display = _wheelOpen ? 'block' : 'none';
  }

  function bindControls() {
    const leftZone = _rootEl.querySelector('#joy-left-zone');
    const rightZone = _rootEl.querySelector('#joy-right-zone');
    const lKnob = _rootEl.querySelector('#joy-left-knob');
    const rKnob = _rootEl.querySelector('#joy-right-knob');
    const lBase = _rootEl.querySelector('#joy-left-base');
    const rBase = _rootEl.querySelector('#joy-right-base');

    const handleStickStart = (stick, baseEl, e) => {
      e.preventDefault();
      if (stick.active) return;
      const pt = toArenaPoint(e.clientX, e.clientY);
      const rect = baseEl.getBoundingClientRect();
      const center = { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
      const cPt = toArenaPoint(center.x, center.y);
      stick.active = true;
      stick.pointerId = e.pointerId;
      stick.originX = cPt.x;
      stick.originY = cPt.y;
      updateStickMove(stick, pt.x, pt.y, stick === _leftStick ? lKnob : rKnob);
    };

    const updateStickMove = (stick, ax, ay, knobEl) => {
      const maxR = 44;
      let dx = ax - stick.originX;
      let dy = ay - stick.originY;
      const dist = Math.hypot(dx, dy);
      if (dist > maxR) {
        dx = (dx / dist) * maxR;
        dy = (dy / dist) * maxR;
      }
      stick.dx = dx / maxR;
      stick.dy = dy / maxR;
      if (knobEl) knobEl.style.transform = `translate(${dx}px, ${dy}px)`;
    };

    const handleStickEnd = (stick, knobEl, e) => {
      if (stick.pointerId !== e.pointerId) return;
      stick.active = false;
      stick.pointerId = null;
      stick.dx = 0;
      stick.dy = 0;
      if (knobEl) knobEl.style.transform = 'translate(0px, 0px)';
    };

    leftZone.addEventListener('pointerdown', (e) => handleStickStart(_leftStick, lBase, e));
    rightZone.addEventListener('pointerdown', (e) => handleStickStart(_rightStick, rBase, e));

    _rootEl.addEventListener('pointermove', (e) => {
      if (!_leftStick.active && !_rightStick.active) return;
      const pt = toArenaPoint(e.clientX, e.clientY);
      if (_leftStick.active && _leftStick.pointerId === e.pointerId) updateStickMove(_leftStick, pt.x, pt.y, lKnob);
      if (_rightStick.active && _rightStick.pointerId === e.pointerId) updateStickMove(_rightStick, pt.x, pt.y, rKnob);
    });

    const onUp = (e) => {
      handleStickEnd(_leftStick, lKnob, e);
      handleStickEnd(_rightStick, rKnob, e);
    };
    _rootEl.addEventListener('pointerup', onUp);
    _rootEl.addEventListener('pointercancel', onUp);

    _rootEl.querySelector('#btn-act-gloo').onclick = () => deployGlooWall();
    _rootEl.querySelector('#btn-act-med').onclick = () => startMedkit();
    _rootEl.querySelector('#btn-act-gren').onclick = () => throwGrenade();
    _rootEl.querySelector('#btn-act-reload').onclick = () => startReload();
    _rootEl.querySelector('#btn-act-switch').onclick = () => switchWeapon();
    _rootEl.querySelector('#btn-act-wheel').onclick = () => {
      _wheelOpen = !_wheelOpen;
      toggleWheelUI();
    };

    const reviveBtn = _rootEl.querySelector('#btn-act-revive');
    reviveBtn.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      beginRevive();
    });
    reviveBtn.addEventListener('pointerup', () => cancelRevive());
    reviveBtn.addEventListener('pointercancel', () => cancelRevive());

    _rootEl.querySelector('#btn-arena-exit').onclick = async () => {
      await root.BattleMP.leaveRoom();
      stop();
      if (root.Router) root.Router.navigate('battle-lobby', {}, true);
    };
  }

  function onKeyDown(e) {
    _keys[e.code] = true;
    if (e.code === 'KeyR') startReload();
    if (e.code === 'KeyQ') switchWeapon();
    if (e.code === 'KeyG') deployGlooWall();
    if (e.code === 'KeyH') startMedkit();
    if (e.code === 'KeyE') throwGrenade();
  }
  function onKeyUp(e) { _keys[e.code] = false; }

  function getActiveWeapon() {
    return Catalog.getWeapon(_loadout[_activeSlot] || 'wpn_m9');
  }

  function switchWeapon() {
    if (!_me || _me.dead || _me.knocked) return;
    _activeSlot = _activeSlot === 0 ? 1 : 0;
    _me.weaponId = _loadout[_activeSlot];
    _reloading = false;
    if (root.BattleAudio) root.BattleAudio.pickup();
  }

  function startReload() {
    if (!_me || _me.dead || _me.knocked || _reloading) return;
    const w = getActiveWeapon();
    if (_ammo[_activeSlot] >= w.magSize) return;
    _reloading = true;
    _reloadEndMs = performance.now() + w.reloadMs;
    if (root.BattleAudio) root.BattleAudio.reload();
  }

  function startMedkit() {
    if (!_me || _me.dead || _me.knocked || _healing || _medkitCount <= 0 || _me.hp >= 100) return;
    _healing = true;
    _healEndMs = performance.now() + B.MEDKIT_DURATION_MS;
    if (root.BattleAudio) root.BattleAudio.medkit();
  }

  function deployGlooWall() {
    if (!_me || _me.dead || _me.knocked || _glooCount <= 0) return;
    const now = performance.now();
    if (now - _lastGlooMs < B.GLOO_COOLDOWN_MS) return;
    _lastGlooMs = now;
    _glooCount--;

    const skin = Catalog.getGlooSkin(_me.glooSkinId);
    const dirX = Math.cos(_me.angle);
    const wx = Math.max(40, Math.min(B.WORLD_W - 40, _me.x + dirX * 72));
    const wy = Math.max(60, Math.min(B.WORLD_H - 90, _me.y));
    const wall = {
      id: `gw_${_myUid.slice(0, 5)}_${Date.now().toString(36)}`,
      ownerUid: _myUid,
      team: _me.team,
      skinId: skin.id,
      x: Math.round(wx),
      y: Math.round(wy),
      w: 22,
      h: 92,
      hp: skin.hp,
      maxHp: skin.hp
    };
    _glooWalls[wall.id] = wall;
    root.BattleMP.deployGlooWall(wall);
    if (root.BattleAudio) root.BattleAudio.glooDeploy();
    spawnBurst(wx, wy, skin.glow, 12);
  }

  function throwGrenade() {
    if (!_me || _me.dead || _me.knocked || _grenadeCount <= 0) return;
    _grenadeCount--;
    const speed = 560;
    const g = {
      id: `gr_${_myUid.slice(0, 5)}_${Date.now().toString(36)}`,
      ownerUid: _myUid,
      team: _me.team,
      x: _me.x + Math.cos(_me.angle) * 24,
      y: _me.y + Math.sin(_me.angle) * 24,
      vx: Math.cos(_me.angle) * speed,
      vy: Math.sin(_me.angle) * speed - 180,
      explodeAt: Date.now() + B.GRENADE_FUSE_MS
    };
    _grenades.push(g);
    root.BattleMP.pushEvent({
      type: 'grenade',
      x: Math.round(g.x),
      y: Math.round(g.y),
      vx: Math.round(g.vx),
      vy: Math.round(g.vy),
      team: g.team
    });
    if (root.BattleAudio) root.BattleAudio.pickup();
  }

  function tryFire() {
    if (!_me || _me.dead || _me.knocked || _reloading || _healing) return;
    const w = getActiveWeapon();
    if (!root.BattleAntiCheat.validateShot(w, _lastShotMs, _ammo[_activeSlot])) {
      if (_ammo[_activeSlot] <= 0) startReload();
      return;
    }
    _lastShotMs = performance.now();
    _ammo[_activeSlot] = root.BattleAntiCheat.validateAmmo(_ammo[_activeSlot] - 1, w);
    const skin = Catalog.getGunSkin(_me.weaponSkinId);

    const mx = _me.x + Math.cos(_me.angle) * 28;
    const my = _me.y + Math.sin(_me.angle) * 28;
    for (let i = 0; i < w.pellets; i++) {
      const a = _me.angle + (Math.random() - 0.5) * w.spread;
      const b = {
        x: mx,
        y: my,
        vx: Math.cos(a) * w.bulletSpeed,
        vy: Math.sin(a) * w.bulletSpeed,
        dist: 0,
        maxDist: w.range,
        dmg: w.damage,
        splash: w.splash,
        ownerUid: _myUid,
        team: _me.team,
        weaponId: w.id,
        color: skin.trail || w.accent,
        local: true
      };
      _bullets.push(b);
    }
    root.BattleMP.pushEvent({
      type: 'shoot',
      x: Math.round(mx),
      y: Math.round(my),
      angle: Number(_me.angle.toFixed(3)),
      weaponId: w.id,
      skinId: skin.id,
      team: _me.team
    });
    if (root.BattleAudio) root.BattleAudio.shoot(w.sound);
    _shakePower = Math.max(_shakePower, w.id === 'wpn_awm' || w.id === 'wpn_m1887' ? 6 : 2.2);
    if (_ammo[_activeSlot] <= 0) startReload();
  }

  function handleRemoteEvent(ev) {
    if (!ev || ev.senderUid === _myUid) return;
    if (ev.type === 'shoot') {
      const w = Catalog.getWeapon(ev.weaponId);
      const skin = Catalog.getGunSkin(ev.skinId);
      for (let i = 0; i < w.pellets; i++) {
        const a = ev.angle + (Math.random() - 0.5) * w.spread * 0.4;
        _bullets.push({
          x: ev.x,
          y: ev.y,
          vx: Math.cos(a) * w.bulletSpeed,
          vy: Math.sin(a) * w.bulletSpeed,
          dist: 0,
          maxDist: w.range,
          dmg: w.damage,
          splash: w.splash,
          ownerUid: ev.senderUid,
          team: ev.team,
          weaponId: w.id,
          color: skin.trail || w.accent,
          local: false
        });
      }
      if (root.BattleAudio) root.BattleAudio.shoot(w.sound);
    } else if (ev.type === 'grenade') {
      _grenades.push({
        ownerUid: ev.senderUid,
        team: ev.team,
        x: ev.x,
        y: ev.y,
        vx: ev.vx,
        vy: ev.vy,
        explodeAt: Date.now() + B.GRENADE_FUSE_MS
      });
    } else if (ev.type === 'hit' && ev.targetUid === _myUid) {
      applyDamageToMe(root.BattleAntiCheat.validateRemoteDamage(ev.dmg, ev.weaponId), ev.senderUid, ev.killerName || 'Enemy', ev.weaponId);
    } else if (ev.type === 'kill') {
      addKillFeed(`${ev.killerName || 'Player'} ⚔️ ${ev.victimName || 'Player'}`);
    } else if (ev.type === 'revive' && ev.targetUid === _myUid && _me && _me.knocked) {
      _me.knocked = false;
      _me.hp = 40;
      _me.reviveBy = '';
      spawnText(_me.x, _me.y - 36, 'REVIVED!', '#6EE7B7');
      if (root.BattleAudio) root.BattleAudio.medkit();
    } else if (ev.type === 'voice') {
      const v = Catalog.getVoiceLine(ev.voiceId);
      if (root.BattleAudio) root.BattleAudio.speakDialogue(v);
    }
  }

  function applyDamageToMe(rawDmg, attackerUid, attackerName, weaponId) {
    if (!_me || _me.dead || rawDmg <= 0) return;
    let dmg = rawDmg;
    // Armor/Helmet mitigation
    if (_me.armor > 0) {
      const absorbed = Math.min(_me.armor, dmg * 0.4);
      _me.armor = Math.max(0, _me.armor - absorbed);
      dmg -= absorbed * 0.7;
    }
    if (_me.helmet > 0) {
      const hAbs = Math.min(_me.helmet, dmg * 0.15);
      _me.helmet = Math.max(0, _me.helmet - hAbs);
      dmg -= hAbs * 0.5;
    }
    _me.hp = Math.max(0, _me.hp - dmg);
    _damageFlashAlpha = 0.55;
    _shakePower = Math.max(_shakePower, 5);
    spawnText(_me.x, _me.y - 28, `-${Math.round(dmg)}`, '#FB7185');

    if (_me.hp <= 0) {
      const mode = Catalog.BATTLE_MODES[_modeId] || Catalog.BATTLE_MODES['1v1'];
      const hasLivingMate = Object.values(_remotePlayers).some((p) => p && p.team === _me.team && !p.dead && !p.knocked);
      if (mode.allowKnockdown && !_me.knocked && hasLivingMate) {
        _me.knocked = true;
        _me.knockedAt = Date.now();
        _me.hp = 1;
        if (root.BattleAudio) root.BattleAudio.knockdown();
        addKillFeed(`${attackerName} knocked ${_me.name}!`);
      } else {
        eliminateMe(attackerUid, attackerName);
      }
      root.BattleMP.pushLocalPlayerState(_me, true);
    }
  }

  function eliminateMe(attackerUid, attackerName) {
    _me.dead = true;
    _me.knocked = false;
    _me.hp = 0;
    spawnBurst(_me.x, _me.y, '#FF2E93', 20);
    if (root.BattleAudio) root.BattleAudio.knockdown();
    root.BattleMP.pushEvent({
      type: 'kill',
      killerUid: attackerUid || 'ZONE',
      killerName: attackerName || 'Safe Zone',
      victimUid: _myUid,
      victimName: _me.name
    });
    addKillFeed(`${attackerName || 'Safe Zone'} eliminated ${_me.name}`);
  }

  function beginRevive() {
    const mate = findNearbyKnockedMate();
    if (!mate) return;
    _revivingTargetUid = mate.uid;
    _reviveStartMs = performance.now();
  }

  function cancelRevive() {
    _revivingTargetUid = '';
    _reviveStartMs = 0;
  }

  function findNearbyKnockedMate() {
    if (!_me || _me.dead || _me.knocked) return null;
    return Object.values(_remotePlayers).find(
      (p) => p && p.team === _me.team && p.knocked && !p.dead && Math.hypot(p.x - _me.x, p.y - _me.y) < 88
    ) || null;
  }

  function addKillFeed(text) {
    _killFeed.unshift({ text, at: Date.now() });
    if (_killFeed.length > 4) _killFeed.pop();
  }

  function spawnBurst(x, y, color, count = 10) {
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2;
      const sp = 70 + Math.random() * 210;
      _particles.push({
        x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp,
        life: 0.3 + Math.random() * 0.35, maxLife: 0.65,
        r: 2.5 + Math.random() * 3.5, color
      });
    }
  }

  function spawnText(x, y, text, color) {
    _floatTexts.push({ x, y, text, color, life: 0.85, vy: -48 });
  }

  function stepPhysics(dt) {
    const now = performance.now();
    const wallNow = Date.now();
    const elapsedSec = (wallNow - _matchStartServerMs) / 1000;
    const remainingSec = Math.max(0, _matchDurationSec - elapsedSec);

    // Shrinking Safe Zone toward center
    const shrinkProg = Math.min(1, elapsedSec / Math.max(60, _matchDurationSec * 0.85));
    _safeZone.radius = 1380 - (1380 - _safeZone.minRadius) * shrinkProg;

    if (_me && !_me.dead) {
      // Handle reload completion
      if (_reloading && now >= _reloadEndMs) {
        _reloading = false;
        _ammo[_activeSlot] = getActiveWeapon().magSize;
      }

      // Handle Medkit completion
      if (_healing) {
        if (_me.knocked) {
          _healing = false;
        } else if (now >= _healEndMs) {
          _healing = false;
          _medkitCount = Math.max(0, _medkitCount - 1);
          _me.hp = Math.min(100, _me.hp + B.MEDKIT_HEAL);
          spawnText(_me.x, _me.y - 34, `+${B.MEDKIT_HEAL} HP`, '#6EE7B7');
          spawnBurst(_me.x, _me.y, '#10B981', 12);
        }
      }

      // Handle Knockdown bleed-out (10s)
      if (_me.knocked && wallNow - _me.knockedAt >= B.KNOCKDOWN_DURATION_MS) {
        eliminateMe('BLEED', 'Bleed Out');
      }

      // Movement from Left Stick + Keyboard fallback
      let moveX = _leftStick.dx;
      let moveY = _leftStick.dy;
      if (_keys['KeyA'] || _keys['ArrowLeft']) moveX = -1;
      if (_keys['KeyD'] || _keys['ArrowRight']) moveX = 1;
      if (_keys['KeyW'] || _keys['ArrowUp'] || _keys['Space']) moveY = -1;

      const speedCap = _me.knocked ? 90 : B.MAX_RUN_SPEED;
      _me.vx = moveX * speedCap;

      // Jetpack flight when pushing stick UP
      if (!_me.knocked && moveY < -0.35 && _me.fuel > 1) {
        _me.jet = true;
        _me.vy = Math.max(-B.MAX_JET_SPEED, _me.vy - 1750 * dt);
        _me.fuel = Math.max(0, _me.fuel - 36 * dt);
        if (root.BattleAudio) root.BattleAudio.jetpackTick();
        const outfit = Catalog.getOutfit(_me.outfit);
        _particles.push({
          x: _me.x - Math.cos(_me.angle) * 6 + (Math.random() - 0.5) * 6,
          y: _me.y + 18,
          vx: (Math.random() - 0.5) * 40,
          vy: 140 + Math.random() * 60,
          life: 0.22, maxLife: 0.22, r: 4.5, color: outfit.jetFlame || '#38BDF8'
        });
      } else {
        _me.jet = false;
        _me.vy += B.GRAVITY * dt;
        _me.fuel = Math.min(100, _me.fuel + (_me.onGround ? 34 : 10) * dt);
      }

      // Integrate & resolve platform collisions
      _me.x += _me.vx * dt;
      const prevY = _me.y;
      _me.y += _me.vy * dt;
      _me.onGround = false;

      PLATFORMS.forEach((p) => {
        if (p.kind === 'cover') {
          if (_me.y + B.PLAYER_RADIUS > p.y && _me.y - B.PLAYER_RADIUS < p.y + p.h) {
            if (_me.x + B.PLAYER_RADIUS > p.x && _me.x - B.PLAYER_RADIUS < p.x + p.w) {
              if (_me.vx > 0) _me.x = p.x - B.PLAYER_RADIUS;
              else if (_me.vx < 0) _me.x = p.x + p.w + B.PLAYER_RADIUS;
            }
          }
          return;
        }
        if (_me.vy >= 0 && _me.x > p.x - 10 && _me.x < p.x + p.w + 10) {
          if (prevY + B.PLAYER_RADIUS <= p.y + 12 && _me.y + B.PLAYER_RADIUS >= p.y) {
            _me.y = p.y - B.PLAYER_RADIUS;
            _me.vy = 0;
            _me.onGround = true;
          }
        }
      });

      // Jump pads
      JUMP_PADS.forEach((jp) => {
        if (_me.onGround && _me.x > jp.x && _me.x < jp.x + jp.w && Math.abs(_me.y + B.PLAYER_RADIUS - 1080) < 18) {
          _me.vy = jp.power;
          _me.onGround = false;
          spawnBurst(jp.x + jp.w / 2, jp.y, '#00F0FF', 10);
        }
      });

      // Aim & Auto-fire from Right Stick
      if (_rightStick.active && Math.hypot(_rightStick.dx, _rightStick.dy) > 0.22) {
        _me.angle = Math.atan2(_rightStick.dy, _rightStick.dx);
        if (Math.hypot(_rightStick.dx, _rightStick.dy) > 0.42) {
          tryFire();
        }
      } else if (Math.abs(moveX) > 0.2) {
        _me.angle = moveX > 0 ? 0 : Math.PI;
      }

      // Check loot pickups
      Object.keys(_loot).forEach((lid) => {
        const lt = _loot[lid];
        if (!lt || lt.taken) return;
        if (Math.hypot(lt.x - _me.x, lt.y - _me.y) < 42 && !_me.knocked) {
          root.BattleMP.claimLoot(lid).then((ok) => {
            if (!ok) return;
            applyLoot(lt);
          });
        }
      });

      // Safe zone damage tick
      const zoneDist = Math.hypot(_me.x - _safeZone.x, _me.y - _safeZone.y);
      if (zoneDist > _safeZone.radius && wallNow - _lastZoneDmgMs > 1000) {
        _lastZoneDmgMs = wallNow;
        applyDamageToMe(6, 'ZONE', 'Safe Zone', 'wpn_m9');
      }

      // Revive progress check
      if (_revivingTargetUid) {
        const mate = _remotePlayers[_revivingTargetUid];
        if (!mate || !mate.knocked || Math.hypot(mate.x - _me.x, mate.y - _me.y) > 96) {
          cancelRevive();
        } else if (now - _reviveStartMs >= B.REVIVE_DURATION_MS) {
          root.BattleMP.pushEvent({ type: 'revive', targetUid: mate.uid });
          spawnText(mate.x, mate.y - 36, 'REVIVED!', '#6EE7B7');
          cancelRevive();
        }
      }

      // Anti-cheat state bounds clamping before sync
      root.BattleAntiCheat.validatePlayerState(_me);
      root.BattleMP.pushLocalPlayerState(_me);
    }

    // Update bullets
    for (let i = _bullets.length - 1; i >= 0; i--) {
      const b = _bullets[i];
      const stepX = b.vx * dt;
      const stepY = b.vy * dt;
      b.x += stepX;
      b.y += stepY;
      b.dist += Math.hypot(stepX, stepY);

      let hit = false;
      if (b.dist > b.maxDist || b.x < 0 || b.x > B.WORLD_W || b.y < 0 || b.y > B.WORLD_H) {
        hit = true;
      }

      // Platform hit
      if (!hit) {
        for (let j = 0; j < PLATFORMS.length; j++) {
          const p = PLATFORMS[j];
          if (b.x > p.x && b.x < p.x + p.w && b.y > p.y && b.y < p.y + p.h) {
            hit = true;
            spawnBurst(b.x, b.y, b.color, 4);
            break;
          }
        }
      }

      // Gloo Wall hit (blocks enemy bullets!)
      if (!hit) {
        Object.keys(_glooWalls).forEach((gid) => {
          if (hit) return;
          const gw = _glooWalls[gid];
          if (!gw || gw.team === b.team) return;
          if (b.x > gw.x - gw.w / 2 && b.x < gw.x + gw.w / 2 && b.y > gw.y - gw.h / 2 && b.y < gw.y + gw.h / 2) {
            hit = true;
            spawnBurst(b.x, b.y, '#00F0FF', 6);
            if (b.local) {
              const nhp = gw.hp - b.dmg;
              gw.hp = nhp;
              root.BattleMP.damageGlooWall(gid, nhp);
              if (nhp <= 0 && root.BattleAudio) root.BattleAudio.glooBreak();
            }
          }
        });
      }

      // Local bullet hitting remote enemies (attacker-reported + receiver-validated)
      if (!hit && b.local) {
        Object.values(_remotePlayers).forEach((rp) => {
          if (hit || !rp || rp.dead || rp.team === b.team) return;
          if (Math.hypot(rp.x - b.x, rp.y - b.y) < B.PLAYER_RADIUS + 6) {
            hit = true;
            _hitMarkerAlpha = 1;
            _me.damage += b.dmg;
            if (rp.hp - b.dmg <= 0 && !rp.knocked) _me.kills += 1;
            root.BattleMP.pushEvent({
              type: 'hit',
              targetUid: rp.uid,
              dmg: b.dmg,
              weaponId: b.weaponId,
              killerName: _me.name
            });
            if (root.BattleAudio) root.BattleAudio.hit();
            spawnBurst(b.x, b.y, '#FF2E93', 6);
          }
        });
      }

      if (hit) {
        if (b.splash > 0) {
          spawnBurst(b.x, b.y, '#A855F7', 14);
          if (b.local) {
            Object.values(_remotePlayers).forEach((rp) => {
              if (!rp || rp.dead || rp.team === b.team) return;
              const d = Math.hypot(rp.x - b.x, rp.y - b.y);
              if (d < b.splash) {
                const sdmg = Math.round(b.dmg * (1 - d / b.splash));
                _me.damage += sdmg;
                root.BattleMP.pushEvent({ type: 'hit', targetUid: rp.uid, dmg: sdmg, weaponId: b.weaponId, killerName: _me.name });
              }
            });
          }
        }
        _bullets.splice(i, 1);
      }
    }

    // Update grenades
    for (let i = _grenades.length - 1; i >= 0; i--) {
      const g = _grenades[i];
      g.vy += B.GRAVITY * 0.72 * dt;
      g.x += g.vx * dt;
      g.y += g.vy * dt;
      PLATFORMS.forEach((p) => {
        if (g.vy > 0 && g.x > p.x && g.x < p.x + p.w && g.y + 8 >= p.y && g.y - 8 <= p.y + 18) {
          g.y = p.y - 8;
          g.vy = -g.vy * 0.48;
          g.vx *= 0.78;
        }
      });
      if (wallNow >= g.explodeAt) {
        if (root.BattleAudio) root.BattleAudio.explosion();
        spawnBurst(g.x, g.y, '#F97316', 26);
        _shakePower = Math.max(_shakePower, 10);
        if (g.ownerUid === _myUid) {
          Object.values(_remotePlayers).forEach((rp) => {
            if (!rp || rp.dead || rp.team === g.team) return;
            const d = Math.hypot(rp.x - g.x, rp.y - g.y);
            if (d < B.GRENADE_RADIUS) {
              const dmg = Math.round(B.GRENADE_MAX_DMG * (1 - d / B.GRENADE_RADIUS));
              _me.damage += dmg;
              root.BattleMP.pushEvent({ type: 'hit', targetUid: rp.uid, dmg, weaponId: 'wpn_plasma', killerName: _me.name });
            }
          });
        }
        _grenades.splice(i, 1);
      }
    }

    // Particles & floating combat text
    for (let i = _particles.length - 1; i >= 0; i--) {
      const pt = _particles[i];
      pt.x += pt.vx * dt;
      pt.y += pt.vy * dt;
      pt.life -= dt;
      if (pt.life <= 0) _particles.splice(i, 1);
    }
    for (let i = _floatTexts.length - 1; i >= 0; i--) {
      const ft = _floatTexts[i];
      ft.y += ft.vy * dt;
      ft.life -= dt;
      if (ft.life <= 0) _floatTexts.splice(i, 1);
    }
    _hitMarkerAlpha = Math.max(0, _hitMarkerAlpha - dt * 4);
    _damageFlashAlpha = Math.max(0, _damageFlashAlpha - dt * 2.2);
    _shakePower = Math.max(0, _shakePower - dt * 24);

    // Check match end conditions (last team standing or timer expired)
    checkMatchEnd(remainingSec);
    updateHUD(remainingSec, now);
  }

  function applyLoot(lt) {
    if (root.BattleAudio) root.BattleAudio.pickup();
    if (lt.type === 'weapon' && lt.itemId) {
      const w = Catalog.getWeapon(lt.itemId);
      _loadout[_activeSlot] = w.id;
      _ammo[_activeSlot] = w.magSize;
      _me.weaponId = w.id;
      spawnText(_me.x, _me.y - 38, `PICKED ${w.name}`, '#FFD700');
    } else if (lt.type === 'armor') {
      _me.armor = Math.min(100, Math.max(_me.armor, (lt.level || 1) * 33));
      spawnText(_me.x, _me.y - 38, `LV.${lt.level || 1} ARMOR`, '#60A5FA');
    } else if (lt.type === 'helmet') {
      _me.helmet = Math.min(100, Math.max(_me.helmet, (lt.level || 1) * 33));
      spawnText(_me.x, _me.y - 38, `LV.${lt.level || 1} HELMET`, '#93C5FD');
    } else if (lt.type === 'medkit') {
      _medkitCount += lt.amount || 1;
      spawnText(_me.x, _me.y - 38, `+${lt.amount || 1} MEDKIT`, '#34D399');
    } else if (lt.type === 'gloo') {
      _glooCount += lt.amount || 2;
      spawnText(_me.x, _me.y - 38, `+${lt.amount || 2} GLOO WALL`, '#00F0FF');
    }
  }

  function checkMatchEnd(remainingSec) {
    if (_matchEnded) return;
    const allPlayers = [_me, ...Object.values(_remotePlayers)].filter(Boolean);
    if (allPlayers.length < 2) return;
    const aliveA = allPlayers.some((p) => p.team === 'A' && !p.dead);
    const aliveB = allPlayers.some((p) => p.team === 'B' && !p.dead);

    if (!aliveA || !aliveB || remainingSec <= 0) {
      let winner = 'DRAW';
      if (aliveA && !aliveB) winner = 'A';
      else if (aliveB && !aliveA) winner = 'B';
      else {
        const killsA = allPlayers.filter((p) => p.team === 'A').reduce((s, p) => s + (p.kills || 0), 0);
        const killsB = allPlayers.filter((p) => p.team === 'B').reduce((s, p) => s + (p.kills || 0), 0);
        if (killsA > killsB) winner = 'A';
        else if (killsB > killsA) winner = 'B';
      }
      const roomMap = {};
      allPlayers.forEach((p) => { roomMap[p.uid] = p; });
      root.BattleMP.endMatch(winner);
      showEndScreen(winner, roomMap);
    }
  }

  async function showEndScreen(winnerTeam, playersMap) {
    if (_matchEnded) return;
    _matchEnded = true;
    const won = winnerTeam === _me.team;
    if (won && root.BattleAudio) root.BattleAudio.booyah();

    const list = Object.values(playersMap || {}).sort((a, b) => (b.kills || 0) - (a.kills || 0) || (b.damage || 0) - (a.damage || 0));
    const mvp = list[0] || _me;
    const txRes = await root.BattleWallet.recordMatchResult({
      matchId: _matchId,
      won,
      kills: _me.kills,
      damage: _me.damage,
      isRealMatch: list.length >= 2
    });

    const overlay = _rootEl && _rootEl.querySelector('#battle-end-overlay');
    if (!overlay) return;
    overlay.style.display = 'flex';
    const rankStr = txRes.rankDelta >= 0 ? `+${txRes.rankDelta} RP` : `${txRes.rankDelta} RP`;
    overlay.innerHTML = `
      <div style="font-family:Orbitron,sans-serif;font-size:32px;font-weight:900;color:${won ? '#FFD700' : '#FB7185'};text-shadow:0 0 24px ${won ? '#FFD700' : '#FF2E93'};">
        ${won ? '🏆 BOOYAH!' : (winnerTeam === 'DRAW' ? '⚔️ DRAW' : 'DEFEAT')}
      </div>
      <div style="font-size:12px;font-weight:800;color:#00F0FF;margin-top:4px;">MVP: ${esc(mvp.name)} • ${mvp.kills || 0} Kills • ${Math.round(mvp.damage || 0)} DMG</div>
      <div style="display:flex;gap:12px;margin:14px 0;">
        <div style="background:#140D2E;border:1px solid #00F0FF;border-radius:14px;padding:10px 16px;">
          <div style="font-size:9px;color:#94A3B8;font-weight:800;">YOUR KILLS</div>
          <div style="font-size:20px;font-weight:900;color:#fff;font-family:Orbitron,sans-serif;">${_me.kills}</div>
        </div>
        <div style="background:#140D2E;border:1px solid #FF2E93;border-radius:14px;padding:10px 16px;">
          <div style="font-size:9px;color:#94A3B8;font-weight:800;">DAMAGE</div>
          <div style="font-size:20px;font-weight:900;color:#fff;font-family:Orbitron,sans-serif;">${Math.round(_me.damage)}</div>
        </div>
        <div style="background:#140D2E;border:1px solid #FFD700;border-radius:14px;padding:10px 16px;">
          <div style="font-size:9px;color:#94A3B8;font-weight:800;">RANK</div>
          <div style="font-size:20px;font-weight:900;color:#FFD700;font-family:Orbitron,sans-serif;">${rankStr}</div>
        </div>
      </div>
      <button id="btn-end-lobby" style="background:linear-gradient(135deg,#00F0FF,#0284C7);color:#070412;font-family:Orbitron,sans-serif;font-weight:900;font-size:13px;padding:12px 28px;border-radius:99px;border:none;cursor:pointer;box-shadow:0 0 22px rgba(0,240,255,0.5);">RETURN TO LOBBY</button>
    `;
    overlay.querySelector('#btn-end-lobby').onclick = async () => {
      await root.BattleMP.leaveRoom();
      stop();
      if (root.Router) root.Router.navigate('battle-lobby', {}, true);
    };
  }

  function updateHUD(remainingSec, now) {
    if (!_rootEl || !_me) return;
    const hpPct = Math.max(0, Math.min(100, _me.hp));
    _rootEl.querySelector('#hud-hp-txt').textContent = `HP ${Math.round(hpPct)}`;
    _rootEl.querySelector('#hud-hp-bar').style.width = `${hpPct}%`;
    _rootEl.querySelector('#hud-fuel-bar').style.width = `${Math.round(_me.fuel)}%`;
    _rootEl.querySelector('#hud-armor-txt').textContent = `🛡${Math.round(_me.armor)}`;

    const mm = String(Math.floor(remainingSec / 60)).padStart(2, '0');
    const ss = String(Math.floor(remainingSec % 60)).padStart(2, '0');
    _rootEl.querySelector('#hud-timer').textContent = `${mm}:${ss}`;

    const all = [_me, ...Object.values(_remotePlayers)];
    const sA = all.filter((p) => p.team === 'A').reduce((s, p) => s + (p.kills || 0), 0);
    const sB = all.filter((p) => p.team === 'B').reduce((s, p) => s + (p.kills || 0), 0);
    _rootEl.querySelector('#hud-score-a').textContent = `A ${sA}`;
    _rootEl.querySelector('#hud-score-b').textContent = `${sB} B`;

    const w = getActiveWeapon();
    _rootEl.querySelector('#hud-weapon-pill').textContent = _reloading
      ? `${w.name} • RELOADING`
      : `${w.name} • ${_ammo[_activeSlot]}/${w.magSize}`;

    _rootEl.querySelector('#cnt-gloo').textContent = String(_glooCount);
    _rootEl.querySelector('#cnt-med').textContent = String(_medkitCount);
    _rootEl.querySelector('#cnt-gren').textContent = String(_grenadeCount);

    const outOfZone = Math.hypot(_me.x - _safeZone.x, _me.y - _safeZone.y) > _safeZone.radius;
    _rootEl.querySelector('#hud-zone-txt').textContent = outOfZone ? '⚠️ OUTSIDE SAFE ZONE! TAKE COVER' : `ZONE RADIUS ${Math.round(_safeZone.radius)}m`;

    const knockedBar = _rootEl.querySelector('#hud-knocked-bar');
    knockedBar.style.display = _me.knocked ? 'block' : 'none';

    const revBtn = _rootEl.querySelector('#btn-act-revive');
    revBtn.style.display = findNearbyKnockedMate() ? 'block' : 'none';

    const prog = _rootEl.querySelector('#hud-action-progress');
    if (_healing) {
      prog.style.display = 'block';
      _rootEl.querySelector('#hud-action-label').textContent = 'USING MEDKIT (+75 HP)';
      const pct = 100 - Math.max(0, Math.min(100, ((_healEndMs - now) / B.MEDKIT_DURATION_MS) * 100));
      _rootEl.querySelector('#hud-action-fill').style.width = `${pct}%`;
    } else if (_revivingTargetUid) {
      prog.style.display = 'block';
      _rootEl.querySelector('#hud-action-label').textContent = 'REVIVING TEAMMATE...';
      const pct = Math.max(0, Math.min(100, ((now - _reviveStartMs) / B.REVIVE_DURATION_MS) * 100));
      _rootEl.querySelector('#hud-action-fill').style.width = `${pct}%`;
    } else {
      prog.style.display = 'none';
    }

    const feedEl = _rootEl.querySelector('#hud-kill-feed');
    feedEl.innerHTML = _killFeed
      .filter((k) => Date.now() - k.at < 6000)
      .map((k) => `<div style="background:rgba(11,7,25,0.78);border-right:2px solid #FF2E93;padding:2px 7px;border-radius:6px;font-size:9px;font-weight:800;color:#F8FAFC;">${esc(k.text)}</div>`)
      .join('');
  }

  function render() {
    if (!_ctx || !_canvas || !_me) return;
    const vw = parseFloat(_canvas.style.width) || 800;
    const vh = parseFloat(_canvas.style.height) || 400;

    // Smooth camera tracking with slight aim look-ahead
    const lookX = Math.cos(_me.angle) * 70;
    const lookY = Math.sin(_me.angle) * 35;
    const targetCamX = _me.x + lookX - vw / 2;
    const targetCamY = _me.y + lookY - vh / 2;
    _cam.x += (targetCamX - _cam.x) * 0.14;
    _cam.y += (targetCamY - _cam.y) * 0.14;
    _cam.x = Math.max(0, Math.min(Math.max(0, B.WORLD_W - vw), _cam.x));
    _cam.y = Math.max(0, Math.min(Math.max(0, B.WORLD_H - vh), _cam.y));

    const sx = (Math.random() - 0.5) * _shakePower;
    const sy = (Math.random() - 0.5) * _shakePower;

    // Backdrop gradient
    const bg = _ctx.createLinearGradient(0, 0, 0, vh);
    bg.addColorStop(0, '#090418');
    bg.addColorStop(0.6, '#140B33');
    bg.addColorStop(1, '#080514');
    _ctx.fillStyle = bg;
    _ctx.fillRect(0, 0, vw, vh);

    _ctx.save();
    _ctx.translate(-_cam.x + sx, -_cam.y + sy);

    // Subtle cyberpunk grid
    _ctx.strokeStyle = 'rgba(157, 78, 221, 0.12)';
    _ctx.lineWidth = 1;
    for (let gx = 0; gx <= B.WORLD_W; gx += 120) {
      _ctx.beginPath(); _ctx.moveTo(gx, 0); _ctx.lineTo(gx, B.WORLD_H); _ctx.stroke();
    }
    for (let gy = 0; gy <= B.WORLD_H; gy += 120) {
      _ctx.beginPath(); _ctx.moveTo(0, gy); _ctx.lineTo(B.WORLD_W, gy); _ctx.stroke();
    }

    // Platforms
    PLATFORMS.forEach((p) => {
      if (p.kind === 'ground') {
        _ctx.fillStyle = '#0F172A';
        _ctx.fillRect(p.x, p.y, p.w, p.h);
        _ctx.fillStyle = '#00F0FF';
        _ctx.fillRect(p.x, p.y, p.w, 4);
      } else if (p.kind === 'gold') {
        _ctx.fillStyle = '#2A1D08';
        _ctx.fillRect(p.x, p.y, p.w, p.h);
        _ctx.fillStyle = '#FFD700';
        _ctx.fillRect(p.x, p.y, p.w, 4);
      } else if (p.kind === 'neon') {
        _ctx.fillStyle = '#23124A';
        _ctx.fillRect(p.x, p.y, p.w, p.h);
        _ctx.fillStyle = '#FF2E93';
        _ctx.fillRect(p.x, p.y, p.w, 3);
      } else {
        _ctx.fillStyle = '#1E293B';
        _ctx.fillRect(p.x, p.y, p.w, p.h);
        _ctx.fillStyle = '#38BDF8';
        _ctx.fillRect(p.x, p.y, p.w, 3);
      }
    });

    // Jump pads
    JUMP_PADS.forEach((jp) => {
      _ctx.fillStyle = '#00F0FF';
      _ctx.fillRect(jp.x, jp.y, jp.w, 12);
    });

    // Loot crates
    Object.values(_loot).forEach((lt) => {
      if (!lt || lt.taken) return;
      const bob = Math.sin(performance.now() / 260 + lt.x) * 4;
      _ctx.save();
      _ctx.translate(lt.x, lt.y + bob);
      const col = lt.type === 'weapon' ? '#FFD700' : (lt.type === 'medkit' ? '#10B981' : (lt.type === 'gloo' ? '#00F0FF' : '#60A5FA'));
      _ctx.fillStyle = 'rgba(15,23,42,0.92)';
      _ctx.strokeStyle = col;
      _ctx.lineWidth = 2.5;
      _ctx.fillRect(-16, -16, 32, 32);
      _ctx.strokeRect(-16, -16, 32, 32);
      _ctx.fillStyle = '#fff';
      _ctx.font = '16px sans-serif';
      _ctx.textAlign = 'center';
      _ctx.textBaseline = 'middle';
      const icon = lt.type === 'weapon' ? '🔫' : (lt.type === 'medkit' ? '➕' : (lt.type === 'gloo' ? '🛡' : '⛑'));
      _ctx.fillText(icon, 0, 1);
      _ctx.restore();
    });

    // Gloo Walls
    Object.values(_glooWalls).forEach((gw) => {
      if (!gw) return;
      const skin = Catalog.getGlooSkin(gw.skinId);
      _ctx.save();
      _ctx.translate(gw.x, gw.y);
      _ctx.fillStyle = skin.fill;
      _ctx.strokeStyle = skin.stroke;
      _ctx.lineWidth = 3;
      _ctx.shadowColor = skin.glow;
      _ctx.shadowBlur = 14;
      _ctx.beginPath();
      _ctx.roundRect(-gw.w / 2, -gw.h / 2, gw.w, gw.h, 10);
      _ctx.fill();
      _ctx.stroke();
      // Wall HP bar
      const pct = Math.max(0, gw.hp / (gw.maxHp || 180));
      _ctx.shadowBlur = 0;
      _ctx.fillStyle = '#0F172A';
      _ctx.fillRect(-14, -gw.h / 2 - 10, 28, 4);
      _ctx.fillStyle = skin.stroke;
      _ctx.fillRect(-14, -gw.h / 2 - 10, 28 * pct, 4);
      _ctx.restore();
    });

    // Remote real players
    Object.values(_remotePlayers).forEach((rp) => {
      if (!rp || rp.dead) return;
      drawPlayer(rp, false);
    });

    // Local player
    if (!_me.dead) {
      // Laser aim line
      const w = getActiveWeapon();
      _ctx.save();
      _ctx.strokeStyle = 'rgba(255,46,147,0.45)';
      _ctx.lineWidth = 2;
      _ctx.setLineDash([7, 7]);
      _ctx.beginPath();
      _ctx.moveTo(_me.x, _me.y);
      _ctx.lineTo(_me.x + Math.cos(_me.angle) * Math.min(280, w.range), _me.y + Math.sin(_me.angle) * Math.min(280, w.range));
      _ctx.stroke();
      _ctx.restore();
      drawPlayer(_me, true);
    }

    // Bullets
    _bullets.forEach((b) => {
      _ctx.save();
      _ctx.strokeStyle = b.color;
      _ctx.lineWidth = b.splash > 0 ? 5 : 3;
      _ctx.shadowColor = b.color;
      _ctx.shadowBlur = 8;
      _ctx.beginPath();
      _ctx.moveTo(b.x, b.y);
      _ctx.lineTo(b.x - b.vx * 0.025, b.y - b.vy * 0.025);
      _ctx.stroke();
      _ctx.restore();
    });

    // Grenades
    _grenades.forEach((g) => {
      _ctx.save();
      _ctx.fillStyle = '#F97316';
      _ctx.beginPath();
      _ctx.arc(g.x, g.y, 7, 0, Math.PI * 2);
      _ctx.fill();
      _ctx.restore();
    });

    // Particles
    _particles.forEach((pt) => {
      _ctx.save();
      _ctx.globalAlpha = Math.max(0, pt.life / pt.maxLife);
      _ctx.fillStyle = pt.color;
      _ctx.beginPath();
      _ctx.arc(pt.x, pt.y, pt.r, 0, Math.PI * 2);
      _ctx.fill();
      _ctx.restore();
    });

    // Floating texts
    _floatTexts.forEach((ft) => {
      _ctx.save();
      _ctx.globalAlpha = Math.max(0, ft.life);
      _ctx.fillStyle = ft.color;
      _ctx.font = 'bold 13px Plus Jakarta Sans,sans-serif';
      _ctx.textAlign = 'center';
      _ctx.fillText(ft.text, ft.x, ft.y);
      _ctx.restore();
    });

    // Safe Zone glowing boundary
    _ctx.save();
    _ctx.strokeStyle = '#FF2E93';
    _ctx.lineWidth = 5;
    _ctx.shadowColor = '#FF2E93';
    _ctx.shadowBlur = 18;
    _ctx.beginPath();
    _ctx.arc(_safeZone.x, _safeZone.y, _safeZone.radius, 0, Math.PI * 2);
    _ctx.stroke();
    _ctx.restore();

    _ctx.restore();

    // Red damage flash vignette
    if (_damageFlashAlpha > 0) {
      _ctx.fillStyle = `rgba(244,63,94,${_damageFlashAlpha * 0.45})`;
      _ctx.fillRect(0, 0, vw, vh);
    }

    // Hit marker center feedback
    if (_hitMarkerAlpha > 0) {
      _ctx.save();
      _ctx.strokeStyle = `rgba(255,215,0,${_hitMarkerAlpha})`;
      _ctx.lineWidth = 3;
      const cx = vw / 2, cy = vh / 2;
      _ctx.beginPath();
      _ctx.moveTo(cx - 10, cy - 10); _ctx.lineTo(cx - 4, cy - 4);
      _ctx.moveTo(cx + 10, cy - 10); _ctx.lineTo(cx + 4, cy - 4);
      _ctx.moveTo(cx - 10, cy + 10); _ctx.lineTo(cx - 4, cy + 4);
      _ctx.moveTo(cx + 10, cy + 10); _ctx.lineTo(cx + 4, cy + 4);
      _ctx.stroke();
      _ctx.restore();
    }
  }

  function drawPlayer(p, isMe) {
    const outfit = Catalog.getOutfit(p.outfit);
    const w = Catalog.getWeapon(p.weaponId || p.weapon);
    const skin = Catalog.getGunSkin(p.weaponSkinId || p.weaponSkin);

    _ctx.save();
    _ctx.translate(p.x, p.y);

    // Aura glow for mythic/epic bundles
    if (outfit.aura) {
      _ctx.fillStyle = outfit.aura;
      _ctx.beginPath();
      _ctx.arc(0, 0, 31, 0, Math.PI * 2);
      _ctx.fill();
    }

    // Cape
    if (outfit.cape && !p.knocked) {
      _ctx.fillStyle = outfit.cape;
      _ctx.beginPath();
      _ctx.moveTo(-6, -8);
      _ctx.lineTo(-22, 18);
      _ctx.lineTo(-4, 16);
      _ctx.closePath();
      _ctx.fill();
    }

    // Body / Suit (flattened when knocked down)
    _ctx.fillStyle = outfit.suit;
    _ctx.strokeStyle = p.team === 'A' ? '#00F0FF' : '#FF2E93';
    _ctx.lineWidth = isMe ? 2.5 : 2;
    if (p.knocked) {
      _ctx.fillRect(-20, 4, 40, 16);
      _ctx.strokeRect(-20, 4, 40, 16);
    } else {
      _ctx.beginPath();
      _ctx.roundRect(-14, -12, 28, 32, 8);
      _ctx.fill();
      _ctx.stroke();
      // Helmet + glowing visor
      _ctx.fillStyle = outfit.helmet;
      _ctx.beginPath();
      _ctx.arc(0, -18, 12, 0, Math.PI * 2);
      _ctx.fill();
      _ctx.fillStyle = outfit.visor;
      const vx = Math.cos(p.angle) >= 0 ? 3 : -11;
      _ctx.fillRect(vx, -21, 9, 5);
    }

    // Gun rotated toward aim angle
    if (!p.knocked) {
      _ctx.save();
      _ctx.rotate(p.angle);
      _ctx.fillStyle = skin.body || w.color;
      _ctx.strokeStyle = skin.glow || w.accent;
      _ctx.lineWidth = 1.5;
      _ctx.fillRect(4, -4, w.length, 8);
      _ctx.strokeRect(4, -4, w.length, 8);
      _ctx.restore();
    }

    // Nameplate & HP bar
    _ctx.fillStyle = '#0F172A';
    _ctx.fillRect(-20, -40, 40, 5);
    _ctx.fillStyle = p.knocked ? '#F59E0B' : (p.team === 'A' ? '#00F0FF' : '#FF2E93');
    _ctx.fillRect(-20, -40, 40 * Math.max(0, (p.hp || 0) / 100), 5);
    _ctx.font = 'bold 10px Plus Jakarta Sans,sans-serif';
    _ctx.textAlign = 'center';
    _ctx.fillStyle = isMe ? '#FFD700' : '#FFFFFF';
    _ctx.fillText(p.knocked ? 'DOWN!' : (p.name || 'Player'), 0, -45);

    // Floating Emote (3s)
    if (p.activeEmote && Date.now() - (p.activeEmoteAt || 0) < 3000) {
      const em = Catalog.getEmote(p.activeEmote);
      _ctx.font = '26px sans-serif';
      _ctx.fillText(em.icon, 0, -68 + Math.sin(performance.now() / 120) * 5);
    }

    // Floating Voice Speech Bubble (3s)
    if (p.activeVoice && Date.now() - (p.activeVoiceAt || 0) < 3200) {
      const v = Catalog.getVoiceLine(p.activeVoice);
      _ctx.fillStyle = 'rgba(255,255,255,0.95)';
      _ctx.beginPath();
      _ctx.roundRect(-48, -94, 96, 20, 10);
      _ctx.fill();
      _ctx.fillStyle = '#0F172A';
      _ctx.font = 'bold 10px Plus Jakarta Sans,sans-serif';
      _ctx.fillText(v.text, 0, -81);
    }

    _ctx.restore();
  }

  function loop(now) {
    const dt = Math.min(0.05, Math.max(0.001, (now - _lastFrameMs) / 1000));
    _lastFrameMs = now;
    if (!_matchEnded) stepPhysics(dt);
    render();
    _rafId = requestAnimationFrame(loop);
  }

  root.BattleArena = Object.freeze({
    start,
    stop
  });
})(window);
