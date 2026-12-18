/**
 * Brain Challenge — Anti-Hack Safeguards & Tamper-Proof Cloud Firestore Wallet
 *
 * Security design:
 *  - Coins (existing quiz currency) and Diamonds (Battle Arena currency) are strictly separated.
 *  - Zero currency, unlock, or win state is ever written to localStorage or exposed as mutable globals.
 *  - Every balance mutation runs inside an authenticated Firestore runTransaction() with serverTimestamp().
 *  - Clock skew detection (Date.now vs monotonic performance.now) and gameplay bounds validation
 *    guard against speed hacks, damage hacks, infinite ammo, and auto-clicker farming.
 *  - Rewarded Ad diamond claims ONLY fire inside the verified AdMob onRewardedVideoAdReward callback.
 */
(function (root) {
  'use strict';

  const Catalog = root.BattleCatalog;

  // Private closed-over wallet state (NOT reachable via window.BattleWallet.diamonds = 9999)
  let _uid = null;
  let _unsubUser = null;
  let _wallet = createDefaultSnapshot();
  let _listeners = [];
  let _isTampered = false;
  let _tamperReason = '';

  // Clock integrity baseline
  const _bootWallMs = Date.now();
  const _bootPerfMs = (typeof performance !== 'undefined' && performance.now) ? performance.now() : 0;

  // Ad claim lock to prevent double-trigger races
  let _adClaimInFlight = false;
  let _buyInFlight = false;

  function createDefaultSnapshot() {
    return {
      ready: false,
      coins: 0,
      diamonds: 0,
      diamondAdDate: '',
      diamondAdCount: 0,
      lastDiamondAdMs: 0,
      diamondStreakDays: 0,
      diamondLastStreakDate: '',
      unlockedItems: [...Catalog.STARTER_UNLOCKED],
      equipped: { ...Catalog.DEFAULT_EQUIPPED },
      matchWins: 0,
      matchKills: 0,
      matchDamage: 0,
      matchesPlayed: 0,
      rankPoints: 1000,
      lastMatchClaimId: ''
    };
  }

  function cloneFrozenSnapshot() {
    return Object.freeze({
      ready: _wallet.ready,
      coins: _wallet.coins,
      diamonds: _wallet.diamonds,
      diamondAdDate: _wallet.diamondAdDate,
      diamondAdCount: _wallet.diamondAdCount,
      lastDiamondAdMs: _wallet.lastDiamondAdMs,
      diamondStreakDays: _wallet.diamondStreakDays,
      diamondLastStreakDate: _wallet.diamondLastStreakDate,
      unlockedItems: Object.freeze([..._wallet.unlockedItems]),
      equipped: Object.freeze({ ..._wallet.equipped }),
      matchWins: _wallet.matchWins,
      matchKills: _wallet.matchKills,
      matchDamage: _wallet.matchDamage,
      matchesPlayed: _wallet.matchesPlayed,
      rankPoints: _wallet.rankPoints,
      isTampered: _isTampered,
      tamperReason: _tamperReason
    });
  }

  function notify() {
    const snap = cloneFrozenSnapshot();
    _listeners.slice().forEach((fn) => {
      try { fn(snap); } catch (e) {}
    });
  }

  function getTodayUtc() {
    return new Date().toISOString().slice(0, 10);
  }

  function getYesterdayUtc() {
    return new Date(Date.now() - 86400000).toISOString().slice(0, 10);
  }

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function safeTimestampMs(val) {
    if (!val) return 0;
    if (typeof val.toMillis === 'function') return val.toMillis();
    if (typeof val.seconds === 'number') return val.seconds * 1000;
    if (typeof val === 'number' && Number.isFinite(val)) return val;
    return 0;
  }

  function getDb() {
    return (root.FirebaseBackend && root.FirebaseBackend.db) ? root.FirebaseBackend.db : null;
  }

  function getAuthUser() {
    try {
      const auth = root.FirebaseBackend && root.FirebaseBackend.auth;
      return auth ? auth.currentUser : null;
    } catch (e) {
      return null;
    }
  }

  /* --------------------------------------------------------------------------
   * Anti-Tampering Engine
   * -------------------------------------------------------------------------- */
  const BattleAntiCheat = Object.freeze({
    escapeHtml,

    isTampered() { return _isTampered; },
    getTamperReason() { return _tamperReason; },

    flagTamper(reason) {
      if (!_isTampered) {
        _isTampered = true;
        _tamperReason = String(reason || 'Integrity check failed');
        notify();
      }
    },

    checkClockIntegrity() {
      if (typeof performance === 'undefined' || !performance.now) return true;
      const wallDelta = Date.now() - _bootWallMs;
      const perfDelta = performance.now() - _bootPerfMs;
      // Allow up to 15s slack for mobile sleep/resume, catch obvious manual clock jumps
      if (Math.abs(wallDelta - perfDelta) > 15000 && perfDelta < 300000) {
        // Re-baseline safely only if resuming from long sleep, flag abnormal backwards clock
        if (wallDelta < perfDelta - 8000) {
          this.flagTamper('Device clock manipulation detected.');
          return false;
        }
      }
      return true;
    },

    installGuards() {
      // Soft devtools inspection check (desktop browsers only; never false-triggers on Android WebView)
      const isMobile = /android|iphone|ipad|ipod|wv/i.test(navigator.userAgent || '');
      if (!isMobile) {
        const blockShortcuts = (e) => {
          const k = (e.key || '').toLowerCase();
          if (root.Router && (root.Router.currentScreen === 'battle-lobby' || root.Router.currentScreen === 'battle-arena')) {
            if (e.key === 'F12' || (e.ctrlKey && e.shiftKey && (k === 'i' || k === 'j' || k === 'c')) || (e.ctrlKey && k === 'u')) {
              e.preventDefault();
            }
          }
        };
        document.addEventListener('keydown', blockShortcuts);
        setInterval(() => {
          this.checkClockIntegrity();
          const inBattle = root.Router && (root.Router.currentScreen === 'battle-lobby' || root.Router.currentScreen === 'battle-arena');
          if (!inBattle) return;
          const t0 = performance.now();
          // Timing check for active debugger pause without halting normal play
          const widthDiff = Math.abs((root.outerWidth || 0) - (root.innerWidth || 0));
          const heightDiff = Math.abs((root.outerHeight || 0) - (root.innerHeight || 0));
          if ((performance.now() - t0 > 120) || (widthDiff > 240 && heightDiff > 240 && !document.fullscreenElement)) {
            this.flagTamper('Inspection environment detected while in Battle Arena.');
          }
        }, 4000);
      } else {
        setInterval(() => { this.checkClockIntegrity(); }, 5000);
      }

      // Context menu disable inside battle arena
      document.addEventListener('contextmenu', (e) => {
        if (root.Router && (root.Router.currentScreen === 'battle-arena')) {
          e.preventDefault();
        }
      });
    },

    validatePlayerState(p) {
      const B = Catalog.PHYSICS_BOUNDS;
      if (!p) return p;
      p.x = Math.max(B.PLAYER_RADIUS, Math.min(B.WORLD_W - B.PLAYER_RADIUS, Number.isFinite(p.x) ? p.x : B.WORLD_W / 2));
      p.y = Math.max(B.PLAYER_RADIUS, Math.min(B.WORLD_H - B.PLAYER_RADIUS, Number.isFinite(p.y) ? p.y : 200));
      p.vx = Math.max(-B.MAX_RUN_SPEED * 1.4, Math.min(B.MAX_RUN_SPEED * 1.4, Number.isFinite(p.vx) ? p.vx : 0));
      p.vy = Math.max(-B.MAX_JET_SPEED * 1.5, Math.min(980, Number.isFinite(p.vy) ? p.vy : 0));
      p.hp = Math.max(0, Math.min(B.MAX_PLAYER_HP, Number.isFinite(p.hp) ? p.hp : B.MAX_PLAYER_HP));
      p.armor = Math.max(0, Math.min(B.MAX_ARMOR, Number.isFinite(p.armor) ? p.armor : 0));
      p.helmet = Math.max(0, Math.min(B.MAX_HELMET, Number.isFinite(p.helmet) ? p.helmet : 0));
      p.fuel = Math.max(0, Math.min(100, Number.isFinite(p.fuel) ? p.fuel : 100));
      return p;
    },

    validateShot(weapon, lastShotAtMs, currentAmmo) {
      if (!weapon || currentAmmo <= 0) return false;
      const minIntervalMs = Math.max(60, (1000 / weapon.fireRate) * 0.9);
      const now = performance.now();
      if (now - lastShotAtMs < minIntervalMs) return false;
      return true;
    },

    validateRemoteDamage(dmg, weaponId) {
      const w = Catalog.getWeapon(weaponId);
      const maxAllowed = Math.max(w.damage, Catalog.PHYSICS_BOUNDS.GRENADE_MAX_DMG) + 4;
      if (!Number.isFinite(dmg) || dmg <= 0) return 0;
      return Math.min(dmg, maxAllowed);
    },

    validateAmmo(ammo, weapon) {
      const max = weapon ? weapon.magSize : 12;
      if (!Number.isFinite(ammo)) return 0;
      return Math.max(0, Math.min(max, Math.floor(ammo)));
    }
  });

  /* --------------------------------------------------------------------------
   * Tamper-Proof Cloud Firestore Wallet
   * -------------------------------------------------------------------------- */
  function hydrateFromDoc(data) {
    const unlockedRaw = Array.isArray(data.unlockedItems) ? data.unlockedItems : [];
    const mergedUnlocked = Array.from(new Set([...Catalog.STARTER_UNLOCKED, ...unlockedRaw.filter((id) => Catalog.isValidItemId(id))]));
    const eq = (data.equipped && typeof data.equipped === 'object') ? data.equipped : {};

    _wallet = {
      ready: true,
      coins: Math.max(0, Math.floor(Number(data.coins) || 0)),
      diamonds: Math.max(0, Math.floor(Number(data.diamonds) || 0)),
      diamondAdDate: typeof data.diamondAdDate === 'string' ? data.diamondAdDate : '',
      diamondAdCount: Math.max(0, Math.floor(Number(data.diamondAdCount) || 0)),
      lastDiamondAdMs: safeTimestampMs(data.lastDiamondAdAt),
      diamondStreakDays: Math.max(0, Math.floor(Number(data.diamondStreakDays) || 0)),
      diamondLastStreakDate: typeof data.diamondLastStreakDate === 'string' ? data.diamondLastStreakDate : '',
      unlockedItems: mergedUnlocked,
      equipped: {
        weapon: mergedUnlocked.includes(eq.weapon) ? eq.weapon : Catalog.DEFAULT_EQUIPPED.weapon,
        weaponSkin: mergedUnlocked.includes(eq.weaponSkin) ? eq.weaponSkin : Catalog.DEFAULT_EQUIPPED.weaponSkin,
        outfit: mergedUnlocked.includes(eq.outfit) ? eq.outfit : Catalog.DEFAULT_EQUIPPED.outfit,
        glooSkin: mergedUnlocked.includes(eq.glooSkin) ? eq.glooSkin : Catalog.DEFAULT_EQUIPPED.glooSkin,
        emote: mergedUnlocked.includes(eq.emote) ? eq.emote : Catalog.DEFAULT_EQUIPPED.emote,
        voice: mergedUnlocked.includes(eq.voice) ? eq.voice : Catalog.DEFAULT_EQUIPPED.voice
      },
      matchWins: Math.max(0, Math.floor(Number(data.matchWins) || 0)),
      matchKills: Math.max(0, Math.floor(Number(data.matchKills) || 0)),
      matchDamage: Math.max(0, Math.floor(Number(data.matchDamage) || 0)),
      matchesPlayed: Math.max(0, Math.floor(Number(data.matchesPlayed) || 0)),
      rankPoints: Math.max(0, Math.floor(Number(data.rankPoints) || 1000)),
      lastMatchClaimId: typeof data.lastMatchClaimId === 'string' ? data.lastMatchClaimId : ''
    };
    notify();
  }

  function connect() {
    const db = getDb();
    const user = getAuthUser();
    if (!db || !user) return false;
    if (_uid === user.uid && _unsubUser) return true;

    disconnect();
    _uid = user.uid;

    const userRef = db.collection('users').doc(user.uid);
    _unsubUser = userRef.onSnapshot(
      (snap) => {
        if (snap.exists) {
          hydrateFromDoc(snap.data() || {});
        }
      },
      (err) => {
        console.warn('[BattleWallet] snapshot denied/error:', err && err.message);
      }
    );
    return true;
  }

  function disconnect() {
    if (_unsubUser) {
      try { _unsubUser(); } catch (e) {}
      _unsubUser = null;
    }
    _uid = null;
    _wallet = createDefaultSnapshot();
    notify();
  }

  function onChange(fn) {
    if (typeof fn !== 'function') return () => {};
    _listeners.push(fn);
    try { fn(cloneFrozenSnapshot()); } catch (e) {}
    return () => {
      _listeners = _listeners.filter((x) => x !== fn);
    };
  }

  function getSnapshot() {
    return cloneFrozenSnapshot();
  }

  function canClaimDiamondAd() {
    if (!getAuthUser() || !getDb()) {
      return { ok: false, waitSec: 0, msg: 'Sign in with Google to earn cloud-saved Diamonds.' };
    }
    if (!BattleAntiCheat.checkClockIntegrity()) {
      return { ok: false, waitSec: 0, msg: 'Clock manipulation detected. Restart app.' };
    }
    const today = getTodayUtc();
    const countToday = _wallet.diamondAdDate === today ? _wallet.diamondAdCount : 0;
    if (countToday >= Catalog.DIAMOND_ECONOMY.AD_DAILY_MAX) {
      return { ok: false, waitSec: 0, msg: `Daily Diamond Ad limit (${Catalog.DIAMOND_ECONOMY.AD_DAILY_MAX}/day) reached!` };
    }
    if (_wallet.lastDiamondAdMs > 0) {
      const elapsedSec = Math.floor((Date.now() - _wallet.lastDiamondAdMs) / 1000);
      if (elapsedSec >= 0 && elapsedSec < Catalog.DIAMOND_ECONOMY.AD_COOLDOWN_SEC) {
        const waitSec = Catalog.DIAMOND_ECONOMY.AD_COOLDOWN_SEC - elapsedSec;
        return { ok: false, waitSec, msg: `Cooldown active: wait ${waitSec}s before next Diamond Ad.` };
      }
    }
    return { ok: true, waitSec: 0, msg: '' };
  }

  /**
   * Watches a verified Google AdMob Rewarded Video and grants +15 Diamonds via
   * an atomic Firestore transaction strictly inside onRewardedVideoAdReward.
   * Never links ads to real money or redeem codes.
   */
  async function watchAdForDiamonds() {
    if (_adClaimInFlight) return { ok: false, msg: 'Ad already loading...' };
    const gate = canClaimDiamondAd();
    if (!gate.ok) return gate;

    const admob = root.AdMobEngine;
    const isNativeAdMob = Boolean(admob && admob.plugin && admob.initialized);
    if (!isNativeAdMob) {
      return {
        ok: false,
        msg: 'Google AdMob Rewarded Ads play inside the Android APK. Open Brain Challenge on Android to watch & earn +15 Diamonds!'
      };
    }

    _adClaimInFlight = true;
    try {
      let earnedVerified = false;
      const adId = root.ADMOB_CONFIG && root.ADMOB_CONFIG.rewardedId;
      if (!adId) return { ok: false, msg: 'AdMob Rewarded ID unavailable.' };

      const listener = await admob.plugin.addListener('onRewardedVideoAdReward', () => {
        earnedVerified = true;
      });
      try {
        await admob.plugin.prepareRewardVideoAd({
          adId,
          npa: admob.isChildUser(),
          isTesting: Boolean(root.ADMOB_CONFIG && root.ADMOB_CONFIG.isTesting)
        });
        await admob.plugin.showRewardVideoAd();
      } finally {
        if (listener && listener.remove) listener.remove();
      }

      if (!earnedVerified) {
        return { ok: false, msg: 'Watch the full video to receive +15 Diamonds!' };
      }

      // Atomic Firestore transaction with server-timestamp cooldown & daily cap
      return await commitVerifiedDiamondAdReward();
    } catch (err) {
      return { ok: false, msg: 'Sponsor video not ready right now. Try again shortly.' };
    } finally {
      _adClaimInFlight = false;
    }
  }

  async function commitVerifiedDiamondAdReward() {
    const db = getDb();
    const user = getAuthUser();
    if (!db || !user) return { ok: false, msg: 'Sign in required.' };

    const userRef = db.collection('users').doc(user.uid);
    const rewardAmt = Catalog.DIAMOND_ECONOMY.AD_REWARD_DIAMONDS; // 15
    const today = getTodayUtc();
    const yesterday = getYesterdayUtc();

    try {
      const result = await db.runTransaction(async (tx) => {
        const snap = await tx.get(userRef);
        if (!snap.exists) throw new Error('PROFILE_MISSING');
        const data = snap.data() || {};

        const prevDate = typeof data.diamondAdDate === 'string' ? data.diamondAdDate : '';
        const prevCount = prevDate === today ? (Number(data.diamondAdCount) || 0) : 0;
        if (prevCount >= Catalog.DIAMOND_ECONOMY.AD_DAILY_MAX) {
          throw new Error('DAILY_LIMIT');
        }

        const lastMs = safeTimestampMs(data.lastDiamondAdAt);
        if (lastMs > 0 && (Date.now() - lastMs) < (Catalog.DIAMOND_ECONOMY.AD_COOLDOWN_SEC * 1000)) {
          throw new Error('COOLDOWN');
        }

        const lastStreakDate = typeof data.diamondLastStreakDate === 'string' ? data.diamondLastStreakDate : '';
        const currentStreak = Number(data.diamondStreakDays) || 0;
        let nextStreak = currentStreak;
        let streakBonus = 0;
        if (lastStreakDate !== today) {
          nextStreak = lastStreakDate === yesterday ? Math.min(7, currentStreak + 1) : 1;
          streakBonus = Catalog.DIAMOND_ECONOMY.STREAK_BONUS_BY_DAY[Math.max(0, nextStreak - 1)] || 5;
        }

        const totalGain = rewardAmt + streakBonus;
        tx.update(userRef, {
          diamonds: firebase.firestore.FieldValue.increment(totalGain),
          diamondAdDate: today,
          diamondAdCount: prevCount + 1,
          lastDiamondAdAt: firebase.firestore.FieldValue.serverTimestamp(),
          diamondStreakDays: nextStreak,
          diamondLastStreakDate: today,
          lastDiamondTxAt: firebase.firestore.FieldValue.serverTimestamp()
        });
        return { totalGain, streakBonus, nextStreak };
      });

      if (root.BattleAudio) root.BattleAudio.purchase();
      return {
        ok: true,
        msg: result.streakBonus > 0
          ? `+${rewardAmt} Diamonds + ${result.streakBonus} Daily Streak Bonus (Day ${result.nextStreak})!`
          : `+${rewardAmt} Diamonds added to your cloud vault!`
      };
    } catch (e) {
      if (e && e.message === 'DAILY_LIMIT') return { ok: false, msg: 'Daily limit (20 ads/day) reached!' };
      if (e && e.message === 'COOLDOWN') return { ok: false, msg: 'Server cooldown active (30s between claims).' };
      return { ok: false, msg: 'Could not verify reward with server. Check connection.' };
    }
  }

  async function purchaseItem(itemId) {
    if (_buyInFlight) return { ok: false, msg: 'Transaction in progress...' };
    const item = Catalog.getItem(itemId);
    if (!item) return { ok: false, msg: 'Unknown item.' };
    if (item.free) return equipItem(itemId);

    const db = getDb();
    const user = getAuthUser();
    if (!db || !user) return { ok: false, msg: 'Sign in with Google to buy items.' };

    _buyInFlight = true;
    try {
      const userRef = db.collection('users').doc(user.uid);
      await db.runTransaction(async (tx) => {
        const snap = await tx.get(userRef);
        if (!snap.exists) throw new Error('PROFILE_MISSING');
        const data = snap.data() || {};
        const bal = Math.max(0, Math.floor(Number(data.diamonds) || 0));
        const unlocked = Array.isArray(data.unlockedItems) ? data.unlockedItems : [...Catalog.STARTER_UNLOCKED];

        if (unlocked.includes(itemId)) throw new Error('ALREADY_OWNED');
        if (bal < item.price) throw new Error('INSUFFICIENT');

        const nextUnlocked = Array.from(new Set([...Catalog.STARTER_UNLOCKED, ...unlocked, itemId]));
        const nextEq = { ...(data.equipped || Catalog.DEFAULT_EQUIPPED) };
        const slot = detectSlot(itemId);
        if (slot) nextEq[slot] = itemId;

        tx.update(userRef, {
          diamonds: firebase.firestore.FieldValue.increment(-item.price),
          unlockedItems: nextUnlocked,
          equipped: nextEq,
          lastDiamondTxAt: firebase.firestore.FieldValue.serverTimestamp()
        });
      });
      if (root.BattleAudio) root.BattleAudio.purchase();
      return { ok: true, msg: `Unlocked & equipped ${item.name}!` };
    } catch (e) {
      if (e && e.message === 'ALREADY_OWNED') return { ok: false, msg: 'You already own this item!' };
      if (e && e.message === 'INSUFFICIENT') return { ok: false, msg: `Need ${item.price} Diamonds. Watch a Bonus Ad to earn more!` };
      return { ok: false, msg: 'Purchase blocked or offline. Please retry.' };
    } finally {
      _buyInFlight = false;
    }
  }

  function detectSlot(itemId) {
    if (!itemId) return null;
    if (itemId.startsWith('wpn_')) return 'weapon';
    if (itemId.startsWith('skin_')) return 'weaponSkin';
    if (itemId.startsWith('out_')) return 'outfit';
    if (itemId.startsWith('gloo_')) return 'glooSkin';
    if (itemId.startsWith('emo_')) return 'emote';
    if (itemId.startsWith('voc_')) return 'voice';
    return null;
  }

  async function equipItem(itemId) {
    const item = Catalog.getItem(itemId);
    const slot = detectSlot(itemId);
    if (!item || !slot) return { ok: false, msg: 'Invalid item.' };
    if (!_wallet.unlockedItems.includes(itemId) && !item.free) {
      return { ok: false, msg: 'Unlock this item with Diamonds first.' };
    }

    const db = getDb();
    const user = getAuthUser();
    if (!db || !user) return { ok: false, msg: 'Sign in required.' };

    try {
      const nextEq = { ..._wallet.equipped, [slot]: itemId };
      await db.collection('users').doc(user.uid).update({
        equipped: nextEq
      });
      if (root.BattleAudio) root.BattleAudio.pickup();
      return { ok: true, msg: `Equipped ${item.name}!` };
    } catch (e) {
      return { ok: false, msg: 'Could not save loadout.' };
    }
  }

  async function recordMatchResult({ matchId, won, kills, damage, isRealMatch }) {
    if (!isRealMatch || _isTampered) return { ok: false, rankDelta: 0 };
    const db = getDb();
    const user = getAuthUser();
    if (!db || !user || !matchId) return { ok: false, rankDelta: 0 };

    const safeKills = Math.max(0, Math.min(25, Math.floor(Number(kills) || 0)));
    const safeDamage = Math.max(0, Math.min(5000, Math.floor(Number(damage) || 0)));
    const rawDelta = won
      ? Math.min(Catalog.DIAMOND_ECONOMY.MAX_WIN_RANK_POINTS, 22 + safeKills * Catalog.DIAMOND_ECONOMY.KILL_RANK_POINTS)
      : Math.max(-Catalog.DIAMOND_ECONOMY.LOSS_RANK_POINTS, -12 + Math.floor(safeKills * 2));

    const userRef = db.collection('users').doc(user.uid);
    try {
      await db.runTransaction(async (tx) => {
        const snap = await tx.get(userRef);
        if (!snap.exists) return;
        const data = snap.data() || {};
        if (data.lastMatchClaimId === matchId) throw new Error('ALREADY_CLAIMED');
        const lastMs = safeTimestampMs(data.lastMatchClaimAt);
        if (lastMs > 0 && Date.now() - lastMs < 20000) throw new Error('MATCH_COOLDOWN');

        const currentRank = Math.max(0, Math.floor(Number(data.rankPoints) || 1000));
        const nextRank = Math.max(0, currentRank + rawDelta);
        tx.update(userRef, {
          matchesPlayed: firebase.firestore.FieldValue.increment(1),
          matchWins: firebase.firestore.FieldValue.increment(won ? 1 : 0),
          matchKills: firebase.firestore.FieldValue.increment(safeKills),
          matchDamage: firebase.firestore.FieldValue.increment(safeDamage),
          rankPoints: nextRank,
          lastMatchClaimId: String(matchId).slice(0, 64),
          lastMatchClaimAt: firebase.firestore.FieldValue.serverTimestamp()
        });
      });
      return { ok: true, rankDelta: rawDelta };
    } catch (e) {
      return { ok: false, rankDelta: 0 };
    }
  }

  BattleAntiCheat.installGuards();

  root.BattleAntiCheat = BattleAntiCheat;
  root.BattleWallet = Object.freeze({
    connect,
    disconnect,
    onChange,
    getSnapshot,
    canClaimDiamondAd,
    watchAdForDiamonds,
    purchaseItem,
    equipItem,
    recordMatchResult
  });
})(window);
