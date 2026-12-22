// Unit i05, lesson i05l4 and the critical check items: seeing a Cannon mate one move early and stopping it (02 i05, i05.m2).
// Every decision table is re-derived from its rule (6-ply searches of every guard-passing move).
import { describe, expect, it } from 'vitest';
import { hasForcedWin, isGeneralAttacked, legalMoves, makeMove, materialBalance, moveScore, opposite, type Position } from '../engine';
import { checkMove, positionOf } from '../lessons/answers';
import { formatMove } from '../notation/format';
import { blockBecomesScreen, cannonChecks, matesIn1, methodOf } from './i05-patterns';
import { flip, gives } from './i04-patterns';
import type { ChoiceExercise, DecisionExercise, LearnExercise, MoveExercise } from './types';
import { own, byId, lessonOf, texts, languages, keyOf, mv, after, gain4, gainAt, guardOk, bestReplyKeys, notation } from './i05-test-lib';

const DEFEND = ['i05l4-03', 'i05l4-04', 'i05l4-05'];
const DECISIONS = ['i05l4-07', 'i05l4-08', 'i05l4-09', 'i05-c10', 'i05-c11', 'i05-c12', 'i05-c13', 'i05-c14', 'i05-c16'];
const CHOICES = ['i05l4-06', 'i05-c15'];
/** The pattern each item's opponent threatens. */
const THREAT: Record<string, string> = {
  'i05l4-03': 'double', 'i05l4-04': 'smothered', 'i05l4-05': 'horse', 'i05l4-07': 'double', 'i05l4-08': 'smothered', 'i05l4-09': 'smothered',
  'i05-c10': 'double', 'i05-c11': 'smothered', 'i05-c12': 'horse', 'i05-c13': 'double', 'i05-c14': 'horse', 'i05-c16': 'double',
};

/**
 * Table rule (as the i04 decisions, guard {h: 3}): error = the opponent mates within 2, or ≥ 1 is lost at 6 plies. A move that fails
 * the guard must also lose at 6 plies, else "you lose material" would be false (content review: a poisoned capture, attempt 1);
 * target = ≥ 0 at 4 and 6 plies and no reply wins ≥ 2 within 4 plies; anything else is dubious.
 */
function classOf(id: string, p: Position, k: string): { cls: 'target' | 'error' | 'dubious'; mate: number } {
  const q = after(p, k);
  const mate = hasForcedWin(q, 1) ? 1 : hasForcedWin(q, 2) ? 2 : 0;
  if (mate) return { cls: 'error', mate };
  const g4 = gain4(p, k),
    guard = guardOk(id, p, k);
  const g6 = gainAt(p, k, 6);
  if (!guard) expect(g6, `${id} ${k}: fails the guard but keeps the material`).toBeLessThanOrEqual(-1);
  if (g6 <= -1) return { cls: 'error', mate };
  const quiet = !legalMoves(q).some((r) => moveScore(q, r, 4) - materialBalance(q.board, q.turn) >= 2);
  return { cls: g4 >= 0 && g6 >= 0 && quiet ? 'target' : 'dubious', mate };
}

/** One threatened mate in one, by the item's pattern; the learner is not in check and has no quick win instead. */
function threatened(id: string, p: Position) {
  expect(isGeneralAttacked(p.board, p.turn)).toBe(false);
  const threats = matesIn1(flip(p));
  expect(threats.map((t) => t.pattern)).toEqual([THREAT[id]]);
  expect(hasForcedWin(p, 1) || hasForcedWin(p, 2)).toBe(false);
  return threats[0].move;
}
/** The text names the tempting move and what answers it: a mate in one when it allows one, else a best reply. */
function tempting(id: string, p: Position, t: { move: string; text: string }) {
  const q = after(p, t.move);
  const mates = matesIn1(q).map((m) => m.move);
  const answers = mates.length ? mates : bestReplyKeys(p, t.move).keys;
  for (const l of languages) {
    expect(texts[t.text][l], `${id} ${l}`).toContain(formatMove(mv(p, t.move), p, 'traditional', l));
    expect(answers.some((k) => texts[t.text][l].includes(formatMove(mv(q, k), q, 'traditional', l))), `${id} ${l} answer`).toBe(true);
  }
}
const quietMove = (p: Position, k: string) => !gives(p, mv(p, k)) && !p.board[mv(p, k).to];

it('the defending items of i05 are exactly these', () => {
  expect(own.filter((e) => e.type !== 'learn' && lessonOf(e) === 'i05l4' && e.strand === 'DE').map((e) => e.id).sort()).toEqual([...DEFEND, ...DECISIONS, ...CHOICES].sort());
});

describe('i05l4 cards', () => {
  it('i05l4-01: a Double Cannon is threatened; closing the file or stepping aside stops it', () => {
    const e = byId('i05l4-01') as LearnExercise,
      p = positionOf(e);
    expect(matesIn1(flip(p))).toEqual([{ move: 'a3-a9', pattern: 'double' }]);
    notation(flip(p), mv(flip(p), 'a3-a9'), e.text);
    notation(p, mv(p, 'b6-a6'), e.text);
    for (const k of ['b6-a6', 'e9-d9', 'e9-f9']) expect(classOf('i05l4-01', p, k).cls, k).toBe('target');
  }, 60000);
  it('i05l4-02 (i05.m2): the Advisor answers the check and becomes the screen of the second Cannon; the Chariot block holds', () => {
    const e = byId('i05l4-02') as LearnExercise,
      p = positionOf(e);
    expect(cannonChecks(p, 'red')).toHaveLength(1);
    expect(blockBecomesScreen(p, mv(p, 'e8-f9'))).toBe('g1-g9');
    notation(p, mv(p, 'e8-f9'), e.text);
    const q = after(p, 'e8-f9');
    notation(q, mv(q, 'g1-g9'), e.text);
    notation(p, mv(p, 'd4-e4'), e.text);
    expect(classOf('i05l4-02', p, 'd4-e4').cls).toBe('target');
  }, 60000);
});

for (const id of DEFEND)
  it(`${id}: goal defend; every move that stops the mate is sound, the text names the threat and the answer`, () => {
    const e = byId(id) as MoveExercise,
      p = positionOf(e);
    expect(e.goal).toEqual({ kind: 'defend' });
    const threat = threatened(id, p);
    const stops = legalMoves(p).filter((m) => checkMove(e, m) === 'correct').map(keyOf);
    expect(stops).toEqual(legalMoves(p).filter((m) => methodOf(p, m)).map(keyOf));
    expect(stops.length * 3).toBeLessThanOrEqual(legalMoves(p).length);
    for (const k of stops) expect(classOf(id, p, k).cls, k).toBe('target');
    expect(e.nature).toBe(stops.every((k) => quietMove(p, k)) ? 'quiet' : 'tactic');
    expect(e.prompt).toBe(`i05.p.stop.${THREAT[id]}`);
    notation(p, mv(p, `${e.solution.from}-${e.solution.to}`), e.explanation!);
    notation(flip(p), mv(flip(p), threat), e.explanation!);
    if (e.feedback) tempting(id, p, e.feedback.temptingAlternative);
  }, 60000);

for (const id of DECISIONS)
  it(`${id}: the complete table follows the rule, each accepted move is explained by how it stops the mate`, () => {
    const e = byId(id) as DecisionExercise,
      p = positionOf(e);
    threatened(id, p);
    expect(e.guard).toEqual({ h: 3 });
    const accepted: string[] = [];
    for (const m of legalMoves(p)) {
      const k = keyOf(m),
        row = e.table.find((x) => x.move === k)!,
        { cls, mate } = classOf(id, p, k);
      expect(row, k).toMatchObject({ class: cls, source: 'authored' });
      if (cls === 'target') accepted.push(k);
      const screen = mate === 1 && !!blockBecomesScreen(p, m);
      expect(row.misconception, k).toBe(screen ? 'i05.m2' : undefined);
      expect(row.reason, k).toBe(cls === 'target' ? `i05.r.${methodOf(p, m)}` : cls === 'dubious' ? 'i05.r.trade' : screen ? 'i05.r.screen' : mate === 1 ? 'i05.r.mate' : mate === 2 ? 'i05.r.mate2' : 'i05.r.loses');
    }
    expect(accepted.length).toBeGreaterThan(1);
    expect(accepted.length * 3).toBeLessThanOrEqual(legalMoves(p).length);
    expect(e.nature).toBe(accepted.every((k) => quietMove(p, k)) ? 'quiet' : 'tactic');
    if (e.hints) expect(accepted).toContain(e.hints.move);
    const t = e.feedback!.temptingAlternative;
    expect(accepted).not.toContain(t.move);
    tempting(id, p, t);
    if (id === 'i05l4-09') expect(p.board.filter(Boolean).length).toBeGreaterThanOrEqual(16); // the transfer item: a fuller board
  }, 240000);

for (const id of CHOICES)
  it(`${id}: in check from a Cannon; the right answer holds, a block supplies the screen of a mate (i05.m2), the third loses material`, () => {
    const e = byId(id) as ChoiceExercise,
      p = positionOf(e);
    expect(isGeneralAttacked(p.board, p.turn)).toBe(true);
    expect(cannonChecks(p, opposite(p.turn)).length).toBeGreaterThan(0);
    expect(e.options).toHaveLength(3);
    const right = e.options.find((o) => o.correct)!;
    expect(classOf(id, p, right.move!).cls).toBe('target');
    notation(p, mv(p, right.move!), right.feedback);
    const block = e.options.find((o) => o.misconception === 'i05.m2')!;
    const mate = blockBecomesScreen(p, mv(p, block.move!))!;
    expect(mate).toBeTruthy();
    const q = makeMove(p, mv(p, block.move!));
    notation(q, mv(q, mate), block.feedback);
    const other = e.options.find((o) => o.misconception === 'b08.m1')!;
    expect(classOf(id, p, other.move!)).toEqual({ cls: 'error', mate: 0 });
    expect(gain4(p, other.move!)).toBeLessThanOrEqual(-2);
    const z = after(p, other.move!);
    for (const l of languages) expect(bestReplyKeys(p, other.move!).keys.some((k) => texts[other.feedback][l].includes(formatMove(mv(z, k), z, 'traditional', l))), l).toBe(true);
  }, 60000);
