// The content proofs trust proof-search.ts instead of the engine's slower solver, so its answers must be the engine's.
import { describe, expect, it } from 'vitest';
import * as engine from '../engine';
import { featureEvaluator } from '../analysis/eval';
import * as analysis from '../analysis/search';
import { positionOf, type SafetyCheck } from '../lessons/answers';
import { syncSafety } from '../lessons/decision-table';
import type { GuardSpec } from '../lessons/guard';
import { poolFiles } from './pools';
import { allUnits } from './index';
import * as proof from './proof-search';
import type { AssessmentItem, Exercise } from './types';

const { legalMoves, makeMove, materialBalance, squareName } = engine;
const keyOf = (m: engine.Move) => `${squareName(m.from)}-${squareName(m.to)}`;
const same = (a: number, b: number, tag: string) => expect(a === b, `${tag}: ${a} vs ${b}`).toBe(true);
const balance = (p: engine.Position) => materialBalance(p.board, p.turn);

/** The positions the proofs of a unit search, sparse and full boards of both colours. */
const items = (unit: string) =>
  [...allUnits.find((u) => u.id === unit)!.lessons.flatMap((l) => l.exercises), ...(poolFiles[`${unit}-check`].items as AssessmentItem[])].filter(
    (e): e is Exercise => e.type === 'decision' || e.type === 'choice' || e.type === 'combination',
  );
const units = ['b10', 'i01', 'i02', 'i03', 'i04', 'i05', 'i06'];

describe('proof-search answers like the engine', () => {
  it('every move at 2 plies, and the position at 1 and 2 plies (sparse ones also at 3), score as the engine scores them', () => {
    for (const unit of units) {
      const list = items(unit).filter((_, i) => i % 5 === 0);
      expect(list.length, unit).toBeGreaterThan(2);
      for (const e of list) {
        const p = positionOf(e);
        for (const m of legalMoves(p)) same(proof.moveScore(p, m, 2), engine.moveScore(p, m, 2), `${e.id} ${keyOf(m)}`);
        for (const d of p.board.filter(Boolean).length <= 16 ? [1, 2, 3] : [1, 2]) same(proof.searchScore(p, d), engine.searchScore(p, d), `${e.id} at ${d}`);
      }
    }
  }, 120_000);

  it('4-ply move scores (the win-material judge) of sparse and full positions, for the mover and against it', () => {
    let wins = 0;
    let losses = 0;
    for (const e of [...items('i03'), ...items('i04')].filter((_, i) => i % 9 === 0)) {
      const p = positionOf(e);
      // the stored first move of a combination wins; the other moves are a sample
      const first = e.type === 'combination' ? `${e.solution[0].from}-${e.solution[0].to}` : '';
      for (const m of legalMoves(p).filter((x, i) => i % 8 === 0 || keyOf(x) === first)) {
        const s = engine.moveScore(p, m, 4);
        same(proof.moveScore(p, m, 4), s, `${e.id} ${keyOf(m)}`);
        if (s - balance(p) >= 2) wins++;
        if (s - balance(p) <= -2) losses++;
      }
    }
    // the sample holds both, so equality is not only about quiet moves
    expect(wins).toBeGreaterThan(0);
    expect(losses).toBeGreaterThan(0);
  }, 120_000);

  it('someMoveGains = "some legal move has moveScore − balance ≥ gain", at and around the best score', () => {
    const seen = new Set<boolean>();
    for (const e of units.flatMap((u) => items(u)).filter((_, i) => i % 8 === 0)) {
      const p = positionOf(e);
      for (const m of legalMoves(p).filter((_, i) => i % 12 === 0)) {
        const z = makeMove(p, m);
        const scores = legalMoves(z).map((r) => engine.moveScore(z, r, 2) - balance(z));
        const best = Math.max(...scores);
        for (const gain of [1, 2, best - 0.5, best, best + 0.5].filter(Number.isFinite)) {
          const expected = scores.some((s) => s >= gain);
          expect(proof.someMoveGains(z, 2, gain), `${e.id} ${keyOf(m)} gain ${gain}`).toBe(expected);
          seen.add(expected);
        }
      }
    }
    expect(seen.size).toBe(2);
  }, 120_000);

  it('someMoveGains at 4 plies, the depth the proofs ask for, on sparse positions', () => {
    const answers = { yes: 0, no: 0 };
    const sparse = units.flatMap((u) => items(u)).filter((e) => positionOf(e).board.filter(Boolean).length <= 9);
    for (const e of sparse.filter((_, i) => i % 6 === 0)) {
      const p = positionOf(e);
      for (const m of legalMoves(p).filter((_, i) => i % 10 === 0)) {
        const z = makeMove(p, m);
        const scores = legalMoves(z).map((r) => engine.moveScore(z, r, 4) - balance(z));
        const best = Math.max(...scores);
        for (const gain of [1, 2, best, best + 0.5].filter(Number.isFinite)) {
          const expected = scores.some((s) => s >= gain);
          expect(proof.someMoveGains(z, 4, gain), `${e.id} ${keyOf(m)} gain ${gain}`).toBe(expected);
          if (gain <= 2) answers[expected ? 'yes' : 'no']++;
        }
      }
    }
    expect(Math.min(answers.yes, answers.no)).toBeGreaterThan(5);
  }, 120_000);

  it('a side without legal moves gains nothing, and a mate is a win of any size', () => {
    // Black general e9: the chariot on a8 covers rank 8, the one on b9 checks along rank 9.
    const mated = engine.positionFromPieces({ e9: 'k', a8: 'R', b9: 'R', e0: 'K' }, 'black');
    expect(legalMoves(mated)).toEqual([]);
    expect(proof.someMoveGains(mated, 4, 1)).toBe(false);
    expect(proof.searchScore(mated, 4)).toBe(engine.searchScore(mated, 4));
    const mating = engine.positionFromPieces({ e9: 'k', a8: 'R', b7: 'R', d0: 'K' }, 'red');
    expect(proof.someMoveGains(mating, 2, 1000)).toBe(true);
  });
});

describe('proof-search remembers results by everything they depend on', () => {
  const p = positionOf(items('b10')[0]);
  const m = legalMoves(p)[0];
  it('returns the analysis results, also the second time', () => {
    for (let i = 0; i < 2; i++) {
      expect(proof.search(p, { depth: 2 })).toEqual(analysis.search(p, { depth: 2 }));
      expect(proof.searchMove(p, m, { depth: 2 })).toEqual(analysis.searchMove(p, m, { depth: 2 }));
      expect(proof.searchAtLeast(p, 1, { depth: 2 })).toEqual(analysis.searchAtLeast(p, 1, { depth: 2 }));
    }
    expect(proof.search(p, { depth: 2 })).toBe(proof.search(p, { depth: 2 }));
  });

  it('keeps depth, node limit, move, threshold, side to move and board apart', () => {
    const other = makeMove(p, m);
    const flipped = { ...p, turn: engine.opposite(p.turn) };
    for (const q of [p, other, flipped])
      for (const limits of [{ depth: 1 }, { depth: 2 }, { depth: 2, maxNodes: 40 }]) {
        expect(proof.search(q, limits)).toEqual(analysis.search(q, limits));
        for (const t of [-1, 0, 0.5]) expect(proof.searchAtLeast(q, t, limits)).toEqual(analysis.searchAtLeast(q, t, limits));
        for (const x of legalMoves(q).slice(0, 4)) expect(proof.searchMove(q, x, limits)).toEqual(analysis.searchMove(q, x, limits));
      }
    expect(proof.search(p, { depth: 2, maxNodes: 40 }).complete).toBe(false);
    // the move counters are not part of a position's score
    expect(proof.search({ ...p, halfmoveClock: 9, fullmoveNumber: 30 }, { depth: 2 })).toBe(proof.search(p, { depth: 2 }));
  });

  it('takes no other evaluation and no abort flag: their answers must not be remembered as the plain ones', () => {
    const q = positionOf(items('b10')[1]);
    const x = legalMoves(q)[0];
    const features: analysis.SearchLimits = { depth: 2, evaluate: featureEvaluator() };
    const aborted: analysis.SearchLimits = { depth: 1, abort: { aborted: true } };
    expect(analysis.search(q, features).score).not.toBe(analysis.search(q, { depth: 2 }).score);
    expect(analysis.search(q, aborted).complete).toBe(false);
    // The type refuses them. A caller that is not type-checked gets the plain answer, which is what the key says.
    for (const limits of [features, aborted]) {
      const plain = { depth: limits.depth };
      // @ts-expect-error ProofLimits has no evaluator and no abort flag
      expect(proof.search(q, limits)).toEqual(analysis.search(q, plain));
      // @ts-expect-error the same for one move
      expect(proof.searchMove(q, x, limits)).toEqual(analysis.searchMove(q, x, plain));
      // @ts-expect-error the same for a threshold
      expect(proof.searchAtLeast(q, 0.5, limits)).toEqual(analysis.searchAtLeast(q, 0.5, plain));
    }
  });

  it('keeps the guard of each move, level and override apart: every verdict is the one of decision-table.ts', () => {
    // The Basic guard ignores what the longer horizons see, so the specs must not share a verdict.
    const level = { itemId: 'i01l1-01' };
    const specs: GuardSpec[] = [
      { itemId: 'b10l1-01' },
      level,
      { ...level, override: { h: 3 } },
      { ...level, override: { h: 0, k: 0 } },
      { ...level, override: {} },
    ];
    const plain = syncSafety();
    const verdicts = specs.map(() => ({ safe: 0, unsafe: 0 }));
    let apart = 0;
    for (const e of units.flatMap((u) => items(u)).filter((_, i) => i % 12 === 0)) {
      const q = positionOf(e);
      for (const x of legalMoves(q).filter((_, i) => i % 7 === 0)) {
        const answers = specs.map((spec, i) => {
          const v = proof.syncSafety()(q, x, spec);
          expect(v, `${e.id} ${keyOf(x)} ${JSON.stringify(spec)}`).toEqual(plain(q, x, spec));
          verdicts[i][v.safe ? 'safe' : 'unsafe']++;
          return v.safe;
        });
        if (new Set(answers).size > 1) apart++;
      }
    }
    // the sample has moves the specs judge differently, and both verdicts for the working levels
    expect(apart).toBeGreaterThan(0);
    for (const v of verdicts.slice(0, 3)) expect(Math.min(v.safe, v.unsafe)).toBeGreaterThan(0);
    // An override field that is present but undefined replaces the level's value (today the guard fails on it), so the
    // verdict of the level, just asked for the same move, is not its answer.
    const outcome = (check: SafetyCheck, spec: GuardSpec) => {
      try {
        return check(p, m, spec);
      } catch (e) {
        return String(e);
      }
    };
    const unset: GuardSpec = { ...level, override: { h: undefined } };
    expect(outcome(plain, unset)).not.toEqual(outcome(proof.syncSafety(), { ...level, override: {} }));
    expect(outcome(proof.syncSafety(), unset)).toEqual(outcome(plain, unset));
  }, 120_000);
});
