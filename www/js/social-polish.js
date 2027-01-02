/**
 * Brain Challenge — Live Social Leaderboard, Universal Share & Respectful 5-Star Rating
 * - Live Cloud Firestore `onSnapshot` Leaderboard (`users` collection) + clearly labeled [BOT] practice ranks
 * - Web Share API with clipboard/toast fallback (never window.alert / window.open)
 * - Heartfelt 5-Star Rating modal (max once every 7 days on positive milestones via localStorage)
 *   + permanent card inside Profile / Settings
 */
(function (root) {
  'use strict';

  const RATE_KEY = 'bc_rating_state_v1';
  const FEEDBACK_KEY = 'bc_private_feedback_v1';
  const INTEGRITY_KEY = 'bc_integrity_v1';
  const INTEGRITY_SALT = 'BC_SUBHA_V2_9F4K2Q7';
  const MAX_STARS_PER_MIN = 150;
  const PLAY_STORE_URL = 'https://play.google.com/store/apps/details?id=com.subha.brainchallenge';
  const SEVEN_DAYS_MS = 7 * 24 * 60 * 60 * 1000;

  let _unsubLeaderboard = null;
  let _liveUsers = [];
  let _leaderboardStatus = 'loading'; // loading | live | offline
  let _selectedStars = 0;

  // Deterministic salted 32-bit FNV-1a double-hash integrity signature
  function signPayload(stars, xp, coins, ts) {
    const raw = `${INTEGRITY_SALT}|s:${Math.max(0, Math.floor(stars))}|x:${Math.max(0, Math.floor(xp))}|c:${Math.max(0, Math.floor(coins))}|t:${Math.floor(ts || 0)}|${INTEGRITY_SALT}`;
    let h1 = 0x811c9dc5;
    let h2 = 0x01000193;
    for (let i = 0; i < raw.length; i++) {
      const ch = raw.charCodeAt(i);
      h1 ^= ch;
      h1 = Math.imul(h1, 0x01000193);
      h2 ^= ch + (i * 17);
      h2 = Math.imul(h2, 0x85ebca6b);
    }
    return ((h1 >>> 0).toString(36) + '-' + (h2 >>> 0).toString(36));
  }

  const IntegrityGuard = {
    KEY: INTEGRITY_KEY,
    MAX_STARS_PER_MIN,
    sign(stars, xp, coins, ts) {
      return signPayload(stars, xp, coins, ts);
    },
    readRecord() {
      try {
        const raw = localStorage.getItem(INTEGRITY_KEY);
        return raw ? JSON.parse(raw) : null;
      } catch (e) { return null; }
    },
    stamp(stars, xp, coins) {
      const s = Math.max(0, Math.min(100000, Math.floor(Number(stars) || 0)));
      const x = Math.max(0, Math.min(200000, Math.floor(Number(xp) || 0)));
      const c = Math.max(0, Math.min(100000, Math.floor(Number(coins) || 0)));
      const prev = this.readRecord();
      const now = Date.now();
      let winStart = (prev && Number.isFinite(Number(prev.winStart)) && Number(prev.winStart) > 0) ? Number(prev.winStart) : now;
      let winStars = (prev && prev.winStars !== undefined && prev.winStars !== null && Number.isFinite(Number(prev.winStars))) ? Number(prev.winStars) : s;
      if (now - winStart > 60000) {
        winStart = now;
        winStars = s;
      } else if (s - winStars > MAX_STARS_PER_MIN) {
        // Reject impossible single-session jump (>150 stars in <60s)
        return { ok: false, reason: 'rate_jump' };
      }
      const sig = signPayload(s, x, c, winStart);
      try {
        localStorage.setItem(INTEGRITY_KEY, JSON.stringify({ s, x, c, winStart, winStars, sig, at: now }));
      } catch (e) {}
      return { ok: true, sig };
    },
    verify() {
      const rec = this.readRecord();
      const achStars = (root.AchievementSystem && root.AchievementSystem.getStars) ? Math.floor(Number(root.AchievementSystem.getStars()) || 0) : 0;
      const achXp = (root.AchievementSystem && root.AchievementSystem.getXP) ? Math.floor(Number(root.AchievementSystem.getXP()) || 0) : 0;
      const coins = (root.StateStore && root.StateStore.state && root.StateStore.state.player)
        ? Math.floor(Number(root.StateStore.state.player.coins) || 0)
        : 0;

      if (!rec) {
        // First run baseline: suspiciously huge un-signed local values get reset cleanly
        if (achStars > MAX_STARS_PER_MIN || achXp > 5000 || coins > 5000) {
          this.resetTampered();
          return { ok: false, reason: 'unsigned_spike' };
        }
        this.stamp(achStars, achXp, coins);
        return { ok: true };
      }

      const expected = signPayload(rec.s, rec.x, rec.c, rec.winStart);
      const sigBad = rec.sig !== expected;
      const mismatch = (achStars !== rec.s) || (achXp !== rec.x) || (coins !== rec.c);
      const impossible = (achStars > rec.s && (Date.now() - (rec.winStart || 0) <= 60000) && (achStars - (rec.winStars || 0) > MAX_STARS_PER_MIN));

      if (sigBad || impossible || (mismatch && (achStars > rec.s + 150 || achXp > rec.x + 1500 || coins > rec.c + 500))) {
        this.resetTampered();
        return { ok: false, reason: sigBad ? 'sig_mismatch' : impossible ? 'rate_jump' : 'tampered' };
      }
      if (mismatch) {
        return this.stamp(achStars, achXp, coins);
      }
      return { ok: true };
    },
    resetTampered() {
      try {
        if (root.AchievementSystem && root.AchievementSystem.resetAll) root.AchievementSystem.resetAll();
        if (root.StateStore && root.StateStore.state && root.StateStore.state.player) {
          root.StateStore.state.player.coins = 0;
          root.StateStore.state.player.totalScore = 0;
          if (root.StateStore.save) root.StateStore.save();
        }
        const now = Date.now();
        localStorage.setItem(INTEGRITY_KEY, JSON.stringify({ s: 0, x: 0, c: 0, winStart: now, winStars: 0, sig: signPayload(0, 0, 0, now), at: now }));
      } catch (e) {}
    },
    clear() {
      try { localStorage.removeItem(INTEGRITY_KEY); } catch (e) {}
    }
  };

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function getLang() {
    return root.getGlobalLang ? root.getGlobalLang() : 'en';
  }

  function showToast(msg) {
    if (root.UIRenderer && root.UIRenderer.showToast) {
      root.UIRenderer.showToast(msg);
      return;
    }
    const existing = document.getElementById('sp-toast');
    if (existing) existing.remove();
    const el = document.createElement('div');
    el.id = 'sp-toast';
    el.className = 'fixed bottom-20 left-1/2 -translate-x-1/2 z-[120] px-4 py-2 rounded-2xl bg-slate-900/95 border border-emerald-400/50 text-white text-xs font-bold shadow-xl max-w-[90%] text-center';
    el.textContent = msg;
    document.body.appendChild(el);
    setTimeout(() => { if (el.parentNode) el.remove(); }, 2600);
  }

  /* --------------------------------------------------------------------------
   * 1. Universal Share Helper (never uses window.alert / window.open)
   * -------------------------------------------------------------------------- */
  function getWhatsAppUrl(text) {
    return 'https://wa.me/?text=' + encodeURIComponent(String(text || ''));
  }

  function buildShareText(title, body, url) {
    const g = getLang();
    const appUrl = url || PLAY_STORE_URL;
    const shareTitle = String(title || 'Brain Challenge');
    const shareBody = String(body || '');
    return `${shareTitle}\n\n${shareBody}\n\n${g === 'bn' ? 'শিখুন ও খেলুন:' : g === 'hi' ? 'सीखें और खेलें:' : 'Learn & Play:'} ${appUrl}`;
  }

  async function share({ title, text, url }) {
    const g = getLang();
    const appUrl = url || PLAY_STORE_URL;
    const shareTitle = String(title || 'Brain Challenge');
    const shareBody = String(text || '');
    const fullText = buildShareText(shareTitle, shareBody, appUrl);

    try {
      if (root.Capacitor && root.Capacitor.Plugins && root.Capacitor.Plugins.Share && typeof root.Capacitor.Plugins.Share.share === 'function') {
        await root.Capacitor.Plugins.Share.share({
          title: shareTitle,
          text: `${shareBody}\n\n${appUrl}`,
          url: appUrl,
          dialogTitle: shareTitle
        });
        return;
      }
    } catch (e) {}

    if (navigator.share) {
      navigator.share({ title: shareTitle, text: `${shareBody}\n\n${appUrl}` }).catch(() => {});
      return;
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(fullText)
        .then(() => showToast(g === 'bn' ? '✓ কপি করা হয়েছে! হোয়াটসঅ্যাপে বন্ধুদের পাঠান।' : g === 'hi' ? '✓ कॉपी किया गया! दोस्तों संग साझा करें।' : '✓ Copied! Ready to share with friends.'))
        .catch(() => showToast(shareTitle));
      return;
    }
    showToast(g === 'bn' ? 'শেয়ার করতে প্রস্তুত!' : g === 'hi' ? 'साझा करने के लिए तैयार!' : 'Ready to share!');
  }

  function getInvitePayload() {
    const g = getLang();
    const st = root.StateStore && root.StateStore.state;
    const name = (st && st.player && st.player.name) || 'Friend';
    const title = g === 'bn' ? 'ব্রেন চ্যালেঞ্জ — আমার সাথে খেলতে এসো!' : g === 'hi' ? 'ब्रेन चैलेंज — मेरे साथ खेलें!' : 'Brain Challenge — Play Together!';
    const text = g === 'bn'
      ? `হ্যালো! আমি ${name}। ব্রেন চ্যালেঞ্জে বেবি ড্রাগন বাবল রেসকিউ, উল্কা গণিত ব্লাস্টার, ক্রিস্টাল ওয়াটার সর্ট, চেস, লুডো, সাপ-লুডো, ক্যারাম, সুডোকু, আদর্শলিপি ও গীতা সহ ২৭টি প্রিমিয়াম গেম একসাথে খেলি — রুম কোড বানিয়ে আমার সাথে খেলতে এসো!`
      : g === 'hi'
        ? `नमस्ते! मैं ${name} हूँ। ब्रेन चैलेंज में बेबी ड्रैगन बबल रेस्क्यू, मीटियर मैथ ब्लास्टर, क्रिस्टल वाटर सॉर्ट, शतरंज, लूडो, साँप-सीढ़ी, कैरम और सुडोकू समेत 27 प्रीमियम गेम हैं — रूम कोड बनाकर मेरे साथ खेलें!`
        : `Hi! ${name} invited you to Brain Challenge — 27 premium games including Baby Dragon Bubble Rescue, Meteor Math Blaster, Crystal Water Sort, Chess, Ludo, Snakes & Ladders, Carrom, and Sudoku!`;
    return { title, text, fullText: buildShareText(title, text, PLAY_STORE_URL) };
  }

  function getScorePayload(score) {
    const g = getLang();
    const st = root.StateStore && root.StateStore.state;
    const name = (st && st.player && st.player.name) || 'Player';
    const stars = (root.AchievementSystem && root.AchievementSystem.getStars) ? root.AchievementSystem.getStars() : 0;
    const safeScore = Math.max(0, Number(score) || 0);
    const title = g === 'bn' ? 'ব্রেন চ্যালেঞ্জ — আমার স্কোরকার্ড!' : g === 'hi' ? 'ब्रेन चैलेंज — मेरा स्कोरकार्ड!' : 'Brain Challenge Score Card!';
    const text = g === 'bn'
      ? `🏆 ${name}-এর স্কোর: ${safeScore} পয়েন্ট | ⭐ ${stars} স্টার!\nতুমি কি ব্রেন চ্যালেঞ্জে আমার এই রেকর্ড ভাঙতে পারবে?`
      : g === 'hi'
        ? `🏆 ${name} का स्कोर: ${safeScore} अंक | ⭐ ${stars} स्टार!\nक्या आप ब्रेन चैलेंज में मेरा यह स्कोर पार कर सकते हैं?`
        : `🏆 ${name}'s Score: ${safeScore} PTS | ⭐ ${stars} Stars!\nCan you beat my record in Brain Challenge?`;
    return { title, text, fullText: buildShareText(title, text, PLAY_STORE_URL) };
  }

  function inviteFriend() {
    const p = getInvitePayload();
    share({ title: p.title, text: p.text, url: PLAY_STORE_URL });
  }

  function shareWhatsApp(kind, score) {
    const payload = kind === 'score' ? getScorePayload(score) : getInvitePayload();
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(payload.fullText).catch(() => {});
    }
    return getWhatsAppUrl(payload.fullText);
  }

  /* --------------------------------------------------------------------------
   * 2. Real-Time Cloud Firestore Friends Leaderboard (onSnapshot)
   * -------------------------------------------------------------------------- */
  function startLeaderboardSync() {
    if (_unsubLeaderboard) return;
    const fb = root.FirebaseBackend;
    if (!fb || !fb.db) {
      _leaderboardStatus = 'offline';
      return;
    }
    try {
      _unsubLeaderboard = fb.db.collection('users')
        .orderBy('totalScore', 'desc')
        .limit(20)
        .onSnapshot((snap) => {
          const rows = [];
          snap.forEach((doc) => {
            const d = doc.data() || {};
            rows.push({
              uid: doc.id,
              name: String(d.name || d.displayName || 'Player').slice(0, 24),
              score: Number(d.totalScore || d.score || 0),
              level: Number(d.completedLevelsCount || 0) + 1,
              stars: Number(d.stars || 0),
              isUser: Boolean(fb.uid && doc.id === fb.uid),
              isBot: false
            });
          });
          _liveUsers = rows;
          _leaderboardStatus = 'live';
          if (root.Router && root.Router.currentScreen === 'leaderboard' && root.UIRenderer) {
            root.UIRenderer.renderScreen('leaderboard');
          }
        }, () => {
          _leaderboardStatus = 'offline';
          if (root.Router && root.Router.currentScreen === 'leaderboard' && root.UIRenderer) {
            root.UIRenderer.renderScreen('leaderboard');
          }
        });
    } catch (e) {
      _leaderboardStatus = 'offline';
    }
  }

  function stopLeaderboardSync() {
    if (typeof _unsubLeaderboard === 'function') {
      try { _unsubLeaderboard(); } catch (e) {}
    }
    _unsubLeaderboard = null;
  }

  function getBotPeers() {
    return [];
  }

  function getInitial(name) {
    const s = String(name || 'P').trim();
    return s ? s.charAt(0).toUpperCase() : 'P';
  }

  function resolveAvatarBadge(avatarId, fallbackName) {
    if (avatarId && root.GameData && Array.isArray(root.GameData.avatars)) {
      const av = root.GameData.avatars.find((a) => a.id === avatarId);
      if (av) return { emoji: av.emoji, bg: av.bg || 'from-cyan-400 to-indigo-600' };
    }
    return { emoji: getInitial(fallbackName), bg: 'from-cyan-400 to-indigo-600' };
  }

  function syncLocalPlayer(playerObj) {
    const check = IntegrityGuard.verify();
    const st = root.StateStore && root.StateStore.state;
    const p = playerObj || (st && st.player) || {};
    const safeName = String(p.name || 'Player').replace(/[<>]/g, '').trim().slice(0, 24) || 'Player';
    const userScore = check.ok ? Math.max(0, Math.min(100000, Number(p.totalScore || 0))) : 0;
    const userLevel = Number(p.completedLevelsCount || 0) + 1;
    const userAvatar = p.avatar || '';
    const fb = root.FirebaseBackend;
    const myUid = (fb && fb.uid) || 'local-user';

    let found = false;
    _liveUsers = _liveUsers.map((u) => {
      if (u.isUser || u.uid === myUid) {
        found = true;
        return Object.assign({}, u, {
          name: safeName,
          score: Math.max(Number(u.score || 0), userScore),
          level: Math.max(Number(u.level || 1), userLevel),
          avatar: userAvatar,
          isUser: true
        });
      }
      return u;
    });
    if (!found) {
      _liveUsers.push({
        uid: myUid,
        name: safeName,
        score: userScore,
        level: userLevel,
        avatar: userAvatar,
        isUser: true,
        isBot: false
      });
    }

    // Best-effort Firestore profile sync if signed in
    try {
      if (fb && fb.db && fb.uid && typeof fb.db.collection === 'function') {
        fb.db.collection('users').doc(fb.uid).set({
          name: safeName,
          displayName: safeName,
          avatar: userAvatar,
          totalScore: userScore,
          completedLevelsCount: Number(p.completedLevelsCount || 0)
        }, { merge: true }).catch(() => {});
      }
    } catch (e) {}

    if (root.Router && root.Router.currentScreen === 'leaderboard' && root.UIRenderer) {
      root.UIRenderer.renderScreen('leaderboard');
    }
  }

  function renderLeaderboardScreen() {
    IntegrityGuard.verify();
    startLeaderboardSync();
    const g = getLang();
    const st = root.StateStore && root.StateStore.state;
    const player = (st && st.player) || { name: 'Player', totalScore: 0, completedLevelsCount: 0, avatar: '' };
    const safeName = String(player.name || 'Player').trim() || 'Player';
    const userScore = Number(player.totalScore || 0);
    const userAvatar = player.avatar || '';
    const fb = root.FirebaseBackend;

    const merged = _liveUsers.map((u) => {
      const isMe = Boolean(u.isUser || (fb && fb.uid && u.uid === fb.uid) || u.uid === 'local-user');
      if (isMe) {
        return Object.assign({}, u, {
          name: safeName,
          avatar: userAvatar,
          score: Math.max(Number(u.score || 0), userScore),
          level: Math.max(Number(u.level || 1), Number(player.completedLevelsCount || 0) + 1),
          isUser: true
        });
      }
      return u;
    });
    const hasMe = merged.some((u) => u.isUser);
    if (!hasMe) {
      merged.push({
        uid: (fb && fb.uid) || 'local-user',
        name: safeName,
        score: userScore,
        level: Number(player.completedLevelsCount || 0) + 1,
        avatar: userAvatar,
        isUser: true,
        isBot: false
      });
    }

    // True 0-based leaderboard: real player scores only, zero inflated mock/bot scores
    merged.sort((a, b) => (Number(b.score) || 0) - (Number(a.score) || 0));

    const title = g === 'bn' ? 'লিডারবোর্ড ও বন্ধু' : g === 'hi' ? 'लीडरबोर्ड व मित्र' : 'Friends Leaderboard';
    const statusText = _leaderboardStatus === 'live'
      ? (g === 'bn' ? '🟢 লাইভ র‍্যাংকিং (ফায়ারবেস)' : g === 'hi' ? '🟢 लाइव रैंकिंग (फ़ायरबेस)' : '🟢 Live Firebase Rankings')
      : (g === 'bn' ? '🔵 অফলাইন অনুশীলন তালিকা' : g === 'hi' ? '🔵 ऑफ़लाइन अभ्यास सूची' : '🔵 Offline Practice Mode');
    const inviteText = g === 'bn' ? 'বন্ধুকে আমন্ত্রণ জানান' : g === 'hi' ? 'मित्र को आमंत्रित करें' : 'Invite Friend';
    const youWord = g === 'bn' ? 'আপনি' : g === 'hi' ? 'आप' : 'You';
    const lvlWord = g === 'bn' ? 'লেভেল' : g === 'hi' ? 'लेवल' : 'LVL';
    const ptsWord = g === 'bn' ? 'পয়েন্ট' : g === 'hi' ? 'अंक' : 'PTS';
    const signInHint = g === 'bn'
      ? 'বন্ধুদের সাথে লাইভ প্রতিযোগিতা করতে প্রোফাইল থেকে গুগল সাইন-ইন করুন।'
      : g === 'hi'
        ? 'दोस्तों से लाइव मुकाबला करने के लिए प्रोफ़ाइल से साइन-इन करें।'
        : 'Sign in from Profile to sync your live score with friends worldwide.';

    const inviteWaUrl = getWhatsAppUrl(getInvitePayload().fullText);
    const scoreWaUrl = getWhatsAppUrl(getScorePayload(userScore).fullText);

    return `
      <div class="flex-1 flex flex-col overflow-hidden screen-transition">
        ${root.UIRenderer.renderTopBar({ title })}
        <div class="flex-1 overflow-y-auto no-scrollbar px-4 pt-2 pb-[88px] space-y-3">
          <div class="glossy-3d-card rounded-3xl p-4 border border-cyan-300/35 space-y-2.5">
            <div class="flex items-center justify-between gap-2 flex-wrap">
              <span class="text-[11px] font-black text-emerald-300">${statusText}</span>
              <span class="text-[10.5px] font-bold text-amber-200">${esc(safeName)} · ${userScore} ${ptsWord}</span>
            </div>
            <div class="grid grid-cols-2 gap-2">
              <button type="button" onclick="SocialPolish.inviteFriend()" class="btn-3d btn-3d-gold py-2.5 rounded-2xl font-display font-black text-xs text-slate-950">🤝 ${inviteText}</button>
              <button type="button" onclick="SocialPolish.shareRank(${userScore})" class="btn-3d py-2.5 rounded-2xl bg-indigo-600/85 border border-indigo-300/40 font-black text-xs text-white">📤 ${g === 'bn' ? 'স্কোর শেয়ার' : g === 'hi' ? 'स्कोर साझा करें' : 'Share Score'}</button>
            </div>
            <div class="grid grid-cols-2 gap-2">
              <a href="${esc(inviteWaUrl)}" target="_blank" rel="noopener noreferrer" class="btn-3d py-2 rounded-xl bg-emerald-600/80 border border-emerald-300/45 text-[11px] font-black text-white text-center">💬 ${g === 'bn' ? 'হোয়াটসঅ্যাপ আমন্ত্রণ' : g === 'hi' ? 'WhatsApp आमंत्रण' : 'WhatsApp Invite'}</a>
              <a href="${esc(scoreWaUrl)}" target="_blank" rel="noopener noreferrer" class="btn-3d py-2 rounded-xl bg-teal-600/80 border border-teal-300/45 text-[11px] font-black text-white text-center">🏅 ${g === 'bn' ? 'স্কোরকার্ড পাঠান' : g === 'hi' ? 'स्कोरकार्ड भेजें' : 'WhatsApp Score'}</a>
            </div>
            ${(!fb || !fb.isSignedIn) ? `<div class="text-[10.5px] text-indigo-100/80">${signInHint}</div>` : ''}
          </div>
          ${merged.length <= 1 ? `<div class="glass-card rounded-2xl p-3 text-center text-[11px] text-cyan-200/90 border border-cyan-400/25">${g === 'bn' ? 'সবার স্কোর ০ থেকে শুরু হয়! কুইজ ও গেম খেলে স্টার অর্জন করুন এবং বন্ধুদের আমন্ত্রণ জানান।' : g === 'hi' ? 'सभी का स्कोर 0 से शुरू होता है! क्विज़ और गेम खेलकर स्टार जीतें और दोस्तों को बुलाएं।' : 'Everyone starts at 0! Play quizzes & games to earn real stars and invite friends to join.'}</div>` : ''}

          <div class="space-y-2">
            ${merged.map((p, idx) => {
              const rank = idx + 1;
              const medal = rank === 1 ? '🥇' : rank === 2 ? '🥈' : rank === 3 ? '🥉' : rank;
              const badge = resolveAvatarBadge(p.avatar, p.name);
              const avHtml = p.isBot
                ? `<div class="w-10 h-10 rounded-full flex items-center justify-center font-black text-sm text-white shrink-0 bg-slate-700 border border-slate-500/50">${esc(getInitial(p.name))}</div>`
                : `<div class="w-10 h-10 rounded-full flex items-center justify-center font-black ${p.avatar ? 'text-xl' : 'text-sm'} text-white shrink-0 bg-gradient-to-br ${badge.bg} border border-white/30">${esc(badge.emoji)}</div>`;
              return `
                <div class="glass-card rounded-2xl p-3 flex items-center gap-3 ${p.isUser ? 'border-2 border-amber-300/80 bg-indigo-900/65' : 'border border-white/10'}">
                  <div class="w-8 text-center font-display font-black text-base ${rank <= 3 ? 'text-amber-300' : 'text-slate-300'}">${medal}</div>
                  ${avHtml}
                  <div class="flex-1 min-w-0">
                    <div class="flex items-center gap-1.5 min-w-0">
                      <span class="font-bold text-sm text-white truncate">${esc(p.name)}</span>
                      ${p.isUser ? `<span class="text-[9.5px] font-black px-1.5 py-0.5 rounded-full bg-amber-400 text-slate-950 shrink-0">${youWord}</span>` : ''}
                      ${p.isBot ? `<span class="text-[9px] font-black px-1.5 py-0.5 rounded-full bg-slate-600/80 text-slate-200 border border-slate-400/30 shrink-0">[BOT]</span>` : ''}
                    </div>
                    <div class="text-[10px] text-indigo-200/80">${lvlWord} ${p.level}</div>
                  </div>
                  <div class="font-display font-black text-sm text-amber-300 shrink-0">${Number(p.score || 0).toLocaleString()}</div>
                </div>
              `;
            }).join('')}
          </div>
        </div>
      </div>
    `;
  }

  function shareRank(score) {
    const p = getScorePayload(score);
    share({ title: p.title, text: p.text, url: PLAY_STORE_URL });
  }

  /* --------------------------------------------------------------------------
   * 3. Respectful Heartfelt 5-Star Rating System (7-day cooldown)
   * -------------------------------------------------------------------------- */
  function loadRateState() {
    try { return JSON.parse(localStorage.getItem(RATE_KEY) || '{}'); } catch (e) { return {}; }
  }
  function saveRateState(s) {
    try { localStorage.setItem(RATE_KEY, JSON.stringify(s)); } catch (e) {}
  }

  function maybePromptRating(reason) {
    const rs = loadRateState();
    if (rs.ratedForever) return;
    const last = Number(rs.lastShown || 0);
    if (Date.now() - last < SEVEN_DAYS_MS) return;
    rs.lastShown = Date.now();
    rs.lastReason = reason || 'milestone';
    saveRateState(rs);
    openRatingModal();
  }

  function closeRatingModal() {
    const m = document.getElementById('modal-container');
    if (m) { m.innerHTML = ''; m.style.display = 'none'; }
  }

  function openRatingModal() {
    const g = getLang();
    _selectedStars = 0;
    const m = document.getElementById('modal-container');
    if (!m) return;
    m.style.display = 'block';

    const title = g === 'bn' ? 'আমাদের অ্যাপটি কি আপনার ভালো লেগেছে?' : g === 'hi' ? 'क्या आपको हमारा ऐप पसंद आया?' : 'Enjoying Brain Challenge?';
    const body = g === 'bn'
      ? 'আপনার একটি ৫-স্টার রেটিং আমাদের ছোট টিমকে আরও ভালো বাংলা ও শিক্ষামূলক কন্টেন্ট তৈরি করতে অনেক উৎসাহ দেয়।'
      : g === 'hi'
        ? 'आपकी एक 5-स्टार रेटिंग हमारी छोटी टीम को और बेहतर शैक्षिक सामग्री बनाने की प्रेरणा देती है।'
        : 'Your heartfelt 5-star review inspires our small team to keep creating free, family-safe educational content.';
    const later = g === 'bn' ? 'পরে করব' : g === 'hi' ? 'बाद में' : 'Maybe Later';

    m.innerHTML = `
      <div class="fixed inset-0 z-[100] bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4" onclick="if(event.target===this) SocialPolish.closeRatingModal()">
        <div class="w-full max-w-sm glossy-3d-card rounded-3xl p-5 border-2 border-amber-300/60 text-center space-y-3.5" role="dialog" aria-modal="true">
          <div class="text-4xl">🌟</div>
          <h3 class="font-display font-black text-base text-amber-200">${esc(title)}</h3>
          <p class="text-xs text-indigo-100 leading-relaxed">${esc(body)}</p>
          <div id="sp-star-row" class="flex items-center justify-center gap-2 py-1">
            ${[1, 2, 3, 4, 5].map((n) => `
              <button type="button" onclick="SocialPolish.pickRatingStar(${n})" data-star="${n}" class="text-3xl transition-transform active:scale-125 text-slate-500">★</button>
            `).join('')}
          </div>
          <div id="sp-rating-action" class="space-y-2">
            <button type="button" onclick="SocialPolish.closeRatingModal()" class="w-full py-2.5 rounded-2xl glass-card text-xs font-bold text-slate-300">${esc(later)}</button>
          </div>
        </div>
      </div>
    `;
  }

  function pickRatingStar(n) {
    const g = getLang();
    _selectedStars = n;
    document.querySelectorAll('#sp-star-row button').forEach((btn) => {
      const k = Number(btn.getAttribute('data-star'));
      btn.className = `text-3xl transition-transform active:scale-125 ${k <= n ? 'text-amber-300 scale-110' : 'text-slate-600'}`;
    });

    const box = document.getElementById('sp-rating-action');
    if (!box) return;

    if (n >= 4) {
      const cta = g === 'bn' ? '⭐ প্লে স্টোরে ৫-স্টার দিন' : g === 'hi' ? '⭐ प्ले स्टोर पर रेट करें' : '⭐ Rate on Play Store';
      const thanks = g === 'bn' ? 'অসংখ্য ধন্যবাদ! আপনার ভালোবাসাই আমাদের শক্তি।' : g === 'hi' ? 'बहुत धन्यवाद! आपका सहयोग हमारी ताकत है।' : 'Thank you so much for your love and support!';
      box.innerHTML = `
        <div class="text-xs font-bold text-emerald-300">${esc(thanks)}</div>
        <a href="${PLAY_STORE_URL}" target="_blank" rel="noopener noreferrer" onclick="SocialPolish.markRated()" class="btn-3d btn-3d-gold block w-full py-3 rounded-2xl font-display font-black text-xs text-slate-950">${esc(cta)}</a>
        <button type="button" onclick="SocialPolish.closeRatingModal()" class="w-full py-2 rounded-xl text-[11px] font-bold text-slate-300">${g === 'bn' ? 'বন্ধ করুন' : g === 'hi' ? 'बंद करें' : 'Close'}</button>
      `;
    } else {
      const ph = g === 'bn' ? 'কোথায় উন্নতি করলে আপনার আরও ভালো লাগবে? লিখুন...' : g === 'hi' ? 'हम इसे कैसे बेहतर बना सकते हैं? लिखें...' : 'How can we improve? Write to us privately...';
      const send = g === 'bn' ? 'মতামত পাঠান' : g === 'hi' ? 'सुझाव भेजें' : 'Send Feedback';
      box.innerHTML = `
        <textarea id="sp-fb-text" rows="3" placeholder="${esc(ph)}" class="w-full rounded-2xl bg-slate-900/90 border border-indigo-400/40 px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-300" style="user-select:text;-webkit-user-select:text;"></textarea>
        <button type="button" onclick="SocialPolish.submitPrivateFeedback()" class="btn-3d w-full py-2.5 rounded-2xl bg-emerald-500 text-slate-950 font-black text-xs">${esc(send)}</button>
      `;
    }
  }

  function markRated() {
    const rs = loadRateState();
    rs.ratedForever = true;
    rs.stars = _selectedStars || 5;
    saveRateState(rs);
    setTimeout(closeRatingModal, 300);
  }

  function submitPrivateFeedback() {
    const g = getLang();
    const ta = document.getElementById('sp-fb-text');
    const note = ta ? ta.value.trim() : '';
    try {
      const arr = JSON.parse(localStorage.getItem(FEEDBACK_KEY) || '[]');
      arr.push({ stars: _selectedStars, note, at: new Date().toISOString() });
      localStorage.setItem(FEEDBACK_KEY, JSON.stringify(arr.slice(-20)));
    } catch (e) {}
    markRated();
    showToast(g === 'bn' ? '✓ আপনার মূল্যবান মতামত জমা হয়েছে। ধন্যবাদ!' : g === 'hi' ? '✓ आपका बहुमूल्य सुझाव सहेजा गया। धन्यवाद!' : '✓ Thank you for your honest feedback!');
  }

  function renderRateCard() {
    const g = getLang();
    const label = g === 'bn' ? 'আমাদের ভালোবাসা ও ৫-স্টার দিন ⭐' : g === 'hi' ? 'हमें 5-स्टार रेटिंग दें ⭐' : 'Support Us with 5 Stars ⭐';
    const sub = g === 'bn' ? 'আপনার মতামত আমাদের আরও এগিয়ে যেতে সাহায্য করে' : g === 'hi' ? 'आपका प्यार हमें और बेहतर बनाने की प्रेरणा देता है' : 'Help more families discover safe, ad-light learning';
    return `
      <button type="button" onclick="SocialPolish.openRatingModal()" class="btn-3d w-full glossy-3d-card rounded-2xl p-3.5 border border-amber-300/45 flex items-center gap-3 text-left">
        <div class="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center text-xl shrink-0">⭐</div>
        <div class="flex-1 min-w-0">
          <div class="font-display font-black text-xs text-amber-200 truncate">${esc(label)}</div>
          <div class="text-[10.5px] text-indigo-100/80 truncate">${esc(sub)}</div>
        </div>
        <span class="text-amber-300 font-black text-sm">→</span>
      </button>
    `;
  }

  root.SocialPolish = {
    PLAY_STORE_URL,
    IntegrityGuard,
    share,
    shareWhatsApp,
    getWhatsAppUrl,
    inviteFriend,
    shareRank,
    startLeaderboardSync,
    stopLeaderboardSync,
    syncLocalPlayer,
    renderLeaderboardScreen,
    maybePromptRating,
    openRatingModal,
    closeRatingModal,
    pickRatingStar,
    markRated,
    submitPrivateFeedback,
    renderRateCard
  };
})(window);
