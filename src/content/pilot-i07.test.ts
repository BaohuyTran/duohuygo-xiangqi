// Proofs for unit i07 (S3.6.c, tactical defence, exchanges and counter-threats): lessons/i07-tactical-defence.json and assessment/i07-check.json:
// structure, sources, check forms, the threat arrows, the cards and the faster attacks. The defences are in pilot-i07-defence.test.ts, the line and
// the practical task in pilot-i07-task.test.ts, the texts in pilot-i07-texts.test.ts.
import { describe, expect, it } from 'vitest';
import { forcedWinMoves, hasForcedWin, isGeneralAttacked, legalMoves, makeMove, opposite, squareName, toFen, type Position } from '../engine';
import { assembleCheckForm } from '../assessment/checks';
import { positionOf } from '../lessons/answers';
import { bestCombinationReplies, winningMoves } from '../lessons/combination';
import { flip, gives } from './i04-patterns';
import { escapes, GENERATOR_VERSION as I06_VERSION, holds, isQuiet, matesIn1, sample as sampleI06 } from './i06-patterns';
import { GENERATOR_VERSION, sample } from './i07-patterns';
import { nearDuplicate } from './near-duplicate';
import { moveScore, searchScore } from './proof-search';
import { normalKey } from './normalize';
import { poolFiles } from './pools';
import { allUnits } from './index';
import type { AssessmentItem, CombinationExercise, Exercise, LearnExercise, MoveExercise } from './types';
import { i07, lessonItems, practice, unitPool, pool, own, byId, keyOf, mv, after, bal, keepsOver, threatened, classesOf, misconceptionOf } from './i07-test-lib';

const step = (s: { from: string; to: string }) => `${s.from}-${s.to}`;
const races = own.filter((e) => e.type === 'combination') as CombinationExercise[];
const old = (ref: string) => allUnits.flatMap((u) => u.lessons).find((l) => l.id === ref.split('#')[0])!.exercises[Number(ref.split('#')[1])];
const pieces = (e: Exercise) => (e as { pieces?: Record<string, string> }).pieces;

describe('unit i07 (S3.6.c)', () => {
  it('follows 02 i07: four lessons, the Intermediate ladder, both colours, strands DE and TC, a card per misconception, the practical task i07-g1', () => {
    expect(i07.track).toBe('intermediate');
    expect(i07.lessons.map((l) => l.id)).toEqual(['i07l1', 'i07l2', 'i07l3', 'i07l4']);
    expect(i07.lessons.map((l) => l.exercises.filter((e) => e.type === 'learn').length)).toEqual([2, 2, 2, 1]);
    expect(i07.lessons.map((l) => l.exercises.filter((e) => e.type !== 'learn').map((e) => e.assist))).toEqual([
      ['G2', 'G2', 'G1', 'G1', 'G1', 'G0', 'G0'],
      ['G2', 'G2', 'G1', 'G1', 'G0', 'G0'],
      ['G2', 'G2', 'G1', 'G1', 'G0', 'G0'],
      ['G2', 'G2', 'G1', 'G1', 'G0', 'G0', 'TR'],
    ]);
    // guided: `move` with goal `defend`; independent: decisions, choices and combinations of the defender; transfer: the hold task (02 i07)
    expect(i07.lessons[0].exercises.filter((e) => e.type === 'move').every((e) => (e as MoveExercise).goal.kind === 'defend')).toBe(true);
    for (const l of i07.lessons.slice(1)) expect(l.exercises.filter((e) => e.type !== 'learn' && e.assist === 'G0').every((e) => ['decision', 'choice'].includes(e.type)), l.id).toBe(true);
    expect(practice.filter((e) => e.type === 'play').map((e) => e.id)).toEqual(['i07-g1']);
    expect(unitPool.map((e) => [e.id, e.type, (e as MoveExercise).assist])).toEqual([['i07-p01', 'decision', 'G1'], ['i07-p02', 'decision', 'G1'], ['i07-p03', 'decision', 'G1']]);
    for (const e of own) if (e.type !== 'learn') expect(e.strand, e.id).toBe(e.type === 'combination' ? 'TC' : 'DE');
    for (const e of [...practice, ...unitPool]) expect(e, e.id).toMatchObject({ critical: false });
    for (const side of ['red', 'black']) expect(practice.filter((e) => e.side === side).length * 3).toBeGreaterThanOrEqual(practice.length);
    for (const l of i07.lessons) expect(l.exercises.some((e) => e.type !== 'learn' && e.assist !== 'G2' && e.side === 'black'), l.id).toBe(true);
    expect(own.every((e) => e.version === 1 && ['verified', 'reviewed'].includes(e.status!))).toBe(true);
    expect(new Set(own.map((e) => e.status)).size).toBe(1);
    const cards = lessonItems.filter((e) => e.type === 'learn');
    expect(Object.fromEntries(cards.filter((e) => e.misconceptions!.length).map((e) => [e.id, e.misconceptions]))).toEqual({
      'i07l1-01': ['i07.m1'], 'i07l2-04': ['i07.m3'], 'i07l3-04': ['i07.m2'], 'i07l4-01': ['i07.m1'],
    });
  });

  it('check pool: 16 items, four per lesson, G0, seven as Red, no hints, no arrow; only a threatened mate in one is critical; prompts do not say that there is a threat', () => {
    expect(poolFiles['i07-check']).toMatchObject({ id: 'i07-check', kind: 'check', unit: 'i07', primaryStrand: 'DE' });
    expect(i07.lessons.map((l) => pool.filter((i) => i.objective === l.id).length)).toEqual([4, 4, 4, 4]);
    for (const i of pool as (AssessmentItem & { hints?: unknown; prompt?: string; threat?: unknown })[]) {
      const mateInOne = matesIn1(flip(positionOf(i))).length > 0;
      expect(i, i.id).toMatchObject({ unit: 'i07', assist: 'G0', critical: mateInOne });
      expect([i.hints, i.threat], i.id).toEqual([undefined, undefined]);
      expect(i.prompt, i.id).toBe(`${i.type === 'choice' ? 'i01.n.c' : 'a03.n'}.${i.side}`);
    }
    expect(pool.filter((i) => i.critical)).toHaveLength(12);
    expect(pool.filter((i) => i.side === 'red')).toHaveLength(7);
    expect(pool.filter((i) => i.strand === 'TC').map((i) => i.id)).toEqual(['i07-c09']);
  });

  it('builds two forms of 8 (6 own + 2 interleaved): every objective, quiet defences, a critical item, a third as Black, nothing exposed', () => {
    const units = [...Array.from({ length: 10 }, (_, n) => `b${String(n + 1).padStart(2, '0')}`), 'i01', 'i02', 'i03', 'i04', 'i05', 'i06'];
    const earlier = units.flatMap((u) => poolFiles[`${u}-check`].items as AssessmentItem[]);
    const base = { unit: 'i07', objectives: i07.lessons.map((l) => l.id), primaryStrand: 'DE' as const, poolId: 'i07-check', assessmentVersion: 1, own: pool, earlier };
    for (let start = 1; start <= 10; start++) {
      const exposed = new Set<string>();
      for (const attempt of [0, 1]) {
        const at = `seed ${start}, attempt ${attempt}`;
        const r = assembleCheckForm({ ...base, exposed, seed: start * 10 + attempt });
        expect(r.ok, at).toBe(true);
        if (!r.ok) continue;
        const mine = r.form.items.filter((i) => i.unit === 'i07');
        expect(r.form.items, at).toHaveLength(8);
        expect(mine, at).toHaveLength(6);
        expect(new Set(mine.map((i) => i.objective)).size, at).toBe(4);
        expect(r.form.items.filter((i) => i.nature === 'quiet').length, at).toBeGreaterThanOrEqual(2);
        expect(mine.some((i) => i.critical), at).toBe(true);
        expect(r.form.items.filter((i) => i.side === 'black').length, at).toBeGreaterThanOrEqual(3);
        expect(r.form.exposedCount, at).toBe(0);
        for (const i of r.form.items) exposed.add(i.id!);
      }
    }
  });

  it('positions: distinct normal forms, legal (the side not to move is not in check); check items are not near duplicates of any item', () => {
    const seen = new Map<string, string>();
    for (const e of own) {
      const p = positionOf(e),
        k = normalKey(p);
      expect(seen.get(k), `${e.id} repeats ${seen.get(k)}`).toBeUndefined();
      seen.set(k, e.id!);
      expect(isGeneralAttacked(p.board, opposite(p.turn)), e.id).toBe(false);
    }
    const everything = [...allUnits.flatMap((u) => [...u.lessons.flatMap((l) => l.exercises), ...(u.pool ?? [])]), ...Object.values(poolFiles).flatMap((f) => f.items as Exercise[])];
    for (const c of pool)
      for (const other of everything) if (c.id !== other.id && nearDuplicate(positionOf(c), positionOf(other))) throw Error(`${c.id} ~ ${other.id}`);
  });

  it('old rows (05 §4, T2): both old cards as they were, one repaired defence of each old lesson; no legacy text key; seeds re-create every other position', () => {
    const from: Record<string, string> = {};
    for (const e of own) {
      const src = e.source!,
        p = positionOf(e);
      expect(JSON.stringify({ ...e, source: null }), e.id).not.toMatch(/u9l3|u11l3/);
      if (src.kind === 'legacy' || src.kind === 'derived') {
        from[e.id!] = (src.legacyRef ?? src.derivedFrom)!;
        expect(e.type).toBe(old(from[e.id!]).type);
        if (src.kind === 'legacy') expect(p, e.id).toEqual(positionOf(old(from[e.id!])));
        else expect(src.transform).toEqual(['edit-pieces']);
        continue;
      }
      const i06 = src.generator === 'i06-patterns';
      expect(src, e.id).toMatchObject({ kind: 'generated', generator: i06 ? 'i06-patterns' : 'i07-patterns', generatorVersion: i06 ? I06_VERSION : GENERATOR_VERSION });
      expect(toFen((i06 ? sampleI06 : sample)(String(src.seed))!), e.id).toBe(toFen(p));
      expect(e.side, e.id).toBe(p.turn);
    }
    expect(from).toEqual({ 'i07l1-01': 'u9l3#0', 'i07l1-02': 'u9l3#5', 'i07l1-05': 'u11l3#0', 'i07l1-06': 'u11l3#1' });
    // the repairs (docs/curriculum-upgrade/i07-plan.md): a Red Soldier added; a Chariot in place of the hanging Horse, the Elephant moved. The stored answer of u9l3#5 stays
    expect(pieces(byId('i07l1-02'))).toEqual({ ...pieces(old('u9l3#5')), d5: 'P' });
    expect((byId('i07l1-02') as MoveExercise).solution).toEqual((old('u9l3#5') as MoveExercise).solution);
    const { f3: _horse, c0, ...rest } = pieces(old('u11l3#1'))!;
    expect(pieces(byId('i07l1-06'))).toEqual({ ...rest, h3: 'R', g4: c0 });
  });

  it('the threat is shown (field `threat`) on every card and every G2 item, and nowhere else', () => {
    for (const e of own) expect('threat' in e, e.id).toBe(e.type === 'learn' || (e as MoveExercise).assist === 'G2');
  });
});

/** The class of the given moves, and of every move that has the class `target`. */
function verdicts(id: string, threat: string) {
  const e = byId(id) as LearnExercise,
    p = positionOf(e),
    t = threatened(p, threat),
    classes = classesOf(id, p);
  expect(step(e.threat!), 'the arrow').toBe(t.moves[0]);
  return { p, t, classes, right: [...classes].filter(([, c]) => c.cls === 'target').map(([k]) => k) };
}

/** The position after a line of moves, and the moves that end on a point (captures when an enemy piece stands there). */
const play = (p: Position, ...line: string[]) => line.reduce(after, p);
const onto = (p: Position, point: string) => legalMoves(p).filter((m) => squareName(m.to) === point).map(keyOf);
const typeOn = (p: Position, k: string) => p.board[mv(p, k).to]?.type;

// A card is read, not solved, so nothing else would notice a false sentence: each test proves every statement of its text (`<id>.text`).
describe('i07 cards', () => {
  it('i07l1-01 (i07.m1): one move stops the mate in one, and then mate in two follows: the defence comes too late', () => {
    const e = byId('i07l1-01') as LearnExercise,
      p = positionOf(e);
    expect(matesIn1(flip(p)).map((m) => m.move)).toEqual([step(e.threat!)]);
    expect(legalMoves(p).filter((m) => !hasForcedWin(makeMove(p, m), 1)).map(keyOf)).toEqual(['g9-e8']);
    // the General can step to the middle when the old threat comes, but another check forces mate
    expect(legalMoves(play(p, 'g9-e8', step(e.threat!))).map(keyOf)).toContain('f1-e1');
    const z = after(p, 'g9-e8');
    expect(gives(z, mv(z, 'b3-b1'))).toBe(true);
    expect(forcedWinMoves(z, 2).map(keyOf)).toContain('b3-b1');
  });
  it('i07l1-05: no mate in one, but the Horse check forces mate in two; only two moves stop it', () => {
    const e = byId('i07l1-05') as LearnExercise,
      p = positionOf(e),
      o = flip(p);
    expect(matesIn1(o)).toEqual([]);
    expect(forcedWinMoves(o, 2).map(keyOf)).toEqual([step(e.threat!)]);
    expect(gives(o, mv(o, 'd3-b2'))).toBe(true);
    // the General has two answers to the check, and each one is mated in its own way
    const z = after(o, 'd3-b2');
    expect(Object.fromEntries(legalMoves(z).map((m) => [keyOf(m), matesIn1(makeMove(z, m)).map((x) => x.move)]))).toEqual({ 'd1-e1': ['a0-a1'], 'd1-d0': ['a0-c0'] });
    expect([typeOn(z, 'd1-d0'), typeOn(after(z, 'd1-d0'), 'a0-c0')]).toEqual(['soldier', 'elephant']);
    expect(legalMoves(p).filter((m) => !hasForcedWin(makeMove(p, m), 1) && !hasForcedWin(makeMove(p, m), 2)).map(keyOf).sort()).toEqual(['d1-d0', 'd2-e1']);
  });
  it('i07l2-01: taking the attacking Chariot, an even exchange, is the only defence', () => {
    const { p, classes, right } = verdicts('i07l2-01', 'mate1 d8-d9');
    expect(right).toEqual(['g9-g8']);
    expect([p.board[mv(p, 'g9-g8').from]!.type, p.board[mv(p, 'g9-g8').to]!.type]).toEqual(['chariot', 'chariot']);
    // the Advisor move stops the mate in one only: g8-e8+ takes it, and mate follows
    expect(classes.get('f9-e8')).toEqual({ cls: 'error', mate: 2 });
    // the second Chariot cuts off the escape: without it the threat is no mate. It is taken back, and the last Chariot alone does not mate within ten plies
    const o = flip(p);
    expect(matesIn1({ ...o, board: o.board.map((x, i) => (squareName(i) === 'g8' ? null : x)) })).toEqual([]);
    expect(onto(after(p, 'g9-g8'), 'g8')).toEqual(['d8-g8']);
    expect(keepsOver(p, 'g9-g8', 10, -1.5, 400_000)).toBe(true);
  }, 120000);
  it('i07l2-04 (i07.m3): two trades of Chariots; one removes the attacker, the other one loses', () => {
    const { p, t, classes, right } = verdicts('i07l2-04', 'mate1 a8-a9');
    expect(right).toEqual(['a9-a8']);
    for (const k of ['a9-a8', 'b5-b8']) expect([p.board[mv(p, k).from]!.type, p.board[mv(p, k).to]!.type], k).toEqual(['chariot', 'chariot']);
    expect(classes.get('b5-b8')!.cls).toBe('error');
    expect(misconceptionOf(p, 'b5-b8', t, classes.get('b5-b8')!.mate)).toBe('i07.m3');
    expect(onto(after(p, 'a9-a8'), 'a8')).toEqual(['b8-a8']);
    // after the wrong one the attacker takes the Chariot with check; the General's step loses the Advisor, the only other answer the second Chariot
    const z = play(p, 'b5-b8', 'a8-a9');
    expect([typeOn(after(p, 'b5-b8'), 'a8-a9'), isGeneralAttacked(z.board, z.turn), legalMoves(z).map(keyOf).sort()]).toEqual(['chariot', true, ['b8-b9', 'e9-e8']]);
    expect([typeOn(after(z, 'e9-e8'), 'a9-f9'), onto(play(z, 'e9-e8', 'a9-f9'), 'f9'), onto(after(z, 'b8-b9'), 'b9')]).toEqual(['advisor', [], ['a9-b9']]);
  }, 120000);
  it('i07l3-01: the counter-threat: mate if the Elephant takes the Cannon, a loss of material after the best answer; moving the Cannon wins less', () => {
    const { p, right } = verdicts('i07l3-01', 'capture g9-i7 (i7)');
    expect(isQuiet(p, mv(p, 'i6-c6'))).toBe(true);
    // the Cannon can simply move away, but that wins less than the counter-threat
    const gain = (k: string) => moveScore(p, mv(p, k), 6) - bal(p);
    const cannon = right.filter((k) => k.startsWith('i7-'));
    expect(cannon.sort()).toEqual(['i7-e7', 'i7-g7', 'i7-h7', 'i7-i8', 'i7-i9']);
    for (const k of cannon) expect(gain(k), k).toBeLessThan(gain('i6-c6'));
    const q = after(p, 'i6-c6');
    expect(matesIn1(flip(q)).map((m) => m.move)).toEqual(['c6-c9']);
    expect(matesIn1(after(q, 'g9-i7')).map((m) => m.move)).toEqual(['c6-c9']);
    // whatever the opponent answers, ten plies on the learner is at least 2 points up
    expect(keepsOver(p, 'i6-c6', 10, 1.5)).toBe(true);
    // d9-e9 is the best answer: every other one is mated or loses the Chariot (9 points)
    const ahead = (r: string) => searchScore(after(q, r), 4) - bal(p);
    expect(ahead('d9-e9')).toBeLessThan(9);
    for (const r of legalMoves(q).map(keyOf)) if (r !== 'd9-e9') expect(ahead(r), r).toBeGreaterThanOrEqual(9);
    // then the Cannon is out of reach and attacks the Chariot, which the General protected until it moved
    const hit = (z: Position) => play(flip(after(z, 'i7-i8')), 'i8-d8');
    expect(typeOn(flip(play(q, 'd9-e9', 'i7-i8')), 'i8-d8')).toBe('chariot');
    expect(onto(play(q, 'd9-e9', 'i7-i8'), 'i8')).toEqual([]);
    expect([onto(hit(flip(q)), 'd8'), onto(hit(after(q, 'd9-e9')), 'd8')]).toEqual([['d9-d8'], []]);
  }, 120000);
  it('i07l3-04 (i07.m2): every counter-attack is too slow; only two quiet guards hold', () => {
    const { p, t, classes, right } = verdicts('i07l3-04', 'mate1 h6-f6');
    expect(right.sort()).toEqual(['g2-f2', 'i1-f1']);
    const slow = [...classes].filter(([k, c]) => c.cls === 'error' && misconceptionOf(p, k, t, c.mate) === 'i07.m2');
    expect(slow.length).toBeGreaterThanOrEqual(10);
    for (const [k, c] of slow) expect(c.mate, k).toBe(1);
    expect(slow.map(([k]) => k)).toContain('i1-i0');
    expect(gives(p, mv(p, 'i1-i0'))).toBe(false);
    expect(matesIn1(after(p, 'i1-i0')).map((m) => m.move)).toContain('h6-f6');
    expect([onto(play(p, 'i1-f1', 'h6-f6'), 'f6'), onto(play(p, 'g2-f2', 'h6-f6'), 'f6')]).toEqual([['f1-f6'], ['f2-f6']]);
  }, 120000);
  it('i07l4-01 (i07.m1): six moves stop the mate, five of them lose material', () => {
    const { p, t, classes, right } = verdicts('i07l4-01', 'mate1 d6-f7');
    expect(right).toEqual(['d9-d7']);
    expect([...classes].filter(([k, c]) => c.cls === 'error' && misconceptionOf(p, k, t, c.mate) === 'i07.m1')).toHaveLength(5);
    expect([...classes.values()].filter((c) => c.mate !== 1)).toHaveLength(6);
    // five of them open an exit; the sixth takes the Horse and is taken. After the right one the Chariot stands in front of the General and meets the next check
    for (const k of ['d9-a9', 'd9-b9', 'd9-c9', 'd9-d8', 'd9-d7']) expect(legalMoves(play(p, k, 'd6-f7')).map(keyOf), k).toContain('e9-d9');
    expect([typeOn(p, 'd9-d6'), onto(after(p, 'd9-d6'), 'd6')]).toEqual(['horse', ['f6-d6']]);
    expect(onto(play(p, 'd9-d7', 'd6-f7', 'e9-d9', 'f6-d6'), 'd6')).toEqual(['d7-d6']);
  }, 120000);
});

describe('i07: the learner is threatened with mate and mates first', () => {
  it('three races', () => expect(races.map((e) => e.id)).toEqual(['i07l3-02', 'i07l3-05', 'i07-c09']));
  for (const e of races)
    it(`${e.id}: one check mates in two against every reply; no other first move does; the opponent's mate is real`, () => {
      const p = positionOf(e),
        [first, reply, second] = e.solution.map(step);
      expect(isGeneralAttacked(p.board, p.turn)).toBe(false);
      const threats = matesIn1(flip(p)).map((m) => m.move);
      expect(threats).toHaveLength(1);
      if (e.threat) expect(step(e.threat)).toBe(threats[0]);
      expect([e.goal, e.moves]).toEqual(['checkmate', 2]);
      expect(hasForcedWin(p, 1)).toBe(false);
      expect(forcedWinMoves(p, 2).map(keyOf)).toEqual([first]);
      expect(winningMoves(e, p, 0).map(keyOf)).toEqual([first]);
      expect(gives(p, mv(p, first))).toBe(true);
      const a = after(p, first);
      for (const r of legalMoves(a)) expect(matesIn1(makeMove(a, r)).some((m) => m.check), keyOf(r)).toBe(true);
      expect(bestCombinationReplies(e, a, 1).map(keyOf)).toContain(reply);
      const z = after(after(a, reply), second);
      expect([isGeneralAttacked(z.board, z.turn), legalMoves(z).length]).toEqual([true, 0]);
      const neutral = e.assist === 'G0';
      expect(e.prompt).toBe(neutral ? `a03.n.${e.side}` : 'i07.p.race');
      expect(e.hints).toEqual(neutral ? undefined : ['i07.h.race']);
      expect(!!e.feedback).toBe(e.assist !== 'G2');
      if (e.feedback) expect(gives(p, mv(p, e.feedback.temptingAlternative.move)), 'the tempting move is a check').toBe(true);
      // no other first move mates later: the opponent mates within two, or some reply leaves no forced mate within four more moves
      for (const m of legalMoves(p).filter((x) => keyOf(x) !== first)) {
        const q = makeMove(p, m);
        expect(hasForcedWin(q, 1) || hasForcedWin(q, 2) || escapes(p, m, 2).some((r) => holds(p, m, r)), `${keyOf(m)} mates too, only later`).toBe(true);
      }
    }, 120000);
});

