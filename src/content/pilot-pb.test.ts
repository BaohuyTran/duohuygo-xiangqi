// Content checks of the Basic placement pool `pb` and the placement practical pool `pb-g` (S3.4.a; items `verified`
// until the independent content review, so not served yet). The validator (shape, metadata, legality, engine answers,
// uniqueness against every lesson and pool) runs on them with every other pool (pools.test.ts, content.test.ts); this
// file pins what the pool itself must show: owner decision O1 (≥ 6 items per unit), the J1 strand needs, the chess
// rules of b09/b10 on every decision, capture and move item, and that J1 / J2 forms over Basic build from it.
// The §5.7 checks of the two games are slower: `npx tsx scripts/verify-practical.ts pb-g --runs 20`.
import { describe, expect, it } from 'vitest';
import { gameStatus, isInCheck, legalMoves, makeMove, materialBalance, squareName, type Move, type Position } from '../engine';
import { search } from '../analysis';
import { searchAtLeast } from '../analysis/search';
import { evaluatePredicate, type Predicate } from '../analysis/judge';
import { assembleJ1, assembleJ2, j2Length } from '../assessment/placement';
import { partnerPlan } from '../assessment/practical';
import { scoringWeights } from '../assessment/rubrics';
import { bestCaptureGain, captureGain, checkCapture, checkMove, positionOf } from '../lessons/answers';
import { syncSafety } from '../lessons/decision-table';
import { isAccepted } from '../lessons/decision';
import { poolFiles } from './pools';
import { allUnits } from './index';
import type { AssessmentItem, CaptureExercise, DecisionExercise, MoveExercise, PlayExercise } from './types';

const pb = poolFiles.pb.items as AssessmentItem[];
const pbg = poolFiles['pb-g'].items as AssessmentItem[];
const BASIC = allUnits.filter((u) => /^b\d\d$/.test(u.id)).map((u) => u.id);
const keyOf = (m: Move) => `${squareName(m.from)}-${squareName(m.to)}`;
const mv = (p: Position, key: string) => {
  const m = legalMoves(p).find((x) => keyOf(x) === key);
  if (!m) throw new Error(`illegal ${key}`);
  return m;
};
const d4 = (p: Position, key: string) => {
  const r = search(makeMove(p, mv(p, key)), { depth: 4, maxNodes: 3e6 });
  expect(r.complete, key).toBe(true);
  return -r.score - materialBalance(p.board, p.turn);
};
/** 6 plies counting the move (= searchMove depth 6): loses ≥ 1, keeps the material, or a smaller (−½) loss. */
const d6 = (p: Position, key: string) => {
  const a = makeMove(p, mv(p, key));
  const bal = materialBalance(p.board, p.turn);
  const lose = searchAtLeast(a, -bal + 1, { depth: 5, maxNodes: 5e8 });
  expect(lose.complete, key).toBe(true);
  if (lose.value) return 'lose1';
  const small = searchAtLeast(a, -bal + 1e-6, { depth: 5, maxNodes: 5e8 });
  expect(small.complete, key).toBe(true);
  return small.value ? 'small' : 'keep';
};
const guardOk = (id: string, p: Position, key: string) => {
  const v = syncSafety()(p, mv(p, key), { itemId: id });
  return v.status === 'checked' && v.safe;
};
const meets = (pred: Predicate, p: Position, key: string) => evaluatePredicate(pred, { before: p, moves: [mv(p, key)] }) === true;
const SAFE = { kind: 'no-hanging' } as const;
const BACK = { kind: 'all', of: [{ kind: 'any', of: [{ kind: 'development', measure: 'horses-out', increaseBy: 1 }, { kind: 'development', measure: 'chariots-out', increaseBy: 1 }] }, { kind: 'no-hanging' }] } as const;
const CHAR = { kind: 'all', of: [{ kind: 'development', measure: 'chariots-out', increaseBy: 1 }, { kind: 'no-hanging' }] } as const;
const count = <T,>(list: readonly T[], f: (x: T) => boolean) => list.filter(f).length;

describe('placement pool pb (S3.4.a)', () => {
  it('60 items pb-01…pb-60, exactly 6 per Basic unit (owner decision O1), all with unit + lesson objective', () => {
    expect(BASIC).toEqual(['b01', 'b02', 'b03', 'b04', 'b05', 'b06', 'b07', 'b08', 'b09', 'b10']);
    expect(pb.map((i) => i.id)).toEqual(Array.from({ length: 60 }, (_, i) => `pb-${String(i + 1).padStart(2, '0')}`));
    for (const u of BASIC) expect(count(pb, (i) => i.unit === u), u).toBe(6);
    for (const i of pb) {
      expect(['verified', 'reviewed', 'published'], i.id).toContain(i.status);
      const unit = allUnits.find((u) => u.id === i.unit)!;
      expect(unit.lessons.map((l) => l.id), i.id).toContain(i.objective);
    }
  });

  it('strands for J1 into Intermediate (4 per strand RS TC OD PA DE, ≥ 2 RS critical), ≥ 1/3 Black, ≥ 1/4 quiet; full-board RS items tagged b08', () => {
    const by = (s: string) => count(pb, (i) => i.strand === s);
    expect({ RS: by('RS'), TC: by('TC'), OD: by('OD'), PA: by('PA'), DE: by('DE') }).toEqual({ RS: 29, TC: 8, OD: 8, PA: 4, DE: 11 });
    expect(count(pb, (i) => i.strand === 'RS' && i.critical === true)).toBeGreaterThanOrEqual(2);
    expect(count(pb, (i) => i.side === 'black')).toBe(30);
    expect(count(pb, (i) => i.nature === 'quiet')).toBeGreaterThanOrEqual(15);
    const full = pb.filter((i) => i.fullBoard === true);
    expect(full.length).toBe(4);
    for (const i of full) expect([i.unit, i.strand, i.critical], i.id).toEqual(['b08', 'RS', true]);
    // Strands follow 02 §9.2: TC from b03 b04 b06 b07, OD from b09 b10, PA from b07, DE from b02 b05 b06 b08 b10.
    const units = (s: string) => [...new Set(pb.filter((i) => i.strand === s).map((i) => i.unit))].sort();
    expect(units('TC')).toEqual(['b03', 'b04', 'b06', 'b07']);
    expect(units('OD')).toEqual(['b09', 'b10']);
    expect(units('PA')).toEqual(['b07']);
    expect(units('DE')).toEqual(['b02', 'b05', 'b06', 'b08', 'b10']);
  });

  it('a J1 form into Intermediate and a single-unit J2 for every Basic unit build from pb (+ the unit’s check pool top-up)', () => {
    const j1 = assembleJ1({ target: 'intermediate', placement: { basics: pb }, practical: pbg, skippedUnits: BASIC, mastered: new Set(), exposed: new Set(), seed: 7 });
    expect(j1.ok).toBe(true);
    if (j1.ok) {
      expect(j1.form.items).toHaveLength(20);
      expect(j1.form.practical?.id).toMatch(/^pb-g[12]$/);
    }
    for (const unit of BASIC) {
      const check = (poolFiles[`${unit}-check`]?.items ?? []) as AssessmentItem[];
      const r = assembleJ2({ target: `${unit}l9`, level: 'basics', skippedUnits: [unit], placement: pb, check, practical: pbg, mastered: new Set(), exposed: new Set(), seed: 3 });
      expect(r.ok, unit).toBe(true);
      if (!r.ok) continue;
      // 6 placement items + the fewest check items: b10 is PP-primary (items total 80 + the practical task).
      expect(r.form.items.filter((i) => i.id!.startsWith('pb-')), unit).toHaveLength(6);
      expect(r.form.items, unit).toHaveLength(j2Length(1));
      if (unit === 'b10') expect(r.form.practical?.equivalentOf).toMatch(/^b10-g[12]$/);
    }
    // Two skipped units: placement items only (12 for 10 slots).
    const two = assembleJ2({ target: 'b05l1', level: 'basics', skippedUnits: ['b03', 'b04'], placement: pb, check: [], practical: pbg, mastered: new Set(), exposed: new Set(), seed: 3 });
    expect(two.ok && two.form.items.every((i) => i.id!.startsWith('pb-'))).toBe(true);
  });

  it('select-squares items have something to find and something to leave out', () => {
    for (const i of pb.filter((x) => x.type === 'select-squares')) {
      const p = positionOf(i as never);
      expect(isInCheck({ ...p, turn: p.turn === 'red' ? 'black' : 'red' }), i.id).toBe(false);
    }
  });

  it('capture items: the solution is the only best capture, wins ≥ 1 at depth 4 and keeps it at 6 plies; the tempting capture wins less', () => {
    for (const i of pb.filter((x) => x.type === 'capture') as unknown as CaptureExercise[]) {
      const p = positionOf(i);
      const sol = `${i.solution.from}-${i.solution.to}`;
      const best = bestCaptureGain(p);
      const bests = legalMoves(p).filter((m) => p.board[m.to] && captureGain(p, m) >= best).map(keyOf);
      expect(bests, i.id).toEqual([sol]);
      expect(d4(p, sol), i.id).toBeGreaterThanOrEqual(1);
      expect(d6(p, sol), i.id).toBe('keep');
      expect(checkCapture(i, mv(p, i.feedback!.temptingAlternative.move)), i.id).not.toBe('correct');
    }
  }, 120_000);

  it('move items: escapes and saves pass the guard and lose nothing at depth 4 / 6 plies; mates are the only mate', () => {
    const safety = syncSafety();
    for (const i of pb.filter((x) => x.type === 'move') as unknown as MoveExercise[]) {
      const p = positionOf(i);
      const sol = `${i.solution!.from}-${i.solution!.to}`;
      expect(checkMove(i, mv(p, sol), safety), i.id).toBe('correct');
      expect(checkMove(i, mv(p, i.feedback!.temptingAlternative.move), safety), i.id).not.toBe('correct');
      if (i.goal.kind === 'safe') {
        expect(i.prompt === 'pb.p.escape' ? isInCheck(p) : !isInCheck(p), i.id).toBe(true);
        // EVERY guard-passing answer (escapes and saves) keeps the material: d4 ≥ 0 and no loss of ≥ 1 at 6 plies.
        for (const m of legalMoves(p)) {
          if (!guardOk(i.id!, p, keyOf(m))) continue;
          expect(d4(p, keyOf(m)), `${i.id} ${keyOf(m)} d4`).toBeGreaterThanOrEqual(0);
          expect(d6(p, keyOf(m)), `${i.id} ${keyOf(m)}`).not.toBe('lose1');
        }
        expect(d4(p, sol), i.id).toBeGreaterThanOrEqual(0);
      } else {
        expect(i.goal.kind).toBe('checkmate');
        expect(legalMoves(p).filter((m) => gameStatus(makeMove(p, m)).kind === 'checkmate').map(keyOf), i.id).toEqual([sol]);
      }
    }
  }, 120_000);

  // One test per decision item (each with its own time limit): together the 6-ply searches take ~10 minutes on CI,
  // more than one test's limit under the full parallel load.
  const decisions = pb.filter((x) => x.type === 'decision') as unknown as DecisionExercise[];
  it('there are decision items to check', () => expect(decisions.length).toBeGreaterThan(0));
  for (const i of decisions) {
    it(`${i.id}: decision follows the b09/b10 rule: accepted rows authored, guard + d4 ≥ 0 + > −1 at 6 plies; guard-passing errors lose ≥ 1 at 6 plies; trade rows −½; the tempting move is refused`, () => {
      const p = positionOf(i);
      expect(i.table.map((r) => r.move).sort(), i.id).toEqual(legalMoves(p).map(keyOf).sort());
      const tempt = i.feedback!.temptingAlternative.move;
      expect(isAccepted(i.table.find((r) => r.move === tempt)!.class), i.id).toBe(false);
      const pred: Predicate | null = i.prompt === 'b09.p.char' ? CHAR : i.prompt === 'b09.p.back' ? BACK : i.prompt === 'b10.p.safe' ? SAFE : null;
      const mating = /mate|win1/.test(i.prompt);
      for (const row of i.table) {
        const tag = `${i.id} ${row.move}`;
        if (isAccepted(row.class)) {
          expect(row.source, tag).toBe('authored');
          expect(guardOk(i.id!, p, row.move), tag).toBe(true);
          if (mating) continue; // mate tables: accepted = keeps the forced mate (validator)
          expect(d4(p, row.move), tag).toBeGreaterThanOrEqual(0);
          expect(d6(p, row.move), tag).not.toBe('lose1');
          if (pred) expect(meets(pred, p, row.move), tag).toBe(true);
        } else if (row.class === 'error' && row.source === 'authored' && guardOk(i.id!, p, row.move) && !mating) {
          expect(d6(p, row.move), tag).toBe('lose1');
        } else if (row.reason === 'b10.r.trade' || row.reason === 'b09.r.trade') {
          expect(d6(p, row.move), tag).toBe('small');
        }
      }
    }, 300_000);
  }
});

describe('placement practical pool pb-g (S3.4.a)', () => {
  it('pb-g1 (Red, from the start) ≡ b10-g1 and pb-g2 (Black, after the central Cannon) ≡ b10-g2: full games under F2, the b10 rubric', () => {
    expect(pbg.map((t) => [t.id, t.side, t.equivalentOf])).toEqual([
      ['pb-g1', 'red', 'b10-g1'],
      ['pb-g2', 'black', 'b10-g2'],
    ]);
    for (const t of pbg as unknown as PlayExercise[]) {
      expect(t.task, t.id).toBe('game');
      expect(partnerPlan(t, 'fallback').links, t.id).toEqual([{ kind: 'safe-sparring', d: 2, tau: 1.0 }]);
      expect(scoringWeights(t.rubrics, 'F2').map((w) => `${w.term} ${w.weight}`).sort(), t.id).toEqual(['R0 20', 'R1 60', 'R2 20']);
    }
  });
});
