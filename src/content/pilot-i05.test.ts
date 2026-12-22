// Proofs for unit i05 (S3.6.a, Cannon mating patterns and their defence): lessons/i05-cannon-mates.json and
// assessment/i05-check.json: structure, sources, the attacking items. The defending items are in pilot-i05-defence.test.ts.
import { describe, expect, it } from 'vitest';
import { forcedWinMoves, hasForcedWin, isGeneralAttacked, legalMoves, makeMove, opposite, toFen } from '../engine';
import { assembleCheckForm } from '../assessment/checks';
import { positionOf } from '../lessons/answers';
import { bestCombinationReplies, winningMoves } from '../lessons/combination';
import { formatMove } from '../notation/format';
import { classicHorse, matesIn1, openLineNoCheck, patternOf, sample, type Pattern } from './i05-patterns';
import { gives } from './i04-patterns';
import { nearDuplicate } from './near-duplicate';
import { normalKey } from './normalize';
import { poolFiles } from './pools';
import { allUnits } from './index';
import type { AssessmentItem, ChoiceExercise, CombinationExercise, Exercise, LearnExercise, MoveExercise } from './types';
import { i05, practice, pool, own, byId, lessonOf, texts, languages, keyOf, mv, after, bestReplyKeys, notation } from './i05-test-lib';

const PATTERN: Record<string, Pattern> = { i05l1: 'double', i05l2: 'smothered', i05l3: 'horse' };
const legacyItems = allUnits.find((u) => u.id === 'u7')!.lessons;
const legacy = (ref: string) => legacyItems.find((l) => l.id === ref.split('#')[0])!.exercises[Number(ref.split('#')[1])];
const step = (e: CombinationExercise, i: number) => `${e.solution[i].from}-${e.solution[i].to}`;
/** The pattern an attacking item finishes with (the transfer item i05l4-10 is a Double Cannon). */
const patternFor = (e: Exercise) => PATTERN[lessonOf(e)] ?? 'double';

describe('unit i05 (S3.6.a)', () => {
  it('follows 02 i05: four lessons, learn cards first, the Intermediate ladder, both colours, strands TC and DE, a card per misconception', () => {
    expect(i05.track).toBe('intermediate');
    expect(i05.pool).toBeUndefined();
    expect(i05.lessons.map((l) => l.id)).toEqual(['i05l1', 'i05l2', 'i05l3', 'i05l4']);
    expect(i05.lessons.map((l) => l.exercises.filter((e) => e.type === 'learn').length)).toEqual([2, 1, 1, 2]);
    for (const l of i05.lessons) expect(l.exercises.findLastIndex((e) => e.type === 'learn')).toBeLessThan(l.exercises.findIndex((e) => e.type !== 'learn'));
    expect(i05.lessons.map((l) => l.exercises.filter((e) => e.type !== 'learn').map((e) => e.assist))).toEqual([
      ['G2', 'G2', 'G1', 'G1', 'G1', 'G0', 'G0'],
      ['G2', 'G2', 'G1', 'G1', 'G1', 'G0', 'G0'],
      ['G2', 'G2', 'G1', 'G1', 'G1', 'G0', 'G0'],
      ['G2', 'G2', 'G1', 'G1', 'G1', 'G0', 'TR', 'G0'],
    ]);
    expect(practice.every((e) => e.critical === false)).toBe(true);
    for (const e of own) if (e.type !== 'learn') expect(e.strand, e.id).toBe(lessonOf(e) === 'i05l4' && e.id !== 'i05l4-10' ? 'DE' : 'TC');
    for (const side of ['red', 'black']) expect(practice.filter((e) => e.side === side).length * 3).toBeGreaterThanOrEqual(practice.length);
    // i05l4: as Black, stop the mate one move early; the two transfer items defend as Black and attack as Red (02 i05)
    expect(practice.filter((e) => lessonOf(e) === 'i05l4').map((e) => e.side)).toEqual([...Array(7).fill('black'), 'red']);
    expect(own.every((e) => e.version === 1 && ['verified', 'reviewed'].includes(e.status!))).toBe(true);
    expect(new Set(own.map((e) => e.status)).size).toBe(1);
    expect(byId('i05l1-02').misconceptions).toEqual(['i05.m1', 'i05.m3']);
    expect(byId('i05l4-02').misconceptions).toEqual(['i05.m2']);
  });

  it('check pool: 16 items (3 · 3 · 3 · 7), G0, neutral prompts, no hints, 7–9 Black, the seven defending items critical', () => {
    expect(poolFiles['i05-check']).toMatchObject({ id: 'i05-check', kind: 'check', unit: 'i05', primaryStrand: 'TC' });
    expect(i05.lessons.map((l) => pool.filter((i) => i.objective === l.id).length)).toEqual([3, 3, 3, 7]);
    for (const i of pool as (AssessmentItem & { hints?: unknown; prompt?: string })[]) {
      expect(i, i.id).toMatchObject({ unit: 'i05', assist: 'G0', critical: i.objective === 'i05l4' });
      expect(i.hints, i.id).toBeUndefined();
      expect(i.prompt, i.id).toMatch(/^i0[35]\.n\./);
    }
    const black = pool.filter((i) => i.side === 'black').length;
    expect(black).toBeGreaterThanOrEqual(7);
    expect(black).toBeLessThanOrEqual(9);
  });

  it('builds two forms of 8 (6 own + 2 interleaved); at least a third of the own items defend, a critical item, nothing exposed', () => {
    const earlier = [...Array.from({ length: 10 }, (_, n) => `b${String(n + 1).padStart(2, '0')}-check`), 'i01-check', 'i02-check', 'i03-check', 'i04-check'].flatMap((p) => poolFiles[p].items as AssessmentItem[]);
    const base = { unit: 'i05', objectives: i05.lessons.map((l) => l.id), primaryStrand: 'TC' as const, poolId: 'i05-check', assessmentVersion: 1, own: pool, earlier };
    for (let start = 1; start <= 10; start++) {
      const exposed = new Set<string>();
      for (const attempt of [0, 1]) {
        const r = assembleCheckForm({ ...base, exposed, seed: start * 10 + attempt });
        expect(r.ok, `seed ${start}, attempt ${attempt}`).toBe(true);
        if (!r.ok) continue;
        const mine = r.form.items.filter((i) => i.unit === 'i05');
        expect(r.form.items).toHaveLength(8);
        expect(mine).toHaveLength(6);
        expect(mine.filter((i) => i.strand === 'DE').length, `seed ${start}, attempt ${attempt}`).toBeGreaterThanOrEqual(3);
        expect(r.form.items.filter((i) => i.side === 'black').length).toBeGreaterThanOrEqual(3);
        expect(mine.some((i) => i.critical)).toBe(true);
        expect(r.form.exposedCount).toBe(0);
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

  it('reuses all of u7l1–u7l3 with their positions and lines (T2, 05 §4), no legacy text key; seeds re-create every other position', () => {
    const refs: string[] = [];
    for (const e of own) {
      const src = e.source!,
        p = positionOf(e);
      expect(JSON.stringify({ ...e, source: null }), e.id).not.toMatch(/u7l\d/);
      if (src.kind === 'legacy') {
        const old = legacy(src.legacyRef!);
        refs.push(src.legacyRef!);
        expect(p, e.id).toEqual(positionOf(old));
        if (e.type !== 'learn') expect((e as MoveExercise).solution).toEqual((old as MoveExercise).solution);
        continue;
      }
      expect(src, e.id).toMatchObject({ kind: 'generated', generator: 'i05-patterns', generatorVersion: '1' });
      expect(toFen(sample(String(src.seed))!), e.id).toBe(toFen(p));
      expect(e.side, e.id).toBe(p.turn);
    }
    expect(refs.sort()).toEqual(['u7l1', 'u7l2', 'u7l3'].flatMap((l) => [0, 1, 2, 3, 4, 5].map((i) => `${l}#${i}`)));
  });

  it('texts: no ICCS square name, no placeholder; independent prompts name no pattern, piece or threat (03 §4.2)', () => {
    const keys = Object.keys(texts).filter((k) => /^i05[.l-]/.test(k));
    expect(keys.length).toBeGreaterThan(120);
    for (const k of keys)
      for (const l of languages) {
        expect(texts[k][l], `${k} ${l}`).not.toMatch(/\b[a-i][0-9]\b/);
        expect(texts[k][l], `${k} ${l}`).not.toContain('TODO');
      }
    for (const e of [...pool, ...practice.filter((x) => x.assist === 'G0' || x.assist === 'TR')])
      for (const l of languages) expect(texts[(e as { prompt: string }).prompt][l].toLowerCase()).not.toMatch(/cannon|screen|double|smother|behind|threat|defend|stop|pháo|ngòi|muộn|dọa|phòng thủ|ngăn/);
  });
});

describe('i05 cards', () => {
  it('the three legacy cards show the finished pattern', () => {
    for (const [lesson, pattern] of Object.entries(PATTERN)) expect(patternOf(positionOf(byId(`${lesson}-01`)))).toBe(pattern);
  });
  it('i05l1-02 (i05.m1, i05.m3): the Cannon on the open line gives no check; the second Cannon in between mates, because both side points hold Advisors', () => {
    const e = byId('i05l1-02') as LearnExercise,
      p = positionOf(e);
    expect(isGeneralAttacked(p.board, 'black')).toBe(false);
    expect(matesIn1(p)).toEqual([{ move: 'g7-e7', pattern: 'double' }]);
    notation(p, mv(p, 'g7-e7'), e.text);
    // without the Advisor on d9 the General steps off the line
    const board = p.board.slice();
    board[9 * 9 + 3] = null;
    const z = makeMove({ ...p, board }, mv(p, 'g7-e7'));
    expect(isGeneralAttacked(z.board, 'black')).toBe(true);
    expect(legalMoves(z).map(keyOf)).toContain('e9-d9');
  });
});

for (const e of own)
  if (e.type === 'combination' || (e.type === 'move' && e.goal.kind === 'checkmate')) {
    const id = e.id!,
      p = positionOf(e),
      generated = e.source!.kind === 'generated',
      pattern = patternFor(e);
    it(`${id}: ${e.type === 'move' ? 'mate in one' : 'mate in two after every reply'} with the pattern; the texts name the line and refute the tempting move`, () => {
      let wins: string[];
      if (e.type === 'move') {
        const k = `${e.solution.from}-${e.solution.to}`,
          z = after(p, k);
        wins = matesIn1(p).map((m) => m.move);
        expect(wins).toEqual([k]);
        expect(patternOf(z)).toBe(pattern);
        // The classic Horse also takes exits; in u7l3#3 it is only the screen, and the prompt says so (content review).
        if (pattern === 'horse') expect(classicHorse(z)).toBe(id !== 'i05l3-04');
        if (e.assist !== 'G0') expect(e.prompt).toBe(id === 'i05l3-04' ? 'i05.p.horse.screen' : `i05.p.${pattern}.mate1`);
        notation(p, mv(p, k), e.explanation!);
      } else {
        expect(e.moves).toBe(2);
        expect(hasForcedWin(p, 1)).toBe(false);
        wins = forcedWinMoves(p, 2).map(keyOf);
        expect(winningMoves(e, p, 0).map(keyOf).sort()).toEqual([...wins].sort());
        if (generated) expect(wins).toEqual([step(e, 0)]);
        else expect(wins).toContain(step(e, 0));
        const a = after(p, step(e, 0));
        // against every reply a mate follows; against every best defence the pattern itself mates
        for (const r of legalMoves(a)) expect(matesIn1(makeMove(a, r)).length, keyOf(r)).toBeGreaterThan(0);
        const best = bestCombinationReplies(e, a, 1);
        expect(best.map(keyOf)).toContain(step(e, 1));
        for (const r of best) expect(matesIn1(makeMove(a, r)).map((m) => m.pattern), keyOf(r)).toContain(pattern);
        const b = after(a, step(e, 1)),
          z = after(b, step(e, 2));
        expect(patternOf(z)).toBe(pattern);
        if (pattern === 'horse') expect(classicHorse(z)).toBe(true);
        notation(p, mv(p, step(e, 0)), e.explanation!);
        notation(b, mv(b, step(e, 2)), e.explanation!);
        if (e.hints) expect(e.hints).toEqual([`i05.h.${pattern}`]);
      }
      if (e.assist === 'G2') return;
      const t = e.feedback!.temptingAlternative;
      expect(wins).not.toContain(t.move);
      expect(e.feedback!.purpose).toBe(`i05.fb.${pattern}.purpose`);
      const br = bestReplyKeys(p, t.move);
      for (const l of languages) {
        expect(texts[t.text][l], `${id} ${l}`).toContain(formatMove(mv(p, t.move), p, 'traditional', l));
        expect(br.keys.some((k) => texts[t.text][l].includes(formatMove(mv(br.after, k), br.after, 'traditional', l))), `${id} ${l} answer`).toBe(true);
      }
    }, 120000);
  }

for (const id of ['i05l1-08', 'i05-c03', 'i05-c06'])
  it(`${id}: one checkmate, a Cannon on an open line that gives no check (i05.m1), a check that is not mate (i05.m3)`, () => {
    const e = byId(id) as ChoiceExercise,
      p = positionOf(e);
    const [right, open, check] = [e.options.find((o) => o.correct)!, e.options.find((o) => o.misconception === 'i05.m1')!, e.options.find((o) => o.misconception === 'i05.m3')!];
    expect(e.options).toHaveLength(3);
    expect(matesIn1(p)).toEqual([{ move: right.move, pattern: patternFor(e) }]);
    notation(p, mv(p, right.move!), right.feedback);
    expect(openLineNoCheck(p, mv(p, open.move!))).toBe(true);
    expect(gives(p, mv(p, check.move!))).toBe(true);
    const q = after(p, check.move!);
    expect(legalMoves(q).length).toBeGreaterThan(0);
    for (const l of languages) expect(legalMoves(q).some((r) => texts[check.feedback][l].includes(formatMove(r, q, 'traditional', l))), l).toBe(true);
  });
