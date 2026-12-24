// TEST-ONLY helpers shared by the i06 tests (unit i06, S3.6.b): pilot-i06, pilot-i06-defence and pilot-i06-texts. The i07 tests use the
// defence rule and the reasons too.
import { expect } from 'vitest';
import { forcedWinMoves, hasForcedWin, isGeneralAttacked, legalMoves, makeMove, PIECE_VALUES, type Position } from '../engine';
import { poolFiles } from './pools';
import { allUnits } from './index';
import { flip, gives } from './i04-patterns';
import { bal, keyOf, mv, after, guardOk } from './i04-test-lib';
import { between, generalOf } from './i05-patterns';
import { LATE_NODES, matesIn1, ROW_NODES } from './i06-patterns';
import { searchAtLeast } from './proof-search';
import type { AssessmentItem, Exercise, Unit } from './types';

export { texts, languages, keyOf, mv, after, bal, guardOk } from './i04-test-lib';

export const i06 = allUnits.find((u) => u.id === 'i06') as Unit;
export const lessonItems = i06.lessons.flatMap((l) => l.exercises);
export const practice = lessonItems.filter((e) => e.type !== 'learn');
export const unitPool = (i06.pool ?? []) as Exercise[];
export const pool = poolFiles['i06-check'].items as AssessmentItem[];
export const own: Exercise[] = [...lessonItems, ...unitPool, ...pool];
export const byId = (id: string) => own.find((e) => e.id === id) as Exercise;
/** The lesson an item tests: its own lesson, or a pool item's `objective`. */
export const lessonOf = (e: Exercise): string => (e as AssessmentItem).objective ?? e.id!.slice(0, 5);

/**
 * Does the mover of `key` end `plies` plies later (the move included, best play) with more than `g`? Gains count from the
 * position BEFORE the move, so an even exchange that is taken back is no loss. One null-window search.
 */
export function keepsOver(p: Position, key: string, plies: number, g: number, maxNodes = ROW_NODES): boolean {
  const r = searchAtLeast(after(p, key), -bal(p) - g, { depth: plies - 1, maxNodes });
  expect(r.complete, `${key} over ${plies} plies`).toBe(true);
  return !r.value;
}

/** The opponent's answers that punish the defender's `key`: mates in one, else first moves of a forced mate in two, else the replies that win ≥ 1. */
export function punishers(p: Position, key: string): string[] {
  const q = after(p, key);
  if (hasForcedWin(q, 1)) return matesIn1(q).map((m) => m.move);
  if (hasForcedWin(q, 2)) return forcedWinMoves(q, 2).map(keyOf);
  // the reply wins ≥ 1 over five plies ⟺ afterwards the defender does not get back to within ½ point of the start (scores go in half points)
  return legalMoves(q)
    .filter((r) => !searchAtLeast(makeMove(q, r), bal(p) - 0.5, { depth: 4 }).value)
    .map(keyOf);
}

// ---------- The rule of a defence table, derived again, and the reasons as claims (also used by the i07 tests) ----------

/**
 * The rule (gains count from the position before the move, so an even exchange loses nothing): error = the opponent mates by force
 * within 2, or ≥ 1 is lost at 6 plies; a move that fails the guard {h: 3} must be such an error, else "you lose material" would be
 * false; target = nothing lost at 4 and 6 plies and never 2 down at 5 plies; anything else is dubious (no i06 table has such a row).
 */
export function classOf(id: string, p: Position, k: string): { cls: 'target' | 'error' | 'dubious'; mate: 0 | 1 | 2 } {
  const q = after(p, k);
  const mate = hasForcedWin(q, 1) ? 1 : hasForcedWin(q, 2) ? 2 : 0;
  if (mate) return { cls: 'error', mate };
  const loses = !keepsOver(p, k, 6, -1);
  if (!guardOk(id, p, k)) expect(loses, `${id} ${k}: fails the guard but keeps the material`).toBe(true);
  if (loses) return { cls: 'error', mate };
  return { cls: keepsOver(p, k, 4, -0.5) && keepsOver(p, k, 6, -0.5) && keepsOver(p, k, 5, -2) ? 'target' : 'dubious', mate };
}

/**
 * The rule looks six plies ahead; this looks two plies further, at every move that is not mated. An accepted move is less than 2 points
 * down (a Soldier at most). A refused move is still down: an error by at least 1 point, a dubious one by half a point, and both by more
 * than every accepted move.
 */
export function holdsLater(p: Position, classes: ReadonlyMap<string, ReturnType<typeof classOf>>) {
  const over = (k: string, g: number) => keepsOver(p, k, 8, g, LATE_NODES);
  const of = (cls: string) => [...classes].filter(([, c]) => c.cls === cls && !c.mate).map(([k]) => k);
  const down = of('target').filter((k) => !over(k, -0.5));
  for (const k of down) expect(over(k, -2), `${k} is accepted but loses 2 points within 8 plies`).toBe(true);
  for (const [cls, g] of [['error', -1], ['dubious', -0.5]] as const)
    for (const k of of(cls)) expect(over(k, down.length ? -2 : g), `${k} is refused but as good as an accepted move after 8 plies`).toBe(false);
}
export const classesOf = (id: string, p: Position) => new Map(legalMoves(p).map((m) => [keyOf(m), classOf(id, p, keyOf(m))]));

const file = (s: number) => s % 9;
const legPoint = (from: number, to: number) => (Math.abs(file(to) - file(from)) === 2 ? from + Math.sign(file(to) - file(from)) : from + 9 * Math.sign(to - from));
/** The position after `k` and the threatened move `t`, or null when `t` is no longer possible. */
export const comes = (p: Position, k: string, t: string) => (legalMoves(after(p, k)).some((m) => keyOf(m) === t) ? after(after(p, k), t) : null);
/** What each reason tells the learner about an accepted move, as a fact of the board. */
export const CLAIM: Record<string, (p: Position, k: string, t: string) => boolean> = {
  /** "You can take the attacking piece when it arrives to give check." */
  'i05.r.guard': (p, k, t) => {
    const z = comes(p, k, t)!;
    return isGeneralAttacked(z.board, z.turn) && legalMoves(z).some((r) => r.to === mv(flip(p), t).to);
  },
  /** When the check comes, the piece that moves now can step in between. */
  'i06.r.back': (p, k, t) => {
    const z = comes(p, k, t)!;
    return isGeneralAttacked(z.board, z.turn) && legalMoves(z).some((r) => r.from === mv(p, k).to && !z.board[r.to]);
  },
  /** A piece now stands between the two Generals when the learner's General steps onto that file. */
  'i06.r.file': (p, k, t) => {
    const z = comes(p, k, t)!,
      g = generalOf(z, p.turn === 'red' ? 'black' : 'red');
    return isGeneralAttacked(z.board, z.turn) && legalMoves(z).some((r) => z.board[r.from]!.type === 'general' && file(r.to) === file(g) && between(g, r.to)!.includes(mv(p, k).to));
  },
  /** The moved piece stands on the leg of the Horse: of its jump, or of its check from the point it arrives on. */
  'i06.r.leg': (p, k, t) => {
    const horse = mv(flip(p), t);
    expect(p.board[horse.from]!.type).toBe('horse');
    const z = comes(p, k, t);
    return [legPoint(horse.from, horse.to), legPoint(horse.to, generalOf(p, p.turn))].includes(mv(p, k).to) && (!z || !isGeneralAttacked(z.board, z.turn));
  },
  /** The General moves now, and when the check comes it can still step away. */
  'i06.r.step': (p, k, t) => {
    const z = comes(p, k, t)!;
    return p.board[mv(p, k).from]!.type === 'general' && isGeneralAttacked(z.board, z.turn) && legalMoves(z).some((r) => z.board[r.from]!.type === 'general');
  },
  /** An attacker is taken and taken back on the same point, for a piece of the same value. */
  'i06.r.exchange': (p, k) => {
    const m = mv(p, k),
      q = after(p, k);
    return PIECE_VALUES[p.board[m.to]!.type as 'horse'] === PIECE_VALUES[p.board[m.from]!.type as 'horse'] && legalMoves(q).some((r) => r.to === m.to);
  },
  /** A Chariot is taken for good, and the opponent's best answer takes a Chariot elsewhere. */
  'i06.r.trade': (p, k) => {
    const m = mv(p, k),
      q = after(p, k);
    const back = legalMoves(q).filter((r) => q.board[r.to]?.type === 'chariot');
    return p.board[m.to]!.type === 'chariot' && !legalMoves(q).some((r) => r.to === m.to) && back.length > 0 && back.every((r) => bal(makeMove(q, r)) === bal(p));
  },
};
export const quietMove = (p: Position, k: string) => !gives(p, mv(p, k)) && !p.board[mv(p, k).to];
export const isGeneralMove = (p: Position, k: string) => p.board[mv(p, k).from]!.type === 'general';
