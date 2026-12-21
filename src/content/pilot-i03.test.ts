import { describe, expect, it } from 'vitest';
import {
  hasForcedWin,
  legalMoves,
  materialBalance,
  makeMove,
  moveScore,
  pseudoLegalTargets,
  toFen,
  squareName,
  findGeneral,
} from '../engine';
import { searchAtLeast } from '../analysis/search';
import { legalTargetsOf } from '../analysis/features';
import { assembleCheckForm } from '../assessment/checks';
import { positionOf } from '../lessons/answers';
import { bestCombinationReplies, winningMoves } from '../lessons/combination';
import { isAccepted } from '../lessons/decision';
import { nearDuplicate } from './near-duplicate';
import { normalKey, swapColours } from './normalize';
import { poolFiles } from './pools';
import { allUnits } from './index';
import { sample, game, discoveries, line, flip, checkers, netWinFailure } from './i03-patterns';
import type { AssessmentItem, ChoiceExercise, CombinationExercise, Exercise, LearnExercise } from './types';
import {
  i03, lessonItems, unitPool, pool, own, practice, byId, texts, legacy, keyOf, mv, play, after, bal, gain4, gain2, gainAt, finite,
  noMoverMate, guardOk, firstOf, checkTempting, sq, notation,
} from './i03-test-lib';
describe('unit i03 (S3.5.c)', () => {
  it('follows 02 i03: three lessons, learn cards first, ladders G2 G2 G2 G1 G1 G1 G0 G0 / G2 G2 G1 G1 G1 G0 G0 / G2 G2 G1 G1 G1 G0 TR, both colours, strands TC and DE', () => {
    expect(i03.track).toBe('intermediate');
    expect(i03.lessons.map((l) => l.id)).toEqual(['i03l1', 'i03l2', 'i03l3']);
    expect(i03.lessons.map((l) => l.exercises.filter((e) => e.type === 'learn').length)).toEqual([2, 3, 1]);
    for (const l of i03.lessons) {
      const first = l.exercises.findIndex((e) => e.type !== 'learn');
      expect(
        l.exercises.slice(0, first).every((e) => e.type === 'learn'),
        l.id,
      ).toBe(true);
      expect(
        l.exercises.slice(first).every((e) => e.type !== 'learn'),
        l.id,
      ).toBe(true);
    }
    expect(i03.lessons.map((l) => l.exercises.filter((e) => e.type !== 'learn').map((e) => e.assist ?? 'TR'))).toEqual([
      ['G2', 'G2', 'G2', 'G1', 'G1', 'G1', 'G0', 'G0'],
      ['G2', 'G2', 'G1', 'G1', 'G1', 'G0', 'G0'],
      ['G2', 'G2', 'G1', 'G1', 'G1', 'G0', 'TR'],
    ]);
    expect(practice.every((e) => e.nature === 'tactic' && e.critical === false)).toBe(true);
    expect(i03.lessons.map((l) => [...new Set(l.exercises.filter((e) => e.type !== 'learn').map((e) => e.strand))].sort())).toEqual([
      ['TC'],
      ['DE', 'TC'],
      ['DE'],
    ]);
    expect(practice.filter((e) => e.side === 'black').length * 3).toBeGreaterThanOrEqual(practice.length);
    expect(practice.filter((e) => e.side === 'red').length * 3).toBeGreaterThanOrEqual(practice.length);
    expect(own.every((e) => e.status === 'reviewed' && e.version === 1)).toBe(true);
    // Move items at G1 / G0 / TR carry the four feedback parts, and the tempting move is a legal move the item rejects.
    for (const e of lessonItems.filter(
      (x) => ['combination', 'decision'].includes(x.type) && ['G1', 'G0', 'TR'].includes(x.assist ?? 'TR'),
    )) {
      expect(e.feedback, e.id).toMatchObject({
        purpose: expect.any(String),
        keyReply: expect.any(String),
        commonError: expect.any(String),
      });
      expect(e.feedback?.temptingAlternative.move, e.id).toMatch(/^[a-i]\d-[a-i]\d$/);
    }
    // The unit pool (MU1): the remaining discovered checks.
    expect(unitPool.map((e) => e.id)).toEqual(['i03-p01', 'i03-p02', 'i03-p03']);
    expect(i03.pool?.every((e) => e.type !== 'learn')).toBe(true);
  });
});
describe('i03 check pool (03 §4.1–§4.3)', () => {
  it('16 items: objectives 5 · 5 · 6, all G0, neutral prompts, no hints or highlights, tactic items, both colours, six critical defence items', () => {
    expect(pool).toHaveLength(16);
    expect(poolFiles['i03-check']).toMatchObject({ id: 'i03-check', kind: 'check', unit: 'i03', primaryStrand: 'TC' });
    expect(pool.every((i) => i.status === 'reviewed')).toBe(true);
    expect(['i03l1', 'i03l2', 'i03l3'].map((l) => pool.filter((i) => i.objective === l).length)).toEqual([5, 5, 6]);
    expect(pool.every((i) => i.unit === 'i03' && i.assist === 'G0' && i.version === 1)).toBe(true);
    for (const i of pool as (AssessmentItem & { hints?: unknown; highlight?: unknown; prompt?: string; explanation?: string })[]) {
      expect(i.hints, i.id).toBeUndefined();
      expect(i.highlight, i.id).toBeUndefined();
      expect(i.prompt, i.id).toMatch(/^i0[23]\.n\./);
    }
    expect(pool.filter((i) => i.side === 'red').length * 3).toBeGreaterThanOrEqual(pool.length);
    expect(pool.every((i) => i.nature === 'tactic')).toBe(true);
    expect(pool.filter((i) => i.critical)).toHaveLength(6);
    expect(pool.filter((i) => i.critical).every((i) => i.objective === 'i03l3')).toBe(true);
    // every lesson objective has a combination or select-squares item; the defence objective has decisions and choices
    expect(new Set(pool.filter((i) => i.objective === 'i03l3').map((i) => i.type))).toEqual(new Set(['decision', 'choice']));
  });

  it('lesson and unit-pool positions have distinct normal forms', () => {
    // the lesson items are pairwise distinct as well (normal form: mirror, colour swap)
    const seen = new Map<string, string>();
    for (const e of [...lessonItems, ...unitPool]) {
      const k = normalKey(positionOf(e));

      expect(seen.get(k), `${e.id} repeats ${seen.get(k)}`).toBeUndefined();
      seen.set(k, e.id!);
    }
  });

  it('builds at least two forms of 8 (6 own + 2 interleaved items of earlier units; ≥ 3 Black, every objective, a critical item, no exposed item)', () => {
    const earlier = [...Array.from({ length: 10 }, (_, n) => `b${String(n + 1).padStart(2, '0')}-check`), 'i01-check', 'i02-check'].flatMap(
      (p) => poolFiles[p].items as AssessmentItem[],
    );
    const base = {
      unit: 'i03',
      objectives: i03.lessons.map((l) => l.id),
      primaryStrand: 'TC' as const,
      poolId: 'i03-check',
      assessmentVersion: 1,
      own: pool,
      earlier,
    };
    const exposed = new Set<string>();
    for (const attempt of [1, 2]) {
      const r = assembleCheckForm({ ...base, exposed, seed: attempt });
      expect(r.ok, `attempt ${attempt}`).toBe(true);
      if (!r.ok) continue;
      expect(r.form.items).toHaveLength(8);
      expect(r.form.items.filter((i) => i.unit === 'i03')).toHaveLength(6);
      expect(new Set(r.form.items.filter((i) => i.unit === 'i03').map((i) => i.objective)).size).toBe(3);
      expect(r.form.items.filter((i) => i.side === 'black').length).toBeGreaterThanOrEqual(3);
      expect(r.form.items.some((i) => i.critical)).toBe(true);
      expect(r.form.exposedCount).toBe(0);
      for (const i of r.form.items) exposed.add(i.id!);
    }
  });
});

it('pins the sources, FB / LEAK / HINT / BLK / POS changes and every seed', () => {
  const refs = ['u11l1#0', 'u11l1#1', 'u11l1#2', 'u11l1#2', 'u9l2#0', 'u9l2#1', 'u9l2#2', 'u9l2#3', 'u11l1#3', 'u11l1#5', 'u11l1#4'];
  for (const e of own) {
    const src = e.source!,
      p = positionOf(e);
    expect(JSON.stringify({ ...e, source: null })).not.toMatch(/u(9l2|11l1)|hint\.double-check/);
    if (src.kind === 'generated') {
      expect(src.generatorVersion).toBe('1');
      if (e.id === 'i03l3-08') {
        expect(src.generator).toBe('i03-selfplay');
        // the position is a state of a seeded random game (20 or more pieces); every move of the game is replayed from the start
        const state = [...game(Number(src.seed), 20)].find((x) => toFen(x.p) === toFen(p));
        expect(state, 'the seeded game reaches the position').toBeDefined();
        expect(toFen(play(state!.seq))).toBe(toFen(p));
        expect(p.board.filter(Boolean).length).toBeGreaterThanOrEqual(20);
      } else {
        expect(src.generator).toBe('i03-patterns');
        expect(toFen(sample(String(src.seed))!), e.id).toBe(toFen(p));
      }
      continue;
    }
    const ref = src.legacyRef ?? src.derivedFrom!;
    expect(ref).toBe(refs.shift());
    let origin = positionOf(legacy(ref));
    if (e.id === 'i03l1-08' || e.id === 'i03-p03') {
      const twin = e.id === 'i03l1-08';
      expect(src.transform).toEqual(twin ? ['colour-swap', 'edit-pieces'] : ['edit-pieces']);
      if (twin) origin = swapColours(origin);
      const board = origin.board.slice(),
        from = sq(twin ? 'c6' : 'f3'),
        to = sq(twin ? 'a6' : 'e3');
      expect(board[from]?.type).toBe('soldier');
      expect(board[to]).toBeNull();
      board[to] = board[from];
      board[from] = null;
      origin = { ...origin, board };
    } else expect(src.kind).toBe('legacy');
    expect(p.board, e.id).toEqual(origin.board);
    expect(p.turn).toBe(origin.turn);
  }
  expect(refs).toHaveLength(0);
  for (const e of own)
    if (e.type === 'choice') {
      expect(e.options).toHaveLength(3);
      for (const o of e.options.filter((o) => !o.correct)) expect(e.misconceptions).toContain(o.misconception);
    }
  expect(pool.filter((x) => x.side === 'black').length).toBeGreaterThanOrEqual(7);
  expect(pool.filter((x) => x.side === 'black').length).toBeLessThanOrEqual(9);
  for (const c of pool)
    for (const other of [
      ...allUnits.flatMap((u) => [...u.lessons.flatMap((l) => l.exercises), ...(u.pool ?? [])]),
      ...Object.values(poolFiles).flatMap((f) => f.items as Exercise[]),
    ]) {
      if (c.id !== other.id && nearDuplicate(positionOf(c), positionOf(other))) throw Error(c.id + ' ~ ' + other.id);
    }
});
it('shows exactly the three lines, the predecessor Horse jump, the screen and the battery', () => {
  for (const [id, a, b] of [
    ['i03l1-01', 'f3', 'f7'],
    ['i03l1-02', 'f3', 'f9'],
    ['i03l3-01', 'e3', 'e9'],
  ]) {
    const e = byId(id) as LearnExercise,
      p = positionOf(e);
    expect(e.highlight).toEqual(line(sq(a), sq(b)).map(squareName));
    if (id === 'i03l1-01') {
      const q = makeMove(p, { from: sq('e6'), to: sq('f4') });
      expect(checkers(flip(q))).toEqual([]);
      expect(after(q, 'f4-e6').board).toEqual(p.board);
      expect(checkers(p)).toEqual([sq('f3')]);
      expect(legalMoves(p)).toHaveLength(0);
    } else {
      const battery = id === 'i03l3-01',
        q = battery ? flip(p) : p,
        t = battery ? 'g5-e6' : 'd5-f4';
      expect(e.misconceptions).toEqual([battery ? 'i03.m3' : 'i03.m2']);
      notation(q, mv(q, t), e.text);
      expect(discoveries(q, t)).toContainEqual({ rear: sq(a), front: mv(q, t).from, target: sq(b), kind: 'cannon-in' });
      expect(q.board[mv(q, t).from]?.type).toBe('horse');
      expect(q.board[sq(b)]?.type).toBe(battery ? 'general' : 'horse');
      if (battery) expect(gain4(q, t)).toBeGreaterThanOrEqual(2);
    }
  }
  const p = positionOf(byId('i03l2-01'));
  expect(checkers(p).map(squareName)).toEqual(['e3', 'e7']);
  expect(legalMoves(p)).toHaveLength(0);
  const e = byId('i03l2-03') as LearnExercise,
    q = positionOf(e);
  expect(checkers(q).map(squareName)).toEqual(['e4', 'e6']);
  notation(q, mv(q, 'h7-e7'), e.text);
  expect(checkers(flip(after(q, 'h7-e7')))).toEqual([]);
  // Replace the Chariot with a defender: still exactly one screen.
  const board = q.board.slice();
  board[sq('e6')] = board[sq('h7')];
  board[sq('h7')] = null;
  expect(checkers({ ...q, board })).toEqual([sq('e4')]);
});
const answers = ['i03l2-02', 'i03l2-06', 'i03l2-08', 'i03l2-09', 'i03-c06', 'i03-c07', 'i03-c08', 'i03-c09'];
for (const id of answers)
  it(id + ' has exactly two checks and only General replies', () => {
    const e = byId(id),
      p = positionOf(e),
      king = findGeneral(p.board, p.turn),
      moves = legalMoves(p);
    const c = checkers(p);
    expect(c).toHaveLength(2);
    expect(c.map((s) => p.board[s]?.type)).toContain('horse');
    expect(moves.every((m) => m.from === king)).toBe(true);
    expect(moves.length).toBe(e.type === 'decision' ? 3 : 2);
    if (e.type === 'learn' || e.type === 'select-squares') {
      expect(e.square).toBe(squareName(king));
      expect(pseudoLegalTargets(p.board, king).length).toBeGreaterThan(moves.length);
    }
    const tries: Record<string, string[]> = {
      'i03l2-02': ['b7-g7', 'g6-e7'],
      'i03l2-06': ['i7-c7', 'g5-e7'],
      'i03-c07': ['b7-c7', 'c6-e5'],
    };
    if (e.type === 'choice' || e.type === 'learn') {
      expect(e.misconceptions).toContain('i03.m1');
      if (e.type === 'choice') expect(e.options.filter((o) => o.correct).map((o) => o.text)).toEqual(['i03.o.king']);
      tries[id].forEach((t, i) => {
        const [from, to] = t.split('-').map(sq),
          m = { from, to };
        expect(pseudoLegalTargets(p.board, from)).toContain(to);
        expect(moves).not.toContainEqual(m);
        expect(c.includes(to)).toBe(!i);
        const left = checkers(flip(makeMove(p, m)));
        expect(left).toHaveLength(1);
        expect(c).toContain(left[0]);
        expect(p.board[left[0]]?.type).toBe(i ? 'horse' : id === 'i03-c07' ? 'cannon' : 'chariot');
        notation(p, m, e.type === 'learn' ? e.text : e.options[i + 1].text!);
      });
    }
  });
const doubleIds = ['i03l2-04', 'i03l2-05', 'i03l2-07', 'i03l2-10', 'i03-c10'];
for (const e of own)
  if (e.type === 'combination') {
    const id = e.id!,
      p = positionOf(e),
      first = firstOf(e),
      m = mv(p, first),
      q = makeMove(p, m),
      ds = discoveries(p, first);
    const double = doubleIds.includes(id);
    it(
      id + ' has a unique opening discovery and a best stored line',
      () => {
        expect(e.moves).toBe(2);
        expect(e.explanation).toBe(id + '.x');
        if (e.assist === 'G0') expect(e.prompt).toMatch(/^i0[23]\.n\./);
        if (e.source?.kind === 'legacy') expect(e.solution[0]).toEqual((legacy(e.source.legacyRef!) as CombinationExercise).solution[0]);
        expect(winningMoves(e, p, 0).map(keyOf)).toEqual([first]);
        expect(ds.length).toBeGreaterThan(0);
        if (id === 'i03l1-08') expect(first).toBe('e5-g4');
        if (id === 'i03-p03') expect(first).toBe('d7-f6');
        const r = e.solution[1],
          reply = mv(q, r.from + '-' + r.to);
        expect(bestCombinationReplies(e, q, 1)).toContainEqual(reply);
        const z = makeMove(q, reply),
          w = e.solution[2];
        expect(winningMoves(e, z, 2)).toContainEqual(mv(z, w.from + '-' + w.to));
        if (e.assist === 'G2') expect(e.hints).toEqual(['i03.h.' + (double ? 'double' : e.goal === 'checkmate' ? 'mate' : 'disc')]);
      },
      120000,
    );
    it(id + ' explains the first move by name in both languages', () => notation(p, m, e.explanation!));
    if (e.assist !== 'G2') it(id + ' refutes the named alternative in both languages', () => checkTempting(id, e, p), 120000);
    if (e.goal === 'checkmate')
      it(id + ' mates after every actual reply', () => {
        expect(hasForcedWin(p, 1)).toBe(false);
        const c = checkers(q);
        expect(c).toHaveLength(double ? 2 : 1);
        expect(c.includes(m.to)).toBe(double);
        expect(ds.some((d) => c.includes(d.rear) && d.target === findGeneral(q.board, q.turn))).toBe(true);
        if (id === 'i03l2-10' || id === 'i03-c10') expect(p.board[m.from]?.type).toBe('horse');
        const replies = legalMoves(q);
        expect(replies.length).toBeGreaterThan(0);
        for (const r of replies) {
          notation(q, r, e.explanation!);
          const z = makeMove(q, r);
          expect(winningMoves(e, z, 2).some((w) => checkers(makeMove(z, w)).length > 0)).toBe(true);
        }
        if (id === 'i03l2-07') {
          expect(replies.map(keyOf)).toEqual(['e8-d7']);
          expect(checkers(flip(makeMove(q, replies[0])))).toEqual([]);
        }
      });
    else
      it(
        id + ' wins with two threats, requires the rear piece and leaves a capture after every best reply',
        () => {
          const d = ds[0];
          const kinds: Record<string, string> = {
            'i03l1-05': 'chariot',
            'i03l1-06': 'cannon-in',
            'i03l1-07': 'cannon-out',
            'i03l1-10': 'chariot',
            'i03-c02': 'cannon-in',
            'i03-c03': 'chariot',
          };
          expect(d.kind).toBe(kinds[id]);
          expect(p.board[m.to]).toBeNull();
          expect(checkers(q).length).toBeLessThan(2);
          if (id === 'i03l1-07') {
            // the explanation names a piece the moved Horse attacks besides the target (it speaks of the enemy Horse)
            const named = legalTargetsOf(q.board, m.to).filter((t) => t !== d.target && q.board[t]?.color === q.turn);
            expect(named.some((t) => q.board[t]?.type === 'horse')).toBe(true);
            expect(texts[e.explanation!].en).toContain('attacks the opposing Horse');
          }
          expect(legalTargetsOf(q.board, m.to).some((t) => t !== d.target && q.board[t]?.color === q.turn)).toBe(true);
          const board = p.board.slice();
          board[d.rear] = null;
          expect(gain4({ ...p, board }, first)).toBeLessThan(2);
          expect(noMoverMate(p)).toBe(true);
          for (const x of legalMoves(p)) if (p.board[x.to] || keyOf(x) === first) expect(gain2(p, keyOf(x))).toBeLessThan(2);
          for (const g of [gain4(p, first), gainAt(p, first, 6), gainAt(p, first, 8)]) expect(g >= 2 && finite(g)).toBe(true);
          for (const r of bestCombinationReplies(e, q, 1)) {
            const z = makeMove(q, r);
            expect(winningMoves(e, z, 2).some((w) => z.board[w.to])).toBe(true);
          }
          // A7: after EVERY best reply some second move leaves the mover 2 points up on the board and still after the recapture
          expect(netWinFailure(p, first), 'a best reply after which no second move is 2 points up on the board').toBeNull();
          const stored = makeMove(q, mv(q, e.solution[1].from + '-' + e.solution[1].to)),
            last = mv(stored, e.solution[2].from + '-' + e.solution[2].to);
          expect(materialBalance(makeMove(stored, last).board, p.turn) - bal(p)).toBeGreaterThanOrEqual(2);
          expect(moveScore(stored, last, 2) - bal(p)).toBeGreaterThanOrEqual(2);
        },
        180000,
      );
  }

const contrasts = ['i03l1-09', 'i03-c04', 'i03-c05'];
for (const id of contrasts)
  it(
    id + ' contrasts a winning Cannon discovery with an unprofitable Chariot discovery',
    () => {
      const e = byId(id) as ChoiceExercise,
        p = positionOf(e);
      const right = e.options.find((o) => o.correct)!.move!,
        wrong = e.options.filter((o) => !o.correct);
      expect(wrong).toHaveLength(2);
      expect(noMoverMate(p)).toBe(true);
      // the prompt names its horizon, and the right option is really ahead on the board after the second move (A7 / D)
      expect(texts[e.prompt].en).toContain('in two moves');
      expect(texts[e.prompt].vi).toContain('trong hai nước');
      expect(netWinFailure(p, right)).toBeNull();
      expect(discoveries(p, right).some((d) => d.kind === 'cannon-in')).toBe(true);
      expect(discoveries(p, right).some((d) => d.kind === 'chariot')).toBe(true);
      expect(checkers(after(p, right)).map((t) => p.board[t]?.type)).toEqual(['cannon']);
      expect(p.board[mv(p, right).from]?.type).toBe('horse');
      expect(wrong.some((o) => discoveries(p, o.move!).some((d) => d.kind === 'chariot'))).toBe(true);
      const six = gainAt(p, right, 6);
      for (const v of [gain4(p, right), six, gainAt(p, right, 8)]) expect(v).toBeGreaterThanOrEqual(2);
      for (const m of legalMoves(p)) {
        // Strict upper bound on a competitor via a null-window search.
        const r = searchAtLeast(makeMove(p, m), -bal(p) - six - 0.5, { depth: 5, maxNodes: 5e8 });
        expect(r.complete && r.value, keyOf(m)).toBe(true);
      }
      for (const o of wrong) {
        expect(o.misconception).toBe('i03.m2');
        expect(checkers(after(p, o.move!)).length).toBeLessThan(2);
        expect(gain4(p, o.move!)).toBeLessThanOrEqual(0);
        const g = gainAt(p, o.move!, 6);
        expect(g).toBeLessThanOrEqual(0);
        expect(o.feedback).toBe(g < 0 ? 'i03.o.loss' : 'i03.o.none');
        // the texts describe this geometry: the Horse leaves the Chariot's line, gives no screen to the Cannon, and `.loss` also gives check
        const wm = mv(p, o.move!);
        expect(p.board[wm.from]?.type).toBe('horse');
        expect(discoveries(p, o.move!).some((d) => d.kind === 'chariot')).toBe(true);
        expect(discoveries(p, o.move!).some((d) => d.kind === 'cannon-in')).toBe(false);
        // the `.loss` text says the Horse gives check; the `.none` text says nothing about check (it may or may not)
        if (g < 0) expect(checkers(after(p, o.move!)).length).toBe(1);
      }
    },
    240000,
  );

// The two answer decisions (i03l2-09, i03-c09): exactly one accepted answer to a double check (the battery decisions are
// proved in pilot-i03-defence.test.ts).
for (const e of own)
  if (e.type === 'decision' && answers.includes(e.id!)) {
    const p = positionOf(e),
      id = e.id!;
    it(
      id + ' rejects the tempting row with a real best reply',
      () => {
        expect(e.table.find((r) => r.move === e.feedback!.temptingAlternative.move)?.class).toBe('error');
        checkTempting(id, e, p);
      },
      120000,
    );
    it(
      id + ' accepts the one sound answer',
      () => {
        const target = e.table.find((r) => isAccepted(r.class))!.move;
        // the rejected General steps are not the misconception of the card (i03.m1: capture or block one checker): no tags
        expect(e.misconceptions).toEqual([]);
        for (const r of e.table) expect(r.misconception, r.move).toBeUndefined();
        expect(e.guard).toEqual({ h: 3 });
        expect(e.alternatives).toBe(false);
        expect(e.table.filter((r) => isAccepted(r.class))).toHaveLength(1);
        expect(e.table.map((r) => r.move).sort()).toEqual(legalMoves(p).map(keyOf).sort());
        for (const m of legalMoves(p)) {
          const k = keyOf(m),
            ok = guardOk(e, p, k),
            row = e.table.find((r) => r.move === k);
          if (k === target) {
            expect(ok).toBe(true);
            expect(gain4(p, k)).toBeGreaterThanOrEqual(0);
            expect(gainAt(p, k, 6)).toBeGreaterThanOrEqual(0);
            const eight = searchAtLeast(makeMove(p, m), -bal(p) + 0.5, { depth: 7, maxNodes: 5e8 });
            expect(eight.complete && !eight.value).toBe(true);
          } else if (ok) {
            const loss = searchAtLeast(makeMove(p, m), -bal(p) + 1, { depth: 5, maxNodes: 5e8 });
            expect(loss.complete).toBe(true);
            expect(loss.value).toBe(true);
            if (row) expect(row.class).toBe('error');
          } else if (row) expect(row.class).toBe('error');
        }
      },
      240000,
    );
  }

// F3: the common-error text of a win-material combination fits its geometry.
for (const e of own)
  if (e.type === 'combination' && e.goal === 'win-material')
    it(e.id + ' uses the common-error text that is true for its geometry (own pieces in the way or missing)', () => {
      const p = positionOf(e),
        d = discoveries(p, firstOf(e))[0];
      const between = line(d.rear, d.target)
        .slice(1, -1)
        .filter((s) => p.board[s]);
      expect(between.every((s) => p.board[s]?.color === p.turn)).toBe(true);
      const expected = d.kind === 'cannon-out' ? 'i03.fb.out.error' : 'i03.fb.disc.error';
      // the common-error text is shown only at G1 / G0 (a G2 item carries no feedback block)
      if (e.assist !== 'G2') expect(e.feedback?.commonError).toBe(expected);
      else expect(e.feedback).toBeUndefined();
      // 'i03.fb.disc.error' speaks of one own piece in the way (Chariot) or one missing as a screen (Cannon stepping in)
      if (expected === 'i03.fb.disc.error') expect(between.length).toBe(d.kind === 'chariot' ? 1 : 0);
      else expect(between).toHaveLength(2);
    });
