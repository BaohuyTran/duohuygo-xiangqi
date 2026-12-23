// Proofs for unit i06 (S3.6.b, Horse and Chariot mating patterns and their defence): lessons/i06-horse-and-chariot-mates.json and
// assessment/i06-check.json: structure, sources, check forms, cards and the attacking items. The defending items are in
// pilot-i06-defence.test.ts, the texts in pilot-i06-texts.test.ts.
import { describe, expect, it } from 'vitest';
import { forcedWinMoves, hasForcedWin, isGeneralAttacked, legalMoves, makeMove, opposite, squareName, toFen, type Position } from '../engine';
import { assembleCheckForm } from '../assessment/checks';
import { positionOf } from '../lessons/answers';
import { bestCombinationReplies, winningMoves } from '../lessons/combination';
import { gives } from './i04-patterns';
import { patternOf as cannonPattern, sample as sampleI05 } from './i05-patterns';
import { anatomy, checkersOf, escapes, GENERATOR_VERSION, holds, isQuiet, matesIn1, patternsOf, sample, type Pattern } from './i06-patterns';
import { nearDuplicate } from './near-duplicate';
import { normalKey } from './normalize';
import { poolFiles } from './pools';
import { allUnits } from './index';
import type { AssessmentItem, ChoiceExercise, CombinationExercise, Exercise, LearnExercise, MoveExercise } from './types';
import { i06, practice, unitPool, pool, own, byId, lessonOf, keyOf, mv, after } from './i06-test-lib';

const LESSON_PATTERN: Record<string, Pattern> = { i06l1: 'trough', i06l2: 'chariots', i06l3: 'chariot-horse', i06l4: 'general' };
/** The finished mates that show something else than exactly the pattern of their lesson (docs/curriculum-upgrade/i06-plan.md §4). */
const SHOWS: Record<string, Pattern[]> = {
  'i06l1-01': ['trough', 'general'],
  'i06l1-03': ['trough', 'general'],
  'i06l1-04': ['trough', 'general'],
  'i06l1-05': [], // the General in the corner of the palace, the Horse one rank lower: prompt `i06.p.side.mate1`, no pattern name
  'i06l1-06': ['trough', 'general'],
  'i06l2-05': ['chariots', 'general'],
  'i06l3-04': ['general'], // the Horse only drives the General; the text names the General
  'i06l4-04': ['chariot-horse', 'general'],
  'i06l4-07': ['trough', 'general'],
  'i06-p01': ['general'], // the Horse on the board plays no part: prompt `i06.p.chariot.mate2`
  'i06-p02': ['general'],
};
const u8 = allUnits.find((u) => u.id === 'u8')!.lessons;
const legacy = (ref: string) => u8.find((l) => l.id === ref.split('#')[0])!.exercises[Number(ref.split('#')[1])];
const step = (s: { from: string; to: string }) => `${s.from}-${s.to}`;
type Attack = CombinationExercise | MoveExercise;
const attacks = own.filter((e) => e.type === 'combination' || (e.type === 'move' && e.goal.kind === 'checkmate')) as Attack[];
const picks = own.filter((e) => e.type === 'choice' && e.strand === 'TC') as ChoiceExercise[];
const lineOf = (e: Attack) => (e.type === 'combination' ? e.solution : [e.solution]).map(step);
const names = (p: Position, squares: number[]) => squares.map((s) => p.board[s]!.type).sort();

describe('unit i06 (S3.6.b)', () => {
  it('follows 02 i06: five lessons, learn cards first, the Intermediate ladder, both colours, strands TC and DE, a card per misconception', () => {
    expect(i06.track).toBe('intermediate');
    expect(i06.lessons.map((l) => l.id)).toEqual(['i06l1', 'i06l2', 'i06l3', 'i06l4', 'i06l5']);
    expect(i06.lessons.map((l) => l.exercises.filter((e) => e.type === 'learn').length)).toEqual([2, 1, 1, 1, 2]);
    for (const l of i06.lessons) expect(l.exercises.findLastIndex((e) => e.type === 'learn')).toBeLessThan(l.exercises.findIndex((e) => e.type !== 'learn'));
    expect(i06.lessons.map((l) => l.exercises.filter((e) => e.type !== 'learn').map((e) => e.assist))).toEqual([
      ['G2', 'G2', 'G1', 'G1', 'G0', 'G0'],
      ['G2', 'G2', 'G1', 'G1', 'G0', 'G0'],
      ['G2', 'G2', 'G1', 'G1', 'G0', 'G0'],
      ['G2', 'G2', 'G1', 'G1', 'G1', 'G0', 'TR'],
      ['G2', 'G2', 'G1', 'G1', 'G1', 'G0', 'G0', 'TR'],
    ]);
    expect(unitPool.map((e) => [e.id, (e as Attack).assist])).toEqual([['i06-p01', 'G1'], ['i06-p02', 'G1']]);
    for (const e of own) if (e.type !== 'learn' && !pool.includes(e as AssessmentItem)) expect(e, e.id).toMatchObject({ strand: lessonOf(e) === 'i06l5' ? 'DE' : 'TC', critical: false });
    for (const side of ['red', 'black']) expect(practice.filter((e) => e.side === side).length * 3).toBeGreaterThanOrEqual(practice.length);
    // each attack lesson has independent items as Black; i06l5 is played as Black: prophylaxis (02 i06)
    for (const l of i06.lessons.slice(0, 4)) expect(l.exercises.some((e) => e.type !== 'learn' && e.assist === 'G0' && e.side === 'black'), l.id).toBe(true);
    expect(i06.lessons[4].exercises.every((e) => e.side === 'black')).toBe(true);
    expect(own.every((e) => e.version === 1 && ['verified', 'reviewed'].includes(e.status!))).toBe(true);
    expect(new Set(own.map((e) => e.status)).size).toBe(1);
    expect(byId('i06l1-02').misconceptions).toEqual(['i06.m1', 'i06.m3']);
    expect(byId('i06l5-02').misconceptions).toEqual(['i06.m2']);
  });

  it('check pool: 16 items (3 · 3 · 3 · 3 · 4), G0, no hints, nine as Black, ten defend and are critical; prompts do not say that there is a mate', () => {
    expect(poolFiles['i06-check']).toMatchObject({ id: 'i06-check', kind: 'check', unit: 'i06', primaryStrand: 'TC' });
    expect(i06.lessons.map((l) => pool.filter((i) => i.objective === l.id).length)).toEqual([3, 3, 3, 3, 4]);
    for (const i of pool as (AssessmentItem & { hints?: unknown; prompt?: string })[]) {
      expect(i, i.id).toMatchObject({ unit: 'i06', assist: 'G0', critical: i.strand === 'DE' });
      expect(i.hints, i.id).toBeUndefined();
      expect(i.prompt, i.id).toBe(`${i.type === 'choice' ? 'i01.n.c' : 'a03.n'}.${i.side}`);
    }
    expect(pool.filter((i) => i.strand === 'DE')).toHaveLength(10);
    expect(pool.filter((i) => i.side === 'black')).toHaveLength(9);
  });

  it('builds two forms of 8 (6 own + 2 interleaved): every objective, at least 3 own items as defender, a third as Black, nothing exposed', () => {
    const units = [...Array.from({ length: 10 }, (_, n) => `b${String(n + 1).padStart(2, '0')}`), 'i01', 'i02', 'i03', 'i04', 'i05'];
    const earlier = units.flatMap((u) => poolFiles[`${u}-check`].items as AssessmentItem[]);
    const base = { unit: 'i06', objectives: i06.lessons.map((l) => l.id), primaryStrand: 'TC' as const, poolId: 'i06-check', assessmentVersion: 1, own: pool, earlier };
    for (let start = 1; start <= 10; start++) {
      const exposed = new Set<string>();
      for (const attempt of [0, 1]) {
        const at = `seed ${start}, attempt ${attempt}`;
        const r = assembleCheckForm({ ...base, exposed, seed: start * 10 + attempt });
        expect(r.ok, at).toBe(true);
        if (!r.ok) continue;
        const mine = r.form.items.filter((i) => i.unit === 'i06');
        expect(r.form.items, at).toHaveLength(8);
        expect(mine, at).toHaveLength(6);
        expect(new Set(mine.map((i) => i.objective)).size, at).toBe(5);
        expect(mine.filter((i) => i.strand === 'DE').length, at).toBeGreaterThanOrEqual(3);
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

  it('reuses all 22 rows of u8l1–u8l4 with their positions and lines (T2, 05 §4), no legacy text key; seeds re-create every other position', () => {
    const refs: string[] = [];
    for (const e of own) {
      const src = e.source!,
        p = positionOf(e);
      expect(JSON.stringify({ ...e, source: null }), e.id).not.toMatch(/u8l\d/);
      if (src.kind === 'legacy') {
        const old = legacy(src.legacyRef!);
        refs.push(src.legacyRef!);
        expect(e.type).toBe(old.type);
        expect(p, e.id).toEqual(positionOf(old));
        if (e.type !== 'learn') expect((e as MoveExercise).solution).toEqual((old as MoveExercise).solution);
        continue;
      }
      const seed = String(src.seed);
      if (src.generator === 'i05-patterns') expect([e.id, toFen(sampleI05(seed)!)]).toEqual(['i06l5-09', toFen(p)]);
      else {
        expect(src, e.id).toMatchObject({ kind: 'generated', generator: 'i06-patterns', generatorVersion: GENERATOR_VERSION });
        expect(toFen(sample(seed)!), e.id).toBe(toFen(p));
      }
      expect(e.side, e.id).toBe(p.turn);
    }
    const all = u8.flatMap((l) => l.exercises.map((_, i) => `${l.id}#${i}`));
    expect(all).toHaveLength(22);
    expect(refs.sort()).toEqual(all.sort());
  });
});

describe('i06 cards', () => {
  it('the first card of each attack lesson shows the finished pattern and marks the pieces it needs', () => {
    for (const [lesson, pattern] of Object.entries(LESSON_PATTERN)) {
      const e = byId(`${lesson}-01`) as LearnExercise,
        p = positionOf(e);
      expect(patternsOf(p), e.id).toEqual(SHOWS[e.id!] ?? [pattern]);
      expect([...e.highlight!].sort(), e.id).toEqual(anatomy(p)!.needed.map(squareName).sort());
    }
  });
  it('i06l1-02 (i06.m1, i06.m3): only one quiet move forces mate, whatever the reply; the check at once lets the General step out', () => {
    const p = positionOf(byId('i06l1-02'));
    expect(forcedWinMoves(p, 2).map(keyOf)).toEqual(['g8-f8']);
    expect(isQuiet(p, mv(p, 'g8-f8'))).toBe(true);
    for (const r of legalMoves(after(p, 'g8-f8'))) expect(matesIn1(makeMove(after(p, 'g8-f8'), r)).map((m) => m.move), keyOf(r)).toContain('a7-c8');
    expect(gives(p, mv(p, 'a7-c8'))).toBe(true);
    expect(escapes(p, mv(p, 'a7-c8'), 2).map(keyOf)).toEqual(['e9-f9']);
  });
});

describe('i06 attacks', () => {
  it('no practice item is left out: 30 mates and 3 contrast choices are proved here, the 18 defending items in pilot-i06-defence', () => {
    const all = own.filter((e) => e.type !== 'learn'),
      defending = all.filter((e) => e.strand === 'DE');
    expect([attacks.length, picks.map((e) => e.id), defending.length]).toEqual([30, ['i06l1-07', 'i06l2-06', 'i06-c01'], 18]);
    expect([...attacks, ...picks, ...defending].map((e) => e.id).sort()).toEqual(all.map((e) => e.id).sort());
  });
  for (const e of attacks) {
    const id = e.id!,
      p = positionOf(e),
      line = lineOf(e);
    it(`${id}: ${line.length === 1 ? 'the only mate in one' : 'one first move mates in two against every reply'}; the finish shows what its texts talk about`, () => {
      const wins = line.length === 1 ? matesIn1(p).map((m) => m.move) : forcedWinMoves(p, 2).map(keyOf);
      expect(wins).toEqual([line[0]]);
      let z = after(p, line[0]);
      if (e.type === 'combination') {
        expect(e.moves).toBe(2);
        expect(hasForcedWin(p, 1)).toBe(false);
        expect(winningMoves(e, p, 0).map(keyOf)).toEqual(wins);
        const a = z;
        for (const r of legalMoves(a)) expect(matesIn1(makeMove(a, r)).some((m) => m.check), keyOf(r)).toBe(true);
        const best = bestCombinationReplies(e, a, 1);
        expect(best.map(keyOf)).toContain(line[1]);
        // a generated position shows the pattern after every best defence; an old one at least in its stored line
        if (e.source!.kind === 'generated') for (const r of best) expect(matesIn1(makeMove(a, r)).flatMap((m) => m.patterns), keyOf(r)).toContain(LESSON_PATTERN[lessonOf(e)]);
        z = after(after(a, line[1]), line[2]);
      }
      expect(patternsOf(z)).toEqual(SHOWS[id] ?? [LESSON_PATTERN[lessonOf(e)]]);

      // the family of the prompt, hint and feedback fits the finish
      const need = names(z, anatomy(z)!.needed);
      const family = e.feedback?.purpose.split('.')[2];
      if (family === 'trough') expect(names(z, checkersOf(z))).toEqual(['horse']); // `key` speaks of a Horse that gives the check
      if (family === 'pair') expect(need.filter((t) => t === 'chariot')).toHaveLength(2);
      if (family === 'team' && id !== 'i06l3-04') expect(need).toEqual(expect.arrayContaining(['chariot', 'horse']));
      if (family === 'general') expect(need).toContain('general');
      if (e.assist === 'G2' || e.assist === 'G1') {
        const prompt = { 'i06l1-05': 'side', 'i06-p01': 'chariot', 'i06-p02': 'chariot' }[id] ?? { i06l1: 'trough', i06l2: 'pair', i06l3: 'team', i06l4: 'general' }[lessonOf(e)];
        expect(e.prompt).toBe(`i06.p.${prompt}.mate${line.length === 1 ? 1 : 2}`);
        if (e.type === 'combination') expect(e.hints).toEqual([`i06.h.${isQuiet(p, mv(p, line[0])) ? 'quiet' : prompt === 'chariot' ? 'general' : prompt}`]);
      } else {
        expect((e as CombinationExercise).hints).toBeUndefined();
        if (lessonOf(e) === id.slice(0, 5)) expect(e.prompt).toBe(e.assist === 'TR' ? `a03.n.${e.side}` : `i03.n.mate.${e.side}`);
      }
      expect(!!e.feedback).toBe(e.assist !== 'G2');
      if (!e.feedback) return;
      // the tempting move is a check (i06l1-06: a Horse jump whose leg is still blocked) that spoils the attack: some reply leaves
      // no forced mate within two moves
      const t = mv(p, e.feedback.temptingAlternative.move);
      expect(wins).not.toContain(keyOf(t));
      expect(gives(p, t)).toBe(id !== 'i06l1-06');
      expect(escapes(p, t, id === 'i06l2-04' ? 1 : 2).length).toBeGreaterThan(0); // i06l2-04 wins a Horse and mates later: its text says "not on the next move"
      // a prompt that states no number of moves may not refuse a slower forced mate (`generate-i06.ts slower` searches every first move)
      if (e.prompt.startsWith('a03.n.')) expect(escapes(p, t, 2).some((r) => holds(p, t, r)), `${keyOf(t)} mates too, only later`).toBe(true);
    }, 120000);
  }

  it('i06l4-08 (transfer) mixes the units: a Double Cannon of i05 that needs the General, on a fuller board', () => {
    const e = byId('i06l4-08') as CombinationExercise,
      p = positionOf(e);
    expect(cannonPattern(lineOf(e).reduce(after, p))).toBe('double');
    expect(p.board.filter(Boolean).length).toBeGreaterThanOrEqual(16);
  });

  for (const e of picks)
    it(`${e.id}: only the right quiet move forces mate in two; after the wrong checks (i06.m1) and the wrong quiet move (i06.m3) some reply leaves none within four more moves`, () => {
      const p = positionOf(e),
        right = e.options.find((o) => o.correct)!,
        wrong = e.options.filter((o) => !o.correct);
      expect(forcedWinMoves(p, 2).map(keyOf)).toEqual([right.move]);
      expect(hasForcedWin(p, 1)).toBe(false);
      expect(isQuiet(p, mv(p, right.move!))).toBe(true);
      const a = after(p, right.move!);
      for (const r of legalMoves(a)) expect(matesIn1(makeMove(a, r)).some((m) => m.patterns.includes(LESSON_PATTERN[lessonOf(e)])), keyOf(r)).toBe(true);
      // two checks and a quiet move: "take the option without a check" does not find the answer
      expect(wrong.map((o) => o.misconception)).toEqual(['i06.m1', 'i06.m1', 'i06.m3']);
      for (const o of wrong) {
        const m = mv(p, o.move!);
        expect(o.misconception === 'i06.m1' ? gives(p, m) : isQuiet(p, m), o.move).toBe(true);
        expect(escapes(p, m, 2).some((r) => holds(p, m, r)), o.move).toBe(true);
      }
      expect(e.misconceptions).toEqual(['i06.m1', 'i06.m3']);
    }, 120000);

  it('at least one quiet first move in every attack lesson and in the check (i06.m1)', () => {
    const quiet = [...attacks.filter((e) => isQuiet(positionOf(e), mv(positionOf(e), lineOf(e)[0]))), ...picks];
    for (const at of ['i06l1', 'i06l2', 'i06l3', 'i06l4']) expect(quiet.some((e) => e.id!.startsWith(`${at}-`)), at).toBe(true);
    expect(quiet.some((e) => pool.includes(e as unknown as AssessmentItem))).toBe(true);
  });
});
