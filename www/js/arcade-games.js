/**
 * Brain Challenge — Glossy 3D Brain & Kids Arcade Hub (18 Playable Mini-Games)
 * Family-safe & endless procedural levels. Awards Golden Stars, Trophies, and Brain IQ XP.
 * Zero real-money or gambling mechanics. 100% offline/online with crisp SVG & 60fps Canvas visuals.
 */
(function (root) {
  'use strict';

  const LEVEL_KEY = 'bc_arcade_levels_v1';

  function getLang() {
    return root.getGlobalLang ? root.getGlobalLang() : 'en';
  }

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function loadLevels() {
    try { return JSON.parse(localStorage.getItem(LEVEL_KEY) || '{}'); } catch (e) { return {}; }
  }
  let _levels = loadLevels();
  function getLv(id) { return Math.max(1, Number(_levels[id]) || 1); }
  function bumpLv(id) {
    _levels[id] = getLv(id) + 1;
    try { localStorage.setItem(LEVEL_KEY, JSON.stringify(_levels)); } catch (e) {}
  }

  const GAMES = [
    { id: 'baby-dragon', icon: '🐉', grad: 'from-emerald-400 via-teal-500 to-cyan-600', en: 'Baby Dragon Bubble Rescue', bn: 'বেবি ড্রাগন বাবল রেসকিউ', hi: 'बेबी ड्रैगन बबल रेस्क्यू', subEn: 'New! Rescue dragons with math', subBn: 'নতুন! অঙ্ক কষে ড্রাগন উদ্ধার', subHi: 'नया! गणित से ड्रैगन बचाओ' },
    { id: 'water-sort', icon: '🧪', grad: 'from-cyan-400 via-sky-500 to-fuchsia-600', en: 'Crystal Water Sort', bn: 'ওয়াটার কালার সর্ট পাজল', hi: 'क्रिस्टल वॉटर सॉर्ट', subEn: 'Pour glowing glass tubes', subBn: 'জলের মিষ্টি শব্দ ও সুর', subHi: 'चमकते ग्लास ट्यूब सजाओ' },
    { id: 'chess', icon: '♟️', grad: 'from-amber-400 via-yellow-500 to-slate-800', en: 'Chess Master', bn: 'ক্লাসিক ও জুনিয়র দাবা', hi: 'चेस मास्टर (शतरंज)', subEn: 'vs AI, 2P & Room Code', subBn: 'AI, 2P ও রুম কোড', subHi: 'AI, 2P व रूम कोड' },
    { id: 'ludo', icon: '🎲', grad: 'from-rose-500 via-amber-400 to-emerald-500', en: '4-Player Ludo Arena', bn: '৪-প্লেয়ার লুডো অ্যারেনা', hi: '4-प्लेयर लूडो अरीना', subEn: '2–4P Pass, AI & Room', subBn: '২–৪ জন, AI ও রুম কোড', subHi: '2–4 खिलाड़ी, AI व रूम' },
    { id: 'snakes-ladders', icon: '🐍', grad: 'from-emerald-400 via-teal-500 to-amber-500', en: 'Snakes & Ladders', bn: 'সাপ-লুডো', hi: 'साँप-सीढ़ी', subEn: '2–4P classic neon board', subBn: '২–৪ জন, AI ও রুম কোড', subHi: '2–4 खिलाड़ी नियॉन बोर्ड' },
    { id: 'carrom', icon: '<svg width="26" height="26" viewBox="0 0 28 28" aria-hidden="true"><rect x="2" y="2" width="24" height="24" rx="4" fill="#fde68a" stroke="#7c2d12" stroke-width="3"/><circle cx="6" cy="6" r="2.2" fill="#0f172a"/><circle cx="22" cy="6" r="2.2" fill="#0f172a"/><circle cx="6" cy="22" r="2.2" fill="#0f172a"/><circle cx="22" cy="22" r="2.2" fill="#0f172a"/><circle cx="14" cy="14" r="3.2" fill="#e11d48" stroke="#7c2d12" stroke-width="1"/></svg>', grad: 'from-amber-600 via-orange-700 to-rose-950', en: 'Carrom Board 3D', bn: 'ক্যারাম বোর্ড', hi: 'कैरम बोर्ड 3D', subEn: 'Rosewood, striker slider & Queen', subBn: 'রোজউড বোর্ড ও স্ট্রাইকার স্লাইডার', subHi: 'रोज़वुड बोर्ड व स्ट्राइकर स्लाइडर' },
    { id: 'archery', icon: '🏹', grad: 'from-emerald-500 via-teal-600 to-cyan-800', en: 'Archery 3D', bn: 'তীর-ধনুক (Archery)', hi: 'तीरंदाजी 3D', subEn: 'Wind drift & bullseye physics', subBn: 'বাতাস, লক্ষ্য ও বুলসআই', subHi: 'हवा और बुल्सआई निशाना' },
    { id: 'picture-mystery', icon: '📸', grad: 'from-sky-400 via-indigo-500 to-amber-500', en: 'Picture Mystery', bn: 'ছবি দেখে চেনা', hi: 'तस्वीर पहचानो', subEn: 'Real photos: Leaders & World', subBn: 'আসল ছবি দেখে চেনা (নেতা, প্রাণী)', subHi: 'असली तस्वीर से पहचानो' },
    { id: 'sudoku', icon: '🔢', grad: 'from-indigo-400 via-cyan-500 to-fuchsia-600', en: 'Sudoku 4×4 & 9×9', bn: 'সুডোকু (4×4 ও 9×9)', hi: 'सुडोकू 4×4 और 9×9', subEn: 'Junior & Classic infinite', subBn: 'জুনিয়র ও ক্লাসিক পাজল', subHi: 'जूनियर और क्लासिक पज़ल' },
    { id: 'arrow-tap', icon: '🏹', grad: 'from-cyan-400 via-blue-500 to-indigo-700', en: 'Arrow Tap Away', bn: 'তীর জট পাজল', hi: 'एरो टैप पज़ल', subEn: 'Clear arrows in order', subBn: 'সঠিক ক্রমে তীর সরাও', subHi: 'सही क्रम में तीर हटाओ' },
    { id: 'neon-xo', icon: '❌', grad: 'from-fuchsia-500 via-purple-600 to-cyan-500', en: 'Neon Tic Tac Toe', bn: 'নিয়ন টিক ট্যাক টো', hi: 'नियॉन टिक टैक टो', subEn: 'vs AI, 2P & Room Code', subBn: 'AI, 2P ও রুম কোড', subHi: 'AI, 2P व रूम कोड' },
    { id: 'road-hop', icon: '🐥', grad: 'from-emerald-400 via-teal-500 to-sky-600', en: 'Safe Road Hop', bn: 'সেফ রোড হপ', hi: 'सेफ़ रोड हॉप', subEn: 'Hop on right stone', subBn: 'সঠিক পাথরে লাফ দাও', subHi: 'सही पत्थर पर कूदो' },
    { id: 'match3', icon: '💎', grad: 'from-fuchsia-500 via-pink-500 to-amber-500', en: 'Neon Gem Match-3', bn: 'নিয়ন জেম ম্যাচ-৩ ব্লাস্ট', hi: 'नियॉन जेम मैच-3 ब्लास्ट', subEn: 'Swap & combo shockwaves', subBn: '৩টি রত্ন ও কম্বো ব্লাস্ট', subHi: '3 रत्न मिलाओ व कॉम्बो' },
    { id: 'piggy-bank', icon: '🐷', grad: 'from-amber-400 via-orange-500 to-pink-600', en: 'Piggy Bank Counter', bn: 'পিগি ব্যাংক গণনা', hi: 'पिगी बैंक काउंट', subEn: 'Catch target sums', subBn: 'সঠিক সংখ্যা ধরো', subHi: 'सही संख्या पकड़ो' },
    { id: 'animal-race', icon: '🐇', grad: 'from-lime-400 via-emerald-500 to-teal-700', en: 'Animal Sprint Race', bn: 'অ্যানিম্যাল স্প্রিন্ট', hi: 'एनिमल स्प्रिंट रेस', subEn: 'Tap fast to win', subBn: 'সঠিক শব্দে দৌড়াও', subHi: 'सही शब्द से दौड़ो' },
    { id: 'kitchen-chef', icon: '👨‍🍳', grad: 'from-orange-400 via-amber-500 to-red-500', en: 'Yummy Kitchen Chef', bn: 'ইয়াম্মি কিচেন শেফ', hi: 'यम्मी किचन शेफ', subEn: 'Healthy plate orders', subBn: 'স্বাস্থ্যকর খাবার সাজাও', subHi: 'सेहतमंद थाली बनाओ' },
    { id: 'balloon-pop', icon: '🎈', grad: 'from-sky-400 via-violet-500 to-fuchsia-600', en: 'Magic Balloon Pop', bn: 'ম্যাজিক বেলুন পপ', hi: 'मैजिक बैलून पॉप', subEn: 'Pop letter & shape', subBn: 'সঠিক বেলুন ফাটাও', subHi: 'सही गुब्बारा फोड़ो' },
    { id: 'shape-jigsaw', icon: '🧩', grad: 'from-yellow-400 via-amber-500 to-indigo-600', en: 'Shape & Jigsaw', bn: 'শেপ ও জিগস', hi: 'शेप और जिगसॉ', subEn: 'Match 3D silhouettes', subBn: 'আকার দেখে বসাও', subHi: 'आकार से मिलाओ' },
    { id: 'matrix-flip', icon: '🃏', grad: 'from-cyan-400 via-teal-500 to-blue-700', en: 'Card Match Matrix (3D Flip)', bn: '৩ডি ফ্লিপ চ্যালেঞ্জ: কার্ড ম্যাচ ম্যাট্রিক্স', hi: '3D फ्लिप चैलेंज: कार्ड मैच मैट्रिक्स', subEn: '3D Flip Challenge · Match pairs fast', subBn: '৩ডি কার্ড উল্টে জোড়া খুঁজে বের করো', subHi: '3D कार्ड पलटकर सही जोड़ी मिलाओ' },
    { id: 'word-rocket', icon: '🚀', grad: 'from-sky-400 via-indigo-500 to-violet-700', en: 'Word Spelling Rocket', bn: 'শব্দ রকেট বানান', hi: 'शब्द स्पेलिंग रॉकेट', subEn: 'Unscramble to launch', subBn: 'বানান মিলিয়ে রকেট ওড়াও', subHi: 'शब्द बनाकर रॉकेट उड़ाओ' },
    { id: 'math-bridge', icon: '🌉', grad: 'from-amber-400 via-orange-500 to-rose-600', en: 'Math Bridge Builder', bn: 'গণিত সেতু নির্মাতা', hi: 'गणित पुल निर्माता', subEn: 'Solve +, −, × planks', subBn: 'অঙ্ক কষে সেতু গড়ো', subHi: '+, −, × हल कर पुल बनाओ' },
    { id: 'flag-explorer', icon: '🧭', grad: 'from-emerald-400 via-cyan-500 to-blue-700', en: 'Flag & Map Explorer', bn: 'পতাকা ও মানচিত্র', hi: 'ध्वज और मानचित्र', subEn: 'Countries & capitals', subBn: 'দেশ, রাজ্য ও রাজধানী', subHi: 'देश, राज्य और राजधानी' },
    { id: 'pattern-lock', icon: '🔐', grad: 'from-purple-500 via-fuchsia-500 to-pink-600', en: 'Pattern & Logic Lock', bn: 'প্যাটার্ন ও লজিক লক', hi: 'पैटर्न और लॉजिक लॉक', subEn: 'Crack sequence chests', subBn: 'যুক্তি মিলিয়ে তালা খোলো', subHi: 'क्रम सुलझाकर ताला खोलो' },
    { id: 'sky-aviator', icon: '✈️', grad: 'from-sky-400 via-indigo-500 to-fuchsia-600', en: 'Sky Aviator Flight', bn: 'স্কাই অ্যাভিয়েটর ফ্লাইট', hi: 'स्काई एविएटर फ़्लाइट', subEn: 'Math boost & collect stars', subBn: 'অঙ্ক কষে স্টার বাড়াও', subHi: 'गणित बूस्ट से स्टार जीतो' },
    { id: 'meteor-blaster', icon: '☄️', grad: 'from-cyan-400 via-violet-600 to-rose-600', en: 'Meteor Math Blaster', bn: 'উল্কা গণিত ব্লাস্টার', hi: 'मीटियर मैथ ब्लास्टर', subEn: 'Blast matching meteors', subBn: 'সঠিক সংখ্যার উল্কা ফাটাও', subHi: 'सही उल्का पर निशाना साधो' },
    { id: 'merge-2048', icon: '🔢', grad: 'from-amber-400 via-pink-500 to-indigo-600', en: '2048 Number Merge', bn: '২০৪৮ নম্বর মার্জ', hi: '2048 नंबर मर्ज', subEn: 'Slide & double tiles', subBn: 'স্লাইড করে সংখ্যা বাড়াও', subHi: 'स्लाइड कर नंबर जोड़ो' },
    { id: 'neural-pulse', icon: '⚡', grad: 'from-fuchsia-500 via-purple-600 to-indigo-700', en: 'Neural Pulse Sequence', bn: 'অডিও ও ভিজ্যুয়াল পালস: নিউরাল সিকোয়েন্স', hi: 'ऑडियो + विज़ुअल पल्स: न्यूरल सीक्वेंस', subEn: 'Audio + Visual Pulse memory test', subBn: 'শব্দ ও আলোর ছন্দ মনে রেখে ট্যাপ করো', subHi: 'आवाज़ और रोशनी का क्रम दोहराओ' }
  ];

  const UI = {
    en: { hubTitle: '27-Game Crystal & Brain Arcade', hubSub: 'Baby Dragon, Archery, Carrom, Water Sort, Chess, Ludo & Room Codes!', play: 'Play', lv: 'Lv', win: 'Stage Cleared!', nextLv: 'Next Stage', retry: 'Play Again', backHub: 'All Games', home: 'Home', hint: 'Hint', hearts: 'Lives', score: 'Score', moves: 'Moves' },
    bn: { hubTitle: '২৭টি প্রিমিয়াম ব্রেন আর্কেড গেম', hubSub: 'বেবি ড্রাগন, তীর-ধনুক, ক্যারাম, ওয়াটার সর্ট, দাবা, লুডো ও সাপ-লুডো!', play: 'খেলো', lv: 'লেভেল', win: 'দারুণ জিতেছ!', nextLv: 'পরবর্তী লেভেল', retry: 'আবার খেলো', backHub: 'সব গেম', home: 'হোম', hint: 'হিন্ট', hearts: 'লাইফ', score: 'স্কোর', moves: 'চাল' },
    hi: { hubTitle: '27-गेम क्रिस्टल व ब्रेन आर्केड', hubSub: 'बेबी ड्रैगन, तीरंदाजी, कैरम, वॉटर सॉर्ट, चेस, लूडो और रूम कोड!', play: 'खेलो', lv: 'लेवल', win: 'शाबाश! जीत गए!', nextLv: 'अगला लेवल', retry: 'फिर खेलो', backHub: 'सभी गेम', home: 'होम', hint: 'हिंट', hearts: 'दिल', score: 'स्कोर', moves: 'चाल' }
  };
  function ui() { return UI[getLang()] || UI.en; }

  let _activeGame = null;
  let _timer = null;
  let _rafId = null;

  function clearTimers() {
    if (_timer) { clearInterval(_timer); _timer = null; }
    if (_rafId) { cancelAnimationFrame(_rafId); _rafId = null; }
    if (typeof cleanupJigDrag === 'function') cleanupJigDrag();
    if (root.BabyDragonBubble && typeof root.BabyDragonBubble.cleanup === 'function') {
      root.BabyDragonBubble.cleanup();
    }
    if (root.CrystalArcadePlus && typeof root.CrystalArcadePlus.cleanup === 'function') {
      root.CrystalArcadePlus.cleanup();
    }
  }

  let _lastWinInfo = { stars: 2, xp: 20 };

  function rewardWin(gameId, stars = 2, _legacy1 = 0, _legacy2 = 0, xp = 20) {
    bumpLv(gameId);
    const earnedStars = stars >= 3 ? 3 : stars <= 1 ? 1 : (stars > 4 ? 3 : stars);
    const earnedXp = Math.max(15, xp > 60 ? 35 : xp);
    _lastWinInfo = { stars: earnedStars, xp: earnedXp };
    if (root.SoundManager && root.SoundManager.celebrate) root.SoundManager.celebrate();
    else if (root.SoundManager && root.SoundManager.correct) root.SoundManager.correct();
    if (root.AchievementSystem && root.AchievementSystem.recordWin) {
      root.AchievementSystem.recordWin({ source: 'arcade', stars: earnedStars, xp: earnedXp });
    }
    if (root.AchievementSystem && root.AchievementSystem.spawnConfetti) {
      root.AchievementSystem.spawnConfetti(32);
    }
    if (root.AdMobEngine && root.AdMobEngine.recordLevelComplete) {
      root.AdMobEngine.recordLevelComplete();
    }
  }

  function warmChime(kind = 'checkpoint', fallbackFreq = 523.25, fallbackDur = 0.09) {
    if (root.NaturalAmbientAudio && root.NaturalAmbientAudio.playChime) {
      root.NaturalAmbientAudio.playChime(kind);
    } else if (root.SoundManager && root.SoundManager.playTone) {
      root.SoundManager.playTone(fallbackFreq, fallbackDur, 'sine', 0, 'chime');
    }
  }

  function oopsFeedback() {
    warmChime('gentle', 293.66, 0.16);
    if (root.HapticManager) root.HapticManager.trigger([40, 25, 40]);
  }

  function getStarsCount() {
    return (root.AchievementSystem && root.AchievementSystem.getStars) ? root.AchievementSystem.getStars() : 0;
  }

  function gameHeader(game, extra = '') {
    const t = ui();
    const title = game[getLang()] || game.en;
    return `
      <header class="flex items-center justify-between gap-2 px-3 pt-3 pb-2 shrink-0 bg-slate-950/60 backdrop-blur-md border-b border-white/10">
        <div class="flex items-center gap-1.5 shrink-0">
          <button type="button" onclick="SoundManager.click(); ArcadeGames.openHub()" aria-label="${esc(t.backHub)}" class="btn-3d w-9 h-9 rounded-xl glass-card flex items-center justify-center text-white text-base">←</button>
          <button type="button" onclick="SoundManager.click(); ArcadeGames.clearTimers(); Router.navigate('home')" aria-label="${esc(t.home)}" class="btn-3d w-9 h-9 rounded-xl glass-card flex items-center justify-center text-white text-sm">🏠</button>
        </div>
        <div class="min-w-0 text-center flex-1">
          <h1 class="font-display font-black text-[13px] text-white truncate">${game.icon} ${esc(title)}</h1>
          <div class="text-[10px] font-bold text-amber-300 tabular-nums">${esc(t.lv)} ${getLv(game.id)}</div>
        </div>
        <div class="shrink-0">${extra || `<button type="button" onclick="SoundManager.click(); ArcadeGames.clearTimers(); Router.navigate('trophies')" class="px-2.5 py-1 rounded-xl bg-amber-400/20 border border-amber-300/40 text-xs font-black text-amber-200 tabular-nums">⭐ ${getStarsCount()}</button>`}</div>
      </header>
    `;
  }

  function winBanner(gameId, msg = null) {
    const t = ui();
    const starRow = '⭐'.repeat(_lastWinInfo.stars) + '☆'.repeat(Math.max(0, 3 - _lastWinInfo.stars));
    return `
      <div class="glossy-3d-card rounded-3xl p-4 text-center space-y-2.5 border-2 border-emerald-400/80 bg-emerald-950/40">
        <div class="text-4xl">🏆</div>
        <div class="font-display font-black text-base text-emerald-300">${esc(msg || t.win)}</div>
        <div class="text-lg tracking-wider">${starRow}</div>
        <div class="text-xs font-bold text-amber-200">+${_lastWinInfo.stars} ⭐ · +${_lastWinInfo.xp} IQ XP</div>
        <div class="grid grid-cols-2 gap-2">
          <button type="button" onclick="ArcadeGames.openHub()" class="btn-3d glass-card py-2.5 rounded-xl font-bold text-xs text-white">${esc(t.backHub)}</button>
          <button type="button" onclick="ArcadeGames.launch('${gameId}')" class="btn-3d btn-3d-gold py-2.5 rounded-xl font-display font-black text-xs text-void">${esc(t.nextLv)} →</button>
        </div>
      </div>
    `;
  }

  /* --------------------------------------------------------------------------
   * GAME 1: Arrow Tap Away Puzzle (তীর জট পাজল)
   * -------------------------------------------------------------------------- */
  const ARROW_DIRS = [
    { k: 'U', sym: '↑', dr: -1, dc: 0, bg: 'from-cyan-400 to-blue-600' },
    { k: 'D', sym: '↓', dr: 1, dc: 0, bg: 'from-amber-400 to-orange-600' },
    { k: 'L', sym: '←', dr: 0, dc: -1, bg: 'from-fuchsia-400 to-purple-600' },
    { k: 'R', sym: '→', dr: 0, dc: 1, bg: 'from-emerald-400 to-teal-600' }
  ];
  let _arrow = { size: 4, grid: [], hearts: 3, hintIdx: -1, status: 'play' };

  function isArrowFree(grid, size, r, c) {
    const cell = grid[r][c];
    if (!cell) return false;
    let nr = r + cell.dr, nc = c + cell.dc;
    while (nr >= 0 && nr < size && nc >= 0 && nc < size) {
      if (grid[nr][nc]) return false;
      nr += cell.dr;
      nc += cell.dc;
    }
    return true;
  }

  function initArrowTap() {
    const lv = getLv('arrow-tap');
    const size = lv <= 2 ? 4 : lv <= 5 ? 5 : 6;
    const grid = Array.from({ length: size }, () => Array(size).fill(null));
    // Construct guaranteed-solvable board by placing arrows pointing outward/empty from peel order
    const coords = [];
    for (let r = 0; r < size; r++) for (let c = 0; c < size; c++) coords.push([r, c]);
    // Randomly fill cells so that at least one cell stays unobstructed at every step
    const fillCount = Math.min(size * size - 2, Math.max(8, size * 2 + lv));
    let placed = [];
    let attempts = 0;
    while (placed.length < fillCount && attempts < 500) {
      attempts++;
      const r = Math.floor(Math.random() * size);
      const c = Math.floor(Math.random() * size);
      if (grid[r][c]) continue;
      // Pick a direction whose ray has NO already-placed blocking arrows
      const validDirs = ARROW_DIRS.filter((d) => {
        let nr = r + d.dr, nc = c + d.dc;
        while (nr >= 0 && nr < size && nc >= 0 && nc < size) {
          if (grid[nr][nc]) return false;
          nr += d.dr;
          nc += d.dc;
        }
        return true;
      });
      if (!validDirs.length) continue;
      const pick = validDirs[Math.floor(Math.random() * validDirs.length)];
      grid[r][c] = { ...pick };
      placed.push([r, c]);
    }
    _arrow = { size, grid, hearts: 3, hintIdx: -1, status: 'play' };
  }

  function arrowTap(r, c) {
    if (_arrow.status !== 'play') return;
    if (!_arrow.grid[r][c]) return;
    if (isArrowFree(_arrow.grid, _arrow.size, r, c)) {
      warmChime('checkpoint', 523.25, 0.09);
      if (root.HapticManager) root.HapticManager.trigger(12);
      _arrow.grid[r][c] = null;
      _arrow.hintIdx = -1;
      const left = _arrow.grid.flat().filter(Boolean).length;
      if (left === 0) {
        _arrow.status = 'win';
        rewardWin('arrow-tap', 8, 7, 2, 16);
      }
    } else {
      oopsFeedback();
      _arrow.hearts -= 1;
      if (_arrow.hearts <= 0) {
        _arrow.status = 'lose';
      }
    }
    redraw();
  }

  function arrowHint() {
    if (_arrow.status !== 'play') return;
    for (let r = 0; r < _arrow.size; r++) {
      for (let c = 0; c < _arrow.size; c++) {
        if (isArrowFree(_arrow.grid, _arrow.size, r, c)) {
          _arrow.hintIdx = r * _arrow.size + c;
          if (root.SoundManager) root.SoundManager.click();
          redraw();
          return;
        }
      }
    }
  }

  function renderArrowTap(game) {
    const t = ui();
    const cellsLeft = _arrow.grid.flat().filter(Boolean).length;
    return `
      ${gameHeader(game, `<span class="text-xs font-bold text-rose-300">${'❤️'.repeat(_arrow.hearts)}${'🖤'.repeat(3 - _arrow.hearts)}</span>`)}
      <div class="flex-1 overflow-y-auto no-scrollbar px-4 pb-[84px] space-y-3">
        <div class="flex items-center justify-between text-xs font-bold text-purple-100">
          <span class="tabular-nums">${cellsLeft} arrows left</span>
          <button type="button" onclick="ArcadeGames.arrowHint()" class="btn-3d px-3 py-1.5 rounded-xl bg-amber-400 text-void font-black text-[11px]">💡 ${esc(t.hint)}</button>
        </div>
        <div class="glossy-3d-card rounded-3xl p-3 mx-auto" style="max-width:350px;">
          <div class="grid gap-2" style="grid-template-columns:repeat(${_arrow.size}, minmax(0,1fr));">
            ${_arrow.grid.map((row, r) => row.map((cell, c) => {
              const idx = r * _arrow.size + c;
              if (!cell) return `<div class="aspect-square rounded-xl bg-black/20 border border-white/5"></div>`;
              const isHint = _arrow.hintIdx === idx;
              return `
                <button type="button" onclick="ArcadeGames.arrowTap(${r},${c})" class="btn-3d aspect-square rounded-xl bg-gradient-to-br ${cell.bg} flex items-center justify-center text-white font-black text-2xl shadow-lg border-2 ${isHint ? 'border-amber-200 ring-4 ring-amber-300/80 scale-105' : 'border-white/35'}">
                  ${cell.sym}
                </button>
              `;
            }).join('')).join('')}
          </div>
        </div>
        ${_arrow.status === 'win' ? winBanner('arrow-tap') : ''}
        ${_arrow.status === 'lose' ? `
          <div class="glossy-3d-card rounded-3xl p-4 text-center space-y-2 border-2 border-rose-400">
            <div class="text-3xl">💔</div>
            <div class="font-bold text-sm text-rose-200">Oops! All 3 hearts used. Try clearing the outer arrows first!</div>
            <button type="button" onclick="ArcadeGames.launch('arrow-tap')" class="btn-3d btn-3d-pink w-full py-2.5 rounded-xl font-black text-xs text-white">${esc(t.retry)}</button>
          </div>
        ` : ''}
      </div>
    `;
  }

  /* --------------------------------------------------------------------------
   * GAME 2: Neon Tic Tac Toe (Play vs AI + 2-Player Pass & Play)
   * -------------------------------------------------------------------------- */
  let _xo = { board: Array(9).fill(''), turn: 'X', mode: 'ai', diff: 'medium', winner: null, winLine: [] };
  const XO_LINES = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];

  function checkXoWinner(b) {
    for (const line of XO_LINES) {
      const [a, c, d] = line;
      if (b[a] && b[a] === b[c] && b[a] === b[d]) return { winner: b[a], line };
    }
    if (b.every(Boolean)) return { winner: 'DRAW', line: [] };
    return null;
  }

  function minimax(b, isMax) {
    const res = checkXoWinner(b);
    if (res) return res.winner === 'O' ? 10 : res.winner === 'X' ? -10 : 0;
    let best = isMax ? -100 : 100;
    for (let i = 0; i < 9; i++) {
      if (b[i]) continue;
      b[i] = isMax ? 'O' : 'X';
      const val = minimax(b, !isMax);
      b[i] = '';
      best = isMax ? Math.max(best, val) : Math.min(best, val);
    }
    return best;
  }

  function pickAiMove() {
    const empty = _xo.board.map((v, i) => v ? -1 : i).filter((i) => i >= 0);
    if (!empty.length) return -1;
    if (_xo.diff === 'easy') return empty[Math.floor(Math.random() * empty.length)];
    if (_xo.diff === 'medium' && Math.random() < 0.45) return empty[Math.floor(Math.random() * empty.length)];
    let bestScore = -999, move = empty[0];
    for (const i of empty) {
      _xo.board[i] = 'O';
      const score = minimax(_xo.board, false);
      _xo.board[i] = '';
      if (score > bestScore) { bestScore = score; move = i; }
    }
    return move;
  }

  function initNeonXo() {
    _xo.board = Array(9).fill('');
    _xo.turn = 'X';
    _xo.winner = null;
    _xo.winLine = [];
  }

  function xoCreateRoom() {
    if (!root.CrystalArcadePlus) return;
    root.CrystalArcadePlus.FriendRooms.create('neon-xo', { board: _xo.board, turn: _xo.turn, winner: _xo.winner, winLine: _xo.winLine }, (r) => {
      if (r && Array.isArray(r.board)) { _xo.board = r.board; _xo.turn = r.turn || 'X'; _xo.winner = r.winner || null; _xo.winLine = r.winLine || []; redraw(); }
    });
    _xo.mode = 'room';
    redraw();
  }
  function xoJoinRoom(code) {
    if (!root.CrystalArcadePlus) return;
    root.CrystalArcadePlus.FriendRooms.join('neon-xo', code, (r) => {
      if (r && Array.isArray(r.board)) { _xo.board = r.board; _xo.turn = r.turn || 'X'; _xo.winner = r.winner || null; _xo.winLine = r.winLine || []; redraw(); }
    });
    _xo.mode = 'room';
    redraw();
  }

  function xoTap(idx) {
    if (_xo.winner || _xo.board[idx]) return;
    _xo.board[idx] = _xo.turn;
    if (root.CrystalArcadePlus && root.CrystalArcadePlus.CrystalAudio) {
      root.CrystalArcadePlus.CrystalAudio.tapTung(_xo.turn === 'X' ? 1.15 : 0.92);
    } else {
      warmChime(_xo.turn === 'X' ? 'checkpoint' : 'bell', _xo.turn === 'X' ? 523.25 : 392, 0.08);
    }
    const res = checkXoWinner(_xo.board);
    if (res) {
      _xo.winner = res.winner;
      _xo.winLine = res.line;
      if (res.winner === 'X') rewardWin('neon-xo', 6, 5, 1, 10);
      else if (res.winner === 'O' && _xo.mode === 'ai') oopsFeedback();
      if (_xo.mode === 'room' && root.CrystalArcadePlus) root.CrystalArcadePlus.FriendRooms.push({ board: _xo.board, turn: _xo.turn, winner: _xo.winner, winLine: _xo.winLine });
      redraw();
      return;
    }
    _xo.turn = _xo.turn === 'X' ? 'O' : 'X';
    if (_xo.mode === 'room' && root.CrystalArcadePlus) root.CrystalArcadePlus.FriendRooms.push({ board: _xo.board, turn: _xo.turn, winner: null, winLine: [] });
    redraw();
    if (_xo.mode === 'ai' && _xo.turn === 'O') {
      setTimeout(() => {
        if (_activeGame !== 'neon-xo' || _xo.winner) return;
        const m = pickAiMove();
        if (m >= 0) xoTap(m);
      }, 360);
    }
  }

  function xoSetMode(mode, diff = null) {
    _xo.mode = mode;
    if (diff) _xo.diff = diff;
    if (mode !== 'room' && root.CrystalArcadePlus) root.CrystalArcadePlus.FriendRooms.leave();
    initNeonXo();
    redraw();
  }

  function renderNeonXo(game) {
    const t = ui();
    const statusText = _xo.winner === 'DRAW' ? 'It is a Draw!' : _xo.winner ? `${_xo.winner} Wins!` : `Turn: ${_xo.turn}`;
    return `
      ${gameHeader(game, `<span class="text-xs font-display font-black text-electricCyan">${esc(statusText)}</span>`)}
      <div class="flex-1 overflow-y-auto no-scrollbar px-4 pb-[84px] space-y-3">
        <div class="grid grid-cols-3 gap-1.5">
          <button type="button" onclick="ArcadeGames.xoSetMode('ai')" class="btn-3d py-2 rounded-xl text-[10.5px] font-bold ${_xo.mode === 'ai' ? 'bg-cyan-400 text-void font-black' : 'glass-card text-white'}">🤖 বনাম AI</button>
          <button type="button" onclick="ArcadeGames.xoSetMode('2p')" class="btn-3d py-2 rounded-xl text-[10.5px] font-bold ${_xo.mode === '2p' ? 'bg-pink-500 text-white font-black' : 'glass-card text-white'}">👥 2-প্লেয়ার</button>
          <button type="button" onclick="ArcadeGames.xoSetMode('room')" class="btn-3d py-2 rounded-xl text-[10.5px] font-bold ${_xo.mode === 'room' ? 'bg-emerald-400 text-void font-black' : 'glass-card text-white'}">🌐 রুম কোড</button>
        </div>
        ${_xo.mode === 'room' && root.CrystalArcadePlus ? root.CrystalArcadePlus.FriendRooms.renderRoomPanel('neon-xo', 'Neon Tic Tac Toe', 'ArcadeGames.xoCreateRoom()', 'ArcadeGames.xoJoinRoom') : ''}
        ${_xo.mode === 'ai' ? `
          <div class="grid grid-cols-3 gap-2">
            ${['easy', 'medium', 'hard'].map((d) => `
              <button type="button" onclick="ArcadeGames.xoSetMode('ai','${d}')" class="btn-3d py-1.5 rounded-xl text-[11px] font-bold uppercase ${_xo.diff === d ? 'bg-amber-400 text-void font-black' : 'glass-card text-purple-100'}">${d}</button>
            `).join('')}
          </div>
        ` : ''}
        <div class="mx-auto rounded-3xl p-3 bg-[#090418] border-2 border-cyan-400/60 shadow-[0_0_32px_rgba(0,240,255,0.28)]" style="max-width:320px;">
          <div class="grid grid-cols-3 gap-2.5">
            ${_xo.board.map((v, i) => {
              const hot = _xo.winLine.includes(i);
              const colorCls = v === 'X' ? 'text-cyan-300 drop-shadow-[0_0_12px_rgba(0,240,255,0.9)]' : 'text-pink-400 drop-shadow-[0_0_12px_rgba(255,46,147,0.9)]';
              return `
                <button type="button" onclick="ArcadeGames.xoTap(${i})" class="btn-3d aspect-square rounded-2xl bg-[#150C33] border-2 ${hot ? 'border-amber-300 bg-amber-400/20' : 'border-purple-400/40'} flex items-center justify-center font-display font-black text-5xl ${colorCls}">
                  ${v}
                </button>
              `;
            }).join('')}
          </div>
        </div>
        <button type="button" onclick="ArcadeGames.xoSetMode('${_xo.mode}')" class="btn-3d btn-3d-gold w-full py-3 rounded-2xl font-display font-black text-xs text-void">${esc(t.retry)}</button>
      </div>
    `;
  }

  /* --------------------------------------------------------------------------
   * GAME 3: Safe Road Hop
   * -------------------------------------------------------------------------- */
  let _hop = { row: 0, total: 5, target: 'A', options: [], status: 'play' };
  const HOP_SYMBOLS = ['A', 'B', 'C', 'D', 'E', '1', '2', '3', '4', '5', 'অ', 'আ', 'ক', 'ख'];
  function nextHopRow() {
    const pool = [...HOP_SYMBOLS].sort(() => Math.random() - 0.5).slice(0, 3);
    _hop.target = pool[Math.floor(Math.random() * pool.length)];
    _hop.options = pool;
  }
  function initRoadHop() { _hop = { row: 0, total: 5 + Math.min(4, Math.floor(getLv('road-hop') / 2)), target: 'A', options: [], status: 'play' }; nextHopRow(); }
  function hopTap(sym) {
    if (_hop.status !== 'play') return;
    if (sym === _hop.target) {
      warmChime('checkpoint', 587.33, 0.09);
      _hop.row += 1;
      if (_hop.row >= _hop.total) { _hop.status = 'win'; rewardWin('road-hop', 6, 5, 2, 12); }
      else nextHopRow();
    } else { oopsFeedback(); }
    redraw();
  }
  function renderRoadHop(game) {
    return `
      ${gameHeader(game, `<span class="text-xs font-bold text-emerald-300 tabular-nums">${_hop.row}/${_hop.total}</span>`)}
      <div class="flex-1 overflow-y-auto no-scrollbar px-4 pb-[84px] space-y-3">
        <div class="glossy-3d-card rounded-3xl p-4 text-center space-y-3">
          <div class="text-sm font-bold text-amber-200">Help 🐥 hop onto: <span class="text-3xl font-display font-black text-white align-middle ml-1">${esc(_hop.target)}</span></div>
          <div class="flex items-center justify-center gap-1.5 py-2">
            ${Array.from({ length: _hop.total }, (_, i) => `<div class="w-8 h-8 rounded-full flex items-center justify-center text-sm border ${i < _hop.row ? 'bg-emerald-400 border-white text-void' : i === _hop.row ? 'bg-amber-400 border-white animate-bounce' : 'bg-sky-900/60 border-sky-400/40'}">${i === _hop.row ? '🐥' : i < _hop.row ? '✓' : '·'}</div>`).join('')}
          </div>
          <div class="grid grid-cols-3 gap-3 pt-2">
            ${_hop.options.map((s) => `<button type="button" onclick="ArcadeGames.hopTap('${s}')" class="btn-3d aspect-square rounded-2xl bg-gradient-to-br from-emerald-400 to-teal-700 border-2 border-white/50 text-white font-display font-black text-3xl shadow-lg">${esc(s)}</button>`).join('')}
          </div>
        </div>
        ${_hop.status === 'win' ? winBanner('road-hop') : ''}
      </div>
    `;
  }

  /* --------------------------------------------------------------------------
   * GAME 4: Fruity Match-3 Puzzle
   * -------------------------------------------------------------------------- */
  const FRUITS = ['💎', '🔮', '💠', '⭐', '🌟'];
  let _m3 = { n: 5, grid: [], sel: -1, score: 0, target: 60, moves: 12, status: 'play', combo: 0 };
  function randFruit() { return FRUITS[Math.floor(Math.random() * FRUITS.length)]; }
  function findMatches(g, n) {
    const hit = new Set();
    for (let r = 0; r < n; r++) {
      for (let c = 0; c < n - 2; c++) {
        const i = r * n + c;
        if (g[i] && g[i] === g[i + 1] && g[i] === g[i + 2]) { hit.add(i); hit.add(i + 1); hit.add(i + 2); }
      }
    }
    for (let c = 0; c < n; c++) {
      for (let r = 0; r < n - 2; r++) {
        const i = r * n + c;
        if (g[i] && g[i] === g[i + n] && g[i] === g[i + 2 * n]) { hit.add(i); hit.add(i + n); hit.add(i + 2 * n); }
      }
    }
    return [...hit];
  }
  function initMatch3() {
    const n = 5;
    const g = Array.from({ length: n * n }, randFruit);
    for (let i = 0; i < g.length; i++) {
      while (findMatches(g, n).includes(i)) g[i] = randFruit();
    }
    _m3 = { n, grid: g, sel: -1, score: 0, target: 50 + getLv('match3') * 15, moves: 14, status: 'play', combo: 0 };
  }
  function m3Tap(idx) {
    if (_m3.status !== 'play') return;
    if (_m3.sel === -1) { _m3.sel = idx; if (root.CrystalArcadePlus) root.CrystalArcadePlus.CrystalAudio.tapTung(1.0); redraw(); return; }
    if (_m3.sel === idx) { _m3.sel = -1; redraw(); return; }
    const r1 = Math.floor(_m3.sel / _m3.n), c1 = _m3.sel % _m3.n;
    const r2 = Math.floor(idx / _m3.n), c2 = idx % _m3.n;
    if (Math.abs(r1 - r2) + Math.abs(c1 - c2) !== 1) { _m3.sel = idx; redraw(); return; }
    const tmp = _m3.grid[_m3.sel]; _m3.grid[_m3.sel] = _m3.grid[idx]; _m3.grid[idx] = tmp;
    let matches = findMatches(_m3.grid, _m3.n);
    if (!matches.length) {
      _m3.grid[idx] = _m3.grid[_m3.sel]; _m3.grid[_m3.sel] = tmp;
      _m3.sel = -1; _m3.combo = 0; oopsFeedback(); redraw(); return;
    }
    _m3.sel = -1;
    _m3.moves -= 1;
    let safety = 0, comboCount = 0;
    while (matches.length && safety++ < 8) {
      comboCount += 1;
      _m3.score += matches.length * 5 * comboCount;
      matches.forEach((m) => { _m3.grid[m] = randFruit(); });
      matches = findMatches(_m3.grid, _m3.n);
    }
    _m3.combo = comboCount;
    if (root.CrystalArcadePlus && root.CrystalArcadePlus.CrystalAudio) {
      if (comboCount > 1) root.CrystalArcadePlus.CrystalAudio.playCrystalArpeggio();
      else root.CrystalArcadePlus.CrystalAudio.tapTung(1.22);
    }
    if (_m3.score >= _m3.target) { _m3.status = 'win'; rewardWin('match3', 7, 5, 2, 14); }
    else if (_m3.moves <= 0) { _m3.status = 'lose'; }
    redraw();
  }
  function renderMatch3(game) {
    const t = ui();
    return `
      ${gameHeader(game, `<span class="text-xs font-bold text-amber-200 tabular-nums">${_m3.score}/${_m3.target}</span>`)}
      <div class="flex-1 overflow-y-auto no-scrollbar px-4 pb-[84px] space-y-3">
        <div class="flex justify-between text-xs font-bold text-cyan-200"><span>${esc(t.moves)}: ${_m3.moves}</span><span>${_m3.combo > 1 ? `⚡ ${ _m3.combo}× COMBO BLAST!` : 'পাশের ২টি রত্ন বদলাও!'}</span></div>
        <div class="rounded-3xl p-2.5 mx-auto bg-[#090418] border-2 border-fuchsia-400/55 shadow-[0_0_28px_rgba(217,70,239,0.25)]" style="max-width:340px;">
          <div class="grid grid-cols-5 gap-1.5">
            ${_m3.grid.map((f, i) => `<button type="button" onclick="ArcadeGames.m3Tap(${i})" class="btn-3d aspect-square rounded-xl flex items-center justify-center text-2xl border-2 transition-all ${_m3.sel === i ? 'bg-cyan-400/35 border-cyan-300 scale-105 shadow-[0_0_16px_rgba(34,211,238,0.6)]' : 'bg-white/10 border-white/20'}">${f}</button>`).join('')}
          </div>
        </div>
        ${_m3.status === 'win' ? winBanner('match3') : ''}
        ${_m3.status === 'lose' ? `<button type="button" onclick="ArcadeGames.launch('match3')" class="btn-3d btn-3d-pink w-full py-3 rounded-2xl font-black text-xs text-white">${esc(t.retry)}</button>` : ''}
      </div>
    `;
  }

  /* --------------------------------------------------------------------------
   * GAME 5: Piggy Bank Counter (Math Catch)
   * -------------------------------------------------------------------------- */
  let _pig = { a: 2, b: 3, ans: 5, opts: [], score: 0, target: 5, status: 'play' };
  function nextPigQ() {
    const max = 4 + Math.min(8, getLv('piggy-bank'));
    const a = 1 + Math.floor(Math.random() * max);
    const b = 1 + Math.floor(Math.random() * max);
    const ans = a + b;
    const set = new Set([ans]);
    while (set.size < 4) set.add(Math.max(2, ans + Math.floor(Math.random() * 7) - 3));
    _pig.a = a; _pig.b = b; _pig.ans = ans; _pig.opts = [...set].sort(() => Math.random() - 0.5);
  }
  function initPiggy() { _pig = { a: 2, b: 3, ans: 5, opts: [], score: 0, target: 5, status: 'play' }; nextPigQ(); }
  function piggyTap(val) {
    if (_pig.status !== 'play') return;
    if (val === _pig.ans) {
      if (root.SoundManager) root.SoundManager.coin();
      _pig.score += 1;
      if (_pig.score >= _pig.target) { _pig.status = 'win'; rewardWin('piggy-bank', 6, 6, 2, 12); }
      else nextPigQ();
    } else oopsFeedback();
    redraw();
  }
  function renderPiggy(game) {
    return `
      ${gameHeader(game, `<span class="text-xs font-bold text-amber-300 tabular-nums">${_pig.score}/${_pig.target}</span>`)}
      <div class="flex-1 overflow-y-auto no-scrollbar px-4 pb-[84px] space-y-3">
        <div class="glossy-3d-card rounded-3xl p-5 text-center space-y-4">
          <div class="text-5xl animate-bounce">🐷</div>
          <div class="font-display font-black text-2xl text-white">Drop coin for: <span class="text-amber-300">${_pig.a} + ${_pig.b} = ?</span></div>
          <div class="grid grid-cols-2 gap-3">
            ${_pig.opts.map((v) => `<button type="button" onclick="ArcadeGames.piggyTap(${v})" class="btn-3d btn-3d-gold py-4 rounded-2xl font-display font-black text-2xl text-void">🪙 ${v}</button>`).join('')}
          </div>
        </div>
        ${_pig.status === 'win' ? winBanner('piggy-bank') : ''}
      </div>
    `;
  }

  /* --------------------------------------------------------------------------
   * GAME 6: Animal Sprint Race
   * -------------------------------------------------------------------------- */
  const RACE_COLORS = [
    { name: 'RED', hex: '#EF4444' }, { name: 'BLUE', hex: '#3B82F6' },
    { name: 'GREEN', hex: '#22C55E' }, { name: 'YELLOW', hex: '#EAB308' }
  ];
  let _race = { pos: 0, bot: 0, goal: 6, target: RACE_COLORS[0], status: 'play' };
  function nextRaceTarget() { _race.target = RACE_COLORS[Math.floor(Math.random() * RACE_COLORS.length)]; }
  function initRace() { _race = { pos: 0, bot: 0, goal: 6, target: RACE_COLORS[0], status: 'play' }; nextRaceTarget(); }
  function raceTap(name) {
    if (_race.status !== 'play') return;
    if (name === _race.target.name) {
      warmChime('success', 659.25, 0.1);
      _race.pos += 1;
      if (Math.random() < 0.55 && _race.bot < _race.goal - 1) _race.bot += 1;
      if (_race.pos >= _race.goal) { _race.status = 'win'; rewardWin('animal-race', 6, 5, 3, 12); }
      else nextRaceTarget();
    } else { _race.bot = Math.min(_race.goal, _race.bot + 1); oopsFeedback(); if (_race.bot >= _race.goal) _race.status = 'lose'; }
    redraw();
  }
  function renderRace(game) {
    const t = ui();
    return `
      ${gameHeader(game)}
      <div class="flex-1 overflow-y-auto no-scrollbar px-4 pb-[84px] space-y-3">
        <div class="glossy-3d-card rounded-3xl p-4 space-y-3">
          <div class="space-y-2">
            <div class="text-[11px] font-bold text-emerald-300">You 🐇 (${_race.pos}/${_race.goal})</div>
            <div class="h-6 rounded-full bg-black/40 relative overflow-hidden border border-white/15">
              <div class="h-full bg-gradient-to-r from-emerald-500 to-amber-400 transition-all flex items-center justify-end pr-1 text-sm" style="width:${Math.max(12, (_race.pos / _race.goal) * 100)}%">🐇</div>
            </div>
            <div class="text-[11px] font-bold text-rose-300">Turtle 🐢 (${_race.bot}/${_race.goal})</div>
            <div class="h-6 rounded-full bg-black/40 relative overflow-hidden border border-white/15">
              <div class="h-full bg-gradient-to-r from-rose-500 to-orange-400 transition-all flex items-center justify-end pr-1 text-sm" style="width:${Math.max(12, (_race.bot / _race.goal) * 100)}%">🐢</div>
            </div>
          </div>
          <div class="text-center font-display font-black text-lg text-white pt-1">Tap: <span style="color:${_race.target.hex}">${_race.target.name}</span></div>
          <div class="grid grid-cols-2 gap-2.5">
            ${RACE_COLORS.map((c) => `<button type="button" onclick="ArcadeGames.raceTap('${c.name}')" class="btn-3d py-4 rounded-2xl font-display font-black text-sm text-white border-2 border-white/40 shadow-lg" style="background:${c.hex}">${c.name}</button>`).join('')}
          </div>
        </div>
        ${_race.status === 'win' ? winBanner('animal-race') : ''}
        ${_race.status === 'lose' ? `<button type="button" onclick="ArcadeGames.launch('animal-race')" class="btn-3d btn-3d-pink w-full py-3 rounded-2xl font-black text-xs text-white">${esc(t.retry)}</button>` : ''}
      </div>
    `;
  }

  /* --------------------------------------------------------------------------
   * GAME 7: Yummy Kitchen Chef
   * -------------------------------------------------------------------------- */
  const CHEF_ITEMS = ['🍎', '🥕', '🥦', '🍌', '🥛', '🍇'];
  let _chef = { order: [], plate: [], status: 'play' };
  function initChef() {
    const count = 3 + Math.min(2, Math.floor(getLv('kitchen-chef') / 2));
    _chef = { order: Array.from({ length: count }, () => CHEF_ITEMS[Math.floor(Math.random() * CHEF_ITEMS.length)]), plate: [], status: 'play' };
  }
  function chefAdd(item) {
    if (_chef.status !== 'play') return;
    const expected = _chef.order[_chef.plate.length];
    if (item === expected) {
      warmChime('checkpoint', 523.25, 0.09);
      _chef.plate.push(item);
      if (_chef.plate.length === _chef.order.length) { _chef.status = 'win'; rewardWin('kitchen-chef', 6, 4, 4, 12); }
    } else oopsFeedback();
    redraw();
  }
  function renderChef(game) {
    return `
      ${gameHeader(game)}
      <div class="flex-1 overflow-y-auto no-scrollbar px-4 pb-[84px] space-y-3">
        <div class="glossy-3d-card rounded-3xl p-4 text-center space-y-3">
          <div class="text-xs font-bold text-amber-200">Build this healthy plate in order:</div>
          <div class="flex justify-center gap-2 text-3xl bg-black/30 rounded-2xl py-2.5">${_chef.order.map((x, i) => `<span class="${i < _chef.plate.length ? 'opacity-30' : ''}">${x}</span>`).join('')}</div>
          <div class="text-xs font-bold text-emerald-300">Your Plate:</div>
          <div class="min-h-[54px] rounded-full bg-white/15 border-2 border-amber-300/60 flex items-center justify-center gap-2 text-3xl">${_chef.plate.join('') || '🍽️'}</div>
          <div class="grid grid-cols-3 gap-2.5 pt-2">
            ${CHEF_ITEMS.map((x) => `<button type="button" onclick="ArcadeGames.chefAdd('${x}')" class="btn-3d glossy-3d-card py-3 rounded-2xl text-3xl">${x}</button>`).join('')}
          </div>
        </div>
        ${_chef.status === 'win' ? winBanner('kitchen-chef') : ''}
      </div>
    `;
  }

  /* --------------------------------------------------------------------------
   * GAME 8: Magic Tree Balloon Pop
   * -------------------------------------------------------------------------- */
  const BAL_ITEMS = ['A', 'B', 'C', '1', '2', '3', '★', '●', '▲', '♦'];
  let _bal = { target: 'A', balloons: [], score: 0, goal: 5, status: 'play' };
  const BAL_COLORS = ['#EC4899', '#06B6D4', '#F59E0B', '#22C55E', '#8B5CF6', '#EF4444'];
  function nextBalloonRound() {
    const picks = [...BAL_ITEMS].sort(() => Math.random() - 0.5).slice(0, 6);
    _bal.target = picks[Math.floor(Math.random() * picks.length)];
    _bal.balloons = picks.map((ch, i) => ({ ch, col: BAL_COLORS[i % BAL_COLORS.length] }));
  }
  function initBalloon() { _bal = { target: 'A', balloons: [], score: 0, goal: 5, status: 'play' }; nextBalloonRound(); }
  function balPop(ch) {
    if (_bal.status !== 'play') return;
    if (ch === _bal.target) {
      warmChime('success', 783.99, 0.1);
      _bal.score += 1;
      if (_bal.score >= _bal.goal) { _bal.status = 'win'; rewardWin('balloon-pop', 6, 5, 2, 12); }
      else nextBalloonRound();
    } else oopsFeedback();
    redraw();
  }
  function renderBalloon(game) {
    return `
      ${gameHeader(game, `<span class="text-xs font-bold text-cyan-200 tabular-nums">${_bal.score}/${_bal.goal}</span>`)}
      <div class="flex-1 overflow-y-auto no-scrollbar px-4 pb-[84px] space-y-3">
        <div class="glossy-3d-card rounded-3xl p-4 text-center space-y-3">
          <div class="font-display font-black text-base text-amber-200">Pop Balloon: <span class="text-3xl text-white ml-1">${esc(_bal.target)}</span></div>
          <div class="grid grid-cols-3 gap-3 justify-items-center pt-2">
            ${_bal.balloons.map((b) => `<button type="button" onclick="ArcadeGames.balPop('${b.ch}')" class="btn-3d real-balloon flex items-center justify-center font-display font-black text-2xl text-white border border-white/40" style="background:radial-gradient(circle at 30% 30%, #fff 0%, ${b.col} 35%, #111 140%)">${esc(b.ch)}</button>`).join('')}
          </div>
        </div>
        ${_bal.status === 'win' ? winBanner('balloon-pop') : ''}
      </div>
    `;
  }

  /* --------------------------------------------------------------------------
   * GAME 9: Cartoon Shape & Jigsaw Builder
   * -------------------------------------------------------------------------- */
  const SHAPES = [
    { id: 'circle', label: 'Circle', color: '#F43F5E', svg: '<circle cx="30" cy="30" r="22" fill="currentColor"/>' },
    { id: 'square', label: 'Square', color: '#38BDF8', svg: '<rect x="10" y="10" width="40" height="40" rx="6" fill="currentColor"/>' },
    { id: 'tri', label: 'Triangle', color: '#FACC15', svg: '<polygon points="30,8 52,50 8,50" fill="currentColor"/>' },
    { id: 'star', label: 'Star', color: '#A855F7', svg: '<polygon points="30,5 37,22 55,22 40,33 46,51 30,40 14,51 20,33 5,22 23,22" fill="currentColor"/>' }
  ];
  let _jig = { selected: null, placed: {}, order: [], status: 'play' };
  let _jigDrag = null;
  function initJigsaw() {
    cleanupJigDrag();
    _jig = { selected: null, placed: {}, order: [...SHAPES].sort(() => Math.random() - 0.5), status: 'play' };
  }
  function cleanupJigDrag() {
    if (_jigDrag && _jigDrag.ghost) _jigDrag.ghost.remove();
    document.querySelectorAll('[data-jig-slot]').forEach((el) => el.classList.remove('ring-4', 'ring-amber-300', 'scale-105'));
    _jigDrag = null;
  }
  function jigPick(id) { _jig.selected = id; if (root.SoundManager) root.SoundManager.click(); redraw(); }
  function jigDrop(slotId) {
    if (!_jig.selected || _jig.placed[slotId]) return;
    if (_jig.selected === slotId) {
      if (root.SoundManager) root.SoundManager.correct();
      _jig.placed[slotId] = true;
      _jig.selected = null;
      if (Object.keys(_jig.placed).length === SHAPES.length) { _jig.status = 'win'; rewardWin('shape-jigsaw', 6, 6, 2, 12); }
    } else oopsFeedback();
    redraw();
  }
  function jigPointerDown(ev, id) {
    if (_jig.placed[id] || _jig.status !== 'play') return;
    const shape = SHAPES.find((s) => s.id === id);
    if (!shape) return;
    _jig.selected = id;
    const startX = ev.clientX, startY = ev.clientY;
    let moved = false;
    let ghost = null;

    const onMove = (me) => {
      const dx = me.clientX - startX;
      const dy = me.clientY - startY;
      if (!moved && Math.hypot(dx, dy) > 8) {
        moved = true;
        ghost = document.createElement('div');
        ghost.style.cssText = 'position:fixed;z-index:120;pointer-events:none;width:58px;height:58px;transform:translate(-50%,-50%) scale(1.12);filter:drop-shadow(0 8px 16px rgba(0,0,0,0.45));';
        ghost.innerHTML = `<svg viewBox="0 0 60 60" width="58" height="58" style="color:${shape.color}">${shape.svg}</svg>`;
        document.body.appendChild(ghost);
        _jigDrag = { id, ghost };
      }
      if (ghost) {
        ghost.style.left = `${me.clientX}px`;
        ghost.style.top = `${me.clientY}px`;
        const hit = document.elementsFromPoint(me.clientX, me.clientY).find((el) => el.dataset && el.dataset.jigSlot);
        document.querySelectorAll('[data-jig-slot]').forEach((el) => {
          el.classList.toggle('ring-4', el === hit && !_jig.placed[el.dataset.jigSlot]);
          el.classList.toggle('ring-amber-300', el === hit && !_jig.placed[el.dataset.jigSlot]);
          el.classList.toggle('scale-105', el === hit && !_jig.placed[el.dataset.jigSlot]);
        });
      }
    };

    const onUp = (ue) => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onUp);
      if (moved) {
        const hit = document.elementsFromPoint(ue.clientX, ue.clientY).find((el) => el.dataset && el.dataset.jigSlot);
        cleanupJigDrag();
        if (hit && hit.dataset.jigSlot) {
          jigDrop(hit.dataset.jigSlot);
          return;
        }
        redraw();
      } else {
        cleanupJigDrag();
        if (root.SoundManager) root.SoundManager.click();
        redraw();
      }
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerup', onUp);
    window.addEventListener('pointercancel', onUp);
  }
  function renderJigsaw(game) {
    return `
      ${gameHeader(game)}
      <div class="flex-1 overflow-y-auto no-scrollbar px-4 pb-[84px] space-y-3">
        <div class="glossy-3d-card rounded-3xl p-4 space-y-4">
          <div class="text-xs font-bold text-center text-amber-200">Drag a piece into its shadow slot — or tap piece then tap slot!</div>
          <div class="grid grid-cols-2 gap-3">
            ${SHAPES.map((s) => {
              const ok = Boolean(_jig.placed[s.id]);
              return `<button type="button" data-jig-slot="${s.id}" onclick="ArcadeGames.jigDrop('${s.id}')" class="btn-3d h-24 rounded-2xl border-2 border-dashed transition-transform ${ok ? 'border-emerald-400 bg-emerald-500/20' : 'border-white/40 bg-black/40'} flex flex-col items-center justify-center">
                <svg viewBox="0 0 60 60" class="w-12 h-12 pointer-events-none" style="color:${ok ? s.color : 'rgba(255,255,255,0.2)'}">${s.svg}</svg>
                <span class="text-[10px] font-bold text-purple-100 mt-1 pointer-events-none">${esc(s.label)}</span>
              </button>`;
            }).join('')}
          </div>
          <div class="grid grid-cols-4 gap-2 pt-2 border-t border-white/15">
            ${_jig.order.map((s) => {
              const used = Boolean(_jig.placed[s.id]);
              const act = _jig.selected === s.id;
              return `<button type="button" ${used ? 'disabled' : ''} onpointerdown="ArcadeGames.jigPointerDown(event,'${s.id}')" class="btn-3d h-16 rounded-2xl flex items-center justify-center border-2 touch-none ${used ? 'opacity-20 border-transparent' : act ? 'border-amber-300 bg-amber-400/25 scale-105' : 'glass-card border-white/30'}">
                <svg viewBox="0 0 60 60" class="w-11 h-11 pointer-events-none" style="color:${s.color}">${s.svg}</svg>
              </button>`;
            }).join('')}
          </div>
        </div>
        ${_jig.status === 'win' ? winBanner('shape-jigsaw') : ''}
      </div>
    `;
  }

  /* --------------------------------------------------------------------------
   * GAME 10: Safari Memory Flip
   * -------------------------------------------------------------------------- */
  const SAFARI = ['🦁', '🐘', '🦒', '🦓', '🐒', '🐼'];
  let _mem = { cards: [], open: [], matched: {}, lock: false, moves: 0, status: 'play' };
  function initMemory() {
    const pairs = Math.min(6, 4 + Math.floor((getLv('safari-memory') - 1) / 2));
    const deck = SAFARI.slice(0, pairs).flatMap((x, i) => [{ id: i * 2, val: x }, { id: i * 2 + 1, val: x }]).sort(() => Math.random() - 0.5);
    _mem = { cards: deck, open: [], matched: {}, lock: false, moves: 0, status: 'play' };
  }
  function memFlip(idx) {
    if (_mem.lock || _mem.status !== 'play' || _mem.matched[idx] || _mem.open.includes(idx)) return;
    if (root.SoundManager) root.SoundManager.flip();
    _mem.open.push(idx);
    redraw();
    if (_mem.open.length === 2) {
      _mem.moves += 1;
      const [a, b] = _mem.open;
      if (_mem.cards[a].val === _mem.cards[b].val) {
        _mem.matched[a] = true; _mem.matched[b] = true;
        _mem.open = [];
        if (root.SoundManager) root.SoundManager.correct();
        if (Object.keys(_mem.matched).length === _mem.cards.length) {
          _mem.status = 'win';
          rewardWin('safari-memory', 7, 7, 2, 14);
        }
        redraw();
      } else {
        _mem.lock = true;
        setTimeout(() => { _mem.open = []; _mem.lock = false; redraw(); }, 650);
      }
    }
  }
  function renderMemory(game) {
    const t = ui();
    return `
      ${gameHeader(game, `<span class="text-xs font-bold text-cyan-200 tabular-nums">${esc(t.moves)}: ${_mem.moves}</span>`)}
      <div class="flex-1 overflow-y-auto no-scrollbar px-4 pb-[84px] space-y-3">
        <div class="glossy-3d-card rounded-3xl p-3">
          <div class="grid grid-cols-4 gap-2.5">
            ${_mem.cards.map((c, i) => {
              const show = _mem.matched[i] || _mem.open.includes(i);
              return `<button type="button" onclick="ArcadeGames.memFlip(${i})" class="btn-3d aspect-square rounded-2xl flex items-center justify-center text-3xl border-2 ${_mem.matched[i] ? 'bg-emerald-500/30 border-emerald-400' : show ? 'bg-amber-300/30 border-amber-200' : 'bg-gradient-to-br from-indigo-500 to-purple-800 border-white/30 text-white/70'}">${show ? c.val : '?'}</button>`;
            }).join('')}
          </div>
        </div>
        ${_mem.status === 'win' ? winBanner('safari-memory') : ''}
      </div>
    `;
  }

  /* --------------------------------------------------------------------------
   * GAME 11: Word Builder & Spelling Rocket (শব্দ রকেট বানান)
   * -------------------------------------------------------------------------- */
  const WORD_BANK = [
    { w: 'APPLE', clue: 'A crisp red or green orchard fruit', bn: 'আপেল', hi: 'सेब', icon: '🍎' },
    { w: 'TIGER', clue: 'Striped wild big cat of India', bn: 'বাঘ', hi: 'बाघ', icon: '🐅' },
    { w: 'LOTUS', clue: 'National flower of India', bn: 'পদ্ম', hi: 'कमल', icon: '🪷' },
    { w: 'RIVER', clue: 'Flowing stream of fresh water', bn: 'নদী', hi: 'नदी', icon: '🌊' },
    { w: 'TRAIN', clue: 'Moves fast on steel tracks', bn: 'ট্রেন', hi: 'रेलगाड़ी', icon: '🚆' },
    { w: 'CLOUD', clue: 'Floats in the sky and brings rain', bn: 'মেঘ', hi: 'बादल', icon: '☁️' },
    { w: 'MUSIC', clue: 'Harmony of songs and melody', bn: 'সঙ্গীত', hi: 'संगीत', icon: '🎵' },
    { w: 'EARTH', clue: 'Our blue home planet', bn: 'পৃথিবী', hi: 'पृथ्वी', icon: '🌍' },
    { w: 'BRAIN', clue: 'Control center for thinking', bn: 'মস্তিষ্ক', hi: 'मस्तिष्क', icon: '🧠' },
    { w: 'SOLAR', clue: 'Energy that comes from the Sun', bn: 'সৌর', hi: 'सौर', icon: '☀️' },
    { w: 'OCEAN', clue: 'Vast body of salty blue water', bn: 'মহাসাগর', hi: 'महासागर', icon: '🌊' },
    { w: 'PLANT', clue: 'Green living thing that makes oxygen', bn: 'উদ্ভিদ', hi: 'पौधा', icon: '🌱' },
    { w: 'CLOCK', clue: 'Shows hours, minutes, and seconds', bn: 'ঘড়ি', hi: 'घड़ी', icon: '⏰' },
    { w: 'STAR', clue: 'Shines brightly in the night sky', bn: 'তারা', hi: 'तारा', icon: '⭐' },
    { w: 'LIGHT', clue: 'Travels fastest across the universe', bn: 'আলো', hi: 'प्रकाश', icon: '💡' },
    { w: 'BRIDGE', clue: 'Connects two sides over a river', bn: 'সেতু', hi: 'पुल', icon: '🌉' },
    { w: 'PLANET', clue: 'Orbits around a star like the Sun', bn: 'গ্রহ', hi: 'ग्रह', icon: '🪐' },
    { w: 'FOREST', clue: 'Dense land full of tall trees', bn: 'বন', hi: 'जंगल', icon: '🌲' },
    { w: 'ROCKET', clue: 'Flies astronauts into space', bn: 'রকেট', hi: 'रॉकेट', icon: '🚀' },
    { w: 'GALAXY', clue: 'Giant group of billions of stars', bn: 'ছায়াপথ', hi: 'आकाशगंगा', icon: '🌌' },
    { w: 'FRIEND', clue: 'Someone who helps and supports you', bn: 'বন্ধু', hi: 'दोस्त', icon: '🤝' },
    { w: 'PUZZLE', clue: 'Fun brain challenge to solve', bn: 'ধাঁধা', hi: 'पहेली', icon: '🧩' },
    { w: 'ENERGY', clue: 'Power needed to do work', bn: 'শক্তি', hi: 'ऊर्जा', icon: '⚡' },
    { w: 'NATURE', clue: 'Trees, rivers, hills, and wildlife', bn: 'প্রকৃতি', hi: 'प्रकृति', icon: '🌿' }
  ];

  let _rocket = { word: '', clue: '', bn: '', hi: '', icon: '', pool: [], picked: [], status: 'play', round: 1, totalRounds: 3, streak: 0 };

  function shuffleArr(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function loadRocketWord() {
    const lv = getLv('word-rocket');
    const idx = ((lv - 1) * 3 + (_rocket.round - 1) + Math.floor(Math.random() * WORD_BANK.length)) % WORD_BANK.length;
    const item = WORD_BANK[idx];
    const chars = item.w.split('').map((ch, i) => ({ id: i, ch, used: false }));
    let scrambled = shuffleArr(chars);
    if (scrambled.map((c) => c.ch).join('') === item.w && scrambled.length > 2) scrambled = scrambled.reverse();
    _rocket.word = item.w;
    _rocket.clue = item.clue;
    _rocket.bn = item.bn;
    _rocket.hi = item.hi;
    _rocket.icon = item.icon;
    _rocket.pool = scrambled;
    _rocket.picked = [];
  }

  function initWordRocket() {
    _rocket = { word: '', clue: '', bn: '', hi: '', icon: '', pool: [], picked: [], status: 'play', round: 1, totalRounds: 3, streak: 0 };
    loadRocketWord();
  }

  function rocketPick(poolId) {
    if (_rocket.status !== 'play') return;
    const tile = _rocket.pool.find((c) => c.id === poolId);
    if (!tile || tile.used) return;
    tile.used = true;
    _rocket.picked.push(tile);
    warmChime('checkpoint', 440 + _rocket.picked.length * 40, 0.09);
    if (_rocket.picked.length === _rocket.word.length) {
      const built = _rocket.picked.map((t) => t.ch).join('');
      if (built === _rocket.word) {
        _rocket.streak += 1;
        if (root.VoiceEngine && root.VoiceEngine.isEnabled()) {
          root.VoiceEngine.speak(_rocket.word, 'en-IN', { chime: 'happy' });
        }
        if (_rocket.round >= _rocket.totalRounds) {
          _rocket.status = 'win';
          rewardWin('word-rocket', 3, 0, 0, 28);
        } else {
          _rocket.status = 'launch';
          redraw();
          setTimeout(() => {
            if (_activeGame !== 'word-rocket') return;
            _rocket.round += 1;
            _rocket.status = 'play';
            loadRocketWord();
            redraw();
          }, 950);
          return;
        }
      } else {
        oopsFeedback();
        _rocket.status = 'wrong';
        redraw();
        setTimeout(() => {
          if (_activeGame !== 'word-rocket') return;
          _rocket.pool.forEach((c) => { c.used = false; });
          _rocket.picked = [];
          _rocket.status = 'play';
          redraw();
        }, 650);
        return;
      }
    }
    redraw();
  }

  function rocketUndo() {
    if (_rocket.status !== 'play' || !_rocket.picked.length) return;
    const last = _rocket.picked.pop();
    last.used = false;
    if (root.SoundManager) root.SoundManager.click();
    redraw();
  }

  function rocketHint() {
    if (_rocket.status !== 'play') return;
    const nextIdx = _rocket.picked.length;
    if (nextIdx >= _rocket.word.length) return;
    const need = _rocket.word[nextIdx];
    const match = _rocket.pool.find((c) => !c.used && c.ch === need);
    if (match) rocketPick(match.id);
  }

  function renderWordRocket(game) {
    const lang = getLang();
    const clueLine = lang === 'bn' ? `${_rocket.bn} · ${_rocket.clue}` : lang === 'hi' ? `${_rocket.hi} · ${_rocket.clue}` : _rocket.clue;
    const fuelPct = Math.round((_rocket.picked.length / Math.max(1, _rocket.word.length)) * 100);
    const launchClass = (_rocket.status === 'launch' || _rocket.status === 'win') ? '-translate-y-4 scale-110' : '';
    return `
      ${gameHeader(game, `<span class="text-xs font-black text-sky-200 tabular-nums">${_rocket.round}/${_rocket.totalRounds}</span>`)}
      <div class="flex-1 overflow-y-auto no-scrollbar px-4 pb-[84px] space-y-3">
        <div class="glossy-3d-card rounded-3xl p-4 text-center space-y-2.5">
          <div class="flex items-center justify-center gap-3">
            <div class="transition-transform duration-500 ${launchClass}">
              <svg width="64" height="64" viewBox="0 0 64 64" fill="none" aria-hidden="true">
                <path d="M32 6C42 16 44 30 44 42H20C20 30 22 16 32 6Z" fill="#e0f2fe" stroke="#38bdf8" stroke-width="2.5"/>
                <circle cx="32" cy="26" r="6" fill="#0ea5e9" stroke="#ffffff" stroke-width="2"/>
                <path d="M20 36L12 46L20 44Z" fill="#f43f5e"/>
                <path d="M44 36L52 46L44 44Z" fill="#f43f5e"/>
                <path d="M26 44L32 58L38 44Z" fill="${fuelPct >= 100 ? '#facc15' : '#fb923c'}"/>
              </svg>
            </div>
            <div class="text-left min-w-0 flex-1">
              <div class="text-2xl">${_rocket.icon}</div>
              <div class="text-xs font-bold text-sky-100 leading-snug">${esc(clueLine)}</div>
              <div class="mt-1.5 h-2 rounded-full bg-white/10 overflow-hidden">
                <div class="h-full bg-gradient-to-r from-sky-400 to-emerald-400 transition-all" style="width:${fuelPct}%"></div>
              </div>
            </div>
          </div>
          <div class="flex items-center justify-center gap-1.5 pt-2 flex-wrap">
            ${_rocket.word.split('').map((_, i) => {
              const ch = _rocket.picked[i] ? _rocket.picked[i].ch : '';
              const border = _rocket.status === 'wrong' ? 'border-rose-400 bg-rose-500/25' : (_rocket.status === 'launch' || _rocket.status === 'win') ? 'border-emerald-400 bg-emerald-500/25' : ch ? 'border-sky-300 bg-sky-500/25' : 'border-white/25 bg-black/25';
              return `<div class="w-10 h-12 rounded-xl border-2 ${border} flex items-center justify-center font-display font-black text-xl text-white">${esc(ch)}</div>`;
            }).join('')}
          </div>
          <div class="flex items-center justify-center gap-2 pt-1">
            <button type="button" onclick="ArcadeGames.rocketUndo()" class="btn-3d px-3 py-1.5 rounded-xl glass-card text-xs font-bold text-slate-100">⌫ Undo</button>
            <button type="button" onclick="ArcadeGames.rocketHint()" class="btn-3d px-3 py-1.5 rounded-xl bg-amber-400 text-void text-xs font-black">💡 Hint</button>
            <button type="button" onclick="VoiceEngine.speak('${esc(_rocket.word)}','en-IN')" class="btn-3d px-3 py-1.5 rounded-xl glass-card text-xs font-bold text-sky-200">🔊 Hear</button>
          </div>
        </div>
        <div class="flex flex-wrap justify-center gap-2">
          ${_rocket.pool.map((c) => `
            <button type="button" ${c.used ? 'disabled' : ''} onclick="ArcadeGames.rocketPick(${c.id})" class="btn-3d w-12 h-12 rounded-2xl font-display font-black text-xl border-2 transition ${c.used ? 'bg-white/5 border-white/10 text-white/20 scale-95' : 'bg-gradient-to-br from-indigo-500 to-violet-700 border-indigo-300/70 text-white shadow-lg'}">
              ${esc(c.ch)}
            </button>
          `).join('')}
        </div>
        ${_rocket.status === 'win' ? winBanner('word-rocket', 'Rocket Launched!') : ''}
      </div>
    `;
  }

  /* --------------------------------------------------------------------------
   * GAME 12: Math Bridge Builder (গণিত সেতু নির্মাতা)
   * -------------------------------------------------------------------------- */
  let _bridge = { step: 0, total: 5, lives: 3, q: '', ans: 0, opts: [], status: 'play' };

  function makeBridgeQ() {
    const lv = getLv('math-bridge');
    const ops = lv === 1 ? ['+', '−'] : ['+', '−', '×'];
    const op = ops[Math.floor(Math.random() * ops.length)];
    const cap = Math.min(30, 8 + lv * 3);
    let a = 2 + Math.floor(Math.random() * cap);
    let b = 2 + Math.floor(Math.random() * (op === '×' ? Math.min(12, 4 + lv) : cap));
    let ans = 0;
    if (op === '+') ans = a + b;
    else if (op === '−') { if (a < b) [a, b] = [b, a]; ans = a - b; }
    else { a = 2 + Math.floor(Math.random() * Math.min(12, 4 + lv)); ans = a * b; }
    const set = new Set([ans]);
    while (set.size < 4) {
      const delta = (Math.floor(Math.random() * 5) + 1) * (Math.random() < 0.5 ? -1 : 1);
      const v = Math.max(0, ans + delta);
      if (v !== ans) set.add(v);
    }
    _bridge.q = `${a} ${op} ${b} = ?`;
    _bridge.ans = ans;
    _bridge.opts = shuffleArr(Array.from(set));
  }

  function initMathBridge() {
    _bridge = { step: 0, total: 5, lives: 3, q: '', ans: 0, opts: [], status: 'play' };
    makeBridgeQ();
  }

  function bridgePick(val) {
    if (_bridge.status !== 'play') return;
    if (val === _bridge.ans) {
      warmChime('checkpoint', 523.25 + _bridge.step * 55, 0.1);
      _bridge.step += 1;
      if (_bridge.step >= _bridge.total) {
        _bridge.status = 'win';
        rewardWin('math-bridge', _bridge.lives === 3 ? 3 : 2, 0, 0, 26);
      } else {
        makeBridgeQ();
      }
    } else {
      oopsFeedback();
      _bridge.lives -= 1;
      if (_bridge.lives <= 0) _bridge.status = 'lose';
    }
    redraw();
  }

  function renderMathBridge(game) {
    return `
      ${gameHeader(game, `<span class="text-xs font-bold text-rose-300">${'❤️'.repeat(_bridge.lives)}${'🖤'.repeat(3 - _bridge.lives)}</span>`)}
      <div class="flex-1 overflow-y-auto no-scrollbar px-4 pb-[84px] space-y-3">
        <div class="glossy-3d-card rounded-3xl p-4 space-y-3">
          <div class="relative rounded-2xl bg-gradient-to-b from-sky-900/80 to-indigo-950/90 border border-sky-400/30 p-3 overflow-hidden">
            <div class="flex items-end justify-between gap-1 h-20">
              <div class="text-2xl pb-1">🏕️</div>
              <div class="flex-1 flex items-end gap-1 pb-2">
                ${Array.from({ length: _bridge.total }, (_, i) => {
                  const built = i < _bridge.step;
                  const here = i === _bridge.step - 1;
                  return `<div class="flex-1 flex flex-col items-center gap-1">
                    ${here ? `<span class="text-lg">🧭</span>` : ''}
                    <div class="w-full h-3.5 rounded-md border ${built ? 'bg-gradient-to-r from-amber-400 to-orange-500 border-amber-200 shadow' : 'bg-white/10 border-dashed border-white/25'}"></div>
                  </div>`;
                }).join('')}
              </div>
              <div class="text-2xl pb-1">${_bridge.step >= _bridge.total ? '✨' : '🎁'}</div>
            </div>
            <div class="mt-1 h-2 rounded-full bg-cyan-500/40"></div>
          </div>
          <div class="text-center font-display font-black text-3xl text-white tabular-nums py-2">${esc(_bridge.q)}</div>
          <div class="grid grid-cols-2 gap-2.5">
            ${_bridge.opts.map((v) => `
              <button type="button" onclick="ArcadeGames.bridgePick(${v})" class="btn-3d py-3.5 rounded-2xl bg-gradient-to-br from-amber-400 to-orange-600 border border-amber-200/70 font-display font-black text-2xl text-slate-950 shadow-lg tabular-nums">
                ${v}
              </button>
            `).join('')}
          </div>
        </div>
        ${_bridge.status === 'win' ? winBanner('math-bridge', 'Bridge Completed!') : ''}
        ${_bridge.status === 'lose' ? `<div class="glossy-3d-card rounded-2xl p-4 text-center space-y-2 border border-rose-400"><div class="font-bold text-rose-200">Bridge collapsed! Try again!</div><button type="button" onclick="ArcadeGames.launch('math-bridge')" class="btn-3d btn-3d-gold px-5 py-2 rounded-xl font-black text-xs text-void">Retry</button></div>` : ''}
      </div>
    `;
  }

  /* --------------------------------------------------------------------------
   * GAME 13: Flag & Map Explorer (পতাকা ও মানচিত্র)
   * -------------------------------------------------------------------------- */
  const FLAG_DATA = [
    { name: 'India', bn: 'ভারত', hi: 'भारत', cap: 'New Delhi', colors: ['#FF9933', '#FFFFFF', '#138808'], dir: 'h', emblem: 'circle:#000080' },
    { name: 'Japan', bn: 'জাপান', hi: 'जापान', cap: 'Tokyo', colors: ['#FFFFFF', '#FFFFFF', '#FFFFFF'], dir: 'h', emblem: 'disc:#BC002D' },
    { name: 'Bangladesh', bn: 'বাংলাদেশ', hi: 'बांग्लादेश', cap: 'Dhaka', colors: ['#006A4E', '#006A4E', '#006A4E'], dir: 'h', emblem: 'disc:#F42A41' },
    { name: 'France', bn: 'ফ্রান্স', hi: 'फ्रांस', cap: 'Paris', colors: ['#0055A4', '#FFFFFF', '#EF4135'], dir: 'v', emblem: '' },
    { name: 'Italy', bn: 'ইতালি', hi: 'इटली', cap: 'Rome', colors: ['#009246', '#FFFFFF', '#CE2B37'], dir: 'v', emblem: '' },
    { name: 'Germany', bn: 'জার্মানি', hi: 'जर्मनी', cap: 'Berlin', colors: ['#111827', '#DD0000', '#FFCE00'], dir: 'h', emblem: '' },
    { name: 'Ireland', bn: 'আয়ারল্যান্ড', hi: 'आयरलैंड', cap: 'Dublin', colors: ['#169B62', '#FFFFFF', '#FF883E'], dir: 'v', emblem: '' },
    { name: 'Netherlands', bn: 'নেদারল্যান্ডস', hi: 'नीदरलैंड्स', cap: 'Amsterdam', colors: ['#AE1C28', '#FFFFFF', '#21468B'], dir: 'h', emblem: '' },
    { name: 'Ukraine', bn: 'ইউক্রেন', hi: 'यूक्रेन', cap: 'Kyiv', colors: ['#0057B7', '#0057B7', '#FFD700'], dir: 'h', emblem: '' },
    { name: 'Russia', bn: 'রাশিয়া', hi: 'रूस', cap: 'Moscow', colors: ['#FFFFFF', '#0039A6', '#D52B1E'], dir: 'h', emblem: '' },
    { name: 'Belgium', bn: 'বেলজিয়াম', hi: 'बेल्जियम', cap: 'Brussels', colors: ['#111827', '#FAE042', '#ED2939'], dir: 'v', emblem: '' },
    { name: 'Hungary', bn: 'হাঙ্গেরি', hi: 'हंगरी', cap: 'Budapest', colors: ['#CD2A3E', '#FFFFFF', '#436F4D'], dir: 'h', emblem: '' }
  ];

  let _flag = { round: 1, total: 5, score: 0, item: null, opts: [], status: 'play', feedback: null };

  function renderFlagSvg(f) {
    const rects = f.dir === 'v'
      ? f.colors.map((c, i) => `<rect x="${i * 40}" y="0" width="40" height="72" fill="${c}"/>`).join('')
      : f.colors.map((c, i) => `<rect x="0" y="${i * 24}" width="120" height="24" fill="${c}"/>`).join('');
    let emb = '';
    if (f.emblem.startsWith('disc:')) {
      emb = `<circle cx="56" cy="36" r="16" fill="${f.emblem.split(':')[1]}"/>`;
    } else if (f.emblem.startsWith('circle:')) {
      emb = `<circle cx="60" cy="36" r="9.5" fill="none" stroke="${f.emblem.split(':')[1]}" stroke-width="2.5"/><circle cx="60" cy="36" r="2.2" fill="${f.emblem.split(':')[1]}"/>`;
    }
    return `<svg viewBox="0 0 120 72" class="w-48 h-28 rounded-2xl shadow-xl border-2 border-white/60 mx-auto" xmlns="http://www.w3.org/2000/svg">${rects}${emb}</svg>`;
  }

  function loadFlagRound() {
    const target = FLAG_DATA[Math.floor(Math.random() * FLAG_DATA.length)];
    const pool = shuffleArr(FLAG_DATA.filter((f) => f.name !== target.name)).slice(0, 3);
    _flag.item = target;
    _flag.opts = shuffleArr([target, ...pool]);
    _flag.feedback = null;
  }

  function initFlagExplorer() {
    _flag = { round: 1, total: 5, score: 0, item: null, opts: [], status: 'play', feedback: null };
    loadFlagRound();
  }

  function flagPick(name) {
    if (_flag.status !== 'play' || _flag.feedback) return;
    const ok = name === _flag.item.name;
    _flag.feedback = { picked: name, ok };
    if (ok) {
      _flag.score += 1;
      if (root.SoundManager && root.SoundManager.correct) root.SoundManager.correct();
    } else {
      oopsFeedback();
    }
    redraw();
    setTimeout(() => {
      if (_activeGame !== 'flag-explorer') return;
      if (_flag.round >= _flag.total) {
        _flag.status = 'win';
        rewardWin('flag-explorer', _flag.score >= 4 ? 3 : 2, 0, 0, 26);
      } else {
        _flag.round += 1;
        loadFlagRound();
      }
      redraw();
    }, 650);
  }

  function renderFlagExplorer(game) {
    const lang = getLang();
    const labelOf = (f) => lang === 'bn' ? f.bn : lang === 'hi' ? f.hi : f.name;
    return `
      ${gameHeader(game, `<span class="text-xs font-black text-emerald-200 tabular-nums">${_flag.round}/${_flag.total}</span>`)}
      <div class="flex-1 overflow-y-auto no-scrollbar px-4 pb-[84px] space-y-3">
        <div class="glossy-3d-card rounded-3xl p-4 text-center space-y-3">
          <div class="text-xs font-bold text-cyan-200">${lang === 'bn' ? 'এই পতাকাটি কোন দেশের?' : lang === 'hi' ? 'यह ध्वज किस देश का है?' : 'Which country does this flag belong to?'}</div>
          ${_flag.item ? renderFlagSvg(_flag.item) : ''}
          ${_flag.item ? `<div class="text-[11px] font-semibold text-amber-200/90">Capital: ${esc(_flag.item.cap)}</div>` : ''}
          <div class="grid grid-cols-2 gap-2.5 pt-1">
            ${_flag.opts.map((o) => {
              let cls = 'glass-card border-white/25 text-white';
              if (_flag.feedback) {
                if (o.name === _flag.item.name) cls = 'bg-emerald-500/35 border-emerald-300 text-white';
                else if (o.name === _flag.feedback.picked) cls = 'bg-rose-500/35 border-rose-300 text-white';
              }
              return `<button type="button" onclick="ArcadeGames.flagPick('${esc(o.name)}')" class="btn-3d py-3 px-2 rounded-2xl border-2 font-bold text-sm ${cls}">${esc(labelOf(o))}</button>`;
            }).join('')}
          </div>
        </div>
        ${_flag.status === 'win' ? winBanner('flag-explorer', `Score: ${_flag.score}/${_flag.total}!`) : ''}
      </div>
    `;
  }

  /* --------------------------------------------------------------------------
   * GAME 14: Pattern & Logic Lock (প্যাটার্ন ও লজিক লক)
   * -------------------------------------------------------------------------- */
  let _pat = { round: 1, total: 4, seq: [], ans: '', opts: [], hint: '', status: 'play' };

  function makePatternRound() {
    const lv = getLv('pattern-lock');
    const kind = (_pat.round + lv) % 3;
    if (kind === 0) {
      const start = 1 + Math.floor(Math.random() * 8);
      const step = 2 + Math.floor(Math.random() * Math.min(7, 2 + lv));
      const nums = [start, start + step, start + step * 2, start + step * 3];
      const ans = String(start + step * 4);
      const opts = new Set([ans, String(start + step * 4 + step), String(start + step * 4 - 1), String(start + step * 3 + 1)]);
      _pat.seq = nums.map(String);
      _pat.ans = ans;
      _pat.opts = shuffleArr(Array.from(opts)).slice(0, 4);
      _pat.hint = `+${step} each step`;
    } else if (kind === 1) {
      const base = 1 + Math.floor(Math.random() * 4);
      const seq = [base, base * 2, base * 4, base * 8];
      const ans = String(base * 16);
      const opts = new Set([ans, String(base * 12), String(base * 14), String(base * 18)]);
      _pat.seq = seq.map(String);
      _pat.ans = ans;
      _pat.opts = shuffleArr(Array.from(opts)).slice(0, 4);
      _pat.hint = 'Doubles every step (×2)';
    } else {
      const sets = [
        ['🔵', '🟡', '🔵', '🟡', '🔵'],
        ['▲', '◆', '●', '▲', '◆'],
        ['🌙', '⭐', '☀️', '🌙', '⭐'],
        ['🟥', '🟦', '🟩', '🟥', '🟦']
      ];
      const pick = sets[Math.floor(Math.random() * sets.length)];
      _pat.seq = pick.slice(0, 4);
      _pat.ans = pick[4];
      const uniq = Array.from(new Set([...pick, '🟣', '🔶']));
      _pat.opts = shuffleArr([_pat.ans, ...uniq.filter((x) => x !== _pat.ans).slice(0, 3)]);
      _pat.hint = 'Repeating visual sequence';
    }
  }

  function initPatternLock() {
    _pat = { round: 1, total: 4, seq: [], ans: '', opts: [], hint: '', status: 'play' };
    makePatternRound();
  }

  function patternPick(val) {
    if (_pat.status !== 'play') return;
    if (String(val) === String(_pat.ans)) {
      if (root.SoundManager && root.SoundManager.correct) root.SoundManager.correct();
      if (_pat.round >= _pat.total) {
        _pat.status = 'win';
        rewardWin('pattern-lock', 3, 0, 0, 30);
      } else {
        _pat.round += 1;
        makePatternRound();
      }
    } else {
      oopsFeedback();
    }
    redraw();
  }

  function renderPatternLock(game) {
    return `
      ${gameHeader(game, `<span class="text-xs font-black text-fuchsia-200 tabular-nums">${_pat.round}/${_pat.total}</span>`)}
      <div class="flex-1 overflow-y-auto no-scrollbar px-4 pb-[84px] space-y-3">
        <div class="glossy-3d-card rounded-3xl p-4 text-center space-y-3">
          <div class="text-xs font-bold text-fuchsia-200">Crack the sequence to unlock the chest!</div>
          <div class="flex items-center justify-center gap-2 flex-wrap py-2">
            ${_pat.seq.map((s) => `<div class="w-12 h-12 rounded-2xl bg-indigo-500/30 border-2 border-indigo-300/60 flex items-center justify-center font-display font-black text-xl text-white">${esc(s)}</div>`).join('')}
            <div class="w-12 h-12 rounded-2xl bg-amber-400/25 border-2 border-dashed border-amber-300 flex items-center justify-center font-display font-black text-xl text-amber-200">?</div>
          </div>
          <div class="text-[11px] font-semibold text-slate-300">Rule clue: ${esc(_pat.hint)}</div>
          <div class="grid grid-cols-2 gap-2.5 pt-1">
            ${_pat.opts.map((o) => `<button type="button" onclick="ArcadeGames.patternPick('${esc(o)}')" class="btn-3d py-3.5 rounded-2xl bg-gradient-to-br from-fuchsia-500 to-purple-700 border border-fuchsia-200/60 font-display font-black text-xl text-white shadow-lg">${esc(o)}</button>`).join('')}
          </div>
        </div>
        ${_pat.status === 'win' ? winBanner('pattern-lock', 'Chest Unlocked!') : ''}
      </div>
    `;
  }

  /* --------------------------------------------------------------------------
   * GAME 15: Sky Aviator — Math & Reflex Flight (60fps Canvas, 100% Educational)
   * Take off down a neon runway into parallax clouds. Solve mental-math boosts
   * to trigger supersonic speed & collect Stars before turbulence ends the flight.
   * Zero real-money or betting mechanics — awards educational Stars & IQ XP only.
   * -------------------------------------------------------------------------- */
  let _avi = {
    phase: 'ready', // ready | flying | banked | turb
    mult: 1.0,
    turbAt: 4.5,
    altitude: 0,
    speed: 0,
    t: 0,
    boostFlash: 0,
    math: null,
    solvedCount: 0,
    collectedStars: 0,
    particles: [],
    rings: [],
    stars: [],
    clouds: [],
    lastTs: 0
  };

  function makeQuickMath(lv) {
    const ops = lv >= 3 ? ['+', '-', '×'] : ['+', '-'];
    const op = ops[Math.floor(Math.random() * ops.length)];
    let a, b, ans;
    if (op === '+') { a = 4 + Math.floor(Math.random() * (10 + lv * 3)); b = 3 + Math.floor(Math.random() * (9 + lv * 2)); ans = a + b; }
    else if (op === '-') { a = 12 + Math.floor(Math.random() * (12 + lv * 3)); b = 2 + Math.floor(Math.random() * Math.min(a - 1, 10 + lv)); ans = a - b; }
    else { a = 2 + Math.floor(Math.random() * Math.min(10, 5 + lv)); b = 2 + Math.floor(Math.random() * 9); ans = a * b; }
    const set = new Set([ans]);
    while (set.size < 3) {
      const off = (Math.floor(Math.random() * 5) + 1) * (Math.random() < 0.5 ? 1 : -1);
      if (ans + off >= 0) set.add(ans + off);
    }
    return { q: `${a} ${op} ${b}`, ans, opts: [...set].sort(() => Math.random() - 0.5) };
  }

  function initSkyAviator() {
    const lv = getLv('sky-aviator');
    _avi = {
      phase: 'ready',
      mult: 1.0,
      turbAt: 2.3 + Math.random() * 6.0 + Math.min(2.5, lv * 0.25),
      altitude: 0,
      speed: 0,
      t: 0,
      boostFlash: 0,
      math: makeQuickMath(lv),
      solvedCount: 0,
      collectedStars: 0,
      particles: [],
      rings: [],
      stars: Array.from({ length: 34 }, () => ({ x: Math.random(), y: Math.random() * 0.78, s: 1 + Math.random() * 2, tw: Math.random() * 6.28 })),
      clouds: Array.from({ length: 8 }, (_, i) => ({ x: (i / 8) * 1.25, y: 0.22 + Math.random() * 0.55, w: 60 + Math.random() * 70, spd: 0.08 + Math.random() * 0.14 })),
      lastTs: 0
    };
  }

  function aviStart() {
    if (_avi.phase !== 'ready') return;
    _avi.phase = 'flying';
    _avi.t = 0;
    _avi.mult = 1.0;
    _avi.boostFlash = 0.6;
    warmChime('bell', 440, 0.16);
    redraw();
    setTimeout(startAviatorLoop, 30);
  }

  function aviAnswerMath(val) {
    if (_avi.phase !== 'flying' || !_avi.math) return;
    if (Number(val) === _avi.math.ans) {
      _avi.solvedCount += 1;
      _avi.mult = Math.min(12.0, Number((_avi.mult + 0.65).toFixed(2)));
      _avi.turbAt += 1.4; // reward skill with extra smooth sky!
      _avi.boostFlash = 1.0;
      _avi.rings.push({ r: 10, alpha: 1 });
      if (root.SoundManager) root.SoundManager.correct();
      if (root.HapticManager) root.HapticManager.trigger(16);
      _avi.math = makeQuickMath(getLv('sky-aviator') + _avi.solvedCount);
      const qEl = document.getElementById('avi-math-box');
      if (qEl) qEl.innerHTML = renderAviMathInner();
    } else {
      oopsFeedback();
      _avi.math = makeQuickMath(getLv('sky-aviator'));
      const qEl = document.getElementById('avi-math-box');
      if (qEl) qEl.innerHTML = renderAviMathInner();
    }
  }

  function aviCollect() {
    if (_avi.phase !== 'flying') return;
    _avi.phase = 'banked';
    const earned = Math.max(1, Math.min(3, Math.floor(_avi.mult >= 4 ? 3 : _avi.mult >= 2 ? 2 : 1)));
    const xp = Math.round(15 + _avi.mult * 4 + _avi.solvedCount * 5);
    _avi.collectedStars = earned;
    rewardWin('sky-aviator', earned, 0, 0, xp);
    if (_rafId) { cancelAnimationFrame(_rafId); _rafId = null; }
    redraw();
  }

  function renderAviMathInner() {
    if (!_avi.math) return '';
    return `
      <div class="text-[10px] font-bold text-cyan-200 uppercase tracking-wider">⚡ Boost Math (+0.65x)</div>
      <div class="flex items-center justify-between gap-2 mt-1">
        <div class="font-display font-black text-base text-white whitespace-nowrap">${esc(_avi.math.q)} = ?</div>
        <div class="flex gap-1.5">
          ${_avi.math.opts.map((o) => `<button type="button" onclick="ArcadeGames.aviAnswerMath(${o})" class="btn-3d px-3.5 py-2 rounded-xl bg-gradient-to-br from-cyan-400 to-indigo-600 text-white font-display font-black text-sm border border-white/40">${o}</button>`).join('')}
        </div>
      </div>
    `;
  }

  function startAviatorLoop() {
    const cvs = document.getElementById('aviator-canvas');
    if (!cvs || _activeGame !== 'sky-aviator') return;
    if (_rafId) { cancelAnimationFrame(_rafId); _rafId = null; }
    const dpr = Math.min(2, root.devicePixelRatio || 1);
    const rect = cvs.getBoundingClientRect();
    const W = Math.max(280, Math.round(rect.width || 340));
    const H = Math.max(220, Math.round(rect.height || 260));
    cvs.width = W * dpr;
    cvs.height = H * dpr;
    const ctx = cvs.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    _avi.lastTs = performance.now();

    function drawFrame(now) {
      if (_activeGame !== 'sky-aviator') return;
      const dt = Math.min(0.05, Math.max(0.008, (now - _avi.lastTs) / 1000));
      _avi.lastTs = now;

      if (_avi.phase === 'flying') {
        _avi.t += dt;
        _avi.mult = Number((_avi.mult + dt * (0.28 + _avi.t * 0.045)).toFixed(2));
        _avi.altitude = Math.min(1, _avi.t / 4.2);
        _avi.boostFlash = Math.max(0, _avi.boostFlash - dt * 1.8);
        if (_avi.mult >= _avi.turbAt) {
          _avi.phase = 'turb';
          oopsFeedback();
          if (_rafId) { cancelAnimationFrame(_rafId); _rafId = null; }
          redraw();
          return;
        }
        const mEl = document.getElementById('avi-mult-lbl');
        if (mEl) mEl.textContent = `${_avi.mult.toFixed(2)}x`;
      }

      // Sky gradient shifts from deep obsidian night to cosmic nebula with altitude
      const sky = ctx.createLinearGradient(0, 0, 0, H);
      sky.addColorStop(0, _avi.boostFlash > 0.2 ? '#1e1b4b' : '#090b22');
      sky.addColorStop(0.55, _avi.phase === 'turb' ? '#4c1d3d' : '#1e1b4b');
      sky.addColorStop(1, '#312e81');
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, W, H);

      // Twinkling stars
      _avi.stars.forEach((st) => {
        if (_avi.phase === 'flying') {
          st.x -= dt * (0.08 + _avi.altitude * 0.25);
          if (st.x < 0) { st.x = 1.02; st.y = Math.random() * 0.78; }
        }
        const alpha = 0.45 + 0.55 * Math.sin(now / 320 + st.tw);
        ctx.fillStyle = `rgba(224,242,254,${alpha.toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(st.x * W, st.y * H, st.s, 0, Math.PI * 2);
        ctx.fill();
      });

      // Parallax clouds
      _avi.clouds.forEach((cl) => {
        if (_avi.phase === 'flying') {
          cl.x -= dt * cl.spd * (1 + _avi.altitude * 1.4);
          if (cl.x < -0.35) { cl.x = 1.15; cl.y = 0.22 + Math.random() * 0.55; }
        }
        const cx = cl.x * W, cy = cl.y * H;
        ctx.fillStyle = 'rgba(199,210,254,0.16)';
        ctx.beginPath();
        ctx.ellipse(cx, cy, cl.w * 0.5, 16, 0, 0, Math.PI * 2);
        ctx.ellipse(cx - cl.w * 0.2, cy - 8, cl.w * 0.28, 12, 0, 0, Math.PI * 2);
        ctx.ellipse(cx + cl.w * 0.2, cy - 6, cl.w * 0.25, 11, 0, 0, Math.PI * 2);
        ctx.fill();
      });

      // Glowing runway (slides down on takeoff)
      const rwY = H - 30 + _avi.altitude * 95;
      if (rwY < H + 30) {
        ctx.fillStyle = '#0f172a';
        ctx.fillRect(0, rwY, W, 38);
        ctx.strokeStyle = '#38bdf8';
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(0, rwY); ctx.lineTo(W, rwY); ctx.stroke();
        ctx.fillStyle = '#fde047';
        const dashOff = _avi.phase === 'flying' ? (now * 0.45) % 42 : 0;
        for (let x = -42; x < W + 42; x += 42) {
          ctx.fillRect(x - dashOff, rwY + 14, 22, 4);
        }
      }

      // Flight curve & jet coordinates
      const jx = _avi.phase === 'ready' ? 54 : Math.min(W * 0.72, 54 + _avi.altitude * (W * 0.54));
      const bob = _avi.phase === 'flying' ? Math.sin(now / 260) * 6 : 0;
      const jy = _avi.phase === 'ready' ? H - 46 : Math.max(58, H - 56 - Math.pow(_avi.altitude, 0.85) * (H - 125)) + bob;

      // Glowing flight arc trail
      if (_avi.phase !== 'ready') {
        const arcGrad = ctx.createLinearGradient(0, H - 30, jx, jy);
        arcGrad.addColorStop(0, 'rgba(56,189,248,0.05)');
        arcGrad.addColorStop(0.6, 'rgba(168,85,247,0.45)');
        arcGrad.addColorStop(1, 'rgba(250,204,21,0.92)');
        ctx.strokeStyle = arcGrad;
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(20, H - 36);
        ctx.quadraticCurveTo(jx * 0.45, H - 36, jx - 16, jy + 4);
        ctx.stroke();
      }

      // Supersonic shockwave rings
      _avi.rings = _avi.rings.filter((rg) => rg.alpha > 0.04);
      _avi.rings.forEach((rg) => {
        rg.r += dt * 165;
        rg.alpha -= dt * 1.4;
        ctx.strokeStyle = `rgba(56,189,248,${rg.alpha.toFixed(2)})`;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(jx, jy, rg.r, 0, Math.PI * 2);
        ctx.stroke();
      });

      // Afterburner particles
      if (_avi.phase === 'flying') {
        _avi.particles.push({
          x: jx - 24, y: jy + 2 + (Math.random() - 0.5) * 4,
          vx: -90 - Math.random() * 90 - _avi.boostFlash * 80,
          vy: (Math.random() - 0.5) * 28,
          r: 3 + Math.random() * 4 + _avi.boostFlash * 3,
          life: 0.45,
          col: _avi.boostFlash > 0.2 ? '#38bdf8' : (Math.random() < 0.5 ? '#f59e0b' : '#f43f5e')
        });
      }
      _avi.particles = _avi.particles.filter((p) => p.life > 0);
      _avi.particles.forEach((p) => {
        p.life -= dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        ctx.globalAlpha = Math.max(0, p.life / 0.45);
        ctx.fillStyle = p.col;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
      });
      ctx.globalAlpha = 1;

      // Sleek Neon Jet Vector Graphic
      ctx.save();
      ctx.translate(jx, jy);
      ctx.rotate(_avi.phase === 'ready' ? 0 : -0.22 + Math.sin(now / 380) * 0.04);
      // Jet shadow glow
      ctx.shadowColor = _avi.boostFlash > 0.2 ? '#38bdf8' : '#a855f7';
      ctx.shadowBlur = 16;
      // Fuselage
      ctx.fillStyle = '#f8fafc';
      ctx.beginPath();
      ctx.moveTo(28, 0);
      ctx.quadraticCurveTo(10, -10, -24, -4);
      ctx.lineTo(-28, 4);
      ctx.quadraticCurveTo(8, 10, 28, 0);
      ctx.closePath();
      ctx.fill();
      // Wing
      ctx.fillStyle = '#38bdf8';
      ctx.beginPath(); ctx.moveTo(-2, 0); ctx.lineTo(-16, -15); ctx.lineTo(-8, 0); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.moveTo(-2, 2); ctx.lineTo(-15, 13); ctx.lineTo(-7, 2); ctx.closePath(); ctx.fill();
      // Tail fin
      ctx.fillStyle = '#f43f5e';
      ctx.beginPath(); ctx.moveTo(-18, -3); ctx.lineTo(-28, -14); ctx.lineTo(-25, 2); ctx.closePath(); ctx.fill();
      // Cockpit glass
      ctx.fillStyle = '#0ea5e9';
      ctx.beginPath(); ctx.ellipse(10, -2, 8, 3.6, -0.1, 0, Math.PI * 2); ctx.fill();
      ctx.shadowBlur = 0;
      ctx.restore();

      // Big centered multiplier readout
      ctx.textAlign = 'center';
      ctx.font = '900 42px Orbitron, sans-serif';
      ctx.fillStyle = _avi.phase === 'turb' ? '#fb7185' : _avi.phase === 'banked' ? '#34d399' : '#fde047';
      ctx.fillText(`${_avi.mult.toFixed(2)}x`, W * 0.5, 52);
      ctx.font = '700 11px sans-serif';
      ctx.fillStyle = '#e0e7ff';
      const statusTxt = _avi.phase === 'ready' ? 'READY FOR TAKEOFF' : _avi.phase === 'flying' ? 'STAR MULTIPLIER CLIMBING' : _avi.phase === 'banked' ? 'STARS COLLECTED!' : 'TURBULENCE! FLY AGAIN';
      ctx.fillText(statusTxt, W * 0.5, 70);

      if (_avi.phase === 'flying' || _avi.phase === 'ready') {
        _rafId = requestAnimationFrame(drawFrame);
      }
    }
    _rafId = requestAnimationFrame(drawFrame);
  }

  function renderSkyAviator(game) {
    const t = ui();
    setTimeout(startAviatorLoop, 40);
    return `
      ${gameHeader(game, `<span id="avi-mult-lbl" class="px-2.5 py-1 rounded-xl bg-amber-400/20 border border-amber-300/50 text-xs font-display font-black text-amber-200 tabular-nums">${_avi.mult.toFixed(2)}x</span>`)}
      <div class="flex-1 overflow-y-auto no-scrollbar px-3.5 pb-[84px] space-y-2.5 pt-2">
        <div class="rounded-3xl overflow-hidden border-2 border-indigo-400/45 shadow-2xl bg-slate-950">
          <canvas id="aviator-canvas" class="w-full block" style="height:245px;"></canvas>
        </div>

        ${_avi.phase === 'ready' ? `
          <div class="glossy-3d-card rounded-2xl p-3 text-center space-y-2">
            <div class="text-xs font-semibold text-indigo-100">Launch your jet, solve quick mental math for supersonic boosts, and tap <b>Collect Stars</b> before turbulence hits! (100% educational star points)</div>
            <button type="button" onclick="ArcadeGames.aviStart()" class="btn-3d btn-3d-cyan w-full py-3.5 rounded-2xl font-display font-black text-sm text-void uppercase">🚀 Launch Flight</button>
          </div>
        ` : ''}

        ${_avi.phase === 'flying' ? `
          <div id="avi-math-box" class="glossy-3d-card rounded-2xl p-3 border border-cyan-400/45">${renderAviMathInner()}</div>
          <button type="button" onclick="ArcadeGames.aviCollect()" class="btn-3d btn-3d-gold w-full py-3.5 rounded-2xl font-display font-black text-sm text-void uppercase shadow-xl">⭐ Collect Stars (${_avi.mult.toFixed(2)}x)</button>
        ` : ''}

        ${_avi.phase === 'banked' ? winBanner('sky-aviator', `Landed Safely at ${_avi.mult.toFixed(2)}x!`) : ''}

        ${_avi.phase === 'turb' ? `
          <div class="glossy-3d-card rounded-3xl p-4 text-center space-y-2.5 border-2 border-rose-400">
            <div class="text-3xl">🌪️</div>
            <div class="font-display font-black text-sm text-rose-200">Turbulence at ${_avi.mult.toFixed(2)}x!</div>
            <div class="text-[11px] text-slate-200">Solve boost math faster or tap Collect Stars earlier next flight!</div>
            <button type="button" onclick="ArcadeGames.launch('sky-aviator')" class="btn-3d btn-3d-pink w-full py-3 rounded-xl font-display font-black text-xs text-white uppercase">${esc(t.retry)}</button>
          </div>
        ` : ''}
      </div>
    `;
  }

  /* --------------------------------------------------------------------------
   * GAME 16: Space Meteor Math Blaster (60fps Canvas Arcade Shooter)
   * Pilot a neon starfighter and blast the meteor matching the equation!
   * -------------------------------------------------------------------------- */
  let _met = {
    status: 'play', // play | win | lose
    shield: 3,
    score: 0,
    goal: 8,
    hits: 0,
    combo: 0,
    freezeTimer: 0,
    shake: 0,
    ttsOn: true,
    shipX: 0.5,
    eq: null,
    meteors: [],
    lasers: [],
    sparks: [],
    popups: [],
    lastTs: 0,
    wave: 1
  };

  function metSpeakEq() {
    if (!_met.eq) return;
    const txt = String(_met.eq.q).replace('+', ' যোগ ').replace('−', ' বিয়োগ ').replace('-', ' বিয়োগ ').replace('×', ' গুণ ') + ' সমান কত?';
    if (root.NaturalVoiceEngine && root.NaturalVoiceEngine.speak) {
      root.NaturalVoiceEngine.speak(txt, 'bn-IN', { force: true, mode: 'normal' });
    } else if (root.VoiceEngine && root.VoiceEngine.speak) {
      root.VoiceEngine.speak(txt, 'bn-IN', { force: true, chime: false });
    }
  }
  function metToggleTts() { _met.ttsOn = !_met.ttsOn; redraw(); }

  function spawnMeteorWave() {
    const lv = getLv('meteor-blaster') + Math.floor(_met.hits / 3);
    const eq = makeQuickMath(lv);
    _met.eq = eq;
    const vals = new Set([eq.ans]);
    while (vals.size < 4) {
      const off = (Math.floor(Math.random() * 6) + 1) * (Math.random() < 0.5 ? 1 : -1);
      if (eq.ans + off >= 0) vals.add(eq.ans + off);
    }
    const arr = [...vals].sort(() => Math.random() - 0.5);
    const lanes = [0.14, 0.38, 0.62, 0.86];
    const baseSpd = 0.095 + Math.min(0.11, lv * 0.012);
    _met.meteors = arr.map((v, i) => ({
      val: v,
      x: lanes[i],
      y: -0.05 - Math.random() * 0.22,
      r: 23,
      spd: baseSpd * (0.9 + Math.random() * 0.25),
      rot: Math.random() * Math.PI * 2,
      freeze: false,
      hit: false
    }));
    // Chance to drop a glowing Freeze-Time bonus meteor (❄️)
    if (_met.wave >= 2 && Math.random() < 0.55) {
      _met.meteors.push({
        val: '❄️', x: 0.26 + Math.random() * 0.48, y: -0.18, r: 18,
        spd: baseSpd * 0.85, rot: 0, freeze: true, hit: false
      });
    }
    _met.wave += 1;
    const eqEl = document.getElementById('met-eq');
    if (eqEl) eqEl.textContent = `${eq.q} = ?`;
    if (_met.ttsOn) metSpeakEq();
  }

  function initMeteorBlaster() {
    const lv = getLv('meteor-blaster');
    _met = {
      status: 'play',
      shield: 3,
      score: 0,
      goal: 6 + Math.min(6, lv),
      hits: 0,
      combo: 0,
      freezeTimer: 0,
      shake: 0,
      ttsOn: true,
      shipX: 0.5,
      eq: null,
      meteors: [],
      lasers: [],
      sparks: [],
      popups: [],
      lastTs: 0,
      wave: 1
    };
    spawnMeteorWave();
  }

  function metTapCanvas(clientX, clientY) {
    if (_met.status !== 'play') return;
    const cvs = document.getElementById('meteor-canvas');
    if (!cvs) return;
    const rect = cvs.getBoundingClientRect();
    const nx = (clientX - rect.left) / rect.width;
    const ny = (clientY - rect.top) / rect.height;
    _met.shipX = Math.max(0.08, Math.min(0.92, nx));
    let targetX = _met.shipX;
    for (const m of _met.meteors) {
      if (!m.hit && Math.abs(m.x - nx) < 0.13 && Math.abs(m.y - ny) < 0.16) {
        targetX = m.x;
        _met.shipX = m.x;
        break;
      }
    }
    _met.lasers.push({ x: targetX, y: 0.84, vy: -1.65 });
    warmChime('checkpoint', 620 + Math.min(8, _met.combo) * 45, 0.07);
  }

  function explodeMeteor(W, H, m, good, customCol) {
    const col = customCol || (good ? '#34d399' : '#fb7185');
    for (let i = 0; i < 20; i++) {
      const ang = (i / 20) * Math.PI * 2;
      const sp = 60 + Math.random() * 115;
      _met.sparks.push({ x: m.x * W, y: m.y * H, vx: Math.cos(ang) * sp, vy: Math.sin(ang) * sp, r: 3 + Math.random() * 3.5, life: 0.52, col });
    }
  }

  function startMeteorLoop() {
    const cvs = document.getElementById('meteor-canvas');
    if (!cvs || _activeGame !== 'meteor-blaster') return;
    if (_rafId) { cancelAnimationFrame(_rafId); _rafId = null; }
    const dpr = Math.min(2, root.devicePixelRatio || 1);
    const rect = cvs.getBoundingClientRect();
    const W = Math.max(280, Math.round(rect.width || 340));
    const H = Math.max(280, Math.round(rect.height || 310));
    cvs.width = W * dpr;
    cvs.height = H * dpr;
    const ctx = cvs.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    _met.lastTs = performance.now();

    function frame(now) {
      if (_activeGame !== 'meteor-blaster') return;
      const dt = Math.min(0.05, Math.max(0.008, (now - _met.lastTs) / 1000));
      _met.lastTs = now;
      if (_met.freezeTimer > 0) _met.freezeTimer = Math.max(0, _met.freezeTimer - dt);
      if (_met.shake > 0) _met.shake = Math.max(0, _met.shake - dt);

      ctx.save();
      if (_met.shake > 0) ctx.translate((Math.random() - 0.5) * 7, (Math.random() - 0.5) * 7);

      // Deep space backdrop (icy tint when Freeze Time is active)
      const bg = ctx.createLinearGradient(0, 0, 0, H);
      if (_met.freezeTimer > 0) {
        bg.addColorStop(0, '#082f49'); bg.addColorStop(0.65, '#0c4a6e'); bg.addColorStop(1, '#0f172a');
      } else {
        bg.addColorStop(0, '#020617'); bg.addColorStop(0.65, '#17153b'); bg.addColorStop(1, '#0f172a');
      }
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, W, H);

      for (let i = 0; i < 30; i++) {
        const sx = ((i * 73) % 100) * 0.01 * W;
        const sy = (((i * 41 + now * (_met.freezeTimer > 0 ? 0.008 : 0.028)) % 100)) * 0.01 * H;
        ctx.fillStyle = _met.freezeTimer > 0 ? 'rgba(186,230,253,0.75)' : 'rgba(224,242,254,0.52)';
        ctx.fillRect(sx, sy, i % 5 === 0 ? 3 : 2, i % 5 === 0 ? 3 : 2);
      }

      // Shield line
      ctx.strokeStyle = _met.freezeTimer > 0 ? '#38bdf8' : _met.shield > 1 ? 'rgba(56,189,248,0.72)' : 'rgba(251,113,133,0.9)';
      ctx.lineWidth = 3.5;
      ctx.beginPath(); ctx.moveTo(0, H * 0.80); ctx.lineTo(W, H * 0.80); ctx.stroke();

      if (_met.status === 'play') {
        let hitCorrect = false;
        _met.lasers = _met.lasers.filter((l) => l.y > -0.05);
        for (let li = _met.lasers.length - 1; li >= 0; li--) {
          const l = _met.lasers[li];
          l.y += l.vy * dt;
          for (const m of _met.meteors) {
            if (m.hit) continue;
            if (Math.hypot((l.x - m.x) * W, (l.y - m.y) * H) < m.r + 10) {
              m.hit = true;
              _met.lasers.splice(li, 1);
              if (m.freeze) {
                _met.freezeTimer = 4.0;
                _met.score += 50;
                explodeMeteor(W, H, m, true, '#7dd3fc');
                _met.popups.push({ x: m.x * W, y: m.y * H, text: '❄️ FREEZE!', col: '#7dd3fc', life: 1.0 });
                warmChime('success', 880, 0.14);
              } else if (m.val === _met.eq.ans) {
                _met.combo = Math.min(10, _met.combo + 1);
                explodeMeteor(W, H, m, true, _met.combo >= 3 ? '#fde047' : '#34d399');
                _met.hits += 1;
                _met.score += 100 * _met.combo;
                _met.shake = 0.16;
                _met.popups.push({ x: m.x * W, y: m.y * H, text: _met.combo >= 2 ? `COMBO x${_met.combo}!` : '+100', col: '#fde047', life: 0.95 });
                warmChime('checkpoint', 480 + _met.combo * 70, 0.12);
                const scEl = document.getElementById('met-score');
                if (scEl) scEl.textContent = `${_met.hits}/${_met.goal}`;
                const cbEl = document.getElementById('met-combo');
                if (cbEl) cbEl.textContent = `x${Math.max(1, _met.combo)}`;
                if (_met.hits >= _met.goal) {
                  _met.status = 'win';
                  rewardWin('meteor-blaster', _met.shield >= 3 ? 3 : 2, 0, 0, 30);
                  if (_rafId) { cancelAnimationFrame(_rafId); _rafId = null; }
                  redraw();
                  return;
                }
                hitCorrect = true;
              } else {
                _met.combo = 0;
                _met.shake = 0.24;
                explodeMeteor(W, H, m, false);
                _met.shield -= 1;
                oopsFeedback();
                const shEl = document.getElementById('met-shield');
                if (shEl) shEl.textContent = '🛡️'.repeat(Math.max(0, _met.shield));
                const cbEl = document.getElementById('met-combo');
                if (cbEl) cbEl.textContent = 'x1';
                if (_met.shield <= 0) {
                  _met.status = 'lose';
                  if (_rafId) { cancelAnimationFrame(_rafId); _rafId = null; }
                  redraw();
                  return;
                }
              }
              break;
            }
          }
        }
        if (hitCorrect) spawnMeteorWave();

        const spdMul = _met.freezeTimer > 0 ? 0.30 : 1.0;
        for (const m of _met.meteors) {
          if (m.hit) continue;
          m.y += m.spd * spdMul * dt;
          m.rot += dt * 1.1;
          if (m.y >= 0.78) {
            m.hit = true;
            if (!m.freeze && m.val === _met.eq.ans) {
              _met.combo = 0;
              _met.shake = 0.24;
              _met.shield -= 1;
              oopsFeedback();
              const shEl = document.getElementById('met-shield');
              if (shEl) shEl.textContent = '🛡️'.repeat(Math.max(0, _met.shield));
              if (_met.shield <= 0) {
                _met.status = 'lose';
                if (_rafId) { cancelAnimationFrame(_rafId); _rafId = null; }
                redraw();
                return;
              }
              spawnMeteorWave();
              break;
            }
          }
        }
      }

      // Draw fire-tailed glowing meteors
      for (const m of _met.meteors) {
        if (m.hit) continue;
        const mx = m.x * W, my = m.y * H;
        ctx.save();
        ctx.translate(mx, my);
        // Fiery tail (or icy trail for freeze bonus)
        const tail = ctx.createLinearGradient(0, -m.r - 36, 0, 0);
        if (m.freeze) {
          tail.addColorStop(0, 'rgba(56,189,248,0)');
          tail.addColorStop(1, 'rgba(125,211,252,0.85)');
        } else {
          tail.addColorStop(0, 'rgba(249,115,22,0)');
          tail.addColorStop(0.55, 'rgba(251,146,60,0.45)');
          tail.addColorStop(1, 'rgba(253,224,71,0.92)');
        }
        ctx.fillStyle = tail;
        ctx.beginPath();
        ctx.moveTo(-m.r * 0.75, 0);
        ctx.lineTo(0, -m.r - 38);
        ctx.lineTo(m.r * 0.75, 0);
        ctx.closePath();
        ctx.fill();

        const orb = ctx.createRadialGradient(-5, -5, 3, 0, 0, m.r);
        if (m.freeze) {
          orb.addColorStop(0, '#e0f2fe'); orb.addColorStop(1, '#0284c7');
        } else {
          orb.addColorStop(0, '#475569'); orb.addColorStop(1, '#0f172a');
        }
        ctx.fillStyle = orb;
        ctx.strokeStyle = m.freeze ? '#7dd3fc' : '#fb923c';
        ctx.lineWidth = 2.6;
        ctx.beginPath(); ctx.arc(0, 0, m.r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.fillStyle = m.freeze ? '#ffffff' : '#fde047';
        ctx.font = m.freeze ? '18px sans-serif' : '900 16px Orbitron, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(String(m.val), 0, 1);
        ctx.restore();
      }

      // Glowing turret laser beams
      _met.lasers.forEach((l) => {
        ctx.save();
        ctx.shadowColor = '#38bdf8'; ctx.shadowBlur = 12;
        ctx.fillStyle = '#e0f2fe';
        ctx.fillRect(l.x * W - 2.5, l.y * H - 20, 5, 28);
        ctx.fillStyle = '#38bdf8';
        ctx.fillRect(l.x * W - 4.5, l.y * H - 14, 9, 14);
        ctx.restore();
      });

      // Explosion sparks
      _met.sparks = _met.sparks.filter((p) => p.life > 0);
      _met.sparks.forEach((p) => {
        p.life -= dt; p.x += p.vx * dt; p.y += p.vy * dt;
        ctx.globalAlpha = Math.max(0, p.life / 0.52);
        ctx.fillStyle = p.col;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
      });
      ctx.globalAlpha = 1;

      // Floating combo/freeze popups
      _met.popups = _met.popups.filter((p) => p.life > 0);
      _met.popups.forEach((p) => {
        p.life -= dt; p.y -= 32 * dt;
        ctx.save();
        ctx.globalAlpha = Math.min(1, p.life);
        ctx.font = '900 13px Orbitron, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillStyle = p.col;
        ctx.fillText(p.text, p.x, p.y);
        ctx.restore();
      });

      // Glowing Starfighter Turret
      const sx = _met.shipX * W, sy = H * 0.90;
      ctx.save();
      ctx.translate(sx, sy);
      ctx.shadowColor = '#38bdf8'; ctx.shadowBlur = 16;
      ctx.fillStyle = '#e0f2fe';
      ctx.beginPath();
      ctx.moveTo(0, -20); ctx.lineTo(18, 13); ctx.lineTo(0, 6); ctx.lineTo(-18, 13);
      ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#38bdf8';
      ctx.beginPath(); ctx.arc(0, -2, 5.5, 0, Math.PI * 2); ctx.fill();
      ctx.restore();

      ctx.restore();
      if (_met.status === 'play') _rafId = requestAnimationFrame(frame);
    }
    _rafId = requestAnimationFrame(frame);
  }

  function renderMeteorBlaster(game) {
    const t = ui();
    setTimeout(startMeteorLoop, 40);
    return `
      ${gameHeader(game, `<span id="met-shield" class="text-xs">${'🛡️'.repeat(Math.max(0, _met.shield))}</span>`)}
      <div class="flex-1 overflow-y-auto no-scrollbar px-3.5 pb-[84px] space-y-2.5 pt-2">
        <div class="glossy-3d-card rounded-2xl px-3.5 py-2.5 flex items-center justify-between border border-cyan-400/45 gap-2">
          <div class="min-w-0">
            <div class="text-[9.5px] font-bold text-cyan-200 uppercase">Target Equation · 🔥 <span id="met-combo">x${Math.max(1, _met.combo)}</span></div>
            <div id="met-eq" class="font-display font-black text-xl text-amber-300">${_met.eq ? esc(_met.eq.q + ' = ?') : ''}</div>
          </div>
          <div class="flex items-center gap-2 shrink-0">
            <button type="button" onclick="ArcadeGames.metToggleTts()" class="px-2 py-1 rounded-xl glass-card border border-white/20 text-xs">${_met.ttsOn ? '🔊' : '🔇'}</button>
            <div class="text-right">
              <div class="text-[9px] font-bold text-slate-300 uppercase">Blasted</div>
              <div id="met-score" class="font-display font-black text-lg text-emerald-300 tabular-nums">${_met.hits}/${_met.goal}</div>
            </div>
          </div>
        </div>
        <div class="rounded-3xl overflow-hidden border-2 border-purple-400/45 shadow-2xl bg-slate-950 touch-none">
          <canvas id="meteor-canvas" onpointerdown="ArcadeGames.metTapCanvas(event.clientX, event.clientY)" class="w-full block cursor-crosshair" style="height:310px;"></canvas>
        </div>
        <div class="text-center text-[11px] font-semibold text-indigo-200">সঠিক সংখ্যার উল্কায় ট্যাপ করে লেজার ফায়ার করো! ❄️ বরফ উল্কা = টাইম ফ্রিজ!</div>
        ${_met.status === 'win' ? winBanner('meteor-blaster', 'Shield Defended! Mission Clear!') : ''}
        ${_met.status === 'lose' ? `
          <div class="glossy-3d-card rounded-3xl p-4 text-center space-y-2 border-2 border-rose-400">
            <div class="text-3xl">💥</div>
            <div class="font-display font-black text-sm text-rose-200">Shield Depleted! You blasted ${_met.hits} meteors.</div>
            <button type="button" onclick="ArcadeGames.launch('meteor-blaster')" class="btn-3d btn-3d-pink w-full py-2.5 rounded-xl font-black text-xs text-white">${esc(t.retry)}</button>
          </div>
        ` : ''}
      </div>
    `;
  }

  /* --------------------------------------------------------------------------
   * GAME 17: 2048 Brain Number Merge (Smooth Sliding Tiles + Undo + Best Score)
   * -------------------------------------------------------------------------- */
  const BEST_2048_KEY = 'bc_2048_best';
  let _g2048 = { grid: [], score: 0, best: 0, prevGrid: null, prevScore: 0, wonMilestone: false, over: false, ptrX: 0, ptrY: 0 };

  function loadBest2048() {
    try { return Number(localStorage.getItem(BEST_2048_KEY) || 0) || 0; } catch (e) { return 0; }
  }
  function saveBest2048(v) {
    try { localStorage.setItem(BEST_2048_KEY, String(v)); } catch (e) {}
  }

  function add2048Tile(grid) {
    const empty = [];
    for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) if (!grid[r][c]) empty.push([r, c]);
    if (!empty.length) return;
    const [r, c] = empty[Math.floor(Math.random() * empty.length)];
    grid[r][c] = Math.random() < 0.88 ? 2 : 4;
  }

  function init2048() {
    const grid = Array.from({ length: 4 }, () => [0, 0, 0, 0]);
    add2048Tile(grid);
    add2048Tile(grid);
    _g2048 = { grid, score: 0, best: loadBest2048(), prevGrid: null, prevScore: 0, wonMilestone: false, over: false, ptrX: 0, ptrY: 0 };
  }

  function slideLine(arr) {
    const nz = arr.filter((x) => x > 0);
    let gained = 0;
    const out = [];
    for (let i = 0; i < nz.length; i++) {
      if (i + 1 < nz.length && nz[i] === nz[i + 1]) {
        const v = nz[i] * 2;
        out.push(v);
        gained += v;
        i++;
      } else {
        out.push(nz[i]);
      }
    }
    while (out.length < 4) out.push(0);
    return { out, gained };
  }

  function canMove2048(g) {
    for (let r = 0; r < 4; r++) {
      for (let c = 0; c < 4; c++) {
        if (!g[r][c]) return true;
        if (c < 3 && g[r][c] === g[r][c + 1]) return true;
        if (r < 3 && g[r][c] === g[r + 1][c]) return true;
      }
    }
    return false;
  }

  function mergeMove(dir) {
    if (_g2048.over) return;
    const oldSnap = _g2048.grid.map((r) => [...r]);
    const oldScore = _g2048.score;
    const g = _g2048.grid.map((r) => [...r]);
    let changed = false;
    let gained = 0;

    if (dir === 'left' || dir === 'right') {
      for (let r = 0; r < 4; r++) {
        const src = dir === 'right' ? [...g[r]].reverse() : [...g[r]];
        const res = slideLine(src);
        const finalRow = dir === 'right' ? res.out.reverse() : res.out;
        if (finalRow.some((v, i) => v !== g[r][i])) changed = true;
        g[r] = finalRow;
        gained += res.gained;
      }
    } else {
      for (let c = 0; c < 4; c++) {
        const col = [g[0][c], g[1][c], g[2][c], g[3][c]];
        const src = dir === 'down' ? col.reverse() : col;
        const res = slideLine(src);
        const finalCol = dir === 'down' ? res.out.reverse() : res.out;
        for (let r = 0; r < 4; r++) {
          if (finalCol[r] !== g[r][c]) changed = true;
          g[r][c] = finalCol[r];
        }
        gained += res.gained;
      }
    }

    if (!changed) return;
    _g2048.prevGrid = oldSnap;
    _g2048.prevScore = oldScore;
    _g2048.grid = g;
    _g2048.score += gained;
    if (_g2048.score > _g2048.best) {
      _g2048.best = _g2048.score;
      saveBest2048(_g2048.best);
    }
    add2048Tile(_g2048.grid);
    warmChime(gained > 0 ? 'success' : 'checkpoint', gained > 0 ? 523.25 : 392, 0.08);

    const maxTile = Math.max(..._g2048.grid.flat());
    if (maxTile >= 128 && !_g2048.wonMilestone) {
      _g2048.wonMilestone = true;
      rewardWin('merge-2048', maxTile >= 512 ? 3 : 2, 0, 0, 26);
    }
    _g2048.over = !canMove2048(_g2048.grid);
    redraw();
  }

  function mergeUndo() {
    if (!_g2048.prevGrid) return;
    _g2048.grid = _g2048.prevGrid;
    _g2048.score = _g2048.prevScore;
    _g2048.prevGrid = null;
    _g2048.over = false;
    if (root.SoundManager) root.SoundManager.click();
    redraw();
  }

  function mergePointerDown(x, y) { _g2048.ptrX = x; _g2048.ptrY = y; }
  function mergePointerUp(x, y) {
    const dx = x - _g2048.ptrX, dy = y - _g2048.ptrY;
    if (Math.max(Math.abs(dx), Math.abs(dy)) < 26) return;
    if (Math.abs(dx) > Math.abs(dy)) mergeMove(dx > 0 ? 'right' : 'left');
    else mergeMove(dy > 0 ? 'down' : 'up');
  }

  function tileClass(v) {
    if (!v) return 'bg-slate-900/60 border-white/10 text-transparent';
    if (v === 2) return 'bg-gradient-to-br from-slate-600 to-slate-800 border-slate-400/50 text-white';
    if (v === 4) return 'bg-gradient-to-br from-sky-500 to-blue-700 border-sky-300/60 text-white';
    if (v === 8) return 'bg-gradient-to-br from-cyan-400 to-teal-600 border-cyan-200/70 text-slate-950';
    if (v === 16) return 'bg-gradient-to-br from-emerald-400 to-green-600 border-emerald-200/70 text-slate-950';
    if (v === 32) return 'bg-gradient-to-br from-amber-400 to-orange-600 border-amber-200/80 text-slate-950';
    if (v === 64) return 'bg-gradient-to-br from-rose-500 to-pink-700 border-rose-200/80 text-white';
    if (v === 128) return 'bg-gradient-to-br from-fuchsia-500 to-purple-700 border-fuchsia-200/90 text-white';
    if (v === 256) return 'bg-gradient-to-br from-indigo-400 to-violet-700 border-indigo-200/90 text-white';
    return 'bg-gradient-to-br from-yellow-300 via-amber-400 to-rose-500 border-white text-slate-950 shadow-lg';
  }

  function render2048(game) {
    const t = ui();
    return `
      ${gameHeader(game, `<span class="px-2.5 py-1 rounded-xl bg-amber-400/20 border border-amber-300/50 text-xs font-display font-black text-amber-200 tabular-nums">${_g2048.score}</span>`)}
      <div class="flex-1 overflow-y-auto no-scrollbar px-4 pb-[84px] space-y-3 pt-2">
        <div class="flex items-center justify-between gap-2">
          <div class="glass-card rounded-2xl px-3.5 py-1.5 text-center flex-1">
            <div class="text-[9px] font-bold text-slate-300 uppercase">Score</div>
            <div class="font-display font-black text-sm text-cyan-300 tabular-nums">${_g2048.score}</div>
          </div>
          <div class="glass-card rounded-2xl px-3.5 py-1.5 text-center flex-1">
            <div class="text-[9px] font-bold text-slate-300 uppercase">Best</div>
            <div class="font-display font-black text-sm text-amber-300 tabular-nums">${_g2048.best}</div>
          </div>
          <button type="button" onclick="ArcadeGames.mergeUndo()" ${!_g2048.prevGrid ? 'disabled' : ''} class="btn-3d glass-card px-3 py-2.5 rounded-2xl text-xs font-bold text-white disabled:opacity-35">↩ Undo</button>
          <button type="button" onclick="ArcadeGames.launch('merge-2048')" class="btn-3d glass-card px-3 py-2.5 rounded-2xl text-xs font-bold text-amber-200">🔄</button>
        </div>

        <div onpointerdown="ArcadeGames.mergePointerDown(event.clientX,event.clientY)" onpointerup="ArcadeGames.mergePointerUp(event.clientX,event.clientY)" class="glossy-3d-card rounded-3xl p-2.5 mx-auto touch-none select-none" style="max-width:340px;">
          <div class="grid grid-cols-4 gap-2">
            ${_g2048.grid.flat().map((v) => `
              <div class="aspect-square rounded-2xl border-2 flex items-center justify-center font-display font-black transition-all duration-150 ${v >= 1024 ? 'text-lg' : v >= 128 ? 'text-xl' : 'text-2xl'} ${tileClass(v)}">${v || ''}</div>
            `).join('')}
          </div>
        </div>

        <div class="grid grid-cols-3 gap-2 mx-auto" style="max-width:210px;">
          <div></div>
          <button type="button" onclick="ArcadeGames.mergeMove('up')" class="btn-3d glass-card py-2.5 rounded-xl font-black text-base text-white">↑</button>
          <div></div>
          <button type="button" onclick="ArcadeGames.mergeMove('left')" class="btn-3d glass-card py-2.5 rounded-xl font-black text-base text-white">←</button>
          <button type="button" onclick="ArcadeGames.mergeMove('down')" class="btn-3d glass-card py-2.5 rounded-xl font-black text-base text-white">↓</button>
          <button type="button" onclick="ArcadeGames.mergeMove('right')" class="btn-3d glass-card py-2.5 rounded-xl font-black text-base text-white">→</button>
        </div>

        ${_g2048.over ? `
          <div class="glossy-3d-card rounded-3xl p-4 text-center space-y-2 border-2 border-amber-400">
            <div class="font-display font-black text-sm text-amber-200">Board Full! Final Score: ${_g2048.score}</div>
            <button type="button" onclick="ArcadeGames.launch('merge-2048')" class="btn-3d btn-3d-cyan w-full py-2.5 rounded-xl font-black text-xs text-void">${esc(t.retry)}</button>
          </div>
        ` : ''}
      </div>
    `;
  }

  /* --------------------------------------------------------------------------
   * Hub & Dispatcher
   * -------------------------------------------------------------------------- */
  function openHub() {
    clearTimers();
    _activeGame = null;
    if (root.Router) root.Router.navigate('arcade-hub');
  }

  function launch(gameId) {
    clearTimers();
    if (gameId === 'matrix-flip') {
      const lvl = (root.StateStore && root.StateStore.state && root.StateStore.state.memoryLevel) || getLv('matrix-flip');
      if (root.CardMatchMatrix && root.CardMatchMatrix.launch) {
        root.CardMatchMatrix.launch(lvl);
        return;
      }
      if (root.MemoryEngine && root.MemoryEngine.startCardMatch) {
        root.MemoryEngine.startCardMatch(lvl);
        return;
      }
      if (typeof MemoryEngine !== 'undefined' && MemoryEngine.startCardMatch) {
        MemoryEngine.startCardMatch(lvl);
        return;
      }
      gameId = 'safari-memory';
    }
    if (gameId === 'neural-pulse') {
      if (root.NeuralPulseSequence && root.NeuralPulseSequence.launch) {
        root.NeuralPulseSequence.launch();
        return;
      }
      if (root.MemoryEngine && root.MemoryEngine.startSequenceMode) {
        root.MemoryEngine.startSequenceMode();
        return;
      }
      if (typeof MemoryEngine !== 'undefined' && MemoryEngine.startSequenceMode) {
        MemoryEngine.startSequenceMode();
        return;
      }
      gameId = 'safari-memory';
    }
    _activeGame = gameId;
    if (gameId === 'baby-dragon' && root.BabyDragonBubble && root.BabyDragonBubble.init) root.BabyDragonBubble.init();
    else if (gameId === 'water-sort' && root.CrystalArcadePlus) root.CrystalArcadePlus.initWaterSort();
    else if (gameId === 'chess' && root.CrystalArcadePlus) root.CrystalArcadePlus.initChess();
    else if (gameId === 'ludo' && root.CrystalArcadePlus) root.CrystalArcadePlus.initLudo();
    else if (gameId === 'snakes-ladders' && root.CrystalArcadePlus) root.CrystalArcadePlus.initSnakes();
    else if (gameId === 'carrom' && root.CrystalArcadePlus && root.CrystalArcadePlus.initCarrom) root.CrystalArcadePlus.initCarrom();
    else if (gameId === 'archery' && root.ArcheryGame && root.ArcheryGame.init) root.ArcheryGame.init(getLv('archery'));
    else if (gameId === 'picture-mystery' && root.PictureMystery && root.PictureMystery.init) root.PictureMystery.init();
    else if (gameId === 'sudoku' && root.CrystalArcadePlus) root.CrystalArcadePlus.initSudoku(4);
    else if (gameId === 'arrow-tap') initArrowTap();
    else if (gameId === 'neon-xo') initNeonXo();
    else if (gameId === 'road-hop') initRoadHop();
    else if (gameId === 'match3') initMatch3();
    else if (gameId === 'piggy-bank') initPiggy();
    else if (gameId === 'animal-race') initRace();
    else if (gameId === 'kitchen-chef') initChef();
    else if (gameId === 'balloon-pop') initBalloon();
    else if (gameId === 'shape-jigsaw') initJigsaw();
    else if (gameId === 'safari-memory') initMemory();
    else if (gameId === 'word-rocket') initWordRocket();
    else if (gameId === 'math-bridge') initMathBridge();
    else if (gameId === 'flag-explorer') initFlagExplorer();
    else if (gameId === 'pattern-lock') initPatternLock();
    else if (gameId === 'sky-aviator') initSkyAviator();
    else if (gameId === 'meteor-blaster') initMeteorBlaster();
    else if (gameId === 'merge-2048') init2048();
    if (root.Router) root.Router.navigate('arcade-play', { gameId });
  }

  function redraw() {
    if (root.UIRenderer && root.Router && root.Router.currentScreen === 'arcade-play') {
      root.UIRenderer.renderScreen('arcade-play', { gameId: _activeGame });
    }
  }

  function renderHubScreen() {
    const t = ui();
    const lang = getLang();
    return `
      <div class="flex-1 flex flex-col overflow-hidden screen-transition">
        ${root.UIRenderer.renderTopBar({ title: t.hubTitle })}
        <div class="flex-1 overflow-y-auto no-scrollbar px-4 pb-[84px] space-y-3 pt-2">
          <div class="glossy-3d-card rounded-2xl p-3 flex items-center justify-between border border-indigo-400/35">
            <div>
              <div class="font-display font-black text-sm text-white">${esc(t.hubTitle)}</div>
              <div class="text-[11px] text-indigo-100/80">${esc(t.hubSub)}</div>
            </div>
            <div class="text-2xl">🎮</div>
          </div>
          <div class="grid grid-cols-2 gap-3">
            ${GAMES.map((g) => {
              const title = g[lang] || g.en;
              const sub = lang === 'bn' ? g.subBn : lang === 'hi' ? g.subHi : g.subEn;
              return `
                <button type="button" onclick="SoundManager.click(); ArcadeGames.launch('${g.id}')" class="btn-3d glossy-3d-card rounded-3xl p-3.5 text-left flex flex-col gap-2 border border-white/25">
                  <div class="flex items-center justify-between">
                    <div class="w-12 h-12 rounded-2xl bg-gradient-to-br ${g.grad} flex items-center justify-center text-2xl shadow-lg border border-white/45">${g.icon}</div>
                    <span class="text-[10px] font-display font-black text-amber-300 tabular-nums">${esc(t.lv)} ${getLv(g.id)}</span>
                  </div>
                  <div>
                    <div class="font-display font-black text-xs text-white leading-snug">${esc(title)}</div>
                    <div class="text-[10px] text-purple-100/80 mt-0.5">${esc(sub)}</div>
                  </div>
                </button>
              `;
            }).join('')}
          </div>
        </div>
      </div>
    `;
  }

  function renderPlayScreen(params = {}) {
    const id = params.gameId || _activeGame || 'arrow-tap';
    _activeGame = id;
    if (id === 'matrix-flip' && root.UIRenderer && root.UIRenderer.screenMemoryPlay && root.MemoryEngine) {
      if (root.MemoryEngine.mode !== 'cards' || !root.MemoryEngine.cards.length) {
        root.MemoryEngine.startCardMatch(getLv('matrix-flip'));
      }
      return root.UIRenderer.screenMemoryPlay();
    }
    if (id === 'neural-pulse' && root.UIRenderer && root.UIRenderer.screenMemoryPlay && root.MemoryEngine) {
      if (root.MemoryEngine.mode !== 'sequence' || !root.MemoryEngine.sequence.length) {
        root.MemoryEngine.startSequenceMode();
      }
      return root.UIRenderer.screenMemoryPlay();
    }
    const game = GAMES.find((g) => g.id === id) || GAMES[0];
    let body = '';
    if (id === 'baby-dragon' && root.BabyDragonBubble && root.BabyDragonBubble.render) body = root.BabyDragonBubble.render();
    else if (id === 'water-sort' && root.CrystalArcadePlus) body = root.CrystalArcadePlus.renderWaterSort();
    else if (id === 'chess' && root.CrystalArcadePlus) body = root.CrystalArcadePlus.renderChess();
    else if (id === 'ludo' && root.CrystalArcadePlus) body = root.CrystalArcadePlus.renderLudo();
    else if (id === 'snakes-ladders' && root.CrystalArcadePlus) body = root.CrystalArcadePlus.renderSnakes();
    else if (id === 'carrom' && root.CrystalArcadePlus && root.CrystalArcadePlus.renderCarrom) body = root.CrystalArcadePlus.renderCarrom();
    else if (id === 'archery' && root.ArcheryGame && root.ArcheryGame.render) body = root.ArcheryGame.render();
    else if (id === 'picture-mystery' && root.PictureMystery && root.PictureMystery.render) body = root.PictureMystery.render();
    else if (id === 'sudoku' && root.CrystalArcadePlus) body = root.CrystalArcadePlus.renderSudoku();
    else if (id === 'arrow-tap') body = renderArrowTap(game);
    else if (id === 'neon-xo') body = renderNeonXo(game);
    else if (id === 'road-hop') body = renderRoadHop(game);
    else if (id === 'match3') body = renderMatch3(game);
    else if (id === 'piggy-bank') body = renderPiggy(game);
    else if (id === 'animal-race') body = renderRace(game);
    else if (id === 'kitchen-chef') body = renderChef(game);
    else if (id === 'balloon-pop') body = renderBalloon(game);
    else if (id === 'shape-jigsaw') body = renderJigsaw(game);
    else if (id === 'safari-memory' || id === 'matrix-flip' || id === 'neural-pulse') body = renderMemory(game);
    else if (id === 'word-rocket') body = renderWordRocket(game);
    else if (id === 'math-bridge') body = renderMathBridge(game);
    else if (id === 'flag-explorer') body = renderFlagExplorer(game);
    else if (id === 'pattern-lock') body = renderPatternLock(game);
    else if (id === 'sky-aviator') body = renderSkyAviator(game);
    else if (id === 'meteor-blaster') body = renderMeteorBlaster(game);
    else if (id === 'merge-2048') body = render2048(game);
    return `<div class="bc-arena-lock screen-transition">${body}</div>`;
  }

  root.ArcadeGames = {
    GAMES,
    openHub,
    launch,
    clearTimers,
    renderHubScreen,
    renderPlayScreen,
    // Interactive handlers
    arrowTap, arrowHint,
    xoTap, xoSetMode, xoCreateRoom, xoJoinRoom,
    hopTap,
    m3Tap,
    piggyTap,
    raceTap,
    chefAdd,
    balPop,
    jigPick, jigDrop, jigPointerDown,
    memFlip,
    rocketPick, rocketUndo, rocketHint,
    bridgePick,
    flagPick,
    patternPick,
    aviStart, aviAnswerMath, aviCollect,
    metTapCanvas, metToggleTts,
    mergeMove, mergeUndo, mergePointerDown, mergePointerUp
  };
})(window);
