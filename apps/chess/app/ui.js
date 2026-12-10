// HKAI Chess Demo (apps/chess) — board UI and game flow: menu, click-to-move,
// two players mode and vs-engine mode.
// 2026-12-10 revamp: replaced the Unicode glyph pieces with a shaded inline SVG
// set (one symbol per piece type, coloured through CSS custom properties), added
// a promotion picker, a game-over panel, a SAN move list, captured-piece cards
// with material balance, undo in both modes, board coordinates and a shake
// hint when a tapped square is not a legal destination. No storage, no network.
(function () {
  'use strict';
  const R = window.ChessRules, AI = window.ChessAI;
  const $ = (id) => document.getElementById(id);

  // ---------- piece artwork ----------
  // One <symbol> per piece type. Body shapes have no fill of their own, so the
  // .pc.w / .pc.b CSS classes colour them through the shared gradients; the
  // outline (--ps) and detail lines (--pd) come from CSS custom properties.
  const DEFS = `
  <svg width="0" height="0" style="position:absolute" aria-hidden="true">
    <defs>
      <linearGradient id="pc-w" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#ffffff"/>
        <stop offset="0.55" stop-color="#f2f1ec"/>
        <stop offset="1" stop-color="#cbc9bf"/>
      </linearGradient>
      <linearGradient id="pc-b" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#676c75"/>
        <stop offset="0.5" stop-color="#393d45"/>
        <stop offset="1" stop-color="#14161a"/>
      </linearGradient>
      <symbol id="pc-P" viewBox="0 0 45 45">
        <ellipse cx="22.5" cy="37.6" rx="10" ry="2.2" fill="rgba(10,8,4,0.22)"/>
        <g stroke="var(--ps)" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round">
          <circle cx="22.5" cy="14" r="5.6"/>
          <path d="M 19.3,20 C 15.9,22.6 13.9,27 13.5,32.6 L 31.5,32.6 C 31.1,27 29.1,22.6 25.7,20 Z"/>
          <path d="M 12,32.6 L 33,32.6 L 34.2,36.4 L 10.8,36.4 Z"/>
        </g>
      </symbol>
      <symbol id="pc-R" viewBox="0 0 45 45">
        <ellipse cx="22.5" cy="37.6" rx="11.2" ry="2.2" fill="rgba(10,8,4,0.22)"/>
        <g stroke="var(--ps)" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round">
          <path d="M 12.4,9.6 H 16.6 V 12.6 H 20.4 V 9.6 H 24.6 V 12.6 H 28.4 V 9.6 H 32.6 V 16 L 29.8,18.6 V 28.4 L 32.6,31 V 32.6 H 12.4 V 31 L 15.2,28.4 V 18.6 L 12.4,16 Z"/>
          <path d="M 11.2,32.6 H 33.8 L 34.6,36.4 H 10.4 Z"/>
        </g>
        <path d="M 17.2,18.6 H 27.8 M 17.4,28.4 H 27.6" stroke="var(--pd)" stroke-width="1.2" fill="none" opacity="0.75"/>
      </symbol>
      <symbol id="pc-N" viewBox="0 0 45 45">
        <ellipse cx="22.5" cy="37.6" rx="10.6" ry="2.2" fill="rgba(10,8,4,0.22)"/>
        <g stroke="var(--ps)" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round">
          <path d="M 13,32.6 C 13.2,27.5 11.8,24.2 9.6,21.2 C 8.8,20.2 8.6,19 9.4,18.1 L 13.8,13.2 C 14.3,11.6 15.2,10.2 16.4,9.4 L 17.6,8.6 L 18.2,12 C 20.6,11 23.2,11.4 25.4,13 C 30.2,16.4 32.6,20.8 33,25.4 C 33.3,28.2 32.6,30.6 31.4,32.6 Z"/>
          <path d="M 12.6,32.6 H 32 L 33,36.4 H 11.6 Z"/>
        </g>
        <path d="M 20.4,12.8 C 24.6,15.2 27.4,18.6 28.6,23" stroke="var(--pd)" stroke-width="1.2" fill="none" opacity="0.75"/>
        <circle cx="16" cy="15.8" r="1.05" fill="var(--pd)" stroke="none"/>
        <circle cx="10.9" cy="19.6" r="0.8" fill="var(--pd)" stroke="none"/>
      </symbol>
      <symbol id="pc-B" viewBox="0 0 45 45">
        <ellipse cx="22.5" cy="37.6" rx="10" ry="2.2" fill="rgba(10,8,4,0.22)"/>
        <g stroke="var(--ps)" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round">
          <circle cx="22.5" cy="8.6" r="2.1"/>
          <path d="M 22.5,11.2 C 17.8,14.6 14.4,19.2 14.4,23.6 C 14.4,27.6 17.4,30.2 22.5,30.2 C 27.6,30.2 30.6,27.6 30.6,23.6 C 30.6,19.2 27.2,14.6 22.5,11.2 Z"/>
          <path d="M 15.6,30.2 C 18,31.8 27,31.8 29.4,30.2 L 30.2,32.6 L 14.8,32.6 Z"/>
          <path d="M 12.4,32.6 H 32.6 L 33.6,36.4 H 11.4 Z"/>
        </g>
        <path d="M 18.4,16.4 L 25.4,23.4" stroke="var(--pd)" stroke-width="2.2" fill="none" opacity="0.75"/>
      </symbol>
      <symbol id="pc-Q" viewBox="0 0 45 45">
        <ellipse cx="22.5" cy="37.6" rx="12" ry="2.2" fill="rgba(10,8,4,0.22)"/>
        <g stroke="var(--ps)" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round">
          <circle cx="7.6" cy="12" r="2"/>
          <circle cx="15" cy="10" r="2"/>
          <circle cx="22.5" cy="9.2" r="2"/>
          <circle cx="30" cy="10" r="2"/>
          <circle cx="37.4" cy="12" r="2"/>
          <path d="M 7.6,14 L 11.4,27.8 L 33.6,27.8 L 37.4,14 L 32.9,19.8 L 30,12.4 L 25.7,18.6 L 22.5,11.6 L 19.3,18.6 L 15,12.4 L 12.1,19.8 Z"/>
          <path d="M 11.4,27.8 L 33.6,27.8 C 33.6,30.2 34.4,31.7 35.4,32.6 L 9.6,32.6 C 10.6,31.7 11.4,30.2 11.4,27.8 Z"/>
          <path d="M 11.2,32.6 H 33.8 L 34.8,36.4 H 10.2 Z"/>
        </g>
      </symbol>
      <symbol id="pc-K" viewBox="0 0 45 45">
        <ellipse cx="22.5" cy="37.6" rx="10.6" ry="2.2" fill="rgba(10,8,4,0.22)"/>
        <g stroke="var(--ps)" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round">
          <path d="M 21.4,5.2 H 23.6 V 7.3 H 25.7 V 9.5 H 23.6 V 11.6 H 21.4 V 9.5 H 19.3 V 7.3 H 21.4 Z"/>
          <path d="M 22.5,12.6 C 16.9,13.2 12.9,16.6 12.9,20.8 C 12.9,23.6 14.6,25.5 17.1,26.4 L 15.9,32.6 L 29.1,32.6 L 27.9,26.4 C 30.4,25.5 32.1,23.6 32.1,20.8 C 32.1,16.6 28.1,13.2 22.5,12.6 Z"/>
          <path d="M 13.6,32.6 H 31.4 L 32.4,36.4 H 12.6 Z"/>
        </g>
        <path d="M 17.1,26.4 C 19.7,27.6 25.3,27.6 27.9,26.4" stroke="var(--pd)" stroke-width="1.2" fill="none" opacity="0.75"/>
      </symbol>
    </defs>
  </svg>`;

  const pieceSVG = (p) => `<svg class="pc ${p[0]}" viewBox="0 0 45 45" aria-hidden="true"><use href="#pc-${p[1]}"/></svg>`;
  const PROMO_NAME = { q: 'queen', r: 'rook', b: 'bishop', n: 'knight' };
  const VALUE = { P: 1, N: 3, B: 3, R: 5, Q: 9 };

  // ---------- game state ----------
  let state, mode, selected = null, targets = new Map(), aiThinking = false;
  let history = [], aiTimer = null, curStatus = 'playing', reviewDismissed = false, pendingPromo = null, lastMove = null;
  const board = $('board');

  function buildBoard() {
    board.innerHTML = '';
    for (let sq = 0; sq < 64; sq++) {
      const cell = document.createElement('div');
      cell.dataset.sq = sq;
      cell.addEventListener('click', () => onSquare(sq));
      board.appendChild(cell);
    }
    const FILES = 'abcdefgh';
    let html = '';
    for (let r = 0; r < 8; r++)
      html += `<span class="${r % 2 ? 'on-dark' : 'on-light'}" style="--r:${r + 1}">${8 - r}</span>`;
    for (let f = 0; f < 8; f++)
      html += `<span class="f ${(7 + f) % 2 ? 'on-dark' : 'on-light'}" style="--c:${f + 1}">${FILES[f]}</span>`;
    $('coords').innerHTML = html;
  }

  const baseClass = (sq) => 'sq ' + ((((sq >> 3) + (sq & 7)) % 2) ? 'dark' : 'light');
  const isOver = () => curStatus === 'checkmate' || curStatus === 'stalemate';

  // ---------- painting ----------
  function paint() {
    curStatus = R.gameStatus(state);
    const checked = curStatus === 'check' || curStatus === 'checkmate';
    for (const cell of board.children) {
      const sq = +cell.dataset.sq;
      const p = state.board[sq];
      let cls = baseClass(sq);
      if (selected === sq) cls += ' sel';
      else if (targets.has(sq)) cls += p ? ' capture' : ' dot';
      if (lastMove && (sq === lastMove.from || sq === lastMove.to)) cls += ' last';
      if (checked && p && p[1] === 'K' && p[0] === state.turn) cls += ' check';
      if (cell.className !== cls) cell.className = cls;
      const want = p ? pieceSVG(p) : '';
      if (cell.innerHTML !== want) cell.innerHTML = want;
    }
    paintStatus();
    paintCards();
    paintMoves();
    $('btn-undo').disabled = !history.length || aiThinking;
    showGameOver();
  }

  function paintStatus() {
    let text;
    if (curStatus === 'checkmate') text = 'Checkmate: ' + (state.turn === 'w' ? 'Black' : 'White') + ' wins';
    else if (curStatus === 'stalemate') text = 'Stalemate: a draw';
    else if (aiThinking) text = 'Engine is thinking';
    else text = (state.turn === 'w' ? 'White' : 'Black') + ' to move' + (curStatus === 'check' ? ': check' : '');
    $('status').textContent = text;
    $('mode-label').textContent = mode === 'ai' ? 'You vs engine' : 'Shared screen';
  }

  function paintCards() {
    const over = isOver();
    // pieces each side has taken, from the move history
    const taken = { w: [], b: [] };
    for (const h of history) if (h.undo.captured) taken[h.undo.captured[0] === 'b' ? 'w' : 'b'].push(h.undo.captured);
    const score = (c) => taken[c].reduce((n, p) => n + VALUE[p[1]], 0);
    for (const c of ['w', 'b']) {
      const card = $(c === 'w' ? 'card-w' : 'card-b');
      card.classList.toggle('turn', !over && state.turn === c);
      const tag = card.querySelector('.tag');
      if (aiThinking && c === 'b') tag.innerHTML = 'thinking<i></i><i></i><i></i>';
      else tag.textContent = mode === 'ai' ? (c === 'w' ? 'You' : 'Small built-in engine') : c === 'w' ? 'Player one' : 'Player two';
      card.querySelector('.caps').innerHTML = taken[c].sort((a, b) => VALUE[b[1]] - VALUE[a[1]]).map(pieceSVG).join('');
      const diff = score(c) - score(c === 'w' ? 'b' : 'w');
      card.querySelector('.mat').textContent = diff > 0 ? '+' + diff : '';
    }
  }

  function paintMoves() {
    const ol = $('moves');
    if (!history.length) {
      ol.innerHTML = '<li><span class="empty">Moves will appear here.</span></li>';
      return;
    }
    let html = '';
    for (let i = 0; i < history.length; i += 2) {
      const cur = (ply) => ply === history.length - 1 ? ' cur' : '';
      const black = history[i + 1] ? `<span class="mv${cur(i + 1)}">${history[i + 1].san}</span>` : '<span class="mv"></span>';
      html += `<li><span class="mn">${i / 2 + 1}.</span><span class="mv${cur(i)}">${history[i].san}</span>${black}</li>`;
    }
    ol.innerHTML = html;
    ol.scrollTop = ol.scrollHeight;
  }

  function showGameOver() {
    const over = isOver();
    $('gameover').hidden = !(over && !reviewDismissed);
    if (over) {
      $('go-title').textContent = curStatus === 'checkmate' ? 'Checkmate' : 'Stalemate';
      $('go-sub').textContent = curStatus === 'checkmate'
        ? (state.turn === 'w' ? 'Black wins.' : 'White wins.') + ' Undo takes the last move back.'
        : 'No legal moves and no check, so the game is drawn.';
    }
  }

  // ---------- interaction ----------
  function denyShake(sq) {
    const cell = board.querySelector(`[data-sq="${sq}"]`);
    cell.classList.remove('deny');
    void cell.offsetWidth; // restart the animation
    cell.classList.add('deny');
  }

  function onSquare(sq) {
    if (isOver() || aiThinking || pendingPromo) return;
    if (mode === 'ai' && state.turn === 'b') return;
    if (selected !== null && targets.has(sq)) {
      const moves = targets.get(sq);
      if (moves.length > 1) openPromo(moves);
      else doMove(moves[0]);
      return;
    }
    const p = state.board[sq];
    if (p && p[0] === state.turn) {
      selected = sq;
      targets = new Map();
      for (const m of R.genMoves(state)) {
        if (m.from !== sq) continue;
        if (!targets.has(m.to)) targets.set(m.to, []);
        targets.get(m.to).push(m); // promotions land together; the picker sorts them out
      }
      paint();
    } else if (selected !== null) {
      denyShake(sq); // keep the selection and its hints so the legal squares stay visible
    } else {
      selected = null;
      targets = new Map();
      paint();
    }
  }

  function openPromo(moves) {
    pendingPromo = moves;
    const row = $('promo-row');
    row.innerHTML = '';
    for (const m of moves) {
      const b = document.createElement('button');
      b.setAttribute('aria-label', 'Promote to ' + PROMO_NAME[m.promo]);
      b.innerHTML = pieceSVG(state.turn + m.promo.toUpperCase());
      b.addEventListener('click', (e) => {
        e.stopPropagation();
        const chosen = pendingPromo.find((x) => x.promo === m.promo);
        closePromo();
        doMove(chosen);
      });
      row.appendChild(b);
    }
    $('promo').hidden = false;
  }

  function closePromo() {
    pendingPromo = null;
    $('promo').hidden = true;
  }

  function doMove(m) {
    const notation = R.san(state, m);
    history.push({ m, undo: R.makeMove(state, m), san: notation });
    selected = null;
    targets = new Map();
    reviewDismissed = false;
    lastMove = m;
    if (!['checkmate', 'stalemate'].includes(R.gameStatus(state)) && mode === 'ai' && state.turn === 'b') aiThinking = true;
    paint();
    if (aiThinking) aiTimer = setTimeout(aiTurn, 260 + Math.random() * 180);
  }

  function aiTurn() {
    aiTimer = null;
    const m = AI.bestMove(state);
    const notation = R.san(state, m); // before the move: san reads the pre-move state
    history.push({ m, undo: R.makeMove(state, m), san: notation });
    aiThinking = false;
    lastMove = m;
    paint();
  }

  // AI mode takes back a full round; two players mode takes back one move.
  function goBack() {
    closePromo();
    if (aiTimer) { clearTimeout(aiTimer); aiTimer = null; }
    aiThinking = false;
    if (!history.length) return;
    const popOne = () => {
      const h = history.pop();
      R.unmakeMove(state, h.m, h.undo);
    };
    popOne();
    if (mode === 'ai') while (history.length && state.turn === 'b') popOne();
    selected = null;
    targets = new Map();
    reviewDismissed = false;
    lastMove = null;
    paint();
  }

  function startGame(m) {
    mode = m;
    state = R.initialState();
    selected = null;
    targets = new Map();
    aiThinking = false;
    if (aiTimer) { clearTimeout(aiTimer); aiTimer = null; }
    history = [];
    reviewDismissed = false;
    lastMove = null;
    closePromo();
    $('menu').hidden = true;
    $('game').hidden = false;
    paint();
  }

  function toMenu() {
    if (aiTimer) { clearTimeout(aiTimer); aiTimer = null; }
    aiThinking = false;
    $('game').hidden = true;
    $('menu').hidden = false;
  }

  // ---------- wiring ----------
  document.body.insertAdjacentHTML('afterbegin', DEFS);
  $('menu-pieces').innerHTML = ['wP', 'bN', 'wB', 'bQ', 'wR', 'bK'].map(pieceSVG).join('');
  $('art-pvp').innerHTML = pieceSVG('wK') + pieceSVG('bK');
  $('art-ai').innerHTML = pieceSVG('wP') + pieceSVG('bN');

  buildBoard();
  state = R.initialState(); // a board behind the menu keeps the piece art honest

  $('mode-pvp').addEventListener('click', () => startGame('pvp'));
  $('mode-ai').addEventListener('click', () => startGame('ai'));
  $('btn-new').addEventListener('click', () => startGame(mode));
  $('go-new').addEventListener('click', () => startGame(mode));
  $('go-review').addEventListener('click', () => { reviewDismissed = true; paint(); });
  $('btn-undo').addEventListener('click', goBack);
  $('btn-menu').addEventListener('click', toMenu);
  $('promo').addEventListener('click', (e) => {
    if (e.target === $('promo')) { // tap the dimmed board to cancel
      closePromo();
      selected = null;
      targets = new Map();
      paint();
    }
  });
})();
