// Proofs for unit i04 (S3.5.d, removing defenders, deflection, decoys and overload): lessons/i04-removing-defenders.json,
// its unit pool and assessment/i04-check.json. The "the sacrifice fails" decisions are proved in pilot-i04-sac.test.ts.
import { describe, expect, it } from 'vitest';
import { forcedWinMoves, hasForcedWin, isGeneralAttacked, legalMoves, makeMove, opposite, parseSquare, squareName, toFen } from '../engine';
import { assembleCheckForm } from '../assessment/checks';
import { positionOf } from '../lessons/answers';
import { bestCombinationReplies, winningMoves } from '../lessons/combination';
import { formatMove } from '../notation/format';
import { nearDuplicate } from './near-duplicate';
import { normalKey } from './normalize';
import { poolFiles } from './pools';
import { allUnits } from './index';
import { retiredLegacyUnits } from './retired-legacy';
import { boardWin, bestReplies, defendersOfTarget, gives, sample, unsound, type Motif } from './i04-patterns';
import type { AssessmentItem, ChoiceExercise, CombinationExercise, Exercise, LearnExercise, SelectSquaresExercise } from './types';
import {
  i04, lessonItems, unitPool, pool, own, practice, byId, texts, languages, keyOf, mv, after, gain4, gainAt, winsAt6, finite, bestReplyKeys,
  notation, tacticOf, claimOf,
} from './i04-test-lib';

const sq = parseSquare;
const legacyUnits = [...retiredLegacyUnits, ...allUnits.filter((u) => /^u\d+$/.test(u.id))];
const legacy = (ref: string): Exercise => {
  const [lesson, index] = ref.split('#');
  return legacyUnits.flatMap((u) => u.lessons).find((l) => l.id === lesson)!.exercises[Number(index)];
};
const first = (e: CombinationExercise) => `${e.solution[0].from}-${e.solution[0].to}`;
const step = (e: CombinationExercise, i: number) => `${e.solution[i].from}-${e.solution[i].to}`;

/** The motif each generated item and card is built on (named by `classify` from the engine's main line). */
const MOTIF: Record<string, Motif> = {
  'i04l1-01': 'remove', 'i04l1-02': 'remove', 'i04l1-03': 'remove', 'i04l1-05': 'remove', 'i04l1-06': 'remove', 'i04l1-07': 'remove', 'i04l1-08': 'remove',
  'i04l2-03': 'deflect', 'i04l2-06': 'deflect', 'i04l2-08': 'decoy', 'i04l2-09': 'deflect',
  'i04l3-01': 'overload', 'i04l3-02': 'overload', 'i04l3-03': 'overload', 'i04l3-04': 'overload', 'i04l3-05': 'overload', 'i04l3-06': 'overload', 'i04l3-07': 'overload',
  'i04l4-05': 'decoy',
  'i04-c01': 'remove', 'i04-c02': 'remove', 'i04-c03': 'remove', 'i04-c04': 'remove',
  'i04-c05': 'deflect', 'i04-c06': 'decoy', 'i04-c07': 'deflect', 'i04-c08': 'deflect',
  'i04-c09': 'overload', 'i04-c10': 'overload', 'i04-c11': 'overload', 'i04-c12': 'overload',
};
const LEGACY: Record<string, string> = {
  'i04l2-01': 'u10l1#0', 'i04l2-02': 'u11l2#0', 'i04l2-04': 'u10l1#1', 'i04l2-05': 'u10l1#2', 'i04l2-07': 'u11l2#1', 'i04-p01': 'u11l2#2', 'i04-p02': 'u11l2#3',
};

describe('unit i04 (S3.5.d)', () => {
  it('follows 02 i04: four lessons, learn cards first, the Intermediate ladder, both colours, strand TC, the two misconception cards', () => {
    expect(i04.track).toBe('intermediate');
    expect(i04.lessons.map((l) => l.id)).toEqual(['i04l1', 'i04l2', 'i04l3', 'i04l4']);
    expect(i04.lessons.map((l) => l.exercises.filter((e) => e.type === 'learn').length)).toEqual([2, 3, 1, 1]);
    for (const l of i04.lessons) {
      const firstPractice = l.exercises.findIndex((e) => e.type !== 'learn');
      expect(l.exercises.slice(0, firstPractice).every((e) => e.type === 'learn'), l.id).toBe(true);
      expect(l.exercises.slice(firstPractice).every((e) => e.type !== 'learn'), l.id).toBe(true);
    }
    expect(i04.lessons.map((l) => l.exercises.filter((e) => e.type !== 'learn').map((e) => e.assist))).toEqual([
      ['G2', 'G2', 'G1', 'G1', 'G0', 'G0'],
      ['G2', 'G2', 'G1', 'G1', 'G0', 'G0'],
      ['G2', 'G2', 'G1', 'G1', 'G0', 'G0'],
      ['G2', 'G2', 'G1', 'G1', 'G0', 'TR'],
    ]);
    expect(practice.every((e) => e.strand === 'TC' && e.critical === false)).toBe(true);
    expect(practice.filter((e) => e.side === 'black').length * 3).toBeGreaterThanOrEqual(practice.length);
    expect(practice.filter((e) => e.side === 'red').length * 3).toBeGreaterThanOrEqual(practice.length);
    expect(own.every((e) => e.version === 1 && ['verified', 'reviewed'].includes(e.status!))).toBe(true);
    expect(new Set(own.map((e) => e.status)).size).toBe(1);
    // the two misconceptions of 02 i04 each have a learn card carrying the tag (02 §7.10)
    expect(byId('i04l1-02').misconceptions).toEqual(['i04.m2']);
    expect(byId('i04l4-01').misconceptions).toEqual(['i04.m1']);
    // move items at G1 / G0 / TR carry the four feedback parts with a legal tempting move
    for (const e of own.filter((x) => ['combination', 'decision'].includes(x.type) && ['G1', 'G0', 'TR'].includes(x.assist ?? ''))) {
      expect(e.feedback, e.id).toMatchObject({ purpose: expect.any(String), keyReply: expect.any(String), commonError: expect.any(String) });
      mv(positionOf(e), e.feedback!.temptingAlternative.move);
    }
    expect(unitPool.map((e) => e.id)).toEqual(['i04-p01', 'i04-p02']);
  });

  it('check pool: 16 items, objectives 4 · 4 · 4 · 4, G0, neutral prompts, no hints or highlights, 7–9 Black, the four "sacrifice fails" items critical', () => {
    expect(pool).toHaveLength(16);
    expect(poolFiles['i04-check']).toMatchObject({ id: 'i04-check', kind: 'check', unit: 'i04', primaryStrand: 'TC' });
    expect(['i04l1', 'i04l2', 'i04l3', 'i04l4'].map((l) => pool.filter((i) => i.objective === l).length)).toEqual([4, 4, 4, 4]);
    expect(pool.every((i) => i.unit === 'i04' && i.assist === 'G0' && i.strand === 'TC')).toBe(true);
    for (const i of pool as (AssessmentItem & { hints?: unknown; highlight?: unknown; prompt?: string })[]) {
      expect(i.hints, i.id).toBeUndefined();
      expect(i.highlight, i.id).toBeUndefined();
      expect(i.prompt, i.id).toMatch(/^i0[23]\.n\./);
    }
    const black = pool.filter((i) => i.side === 'black').length;
    expect(black).toBeGreaterThanOrEqual(7);
    expect(black).toBeLessThanOrEqual(9);
    expect(pool.filter((i) => i.critical).map((i) => i.id)).toEqual(['i04-c13', 'i04-c14', 'i04-c15', 'i04-c16']);
    expect(pool.filter((i) => i.objective === 'i04l4').every((i) => i.critical)).toBe(true);
    // 02 i04 assessment: items where no sacrifice works (the decisions and the choice of i04l4)
    expect(new Set(pool.filter((i) => i.objective === 'i04l4').map((i) => i.type))).toEqual(new Set(['decision', 'choice']));
  });

  it('lesson and unit-pool positions have distinct normal forms (except the legacy card u11l2#0, which shows the position of u11l2#1); check items are not near duplicates of any item', () => {
    const seen = new Map<string, string>();
    for (const e of [...lessonItems, ...unitPool]) {
      const k = normalKey(positionOf(e));
      if (e.id === 'i04l2-07') expect(seen.get(k)).toBe('i04l2-02');
      else expect(seen.get(k), `${e.id} repeats ${seen.get(k)}`).toBeUndefined();
      seen.set(k, e.id!);
    }
    const everything = [
      ...allUnits.flatMap((u) => [...u.lessons.flatMap((l) => l.exercises), ...(u.pool ?? [])]),
      ...Object.values(poolFiles).flatMap((f) => f.items as Exercise[]),
    ];
    for (const c of pool)
      for (const other of everything) if (c.id !== other.id && nearDuplicate(positionOf(c), positionOf(other))) throw Error(c.id + ' ~ ' + other.id);
  });

  it('builds two forms of 8 (6 own + 2 interleaved items of earlier units; ≥ 3 Black, every objective, a critical item, nothing exposed)', () => {
    const earlier = [...Array.from({ length: 10 }, (_, n) => `b${String(n + 1).padStart(2, '0')}-check`), 'i01-check', 'i02-check', 'i03-check'].flatMap(
      (p) => poolFiles[p].items as AssessmentItem[],
    );
    const base = { unit: 'i04', objectives: i04.lessons.map((l) => l.id), primaryStrand: 'TC' as const, poolId: 'i04-check', assessmentVersion: 1, own: pool, earlier };
    const exposed = new Set<string>();
    for (const attempt of [1, 2]) {
      const r = assembleCheckForm({ ...base, exposed, seed: attempt });
      expect(r.ok, `attempt ${attempt}`).toBe(true);
      if (!r.ok) continue;
      expect(r.form.items).toHaveLength(8);
      expect(r.form.items.filter((i) => i.unit === 'i04')).toHaveLength(6);
      expect(r.form.items.filter((i) => i.side === 'black').length).toBeGreaterThanOrEqual(3);
      expect(r.form.items.some((i) => i.critical)).toBe(true);
      expect(r.form.exposedCount).toBe(0);
      for (const i of r.form.items) exposed.add(i.id!);
    }
  });

  it('pins every source: seeds re-create the positions, legacy items keep their positions and lines (T2), no legacy text keys remain', () => {
    for (const e of own) {
      const src = e.source!,
        p = positionOf(e);
      expect(JSON.stringify({ ...e, source: null })).not.toMatch(/u1[01]l[12]|hint\.sacrifice/);
      if (LEGACY[e.id!]) {
        expect(src).toEqual({ kind: 'legacy', legacyRef: LEGACY[e.id!] });
        const old = legacy(LEGACY[e.id!]);
        expect(p.board, e.id).toEqual(positionOf(old).board);
        expect(p.turn).toBe(positionOf(old).turn);
        if (e.type === 'combination') expect(e.solution).toEqual((old as CombinationExercise).solution);
        continue;
      }
      expect(src.kind, e.id).toBe('generated');
      expect(src.generatorVersion).toBe('1');
      if (src.generator === 'i04-selfplay') continue; // replayed in pilot-i04-sac.test.ts
      expect(src.generator).toBe('i04-patterns');
      expect(toFen(sample(String(src.seed))!), e.id).toBe(toFen(p));
      expect(e.side).toBe(String(src.seed).endsWith(':black') ? 'black' : 'red');
    }
    expect(Object.keys(LEGACY).every((id) => byId(id))).toBe(true);
    for (const e of own)
      if (e.type === 'choice') {
        expect(e.options, e.id).toHaveLength(3);
        for (const o of e.options.filter((o) => !o.correct)) expect(e.misconceptions).toContain(o.misconception);
      }
  });
});

describe('i04 cards show the motif they explain', () => {
  for (const id of ['i04l1-01', 'i04l1-02', 'i04l2-03', 'i04l3-01'])
    it(id, () => {
      const e = byId(id) as LearnExercise,
        p = positionOf(e);
      const t = tacticOf(String(e.source!.seed), 'win-material')!;
      expect(t.motif).toBe(MOTIF[id]);
      expect(e.side).toBe('red');
      // the card names the first and the winning move in both languages
      notation(p, mv(p, t.first), e.text);
      const q = after(after(p, t.first), t.reply);
      notation(q, mv(q, t.second), e.text);
      expect(e.highlight).toEqual(expect.arrayContaining([t.piece, ...t.guarded.slice(-1)]));
      if (id === 'i04l1-02') {
        // i04.m2: the defender is not the nearest piece: a piece of the same side stands nearer to the target and does not defend it
        const target = sq(t.second.slice(3)),
          d = sq(t.piece);
        const dist = (a: number, b: number) => Math.abs((a % 9) - (b % 9)) + Math.abs(Math.floor(a / 9) - Math.floor(b / 9));
        expect(defendersOfTarget(p, target)).toEqual([d]);
        const nearer = p.board.flatMap((x, s) => (x && x.color === p.board[target]!.color && x.type !== 'general' && s !== target && dist(s, target) < dist(d, target) ? [s] : []));
        expect(nearer.length).toBeGreaterThan(0);
        expect(e.highlight).toEqual([t.piece, t.second.slice(3), ...nearer.map(squareName)]);
      }
    });
  it('i04l2-01 / i04l2-02 keep the legacy decoy cards (u10l1#0, u11l2#0)', () => {
    for (const id of ['i04l2-01', 'i04l2-02']) expect((byId(id) as LearnExercise).highlight).toBeUndefined();
  });
  it('i04l4-01 shows a check that offers a piece and fails, while the opponent threatens to win material', () => {
    const e = byId('i04l4-01') as LearnExercise,
      p = positionOf(e);
    const u = unsound(p)!;
    expect(u).not.toBeNull();
    notation(p, mv(p, u.sacrifice), e.text);
    expect(gives(p, mv(p, u.sacrifice))).toBe(true);
    expect(gainAt(p, u.sacrifice, 6)).toBeLessThanOrEqual(-2);
    const br = bestReplyKeys(p, u.sacrifice);
    expect(br.keys.some((k) => languages.every((l) => texts[e.text][l].includes(formatMove(mv(br.after, k), br.after, 'traditional', l))))).toBe(true);
  }, 120000);
});

for (const e of own)
  if (e.type === 'combination') {
    const id = e.id!,
      p = positionOf(e),
      f = first(e),
      generated = e.source?.kind === 'generated';
    it(
      `${id}: the stored line is the engine's (unique first move, best reply, winning answer)${generated ? ' and shows the motif' : ''}`,
      () => {
        expect(e.explanation).toBe(`${id}.x`);
        if (e.assist === 'G0') expect(e.prompt).toMatch(/^i0[23]\.n\./);
        const wins = winningMoves(e, p, 0).map(keyOf);
        expect(wins).toContain(f);
        if (generated || e.moves === 2) expect(wins).toEqual([f]);
        else expect(wins.length).toBeLessThanOrEqual(3);
        const q = after(p, f);
        expect(bestCombinationReplies(e, q, 1).map(keyOf)).toContain(step(e, 1));
        const z = after(q, step(e, 1));
        expect(winningMoves(e, z, 2).map(keyOf)).toContain(step(e, 2));
        // removing, overloading and decoying start by offering or exchanging a piece: the best reply captures on the first move's
        // point (a deflection may instead drive the defender away with a check or an attack)
        if (!generated || MOTIF[id] !== 'deflect') expect(step(e, 1).slice(3)).toBe(f.slice(3));
        // the hint names the item's idea (a mate hint for a mate: the defender guards a point, not a piece)
        if (e.hints) {
          const idea = generated ? (MOTIF[id] === 'remove' && e.goal === 'checkmate' ? 'remove.mate' : MOTIF[id]) : 'decoy';
          expect(e.hints).toEqual([`i04.h.${idea}`]);
        }
        if (generated) {
          const t = tacticOf(String(e.source!.seed), e.goal)!;
          expect(t, id).not.toBeNull();
          expect(t.motif).toBe(MOTIF[id]);
          expect([t.first, t.reply, t.second]).toEqual([f, step(e, 1), step(e, 2)]);
          expect(t.accepted).toEqual([f]);
        }
      },
      120000,
    );
    it(`${id} explains the line by name in both languages`, () => {
      notation(p, mv(p, f), e.explanation!);
      const q = after(after(p, f), step(e, 1));
      notation(q, mv(q, step(e, 2)), e.explanation!);
    });
    if (e.goal === 'checkmate')
      it(`${id}: mate in ${e.moves} against every defence, none quicker`, () => {
        expect(hasForcedWin(p, e.moves - 1)).toBe(false);
        expect(forcedWinMoves(p, e.moves).map(keyOf)).toContain(f);
        const q = after(p, f);
        const replies = legalMoves(q);
        expect(replies.length).toBeGreaterThan(0);
        for (const r of replies) expect(hasForcedWin(makeMove(q, r), e.moves - 1), keyOf(r)).toBe(true);
        if (MOTIF[id] === 'remove') {
          // the first move captures the piece that stops the mate: played at once, the final move is answered by that piece
          const last = step(e, 2);
          const now = legalMoves(p).find((m) => keyOf(m) === last);
          expect(now, `${last} is legal at the start`).toBeDefined();
          const answers = legalMoves(makeMove(p, now!));
          expect(answers.length).toBeGreaterThan(0);
          expect(answers.some((a) => keyOf(a).startsWith(f.slice(3)))).toBe(true);
          expect(p.board[sq(f.slice(3))]?.color).toBe(opposite(p.turn));
        }
      }, 120000);
    else
      it(
        `${id}: wins ≥ 2 at 6 and 8 plies, ≥ 2 on the board after every best reply, nothing else wins ≥ 2 at 6 plies, the direct capture fails`,
        () => {
          expect(hasForcedWin(p, 1) || hasForcedWin(p, 2)).toBe(false);
          const g6 = gainAt(p, f, 6),
            g8 = gainAt(p, f, 8);
          expect(g6).toBeGreaterThanOrEqual(2);
          expect(g8).toBeGreaterThanOrEqual(2);
          expect(finite(g8)).toBe(true);
          for (const r of bestReplies(p, mv(p, f))) expect(boardWin(p, makeMove(after(p, f), r)), keyOf(r)).toBeDefined();
          for (const m of legalMoves(p)) if (keyOf(m) !== f) expect(winsAt6(p, keyOf(m), 2), keyOf(m)).toBe(false);
          const target = step(e, 2).slice(3);
          for (const m of legalMoves(p)) if (keyOf(m).endsWith('-' + target)) expect(gain4(p, keyOf(m)), keyOf(m)).toBeLessThan(2);
          expect(defendersOfTarget(p, sq(target)).length).toBeGreaterThan(0);
        },
        240000,
      );
    if (e.assist !== 'G2')
      it(
        `${id} refutes the named alternative (rejected, gains nothing at 4 and 6 plies, the text names the best reply)`,
        () => {
          const t = e.feedback!.temptingAlternative;
          expect(winningMoves(e, p, 0).map(keyOf)).not.toContain(t.move);
          const g4 = gain4(p, t.move),
            g6 = gainAt(p, t.move, 6);
          expect(g4).toBeLessThanOrEqual(0);
          expect(g6).toBeLessThanOrEqual(0);
          const br = bestReplyKeys(p, t.move);
          for (const l of languages) {
            expect(texts[t.text][l], `${id} ${l}`).toContain(formatMove(mv(p, t.move), p, 'traditional', l));
            expect(br.keys.some((k) => texts[t.text][l].includes(formatMove(mv(br.after, k), br.after, 'traditional', l))), `${id} ${l} best reply`).toBe(true);
            expect(texts[t.text][l]).toContain(claimOf(g6)[l]);
          }
        },
        120000,
      );
  }

describe('i04l1-04: the defender is not the nearest piece (i04.m2)', () => {
  it('the answer is the only piece that defends the target the prompt names (the only Red Cannon), and nearer pieces of that side do not', () => {
    const e = byId('i04l1-04') as SelectSquaresExercise,
      p = positionOf(e);
    expect(e.misconceptions).toEqual(['i04.m2']);
    const cannons = p.board.flatMap((x, s) => (x && x.color === opposite(p.turn) && x.type === 'cannon' ? [s] : []));
    expect(cannons.map(squareName)).toEqual(['d6']);
    const target = cannons[0];
    expect(texts[e.prompt].en).toContain('Cannon');
    expect(texts[e.prompt].vi).toContain('Pháo');
    expect(p.board[target]?.color).toBe(opposite(p.turn));
    expect(legalMoves(p).some((m) => m.to === target)).toBe(true);
    const d = defendersOfTarget(p, target);
    expect(d.map(squareName)).toEqual([e.query && 'square' in e.query ? e.query.square : '']);
    const dist = (a: number, b: number) => Math.abs((a % 9) - (b % 9)) + Math.abs(Math.floor(a / 9) - Math.floor(b / 9));
    const nearer = p.board.flatMap((x, s) => (x && x.color === opposite(p.turn) && x.type !== 'general' && s !== target && dist(s, target) < dist(d[0], target) ? [s] : []));
    expect(nearer.length).toBeGreaterThan(0);
  });
});

describe('i04 choices: one right answer, distractors that lose or win nothing, tagged by the belief behind them', () => {
  for (const e of own)
    if (e.type === 'choice' && MOTIF[e.id!])
      it(
        e.id!,
        () => {
          const c = e as ChoiceExercise,
            p = positionOf(c);
          const right = c.options.find((o) => o.correct)!.move!;
          const t = tacticOf(String(c.source!.seed), 'win-material')!;
          expect(t.motif).toBe(MOTIF[c.id!]);
          expect(t.accepted).toEqual([right]);
          const best = gainAt(p, right, 6);
          expect(best).toBeGreaterThanOrEqual(2);
          for (const o of c.options.filter((x) => !x.correct)) {
            expect(gain4(p, o.move!), o.move).toBeLessThan(2);
            expect(gainAt(p, o.move!, 6), o.move).toBeLessThanOrEqual(0);
            const m = mv(p, o.move!);
            const g6 = gainAt(p, o.move!, 6);
            if (o.misconception === 'b07.m1') {
              // a capture of the defended target: the defender takes back; the feedback says how much is lost
              expect(p.board[m.to]?.color).toBe(opposite(p.turn));
              expect(defendersOfTarget(p, m.to).length).toBeGreaterThan(0);
              expect(o.move!.slice(3)).toBe(t.second.slice(3));
              expect(g6).toBeLessThan(0);
              expect(o.feedback).toBe(g6 <= -1 ? 'i04.o.recapture' : 'i04.o.recapture.half');
            } else {
              // i04.m1: a check that offers the checking piece, which the opponent takes, and loses at least 2
              expect(o.misconception).toBe('i04.m1');
              expect(o.feedback).toBe('i04.o.check');
              expect(gives(p, m)).toBe(true);
              expect(legalMoves(makeMove(p, m)).some((r) => r.to === m.to)).toBe(true);
              expect(gain4(p, o.move!)).toBeLessThanOrEqual(-2);
              expect(g6).toBeLessThanOrEqual(-2);
            }
          }
          // no legal move gains a point more than the right answer at 6 plies (it is the best move, not one of several)
          for (const m of legalMoves(p)) expect(winsAt6(p, keyOf(m), best + 1), keyOf(m)).toBe(false);
        },
        240000,
      );
});

it('i04 texts use traditional notation only: no ICCS square name reaches the learner (CLAUDE.md "Playing Black and notation")', () => {
  const keys = Object.keys(texts).filter((k) => /^i04[.l-]/.test(k));
  expect(keys.length).toBeGreaterThan(100);
  for (const k of keys) for (const l of languages) expect(texts[k][l], `${k} ${l}`).not.toMatch(/\b[a-i][0-9]\b/);
});

it('i04 independent prompts never name the motif (03 §4.2)', () => {
  for (const e of [...pool, ...practice.filter((x) => x.assist === 'G0' || x.assist === 'TR')])
    for (const l of languages) expect(texts[(e as { prompt: string }).prompt][l].toLowerCase()).not.toMatch(/defend|deflect|decoy|overload|sacrific|bảo vệ|dụ|thí|quá tải/);
});

it('i04 positions are legal starting positions: the side not to move is not in check', () => {
  for (const e of own) {
    const p = positionOf(e);
    expect(isGeneralAttacked(p.board, opposite(p.turn)), e.id).toBe(false);
  }
});

