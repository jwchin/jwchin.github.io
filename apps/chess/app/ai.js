// HKAI Chess Demo (apps/chess) — built-in engine: negamax + alpha-beta over the
// shared rules engine, material + piece-square evaluation, fixed depth. It is a
// small scripted opponent, not a strong AI. No dependencies.
// 2026-12-10 revamp: no behaviour change; the UI now paces its replies and the
// engine's moves appear in the new SAN move list.
(function (global) {
  'use strict';
  const R = typeof require !== 'undefined' ? require('./rules.js') : global.ChessRules;

  const VALUE = { P: 100, N: 320, B: 330, R: 500, Q: 900, K: 20000 };
  const DEPTH = 3;
  const MATE = 100000;

  // Piece-square tables, white's view, index 0 = a8 (matches board indexing).
  // Source: chessprogramming.org — Simplified Evaluation Function.
  const PST = {
    P: [
      0, 0, 0, 0, 0, 0, 0, 0,
      50, 50, 50, 50, 50, 50, 50, 50,
      10, 10, 20, 30, 30, 20, 10, 10,
      5, 5, 10, 25, 25, 10, 5, 5,
      0, 0, 0, 20, 20, 0, 0, 0,
      5, -5, -10, 0, 0, -10, -5, 5,
      5, 10, 10, -20, -20, 10, 10, 5,
      0, 0, 0, 0, 0, 0, 0, 0,
    ],
    N: [
      -50, -40, -30, -30, -30, -30, -40, -50,
      -40, -20, 0, 0, 0, 0, -20, -40,
      -30, 0, 10, 15, 15, 10, 0, -30,
      -30, 5, 15, 20, 20, 15, 5, -30,
      -30, 0, 15, 20, 20, 15, 0, -30,
      -30, 5, 10, 15, 15, 10, 5, -30,
      -40, -20, 0, 5, 5, 0, -20, -40,
      -50, -40, -30, -30, -30, -30, -40, -50,
    ],
    B: [
      -20, -10, -10, -10, -10, -10, -10, -20,
      -10, 0, 0, 0, 0, 0, 0, -10,
      -10, 0, 5, 10, 10, 5, 0, -10,
      -10, 5, 5, 10, 10, 5, 5, -10,
      -10, 0, 10, 10, 10, 10, 0, -10,
      -10, 10, 10, 10, 10, 10, 10, -10,
      -10, 5, 0, 0, 0, 0, 5, -10,
      -20, -10, -10, -10, -10, -10, -10, -20,
    ],
    R: [
      0, 0, 0, 0, 0, 0, 0, 0,
      5, 10, 10, 10, 10, 10, 10, 5,
      -5, 0, 0, 0, 0, 0, 0, -5,
      -5, 0, 0, 0, 0, 0, 0, -5,
      -5, 0, 0, 0, 0, 0, 0, -5,
      -5, 0, 0, 0, 0, 0, 0, -5,
      -5, 0, 0, 0, 0, 0, 0, -5,
      0, 0, 5, 5, 5, 5, 0, 0,
    ],
    Q: [
      -20, -10, -10, -5, -5, -10, -10, -20,
      -10, 0, 0, 0, 0, 0, 0, -10,
      -10, 0, 5, 5, 5, 5, 0, -10,
      -5, 0, 5, 5, 5, 5, 0, -5,
      0, 0, 5, 5, 5, 5, 0, -5,
      -10, 5, 5, 5, 5, 5, 0, -10,
      -10, 0, 5, 0, 0, 0, 0, -10,
      -20, -10, -10, -5, -5, -10, -10, -20,
    ],
    K: [
      -30, -40, -40, -50, -50, -40, -40, -30,
      -30, -40, -40, -50, -50, -40, -40, -30,
      -30, -40, -40, -50, -50, -40, -40, -30,
      -30, -40, -40, -50, -50, -40, -40, -30,
      -20, -30, -30, -40, -40, -30, -30, -20,
      -10, -20, -20, -20, -20, -20, -20, -10,
      20, 20, 0, 0, 0, 0, 20, 20,
      20, 30, 10, 0, 0, 10, 30, 20,
    ],
  };

  // Static evaluation from the side-to-move's perspective (negamax convention).
  function evaluate(state) {
    let score = 0;
    for (let sq = 0; sq < 64; sq++) {
      const p = state.board[sq];
      if (!p) continue;
      const t = R.typeOf(p), white = R.colorOf(p) === 'w';
      score += (white ? 1 : -1) * (VALUE[t] + PST[t][white ? sq : sq ^ 56]);
    }
    return state.turn === 'w' ? score : -score;
  }

  // Captures first (most valuable victim, least valuable attacker).
  function orderMoves(state, moves) {
    return moves
      .map((m) => {
        const attacker = state.board[m.from];
        const victim = state.board[m.to]
          || (m.to === state.ep && R.typeOf(attacker) === 'P' ? attacker : null);
        return { m, s: victim ? 10 * VALUE[R.typeOf(victim)] - VALUE[R.typeOf(attacker)] : 0 };
      })
      .sort((a, b) => b.s - a.s)
      .map((x) => x.m);
  }

  function negamax(state, depth, alpha, beta, ply) {
    if (depth === 0) return evaluate(state);
    const moves = orderMoves(state, R.genMoves(state));
    if (!moves.length) {
      const inCheck = R.isAttacked(state.board, R.kingSq(state.board, state.turn), state.turn === 'w' ? 'b' : 'w');
      return inCheck ? -MATE + ply : 0; // prefer faster mates, avoid stalemate
    }
    for (const m of moves) {
      const undo = R.makeMove(state, m);
      const score = -negamax(state, depth - 1, -beta, -alpha, ply + 1);
      R.unmakeMove(state, m, undo);
      if (score >= beta) return beta;
      if (score > alpha) alpha = score;
    }
    return alpha;
  }

  // Best legal move for the side to move. Near-ties are randomised so games vary.
  function bestMove(state, depth = DEPTH) {
    const moves = orderMoves(state, R.genMoves(state));
    let best = [], bestScore = -Infinity;
    for (const m of moves) {
      const undo = R.makeMove(state, m);
      const score = -negamax(state, depth - 1, -Infinity, -(bestScore - 10), 1);
      R.unmakeMove(state, m, undo);
      if (score > bestScore) { bestScore = score; best = [m]; }
      else if (score === bestScore) best.push(m);
    }
    return best[Math.floor(Math.random() * best.length)];
  }

  const api = { bestMove, evaluate, DEPTH };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else global.ChessAI = api;
})(typeof window !== 'undefined' ? window : globalThis);
