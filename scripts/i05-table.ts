// Dev-time: the complete class table of an i05 defence decision (used by generate-i05.ts and by the authoring script).
// Guard {h: 3, k: 2}. Accepted = guard + ≥ 0 at 4 and 6 plies + afterwards no reply of the opponent wins ≥ 2 within 4 plies.
// Error = a forced mate within 2 or a loss of ≥ 1 at 6 plies; every other row is `dubious`. A move that fails the guard but loses
// nothing at 6 plies is `unclear`: the position is not used, since no row could be both valid and true.
import { syncSafety } from '../src/lessons/decision-table';
import { hasForcedWin, legalMoves, makeMove, materialBalance, moveScore, type Move, type Position } from '../src/engine';
import { searchMove } from '../src/analysis/search';
import { gain, key } from '../src/content/i04-patterns';
import { blockBecomesScreen, methodOf } from '../src/content/i05-patterns';

export const guardOf = (p: Position, m: Move) => {
  const v = syncSafety()(p, m, { itemId: 'i05', override: { h: 3 } });
  return v.status === 'checked' && v.safe;
};
export const g6Of = (p: Position, m: Move) => {
  const r = searchMove(p, m, { depth: 6, maxNodes: 4e8 });
  return r.complete ? r.score - materialBalance(p.board, p.turn) : NaN;
};
export interface Row { move: string; cls: 'target' | 'error' | 'dubious'; mate: number; g4: number; g6: number; guard: boolean; screen: boolean; method: string | null; unclear: boolean }
export function rowsOf(p: Position): Row[] {
  return legalMoves(p).map((m) => {
    const q = makeMove(p, m);
    const mate = hasForcedWin(q, 1) ? 1 : hasForcedWin(q, 2) ? 2 : 0;
    const base = { move: key(m), mate, screen: !!blockBecomesScreen(p, m), method: methodOf(p, m) };
    if (mate) return { ...base, cls: 'error' as const, g4: -Infinity, g6: -Infinity, guard: false, unclear: false };
    const g4 = gain(p, m, 4),
      guard = guardOf(p, m);
    const g6 = g6Of(p, m);
    let cls: Row['cls'] = 'dubious';
    if (!guard || g6 <= -1) cls = 'error';
    else if (g4 >= 0 && g6 >= 0 && !legalMoves(q).some((r) => moveScore(q, r, 4) - materialBalance(q.board, q.turn) >= 2)) cls = 'target';
    return { ...base, cls, g4, g6, guard, unclear: !guard && !(g6 <= -1) };
  });
}
