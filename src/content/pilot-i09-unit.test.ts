// Unit i09 (S3.7.b, Screen Horses as Black): structure, check forms, positions, lines, the task, cards and choices. Tables: pilot-i09-lessons.test.ts,
// pilot-i09-pool.test.ts and pilot-i09-task.test.ts; texts: pilot-i09-texts.test.ts.
import { describe, expect, it } from 'vitest';
import { isGeneralAttacked, legalMoves, squareName, type Position } from '../engine';
import { assembleCheckForm } from '../assessment/checks';
import { positionOf } from '../lessons/answers';
import { learnerNodeStats } from '../lessons/line';
import { accepted, after, gains, keyOf, keeps, play } from './i08-test-lib';
import { badReplies, byId, i09, lessonItems, nodesOf, own, pool, spotsOf, task } from './i09-test-lib';
import { nearDuplicate } from './near-duplicate';
import { normalKey } from './normalize';
import { poolFiles } from './pools';
import type { AssessmentItem, ChoiceExercise, DecisionExercise, LineExercise, LineNode } from './types';

const lines = own.filter((e): e is LineExercise => e.type === 'line');
const choices = own.filter((e): e is ChoiceExercise => e.type === 'choice');
/** The pieces of the side to move that could take back on `s` (own pieces that guard it). */
const guards = (p: Position, s: string) => {
  const board = [...p.board];
  const at = board.findIndex((_, i) => squareName(i) === s);
  board[at] = { type: 'soldier', color: p.turn === 'red' ? 'black' : 'red' };
  return legalMoves({ ...p, board }).filter((m) => m.to === at).map((m) => squareName(m.from)).sort();
};
const black = (p: Position): Position => ({ ...p, turn: 'black' });
const red = (p: Position): Position => ({ ...p, turn: 'red' });
const moves = (p: Position) => legalMoves(p).map(keyOf);

describe('unit i09 (S3.7.b)', () => {
  it('follows 02 i09: four lessons, Black only, the Intermediate ladder, a card per misconception, OD and DE', () => {
    expect(i09.track).toBe('intermediate');
    expect(i09.lessons.map((l) => l.id)).toEqual(['i09l1', 'i09l2', 'i09l3', 'i09l4']);
    expect(i09.lessons.map((l) => l.exercises.filter((e) => e.type === 'learn').length)).toEqual([2, 2, 2, 2]);
    expect(i09.lessons.map((l) => l.exercises.filter((e) => e.type !== 'learn').map((e) => [e.type, e.assist ?? 'TR'].join(' ')))).toEqual([
      ['select-squares G2', 'choice G2', 'decision G1', 'decision G1', 'choice G0'],
      ['line G2', 'line G2', 'decision G1', 'decision G1', 'decision G0'],
      ['choice G2', 'line G2', 'decision G1', 'decision G1', 'decision G0'],
      ['line G2', 'decision G2', 'decision G1', 'line G1', 'decision G0', 'play TR'],
    ]);
    const cards = lessonItems.filter((e) => e.type === 'learn');
    expect(Object.fromEntries(cards.filter((e) => e.misconceptions?.length).map((e) => [e.id, e.misconceptions]))).toEqual({ 'i09l3-01': ['i09.m1'], 'i09l3-02': ['i09.m2'], 'i09l4-01': ['i09.m3'] });
    for (const e of own) {
      expect(e, e.id).toMatchObject({ side: 'black', version: 1, source: { kind: 'authored' } });
      expect(positionOf(e).turn === 'black' || e.type === 'learn', e.id).toBe(true);
      if (e.type !== 'learn') expect(e.strand, e.id).toBe(e.id!.startsWith('i09l3') || (e as { objective?: unknown }).objective === 'i09l3' ? 'DE' : 'OD');
    }
    // approved together, never one by one
    expect(new Set(own.map((e) => e.status)).size).toBe(1);
    expect(['verified', 'reviewed']).toContain(own[0].status);
  });

  it('check pool: 16 items, four per lesson, G0, no hints, three critical decisions with a natural move that loses a piece', () => {
    expect(poolFiles['i09-check']).toMatchObject({ id: 'i09-check', kind: 'check', unit: 'i09', primaryStrand: 'OD' });
    expect(i09.lessons.map((l) => pool.filter((i) => i.objective === l.id).length)).toEqual([4, 4, 4, 4]);
    for (const i of pool) expect(i, i.id).toMatchObject({ unit: 'i09', assist: 'G0' });
    expect(pool.filter((i) => 'hints' in i)).toEqual([]);
    expect(pool.filter((i) => i.critical).map((i) => i.id)).toEqual(['i09-c07', 'i09-c11', 'i09-c15']);
    for (const i of pool.filter((x) => x.critical)) expect(keeps(positionOf(i), (i as DecisionExercise).feedback!.temptingAlternative.move, 4, 3), i.id).toBe(false);
    expect(pool.filter((i) => i.type === 'line').map((i) => i.id)).toEqual(['i09-c05', 'i09-c09', 'i09-c14']);
    expect(own.filter((e) => e.type !== 'learn' && e.nature === 'tactic').map((e) => e.id)).toEqual(['i09-c04']);
  });

  it('builds two forms of 8 (6 own + 2 interleaved) over 20 seeds: every objective, a quarter quiet, a critical item, nothing exposed', () => {
    const units = [...Array.from({ length: 10 }, (_, n) => `b${String(n + 1).padStart(2, '0')}`), 'i01', 'i02', 'i03', 'i04', 'i05', 'i06', 'i07', 'i08'];
    const earlier = units.flatMap((u) => poolFiles[`${u}-check`].items as AssessmentItem[]);
    const base = { unit: 'i09', objectives: i09.lessons.map((l) => l.id), primaryStrand: 'OD' as const, poolId: 'i09-check', assessmentVersion: 1, own: pool, earlier };
    for (let start = 1; start <= 20; start++) {
      const exposed = new Set<string>();
      for (const attempt of [0, 1]) {
        const at = `seed ${start}, attempt ${attempt}`;
        const r = assembleCheckForm({ ...base, exposed, seed: start * 10 + attempt });
        expect(r.ok, at).toBe(true);
        if (!r.ok) continue;
        const mine = r.form.items.filter((i) => i.unit === 'i09');
        expect([r.form.items.length, mine.length, r.form.exposedCount], at).toEqual([8, 6, 0]);
        expect(new Set(mine.map((i) => i.objective)).size, at).toBe(4);
        expect(r.form.items.filter((i) => i.nature === 'quiet').length, at).toBeGreaterThanOrEqual(2);
        expect(r.form.items.some((i) => i.critical), at).toBe(true);
        for (const i of r.form.items) exposed.add(i.id!);
      }
    }
  });

  it('every position has at least 30 pieces, is different from all others of the unit, and nobody can be captured in check', () => {
    const seen = new Map<string, string>();
    for (const e of own) {
      const p = positionOf(e),
        k = normalKey(p);
      expect(seen.get(k), `${e.id} repeats ${seen.get(k)}`).toBeUndefined();
      seen.set(k, e.id!);
      expect(p.board.filter(Boolean).length, e.id).toBeGreaterThanOrEqual(30);
      expect(isGeneralAttacked(p.board, p.turn === 'red' ? 'black' : 'red'), e.id).toBe(false);
    }
  });

  it('a check decision never repeats a decision of a lesson: no later position of a line, or of another item, is asked again', () => {
    const seen = new Map<string, string>();
    for (const s of [...lessonItems, ...pool].filter((e) => e.type !== 'play').flatMap(spotsOf)) {
      const k = normalKey(s.p);
      expect(seen.get(k), `${s.name} repeats ${seen.get(k)}`).toBeUndefined();
      seen.set(k, s.name);
    }
    expect(pool.flatMap((a, i) => pool.slice(i + 1).filter((b) => nearDuplicate(positionOf(a), positionOf(b))).map((b) => `${a.id} ~ ${b.id}`))).toEqual([]);
  });

  it('lines: each has two different replies of Red (02 i09: deviations), sound for Red and with no Soldier left to win; every node is selective', () => {
    for (const l of lines) {
      const replies = Object.values(l.root.next!).flatMap((n) => (n.kind === 'opponent' ? [n.replies.length] : []));
      expect(replies, l.id).toEqual([2]);
      for (const s of learnerNodeStats(l)) expect(s.selective, `${l.id} ${s.path.join(' ')}`).toBe(true);
      const nodes = new Map(nodesOf(l.id!, l.root));
      expect(spotsOf(l).flatMap((s) => badReplies(s, nodes.get(s.name)!.next))).toEqual([]);
    }
  }, 120_000);
});

describe('i09 cards', () => {
  const card = (id: string) => positionOf(byId(id));
  it('i09l1-01: both Horses guard the central Soldier and the point in front of the General', () => {
    const p = card('i09l1-01');
    for (const s of ['e6', 'e8']) expect(guards(p, s), s).toEqual(expect.arrayContaining(['c7', 'g7']));
  });
  it('i09l1-02: the Soldier step gives the right Horse a way forward; the other Horse still has none', () => {
    const p = black(card('i09l1-02'));
    const forward = (from: string) => moves(p).filter((k) => k.startsWith(from) && Number(k[4]) < 7);
    expect(forward('g7').length).toBeGreaterThanOrEqual(1);
    expect(forward('c7')).toEqual([]);
  });
  it('i09l1-03: exactly the two Horses can take the Cannon', () => {
    const p = positionOf(byId('i09l1-03'));
    expect(moves(p).filter((k) => k.endsWith('e6'))).toEqual(expect.arrayContaining(['c7-e6', 'g7-e6']));
    expect(moves(p).filter((k) => k.endsWith('e6'))).toHaveLength(2);
  });
  it('i09l2-01: the Chariot stands on the file behind its own Cannon and guards it', () => expect(guards(black(card('i09l2-01')), 'h7')).toContain('h9'));
  it('i09l2-02: the two Elephants guard each other', () => {
    const p = black(card('i09l2-02'));
    expect(guards(p, 'e7')).toContain('c9');
  });
  it('i09l3-01 (i09.m1): the Cannon steps aside and the Chariot attacks the Chariot of Red, which can be taken or exchanged', () => {
    const p = card('i09l3-01');
    expect(moves(black(p))).toContain('h9-h6');
    expect(moves(black(play('h2-e2 h9-g7 h0-g2 i9-h9 i0-h0 b9-c7 b0-c2 g6-g5 h0-h6')))).not.toContain('h9-h6');
  });
  it('i09l3-02 (i09.m2): the Horse has crossed to the riverbank, and the other one still guards the centre', () => {
    const p = card('i09l3-02');
    expect(guards(black(p), 'e6')).toEqual(expect.arrayContaining(['c7']));
    expect(moves(black(p)).filter((k) => k.startsWith('f5') && Number(k[4]) < 5).length).toBeGreaterThanOrEqual(2);
  });
  it('i09l4-01 (i09.m3): with the Horse behind the Soldier C7+4 wins it; with the Horse at the edge C2+5 attacks a Horse, and the edge Horse the Cannon', () => {
    const p = card('i09l4-01');
    expect(guards(black(p), 'c6')).toEqual([]);
    const q = after(p, 'c2-c6', 'b7-b2');
    expect(moves(black(q))).toEqual(expect.arrayContaining(['a7-c6', 'b2-g2']));
    expect(keeps(p, 'c2-c6', 4)).toBe(false);
    expect(gains(play('h2-e2 h9-g7 h0-g2 i9-h9 i0-h0 g6-g5 b2-c2 b9-c7'), 'c2-c6', 6)).toBe(true);
  });
  it('i09l4-02: against the lifted Chariot the same set-up stands', () => {
    const p = card('i09l4-02');
    expect(guards(black(p), 'e6')).toEqual(expect.arrayContaining(['c7', 'g7']));
  });
});

describe('i09 choices and the task', () => {
  it('about a move: the right one keeps everything at 4 and 6 plies; every wrong one loses a Soldier or more at 4, 6 and 8 plies', () => {
    for (const e of choices.filter((x) => x.options.some((o) => o.move))) {
      const p = positionOf(e);
      for (const o of e.options) for (const depth of o.correct ? [4, 6] : [4, 6, 8]) expect(keeps(p, o.move!, depth), `${e.id} ${o.move} ${depth}`).toBe(o.correct);
    }
  }, 120_000);
  it('about the structure: two Horses (in i09-c01 one Horse) guard the central Soldier, and C5+4 loses the Cannon', () => {
    for (const [id, by] of [['i09l1-04', ['c7', 'g7']], ['i09-c01', ['c7']]] as const) {
      const p = positionOf(byId(id));
      expect(guards(p, 'e6'), id).toEqual(by);
      expect(keeps(red(p), 'e2-e6', 4, 2), id).toBe(false);
    }
  });
  it('i09-g1: scripted opening, then a partner; R6 + R1, L = 6; Red goes R1=2, P7+1 or R1+1 against the right side first; both reference orders stay on the tree against the main replies', () => {
    expect(task).toMatchObject({ task: 'opening', lineShare: 6, cap: 10, rubrics: [{ rubric: 'R6', weight: 50 }, { rubric: 'R1', weight: 50 }] });
    const root = task.tree!.next!;
    expect(Object.keys(root)).toEqual(['h9-g7', 'b9-c7']);
    const first = root['h9-g7'];
    const replies = (n: LineNode | undefined) => (n?.kind === 'opponent' ? n.replies : []);
    expect(replies(first).map((r) => r.move)).toEqual(['h0-g2', 'i0-i1']);
    const quiet = replies(first)[0].next;
    expect(quiet.kind === 'learner' && replies(quiet.next!['i9-h9']).map((r) => r.move)).toEqual(['i0-h0', 'c3-c4']);
    expect(replies(root['b9-c7']).map((r) => r.move)).toEqual(['b0-c2', 'c3-c4']);
    const stats = learnerNodeStats({ root: task.tree! });
    expect(stats.length).toBeGreaterThanOrEqual(20);
    for (const s of stats) expect(s.selective, s.path.join(' ')).toBe(true);
    expect(task.reference).toHaveLength(2);
    expect(task.reference![0][0]).not.toBe(task.reference![1][0]);
    for (const line of task.reference!) {
      let node: LineNode = task.tree!;
      line.forEach((k, i) => {
        if (node.kind !== 'learner') throw new Error(`${line.slice(0, i)} leaves the tree`);
        expect(accepted(node.table), line.slice(0, i + 1).join(' ')).toContain(k);
        const next = replies(node.next?.[k]);
        if (i + 1 < line.length) node = next[0].next;
      });
    }
  });
});
