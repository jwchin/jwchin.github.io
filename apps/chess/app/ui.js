// UI + game flow: board rendering, click-to-move, two modes (PvP, vs AI).
// Board squares carry data-sq = engine index (0 = a8, row-major).
(function () {
  'use strict';
  const R = window.ChessRules, AI = window.ChessAI;
  const GLYPH = { P: '♟', N: '♞', B: '♝', R: '♜', Q: '♛', K: '♚' };
  const $ = (id) => document.getElementById(id);

  let state, mode, selected = null, targets = new Map(), aiThinking = false;
  let history = [], aiTimer = null;

  function buildBoard() {
    const grid = $('board');
    grid.innerHTML = '';
    for (let sq = 0; sq < 64; sq++) {
      const cell = document.createElement('div');
      cell.dataset.sq = sq;
      cell.addEventListener('click', () => onSquare(sq));
      grid.appendChild(cell);
    }
  }

  const baseClass = (sq) => 'sq ' + ((((sq >> 3) + (sq & 7)) % 2) ? 'dark' : 'light');

  function statusOf() {
    const st = R.gameStatus(state);
    if (st === 'checkmate') return { st, text: (state.turn === 'w' ? 'Black' : 'White') + ' wins — checkmate' };
    if (st === 'stalemate') return { st, text: 'Draw — stalemate' };
    if (aiThinking) return { st, text: 'AI thinking…' };
    const side = state.turn === 'w' ? 'White' : 'Black';
    return { st, text: side + ' to move' + (st === 'check' ? ' — check!' : '') };
  }

  function paint(lastMove) {
    const { st, text } = statusOf();
    const checked = st === 'check' || st === 'checkmate';
    for (const cell of $('board').children) {
      const sq = +cell.dataset.sq;
      const p = state.board[sq];
      let cls = baseClass(sq);
      if (p) cls += ' ' + R.colorOf(p);
      if (selected === sq) cls += ' sel';
      else if (targets.has(sq)) cls += p ? ' capture' : ' dot';
      if (lastMove && (sq === lastMove.from || sq === lastMove.to)) cls += ' last';
      if (checked && p && R.typeOf(p) === 'K' && R.colorOf(p) === state.turn) cls += ' check';
      cell.className = cls;
      cell.textContent = p ? GLYPH[R.typeOf(p)] : '';
    }
    $('status').textContent = text;
    $('mode-label').textContent = mode === 'ai' ? 'vs AI — you are White' : 'Two players';
    $('btn-back').disabled = !history.length;
  }

  const gameEnded = () => ['checkmate', 'stalemate'].includes(R.gameStatus(state));

  function onSquare(sq) {
    if (gameEnded() || aiThinking) return;
    if (mode === 'ai' && state.turn === 'b') return;
    if (selected !== null && targets.has(sq)) { doMove(targets.get(sq)); return; }
    const p = state.board[sq];
    if (p && R.colorOf(p) === state.turn) {
      selected = sq;
      targets = new Map();
      // keep the first move per target square — gen order makes that the queen,
      // so promotion stays auto-queen (PRD §3)
      for (const m of R.genMoves(state)) if (m.from === sq && !targets.has(m.to)) targets.set(m.to, m);
    } else {
      selected = null;
      targets = new Map();
    }
    paint(null);
  }

  function doMove(m) {
    history.push({ m, undo: R.makeMove(state, m) });
    selected = null;
    targets = new Map();
    paint(m);
    if (!gameEnded() && mode === 'ai' && state.turn === 'b') {
      aiThinking = true;
      paint(m); // show "AI thinking…" before the blocking search
      aiTimer = setTimeout(aiTurn, 400);
    }
  }

  function aiTurn() {
    const m = AI.bestMove(state);
    history.push({ m, undo: R.makeMove(state, m) });
    aiThinking = false;
    paint(m);
  }

  // AI mode: revert a full round (AI reply + player move); also cancels a pending AI turn.
  function goBack() {
    if (aiTimer) { clearTimeout(aiTimer); aiTimer = null; }
    aiThinking = false;
    if (!history.length) return;
    do {
      const h = history.pop();
      R.unmakeMove(state, h.m, h.undo);
    } while (mode === 'ai' && history.length && state.turn === 'b');
    selected = null;
    targets = new Map();
    paint(null);
  }

  function startGame(m) {
    mode = m;
    state = R.initialState();
    selected = null;
    targets = new Map();
    aiThinking = false;
    if (aiTimer) { clearTimeout(aiTimer); aiTimer = null; }
    history = [];
    $('btn-back').hidden = m !== 'ai';
    $('menu').hidden = true;
    $('game').hidden = false;
    paint(null);
  }

  function toMenu() {
    $('game').hidden = true;
    $('menu').hidden = false;
  }

  buildBoard();
  $('mode-pvp').addEventListener('click', () => startGame('pvp'));
  $('mode-ai').addEventListener('click', () => startGame('ai'));
  $('btn-new').addEventListener('click', () => startGame(mode));
  $('btn-back').addEventListener('click', goBack);
  $('btn-menu').addEventListener('click', toMenu);
})();
