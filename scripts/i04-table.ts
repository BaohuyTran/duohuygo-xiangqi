// Dev-time: the complete move table of an i04 "the sacrifice fails" decision (used by generate-i04.ts).
// Guard {h: 3} (as the i02 / i03 defence decisions). Accepted = guard + ≥ 0 at 4 and 6 plies + afterwards the opponent has
// no move winning ≥ 2 within 4 plies. Error = fails the guard or loses ≥ 1 at 6 plies. Trade (dubious) = guard-passing,
// −1 < g6 < 0, or g4 < 0 and 0 ≤ g6 < 1. Anything else (g4 < 0 but g6 ≥ 1) makes the position ambiguous: dropped.
import { syncSafety } from '../src/lessons/decision-table';
import { legalMoves, makeMove, materialBalance, moveScore, type Move, type Position } from '../src/engine';
import { searchMove } from '../src/analysis/search';
import { gain, gives, key } from '../src/content/i04-patterns';

export const guardOf = (p: Position, m: Move) => {
  const v = syncSafety()(p, m, { itemId: 'i04', override: { h: 3 } });
  return v.status === 'checked' && v.safe;
};
export const g6Of = (p: Position, m: Move) => {
  const r = searchMove(p, m, { depth: 6, maxNodes: 4e8 });
  return r.complete ? r.score - materialBalance(p.board, p.turn) : NaN;
};

export function tableOf(p: Position, sacrifice: string, verbose = false) {
  const moves = legalMoves(p);
  const rows: { move: string; cls: 'target' | 'error' | 'dubious'; g4: number; g6: number; guard: boolean; check: boolean; capture: boolean }[] = [];
  for (const m of moves) {
    const g4 = gain(p, m, 4);
    const guard = guardOf(p, m);
    // cheap: a quiet move losing ≥ 2 at 4 plies that fails the guard is an error without the 6-ply search (checks get the
    // exact 6-ply gain: the tempting-row rule reads it)
    const g6 = !guard && g4 <= -2 && !gives(p, m) ? g4 : g6Of(p, m);
    if (Number.isNaN(g6)) return null;
    let cls: 'target' | 'error' | 'dubious';
    if (!guard || g6 <= -1) cls = 'error';
    else if (g4 >= 0 && g6 >= 0) {
      const q = makeMove(p, m);
      const threat = legalMoves(q).some((r) => moveScore(q, r, 4) - materialBalance(q.board, q.turn) >= 2);
      cls = threat ? 'dubious' : 'target';
      if (threat && !verbose) return null;
    } else if (g6 < 0 || (g4 < 0 && g6 < 1)) cls = 'dubious';
    else {
      if (!verbose) return null;
      cls = 'dubious';
    }
    rows.push({ move: key(m), cls, g4, g6, guard, check: gives(p, m), capture: !!p.board[m.to] });
  }
  const accepted = rows.filter((r) => r.cls === 'target');
  const sac = rows.find((r) => r.move === sacrifice);
  if (!verbose) {
    if (!accepted.length || accepted.length * 3 > moves.length) return null;
    if (!sac || sac.cls !== 'error' || sac.g6 > -2) return null;
  }
  return {
    accepted: accepted.map((r) => r.move),
    quiet: accepted.filter((r) => !r.check && !r.capture).length,
    dubious: rows.filter((r) => r.cls === 'dubious').map((r) => r.move),
    guardPass: rows.filter((r) => r.guard).length,
    sacG6: sac?.g6,
    ...(verbose ? { rows } : {}),
  };
}
