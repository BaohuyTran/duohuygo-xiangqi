// TEST-ONLY helpers of the i10 proofs (S3.7.c): the items, every position in which the learner has to find a move, and what a row of a table has to
// say there. It reads the content files and asks the engine and the complete endgame tables (endgame-table.ts); nothing comes from
// scripts/i10-items.ts, which wrote the items.
import { expect } from 'vitest';
import { isGeneralAttacked, legalMoves, type Position } from '../engine';
import { positionOf } from '../lessons/answers';
import { flightPoints } from '../lessons/flight';
import { after, keyOf, mv, spotsOf, type Spot } from './i08-test-lib';
import { resultsFrom } from './i10-endgames';
import { allUnits } from './index';
import { poolFiles } from './pools';
import type { AssessmentItem, DecisionExercise, Exercise, LineNode, PlayExercise, Unit } from './types';

export const i10 = allUnits.find((u) => u.id === 'i10') as Unit;
export const pool = poolFiles['i10-check'].items as AssessmentItem[];
export const lessonItems: Exercise[] = i10.lessons.flatMap((l) => l.exercises);
export const own: Exercise[] = [...lessonItems, ...pool];
export const byId = (id: string) => own.find((e) => e.id === id) as Exercise;
export const task = byId('i10-g1') as PlayExercise;

const results = resultsFrom(own.map(positionOf));
/** The exact result of every legal move for the side that plays it: +n wins in n moves, -n loses in n moves, 0 nobody can force a win. */
export const resultsOf = (p: Position) => results.moves(p);
/** The complete tables these results come from. */
export const tables = () => results.tables();
/** How many points the General of the opponent can still go to after the move `k`. */
export const flights = (p: Position, k: string) => flightPoints(after(p, k), p.turn === 'red' ? 'black' : 'red').length;
export const isCheck = (p: Position, k: string) => {
  const q = after(p, k);
  return isGeneralAttacked(q.board, q.turn);
};
export const captures = (p: Position, k: string) => p.board[mv(p, k).to] !== null;
export const typeOf = (p: Position, k: string) => p.board[mv(p, k).from]!.type;
export const fastest = (p: Position) => Math.min(...[...resultsOf(p).values()].filter((n) => n > 0));

/** The nodes of the task's tree are decisions like those of a line. */
export const spots = (e: Exercise): Spot[] => (e.type === 'play' ? spotsOf({ ...e, type: 'line', root: (e as PlayExercise).tree as LineNode & { kind: 'learner' } } as unknown as Exercise) : spotsOf(e));

/** Ranks from the point of view of the side that plays `k`: 0 = its own back rank, 9 = the last rank. */
const rank = (p: Position, k: string, at: 1 | 4) => (p.turn === 'red' ? Number(k[at]) : 9 - Number(k[at]));
const onward = (p: Position, k: string) => typeOf(p, k) === 'soldier' && rank(p, k, 4) > rank(p, k, 1);
/** Replies to `k` that take a piece and after which the player of `k` can no longer force a win. */
const losses = (p: Position, k: string) => {
  const q = after(p, k);
  return legalMoves(q).length ? [...resultsOf(q)].filter(([r, n]) => n >= 0 && captures(q, r)).map(([r]) => r) : [];
};

/** What every shared reason says, checked on the board: `n` = the result of the move, `best` = the fastest win of the position. */
const CLAIM: Record<string, (p: Position, k: string, n: number, best: number, max?: number) => boolean> = {
  'i10.r.wins': (_p, _k, n, best) => n > 0 && n === best,
  'i10.r.slow': (_p, _k, n, best) => n > best,
  'i10.r.tight': (p, k, n, _b, max) => n > 0 && flights(p, k) <= max!,
  'i10.r.loose': (p, k, n, _b, max) => n > 0 && flights(p, k) > max!,
  'i10.r.holds': (_p, _k, n, best) => n === 0 && best === Infinity,
  'i10.r.taken': (p, k, n) => n === 0 && losses(p, k).some((r) => r.slice(3) === k.slice(3)),
  'i10.r.hangs': (p, k, n) => n === 0 && losses(p, k).length > 0 && losses(p, k).every((r) => r.slice(3) !== k.slice(3)),
  'i10.r.last': (p, k, n) => n === 0 && typeOf(p, k) === 'soldier' && rank(p, k, 4) === 9 && onward(p, k) && losses(p, k).length === 0,
  'i10.r.out': (p, k, n) => n === 0 && isCheck(p, k) && losses(p, k).length === 0,
  'i10.r.gone': (p, k, n) => n === 0 && !isCheck(p, k) && losses(p, k).length === 0,
  'i10.r.loses1': (_p, _k, n) => n === -1,
  'i10.r.loses': (_p, _k, n) => n < -1,
};

/** The table rule in one position (i10-plan.md §2) and the truth of every row. */
export function checkSpot(e: Exercise, s: Spot): void {
  const { p, table } = s;
  const all = resultsOf(p);
  expect(table.map((r) => r.move).sort(), `${s.name}: the table is not complete`).toEqual([...all.keys()].sort());
  const best = Math.min(...[...all.values()].filter((n) => n > 0));
  const wins = Number.isFinite(best);
  const goal = (e as DecisionExercise).objective;
  const max = goal?.kind === 'restricts' ? goal.max : undefined;
  const right = table.filter((r) => r.class === 'target').map((r) => r.move);
  expect(right.length, s.name).toBeGreaterThan(0);
  for (const r of table) {
    const n = all.get(r.move)!;
    const at = `${s.name} ${r.move} (${n})`;
    // winning side: the job asked is done and the win is kept / it still wins / the win is gone; holding side: it holds / it loses
    const job = max === undefined ? n === best : flights(p, r.move) <= max;
    if (wins && max !== undefined) expect(!job || n > 0, `${at} does the job but gives the win away`).toBe(true);
    const cls = !wins ? (n === 0 ? 'target' : 'error') : n <= 0 ? 'error' : job ? 'target' : 'dubious';
    expect(r.class, at).toBe(cls);
    expect(r.source, at).toBe('authored');
    const claim = CLAIM[r.reason!];
    expect(claim, `${at}: unknown reason ${r.reason}`).toBeDefined();
    expect(claim(p, r.move, n, best, max), `${at}: ${r.reason} is not true`).toBe(true);
    // misconceptions
    const generals = right.every((k) => typeOf(p, k) === 'general');
    const sideways = right.every((k) => typeOf(p, k) === 'soldier' && !onward(p, k));
    const why = !wins
      ? n < 0 && typeOf(p, r.move) === 'general' && rank(p, r.move, 4) === 0 ? 'i10.m1' : undefined
      : n > 0 ? undefined : isCheck(p, r.move) ? 'i10.m2' : generals && typeOf(p, r.move) !== 'general' ? 'i10.m1' : sideways && onward(p, r.move) ? 'i10.m3' : undefined;
    expect(r.misconception, at).toBe(why);
  }
}

export { after, keyOf, mv };
