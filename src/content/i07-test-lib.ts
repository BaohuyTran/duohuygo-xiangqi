// TEST-ONLY helpers shared by the i07 tests (unit i07, S3.6.c): pilot-i07, pilot-i07-defence, pilot-i07-task and pilot-i07-texts.
// The threat, what a move does about it and whether a check settles the matter are read from the engine and from exact scores here. The classifiers of
// i07-patterns.ts wrote the items, so no proof uses them (they have their own tests).
import { expect } from 'vitest';
import { forcedWinMoves, hasForcedWin, isGeneralAttacked, legalMoves, makeMove, squareName, type Position } from '../engine';
import { poolFiles } from './pools';
import { allUnits } from './index';
import { flip, gives, value } from './i04-patterns';
import { matesIn1 } from './i06-patterns';
import type { Threat } from './i07-patterns';
import { after, bal, classesOf, CLAIM as CLAIM06, comes, isGeneralMove, keyOf, mv } from './i06-test-lib';
import { moveScore, searchScore, someMoveGains } from './proof-search';
import type { AssessmentItem, MoveTableEntry, Exercise, Unit } from './types';

export { texts, languages, keyOf, mv, after, bal, keepsOver, punishers, classesOf, holdsLater, quietMove, isGeneralMove } from './i06-test-lib';

export const i07 = allUnits.find((u) => u.id === 'i07') as Unit;
export const lessonItems = i07.lessons.flatMap((l) => l.exercises);
export const practice = lessonItems.filter((e) => e.type !== 'learn');
export const unitPool = (i07.pool ?? []) as Exercise[];
export const pool = poolFiles['i07-check'].items as AssessmentItem[];
export const own: Exercise[] = [...lessonItems, ...unitPool, ...pool];
export const byId = (id: string) => own.find((e) => e.id === id) as Exercise;
/** The lesson an item tests: its own lesson, or a pool item's `objective`. */
export const lessonOf = (e: Exercise): string => (e as AssessmentItem).objective ?? e.id!.slice(0, 5);

/**
 * What the opponent could do if the learner passed: its mates in one; without one, the first moves of a forced mate in two; without one, every move
 * that wins ≥ 2 points within 4 plies (each must take a piece at once), with the pieces they take.
 */
export function threatsIn(p: Position): Threat {
  const o = flip(p),
    ones = matesIn1(o).map((m) => m.move);
  if (ones.length) return { kind: 'mate1', moves: ones, targets: [] };
  const twos = forcedWinMoves(o, 2).map(keyOf);
  if (twos.length) return { kind: 'mate2', moves: twos, targets: [] };
  const wins = legalMoves(o).filter((m) => moveScore(o, m, 4) >= bal(o) + 2);
  for (const m of wins) expect(p.board[m.to]?.color, `${keyOf(m)} wins without taking a piece`).toBe(p.turn);
  const targets = [...new Set(wins.map((m) => squareName(m.to)))];
  return { kind: targets.length > 1 ? 'fork' : 'capture', moves: wins.map(keyOf), targets };
}

/**
 * The learner is not in check, has no forced mate within 2 and nothing that wins 2 points; the opponent threatens exactly `text`:
 * `mate1 <move>`, `mate2 <first move>`, `fork <captures> (<pieces>)` or `capture <captures> (<piece>)`.
 * `wins`: the defence itself wins 2 points (one item).
 */
export function threatened(p: Position, text: string, wins = false): Threat {
  expect(isGeneralAttacked(p.board, p.turn)).toBe(false);
  expect(hasForcedWin(p, 1) || hasForcedWin(p, 2)).toBe(false);
  expect(someMoveGains(p, 4, 2)).toBe(wins);
  const t = threatsIn(p);
  expect(`${t.kind} ${t.moves.join(' ')}${t.targets.length ? ` (${t.targets.join(' ')})` : ''}`).toBe(text);
  return t;
}

/**
 * Perpetual check loses, so an accepted check must lead somewhere: after EVERY reply the learner mates by force within 2, or has a move without a check
 * after which it is not mated by force within 2 and, five plies on, less than 1 point below the balance from before the check.
 */
export const settles = (p: Position, k: string): boolean =>
  legalMoves(after(p, k)).every((r) => {
    const n = makeMove(after(p, k), r);
    if (hasForcedWin(n, 1) || hasForcedWin(n, 2)) return true;
    return legalMoves(n).some((x) => {
      const z = makeMove(n, x);
      return !gives(n, x) && !hasForcedWin(z, 1) && !hasForcedWin(z, 2) && moveScore(n, x, 5) > bal(p) - 1;
    });
  });

/** The threatened captures that are still possible after the learner's `k`, with the piece they take. */
const pending = (p: Position, k: string, t: Threat) => legalMoves(after(p, k)).filter((m) => t.moves.includes(keyOf(m)) && after(p, k).board[m.to]?.color === p.turn && m.to !== mv(p, k).to);

/** What each reason tells the learner about an accepted move, as a fact of the board (`t`: the threat). */
export const CLAIM: Record<string, (p: Position, k: string, t: Threat) => boolean> = {
  ...Object.fromEntries(Object.entries(CLAIM06).map(([reason, holds]) => [reason, (p: Position, k: string, t: Threat) => holds(p, k, t.moves[0])])),
  /** "You check first": a check, and the matter is settled without checking for ever. */
  'i05.r.check': (p, k) => gives(p, mv(p, k)) && settles(p, k),
  'i07.r.check': (p, k) => gives(p, mv(p, k)) && settles(p, k),
  /** "Your opponent can no longer play the mating move." */
  'i05.r.stop': (p, k, t) => comes(p, k, t.moves[0]) === null,
  /** "Your General now has a point to escape to", because another piece moved. */
  'i05.r.exit': (p, k, t) => {
    const z = comes(p, k, t.moves[0])!;
    return !isGeneralMove(p, k) && isGeneralAttacked(z.board, z.turn) && legalMoves(z).some((r) => z.board[r.from]!.type === 'general');
  },
  /** A two-move threat whose first move is still possible, but some answer to it leaves no mate. */
  'i07.r.holds': (p, k, t) => {
    const z = comes(p, k, t.moves[0])!;
    return t.kind === 'mate2' && legalMoves(z).some((r) => !hasForcedWin(makeMove(z, r), 1));
  },
  /** A threatened capture is still possible, but after each one the learner mates, or captures on ANOTHER point and ends with as much material as before. */
  'i07.r.counter': (p, k, t) => {
    const left = pending(p, k, t);
    return left.length > 0 && left.every((x) => {
      const z = makeMove(after(p, k), x);
      return matesIn1(z).length > 0 || legalMoves(z).some((y) => z.board[y.to] && y.to !== x.to && moveScore(z, y, 4) >= bal(p));
    });
  },
};

/** Does the threat still work after `k` (no check)? `mate`: the opponent's forced mate after `k`. Gains count from the position before `k`. */
const stillWorks = (p: Position, k: string, t: Threat, mate: 0 | 1 | 2) =>
  mate === 1 || (t.kind === 'mate2' && mate === 2) || (t.targets.length > 0 && pending(p, k, t).some((x) => moveScore(after(p, k), x, 4) >= 2 - bal(p)));
/** Does `k` make a threat of its own: would the learner, with another move, mate at once or win ≥ 2 points within 3 plies? */
const makesThreat = (p: Position, k: string) => {
  const again = flip(after(p, k));
  return hasForcedWin(again, 1) || searchScore(again, 3) >= bal(again) + 2;
};

const STRONG = ['chariot', 'horse', 'cannon'];
/**
 * The misconception a wrong move shows, read from the board:
 * - i07.m3: it takes a Chariot, Horse or Cannon worth at least the piece that takes it, less half a point, and loses all the same;
 * - i07.m1: the threat is stopped without a check, and the opponent still mates or wins material;
 * - i07.m2: the threat still works, and the move makes a threat of its own, which comes too late.
 */
export function misconceptionOf(p: Position, k: string, t: Threat, mate: 0 | 1 | 2): string | undefined {
  const m = mv(p, k);
  if (p.board[m.to] && STRONG.includes(p.board[m.to]!.type) && value(p, m.to) >= value(p, m.from) - 0.5) return 'i07.m3';
  if (gives(p, m)) return undefined;
  return !stillWorks(p, k, t, mate) ? 'i07.m1' : makesThreat(p, k) ? 'i07.m2' : undefined;
}
const WRONG: Record<string, string> = { 'i07.m1': 'i07.r.later', 'i07.m2': 'i07.r.slow', 'i07.m3': 'i07.r.trade' };
/** The reason a wrong row must show: its misconception, and whether the opponent then mates within two moves or wins material. */
export const wrongReason = (tag: string | undefined, mate: 0 | 1 | 2) =>
  tag ? `${WRONG[tag]}.${mate ? 'mate' : 'loses'}` : mate === 1 ? 'i05.r.mate' : mate === 2 ? 'i05.r.mate2' : 'i06.r.loses';

/** A complete table (of a decision or a line node) equals the rule, every reason is true, and every wrong move has its misconception. Returns the accepted moves. */
export function tableFollowsTheRule(id: string, p: Position, t: Threat, table: readonly MoveTableEntry[], classes: ReturnType<typeof classesOf>): string[] {
  expect(table.map((r) => r.move).sort()).toEqual([...classes.keys()].sort());
  for (const [k, { cls, mate }] of classes) {
    const row = table.find((x) => x.move === k)!;
    expect(row, `${id} ${k}`).toMatchObject({ class: cls, source: 'authored' });
    if (cls === 'target') {
      expect(CLAIM[row.reason!]?.(p, k, t), `${id} ${k} ${row.reason}`).toBe(true);
      expect(row.misconception, k).toBeUndefined();
      continue;
    }
    const tag = misconceptionOf(p, k, t, mate);
    expect([row.reason, row.misconception], `${id} ${k}`).toEqual([wrongReason(tag, mate), tag]);
  }
  const accepted = [...classes].filter(([, c]) => c.cls === 'target').map(([k]) => k);
  expect(accepted.length).toBeGreaterThan(0);
  expect(accepted.length * 3, `${id}: at most a third of the moves`).toBeLessThanOrEqual(classes.size);
  for (const k of accepted) if (gives(p, mv(p, k))) expect(settles(p, k), `${id} ${k}: holds only by checking for ever`).toBe(true);
  return accepted;
}
