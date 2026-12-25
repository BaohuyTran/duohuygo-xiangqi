// Unit i11 (S3.7.d, From opening to middlegame, both colours): structure, check forms, positions, lines, cards, choices and the two tasks. Tables:
// pilot-i11-lessons.test.ts, pilot-i11-pool.test.ts and pilot-i11-task.test.ts; texts: pilot-i11-texts.test.ts.
import { describe, expect, it } from 'vitest';
import { isGeneralAttacked, legalMoves, squareName, type Position } from '../engine';
import { assembleCheckForm } from '../assessment/checks';
import { expectedSelection, positionOf } from '../lessons/answers';
import { learnerNodeStats } from '../lessons/line';
import { accepted, after, gains, keeps, keyOf, texts } from './i08-test-lib';
import { BACK, LATE } from './i11-proofs';
import { ASK, attackers, badReplies, byId, guards, i11, lessonItems, nodesOf, openPoints, other, own, pool, spotsOf, tasks, typeAt } from './i11-test-lib';
import { allUnits } from './index';
import { nearDuplicate } from './near-duplicate';
import { normalKey } from './normalize';
import { poolFiles } from './pools';
import type { AssessmentItem, ChoiceExercise, DecisionExercise, Exercise, LearnExercise, LineExercise, LineNode, SelectSquaresExercise } from './types';

const lines = own.filter((e): e is LineExercise => e.type === 'line');
const choices = own.filter((e): e is ChoiceExercise => e.type === 'choice');
const at = (id: string): Position => positionOf(byId(id));
const pieces = (p: Position) => p.board.flatMap((x, i) => (x ? [{ ...x, s: squareName(i) }] : []));
const moves = (p: Position, from: string) => legalMoves(p).map(keyOf).filter((k) => k.startsWith(from));

describe('unit i11 (S3.7.d)', () => {
  it('follows 02 i11: four lessons, both colours, the Intermediate ladder, a card per misconception, PA and OD, a task at the end of the last two lessons', () => {
    expect(i11.track).toBe('intermediate');
    expect(i11.lessons.map((l) => l.id)).toEqual(['i11l1', 'i11l2', 'i11l3', 'i11l4']);
    expect(i11.lessons.map((l) => l.exercises.filter((e) => e.type === 'learn').length)).toEqual([2, 2, 2, 2]);
    expect(i11.lessons.map((l) => l.exercises.filter((e) => e.type !== 'learn').map((e) => [e.type, e.assist ?? 'TR'].join(' ')))).toEqual([
      ['choice G2', 'choice G2', 'decision G1', 'decision G1', 'decision G0'],
      ['choice G2', 'select-squares G2', 'decision G1', 'decision G1', 'decision G0'],
      ['line G2', 'choice G2', 'decision G1', 'decision G1', 'decision G0', 'play TR'],
      ['line G2', 'choice G2', 'decision G1', 'decision G1', 'decision G0', 'play TR'],
    ]);
    const cards = lessonItems.filter((e) => e.type === 'learn');
    expect(Object.fromEntries(cards.filter((e) => e.misconceptions?.length).map((e) => [e.id, e.misconceptions]))).toEqual({ 'i11l1-02': ['i11.m1'], 'i11l2-02': ['i11.m3'], 'i11l3-02': ['i11.m2'], 'i11l4-02': ['i11.m1'] });
    const practice = own.filter((e) => e.type !== 'learn');
    for (const e of own) expect(e, e.id).toMatchObject({ version: 1, source: { kind: 'authored' } });
    for (const e of practice) {
      expect(e.side, e.id).toBe(positionOf(e).turn);
      const lesson = (e as AssessmentItem).unit ? (e as AssessmentItem).objective : e.id!.slice(0, 5);
      expect(e.strand, e.id).toBe(lesson === 'i11l1' ? 'OD' : 'PA');
    }
    // the lesson as Red is played by Red, the lesson as Black by Black; the first two mix the colours
    for (const [lesson, side] of [['i11l3', 'red'], ['i11l4', 'black']]) for (const e of practice.filter((x) => x.id!.startsWith(lesson) || (x as { objective?: unknown }).objective === lesson)) expect(e.side, e.id).toBe(side);
    for (const lesson of ['i11l1', 'i11l2']) expect(new Set(practice.filter((x) => x.id!.startsWith(lesson)).map((e) => e.side)).size, lesson).toBe(2);
    // at least a third of the practice of the lessons and of the check is Black
    for (const list of [lessonItems.filter((e) => e.type !== 'learn'), pool]) expect(list.filter((e) => e.side === 'black').length * 3).toBeGreaterThanOrEqual(list.length);
    // approved together, never one by one
    expect(new Set(own.map((e) => e.status)).size).toBe(1);
    expect(['verified', 'reviewed']).toContain(own[0].status);
  });

  it('check pool: 16 items, four per lesson, G0, without help, all quiet, three critical decisions with a natural move that loses a piece', () => {
    expect(poolFiles['i11-check']).toMatchObject({ id: 'i11-check', kind: 'check', unit: 'i11', primaryStrand: 'PA' });
    expect(i11.lessons.map((l) => pool.filter((i) => i.objective === l.id).length)).toEqual([4, 4, 4, 4]);
    for (const i of pool) expect(i, i.id).toMatchObject({ unit: 'i11', assist: 'G0', nature: 'quiet' });
    expect(pool.filter((i) => 'hints' in i || 'highlight' in i || 'threat' in i)).toEqual([]);
    expect(pool.filter((i) => i.critical).map((i) => i.id)).toEqual(['i11-c02', 'i11-c03', 'i11-c11']);
    for (const i of pool.filter((x) => x.critical)) expect(keeps(positionOf(i), (i as DecisionExercise).feedback!.temptingAlternative.move, 4, 3), i.id).toBe(false);
    expect(pool.filter((i) => i.type === 'line').map((i) => i.id)).toEqual(['i11-c10', 'i11-c14']);
    // every item with a move asks for a job of the unit in its prompt; the predicate itself is never stored in a check item
    expect(pool.filter((i) => i.type === 'decision' && typeof (i as unknown as DecisionExercise).objective === 'object')).toEqual([]);
  });

  it('builds two forms of 8 (6 own + 2 interleaved) over 20 seeds: every objective, both colours, a critical item, nothing exposed', () => {
    const units = [...Array.from({ length: 10 }, (_, n) => `b${String(n + 1).padStart(2, '0')}`), ...Array.from({ length: 10 }, (_, n) => `i${String(n + 1).padStart(2, '0')}`)];
    const earlier = units.flatMap((u) => poolFiles[`${u}-check`].items as AssessmentItem[]);
    const base = { unit: 'i11', objectives: i11.lessons.map((l) => l.id), primaryStrand: 'PA' as const, poolId: 'i11-check', assessmentVersion: 1, own: pool, earlier };
    for (let start = 1; start <= 20; start++) {
      const exposed = new Set<string>();
      for (const attempt of [0, 1]) {
        const at = `seed ${start}, attempt ${attempt}`;
        const r = assembleCheckForm({ ...base, exposed, seed: start * 10 + attempt });
        expect(r.ok, at).toBe(true);
        if (!r.ok) continue;
        const mine = r.form.items.filter((i) => i.unit === 'i11');
        expect([r.form.items.length, mine.length, r.form.exposedCount], at).toEqual([8, 6, 0]);
        expect(new Set(mine.map((i) => i.objective)).size, at).toBe(4);
        expect(new Set(mine.map((i) => i.side)).size, at).toBe(2);
        expect(r.form.items.some((i) => i.critical), at).toBe(true);
        for (const i of r.form.items) exposed.add(i.id!);
      }
    }
  });

  it('no position repeats one of the course, inside the lines too; no check item is a near duplicate of any item, and the three lesson items near another unit ask something else', () => {
    const inside = (e: Exercise, id: string): { id: string; p: Position }[] => {
      const walk = (n: LineNode | undefined, p: Position, path: string[]): { id: string; p: Position }[] =>
        n?.kind !== 'learner' ? [] : [{ id: [id, ...path].join(' '), p }, ...Object.entries(n.next ?? {}).flatMap(([k, x]) => (x.kind === 'opponent' ? x.replies.flatMap((r) => walk(r.next, after(p, k, r.move), [...path, k, r.move])) : []))];
      const found = walk(e.type === 'line' ? e.root : e.type === 'play' ? e.tree : undefined, positionOf(e), []);
      return found.length ? found : [{ id, p: positionOf(e) }];
    };
    const items = allUnits.flatMap((u) => [...u.lessons.flatMap((l) => l.exercises.map((e, i) => ({ e, id: e.id ?? `${l.id}#${i}` }))), ...(u.pool ?? []).map((e) => ({ e, id: e.id! }))]);
    const pools = Object.values(poolFiles).flatMap((x) => (x.items as Exercise[]).map((e) => ({ e, id: e.id! })));
    const all = [...items, ...pools].flatMap(({ e, id }) => inside(e, id));
    expect(all.length).toBeGreaterThan(1200);
    const seen = new Map<string, string[]>();
    for (const x of all) seen.set(normalKey(x.p), [...(seen.get(normalKey(x.p)) ?? []), x.id]);
    expect([...seen.values()].filter((ids) => ids.length > 1 && ids.some((id) => id.startsWith('i11')))).toEqual([]);
    const checks = new Set(pool.map((i) => i.id!));
    const roots = all.filter((x) => !x.id.includes(' '));
    const ours = roots.filter((a) => a.id.startsWith('i11'));
    expect(ours).toHaveLength(own.length);
    const near = ours.flatMap((a) => roots.filter((b) => b.id !== a.id && (checks.has(a.id) || !b.id.startsWith('i11')) && nearDuplicate(a.p, b.p)).map((b) => ({ a, b })));
    // openings are alike: these start one piece away from an item of i08 or i09, which is a card or has the other side to move
    expect(near.map(({ a, b }) => `${a.id} ~ ${b.id}`).sort()).toEqual(['i11-g1 ~ i09-c09', 'i11-g2 ~ i08l2-04', 'i11l4-03 ~ i09l3-02']);
    for (const { a, b } of near) expect(a.p.turn !== b.p.turn || [...items, ...pools].find((x) => x.id === b.id)!.e.type === 'learn', `${a.id} ~ ${b.id}`).toBe(true);
  });

  it('i11-proofs.ts lists only moves of the unit: BACK accepted ones, LATE refused ones', () => {
    const rows = new Map<string, string>(own.flatMap(spotsOf).flatMap((s) => s.table.map((r) => [`${s.name} ${r.move}`, r.class] as const)));
    expect(BACK.filter((k) => !['target', 'sound'].includes(rows.get(k)!))).toEqual([]);
    expect(Object.keys(LATE).filter((k) => rows.get(k) !== 'error')).toEqual([]);
  });

  it('a right move that is a Soldier down for a while: in the lessons it has it back by the sixth ply, in the check another right move is never down', () => {
    const spots = own.filter((e) => e.type !== 'play').flatMap(spotsOf);
    const back = spots.flatMap((s) => accepted(s.table).filter((k) => BACK.includes(`${s.name} ${k}`)).map((k) => ({ s, k })));
    expect(back.map(({ s, k }) => `${s.name} ${k}`).sort()).toEqual(BACK.filter((k) => !k.startsWith('i11-g')).sort());
    for (const { s, k } of back) {
      if (s.id.startsWith('i11l')) expect(keeps(s.p, k, 6), `${s.name} ${k}`).toBe(true);
      else expect(accepted(s.table).filter((x) => !BACK.includes(`${s.name} ${x}`)), `${s.name} ${k}`).not.toEqual([]);
    }
  }, 120_000);

  it('every position comes from an opening: at least 28 pieces, nobody in check', () => {
    for (const e of own) {
      const p = positionOf(e);
      expect(pieces(p).length, e.id).toBeGreaterThanOrEqual(28);
      for (const c of ['red', 'black'] as const) expect(isGeneralAttacked(p.board, c), e.id).toBe(false);
    }
  });

  it('lines: each has two different replies, sound for the opponent and with no Soldier left to win; every node is selective', () => {
    expect(lines.map((l) => l.id)).toEqual(['i11l3-03', 'i11l4-03', 'i11-c10', 'i11-c14']);
    for (const l of lines) {
      const all = nodesOf(l.id!, l.root);
      const replies = all.flatMap(([, n]) => Object.values(n.next ?? {}).flatMap((x) => (x.kind === 'opponent' ? x.replies.map((r) => r.move) : [])));
      expect(new Set(replies).size, l.id).toBeGreaterThanOrEqual(2);
      for (const s of learnerNodeStats(l)) expect(s.selective, `${l.id} ${s.path.join(' ')}`).toBe(true);
      const nodes = new Map(all);
      expect(spotsOf(l).flatMap((s) => badReplies(s, nodes.get(s.name)!.next))).toEqual([]);
    }
  }, 120_000);
});

describe('i11 choices', () => {
  /** The text key of each option without a move, with `right` or the misconception that it shows. */
  const verdicts = (id: string) => Object.fromEntries((byId(id) as ChoiceExercise).options.map((o) => [o.text, o.correct ? 'right' : o.misconception]));
  it('about the checklist: the statement about the open points is the one on the board', () => {
    expect(openPoints(at('i11l1-03'), 'red')).toEqual(['horse b0']);
    // "One point remains because the Horse on file 8 is still at home"
    expect(verdicts('i11l1-03')).toEqual({ 'i11l1-03.a.t': 'right', 'i11l1-03.b.t': 'i11.m1', 'i11l1-03.c.t': 'i11.m2' });
    for (const id of ['i11l1-04', 'i11-c01']) {
      expect(openPoints(at(id), 'black'), id).toEqual([]);
      // "All three points are settled"
      expect(verdicts(id), id).toEqual({ [`${id}.a.t`]: 'right', [`${id}.b.t`]: 'i11.m2', [`${id}.c.t`]: 'i11.m1' });
      expect(texts[`${id}.a.t`].en, id).toMatch(/^All three points are settled/);
    }
    expect(texts['i11l1-03.a.t'].en).toMatch(/^One point remains because the Horse on file 8 /);
  });
  it('the decisions about the checklist have one open point', () => {
    for (const id of ['i11l1-05', 'i11l1-06', 'i11l1-07', 'i11-c02', 'i11-c03', 'i11-c04']) expect(openPoints(at(id), at(id).turn), id).toHaveLength(1);
  });
  it('about a target: the right piece is a Soldier without a guard that two pieces can attack; the wrong Soldier is guarded, the Chariot can move away', () => {
    /** Can `n` or more pieces of the side to move attack `s` after one safe move each? */
    const joiners = (id: string, s: string) => {
      const p = at(id);
      return new Set(pieces(p).filter((x) => x.color === p.turn).flatMap((x) => {
        return moves(p, x.s).some((k) => attackers(after(p, k), p.turn, s).includes(k.slice(3))) ? [x.s] : [];
      }));
    };
    for (const [id, soldier, guarded, chariot] of [['i11l2-03', 'c6', 'g5', 'h9'], ['i11-c05', 'g6', 'e6', 'b9']] as const) {
      const p = at(id);
      expect([typeAt(p, soldier), typeAt(p, guarded), typeAt(p, chariot)], id).toEqual(['soldier', 'soldier', 'chariot']);
      expect(guards(p, soldier), id).toEqual([]);
      expect(guards(p, guarded).length, id).toBeGreaterThanOrEqual(1);
      expect(joiners(id, soldier).size, `${id} ${soldier}`).toBeGreaterThanOrEqual(2);
      expect(moves({ ...p, turn: other(p.turn) }, chariot).length, id).toBeGreaterThanOrEqual(2);
      // the options name these three pieces, by the file numbers of Black, and the first is the right one
      expect(verdicts(id), id).toEqual({ [`${id}.a.t`]: 'right', [`${id}.b.t`]: 'i11.m1', [`${id}.c.t`]: 'i11.m3' });
      for (const [o, s, piece] of [['a', soldier, 'Soldier'], ['b', guarded, 'Soldier'], ['c', chariot, 'Chariot']] as const)
        expect(texts[`${id}.${o}.t`].en, `${id}.${o}`).toMatch(s[0] === 'e' ? new RegExp(`central ${piece}`) : new RegExp(`${piece} on file ${s.charCodeAt(0) - 96}`));
    }
  });
  it('i11l2-04: one Soldier of Black has no guard', () => {
    const e = byId('i11l2-04') as SelectSquaresExercise;
    const p = positionOf(e);
    expect(pieces(p).filter((x) => x.color === 'black' && x.type === 'soldier' && !guards(p, x.s).length).map((x) => x.s)).toEqual(['g6']);
    expect(expectedSelection(e).map(squareName)).toEqual(['g6']);
  });
  /** What a wrong option has to show for its misconception. */
  const SHOWS: Record<string, (p: Position, k: string) => boolean> = {
    // attacks at once: takes something or adds an attacker, and loses more
    'i11.m1': (p, k) => (!!typeAt(p, k.slice(3)) || ASK.second(p, k)) && !keeps(p, k, 4),
    // a normal move of this set-up that does not fit now: it loses something, or it brings no attacker
    'i11.m2': (p, k) => !keeps(p, k, 8) || !ASK.second(p, k),
  };
  it.each(choices.filter((e) => e.options.some((o) => o.move)).map((e) => [e.id!, e] as const))('%s: only the right option brings up a second attacker and holds at 8 plies', (_id, e) => {
    const p = positionOf(e);
    for (const o of e.options) {
      expect(ASK.second(p, o.move!) && keeps(p, o.move!, 8), o.move).toBe(o.correct);
      if (!o.correct) expect(SHOWS[o.misconception!](p, o.move!), `${o.move} ${o.misconception}`).toBe(true);
    }
  }, 120_000);
});

describe('i11 cards', () => {
  const card = (id: string) => {
    const e = byId(id) as LearnExercise;
    return { p: positionOf(e), marked: e.highlight as string[] };
  };
  const as = (p: Position, turn: Position['turn']): Position => ({ ...p, turn });
  it('i11l1-01: Red has settled the whole checklist; the marks are the Chariots, the Horses and the Advisor', () => {
    const { p, marked } = card('i11l1-01');
    expect(openPoints(p, 'red')).toEqual([]);
    expect(marked.map((s) => typeAt(p, s))).toEqual(['chariot', 'chariot', 'horse', 'horse', 'advisor']);
  });
  it('i11l1-02 (i11.m1): a Chariot is in its corner and the General is not covered; taking the central Soldier loses the Cannon or the Chariot to the Horse', () => {
    const { p, marked } = card('i11l1-02');
    expect(marked).toEqual(['a0', 'h6', 'e2', 'e6']);
    expect(openPoints(p, 'red')).toEqual(['chariot a0', 'general']);
    // a Cannon for a Soldier, or a Chariot for a Soldier
    for (const [k, lost] of [['e2-e6', 2], ['h6-e6', 8]] as const) {
      expect(keeps(p, k, 4, lost), k).toBe(false);
      expect(gains(after(p, k), 'c7-e6', 4, lost), k).toBe(true);
    }
  });
  it('i11l2-01: nothing guards the Soldier, the Horse jump attacks it and loses nothing', () => {
    const { p, marked } = card('i11l2-01');
    expect([marked, typeAt(p, 'c6')]).toEqual([['c6', 'c2', 'd4'], 'soldier']);
    expect(guards(p, 'c6')).toEqual([]);
    expect(attackers(after(p, 'c2-d4'), 'red', 'c6')).toEqual(['d4']);
    expect(keeps(p, 'c2-d4', 6)).toBe(true);
    // when the Horse has left the file, the Cannon can aim at it too
    expect(attackers(after(p, 'c2-d4', 'a6-a5', 'e2-c2'), 'red', 'c6')).toEqual(['c2', 'd4']);
  });
  it('i11l2-02 (i11.m3): the Horse attacks the Chariot, the Chariot moves away and attacks the Horse, and the Horse has to move again', () => {
    const { p, marked } = card('i11l2-02');
    expect([marked, typeAt(p, 'd5')]).toEqual([['d5', 'g2', 'f4'], 'chariot']);
    const q = after(p, 'g2-f4');
    expect(attackers(q, 'red', 'd5')).toEqual(['f4']);
    const r = after(q, 'd5-f5');
    expect(keeps(q, 'd5-f5', 6)).toBe(true);
    expect(attackers(r, 'red', 'f5')).toEqual([]);
    expect(attackers(r, 'black', 'f4')).toEqual(['f5']);
    // only a move of the Horse keeps everything
    expect([...new Set(legalMoves(r).map(keyOf).filter((k) => keeps(r, k, 4)).map((k) => k.slice(0, 2)))]).toEqual(['f4']);
  });
  it('i11l3-01: the Cannon attacks the central Soldier, two Horses guard it, and each of the two named moves adds an attacker and loses nothing', () => {
    const { p } = card('i11l3-01');
    expect([attackers(p, 'red', 'e6'), guards(p, 'e6')]).toEqual([['e2'], ['c7', 'g7']]);
    for (const k of ['d1-d6', 'c2-d4']) {
      expect(attackers(after(p, k), 'red', 'e6').length, k).toBe(2);
      expect(keeps(p, k, 6), k).toBe(true);
    }
  });
  it('i11l3-02 (i11.m2): the usual Horse jump loses the Horse to the Horse at the river; two other moves attack the same target', () => {
    const { p } = card('i11l3-02');
    expect(keeps(p, 'c2-d4', 6, 3)).toBe(false);
    expect(attackers(after(p, 'c2-d4'), 'black', 'd4')).toEqual(['f5']);
    for (const k of ['h0-h6', 'b2-b6']) {
      expect(attackers(after(p, k), 'red', 'e6').length, k).toBe(2);
      expect(keeps(p, k, 6), k).toBe(true);
    }
  });
  it('i11l4-01: the Horse at the river attacks two Soldiers, and each Cannon can join it against one of them', () => {
    const { p } = card('i11l4-01');
    for (const s of ['g3', 'e3']) expect(attackers(p, 'black', s), s).toEqual(['f5']);
    expect(attackers(after(as(p, 'black'), 'b7-b3'), 'black', 'g3')).toEqual(['b3', 'f5']);
    expect(attackers(after(as(p, 'black'), 'h7-h3'), 'black', 'e3')).toEqual(['f5', 'h3']);
    for (const k of ['b7-b3', 'h7-h3']) expect(keeps(as(p, 'black'), k, 6), k).toBe(true);
  });
  it('i11l4-02 (i11.m1): one attacker, two guards: the Horse takes and is taken; the Cannon can join, and the last Chariot is in its corner', () => {
    const { p } = card('i11l4-02');
    const b = as(p, 'black');
    expect([attackers(p, 'black', 'e3'), guards(p, 'e3')]).toEqual([['f5'], ['c2', 'g2']]);
    expect(keeps(b, 'f5-e3', 6, 3)).toBe(false);
    expect(attackers(after(b, 'h7-h3'), 'black', 'e3')).toEqual(['f5', 'h3']);
    expect(keeps(b, 'h7-h3', 6)).toBe(true);
    expect(openPoints(p, 'black')).toContain('chariot a9');
  });
});

describe('i11 practice games', () => {
  const replies = (n: LineNode | undefined) => (n?.kind === 'opponent' ? n.replies : []);
  it.each(tasks.map((t) => [t.id!, t] as const))('%s: scripted opening, then a partner; R6 + R3 + R1, L = 6; every node selective; two reference lines with different targets', (id, task) => {
    expect(task).toMatchObject({ task: 'opening', lineShare: 6, cap: 8, side: id === 'i11-g1' ? 'red' : 'black', rubrics: [{ rubric: 'R6', weight: 40 }, { rubric: 'R3', weight: 35 }, { rubric: 'R1', weight: 25 }], plan: { kind: 'attacks', min: 2 } });
    const stats = learnerNodeStats({ root: task.tree! });
    expect(stats.length).toBeGreaterThanOrEqual(12);
    for (const s of stats) expect(s.selective, s.path.join(' ')).toBe(true);
    // the two plans part at the first or second move, and each meets two different replies somewhere
    expect(task.reference!.map((line) => line.slice(0, 2).join(' '))[0]).not.toBe(task.reference!.map((line) => line.slice(0, 2).join(' '))[1]);
    expect(task.reference).toHaveLength(2);
    const ends = task.reference!.map((line) => {
      let node: LineNode = task.tree!;
      let p = positionOf(task);
      let two = 0;
      line.slice(0, 6).forEach((k, i) => {
        if (node.kind !== 'learner') throw new Error(`${line.slice(0, i)} leaves the tree`);
        expect(accepted(node.table), line.slice(0, i + 1).join(' ')).toContain(k);
        p = after(p, k);
        const next = replies(node.next?.[k]);
        if (next.length > 1) two++;
        if (i === 5) return;
        p = after(p, next[0].move);
        node = next[0].next;
      });
      expect(two, line.join(' ')).toBeGreaterThanOrEqual(1);
      // what two or more pieces attack after the six prepared moves
      return pieces(p).filter((x) => x.color !== task.side && x.type !== 'general' && attackers(p, task.side!, x.s).length >= 2).map((x) => x.s);
    });
    for (const e of ends) expect(e.length).toBeGreaterThanOrEqual(1);
    expect(ends[0].filter((s) => ends[1].includes(s))).toEqual([]);
    // the pieces that carry the two plans are different ones
    const movers = task.reference!.map((line) => new Set(line.slice(0, 3).map((k) => k.slice(0, 2))));
    expect([...movers[0]].filter((s) => movers[1].has(s)).length).toBeLessThanOrEqual(1);
  });
});
