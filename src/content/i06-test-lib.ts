// TEST-ONLY helpers shared by the i06 tests (unit i06, S3.6.b): pilot-i06, pilot-i06-defence and pilot-i06-texts.
import { expect } from 'vitest';
import { forcedWinMoves, hasForcedWin, legalMoves, makeMove, type Position } from '../engine';
import { poolFiles } from './pools';
import { allUnits } from './index';
import { bal, keyOf, after } from './i04-test-lib';
import { matesIn1, ROW_NODES } from './i06-patterns';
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
