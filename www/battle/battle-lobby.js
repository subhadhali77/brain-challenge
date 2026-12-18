/**
 * Brain Challenge — Dark-Neon Esports Battle Lobby, Diamond Store & Armory
 *
 * Strictly separates existing Quiz Coins from Battle Arena Diamonds.
 * Displays live SVG character preview (equipped Outfit, Weapon Skin, Gloo Wall Skin),
 * real-player multiplayer controls (Quick Match + 6-digit Custom Rooms, ZERO AI bots),
 * policy-safe AdMob Rewarded Ad "+15 Diamonds" trigger with daily streak tracker,
 * and Armory store tabs backed by atomic Cloud Firestore transactions.
 */
(function (root) {
  'use strict';

  const Catalog = root.BattleCatalog;
  const esc = (s) => (root.BattleAntiCheat ? root.BattleAntiCheat.escapeHtml(s) : String(s || ''));

  let _activeTab = 'weapons';
  let _selectedMode = '1v1';
  let _selectedDuration = 180;
  let _roomCodeInput = '';
  let _inQueue = false;
  let _queueStatusText = '';
  let _roomData = null;
  let _toast = null;
  let _toastTimer = null;
  let _rtdbStatus = 'checking'; // 'checking' | 'online' | 'offline'
  let _rtdbMsg = '';
  let _unsubWallet = null;
  let _cooldownTimer = null;
  let _previewEmoteId = '';
  let _previewEmoteAt = 0;
  let _previewVoiceText = '';
  let _previewVoiceAt = 0;
  let _adBusy = false;
  let _buyBusy = false;

  function showToast(msg, kind = 'info') {
    _toast = { msg: String(msg || ''), kind };
    if (_toastTimer) clearTimeout(_toastTimer);
    renderToastOnly();
    _toastTimer = setTimeout(() => {
      _toast = null;
      renderToastOnly();
    }, 3800);
  }

  function renderToastOnly() {
    const el = document.getElementById('bl-toast');
    if (!el) return;
    if (!_toast) {
      el.className = 'hidden';
      el.textContent = '';
      return;
    }
    const colors = _toast.kind === 'ok'
      ? 'bg-emerald-500/20 border-emerald-400/70 text-emerald-200'
      : _toast.kind === 'err'
        ? 'bg-rose-500/20 border-rose-400/70 text-rose-200'
        : 'bg-cyan-500/20 border-cyan-400/70 text-cyan-200';
    el.className = `px-3 py-2 rounded-xl border text-[11px] font-bold text-center ${colors}`;
    el.textContent = _toast.msg;
  }

  function isOnLobby() {
    return Boolean(root.Router && root.Router.currentScreen === 'battle-lobby');
  }

  function refreshView() {
    if (!isOnLobby()) return;
    const input = document.getElementById('bl-room-code-input');
    const hadFocus = document.activeElement === input;
    const prevVal = input ? input.value : _roomCodeInput;
    _roomCodeInput = prevVal;

    const c = document.getElementById('screen-container');
    if (!c) return;
    c.innerHTML = render();
    bindDynamicEvents();

    if (hadFocus) {
      const nextInput = document.getElementById('bl-room-code-input');
      if (nextInput) {
        nextInput.focus();
        try { nextInput.setSelectionRange(prevVal.length, prevVal.length); } catch (e) {}
      }
    }
  }

  function getMyUid() {
    try {
      const u = root.FirebaseBackend && root.FirebaseBackend.auth && root.FirebaseBackend.auth.currentUser;
      return u ? u.uid : null;
    } catch (e) {
      return null;
    }
  }

  function getAdCooldownRemaining(snap) {
    if (!snap || !snap.lastDiamondAdMs) return 0;
    const elapsed = Math.floor((Date.now() - snap.lastDiamondAdMs) / 1000);
    if (elapsed < 0 || elapsed >= Catalog.DIAMOND_ECONOMY.AD_COOLDOWN_SEC) return 0;
    return Catalog.DIAMOND_ECONOMY.AD_COOLDOWN_SEC - elapsed;
  }

  function attachLobbyCallbacks() {
    if (!root.BattleMP) return;
    root.BattleMP.setCallbacks({
      onRoomUpdate: (data) => {
        _roomData = data;
        if (data && data.status === 'playing' && isOnLobby()) {
          _inQueue = false;
          _queueStatusText = '';
          if (root.Router) root.Router.currentScreen = 'battle-arena';
          if (root.BattleArena) root.BattleArena.start(data);
          return;
        }
        refreshView();
      },
      onMatchStart: (data) => {
        _inQueue = false;
        _queueStatusText = '';
        _roomData = data;
        if (root.Router) root.Router.currentScreen = 'battle-arena';
        if (root.BattleArena) root.BattleArena.start(data);
      },
      onStatus: (msg) => {
        _queueStatusText = msg || '';
        refreshView();
      },
      onError: (msg) => {
        showToast(msg || 'Connection issue.', 'err');
      },
      onLeft: (msg) => {
        _roomData = null;
        if (msg) showToast(msg, 'info');
        refreshView();
      },
      onEvent: null
    });
  }

  function afterRender() {
    if (root.BattleWallet) {
      root.BattleWallet.connect();
      if (_unsubWallet) { _unsubWallet(); _unsubWallet = null; }
      _unsubWallet = root.BattleWallet.onChange(() => {
        refreshView();
      });
    }

    attachLobbyCallbacks();
    _roomData = root.BattleMP ? root.BattleMP.getRoomData() : null;

    if (!_cooldownTimer) {
      _cooldownTimer = setInterval(() => {
        if (!isOnLobby()) return;
        const snap = root.BattleWallet ? root.BattleWallet.getSnapshot() : null;
        const btn = document.getElementById('bl-watch-ad-btn');
        if (btn && snap && !_adBusy) {
          const wait = getAdCooldownRemaining(snap);
          const today = new Date().toISOString().slice(0, 10);
          const used = snap.diamondAdDate === today ? snap.diamondAdCount : 0;
          const label = document.getElementById('bl-ad-label');
          if (label) {
            if (used >= Catalog.DIAMOND_ECONOMY.AD_DAILY_MAX) {
              label.textContent = `MAXED (${used}/20)`;
            } else if (wait > 0) {
              label.textContent = `WAIT ${wait}s`;
            } else {
              label.textContent = 'WATCH AD +15 💎';
            }
          }
        }
      }, 1000);
    }

    // Verify live RTDB connection honestly (no fake online state)
    if (root.BattleMP) {
      _rtdbStatus = 'checking';
      root.BattleMP.checkConnection(4500).then((res) => {
        _rtdbStatus = res.ok ? 'online' : 'offline';
        _rtdbMsg = res.msg || '';
        refreshView();
      });
    }

    bindDynamicEvents();
  }

  function cleanup() {
    if (_unsubWallet) {
      _unsubWallet();
      _unsubWallet = null;
    }
    if (_cooldownTimer) {
      clearInterval(_cooldownTimer);
      _cooldownTimer = null;
    }
    if (_inQueue && root.BattleMP) {
      _inQueue = false;
      root.BattleMP.leaveQueue();
    }
  }

  function bindDynamicEvents() {
    const codeInput = document.getElementById('bl-room-code-input');
    if (codeInput) {
      codeInput.addEventListener('input', (e) => {
        const clean = String(e.target.value || '').replace(/\D/g, '').slice(0, 6);
        e.target.value = clean;
        _roomCodeInput = clean;
      });
    }
  }

  function renderCharacterSvg(outfit, weapon, gunSkin, glooSkin) {
    const aura = outfit.aura
      ? `<circle cx="105" cy="96" r="58" fill="${outfit.aura}" />`
      : '';
    const cape = outfit.cape
      ? `<path d="M90 88 L56 154 L94 146 Z" fill="${outfit.cape}" opacity="0.92" />`
      : '';
    const gunBody = gunSkin.body || weapon.color;
    const gunGlow = gunSkin.glow || weapon.accent;
    const gunLen = Math.min(72, Math.max(40, weapon.length * 1.55));
    const showEmote = _previewEmoteId && (Date.now() - _previewEmoteAt < 2800);
    const emoteObj = showEmote ? Catalog.getEmote(_previewEmoteId) : null;
    const showVoice = _previewVoiceText && (Date.now() - _previewVoiceAt < 3000);

    return `
      <svg viewBox="0 0 220 185" class="w-full h-[156px] max-w-[230px] mx-auto overflow-visible" aria-label="Character Loadout Preview">
        <defs>
          <radialGradient id="bl-floor" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="${outfit.trim}" stop-opacity="0.45"/>
            <stop offset="100%" stop-color="${outfit.trim}" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <!-- Pedestal Glow -->
        <ellipse cx="105" cy="164" rx="68" ry="14" fill="url(#bl-floor)" />
        <ellipse cx="105" cy="164" rx="46" ry="7" fill="none" stroke="${outfit.trim}" stroke-opacity="0.65" stroke-width="1.5" />

        ${aura}
        <!-- Gloo Wall Skin Shield Preview -->
        <g transform="translate(162, 54)">
          <rect x="0" y="0" width="34" height="96" rx="8" fill="${glooSkin.fill}" stroke="${glooSkin.stroke}" stroke-width="2" />
          <line x1="17" y1="8" x2="17" y2="88" stroke="${glooSkin.glow}" stroke-width="2" stroke-opacity="0.7" />
          <line x1="5" y1="30" x2="29" y2="30" stroke="${glooSkin.glow}" stroke-width="1.4" stroke-opacity="0.55" />
          <line x1="5" y1="66" x2="29" y2="66" stroke="${glooSkin.glow}" stroke-width="1.4" stroke-opacity="0.55" />
          <text x="17" y="110" text-anchor="middle" fill="#CBD5E1" font-size="8" font-weight="700">GLOO</text>
        </g>

        <!-- Jetpack behind torso -->
        <rect x="68" y="84" width="16" height="44" rx="5" fill="#1E293B" stroke="${outfit.jetFlame}" stroke-width="1.5" />
        <polygon points="71,128 81,128 76,144" fill="${outfit.jetFlame}" opacity="0.85" />

        ${cape}

        <!-- Legs -->
        <rect x="86" y="130" width="14" height="30" rx="5" fill="${outfit.helmet}" stroke="${outfit.trim}" stroke-width="1.3" />
        <rect x="108" y="130" width="14" height="30" rx="5" fill="${outfit.helmet}" stroke="${outfit.trim}" stroke-width="1.3" />

        <!-- Torso / Outfit -->
        <rect x="82" y="80" width="44" height="56" rx="12" fill="${outfit.suit}" stroke="${outfit.trim}" stroke-width="2.2" />
        <rect x="92" y="92" width="24" height="10" rx="3" fill="${outfit.trim}" opacity="0.85" />

        <!-- Helmet & Glowing Visor -->
        <circle cx="104" cy="58" r="22" fill="${outfit.helmet}" stroke="${outfit.trim}" stroke-width="2.2" />
        <rect x="96" y="51" width="24" height="10" rx="4" fill="${outfit.visor}" />
        <rect x="100" y="53" width="10" height="3" rx="1.5" fill="#FFFFFF" opacity="0.7" />

        <!-- Equipped Weapon + Gun Skin -->
        <g transform="translate(102, 102)">
          <rect x="0" y="-6" width="${gunLen}" height="12" rx="3" fill="${gunBody}" stroke="${gunGlow}" stroke-width="1.8" />
          <rect x="6" y="5" width="10" height="10" rx="2" fill="#0F172A" />
          <rect x="${gunLen - 8}" y="-3" width="8" height="6" rx="1.5" fill="${gunGlow}" />
        </g>

        ${emoteObj ? `
          <g transform="translate(104, 18)">
            <circle cx="0" cy="0" r="17" fill="#0F172A" stroke="${emoteObj.color}" stroke-width="2" />
            <text x="0" y="6" text-anchor="middle" font-size="18">${emoteObj.icon}</text>
          </g>
        ` : ''}

        ${showVoice ? `
          <g transform="translate(104, -4)">
            <rect x="-56" y="-12" width="112" height="22" rx="11" fill="#FFFFFF" />
            <text x="0" y="3" text-anchor="middle" fill="#0F172A" font-size="10" font-weight="800">${esc(_previewVoiceText)}</text>
          </g>
        ` : ''}
      </svg>
    `;
  }

  function renderStatBar(label, val, colorClass) {
    const pct = Math.max(0, Math.min(100, Number(val) || 0));
    return `
      <div class="flex items-center gap-1.5 text-[9px]">
        <span class="w-8 font-bold text-slate-400 uppercase">${label}</span>
        <div class="flex-1 h-1.5 rounded-full bg-white/10 overflow-hidden">
          <div class="h-full rounded-full ${colorClass}" style="width:${pct}%"></div>
        </div>
        <span class="w-5 text-right font-mono text-slate-300">${pct}</span>
      </div>
    `;
  }

  function renderActionBtn(item, unlocked, equipped, color = 'cyan') {
    if (equipped) {
      return `<button disabled class="w-full py-1.5 rounded-xl text-[10px] font-display font-black bg-emerald-500/20 border border-emerald-400/50 text-emerald-300">✓ EQUIPPED</button>`;
    }
    if (unlocked || item.free) {
      return `<button onclick="BattleLobby.equip('${esc(item.id)}')" class="btn-3d w-full py-1.5 rounded-xl text-[10px] font-display font-black bg-white/10 border border-cyan-400/50 text-cyan-200 hover:bg-cyan-500/20">EQUIP</button>`;
    }
    const accent = color === 'pink'
      ? 'from-fuchsia-500 to-pink-600 border-pink-300/60'
      : 'from-cyan-500 to-blue-600 border-cyan-200/60';
    return `<button onclick="BattleLobby.buy('${esc(item.id)}')" class="btn-3d w-full py-1.5 rounded-xl text-[10px] font-display font-black bg-gradient-to-r ${accent} border text-white">💎 ${item.price}</button>`;
  }

  function renderArmoryTab(snap) {
    const unlockedSet = new Set(snap.unlockedItems || []);
    const eq = snap.equipped || Catalog.DEFAULT_EQUIPPED;

    if (_activeTab === 'weapons') {
      return `
        <div class="space-y-3">
          <div class="grid grid-cols-1 gap-2">
            ${Catalog.WEAPONS.map((w) => {
              const isOwned = w.free || unlockedSet.has(w.id);
              const isEq = eq.weapon === w.id;
              return `
                <div class="glass-card rounded-2xl p-3 border ${isEq ? 'border-cyan-400/80 bg-cyan-500/10' : 'border-white/10'}">
                  <div class="flex items-start justify-between gap-2">
                    <div>
                      <div class="flex items-center gap-1.5">
                        <span class="font-display font-black text-xs text-white">${esc(w.name)}</span>
                        <span class="px-1.5 py-0.5 rounded-md text-[8px] font-black uppercase ${w.free ? 'bg-slate-600/60 text-slate-200' : 'bg-amber-500/25 text-amber-300'}">${esc(w.tier)}</span>
                      </div>
                      <div class="text-[10px] text-slate-400 mt-0.5">Mag ${w.magSize} • ${(w.reloadMs / 1000).toFixed(1)}s reload</div>
                    </div>
                    <div class="w-24 shrink-0">${renderActionBtn(w, isOwned, isEq)}</div>
                  </div>
                  <div class="grid grid-cols-2 gap-x-3 gap-y-1 mt-2">
                    ${renderStatBar('DMG', w.stats.dmg, 'bg-gradient-to-r from-rose-500 to-amber-400')}
                    ${renderStatBar('RATE', w.stats.rate, 'bg-gradient-to-r from-cyan-400 to-sky-500')}
                    ${renderStatBar('RNG', w.stats.rng, 'bg-gradient-to-r from-emerald-400 to-teal-400')}
                    ${renderStatBar('RLD', w.stats.rld, 'bg-gradient-to-r from-violet-400 to-fuchsia-400')}
                  </div>
                </div>
              `;
            }).join('')}
          </div>

          <div class="pt-1">
            <h4 class="font-display font-bold text-[10px] text-amber-300 uppercase tracking-wider mb-2">✨ Gun Skins</h4>
            <div class="grid grid-cols-2 gap-2">
              ${Catalog.GUN_SKINS.map((s) => {
                const isOwned = s.free || unlockedSet.has(s.id);
                const isEq = eq.weaponSkin === s.id;
                return `
                  <div class="glass-card rounded-2xl p-2.5 border ${isEq ? 'border-amber-400/80' : 'border-white/10'} flex flex-col gap-2">
                    <div class="h-8 rounded-xl flex items-center justify-center border border-white/15" style="background:linear-gradient(90deg, #0F172A, ${s.body || '#475569'}, ${s.glow || '#94A3B8'})">
                      <span class="text-[9px] font-display font-black text-white drop-shadow">SKIN</span>
                    </div>
                    <div class="text-[11px] font-bold text-white truncate">${esc(s.name)}</div>
                    ${renderActionBtn(s, isOwned, isEq, 'pink')}
                  </div>
                `;
              }).join('')}
            </div>
          </div>
        </div>
      `;
    }

    if (_activeTab === 'outfits') {
      return `
        <div class="grid grid-cols-2 gap-2.5">
          ${Catalog.OUTFITS.map((o) => {
            const isOwned = o.free || unlockedSet.has(o.id);
            const isEq = eq.outfit === o.id;
            return `
              <div class="glass-card rounded-2xl p-3 border ${isEq ? 'border-cyan-400/80 bg-cyan-500/10' : 'border-white/10'} flex flex-col items-center gap-2">
                <div class="w-full h-16 rounded-xl flex items-center justify-center border border-white/10" style="background:radial-gradient(circle, ${o.aura || 'rgba(56,189,248,0.12)'}, #090418)">
                  <svg viewBox="0 0 60 60" class="w-12 h-12">
                    <rect x="17" y="24" width="26" height="28" rx="7" fill="${o.suit}" stroke="${o.trim}" stroke-width="2" />
                    <circle cx="30" cy="17" r="11" fill="${o.helmet}" stroke="${o.trim}" stroke-width="2" />
                    <rect x="24" y="13" width="14" height="5" rx="2" fill="${o.visor}" />
                  </svg>
                </div>
                <div class="text-center">
                  <div class="text-[11px] font-display font-black text-white">${esc(o.name)}</div>
                  <div class="text-[9px] uppercase font-bold text-cyan-300">${esc(o.tier)}</div>
                </div>
                ${renderActionBtn(o, isOwned, isEq)}
              </div>
            `;
          }).join('')}
        </div>
      `;
    }

    if (_activeTab === 'gloo') {
      return `
        <div class="grid grid-cols-1 gap-2.5">
          ${Catalog.GLOO_SKINS.map((g) => {
            const isOwned = g.free || unlockedSet.has(g.id);
            const isEq = eq.glooSkin === g.id;
            return `
              <div class="glass-card rounded-2xl p-3 border ${isEq ? 'border-cyan-400/80 bg-cyan-500/10' : 'border-white/10'} flex items-center gap-3">
                <div class="w-16 h-16 rounded-xl shrink-0 border-2 flex items-center justify-center font-display font-black text-[9px] text-white" style="background:${g.fill}; border-color:${g.stroke}; box-shadow:0 0 16px ${g.glow}66;">
                  ${g.hp} HP
                </div>
                <div class="flex-1 min-w-0">
                  <div class="font-display font-black text-xs text-white truncate">${esc(g.name)}</div>
                  <div class="text-[10px] text-slate-300 mt-0.5">${esc(g.tier)} • Destructible Cover</div>
                  <div class="mt-2 max-w-[140px]">${renderActionBtn(g, isOwned, isEq)}</div>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      `;
    }

    // Emotes & Voice Dialogues
    return `
      <div class="space-y-3">
        <div>
          <h4 class="font-display font-bold text-[10px] text-fuchsia-300 uppercase tracking-wider mb-2">🎭 Victory Emotes</h4>
          <div class="grid grid-cols-2 gap-2">
            ${Catalog.EMOTES.map((em) => {
              const isOwned = em.free || unlockedSet.has(em.id);
              const isEq = eq.emote === em.id;
              return `
                <div class="glass-card rounded-2xl p-2.5 border ${isEq ? 'border-fuchsia-400/80' : 'border-white/10'} flex flex-col gap-1.5">
                  <button onclick="BattleLobby.previewEmote('${esc(em.id)}')" class="h-12 rounded-xl bg-white/5 hover:bg-white/10 flex items-center justify-center text-2xl transition-transform active:scale-90" title="Tap to preview">
                    ${em.icon}
                  </button>
                  <div class="text-[10px] font-bold text-white text-center truncate">${esc(em.name)}</div>
                  ${renderActionBtn(em, isOwned, isEq, 'pink')}
                </div>
              `;
            }).join('')}
          </div>
        </div>

        <div>
          <h4 class="font-display font-bold text-[10px] text-cyan-300 uppercase tracking-wider mb-2">🎙️ Quick-Chat Voice Lines</h4>
          <div class="space-y-2">
            ${Catalog.VOICE_LINES.map((v) => {
              const isOwned = v.free || unlockedSet.has(v.id);
              const isEq = eq.voice === v.id;
              return `
                <div class="glass-card rounded-2xl p-2.5 border ${isEq ? 'border-cyan-400/80' : 'border-white/10'} flex items-center gap-2">
                  <button onclick="BattleLobby.previewVoice('${esc(v.id)}')" class="w-9 h-9 rounded-xl bg-cyan-500/20 border border-cyan-400/40 flex items-center justify-center text-base shrink-0 active:scale-90" title="Play voice preview">
                    ${v.icon}
                  </button>
                  <div class="flex-1 min-w-0">
                    <div class="text-xs font-bold text-white truncate">"${esc(v.text)}"</div>
                    <div class="text-[9px] text-slate-400">Tap icon to preview audio</div>
                  </div>
                  <div class="w-24 shrink-0">${renderActionBtn(v, isOwned, isEq)}</div>
                </div>
              `;
            }).join('')}
          </div>
        </div>
      </div>
    `;
  }

  function renderWaitingRoom(room) {
    const uid = getMyUid();
    const isHost = room.hostUid === uid;
    const mode = Catalog.BATTLE_MODES[room.mode] || Catalog.BATTLE_MODES['1v1'];
    const players = Object.values(room.players || {});
    const teamA = players.filter((p) => p && p.team === 'A');
    const teamB = players.filter((p) => p && p.team === 'B');
    const me = room.players && room.players[uid];
    const allReady = players.length >= 2 && players.every((p) => p && p.ready);

    const renderTeamList = (list, label, color) => `
      <div class="rounded-2xl p-2.5 bg-white/5 border ${color === 'A' ? 'border-cyan-400/40' : 'border-pink-400/40'}">
        <div class="text-[9px] font-display font-black uppercase tracking-wider mb-1.5 ${color === 'A' ? 'text-cyan-300' : 'text-pink-300'}">${label} (${list.length}/${mode.teamSize})</div>
        <div class="space-y-1.5">
          ${Array.from({ length: mode.teamSize }).map((_, idx) => {
            const p = list[idx];
            if (!p) {
              return `<div class="px-2 py-1.5 rounded-lg border border-dashed border-white/15 text-[10px] text-slate-500 text-center">Waiting for player...</div>`;
            }
            return `
              <div class="px-2 py-1.5 rounded-lg bg-[#0B0620] border border-white/10 flex items-center justify-between gap-1">
                <span class="text-[10px] font-bold text-white truncate">${p.uid === room.hostUid ? '👑 ' : ''}${esc(p.name)}</span>
                <span class="text-[8px] font-display font-black px-1.5 py-0.5 rounded ${p.ready ? 'bg-emerald-500/25 text-emerald-300' : 'bg-amber-500/20 text-amber-300'}">${p.ready ? 'READY' : 'WAIT'}</span>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;

    return `
      <div class="space-y-3">
        <div class="flex items-center justify-between gap-2">
          <div>
            <div class="text-[9px] uppercase font-bold text-slate-400">6-Digit Custom Room Code</div>
            <div class="font-display font-black text-2xl tracking-[0.2em] text-amber-300">${esc(room.id)}</div>
          </div>
          <button onclick="BattleLobby.copyCode('${esc(room.id)}')" class="btn-3d px-3 py-2 rounded-xl bg-amber-400/20 border border-amber-400/60 text-[10px] font-display font-black text-amber-200">
            COPY
          </button>
        </div>

        <div class="grid grid-cols-2 gap-2">
          ${renderTeamList(teamA, 'Team A', 'A')}
          ${renderTeamList(teamB, 'Team B', 'B')}
        </div>

        ${isHost ? `
          <div class="grid grid-cols-2 gap-2">
            <select onchange="BattleLobby.changeHostMode(this.value)" class="bg-[#0B0620] border border-white/20 rounded-xl px-2.5 py-2 text-[11px] font-bold text-cyan-200">
              ${Object.values(Catalog.BATTLE_MODES).map((m) => `<option value="${m.id}" ${room.mode === m.id ? 'selected' : ''}>${m.label}</option>`).join('')}
            </select>
            <select onchange="BattleLobby.changeHostDuration(this.value)" class="bg-[#0B0620] border border-white/20 rounded-xl px-2.5 py-2 text-[11px] font-bold text-amber-200">
              <option value="180" ${Number(room.duration) === 180 ? 'selected' : ''}>3 Minutes</option>
              <option value="240" ${Number(room.duration) === 240 ? 'selected' : ''}>4 Minutes</option>
              <option value="300" ${Number(room.duration) === 300 ? 'selected' : ''}>5 Minutes</option>
            </select>
          </div>
        ` : `<div class="text-[10px] text-center text-slate-300">${esc(mode.label)} • ${Math.round((room.duration || 180) / 60)} min match • Host controls start</div>`}

        <div class="grid grid-cols-2 gap-2">
          <button onclick="BattleLobby.toggleReady()" class="btn-3d py-2.5 rounded-xl font-display font-black text-xs border ${me && me.ready ? 'bg-amber-500/20 border-amber-400/70 text-amber-200' : 'bg-emerald-500/25 border-emerald-400/70 text-emerald-200'}">
            ${me && me.ready ? 'CANCEL READY' : '✓ READY'}
          </button>
          ${isHost ? `
            <button onclick="BattleLobby.startMatch()" class="btn-3d py-2.5 rounded-xl font-display font-black text-xs ${allReady ? 'bg-gradient-to-r from-cyan-500 to-fuchsia-500 text-white' : 'bg-white/10 text-slate-400 border border-white/15'}">
              START MATCH
            </button>
          ` : `
            <button onclick="BattleLobby.leaveRoom()" class="btn-3d py-2.5 rounded-xl font-display font-black text-xs bg-rose-500/20 border border-rose-400/60 text-rose-200">
              LEAVE ROOM
            </button>
          `}
        </div>
        ${isHost ? `<button onclick="BattleLobby.leaveRoom()" class="w-full py-1.5 text-[10px] font-bold text-rose-300 underline">Leave & Close Room</button>` : ''}
      </div>
    `;
  }

  function renderMultiplayerPanel() {
    if (_roomData) {
      return `
        <section class="glass-card rounded-3xl p-3.5 border border-cyan-400/50 bg-[#120A2C]/90">
          ${renderWaitingRoom(_roomData)}
        </section>
      `;
    }

    const offlineNotice = _rtdbStatus === 'offline' ? `
      <div class="rounded-xl p-2.5 bg-amber-500/15 border border-amber-400/50 text-[10px] text-amber-200">
        <b>Multiplayer Setup:</b> ${esc(_rtdbMsg || 'Enable Firebase Realtime Database in Console (brain-challenge-subha-77) to activate live player rooms.')}
      </div>
    ` : '';

    return `
      <section class="glass-card rounded-3xl p-3.5 border border-cyan-400/40 bg-gradient-to-br from-[#140B36] to-[#0B0620] space-y-3">
        <div class="flex items-center justify-between gap-2">
          <h3 class="font-display font-black text-xs text-white tracking-wider">⚡ 100% REAL-PLAYER ARENA</h3>
          <span class="px-2 py-0.5 rounded-full text-[8px] font-display font-black uppercase ${
            _rtdbStatus === 'online'
              ? 'bg-emerald-500/20 border border-emerald-400/50 text-emerald-300'
              : _rtdbStatus === 'offline'
                ? 'bg-amber-500/20 border border-amber-400/50 text-amber-300'
                : 'bg-white/10 text-slate-300'
          }">${_rtdbStatus === 'online' ? '● LIVE' : _rtdbStatus === 'offline' ? 'SETUP NEEDED' : 'CHECKING...'}</span>
        </div>

        ${offlineNotice}

        <!-- Mode Selector -->
        <div class="grid grid-cols-3 gap-1.5">
          ${Object.values(Catalog.BATTLE_MODES).map((m) => `
            <button onclick="BattleLobby.selectMode('${m.id}')" class="btn-3d py-2 rounded-xl text-[10px] font-display font-black border ${
              _selectedMode === m.id
                ? 'bg-gradient-to-b from-cyan-500/35 to-blue-600/35 border-cyan-300 text-cyan-100'
                : 'bg-white/5 border-white/10 text-slate-300'
            }">
              <div>${esc(m.id.toUpperCase())}</div>
              <div class="text-[8px] font-sans font-semibold opacity-80">${m.maxPlayers} Real</div>
            </button>
          `).join('')}
        </div>

        ${_inQueue ? `
          <div class="rounded-2xl p-3 bg-cyan-500/15 border border-cyan-400/50 text-center space-y-2">
            <div class="text-xs font-display font-black text-cyan-200 animate-pulse">${esc(_queueStatusText || 'Searching real players...')}</div>
            <button onclick="BattleLobby.cancelQueue()" class="btn-3d px-4 py-1.5 rounded-xl bg-rose-500/25 border border-rose-400/60 text-[10px] font-display font-black text-rose-200">
              CANCEL QUEUE
            </button>
          </div>
        ` : `
          <button onclick="BattleLobby.quickMatch()" class="btn-3d w-full py-3 rounded-2xl bg-gradient-to-r from-cyan-500 via-sky-500 to-fuchsia-500 font-display font-black text-xs tracking-widest text-white shadow-lg">
            🚀 QUICK MATCH (${esc(_selectedMode.toUpperCase())} • NO BOTS)
          </button>

          <div class="pt-1 border-t border-white/10 space-y-2">
            <div class="flex items-center gap-2">
              <select onchange="BattleLobby.selectDuration(this.value)" class="bg-[#0B0620] border border-white/20 rounded-xl px-2 py-2 text-[10px] font-bold text-amber-200">
                <option value="180" ${_selectedDuration === 180 ? 'selected' : ''}>3 min</option>
                <option value="240" ${_selectedDuration === 240 ? 'selected' : ''}>4 min</option>
                <option value="300" ${_selectedDuration === 300 ? 'selected' : ''}>5 min</option>
              </select>
              <button onclick="BattleLobby.createRoom()" class="btn-3d flex-1 py-2 rounded-xl bg-fuchsia-500/25 border border-fuchsia-400/60 font-display font-black text-[10px] text-fuchsia-200">
                + CREATE CUSTOM ROOM
              </button>
            </div>
            <div class="flex items-center gap-2">
              <input id="bl-room-code-input" type="text" inputmode="numeric" maxlength="6" placeholder="6-digit Room Code" value="${esc(_roomCodeInput)}" class="flex-1 bg-[#0B0620] border border-white/20 rounded-xl px-3 py-2 text-xs font-mono font-bold text-white tracking-widest placeholder:tracking-normal placeholder:font-sans placeholder:text-slate-500" />
              <button onclick="BattleLobby.joinRoom()" class="btn-3d px-4 py-2 rounded-xl bg-amber-400 text-[#090418] font-display font-black text-[10px]">
                JOIN
              </button>
            </div>
          </div>
        `}
      </section>
    `;
  }

  function render() {
    const snap = root.BattleWallet ? root.BattleWallet.getSnapshot() : {
      coins: 0, diamonds: 0, diamondAdDate: '', diamondAdCount: 0, lastDiamondAdMs: 0,
      diamondStreakDays: 0, unlockedItems: Catalog.STARTER_UNLOCKED, equipped: Catalog.DEFAULT_EQUIPPED,
      matchWins: 0, matchKills: 0, rankPoints: 1000, isTampered: false
    };
    const today = new Date().toISOString().slice(0, 10);
    const adsToday = snap.diamondAdDate === today ? snap.diamondAdCount : 0;
    const waitSec = getAdCooldownRemaining(snap);
    const outfit = Catalog.getOutfit(snap.equipped.outfit);
    const weapon = Catalog.getWeapon(snap.equipped.weapon);
    const gunSkin = Catalog.getGunSkin(snap.equipped.weaponSkin);
    const glooSkin = Catalog.getGlooSkin(snap.equipped.glooSkin);

    const adLabel = adsToday >= Catalog.DIAMOND_ECONOMY.AD_DAILY_MAX
      ? `MAXED (${adsToday}/20)`
      : waitSec > 0
        ? `WAIT ${waitSec}s`
        : 'WATCH AD +15 💎';

    const tabs = [
      { id: 'weapons', label: 'Weapons' },
      { id: 'outfits', label: 'Outfits' },
      { id: 'gloo', label: 'Gloo' },
      { id: 'social', label: 'Emotes' }
    ];

    return `
      <div class="flex-1 flex flex-col overflow-hidden bg-gradient-to-b from-[#090418] via-[#110829] to-[#090418] screen-transition">
        <!-- Top Bar -->
        <header class="px-3 pt-3 pb-2 shrink-0 space-y-2 border-b border-white/10 bg-[#090418]/90">
          <div class="flex items-center justify-between gap-2">
            <button onclick="BattleLobby.exitToHome()" class="btn-3d w-9 h-9 rounded-xl glass-card border-white/20 flex items-center justify-center text-white text-sm font-black shrink-0" aria-label="Back to Home">
              ←
            </button>
            <div class="flex items-center gap-1.5 min-w-0">
              <div class="px-2.5 py-1 rounded-full bg-amber-500/15 border border-amber-400/40 flex items-center gap-1" title="Quiz Coins (existing wallet)">
                <span class="text-xs">🪙</span>
                <span class="font-display font-bold text-[11px] text-amber-300">${Number(snap.coins || 0).toLocaleString()}</span>
              </div>
              <div class="px-2.5 py-1 rounded-full bg-cyan-500/20 border border-cyan-300/60 flex items-center gap-1 shadow-[0_0_12px_rgba(0,240,255,0.28)]" title="Battle Arena Diamonds">
                <span class="text-xs">💎</span>
                <span class="font-display font-black text-[11px] text-cyan-200">${Number(snap.diamonds || 0).toLocaleString()}</span>
              </div>
            </div>
          </div>

          <!-- Policy-safe AdMob Rewarded Ad Bar (Diamonds Only) -->
          <div class="flex items-center gap-2">
            <button id="bl-watch-ad-btn" onclick="BattleLobby.watchDiamondAd()" class="btn-3d flex-1 py-2 px-3 rounded-xl bg-gradient-to-r from-cyan-500 to-emerald-500 border border-cyan-200/70 shadow-[0_0_16px_rgba(0,240,255,0.35)] flex items-center justify-center gap-1.5">
              <span class="text-xs">🎬</span>
              <span id="bl-ad-label" class="font-display font-black text-[10px] tracking-wider text-[#06131E]">${adLabel}</span>
            </button>
            <div class="px-2.5 py-1.5 rounded-xl bg-white/5 border border-white/15 text-center shrink-0">
              <div class="text-[8px] font-bold text-slate-400 uppercase leading-none">Day ${snap.diamondStreakDays || 0} Streak</div>
              <div class="text-[10px] font-display font-black text-cyan-300 leading-tight mt-0.5">${adsToday}/${Catalog.DIAMOND_ECONOMY.AD_DAILY_MAX}</div>
            </div>
          </div>
        </header>

        <!-- Scrollable Body -->
        <div class="flex-1 overflow-y-auto no-scrollbar px-3 py-3 space-y-3 pb-6">
          <div id="bl-toast" class="${_toast ? '' : 'hidden'}">${_toast ? esc(_toast.msg) : ''}</div>

          ${snap.isTampered ? `
            <div class="rounded-2xl p-2.5 bg-rose-500/20 border border-rose-400/60 text-[10px] font-bold text-rose-200 text-center">
              Integrity protection active: please restart the app before joining ranked matches.
            </div>
          ` : ''}

          <!-- Live Character Preview -->
          <section class="glass-card rounded-3xl p-3 border border-fuchsia-400/35 bg-gradient-to-br from-[#1C0D42] via-[#100729] to-[#0A192F]">
            <div class="flex items-center justify-between mb-1">
              <span class="px-2 py-0.5 rounded-md bg-fuchsia-500/20 border border-fuchsia-400/40 text-[9px] font-display font-black text-fuchsia-200">
                ${esc(outfit.name)}
              </span>
              <span class="text-[9px] font-display font-bold text-amber-300">
                🏆 ${snap.rankPoints} RP • ${snap.matchWins}W / ${snap.matchKills}K
              </span>
            </div>

            ${renderCharacterSvg(outfit, weapon, gunSkin, glooSkin)}

            <div class="flex items-center justify-between gap-2 mt-1">
              <div class="text-[9px] text-slate-300 truncate">
                <b class="text-cyan-300">${esc(weapon.name)}</b> • ${esc(gunSkin.name)}
              </div>
              <div class="flex items-center gap-1.5 shrink-0">
                <button onclick="BattleLobby.previewEmote('${esc(snap.equipped.emote)}')" class="px-2 py-1 rounded-lg bg-white/10 border border-white/15 text-[9px] font-bold text-white active:scale-90">
                  ${Catalog.getEmote(snap.equipped.emote).icon} Emote
                </button>
                <button onclick="BattleLobby.previewVoice('${esc(snap.equipped.voice)}')" class="px-2 py-1 rounded-lg bg-cyan-500/20 border border-cyan-400/40 text-[9px] font-bold text-cyan-200 active:scale-90">
                  🔊 Voice
                </button>
              </div>
            </div>
          </section>

          <!-- Real-Player Multiplayer Controls -->
          ${renderMultiplayerPanel()}

          <!-- Armory & Diamond Store -->
          <section class="space-y-2.5">
            <div class="flex items-center justify-between">
              <h3 class="font-display font-black text-xs text-white tracking-wider">🛒 ARMORY & DIAMOND STORE</h3>
              <span class="text-[9px] font-bold text-cyan-300">Cosmetics & Arena Gear</span>
            </div>

            <div class="grid grid-cols-4 gap-1.5">
              ${tabs.map((tab) => `
                <button onclick="BattleLobby.switchTab('${tab.id}')" class="btn-3d py-2 rounded-xl text-[10px] font-display font-black border ${
                  _activeTab === tab.id
                    ? 'bg-gradient-to-b from-fuchsia-500/40 to-purple-700/40 border-fuchsia-300 text-white'
                    : 'bg-white/5 border-white/10 text-slate-400'
                }">
                  ${tab.label}
                </button>
              `).join('')}
            </div>

            ${renderArmoryTab(snap)}
          </section>
        </div>
      </div>
    `;
  }

  const BattleLobby = {
    render,
    afterRender,
    cleanup,

    exitToHome() {
      if (root.SoundManager) root.SoundManager.click();
      cleanup();
      if (_roomData && root.BattleMP) {
        root.BattleMP.leaveRoom();
        _roomData = null;
      }
      if (root.Router) root.Router.navigate('home', {}, true);
    },

    switchTab(tabId) {
      if (root.SoundManager) root.SoundManager.click();
      _activeTab = tabId;
      refreshView();
    },

    selectMode(modeId) {
      if (root.SoundManager) root.SoundManager.click();
      if (Catalog.BATTLE_MODES[modeId]) {
        _selectedMode = modeId;
        _selectedDuration = Catalog.BATTLE_MODES[modeId].defaultDuration;
      }
      refreshView();
    },

    selectDuration(sec) {
      _selectedDuration = Math.max(120, Math.min(480, Number(sec) || 180));
    },

    previewEmote(emoteId) {
      _previewEmoteId = emoteId;
      _previewEmoteAt = Date.now();
      if (root.BattleAudio) root.BattleAudio.pickup();
      refreshView();
      setTimeout(() => {
        if (Date.now() - _previewEmoteAt >= 2700) refreshView();
      }, 2850);
    },

    previewVoice(voiceId) {
      const v = Catalog.getVoiceLine(voiceId);
      _previewVoiceText = v.text;
      _previewVoiceAt = Date.now();
      if (root.BattleAudio) root.BattleAudio.speakDialogue(v);
      refreshView();
      setTimeout(() => {
        if (Date.now() - _previewVoiceAt >= 2900) refreshView();
      }, 3050);
    },

    async watchDiamondAd() {
      if (_adBusy || !root.BattleWallet) return;
      _adBusy = true;
      const lbl = document.getElementById('bl-ad-label');
      if (lbl) lbl.textContent = 'LOADING AD...';
      try {
        const res = await root.BattleWallet.watchAdForDiamonds();
        showToast(res.msg, res.ok ? 'ok' : 'err');
      } finally {
        _adBusy = false;
        refreshView();
      }
    },

    async buy(itemId) {
      if (_buyBusy || !root.BattleWallet) return;
      _buyBusy = true;
      try {
        const res = await root.BattleWallet.purchaseItem(itemId);
        showToast(res.msg, res.ok ? 'ok' : 'err');
      } finally {
        _buyBusy = false;
        refreshView();
      }
    },

    async equip(itemId) {
      if (!root.BattleWallet) return;
      const res = await root.BattleWallet.equipItem(itemId);
      showToast(res.msg, res.ok ? 'ok' : 'err');
      refreshView();
    },

    async quickMatch() {
      if (!root.BattleMP) return;
      if (root.BattleAudio) root.BattleAudio.unlock();
      _inQueue = true;
      _queueStatusText = 'Connecting to matchmaking...';
      refreshView();
      const res = await root.BattleMP.joinQuickMatch(_selectedMode);
      if (!res.ok) {
        _inQueue = false;
        _queueStatusText = '';
        showToast(res.msg, 'err');
        refreshView();
      }
    },

    async cancelQueue() {
      _inQueue = false;
      _queueStatusText = '';
      if (root.BattleMP) await root.BattleMP.leaveQueue();
      refreshView();
    },

    async createRoom() {
      if (!root.BattleMP) return;
      if (root.BattleAudio) root.BattleAudio.unlock();
      const res = await root.BattleMP.createCustomRoom(_selectedMode, _selectedDuration);
      if (!res.ok) {
        showToast(res.msg, 'err');
      } else {
        showToast(`Room ${res.roomId} created! Share the 6-digit code with friends.`, 'ok');
      }
      refreshView();
    },

    async joinRoom() {
      if (!root.BattleMP) return;
      if (root.BattleAudio) root.BattleAudio.unlock();
      const res = await root.BattleMP.joinCustomRoom(_roomCodeInput);
      if (!res.ok) {
        showToast(res.msg, 'err');
      } else {
        showToast(`Joined Room ${res.roomId}!`, 'ok');
      }
      refreshView();
    },

    async toggleReady() {
      if (root.BattleMP) await root.BattleMP.toggleReady();
    },

    async changeHostMode(modeId) {
      if (root.BattleMP) await root.BattleMP.updateHostSettings({ mode: modeId });
    },

    async changeHostDuration(sec) {
      if (root.BattleMP) await root.BattleMP.updateHostSettings({ duration: Number(sec) });
    },

    async startMatch() {
      if (!root.BattleMP) return;
      const res = await root.BattleMP.startCustomMatch();
      if (!res.ok) showToast(res.msg, 'err');
    },

    async leaveRoom() {
      if (root.BattleMP) await root.BattleMP.leaveRoom();
      _roomData = null;
      refreshView();
    },

    copyCode(code) {
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(code).then(() => {
            showToast(`Copied room code ${code}!`, 'ok');
          }).catch(() => {
            showToast(`Room code: ${code}`, 'info');
          });
        } else {
          showToast(`Room code: ${code}`, 'info');
        }
      } catch (e) {
        showToast(`Room code: ${code}`, 'info');
      }
    }
  };

  root.BattleLobby = BattleLobby;
})(window);
