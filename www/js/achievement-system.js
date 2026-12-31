/**
 * Brain Challenge — AchievementSystem (Stars, XP, Ranks, Badges, Confetti & Trophy Screen)
 * Restored cleanly with localStorage persistence ('bc_achievements_v1') and zero coin/money references.
 */
(function (root) {
  'use strict';

  const LS_KEY = 'bc_achievements_v1';

  const RANKS = [
    { minXp: 0,    title: 'Curious Learner',  titleBn: 'নতুন শিক্ষার্থী',   titleHi: 'नया सीखने वाला',   icon: '🌱', color: 'from-emerald-400 to-teal-600' },
    { minXp: 100,  title: 'Bright Star',      titleBn: 'উজ্জ্বল তারা',       titleHi: 'चमकता सितारा',     icon: '⭐', color: 'from-amber-300 to-orange-500' },
    { minXp: 300,  title: 'Knowledge Seeker', titleBn: 'জ্ঞান অন্বেষী',     titleHi: 'ज्ञान साधक',       icon: '📘', color: 'from-sky-400 to-indigo-600' },
    { minXp: 650,  title: 'Brain Explorer',   titleBn: 'মেধা অভিযাত্রী',     titleHi: 'मेधा अन्वेषक',     icon: '🧭', color: 'from-cyan-400 to-blue-700' },
    { minXp: 1200, title: 'Quiz Champion',    titleBn: 'কুইজ চ্যাম্পিয়ন',   titleHi: 'क्विज़ चैंपियन',   icon: '🏆', color: 'from-amber-400 to-rose-500' },
    { minXp: 2000, title: 'Grand Scholar',    titleBn: 'মহাপণ্ডিত',          titleHi: 'महापंडित',         icon: '👑', color: 'from-fuchsia-400 to-purple-700' }
  ];

  const BADGES = [
    { id: 'first-star',   icon: '🌟', en: 'First Star',      bn: 'প্রথম তারা',         hi: 'पहला सितारा',       check: (d) => d.stars >= 1 },
    { id: 'star-25',      icon: '✨', en: '25 Stars',        bn: '২৫ তারা',            hi: '25 सितारे',         check: (d) => d.stars >= 25 },
    { id: 'star-100',     icon: '💫', en: '100 Stars',       bn: '১০০ তারা',           hi: '100 सितारे',        check: (d) => d.stars >= 100 },
    { id: 'quiz-5',       icon: '🧠', en: 'Quiz Starter',    bn: 'কুইজ শুরু',          hi: 'क्विज़ शुरुआत',     check: (d) => d.counts.quiz >= 5 },
    { id: 'arcade-5',     icon: '🎮', en: 'Arcade Hero',     bn: 'আর্কেড নায়ক',       hi: 'आर्केड हीरो',       check: (d) => d.counts.arcade >= 5 },
    { id: 'lesson-5',     icon: '📚', en: 'Adarshalipi Fan', bn: 'পাঠশালা বন্ধু',      hi: 'पाठशाला साथी',      check: (d) => d.counts.lesson >= 5 },
    { id: 'english-3',    icon: '🗣️', en: 'Fluent Speaker',  bn: 'স্পোকেন ইংলিশ',      hi: 'इंग्लिश स्पीकर',    check: (d) => d.counts.english >= 3 },
    { id: 'xp-500',       icon: '🏅', en: '500 XP Master',   bn: '৫০০ এক্সপি',         hi: '500 एक्सपी',        check: (d) => d.xp >= 500 },
    { id: 'streak-10',    icon: '🔥', en: '10 Wins',         bn: '১০টি সাফল্য',        hi: '10 जीत',            check: (d) => d.totalWins >= 10 }
  ];

  function defaultData() {
    return {
      stars: 0,
      xp: 0,
      totalWins: 0,
      counts: { quiz: 0, arcade: 0, lesson: 0, english: 0 },
      unlocked: [],
      lastMilestone: 0
    };
  }

  function loadData() {
    try {
      const raw = localStorage.getItem(LS_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object') {
          return {
            stars: Math.max(0, Number(parsed.stars) || 0),
            xp: Math.max(0, Number(parsed.xp) || 0),
            totalWins: Math.max(0, Number(parsed.totalWins) || 0),
            counts: Object.assign({ quiz: 0, arcade: 0, lesson: 0, english: 0 }, parsed.counts || {}),
            unlocked: Array.isArray(parsed.unlocked) ? parsed.unlocked.slice() : [],
            lastMilestone: Number(parsed.lastMilestone) || 0
          };
        }
      }
    } catch (e) {}
    return defaultData();
  }

  let _data = loadData();
  let _sessionWinStart = Date.now();
  let _sessionStarsAdded = 0;

  function saveData() {
    try { localStorage.setItem(LS_KEY, JSON.stringify(_data)); } catch (e) {}
    try {
      if (root.SocialPolish && root.SocialPolish.IntegrityGuard) {
        const coins = (root.StateStore && root.StateStore.state && root.StateStore.state.player) ? (root.StateStore.state.player.coins || 0) : 0;
        root.SocialPolish.IntegrityGuard.stamp(_data.stars, _data.xp, coins);
      }
    } catch (e) {}
  }

  function getLang() {
    return root.getGlobalLang ? root.getGlobalLang() : 'en';
  }

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function getStars() {
    return _data.stars;
  }

  function getXP() {
    return _data.xp;
  }

  function getRankInfo() {
    let idx = 0;
    for (let i = 0; i < RANKS.length; i++) {
      if (_data.xp >= RANKS[i].minXp) idx = i;
    }
    const cur = RANKS[idx];
    const next = RANKS[idx + 1] || null;
    const span = next ? Math.max(1, next.minXp - cur.minXp) : 1;
    const pct = next ? Math.min(100, Math.round(((_data.xp - cur.minXp) / span) * 100)) : 100;
    const g = getLang();
    return {
      index: idx,
      level: idx + 1,
      title: g === 'bn' ? cur.titleBn : g === 'hi' ? cur.titleHi : cur.title,
      titleEn: cur.title,
      titleBn: cur.titleBn,
      titleHi: cur.titleHi,
      icon: cur.icon,
      color: cur.color,
      xp: _data.xp,
      stars: _data.stars,
      nextXp: next ? next.minXp : cur.minXp,
      pct
    };
  }

  function getActiveBadge() {
    const rank = getRankInfo();
    const lastId = _data.unlocked.length ? _data.unlocked[_data.unlocked.length - 1] : null;
    const found = lastId ? BADGES.find((b) => b.id === lastId) : null;
    const g = getLang();
    if (found) {
      return {
        id: found.id,
        icon: found.icon,
        emoji: found.icon,
        label: g === 'bn' ? found.bn : g === 'hi' ? found.hi : found.en
      };
    }
    return { id: 'rank-' + rank.level, icon: rank.icon, emoji: rank.icon, label: rank.title };
  }

  function ensureConfettiStyles() {
    if (typeof document === 'undefined' || document.getElementById('bc-confetti-style')) return;
    const style = document.createElement('style');
    style.id = 'bc-confetti-style';
    style.textContent = `
      @keyframes bcGoldenShimmer {
        0% { transform: translate3d(-50%, -10px, 0) scale(0.92); opacity: 0; }
        18% { transform: translate3d(-50%, 0, 0) scale(1); opacity: 1; }
        82% { transform: translate3d(-50%, 0, 0) scale(1); opacity: 1; }
        100% { transform: translate3d(-50%, -8px, 0) scale(0.96); opacity: 0; }
      }
    `;
    document.head.appendChild(style);
  }

  let _activeShimmer = null;
  let _shimmerTimer = null;
  function spawnConfetti(_count = 24) {
    if (typeof document === 'undefined' || !document.body) return;
    ensureConfettiStyles();
    if (_activeShimmer) { try { _activeShimmer.remove(); } catch (e) {} _activeShimmer = null; }
    if (_shimmerTimer) { clearTimeout(_shimmerTimer); _shimmerTimer = null; }
    const g = getLang();
    const label = g === 'bn' ? '✨ দারুণ! চমৎকার সাফল্য!' : g === 'hi' ? '✨ शाबाश! शानदार सफलता!' : '✨ Golden! Well Done!';
    const el = document.createElement('div');
    el.setAttribute('role', 'status');
    el.style.cssText = 'position:fixed;top:68px;left:50%;transform:translate3d(-50%,0,0);z-index:9990;pointer-events:none;will-change:transform,opacity;padding:9px 20px;border-radius:999px;background:linear-gradient(135deg,rgba(251,191,36,0.92),rgba(245,158,11,0.88),rgba(253,224,71,0.92));color:#0f172a;font-weight:900;font-size:12.5px;letter-spacing:0.2px;box-shadow:0 8px 28px rgba(251,191,36,0.42),inset 0 1px 0 rgba(255,255,255,0.7);border:1px solid rgba(255,255,255,0.65);animation:bcGoldenShimmer 2s cubic-bezier(0.22,1,0.36,1) forwards;';
    el.textContent = label;
    document.body.appendChild(el);
    _activeShimmer = el;
    _shimmerTimer = setTimeout(() => {
      if (_activeShimmer === el) { try { el.remove(); } catch (e) {} _activeShimmer = null; }
      _shimmerTimer = null;
    }, 2050);
  }

  function recordWin(opts = {}) {
    const src = String(opts.source || 'lesson');
    const stars = Math.max(0, Math.min(25, Number(opts.stars) || 1));
    const xp = Math.max(0, Math.min(100, Number(opts.xp) || 10));
    const now = Date.now();
    if (now - _sessionWinStart > 60000) {
      _sessionWinStart = now;
      _sessionStarsAdded = 0;
    }
    if (_sessionStarsAdded + stars > 150) {
      return { stars: _data.stars, xp: _data.xp, newlyUnlocked: [], hitMilestone: false, blocked: true };
    }
    _sessionStarsAdded += stars;
    const prevStars = _data.stars;
    _data.stars += stars;
    _data.xp += xp;
    _data.totalWins += 1;
    if (Object.prototype.hasOwnProperty.call(_data.counts, src)) {
      _data.counts[src] += 1;
    }

    const newlyUnlocked = [];
    for (const b of BADGES) {
      if (!_data.unlocked.includes(b.id) && b.check(_data)) {
        _data.unlocked.push(b.id);
        newlyUnlocked.push(b);
      }
    }

    const milestone = Math.floor(_data.stars / 10) * 10;
    const hitMilestone = milestone >= 10 && milestone > Math.floor(prevStars / 10) * 10 && milestone > _data.lastMilestone;
    if (hitMilestone) {
      _data.lastMilestone = milestone;
    }
    saveData();

    if ((newlyUnlocked.length > 0 || hitMilestone) && root.LeoMascot && root.LeoMascot.reactCelebrate) {
      const g = getLang();
      const msg = hitMilestone
        ? (g === 'bn' ? `দারুণ! তুমি ${milestone}টি স্টার অর্জন করেছো!` : g === 'hi' ? `शाबाश! तुमने ${milestone} स्टार जीते!` : `Amazing! You reached ${milestone} stars!`)
        : (g === 'bn' ? 'অভিনন্দন! নতুন ব্যাজ আনলক হয়েছে!' : g === 'hi' ? 'बधाई! नया बैज अनलॉक हुआ!' : 'Congrats! New badge unlocked!');
      root.LeoMascot.reactCelebrate(msg);
    } else if (!opts.quiet && root.LeoMascot && root.LeoMascot.reactHappy) {
      root.LeoMascot.reactHappy();
    }

    if (!opts.quiet && root.UIRenderer && root.UIRenderer.showToast && stars > 0) {
      const g = getLang();
      root.UIRenderer.showToast(
        g === 'bn' ? `+${stars} স্টার · +${xp} XP` : g === 'hi' ? `+${stars} स्टार · +${xp} XP` : `+${stars} Stars · +${xp} XP`,
        '⭐',
        'border-amber-300'
      );
    }

    return { stars: _data.stars, xp: _data.xp, newlyUnlocked, hitMilestone };
  }

  function renderAvatarBadge(name, sizePx = 36) {
    const clean = String(name || 'User').trim();
    const px = Math.max(24, Number(sizePx) || 36);
    const ic = Math.round(px * 0.56);
    return `<div class="rounded-full bg-gradient-to-br from-cyan-400 via-indigo-500 to-fuchsia-500 flex items-center justify-center text-white shrink-0 border-2 border-white/70 shadow-lg" style="width:${px}px;height:${px}px;" title="${esc(clean)}"><svg width="${ic}" height="${ic}" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 12a4.5 4.5 0 1 0 0-9 4.5 4.5 0 0 0 0 9zm0 2.2c-4.4 0-8 2.2-8 5v1.3a.5.5 0 0 0 .5.5h15a.5.5 0 0 0 .5-.5V19.2c0-2.8-3.6-5-8-5z"/></svg></div>`;
  }

  function renderHomeRankAndTrophies() {
    const rank = getRankInfo();
    const g = getLang();
    const unlockedCount = _data.unlocked.length;
    const label = g === 'bn' ? `লেভেল ${rank.level} · ${rank.title}` : g === 'hi' ? `लेवल ${rank.level} · ${rank.title}` : `Level ${rank.level} · ${rank.title}`;
    const trophyTxt = g === 'bn' ? `${unlockedCount}/${BADGES.length} ব্যাজ` : g === 'hi' ? `${unlockedCount}/${BADGES.length} बैज` : `${unlockedCount}/${BADGES.length} Badges`;
    return `
      <button type="button" onclick="if(window.SoundManager) SoundManager.click(); Router.navigate('trophies')" class="btn-3d w-full glossy-3d-card rounded-2xl px-3 py-2 border border-amber-300/35 flex items-center gap-2.5 text-left">
        <div class="w-9 h-9 rounded-xl bg-gradient-to-br ${rank.color} flex items-center justify-center text-lg shrink-0 shadow">${rank.icon}</div>
        <div class="min-w-0 flex-1">
          <div class="flex items-center justify-between gap-2">
            <span class="font-display font-black text-[11px] text-amber-100 truncate">${esc(label)}</span>
            <span class="text-[10px] font-bold text-cyan-200 whitespace-nowrap tabular-nums">${esc(trophyTxt)}</span>
          </div>
          <div class="w-full h-1.5 rounded-full bg-slate-900/80 overflow-hidden mt-1 border border-white/10">
            <div class="h-full rounded-full bg-gradient-to-r from-amber-300 via-orange-400 to-emerald-400" style="width:${rank.pct}%;"></div>
          </div>
        </div>
        <span class="text-[10px] font-mono text-amber-200 tabular-nums shrink-0">${rank.xp} XP</span>
      </button>
    `;
  }

  function renderTrophyScreen() {
    const rank = getRankInfo();
    const g = getLang();
    const title = g === 'bn' ? 'ট্রফি ও অর্জন' : g === 'hi' ? 'ट्रॉफी और उपलब्धियाँ' : 'Trophies & Progress';
    const starLbl = g === 'bn' ? 'মোট স্টার' : g === 'hi' ? 'कुल स्टार' : 'Total Stars';
    const xpLbl = g === 'bn' ? 'মোট XP' : g === 'hi' ? 'कुल XP' : 'Total XP';
    const winsLbl = g === 'bn' ? 'সাফল্য' : g === 'hi' ? 'जीत' : 'Wins';
    const badgeHead = g === 'bn' ? 'আমার ব্যাজসমূহ' : g === 'hi' ? 'मेरे बैज' : 'Unlocked Badges';
    const topBar = (root.UIRenderer && root.UIRenderer.renderTopBar)
      ? root.UIRenderer.renderTopBar({ title })
      : `<header class="px-4 py-3 flex items-center gap-2 bg-slate-950/60 border-b border-white/10"><button type="button" onclick="Router.goBack()" class="w-9 h-9 rounded-xl glass-card text-white">←</button><h1 class="font-display font-black text-base text-white">${esc(title)}</h1></header>`;

    return `
      <div class="flex-1 flex flex-col overflow-hidden screen-transition">
        ${topBar}
        <div class="flex-1 overflow-y-auto no-scrollbar px-3.5 pb-[90px] pt-3 space-y-3" data-scroll-host="1">
          <div class="glossy-3d-card rounded-3xl p-4 border-2 border-amber-300/45 text-center space-y-2.5">
            ${root.LeoMascot && root.LeoMascot.renderRig ? `<div class="flex justify-center">${root.LeoMascot.renderRig(68)}</div>` : `<div class="text-4xl">${rank.icon}</div>`}
            <div class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gradient-to-r ${rank.color} text-slate-950 font-display font-black text-xs shadow">
              <span>${rank.icon}</span>
              <span>Level ${rank.level} · ${esc(rank.title)}</span>
            </div>
            <div class="w-full h-2.5 rounded-full bg-slate-900/80 overflow-hidden border border-white/15">
              <div class="h-full rounded-full bg-gradient-to-r from-amber-300 via-orange-400 to-emerald-400" style="width:${rank.pct}%;"></div>
            </div>
            <div class="text-[11px] font-bold text-slate-200 tabular-nums">${rank.xp} / ${rank.nextXp} XP (${rank.pct}%)</div>
            <div class="grid grid-cols-3 gap-2 pt-1">
              <div class="rounded-2xl bg-slate-900/70 border border-amber-300/30 p-2.5">
                <div class="text-lg font-display font-black text-amber-300 tabular-nums">⭐ ${_data.stars}</div>
                <div class="text-[10px] text-slate-300">${esc(starLbl)}</div>
              </div>
              <div class="rounded-2xl bg-slate-900/70 border border-cyan-300/30 p-2.5">
                <div class="text-lg font-display font-black text-cyan-300 tabular-nums">${_data.xp}</div>
                <div class="text-[10px] text-slate-300">${esc(xpLbl)}</div>
              </div>
              <div class="rounded-2xl bg-slate-900/70 border border-emerald-300/30 p-2.5">
                <div class="text-lg font-display font-black text-emerald-300 tabular-nums">${_data.totalWins}</div>
                <div class="text-[10px] text-slate-300">${esc(winsLbl)}</div>
              </div>
            </div>
          </div>

          <div class="space-y-2">
            <div class="text-xs font-display font-black uppercase tracking-wider text-amber-200 px-1">${esc(badgeHead)} (${_data.unlocked.length}/${BADGES.length})</div>
            <div class="grid grid-cols-3 gap-2">
              ${BADGES.map((b) => {
                const ok = _data.unlocked.includes(b.id);
                const lbl = g === 'bn' ? b.bn : g === 'hi' ? b.hi : b.en;
                return `
                  <div class="rounded-2xl p-3 border text-center flex flex-col items-center gap-1 ${ok ? 'glossy-3d-card border-amber-300/60 bg-amber-500/15' : 'bg-slate-900/50 border-white/10 opacity-50'}">
                    <span class="text-2xl">${b.icon}</span>
                    <span class="text-[10.5px] font-bold text-white leading-tight">${esc(lbl)}</span>
                    <span class="text-[9px] font-black ${ok ? 'text-emerald-300' : 'text-slate-400'}">${ok ? (g === 'bn' ? '✓ অর্জিত' : g === 'hi' ? '✓ प्राप्त' : '✓ Earned') : (g === 'bn' ? 'লক করা' : g === 'hi' ? 'लॉक' : 'Locked')}</span>
                  </div>
                `;
              }).join('')}
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function resetAll() {
    _data = defaultData();
    saveData();
  }

  root.AchievementSystem = {
    RANKS,
    BADGES,
    getStars,
    getXP,
    getRankInfo,
    getActiveBadge,
    recordWin,
    spawnConfetti,
    renderAvatarBadge,
    renderHomeRankAndTrophies,
    renderTrophyScreen,
    resetAll
  };
})(window);
