/**
 * Brain Challenge — Glossy 3D Kids & Brain Arcade Hub (10 Playable Mini-Games)
 * Strictly child-safe & Google Play Families Policy compliant (zero gambling/betting, positive rewards only).
 * All games work 100% offline/online, award virtual coins + Baby Avatar growth XP, and use clean SVG/CSS visuals.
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
    { id: 'arrow-tap', icon: '🏹', grad: 'from-cyan-400 via-blue-500 to-indigo-700', en: 'Arrow Tap Away', bn: 'তীর জট পাজল', hi: 'एरो टैप पज़ल', subEn: 'Clear arrows in order', subBn: 'সঠিক ক্রমে তীর সরাও', subHi: 'सही क्रम में तीर हटाओ' },
    { id: 'neon-xo', icon: '❌', grad: 'from-fuchsia-500 via-purple-600 to-cyan-500', en: 'Neon Tic Tac Toe', bn: 'নিয়ন টিক ট্যাক টো', hi: 'नियॉन टिक टैक टो', subEn: 'vs AI & 2-Player', subBn: 'এআই ও ২ জন', subHi: 'AI और 2 खिलाड़ी' },
    { id: 'road-hop', icon: '🐥', grad: 'from-emerald-400 via-teal-500 to-sky-600', en: 'Safe Road Hop', bn: 'সেফ রোড হপ', hi: 'सेफ़ रोड हॉप', subEn: 'Hop on right stone', subBn: 'সঠিক পাথরে লাফ দাও', subHi: 'सही पत्थर पर कूदो' },
    { id: 'match3', icon: '🍓', grad: 'from-rose-400 via-pink-500 to-amber-500', en: 'Fruity Match-3', bn: 'ফ্রুটি ম্যাচ-৩', hi: 'फ्रूटी मैच-3', subEn: 'Swap & combo pop', subBn: '৩টি ফল মেলাও', subHi: '3 फल मिलाओ' },
    { id: 'piggy-bank', icon: '🐷', grad: 'from-amber-400 via-orange-500 to-pink-600', en: 'Piggy Bank Counter', bn: 'পিগি ব্যাংক গণনা', hi: 'पिगी बैंक काउंट', subEn: 'Catch target sums', subBn: 'সঠিক সংখ্যা ধরো', subHi: 'सही संख्या पकड़ो' },
    { id: 'animal-race', icon: '🐇', grad: 'from-lime-400 via-emerald-500 to-teal-700', en: 'Animal Sprint Race', bn: 'অ্যানিম্যাল স্প্রিন্ট', hi: 'एनिमल स्प्रिंट रेस', subEn: 'Tap fast to win', subBn: 'সঠিক শব্দে দৌড়াও', subHi: 'सही शब्द से दौड़ो' },
    { id: 'kitchen-chef', icon: '👨‍🍳', grad: 'from-orange-400 via-amber-500 to-red-500', en: 'Yummy Kitchen Chef', bn: 'ইয়াম্মি কিচেন শেফ', hi: 'यम्मी किचन शेफ', subEn: 'Healthy plate orders', subBn: 'স্বাস্থ্যকর খাবার সাজাও', subHi: 'सेहतमंद थाली बनाओ' },
    { id: 'balloon-pop', icon: '🎈', grad: 'from-sky-400 via-violet-500 to-fuchsia-600', en: 'Magic Balloon Pop', bn: 'ম্যাজিক বেলুন পপ', hi: 'मैजिक बैलून पॉप', subEn: 'Pop letter & shape', subBn: 'সঠিক বেলুন ফাটাও', subHi: 'सही गुब्बारा फोड़ो' },
    { id: 'shape-jigsaw', icon: '🧩', grad: 'from-yellow-400 via-amber-500 to-indigo-600', en: 'Shape & Jigsaw', bn: 'শেপ ও জিগস', hi: 'शेप और जिगसॉ', subEn: 'Match 3D silhouettes', subBn: 'আকার দেখে বসাও', subHi: 'आकार से मिलाओ' },
    { id: 'safari-memory', icon: '🦁', grad: 'from-teal-400 via-cyan-500 to-blue-700', en: 'Safari Memory Flip', bn: 'সাফারি মেমরি ফ্লিপ', hi: 'सफारी मेमोरी फ्लिप', subEn: 'Match glossy pairs', subBn: 'জোড়া খুঁজে বের করো', subHi: 'जोड़ी ढूँढ़ो' }
  ];

  const UI = {
    en: { hubTitle: 'Glossy 3D Arcade', hubSub: '10 Kid-Safe Brain & Fun Games · Zero Betting · Endless Levels', play: 'Play', lv: 'Lv', win: 'Level Cleared!', nextLv: 'Next Level', retry: 'Play Again', backHub: 'All Games', hint: 'Hint', hearts: 'Hearts', score: 'Score', moves: 'Moves' },
    bn: { hubTitle: 'গ্লসি ৩ডি আর্কেড', hubSub: '১০টি শিশু-নিরাপদ মজার গেম · জিরো বেটিং · আনলিমিটেড লেভেল', play: 'খেলো', lv: 'লেভেল', win: 'দারুণ জিতেছ!', nextLv: 'পরবর্তী লেভেল', retry: 'আবার খেলো', backHub: 'সব গেম', hint: 'হিন্ট', hearts: 'লাইফ', score: 'স্কোর', moves: 'চাল' },
    hi: { hubTitle: 'ग्लॉसी 3D आर्केड', hubSub: '10 बच्चों के लिए सुरक्षित गेम · अनलिमिटेड लेवल', play: 'खेलो', lv: 'लेवल', win: 'शाबाश! जीत गए!', nextLv: 'अगला लेवल', retry: 'फिर खेलो', backHub: 'सभी गेम', hint: 'हिंट', hearts: 'दिल', score: 'स्कोर', moves: 'चाल' }
  };
  function ui() { return UI[getLang()] || UI.en; }

  let _activeGame = null;
  let _timer = null;

  function clearTimers() {
    if (_timer) { clearInterval(_timer); _timer = null; }
    if (typeof cleanupJigDrag === 'function') cleanupJigDrag();
  }

  function rewardWin(gameId, coins = 6, smart = 5, health = 2, xp = 12) {
    bumpLv(gameId);
    if (root.SoundManager && root.SoundManager.celebrate) root.SoundManager.celebrate();
    else if (root.SoundManager) root.SoundManager.coin();
    if (root.BabyAvatarSystem) {
      root.BabyAvatarSystem.gainGrowth({ health, smartness: smart, xp });
      root.BabyAvatarSystem.auntyPraise(true);
    }
    if (root.FirebaseBackend && root.FirebaseBackend.awardCoinsSecurely) {
      root.FirebaseBackend.awardCoinsSecurely(coins, `Arcade Win: ${gameId}`, false, coins * 8);
    } else if (root.StateStore) {
      root.StateStore.addCoinsLocal(coins, `Arcade Win: ${gameId}`);
    }
  }

  function oopsFeedback() {
    if (root.SoundManager) root.SoundManager.incorrect();
    if (root.HapticManager) root.HapticManager.trigger([40, 25, 40]);
    if (root.BabyAvatarSystem) root.BabyAvatarSystem.auntyScold(null, false);
  }

  function gameHeader(game, extra = '') {
    const t = ui();
    const title = game[getLang()] || game.en;
    return `
      <header class="flex items-center justify-between gap-2 px-3.5 pt-3.5 pb-2 shrink-0">
        <button type="button" onclick="SoundManager.click(); ArcadeGames.openHub()" class="btn-3d w-10 h-10 rounded-xl glass-card flex items-center justify-center text-white shrink-0">←</button>
        <div class="min-w-0 text-center flex-1">
          <h1 class="font-display font-black text-sm text-white truncate">${game.icon} ${esc(title)}</h1>
          <div class="text-[10px] font-bold text-amber-300 tabular-nums">${esc(t.lv)} ${getLv(game.id)}</div>
        </div>
        <div class="shrink-0">${extra || `<span class="text-xs font-bold text-cyan-200">🪙 ${((root.StateStore && root.StateStore.state.player.coins) || 0)}</span>`}</div>
      </header>
    `;
  }

  function winBanner(gameId, msg = null) {
    const t = ui();
    return `
      <div class="glossy-3d-card rounded-3xl p-4 text-center space-y-2.5 border-2 border-emerald-400">
        <div class="text-4xl">🏆</div>
        <div class="font-display font-black text-base text-emerald-300">${esc(msg || t.win)}</div>
        <div class="text-xs font-bold text-amber-200">+6 🪙 · +5 🧠 · +12 XP</div>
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
      if (root.SoundManager) root.SoundManager.playTone(580, 0.08, 'triangle');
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

  function xoTap(idx) {
    if (_xo.winner || _xo.board[idx]) return;
    _xo.board[idx] = _xo.turn;
    if (root.SoundManager) root.SoundManager.playTone(_xo.turn === 'X' ? 520 : 380, 0.08, 'sine');
    const res = checkXoWinner(_xo.board);
    if (res) {
      _xo.winner = res.winner;
      _xo.winLine = res.line;
      if (res.winner === 'X') rewardWin('neon-xo', 6, 5, 1, 10);
      else if (res.winner === 'O' && _xo.mode === 'ai') oopsFeedback();
      redraw();
      return;
    }
    _xo.turn = _xo.turn === 'X' ? 'O' : 'X';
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
    initNeonXo();
    redraw();
  }

  function renderNeonXo(game) {
    const t = ui();
    const statusText = _xo.winner === 'DRAW' ? 'It is a Draw!' : _xo.winner ? `${_xo.winner} Wins!` : `Turn: ${_xo.turn}`;
    return `
      ${gameHeader(game, `<span class="text-xs font-display font-black text-electricCyan">${esc(statusText)}</span>`)}
      <div class="flex-1 overflow-y-auto no-scrollbar px-4 pb-[84px] space-y-3">
        <div class="grid grid-cols-2 gap-2">
          <button type="button" onclick="ArcadeGames.xoSetMode('ai')" class="btn-3d py-2 rounded-xl text-xs font-bold ${_xo.mode === 'ai' ? 'bg-cyan-400 text-void font-black' : 'glass-card text-white'}">🤖 vs AI</button>
          <button type="button" onclick="ArcadeGames.xoSetMode('2p')" class="btn-3d py-2 rounded-xl text-xs font-bold ${_xo.mode === '2p' ? 'bg-pink-500 text-white font-black' : 'glass-card text-white'}">👥 2-Player</button>
        </div>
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
      if (root.SoundManager) root.SoundManager.playTone(620, 0.08, 'triangle');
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
  const FRUITS = ['🍎', '🍌', '🍇', '🍊', '🍓'];
  let _m3 = { n: 5, grid: [], sel: -1, score: 0, target: 60, moves: 12, status: 'play' };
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
    // Avoid instant matches on load
    for (let i = 0; i < g.length; i++) {
      while (findMatches(g, n).includes(i)) g[i] = randFruit();
    }
    _m3 = { n, grid: g, sel: -1, score: 0, target: 50 + getLv('match3') * 15, moves: 14, status: 'play' };
  }
  function m3Tap(idx) {
    if (_m3.status !== 'play') return;
    if (_m3.sel === -1) { _m3.sel = idx; redraw(); return; }
    if (_m3.sel === idx) { _m3.sel = -1; redraw(); return; }
    const r1 = Math.floor(_m3.sel / _m3.n), c1 = _m3.sel % _m3.n;
    const r2 = Math.floor(idx / _m3.n), c2 = idx % _m3.n;
    if (Math.abs(r1 - r2) + Math.abs(c1 - c2) !== 1) { _m3.sel = idx; redraw(); return; }
    const tmp = _m3.grid[_m3.sel]; _m3.grid[_m3.sel] = _m3.grid[idx]; _m3.grid[idx] = tmp;
    let matches = findMatches(_m3.grid, _m3.n);
    if (!matches.length) {
      // swap back
      _m3.grid[idx] = _m3.grid[_m3.sel]; _m3.grid[_m3.sel] = tmp;
      _m3.sel = -1; oopsFeedback(); redraw(); return;
    }
    _m3.sel = -1;
    _m3.moves -= 1;
    let safety = 0;
    while (matches.length && safety++ < 8) {
      _m3.score += matches.length * 5;
      matches.forEach((m) => { _m3.grid[m] = randFruit(); });
      matches = findMatches(_m3.grid, _m3.n);
    }
    if (root.SoundManager) root.SoundManager.coin();
    if (_m3.score >= _m3.target) { _m3.status = 'win'; rewardWin('match3', 7, 5, 2, 14); }
    else if (_m3.moves <= 0) { _m3.status = 'lose'; }
    redraw();
  }
  function renderMatch3(game) {
    const t = ui();
    return `
      ${gameHeader(game, `<span class="text-xs font-bold text-amber-200 tabular-nums">${_m3.score}/${_m3.target}</span>`)}
      <div class="flex-1 overflow-y-auto no-scrollbar px-4 pb-[84px] space-y-3">
        <div class="flex justify-between text-xs font-bold text-pink-200"><span>${esc(t.moves)}: ${_m3.moves}</span><span>Swap 2 adjacent fruits!</span></div>
        <div class="glossy-3d-card rounded-3xl p-2.5 mx-auto" style="max-width:340px;">
          <div class="grid grid-cols-5 gap-1.5">
            ${_m3.grid.map((f, i) => `<button type="button" onclick="ArcadeGames.m3Tap(${i})" class="btn-3d aspect-square rounded-xl flex items-center justify-center text-2xl border-2 ${_m3.sel === i ? 'bg-amber-400/35 border-amber-300 scale-105' : 'bg-white/10 border-white/20'}">${f}</button>`).join('')}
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
      if (root.SoundManager) root.SoundManager.playTone(700, 0.08, 'triangle');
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
      if (root.SoundManager) root.SoundManager.playTone(540, 0.08, 'triangle');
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
          <div class="text-xs font-bold text-amber-200">Aunty ordered this healthy plate in order:</div>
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
      if (root.SoundManager) root.SoundManager.playTone(760, 0.09, 'sine');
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
   * Hub & Dispatcher
   * -------------------------------------------------------------------------- */
  function openHub() {
    clearTimers();
    _activeGame = null;
    if (root.Router) root.Router.navigate('arcade-hub');
  }

  function launch(gameId) {
    clearTimers();
    _activeGame = gameId;
    if (gameId === 'arrow-tap') initArrowTap();
    else if (gameId === 'neon-xo') initNeonXo();
    else if (gameId === 'road-hop') initRoadHop();
    else if (gameId === 'match3') initMatch3();
    else if (gameId === 'piggy-bank') initPiggy();
    else if (gameId === 'animal-race') initRace();
    else if (gameId === 'kitchen-chef') initChef();
    else if (gameId === 'balloon-pop') initBalloon();
    else if (gameId === 'shape-jigsaw') initJigsaw();
    else if (gameId === 'safari-memory') initMemory();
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
        <div class="flex-1 overflow-y-auto no-scrollbar px-4 pb-[84px] space-y-3">
          ${root.LeoMascot ? root.LeoMascot.renderBanner({ compact: true, bubble: t.hubSub }) : ''}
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
    const game = GAMES.find((g) => g.id === id) || GAMES[0];
    let body = '';
    if (id === 'arrow-tap') body = renderArrowTap(game);
    else if (id === 'neon-xo') body = renderNeonXo(game);
    else if (id === 'road-hop') body = renderRoadHop(game);
    else if (id === 'match3') body = renderMatch3(game);
    else if (id === 'piggy-bank') body = renderPiggy(game);
    else if (id === 'animal-race') body = renderRace(game);
    else if (id === 'kitchen-chef') body = renderChef(game);
    else if (id === 'balloon-pop') body = renderBalloon(game);
    else if (id === 'shape-jigsaw') body = renderJigsaw(game);
    else if (id === 'safari-memory') body = renderMemory(game);
    return `<div class="flex-1 flex flex-col overflow-hidden screen-transition">${body}</div>`;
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
    xoTap, xoSetMode,
    hopTap,
    m3Tap,
    piggyTap,
    raceTap,
    chefAdd,
    balPop,
    jigPick, jigDrop, jigPointerDown,
    memFlip
  };
})(window);
