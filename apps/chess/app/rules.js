// HKAI Chess Demo (apps/chess) — rules engine. Pure logic, no DOM.
// Board = Array(64), index 0 = a8, row-major; pieces are two-char strings
// ('wP', 'bK', ...). Classic script + Node compatible; no dependencies.
// 2026-12-10 revamp: added san() so the UI can show a proper move list
// (piece letters, disambiguation, capture x, promotion, O-O, + and #).
(function (global) {
  'use strict';

  const START_FEN = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
  const FILES = 'abcdefgh';

  const colorOf = (p) => p[0]; // 'w' | 'b'
  const typeOf = (p) => p[1]; // 'P' | 'N' | 'B' | 'R' | 'Q' | 'K'
  const fileOf = (sq) => sq & 7;
  const rankOf = (sq) => sq >> 3; // 0 = rank 8
  const sqName = (sq) => FILES[fileOf(sq)] + (8 - rankOf(sq));

  function parseFEN(fen) {
    const [placement, turn, castling, ep] = fen.split(' ');
    const board = new Array(64).fill(null);
    placement.split('/').forEach((row, r) => {
      let f = 0;
      for (const ch of row) {
        if (/\d/.test(ch)) f += +ch;
        else board[r * 8 + f++] = (ch === ch.toUpperCase() ? 'w' : 'b') + ch.toUpperCase();
      }
    });
    return {
      board,
      turn,
      castling: castling === '-' ? '' : castling,
      ep: ep === '-' ? -1 : FILES.indexOf(ep[0]) + (8 - +ep[1]) * 8,
    };
  }

  const initialState = () => parseFEN(START_FEN);

  const KNIGHT_D = [[-2, -1], [-2, 1], [-1, -2], [-1, 2], [1, -2], [1, 2], [2, -1], [2, 1]];
  const KING_D = [[-1, -1], [-1, 0], [-1, 1], [0, -1], [0, 1], [1, -1], [1, 0], [1, 1]];
  const ORTHO = [[-1, 0], [1, 0], [0, -1], [0, 1]];
  const DIAG = [[-1, -1], [-1, 1], [1, -1], [1, 1]];

  // Is `sq` attacked by any piece of colour `by`?
  function isAttacked(board, sq, by) {
    const r = rankOf(sq), f = fileOf(sq);
    const pr = by === 'w' ? r + 1 : r - 1; // pawn sits one rank "behind" sq
    if (pr >= 0 && pr < 8) {
      for (const df of [-1, 1]) {
        const pf = f + df;
        if (pf >= 0 && pf < 8 && board[pr * 8 + pf] === by + 'P') return true;
      }
    }
    for (const [dr, df] of KNIGHT_D) {
      const rr = r + dr, ff = f + df;
      if (rr >= 0 && rr < 8 && ff >= 0 && ff < 8 && board[rr * 8 + ff] === by + 'N') return true;
    }
    for (const [dr, df] of KING_D) {
      const rr = r + dr, ff = f + df;
      if (rr >= 0 && rr < 8 && ff >= 0 && ff < 8 && board[rr * 8 + ff] === by + 'K') return true;
    }
    for (const [dr, df] of ORTHO) {
      let rr = r + dr, ff = f + df;
      while (rr >= 0 && rr < 8 && ff >= 0 && ff < 8) {
        const p = board[rr * 8 + ff];
        if (p) {
          if (colorOf(p) === by && (typeOf(p) === 'R' || typeOf(p) === 'Q')) return true;
          break;
        }
        rr += dr; ff += df;
      }
    }
    for (const [dr, df] of DIAG) {
      let rr = r + dr, ff = f + df;
      while (rr >= 0 && rr < 8 && ff >= 0 && ff < 8) {
        const p = board[rr * 8 + ff];
        if (p) {
          if (colorOf(p) === by && (typeOf(p) === 'B' || typeOf(p) === 'Q')) return true;
          break;
        }
        rr += dr; ff += df;
      }
    }
    return false;
  }

  const kingSq = (board, c) => board.indexOf(c + 'K');

  function addCastles(state, kingFrom, moves) {
    const { board, castling, turn } = state;
    if (kingFrom !== (turn === 'w' ? 60 : 4)) return;
    const enemy = turn === 'w' ? 'b' : 'w';
    const kSide = turn === 'w' ? 'K' : 'k', qSide = turn === 'w' ? 'Q' : 'q';
    // king side: f and g empty; king and f not attacked (g checked by legality filter)
    if (castling.includes(kSide) && !board[kingFrom + 1] && !board[kingFrom + 2]
      && !isAttacked(board, kingFrom, enemy) && !isAttacked(board, kingFrom + 1, enemy))
      moves.push({ from: kingFrom, to: kingFrom + 2, castle: 'K' });
    // queen side: b, c, d empty; king and d not attacked (b only needs to be empty)
    if (castling.includes(qSide) && !board[kingFrom - 1] && !board[kingFrom - 2] && !board[kingFrom - 3]
      && !isAttacked(board, kingFrom, enemy) && !isAttacked(board, kingFrom - 1, enemy))
      moves.push({ from: kingFrom, to: kingFrom - 2, castle: 'Q' });
  }

  function pseudoMoves(state) {
    const { board, turn, ep } = state;
    const moves = [];
    const push = (from, to, promo = null, castle = null) => moves.push({ from, to, promo, castle });

    for (let from = 0; from < 64; from++) {
      const p = board[from];
      if (!p || colorOf(p) !== turn) continue;
      const r = rankOf(from), f = fileOf(from), t = typeOf(p);

      if (t === 'P') {
        const dir = turn === 'w' ? -1 : 1;
        const startRank = turn === 'w' ? 6 : 1;
        const lastRank = turn === 'w' ? 0 : 7;
        const one = from + dir * 8;
        const promos = (sq) => (rankOf(sq) === lastRank ? ['q', 'r', 'b', 'n'] : [null]);
        if (!board[one]) {
          for (const pr of promos(one)) push(from, one, pr);
          const two = from + dir * 16;
          if (r === startRank && !board[two]) push(from, two);
        }
        for (const df of [-1, 1]) {
          const ff = f + df;
          if (ff < 0 || ff > 7) continue;
          const to = one + df;
          const target = board[to];
          if (target && colorOf(target) !== turn) {
            for (const pr of promos(to)) push(from, to, pr);
          } else if (to === ep && !target) push(from, to); // en passant
        }
      } else if (t === 'N' || t === 'K') {
        for (const [dr, df] of t === 'N' ? KNIGHT_D : KING_D) {
          const rr = r + dr, ff = f + df;
          if (rr < 0 || rr > 7 || ff < 0 || ff > 7) continue;
          const to = rr * 8 + ff, target = board[to];
          if (!target || colorOf(target) !== turn) push(from, to);
        }
        if (t === 'K') addCastles(state, from, moves);
      } else {
        const dirs = t === 'R' ? ORTHO : t === 'B' ? DIAG : ORTHO.concat(DIAG);
        for (const [dr, df] of dirs) {
          let rr = r + dr, ff = f + df;
          while (rr >= 0 && rr < 8 && ff >= 0 && ff < 8) {
            const to = rr * 8 + ff, target = board[to];
            if (!target) push(from, to);
            else {
              if (colorOf(target) !== turn) push(from, to);
              break;
            }
            rr += dr; ff += df;
          }
        }
      }
    }
    return moves;
  }

  // Move: { from, to, promo: null|'q', castle: null|'K'|'Q' }. Returns undo record.
  function makeMove(state, m) {
    const board = state.board;
    const piece = board[m.from];
    const undo = { piece, captured: board[m.to], capturedSq: m.to, castling: state.castling, ep: state.ep };
    state.ep = -1;

    if (typeOf(piece) === 'P') {
      if (m.to === undo.ep && !board[m.to]) {
        // en passant: captured pawn sits beside the target square
        undo.capturedSq = m.to + (colorOf(piece) === 'w' ? 8 : -8);
        undo.captured = board[undo.capturedSq];
        board[undo.capturedSq] = null;
      } else if (Math.abs(m.to - m.from) === 16) {
        state.ep = (m.from + m.to) / 2; // double push: square behind the pawn
      }
    }

    board[m.to] = m.promo ? colorOf(piece) + m.promo.toUpperCase() : piece;
    board[m.from] = null;

    if (typeOf(piece) === 'K') {
      state.castling = state.castling.replace(colorOf(piece) === 'w' ? /[KQ]/g : /[kq]/g, '');
      if (m.castle === 'K') { board[m.from + 1] = board[m.from + 3]; board[m.from + 3] = null; }
      else if (m.castle === 'Q') { board[m.from - 1] = board[m.from - 4]; board[m.from - 4] = null; }
    }
    for (const sq of [m.from, m.to]) { // rook moved or captured → lose that right
      if (sq === 63) state.castling = state.castling.replace('K', '');
      else if (sq === 56) state.castling = state.castling.replace('Q', '');
      else if (sq === 7) state.castling = state.castling.replace('k', '');
      else if (sq === 0) state.castling = state.castling.replace('q', '');
    }

    state.turn = state.turn === 'w' ? 'b' : 'w';
    return undo;
  }

  function unmakeMove(state, m, undo) {
    const board = state.board;
    state.turn = state.turn === 'w' ? 'b' : 'w';
    state.castling = undo.castling;
    state.ep = undo.ep;
    board[m.from] = undo.piece;
    board[m.to] = null;
    if (undo.captured) board[undo.capturedSq] = undo.captured;
    if (m.castle === 'K') { board[m.from + 3] = board[m.from + 1]; board[m.from + 1] = null; }
    else if (m.castle === 'Q') { board[m.from - 4] = board[m.from - 1]; board[m.from - 1] = null; }
  }

  // Fully legal moves for the side to move.
  function genMoves(state) {
    const out = [];
    for (const m of pseudoMoves(state)) {
      const undo = makeMove(state, m);
      const mover = state.turn === 'w' ? 'b' : 'w'; // side that just moved
      if (!isAttacked(state.board, kingSq(state.board, mover), state.turn)) out.push(m);
      unmakeMove(state, m, undo);
    }
    return out;
  }

  // 'playing' | 'check' | 'checkmate' | 'stalemate' — relative to the side to move.
  function gameStatus(state) {
    const inCheck = isAttacked(state.board, kingSq(state.board, state.turn), state.turn === 'w' ? 'b' : 'w');
    if (!genMoves(state).length) return inCheck ? 'checkmate' : 'stalemate';
    return inCheck ? 'check' : 'playing';
  }

  // SAN for a legal move in `state` (side to move is the mover). The move is
  // made and unmade internally, so `state` is unchanged on return.
  function san(state, m) {
    if (m.castle) return m.castle === 'K' ? 'O-O' : 'O-O-O';
    const piece = state.board[m.from];
    const t = typeOf(piece);
    const isCapture = Boolean(state.board[m.to]) || (t === 'P' && m.to === state.ep && !state.board[m.to]);
    let out;
    if (t === 'P') {
      out = isCapture ? FILES[fileOf(m.from)] + 'x' + sqName(m.to) : sqName(m.to);
      if (m.promo) out += '=' + m.promo.toUpperCase();
    } else {
      out = t;
      const rivals = genMoves(state).filter(
        (x) => x.to === m.to && x.from !== m.from && typeOf(state.board[x.from]) === t
      );
      if (rivals.length) {
        if (!rivals.some((x) => fileOf(x.from) === fileOf(m.from))) out += FILES[fileOf(m.from)];
        else if (!rivals.some((x) => rankOf(x.from) === rankOf(m.from))) out += 8 - rankOf(m.from);
        else out += sqName(m.from);
      }
      if (isCapture) out += 'x';
      out += sqName(m.to);
    }
    const undo = makeMove(state, m);
    const st = gameStatus(state);
    if (st === 'checkmate') out += '#';
    else if (st === 'check') out += '+';
    unmakeMove(state, m, undo);
    return out;
  }

  // Node-count test helper (chessprogramming.org reference counts).
  function perft(state, depth) {
    if (depth === 0) return 1;
    let n = 0;
    for (const m of genMoves(state)) {
      const undo = makeMove(state, m);
      n += perft(state, depth - 1);
      unmakeMove(state, m, undo);
    }
    return n;
  }

  const api = { initialState, parseFEN, genMoves, makeMove, unmakeMove, gameStatus, perft, isAttacked, kingSq, sqName, san, colorOf, typeOf };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else global.ChessRules = api;
})(typeof window !== 'undefined' ? window : globalThis);
