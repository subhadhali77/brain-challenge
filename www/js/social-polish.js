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
  const PLAY_STORE_URL = 'https://play.google.com/store/apps/details?id=com.subha.brainchallenge';
  const SEVEN_DAYS_MS = 7 * 24 * 60 * 60 * 1000;

  let _unsubLeaderboard = null;
  let _liveUsers = [];
  let _leaderboardStatus = 'loading'; // loading | live | offline
  let _selectedStars = 0;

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
  function share({ title, text, url }) {
    const g = getLang();
    const appUrl = url || PLAY_STORE_URL;
    const shareTitle = String(title || 'Brain Challenge');
    const shareBody = String(text || '');
    const fullText = `${shareTitle}\n\n${shareBody}\n\n${g === 'bn' ? 'শিখুন ও খেলুন:' : g === 'hi' ? 'सीखें और खेलें:' : 'Learn & Play:'} ${appUrl}`;

    if (navigator.share) {
      navigator.share({ title: shareTitle, text: `${shareBody}\n\n${appUrl}` }).catch(() => {});
      return;
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(fullText)
        .then(() => showToast(g === 'bn' ? '✓ কপি করা হয়েছে! বন্ধুদের পাঠান।' : g === 'hi' ? '✓ कॉपी किया गया! दोस्तों संग साझा करें।' : '✓ Copied! Ready to share with friends.'))
        .catch(() => showToast(shareTitle));
      return;
    }
    showToast(g === 'bn' ? 'শেয়ার করতে প্রস্তুত!' : g === 'hi' ? 'साझा करने के लिए तैयार!' : 'Ready to share!');
  }

  function inviteFriend() {
    const g = getLang();
    const st = root.StateStore && root.StateStore.state;
    const name = (st && st.player && st.player.name) || 'Friend';
    const score = (st && st.player && st.player.totalScore) || 0;
    const title = g === 'bn' ? 'ব্রেন চ্যালেঞ্জ — আমার সাথে খেলুন!' : g === 'hi' ? 'ब्रेन चैलेंज — मेरे साथ खेलें!' : 'Brain Challenge — Play with Me!';
    const text = g === 'bn'
      ? `আমি ব্রেন চ্যালেঞ্জে ${score} পয়েন্ট অর্জন করেছি (${name})। আদর্শলিপি, গীতা, ১৭টি শিক্ষামূলক গেম ও ১৭টি কুইজ একসাথে খেলুন!`
      : g === 'hi'
        ? `मैंने ब्रेन चैलेंज में ${score} अंक बनाए हैं (${name})। आइए 17 शैक्षिक गेम, गीता और 17 क्विज़ एक साथ खेलें!`
        : `${name} scored ${score} points in Brain Challenge! Join me for 17 educational games, Gita wisdom & 17 quiz categories.`;
    share({ title, text, url: PLAY_STORE_URL });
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

  function getBotPeers(lang) {
    const label = lang === 'bn' ? 'এআই বট' : lang === 'hi' ? 'AI बॉट' : 'AI Bot';
    return [
      { name: 'Aarav', score: 2450, level: 18, isBot: true, botTag: label },
      { name: 'Priya', score: 1980, level: 15, isBot: true, botTag: label },
      { name: 'Rohan', score: 1420, level: 11, isBot: true, botTag: label },
      { name: 'Ananya', score: 980, level: 8, isBot: true, botTag: label }
    ];
  }

  function getInitial(name) {
    const s = String(name || 'P').trim();
    return s ? s.charAt(0).toUpperCase() : 'P';
  }

  function renderLeaderboardScreen() {
    startLeaderboardSync();
    const g = getLang();
    const st = root.StateStore && root.StateStore.state;
    const player = (st && st.player) || { name: 'Player', totalScore: 0, completedLevelsCount: 0 };
    const safeName = String(player.name || 'Player').trim() || 'Player';
    const userScore = Number(player.totalScore || 0);
    const fb = root.FirebaseBackend;

    const merged = _liveUsers.slice();
    const hasMe = merged.some((u) => u.isUser || (fb && fb.uid && u.uid === fb.uid));
    if (!hasMe) {
      merged.push({
        uid: (fb && fb.uid) || 'local-user',
        name: safeName,
        score: userScore,
        level: Number(player.completedLevelsCount || 0) + 1,
        isUser: true,
        isBot: false
      });
    }

    // Pad with clearly labeled AI practice bots if fewer than 5 live players
    if (merged.length < 5) {
      getBotPeers(g).forEach((b) => {
        if (merged.length < 10) merged.push(b);
      });
    }

    merged.sort((a, b) => b.score - a.score);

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
            ${(!fb || !fb.isSignedIn) ? `<div class="text-[10.5px] text-indigo-100/80">${signInHint}</div>` : ''}
          </div>

          <div class="space-y-2">
            ${merged.map((p, idx) => {
              const rank = idx + 1;
              const medal = rank === 1 ? '🥇' : rank === 2 ? '🥈' : rank === 3 ? '🥉' : rank;
              const initial = esc(getInitial(p.name));
              return `
                <div class="glass-card rounded-2xl p-3 flex items-center gap-3 ${p.isUser ? 'border-2 border-amber-300/80 bg-indigo-900/65' : 'border border-white/10'}">
                  <div class="w-8 text-center font-display font-black text-base ${rank <= 3 ? 'text-amber-300' : 'text-slate-300'}">${medal}</div>
                  <div class="w-10 h-10 rounded-full flex items-center justify-center font-black text-sm text-white shrink-0 ${p.isBot ? 'bg-slate-700 border border-slate-500/50' : 'bg-gradient-to-br from-cyan-400 to-indigo-600 border border-white/30'}">${initial}</div>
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
    const g = getLang();
    const title = g === 'bn' ? 'ব্রেন চ্যালেঞ্জ — আমার স্কোর!' : g === 'hi' ? 'ब्रेन चैलेंज — मेरा स्कोर!' : 'Brain Challenge Score!';
    const text = g === 'bn'
      ? `আমি ব্রেন চ্যালেঞ্জে ${score} পয়েন্ট অর্জন করেছি! তুমি কি আমাকে হারাতে পারবে?`
      : g === 'hi'
        ? `मैंने ब्रेन चैलेंज में ${score} अंक प्राप्त किए हैं! क्या आप इसे पार कर सकते हैं?`
        : `I earned ${score} points in Brain Challenge! Can you beat my score?`;
    share({ title, text, url: PLAY_STORE_URL });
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
    share,
    inviteFriend,
    shareRank,
    startLeaderboardSync,
    stopLeaderboardSync,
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
