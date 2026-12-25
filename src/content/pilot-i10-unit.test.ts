// Unit i10 (S3.7.c, elementary endgames): structure, check forms, positions, combinations, choices, the line, the task and what the cards show. Tables:
// pilot-i10-lessons.test.ts and pilot-i10-pool.test.ts; texts: pilot-i10-texts.test.ts; the endgame tables themselves: endgame-table.test.ts.
import { describe, expect, it } from 'vitest';
import { gameStatus, legalMoves, squareName, toFen, type Position } from '../engine';
import { assembleCheckForm } from '../assessment/checks';
import { expectedSelection, positionOf } from '../lessons/answers';
import { flightPoints } from '../lessons/flight';
import { contradictions } from './endgame-table';
import { i10, after, byId, captures, fastest, flights, isCheck, keyOf, lessonItems, mv, own, pool, resultsOf, tables, task, typeOf } from './i10-test-lib';
import { position } from './i10-endgames';
import { allUnits } from './index';
import { nearDuplicate } from './near-duplicate';
import { normalKey } from './normalize';
import { poolFiles } from './pools';
import type { AssessmentItem, ChoiceExercise, CombinationExercise, DecisionExercise, Exercise, LineExercise, SelectSquaresExercise } from './types';

const combos = own.filter((e): e is CombinationExercise => e.type === 'combination');
const choices = own.filter((e): e is ChoiceExercise => e.type === 'choice');
const moves = (p: Position) => legalMoves(p).map(keyOf).sort();
const names = (p: Position, color: 'red' | 'black') => flightPoints(p, color).map(squareName);
const status = (p: Position) => gameStatus(p).kind;
const steps = (e: CombinationExercise) => e.solution.map((s) => `${s.from}-${s.to}`);

describe('unit i10 (S3.7.c)', () => {
  it('follows 02 i10: four lessons, the Intermediate ladder, a card per misconception, both colours, winning and holding, DE and PA', () => {
    expect(i10.track).toBe('intermediate');
    expect(i10.lessons.map((l) => l.id)).toEqual(['i10l1', 'i10l2', 'i10l3', 'i10l4']);
    expect(i10.lessons.map((l) => l.exercises.filter((e) => e.type === 'learn').length)).toEqual([3, 2, 2, 2]);
    expect(i10.lessons.map((l) => l.exercises.filter((e) => e.type !== 'learn').map((e) => [e.type, e.assist ?? 'TR'].join(' ')))).toEqual([
      ['select-squares G2', 'combination G2', 'decision G2', 'combination G1', 'decision G1', 'combination G0', 'decision G0'],
      ['combination G2', 'combination G2', 'line G1', 'decision G1', 'decision G0', 'combination G0'],
      ['combination G2', 'combination G2', 'combination G1', 'choice G1', 'combination G0', 'combination G0'],
      ['decision G2', 'decision G2', 'choice G1', 'combination G1', 'decision G0', 'combination G0', 'play TR'],
    ]);
    const cards = lessonItems.filter((e) => e.type === 'learn');
    expect(Object.fromEntries(cards.filter((e) => e.misconceptions?.length).map((e) => [e.id, e.misconceptions]))).toEqual({ 'i10l1-01': ['i10.m1'], 'i10l1-10': ['i10.m1'], 'i10l2-02': ['i10.m3'], 'i10l4-01': ['i10.m2'] });
    const practice = own.filter((e) => e.type !== 'learn');
    for (const e of practice) {
      expect(e.side, e.id).toBe(positionOf(e).turn);
      expect(['DE', 'PA'], e.id).toContain(e.strand);
    }
    // at least a third of the practice of the lessons and of the check is Black
    for (const list of [lessonItems.filter((e) => e.type !== 'learn'), pool]) expect(list.filter((e) => e.side === 'black').length * 3).toBeGreaterThanOrEqual(list.length);
    // holding positions, in both colours
    const holds = practice.filter((e) => e.type === 'decision' && [...resultsOf(positionOf(e)).values()].every((n) => n <= 0));
    expect(holds.map((e) => `${e.id} ${e.side}`)).toEqual(['i10l1-09 black', 'i10l2-07 red', 'i10-c02 black', 'i10-c06 red']);
    // approved together, never one by one
    expect(new Set(own.map((e) => e.status)).size).toBe(1);
    expect(['verified', 'reviewed']).toContain(own[0].status);
  });

  it('every position is the one its seed names, with at most five pieces', () => {
    for (const e of own) {
      expect(e.source, e.id).toMatchObject({ kind: 'generated', generator: 'i10-endgames', generatorVersion: '1' });
      const p = positionOf(e);
      const q = position((e.source as { seed: string }).seed);
      expect([p.turn, p.board], e.id).toEqual([q.turn, q.board]);
      expect(p.board.filter(Boolean).length, e.id).toBeLessThanOrEqual(5);
    }
  });

  it('the endgame tables behind all answers: results follow from the results after the moves (a sample; `generate-i10.ts prove` checks every position)', () => {
    expect([tables().length, tables().reduce((n, t) => n + t.size, 0)]).toEqual([12, 1_208_558]);
    for (const t of tables()) expect(contradictions(t, 40).map(toFen)).toEqual([]);
  }, 120_000);

  it('check pool: 16 items, four per lesson, G0, without help, a quarter or more quiet, three critical items where the natural move throws the game away', () => {
    expect(poolFiles['i10-check']).toMatchObject({ id: 'i10-check', kind: 'check', unit: 'i10', primaryStrand: 'DE' });
    expect(i10.lessons.map((l) => pool.filter((i) => i.objective === l.id).length)).toEqual([4, 4, 4, 4]);
    for (const i of pool) expect(i, i.id).toMatchObject({ unit: 'i10', assist: 'G0' });
    expect(pool.filter((i) => 'hints' in i || 'explanation' in i || 'flightPoints' in i || 'threat' in i)).toEqual([]);
    // right or wrong, nothing between: every move of a pool table does what is asked or gives the result away
    expect(pool.flatMap((i) => (i.type === 'decision' ? i.table.map((r) => r.class) : [])).filter((c) => c !== 'target' && c !== 'error')).toEqual([]);
    expect(pool.filter((i) => i.nature === 'quiet').length).toBeGreaterThanOrEqual(4);
    expect(pool.filter((i) => i.critical).map((i) => i.id)).toEqual(['i10-c06', 'i10-c09', 'i10-c12']);
    // c06: the Advisor steps between and Black mates at once; c09, c12: the Chariot is attacked, and every wrong option loses it
    expect(resultsOf(positionOf(byId('i10-c06'))).get('f0-e1')).toBe(-1);
    for (const id of ['i10-c09', 'i10-c12']) {
      const e = byId(id) as ChoiceExercise;
      const p = positionOf(e);
      for (const o of e.options.filter((x) => !x.correct)) {
        const q = after(p, o.move!);
        const takesChariot = (r: string) => q.board[mv(q, r).to]?.type === 'chariot';
        expect([...resultsOf(q)].some(([r, n]) => n === 0 && takesChariot(r)), `${id} ${o.move}`).toBe(true);
      }
    }
  });

  it('builds two forms of 8 (6 own + 2 interleaved) over 20 seeds: every objective, a quarter quiet, a critical item, nothing exposed', () => {
    const units = [...Array.from({ length: 10 }, (_, n) => `b${String(n + 1).padStart(2, '0')}`), ...Array.from({ length: 9 }, (_, n) => `i0${n + 1}`)];
    const earlier = units.flatMap((u) => poolFiles[`${u}-check`].items as AssessmentItem[]);
    const base = { unit: 'i10', objectives: i10.lessons.map((l) => l.id), primaryStrand: 'DE' as const, poolId: 'i10-check', assessmentVersion: 1, own: pool, earlier };
    for (let start = 1; start <= 20; start++) {
      const exposed = new Set<string>();
      for (const attempt of [0, 1]) {
        const at = `seed ${start}, attempt ${attempt}`;
        const r = assembleCheckForm({ ...base, exposed, seed: start * 10 + attempt });
        expect(r.ok, at).toBe(true);
        if (!r.ok) continue;
        const mine = r.form.items.filter((i) => i.unit === 'i10');
        expect([r.form.items.length, mine.length, r.form.exposedCount], at).toEqual([8, 6, 0]);
        expect(new Set(mine.map((i) => i.objective)).size, at).toBe(4);
        expect(r.form.items.filter((i) => i.nature === 'quiet').length, at).toBeGreaterThanOrEqual(2);
        expect(r.form.items.some((i) => i.critical), at).toBe(true);
        for (const i of r.form.items) exposed.add(i.id!);
      }
    }
  });

  it('no position repeats one of the course, and no check item is a near duplicate of any', () => {
    const items = allUnits.flatMap((u) => [...u.lessons.flatMap((l) => l.exercises.map((e, i) => ({ e, id: e.id ?? `${l.id}#${i}` }))), ...(u.pool ?? []).map((e) => ({ e, id: e.id! }))]);
    const pools = Object.values(poolFiles).flatMap((x) => (x.items as Exercise[]).map((e) => ({ e, id: e.id! })));
    const all = [...items, ...pools].map(({ e, id }) => ({ id, p: positionOf(e) }));
    expect(all.length).toBeGreaterThan(1100);
    const seen = new Map<string, string[]>();
    for (const x of all) seen.set(normalKey(x.p), [...(seen.get(normalKey(x.p)) ?? []), x.id]);
    expect([...seen.values()].filter((ids) => ids.length > 1 && ids.some((id) => id.startsWith('i10')))).toEqual([]);
    const checks = new Set(pool.map((i) => i.id!));
    expect(all.filter((a) => checks.has(a.id)).flatMap((a) => all.filter((b) => b.id !== a.id && nearDuplicate(a.p, b.p)).map((b) => `${a.id} ~ ${b.id}`))).toEqual([]);
  });

  it('guided items mark the points of the enemy General (02 i10); later items do not', () => {
    expect(own.filter((e) => e.flightPoints).map((e) => e.id)).toEqual(['i10l1-04', 'i10l2-03', 'i10l2-04', 'i10l3-03', 'i10l3-04', 'i10l4-03', 'i10l4-04']);
    expect(own.filter((e) => e.assist === 'G2' && e.type === 'combination' && !e.flightPoints)).toEqual([]);
  });
});

describe('i10 combinations', () => {
  it.each(combos.map((e) => [e.id!, e] as const))('%s: one first move wins in the number of moves asked, the line is the fastest win against the longest defence', (_id, e) => {
    let p = positionOf(e);
    expect(fastest(p)).toBe(e.moves);
    expect([...resultsOf(p)].filter(([, n]) => n > 0 && n <= e.moves).map(([k]) => k)).toEqual([steps(e)[0]]);
    steps(e).forEach((k, i) => {
      const all = resultsOf(p);
      if (i % 2 === 0) expect(all.get(k), k).toBe(fastest(p));
      else expect(all.get(k), k).toBe(Math.min(...all.values()));
      p = after(p, k);
    });
    expect(steps(e)).toHaveLength(e.moves * 2 - 1);
    expect(status(p)).toBe(e.ending ?? 'checkmate');
    // the refused move that looks best gives the win away, or takes longer (only i10-c11)
    if (e.feedback) {
      const n = resultsOf(positionOf(e)).get(e.feedback.temptingAlternative.move)!;
      expect(n).toBe(e.id === 'i10-c11' ? 3 : 0);
    }
  });
  it('12 of the 18 have first moves that win later: wrong answers, because the prompt gives the number of moves (D23 no. 6)', () => {
    const later = combos.filter((e) => [...resultsOf(positionOf(e)).values()].some((n) => n > e.moves));
    expect([later.length, combos.length]).toEqual([12, 18]);
    expect(later.filter((e) => e.prompt.startsWith('a03.n.'))).toEqual([]);
  });
  it('a check item gives the number of moves only where it refuses a slower win before the last move (03 §4.2, D23 no. 6)', () => {
    const refusesSlower = (p: Position, left: number): boolean => {
      const wins = [...resultsOf(p)].filter(([, n]) => n > 0);
      return left > 1 && (wins.some(([, n]) => n > left) || wins.some(([k]) => moves(after(p, k)).some((r) => refusesSlower(after(p, k, r), left - 1))));
    };
    const checks = combos.filter((e) => pool.some((i) => i.id === e.id));
    expect(checks.map((e) => [e.id, e.prompt])).toEqual(checks.map((e) => [e.id, refusesSlower(positionOf(e), e.moves) ? `i10.n.win${e.moves}.${e.side}` : `a03.n.${e.side}`]));
    expect(checks.map((e) => `${e.id} ${e.prompt.slice(0, 3)}`)).toEqual(['i10-c03 a03', 'i10-c07 a03', 'i10-c10 i10', 'i10-c11 i10', 'i10-c16 i10']);
  });
  it('most end without a legal move and without check, some in checkmate; two items show that a check can be right', () => {
    expect(combos.filter((e) => e.ending).length).toBe(12);
    expect(combos.filter((e) => !e.ending).map((e) => e.id)).toEqual(['i10l3-03', 'i10l3-04', 'i10l3-08', 'i10l4-06', 'i10-c10', 'i10-c11']);
    const p = positionOf(byId('i10l4-08'));
    expect(isCheck(p, 'f7-e7')).toBe(true);
    const c14 = positionOf(byId('i10-c14'));
    expect((byId('i10-c14') as DecisionExercise).table.filter((r) => r.class === 'target').every((r) => isCheck(c14, r.move))).toBe(true);
  });
});

describe('i10 choices, the line and the task', () => {
  /** What a wrong option has to show for its misconception. */
  const SHOWS: Record<string, (p: Position, k: string) => boolean> = {
    'i10.m1': (p, k) => typeOf(p, k) !== 'general' && !isCheck(p, k),
    'i10.m2': isCheck,
    'i10.m3': (p, k) => typeOf(p, k) === 'soldier' && k[1] === '8' && k[4] === '9',
    'b07.m1': captures,
    // a quiet move that looks like a preparation and still leaves the General a way out
    'i06.m3': (p, k) => !isCheck(p, k) && !captures(p, k) && flights(p, k) > 0,
    // plays the own plan and leaves the attacked Chariot
    'b08.m1': (p, k) => typeOf(p, k) === 'general' && [...resultsOf(after(p, k))].some(([r, n]) => n === 0 && captures(after(p, k), r)),
  };
  it.each(choices.map((e) => [e.id!, e] as const))('%s: one option is best', (id, e) => {
    const p = positionOf(e);
    const all = resultsOf(p);
    const right = e.options.find((o) => o.correct)!;
    expect([...all].filter(([, n]) => n === fastest(p)).map(([k]) => k)).toEqual([right.move]);
    for (const o of e.options.filter((x) => !x.correct)) {
      // i10l3-06 asks which of four winning moves wins in two
      if (id === 'i10l3-06') expect(all.get(o.move!), o.move).toBeGreaterThan(2);
      else expect(all.get(o.move!), o.move).toBe(0);
      expect(SHOWS[o.misconception!](p, o.move!), `${o.move} ${o.misconception}`).toBe(true);
    }
    if (id === 'i10l3-06') expect(fastest(p)).toBe(2);
  });
  it('i10-c15 asks for the points, not for a hanging piece: only the right move leaves none, and no wrong option loses a Soldier', () => {
    const e = byId('i10-c15') as ChoiceExercise;
    const p = positionOf(e);
    expect(e.options.map((o) => [o.move, flights(p, o.move!)])).toEqual([['f8-e8', 0], ['b9-c9', 2], ['f8-f9', 1], ['f2-e2', 1]]);
    for (const o of e.options) expect(moves(after(p, o.move!)).filter((r) => captures(after(p, o.move!), r)), o.move).toEqual([]);
  });

  it('i10l1-03: the points of the Black General are the ones in front and behind', () => {
    const e = byId('i10l1-03') as SelectSquaresExercise;
    expect(expectedSelection(e).map(squareName).sort()).toEqual(['e7', 'e9']);
  });

  it('i10l2-05: four moves win, both replies of the General are in the tree', () => {
    const e = byId('i10l2-05') as LineExercise;
    expect(fastest(positionOf(e))).toBe(4);
    const first = e.root.next!['b7-c7'];
    expect(first.kind === 'opponent' && first.replies.map((r) => r.move).sort()).toEqual(moves(after(positionOf(e), 'b7-c7')));
  });

  it('i10-g1: a convert task from a verified threat, R4 90 + R1 10, twelve moves for a win in five; both reference lines win, by different plans', () => {
    expect(task).toMatchObject({ task: 'convert', cap: 12, measured: true, rubrics: [{ rubric: 'R4', weight: 90 }, { rubric: 'R1', weight: 10 }] });
    const p = positionOf(task);
    expect(fastest(p)).toBe(5);
    expect(moves({ ...p, turn: 'black' })).toContain('c5-a7');
    expect(task.reference).toHaveLength(2);
    for (const line of task.reference!) {
      let node = task.tree!;
      let q = p;
      line.forEach((k, i) => {
        expect(resultsOf(q).get(k), k).toBe(5 - i);
        const next = node.next![k];
        q = after(q, k);
        if (next.kind !== 'opponent') return expect([next.kind, legalMoves(q).length]).toEqual(['leaf', 0]);
        q = after(q, next.replies[0].move);
        node = next.replies[0].next as typeof node;
      });
      expect(legalMoves(q)).toEqual([]);
    }
    // the plans part at the second move, and the Chariot finishes on another file (03 §5.2)
    expect(task.reference!.map((l) => l[1])).toEqual(['i7-c7', 'i7-i5']);
    expect(task.reference!.map((l) => l.at(-1)![3])).toEqual(['f', 'd']);
  });
});

describe('i10 cards', () => {
  const card = (id: string) => {
    const e = byId(id) as Extract<Exercise, { type: 'learn' }>;
    return { p: positionOf(e), marked: e.highlight as string[] };
  };
  const without = (p: Position, s: string): Position => ({ ...p, board: p.board.map((x, i) => (squareName(i) === s ? null : x)) });
  /** Moves the General of `color` to `s`. */
  const general = (p: Position, color: 'red' | 'black', s: string): Position => ({
    ...p,
    board: p.board.map((x, i) => (squareName(i) === s ? { type: 'general', color } : x?.type === 'general' && x.color === color ? null : x)),
  });

  it('i10l1-01 (i10.m1): the General takes the middle file, the Soldier the point in front; the only move is back, and P6+1 ends the game', () => {
    const { p, marked } = card('i10l1-01');
    expect(marked).toEqual(['e7', 'e8', 'e9']);
    expect(names(p, 'black')).toEqual(['d9']);
    expect(moves(p)).toEqual(['d8-d9']);
    // with the General elsewhere the point beside is free; without the Soldier the one in front
    expect(names(general(p, 'red', 'f1'), 'black')).toContain('e8');
    expect(names(without(p, 'd6'), 'black')).toContain('d7');
    expect(status(after(p, 'd8-d9', 'd6-d7'))).toBe('stalemate');
  });
  it('i10l1-02: the Advisor between the Generals may not leave the file; P2=3 is the only move that wins', () => {
    const { p, marked } = card('i10l1-02');
    expect(marked).toEqual(['f7']);
    const black = { ...p, turn: 'black' as const };
    expect(moves(black).filter((k) => k.startsWith('f7'))).toEqual([]);
    expect(moves({ ...general(p, 'red', 'e0'), turn: 'black' }).some((k) => k.startsWith('f7'))).toBe(true);
    expect([...resultsOf(p)].filter(([, n]) => n > 0).map(([k]) => k)).toEqual(['h7-g7']);
    expect(captures(after(p, 'h7-g7', 'f9-e9'), 'g7-f7')).toBe(true);
    expect(resultsOf(after(p, 'h7-g7', 'f9-e9')).get('g7-f7')).toBe(4);
  });
  it('i10l1-10 (i10.m1): the weaker side holds with A6-5; the General going home loses at once, because the Soldier takes the Advisor', () => {
    const { p, marked } = card('i10l1-10');
    expect([p.turn, marked]).toEqual(['red', ['d2', 'e1']]);
    expect(Object.fromEntries(resultsOf(p))).toEqual({ 'd2-e1': 0, 'd1-d0': -1 });
    expect(captures(after(p, 'd1-d0'), 'c2-d2')).toBe(true);
    expect(status(after(p, 'd1-d0', 'c2-d2'))).toBe('stalemate');
    expect(moves(after(p, 'd2-e1')).filter((k) => captures(after(p, 'd2-e1'), k))).toEqual([]);
  });
  it('i10l2-01: Black is not in check and has no legal move; the Soldier takes two of the marked points, the General the third', () => {
    const { p, marked } = card('i10l2-01');
    expect(status(p)).toBe('stalemate');
    expect(marked).toEqual(['d9', 'e8', 'f9']);
    expect(names(general(p, 'red', 'd0'), 'black')).toEqual(['f9']);
    expect(names(without(p, 'd8'), 'black').sort()).toEqual(['d9', 'e8']);
  });
  it('i10l2-02 (i10.m3): the step to the last rank gives the win away, the step to the side wins in two', () => {
    const { p, marked } = card('i10l2-02');
    expect(marked).toEqual(['c9', 'd8']);
    expect(resultsOf(p).get('c8-c9')).toBe(0);
    expect(resultsOf(p).get('c8-d8')).toBe(2);
    expect(fastest(p)).toBe(2);
    // on the last rank only sideways steps are left
    expect(moves({ ...after(p, 'c8-c9'), turn: 'red' }).filter((k) => k.startsWith('c9'))).toEqual(['c9-b9', 'c9-d9']);
  });
  it('i10l3-01: checkmate; the Chariot takes the points in front and behind, the General the one beside', () => {
    const { p, marked } = card('i10l3-01');
    expect(status(p)).toBe('checkmate');
    expect(marked).toEqual(['d9', 'e8', 'd7']);
    expect(names(general(p, 'red', 'f0'), 'black')).toEqual(['e8']);
  });
  it('i10l3-02: both checks lose the Chariot; K4=5 guards the middle file, leaves one point and wins in three', () => {
    const { p, marked } = card('i10l3-02');
    expect(marked).toEqual(['d7', 'e8']);
    for (const s of marked) {
      expect(isCheck(p, `e7-${s}`)).toBe(true);
      expect(names(after(p, `e7-${s}`), 'black')).toContain(s);
      expect(resultsOf(p).get(`e7-${s}`)).toBe(0);
    }
    expect([...resultsOf(p)].filter(([, n]) => n === fastest(p))).toEqual([['f1-e1', 3]]);
    expect(flights(p, 'f1-e1')).toBe(1);
    // guarded now: the General may not take on the middle file
    const q = { ...after(p, 'f1-e1'), turn: 'red' as const };
    expect(names(after(q, 'e7-e8'), 'black')).not.toContain('e8');
  });
  it('i10l4-01 (i10.m2): after the check the General has all three marked points and the win is gone; after K4=5 one point, and two moves win', () => {
    const { p, marked } = card('i10l4-01');
    expect(isCheck(p, 'd6-d7')).toBe(true);
    expect(names(after(p, 'd6-d7'), 'black').sort()).toEqual([...marked].sort());
    expect(resultsOf(p).get('d6-d7')).toBe(0);
    expect(flights(p, 'f0-e0')).toBe(1);
    expect(resultsOf(p).get('f0-e0')).toBe(2);
  });
  it('i10l4-02: R6+1 leaves no point and wins in three; one check takes five moves, the other loses the Chariot', () => {
    const { p, marked } = card('i10l4-02');
    expect(marked).toEqual(['d9', 'e8', 'd8']);
    expect(isCheck(p, 'd7-d8')).toBe(false);
    expect(flights(p, 'd7-d8')).toBe(0);
    expect([resultsOf(p).get('d7-d8'), fastest(p)]).toEqual([3, 3]);
    expect([isCheck(p, 'd7-e7'), resultsOf(p).get('d7-e7')]).toEqual([true, 5]);
    expect([isCheck(p, 'd7-d9'), resultsOf(p).get('d7-d9')]).toEqual([true, 0]);
    expect(names(after(p, 'd7-d9'), 'black')).toContain('d9');
  });
});
