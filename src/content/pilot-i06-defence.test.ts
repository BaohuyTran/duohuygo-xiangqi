// Unit i06, lesson i06l5 and the ten critical check items: seeing a Horse or Chariot mate one move early and stopping it (02 i06,
// i06.m2). Every decision table is derived again from its rule (DECISIONS D19), and every reason shown for an accepted move is
// checked as a claim about the board. Run one item alone with `-t "i06-c05:"`.
import { describe, expect, it } from 'vitest';
import { hasForcedWin, isGeneralAttacked, legalMoves, type Position } from '../engine';
import { checkMove, positionOf } from '../lessons/answers';
import { flip } from './i04-patterns';
import { patternOf as cannonPattern } from './i05-patterns';
import { attackOf, checkersOf, matesIn1, patternsOf, type Pattern } from './i06-patterns';
import { someMoveGains } from './proof-search';
import type { ChoiceExercise, DecisionExercise, LearnExercise, MoveExercise } from './types';
import { own, byId, lessonOf, keyOf, after, punishers, classesOf, holdsLater, CLAIM, quietMove, isGeneralMove } from './i06-test-lib';

const DEFEND = ['i06l5-03', 'i06l5-04', 'i06l5-06'];
const DECISIONS = ['i06l5-07', 'i06l5-08', 'i06l5-09', 'i06l5-10', 'i06-c03', 'i06-c05', 'i06-c09', 'i06-c11', 'i06-c13', 'i06-c14', 'i06-c15', 'i06-c16'];
const ANSWERS = ['i06l5-05', 'i06-c06', 'i06-c12'];
/** The first move of the threatened mate, its length, and what the mate shows (i06l5-09 is a Horse behind Cannon of i05). */
const THREAT: Record<string, { move: string; in: 1 | 2; shows: Pattern | 'horse behind cannon' }> = {
  'i06l5-03': { move: 'a7-c8', in: 1, shows: 'trough' },
  'i06l5-04': { move: 'f5-d5', in: 1, shows: 'chariots' },
  'i06l5-06': { move: 'i3-d3', in: 1, shows: 'chariot-horse' },
  'i06l5-07': { move: 'h5-d5', in: 1, shows: 'general' },
  'i06l5-08': { move: 'a5-a9', in: 1, shows: 'chariots' },
  'i06l5-09': { move: 'f4-e6', in: 1, shows: 'horse behind cannon' },
  'i06l5-10': { move: 'd7-d9', in: 2, shows: 'chariots' },
  'i06-c03': { move: 'f6-g8', in: 1, shows: 'trough' },
  'i06-c05': { move: 'h8-h9', in: 1, shows: 'chariots' },
  'i06-c09': { move: 'e5-f7', in: 1, shows: 'chariot-horse' },
  'i06-c11': { move: 'e3-f3', in: 1, shows: 'general' },
  'i06-c13': { move: 'b6-c8', in: 2, shows: 'trough' },
  'i06-c14': { move: 'c4-f4', in: 2, shows: 'chariots' },
  'i06-c15': { move: 'f0-d0', in: 1, shows: 'chariot-horse' },
  'i06-c16': { move: 'h0-g2', in: 2, shows: 'chariot-horse' },
};

/** The learner is not in check and has nothing better than defending; the opponent threatens exactly this mate. */
function threatened(id: string, p: Position) {
  const { move, in: moves, shows } = THREAT[id];
  expect(isGeneralAttacked(p.board, p.turn)).toBe(false);
  expect(hasForcedWin(p, 1) || hasForcedWin(p, 2)).toBe(false);
  expect(someMoveGains(p, 4, 2)).toBe(false);
  const o = flip(p),
    ones = matesIn1(o);
  if (moves === 1) {
    expect(ones.map((m) => m.move)).toEqual([move]);
    const z = after(o, move);
    if (shows === 'horse behind cannon') expect(cannonPattern(z)).toBe('horse');
    else expect(patternsOf(z)).toContain(shows);
  } else {
    expect(ones).toEqual([]);
    expect(attackOf(o, shows as Pattern)?.first).toBe(move);
  }
}

it('the defending items of i06 are exactly these', () => {
  expect(own.filter((e) => e.type !== 'learn' && e.strand === 'DE').map((e) => e.id).sort()).toEqual([...DEFEND, ...DECISIONS, ...ANSWERS].sort());
  expect(own.filter((e) => e.type !== 'learn' && lessonOf(e) === 'i06l5').every((e) => e.type !== 'learn' && e.strand === 'DE')).toBe(true);
});

describe('i06l5 cards', () => {
  it('i06l5-01: a Trough Horse mate is threatened; a piece on the Horse’s leg stops it', () => {
    const p = positionOf(byId('i06l5-01') as LearnExercise),
      threat = matesIn1(flip(p));
    expect(threat.map((m) => m.move)).toEqual(['i9-g8']);
    expect(threat[0].patterns).toContain('trough');
    const classes = classesOf('i06l5-01', p);
    expect(classes.get('g9-h9')!.cls).toBe('target');
    holdsLater(p, classes);
    expect(CLAIM['i06.r.leg'](p, 'g9-h9', 'i9-g8')).toBe(true);
  }, 120000);
  it('i06l5-02 (i06.m2): every step of the General is mated or loses; the interposition and the even exchange hold', () => {
    const p = positionOf(byId('i06l5-02') as LearnExercise),
      threat = matesIn1(flip(p));
    expect(threat.map((m) => [m.move, m.patterns])).toEqual([['a7-a9', ['chariot-horse']]]);
    const classes = classesOf('i06l5-02', p);
    const steps = legalMoves(p).filter((m) => p.board[m.from]!.type === 'general').map(keyOf);
    expect(steps).toContain('d9-e9');
    for (const k of steps) expect(classes.get(k)!.cls, k).toBe('error');
    expect(classes.get('d9-e9')!.mate).toBe(1);
    for (const k of ['a9-c9', 'a9-a7']) expect(classes.get(k)!.cls, k).toBe('target');
    holdsLater(p, classes);
    expect(CLAIM['i06.r.exchange'](p, 'a9-a7', 'a7-a9')).toBe(true);
  }, 120000);
});

for (const id of DEFEND)
  it(`${id}: goal defend; every move that stops the mate is sound, no other move is`, () => {
    const e = byId(id) as MoveExercise,
      p = positionOf(e);
    threatened(id, p);
    expect(e.goal).toEqual(id === 'i06l5-04' ? { kind: 'defend', depth: 2 } : { kind: 'defend' });
    const stops = legalMoves(p).filter((m) => checkMove(e, m) === 'correct').map(keyOf);
    expect(stops).toContain(`${e.solution.from}-${e.solution.to}`);
    expect(stops.length * 3).toBeLessThanOrEqual(legalMoves(p).length);
    const classes = classesOf(id, p);
    for (const [k, { cls }] of classes) expect(cls === 'target', k).toBe(stops.includes(k));
    holdsLater(p, classes);
    expect(e.nature).toBe(stops.every((k) => quietMove(p, k)) ? 'quiet' : 'tactic');
    expect(e.prompt).toBe(`i06.p.stop.${{ trough: 'trough', chariots: 'pair', 'chariot-horse': 'team' }[THREAT[id].shows as 'trough']}`);
    if (e.feedback) expect(stops).not.toContain(e.feedback.temptingAlternative.move);
  }, 120000);

for (const id of DECISIONS)
  it(`${id}: the complete table follows the rule, and every reason is true`, () => {
    const e = byId(id) as DecisionExercise,
      p = positionOf(e);
    threatened(id, p);
    expect(e.guard).toEqual({ h: 3 });
    expect(e.table).toHaveLength(legalMoves(p).length);
    const classes = classesOf(id, p);
    const accepted = [...classes].filter(([, c]) => c.cls === 'target').map(([k]) => k);
    const stepHelps = accepted.some((k) => isGeneralMove(p, k));
    for (const [k, { cls, mate }] of classes) {
      const row = e.table.find((x) => x.move === k)!;
      expect(row, k).toMatchObject({ class: cls, source: 'authored' });
      if (cls === 'target') expect(CLAIM[row.reason!]?.(p, k, THREAT[id].move), `${k} ${row.reason}`).toBe(true);
      else expect(row.reason, k).toBe(mate === 1 ? 'i05.r.mate' : mate === 2 ? 'i05.r.mate2' : 'i06.r.loses');
      // i06.m2 is tagged only where moving the General never helps
      expect(row.misconception, k).toBe(cls === 'error' && isGeneralMove(p, k) && !stepHelps ? 'i06.m2' : undefined);
    }
    holdsLater(p, classes);
    expect(accepted.length).toBeGreaterThan(0);
    expect(accepted.length * 3).toBeLessThanOrEqual(legalMoves(p).length);
    expect(e.alternatives).toBe(accepted.length === 1 ? false : undefined);
    expect(e.nature).toBe(accepted.every((k) => quietMove(p, k)) ? 'quiet' : 'tactic');
    expect(e.misconceptions).toEqual(e.table.some((r) => r.misconception) ? ['i06.m2'] : []);
    if (e.assist === 'G1') expect([accepted.includes(e.hints!.move), e.table.find((r) => r.move === e.hints!.move)!.reason]).toEqual([true, 'i06.r.file']); // the hint shows the idea of the prompt
    else expect([e.hints, e.prompt]).toEqual([undefined, `a03.n.${e.side}`]);
    expect(accepted).not.toContain(e.feedback!.temptingAlternative.move);
    expect(punishers(p, e.feedback!.temptingAlternative.move).length).toBeGreaterThan(0);
    if (e.assist === 'TR') expect(p.board.filter(Boolean).length).toBeGreaterThanOrEqual(16); // the transfer item: a fuller board
  }, 120000);

for (const id of ANSWERS)
  it(`${id}: in check from a Horse or a Chariot; one answer holds, and it does not move the General (i06.m2)`, () => {
    const e = byId(id) as ChoiceExercise,
      p = positionOf(e);
    expect(checkersOf(p).map((s) => p.board[s]!.type)).toEqual([id === 'i06-c06' ? 'chariot' : 'horse']);
    const right = e.options.find((o) => o.correct)!.move!;
    const classes = classesOf(id, p);
    expect([...classes].filter(([, c]) => c.cls === 'target').map(([k]) => k)).toEqual([right]);
    holdsLater(p, classes);
    expect(isGeneralMove(p, right)).toBe(false);
    for (const [k, { cls }] of classes) if (isGeneralMove(p, k)) expect(cls, k).toBe('error');
    for (const o of e.options.filter((x) => !x.correct)) {
      expect(classes.get(o.move!)!.cls, o.move).toBe('error');
      expect(o.misconception, o.move).toBe(isGeneralMove(p, o.move!) ? 'i06.m2' : 'b08.m1');
    }
    expect(e.options.some((o) => o.misconception === 'i06.m2')).toBe(true);
    // at least one step of the General runs into mate at once
    expect(e.options.some((o) => !o.correct && classes.get(o.move!)!.mate === 1)).toBe(true);
  }, 120000);
