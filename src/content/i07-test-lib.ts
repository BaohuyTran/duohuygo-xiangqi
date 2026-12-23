// TEST-ONLY helpers shared by the i07 tests (unit i07, S3.6.c): pilot-i07, pilot-i07-defence, pilot-i07-line and pilot-i07-texts.
import { expect } from 'vitest';
import { forcedWinMoves, hasForcedWin, isGeneralAttacked, legalMoves, makeMove, type Position } from '../engine';
import { poolFiles } from './pools';
import { allUnits } from './index';
import { flip, gives, value } from './i04-patterns';
import { matesIn1 } from './i06-patterns';
import { factOf, settles, threatOf, type Threat } from './i07-patterns';
import { after, bal, classesOf, CLAIM as CLAIM06, comes, isGeneralMove, keyOf, mv } from './i06-test-lib';
import { moveScore, someMoveGains } from './proof-search';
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
 * The learner is not in check, has no forced mate within 2 and nothing that wins 2 points; the opponent threatens exactly `text`:
 * `mate1 <move>`, `mate2 <first move>` or `fork <captures> (<pieces>)`. Mates are read from the engine, forks from `threatOf`.
 * `wins`: the defence itself wins 2 points (one item).
 */
export function threatened(p: Position, text: string, wins = false): Threat {
  expect(isGeneralAttacked(p.board, p.turn)).toBe(false);
  expect(hasForcedWin(p, 1) || hasForcedWin(p, 2)).toBe(false);
  expect(someMoveGains(p, 4, 2)).toBe(wins);
  const o = flip(p),
    ones = matesIn1(o).map((m) => m.move);
  const [kind] = text.split(' ');
  if (kind === 'mate1' || kind === 'mate2') {
    const moves = kind === 'mate1' ? ones : forcedWinMoves(o, 2).map(keyOf);
    if (kind === 'mate2') expect(ones).toEqual([]);
    expect(`${kind} ${moves.join(' ')}`).toBe(text);
    return { kind, moves, targets: [] };
  }
  const t = threatOf(p)!;
  expect(`${t.kind} ${t.moves.join(' ')} (${t.targets.join(' ')})`).toBe(text);
  return t;
}

/** The threatened captures that are still possible after the learner's `k`, with the piece they take. */
const pending = (p: Position, k: string, t: Threat) => legalMoves(after(p, k)).filter((m) => t.moves.includes(keyOf(m)) && after(p, k).board[m.to]?.color === p.turn && m.to !== mv(p, k).to);

/** What each reason tells the learner about an accepted move, as a fact of the board (`t`: the threat). */
export const CLAIM: Record<string, (p: Position, k: string, t: Threat) => boolean> = {
  ...Object.fromEntries(Object.entries(CLAIM06).map(([reason, holds]) => [reason, (p: Position, k: string, t: Threat) => holds(p, k, t.moves[0])])),
  /** "You check first": a check, and the matter is settled without checking for ever. */
  'i05.r.check': (p, k) => gives(p, mv(p, k)) && settles(p, mv(p, k)) !== null,
  'i07.r.check': (p, k) => gives(p, mv(p, k)) && settles(p, mv(p, k)) !== null,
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

const STRONG = ['chariot', 'horse', 'cannon'];
/**
 * The misconception a wrong move shows, read from the board again:
 * - i07.m3: it takes a Chariot, Horse or Cannon worth at least as much as the piece that takes it, and loses all the same;
 * - i07.m2: the threat still works, and the move makes a threat of its own (a mate, or a win of 2 points), which comes too late;
 * - i07.m1: the threat is stopped without a check, and the opponent still mates or wins material.
 */
export function misconceptionOf(p: Position, k: string, t: Threat, mate: 0 | 1 | 2): string | undefined {
  const m = mv(p, k);
  if (p.board[m.to] && STRONG.includes(p.board[m.to]!.type) && value(p, m.to) >= value(p, m.from) - 0.5) return 'i07.m3';
  const f = factOf(p, { move: k, cls: 'error', mate, general: isGeneralMove(p, k) }, t);
  return f.own === 'check' ? undefined : f.stops ? 'i07.m1' : f.own ? 'i07.m2' : undefined;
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
  for (const k of accepted) if (gives(p, mv(p, k))) expect(settles(p, mv(p, k)), `${id} ${k}: holds only by checking for ever`).not.toBeNull();
  return accepted;
}
