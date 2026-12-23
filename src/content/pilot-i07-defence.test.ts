// The i07 defences (02 i07, DECISIONS D20): what is threatened, the class of every legal move, the reason of every accepted one as a claim about the
// board, and the misconception of every wrong one, all derived again from the rule. Run one item alone with `-t "i07-c05:"`.
import { describe, expect, it } from 'vitest';
import { isGeneralAttacked, legalMoves } from '../engine';
import { checkMove, positionOf } from '../lessons/answers';
import { gives } from './i04-patterns';
import { settles } from './i07-patterns';
import type { AssessmentItem, ChoiceExercise, DecisionExercise, MoveExercise } from './types';
import { own, pool, byId, lessonOf, keyOf, mv, punishers, classesOf, holdsLater, quietMove, isGeneralMove, threatened, CLAIM, misconceptionOf, tableFollowsTheRule } from './i07-test-lib';

/** What the opponent threatens in every defence: `mate1 <move>`, `mate2 <first move>` or `fork <captures> (<pieces>)`. */
const DEFEND: Record<string, string> = {
  'i07l1-02': 'mate1 g2-f2',
  'i07l1-03': 'mate1 b3-b9',
  'i07l1-04': 'mate1 i7-g8',
  'i07l1-06': 'mate2 d3-b2',
  'i07l2-02': 'mate1 d8-d9',
  'i07l2-03': 'mate1 g0-g1',
};
const DECISIONS: Record<string, string> = {
  'i07l1-07': 'mate2 h3-f2',
  'i07l1-08': 'mate1 b2-d2',
  'i07l1-09': 'mate2 b6-b9',
  'i07l2-05': 'mate1 i4-g3',
  'i07l2-06': 'fork g7-f9 g7-i8 e8-f9 e9-f9 (f9 i8)',
  'i07l2-08': 'mate1 h5-h9',
  'i07l3-03': 'fork f2-e1 d3-e1 d3-b2 (e1 b2)',
  'i07l3-06': 'mate1 h2-d2',
  'i07l3-08': 'mate1 i6-f6',
  'i07l4-02': 'mate1 h4-h8',
  'i07l4-03': 'mate1 c0-c1',
  'i07l4-05': 'mate1 c2-c0',
  'i07l4-07': 'mate1 b4-d4',
  'i07-p01': 'mate1 h8-h9',
  'i07-p02': 'fork d6-f7 d6-b7 (f7 b7)',
  'i07-p03': 'mate1 h4-h1',
  'i07-c01': 'mate1 c5-d5',
  'i07-c02': 'mate2 a9-a0',
  'i07-c03': 'mate2 g6-f6',
  'i07-c04': 'mate1 e4-d4',
  'i07-c06': 'mate1 e5-e9',
  'i07-c07': 'fork c5-d5 c5-c0 (d5 c0)',
  'i07-c08': 'mate1 a3-d3',
  'i07-c11': 'mate1 i5-f5',
  'i07-c12': 'fork c6-e5 c6-a7 c9-a7 (e5 a7)',
  'i07-c13': 'mate1 h5-h8',
  'i07-c15': 'mate1 f5-f9',
  'i07-c16': 'mate1 e4-f4',
};
const PICKS: Record<string, string> = {
  'i07l2-07': 'mate1 f6-g8',
  'i07l3-07': 'mate1 c6-c9',
  'i07l4-06': 'mate1 g7-g8',
  'i07-c05': 'mate1 c7-c8',
  'i07-c10': 'mate1 c6-d6',
  'i07-c14': 'mate1 g2-f2',
};
/** The accepted moves of the defences whose lesson is the exchange (i07l2) all exchange an attacker, but for these. */
const NO_EXCHANGE = { 'i07l2-07': 'h9-f9', 'i07-c05': 'b3-f3' };
/** Reasons of a move that answers with a threat or a check of its own (i07l3). */
const COUNTER = ['i05.r.check', 'i07.r.check', 'i07.r.counter'];

const isPool = (id: string) => pool.some((i) => i.id === id);

it('the defences of i07 are exactly these, besides the line and the practical task', () => {
  const ids = [...Object.keys(DEFEND), ...Object.keys(DECISIONS), ...Object.keys(PICKS)];
  expect(own.filter((e) => e.type !== 'learn' && e.strand === 'DE' && e.type !== 'line' && e.type !== 'play').map((e) => e.id).sort()).toEqual(ids.sort());
  for (const [type, list] of [['move', DEFEND], ['decision', DECISIONS], ['choice', PICKS]] as const) for (const id of Object.keys(list)) expect(byId(id).type, id).toBe(type);
});

/** Prompt, hint, arrow and feedback fields by assistance and family. */
function presentation(id: string, t: { kind: string; moves: string[] }) {
  const e = byId(id) as MoveExercise | DecisionExercise;
  const neutral = e.assist === 'G0';
  if (e.assist === 'G2') expect(`${e.threat!.from}-${e.threat!.to}`, 'the arrow').toBe(t.moves[0]);
  else expect(e.threat).toBeUndefined();
  if (neutral) return expect(e.prompt).toBe(`a03.n.${e.side}`);
  // the prompt says whether the threat is one move or two moves deep, a fork, or names the method of the lesson
  if (e.prompt === 'i07.p.one') expect(t.kind).toBe('mate1');
  if (e.prompt === 'i07.p.two') expect(t.kind).toBe('mate2');
  if (e.prompt === 'i07.p.fork') expect(t.kind).toBe('fork');
  expect(['one', 'two', 'trade', 'fork', 'counter', 'time', 'later'].map((x) => `i07.p.${x}`)).toContain(e.prompt);
}

describe('goal defend', () => {
  for (const [id, threat] of Object.entries(DEFEND))
    it(`${id}: the moves the judge accepts are exactly the sound ones`, () => {
      const e = byId(id) as MoveExercise,
        p = positionOf(e),
        t = threatened(p, threat, id === 'i07l1-02'); // there the check also wins the Chariot on c5
      presentation(id, t);
      expect(e.goal).toEqual({ kind: 'defend', depth: 2 });
      const stops = legalMoves(p).filter((m) => checkMove(e, m) === 'correct').map(keyOf);
      expect(stops).toContain(`${e.solution.from}-${e.solution.to}`);
      expect(stops.length * 3).toBeLessThanOrEqual(legalMoves(p).length);
      const classes = classesOf(id, p);
      for (const [k, { cls }] of classes) expect(cls === 'target', k).toBe(stops.includes(k));
      holdsLater(p, classes);
      for (const k of stops) if (gives(p, mv(p, k))) expect(settles(p, mv(p, k)), `${k}: holds only by checking for ever`).not.toBeNull();
      if (e.prompt === 'i07.p.trade') for (const k of stops) expect(CLAIM['i06.r.exchange'](p, k, t), k).toBe(true);
      expect(e.nature).toBe(stops.every((k) => quietMove(p, k)) ? 'quiet' : 'tactic');
      expect([e.misconceptions, e.explanation]).toEqual([[], `${id}.x`]);
      expect(!!e.feedback).toBe(e.assist !== 'G2');
      if (!e.feedback) return;
      const tempting = e.feedback.temptingAlternative.move;
      expect(classes.get(tempting)!.cls).toBe('error');
      expect(punishers(p, tempting).length).toBeGreaterThan(0);
    }, 120000);
});

describe('decisions', () => {
  for (const [id, threat] of Object.entries(DECISIONS))
    it(`${id}: the complete table follows the rule, and every reason is true`, () => {
      const e = byId(id) as DecisionExercise,
        p = positionOf(e),
        t = threatened(p, threat);
      presentation(id, t);
      expect(e.guard).toEqual({ h: 3 });
      const classes = classesOf(id, p);
      const accepted = tableFollowsTheRule(id, p, t, e.table, classes);
      holdsLater(p, classes);
      expect(e.alternatives).toBe(accepted.length === 1 ? false : undefined);
      expect(e.nature).toBe(accepted.every((k) => quietMove(p, k)) ? 'quiet' : 'tactic');
      expect(e.misconceptions).toEqual([...new Set(e.table.flatMap((r) => r.misconception ?? []))].sort());
      expect(e.explanation).toBe(isPool(id) ? undefined : `${id}.x`);
      if (e.hints) expect(accepted).toContain(e.hints.move);
      expect(!!e.hints).toBe(e.assist !== 'G0');
      // the lesson's idea is what the accepted moves do
      const reasons = accepted.map((k) => e.table.find((r) => r.move === k)!.reason!);
      if (lessonOf(e) === 'i07l2' || ['i07.p.trade', 'i07.p.fork'].includes(e.prompt)) expect([...new Set(reasons)]).toEqual(['i06.r.exchange']);
      if (lessonOf(e) === 'i07l3' && id !== 'i07l3-08') expect(reasons.every((r) => COUNTER.includes(r)), reasons.join()).toBe(true);
      expect(!!e.feedback).toBe(e.assist !== 'G2');
      if (!e.feedback) return;
      const tempting = e.feedback.temptingAlternative.move;
      expect(classes.get(tempting)!.cls).toBe('error');
      expect(punishers(p, tempting).length).toBeGreaterThan(0);
    }, 120000);
});

describe('choices', () => {
  for (const [id, threat] of Object.entries(PICKS))
    it(`${id}: one move holds; each wrong move shows its misconception`, () => {
      const e = byId(id) as ChoiceExercise,
        p = positionOf(e),
        t = threatened(p, threat);
      expect([e.assist, e.prompt]).toEqual(['G0', `i01.n.c.${e.side}`]);
      const classes = classesOf(id, p);
      const accepted = [...classes].filter(([, c]) => c.cls === 'target').map(([k]) => k);
      expect(accepted.length * 3).toBeLessThanOrEqual(classes.size);
      for (const k of accepted) if (gives(p, mv(p, k))) expect(settles(p, mv(p, k)), k).not.toBeNull();
      holdsLater(p, classes);
      expect(e.options.map((o) => o.id)).toEqual(['a', 'b', 'c', 'd']);
      const [right, ...wrong] = e.options;
      expect([right.correct, right.feedback, accepted.includes(right.move!)]).toEqual([true, `${id}.ok`, true]);
      for (const o of wrong) {
        const c = classes.get(o.move!)!;
        expect([o.correct, c.cls, o.feedback], o.move).toEqual([false, 'error', `${id}.${o.move!.replace('-', '')}`]);
        expect(o.misconception, o.move).toBe(misconceptionOf(p, o.move!, t, c.mate));
      }
      expect(new Set(e.options.map((o) => o.move)).size).toBe(4);
      expect(e.misconceptions).toEqual([...new Set(wrong.map((o) => o.misconception))].sort());
      expect(e.nature).toBe(accepted.every((k) => quietMove(p, k)) ? 'quiet' : 'tactic');
    }, 120000);
});

describe('what the lessons teach', () => {
  const items = [...Object.keys(DECISIONS), ...Object.keys(PICKS)];
  const rightOf = (id: string) => {
    const e = byId(id) as DecisionExercise | ChoiceExercise;
    return e.type === 'choice' ? e.options.filter((o) => o.correct).map((o) => o.move!) : e.table.filter((r) => r.class === 'target').map((r) => r.move);
  };
  it('exchange (i07l2): every item but two asks for an exchange of the attacker; the two others contrast it with a wrong trade (i07.m3)', () => {
    for (const id of items.filter((x) => lessonOf(byId(x)) === 'i07l2')) {
      const e = byId(id),
        p = positionOf(e);
      const exchange = rightOf(id).some((k) => p.board[mv(p, k).to]);
      expect(exchange || id in NO_EXCHANGE, id).toBe(true);
    }
    for (const id of Object.keys(NO_EXCHANGE)) expect((byId(id) as ChoiceExercise).misconceptions).toContain('i07.m3');
  });
  it('every misconception is offered in lessons and in the check pool', () => {
    for (const tag of ['i07.m1', 'i07.m2', 'i07.m3'])
      for (const where of [own.filter((e) => !isPool(e.id!)), pool]) expect(where.filter((e) => e.type !== 'learn' && e.misconceptions!.includes(tag)).length, tag).toBeGreaterThanOrEqual(2);
  });
  it('the learner is never in check in a defence: the threat has to be found on the board', () => {
    for (const id of [...items, ...Object.keys(DEFEND)]) expect(isGeneralAttacked(positionOf(byId(id)).board, positionOf(byId(id)).turn), id).toBe(false);
  });
  it('three check defences accept a General step and the others do not: moving the General is no general answer', () => {
    const some = (pool as AssessmentItem[]).filter((e) => e.type !== 'combination' && rightOf(e.id!).some((k) => isGeneralMove(positionOf(e), k)));
    expect(some.map((e) => e.id)).toEqual(['i07-c01', 'i07-c02', 'i07-c10']);
  });
});
