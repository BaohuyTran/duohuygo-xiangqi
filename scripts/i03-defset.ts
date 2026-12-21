// Dev-time helpers of the battery-defence search (used by generate-i03.ts and the authoring script).
import { syncSafety } from '../src/lessons/decision-table';
import { legalMoves, makeMove, materialBalance, moveScore, type Move, type Position } from '../src/engine';
import { battery, gain, key, methodOf } from '../src/content/i03-patterns';
import { searchAtLeast, searchMove } from '../src/analysis/search';

// Six-ply upper bound by a null-window test from the opponent's side.
export function upperBound(p: Position, m: Move, cap: number) {
  const r = searchAtLeast(makeMove(p, m), -materialBalance(p.board, p.turn) - cap, { depth: 5, maxNodes: 5e8 });
  return r.complete && r.value;
}

// Complete accepted set of a battery defence (S3.5.c fix round). Accepted = guard {h: 3}, >= 0 at 4, 6 and 8 plies, no
// reply gains >= 1 within 4 plies. Every other guard-passing move must be an error (loses >= 1 at 6 plies) or a trade
// (-1 < g6 < 0, or g4 < 0 and g6 < 1); anything else makes the position ambiguous and it is dropped.
export const ge0 = (p: Position, m: Move, plies: number) => !searchAtLeast(makeMove(p, m), -materialBalance(p.board, p.turn) + 0.5, { depth: plies - 1, maxNodes: 5e8 }).value;
export const guardOf = (p: Position, x: Move) => {
  const v = syncSafety()(p, x, { itemId: 'i03', override: { h: 3 } });
  return v.status === 'checked' && v.safe;
};
export function defset(p: Position, full: boolean, fast = false) {
  const b = battery(p, true, fast);
  if (!b) return;
  const moves = legalMoves(p);
  const accepted: Move[] = [];
  const rest: Move[] = [];
  for (const m of moves) {
    const q = makeMove(p, m);
    const ok =
      gain(p, m) >= 0 &&
      !legalMoves(q).some((r) => moveScore(q, r, 4) - materialBalance(q.board, q.turn) >= 1) &&
      ge0(p, m, 6) &&
      guardOf(p, m) &&
      ge0(p, m, 8);
    (ok ? accepted : rest).push(m);
  }
  if (!accepted.length || accepted.length * 3 > moves.length) return;
  const dubious: string[] = [];
  for (const m of rest) {
    if (!upperBound(p, m, -1)) continue; // loses >= 1 at 6 plies: an error whatever the guard says
    if (!guardOf(p, m)) continue;
    const g6 = searchMove(p, m, { depth: 6, maxNodes: 4e8 });
    if (!g6.complete) return;
    const g = g6.score - materialBalance(p.board, p.turn);
    if (g >= 1 || (g >= 0 && gain(p, m) >= 0)) return;
    dubious.push(key(m));
  }
  const rows = accepted.map((m) => ({
    move: key(m),
    method: methodOf(p, m, b),
    g4: gain(p, m),
    g6: searchMove(p, m, { depth: 6, maxNodes: 4e8 }).score - materialBalance(p.board, p.turn),
  }));
  const guardPass = full ? moves.filter((m) => guardOf(p, m)).length : undefined;
  if (rows.some((r) => r.method === 'other' || r.method === 'attack rear')) return;
  return { b, legal: moves.length, guardPass, dubious, accepted: rows };
}

