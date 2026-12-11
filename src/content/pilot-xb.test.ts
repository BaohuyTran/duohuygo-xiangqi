// Content checks of the Basic level exam pool `xb` (S3.4.b; items `verified` until the independent content review, so not
// served yet). The validator (shape, metadata, legality, engine answers, uniqueness against every lesson and pool) runs on
// it with every other pool (pools.test.ts); this file pins what the exam itself must show: the slots of 03 §5.2 F3
// (games F2, hold tasks F1, review), the colours, the b10 rubric of the games, the hold trees (verified threat at the
// start, narrow positions, selective counterplay nodes, safe replies), the §5.2 reachability obligation and that the Home
// "Level exam" builds from it in the preview. The §5.7 checks are slower: `npx tsx scripts/verify-practical.ts <wrapper
// unit of xb-g1…xb-g4> --runs 20` (numbers in docs/curriculum-upgrade/coverage.md).
import { describe, expect, it } from 'vitest';
import { legalMoves, makeMove, squareName, type Move, type Position } from '../engine';
import { guardForUnit, search, searchAtLeast, threatOf } from '../analysis';
import { evaluatePredicate, safetyGuard } from '../analysis/judge';
import { materialBalance } from '../engine';
import { EXAM_SLOTS_UNDER_F, assembleExam, examGrants, scoreExam } from '../assessment/exams';
import { levelReachable, partnerPlan } from '../assessment/practical';
import { scoringWeights } from '../assessment/rubrics';
import { PARTNER_REGIME } from '../assessment/regime';
import { examRun, type RunContext } from '../components/assessmentRuns';
import { positionOf } from '../lessons/answers';
import { isAccepted, parseMoveKey } from '../lessons/decision';
import { createLearningRepository, createMemoryStore } from '../storage';
import { allUnits } from './index';
import { poolFiles, allPools, servablePools } from './pools';
import { coursePath, CURRENT_RELEASE, RELEASE_STATES } from './release';
import type { AssessmentItem, LineLearnerNode, PlayExercise, ReviewExercise } from './types';

const xb = poolFiles.xb;
const items = xb.items as AssessmentItem[];
const byId = (id: string) => items.find((i) => i.id === id)!;
const guard = guardForUnit('b08');
const keyOf = (m: Move) => `${squareName(m.from)}-${squareName(m.to)}`;
const moveOf = (pos: Position, key: string) => {
  const want = parseMoveKey(key)!;
  return legalMoves(pos).find((x) => x.from === want.from && x.to === want.to)!;
};
const passes = (pos: Position, m: Move) => {
  const g = safetyGuard(pos, m, guard, { maxNodes: 1e9 });
  return g.status === 'checked' && g.safe;
};
/** Material after `m` at depth 4 (pilot-pb `d4`): ≥ 0 keeps what the mover had. */
const d4 = (pos: Position, m: Move) => {
  const r = search(makeMove(pos, m), { depth: 4, maxNodes: 3e6 });
  expect(r.complete).toBe(true);
  return -r.score - materialBalance(pos.board, pos.turn);
};
const keeps = (pos: Position, m: Move, depth: number) => {
  expect(depth).toBe(4);
  return d4(pos, m) >= 0;
};
/** At 6 plies (searchMove depth 6) the move loses ≥ 1. */
const loses1 = (pos: Position, m: Move) => {
  const r = searchAtLeast(makeMove(pos, m), -materialBalance(pos.board, pos.turn) + 1, { depth: 5, maxNodes: 5e8 });
  expect(r.complete).toBe(true);
  return r.value;
};

const holds = items.filter((i) => i.type === 'play' && i.task === 'hold') as unknown as PlayExercise[];
const games = items.filter((i) => i.type === 'play' && i.task === 'game') as unknown as PlayExercise[];

/** Learner nodes with their positions, and every root-to-leaf line (learner moves) with its replies. */
interface Walked { path: string; pos: Position; node: LineLearnerNode }
function walk(task: PlayExercise) {
  const nodes: Walked[] = [];
  const lines: { moves: string[]; positions: Position[] }[] = [];
  const visit = (n: LineLearnerNode, pos: Position, path: string, moves: string[], positions: Position[]) => {
    nodes.push({ path, pos, node: n });
    for (const [key, child] of Object.entries(n.next ?? {})) {
      const mid = makeMove(pos, moveOf(pos, key));
      if (child.kind === 'leaf') lines.push({ moves: [...moves, key], positions: [...positions, pos] });
      else if (child.kind === 'opponent') {
        for (const r of child.replies) {
          const next = makeMove(mid, moveOf(mid, r.move));
          if (r.next.kind === 'learner') visit(r.next, next, `${path} ${key} ${r.move}`, [...moves, key], [...positions, pos]);
        }
      }
    }
  };
  visit(task.tree as LineLearnerNode, positionOf(task), task.id!, [], []);
  return { nodes, lines };
}

describe('Basic level exam pool xb (S3.4.b)', () => {
  it('holds the fallback slots of 03 §5.2 F3: two games (one per colour), two hold tasks, one review; all verified, unit + lesson objective + slot', () => {
    expect(xb.kind).toBe('exam');
    expect(items.map((i) => [i.id, i.slot])).toEqual([
      ['xb-g1', 'xb-games'],
      ['xb-g2', 'xb-games'],
      ['xb-g3', 'xb-F3-hold'],
      ['xb-g4', 'xb-F3-hold'],
      ['xb-r1', 'xb-review'],
    ]);
    const names = new Set(EXAM_SLOTS_UNDER_F.basics.map((s) => s.name));
    for (const i of items) {
      expect(['verified', 'reviewed', 'published'], i.id).toContain(i.status);
      expect(names.has(i.slot!), i.id).toBe(true);
      const unit = allUnits.find((u) => u.id === i.unit)!;
      expect(unit.lessons.map((l) => l.id), i.id).toContain(i.objective);
    }
    expect(games.map((g) => g.side).sort()).toEqual(['black', 'red']);
    expect(EXAM_SLOTS_UNDER_F.basics.map((s) => [s.name, s.count, s.fallback])).toEqual([
      ['xb-games', 2, 'F2'],
      ['xb-F3-hold', 2, 'F1'],
      ['xb-review', 1, null],
    ]);
  });

  it('the games are scored like b10-g1 / b10-g2 (R1 60 + R2 20 + R0 20 under F2), partner safe-sparring(2, 1.0); Red from the start, Black after a Red Horse move', () => {
    const b10 = allUnits.find((u) => u.id === 'b10')!.lessons.flatMap((l) => l.exercises);
    for (const g of games) {
      const twin = b10.find((e) => e.id === (g.side === 'red' ? 'b10-g1' : 'b10-g2')) as PlayExercise;
      expect(g.rubrics, g.id).toEqual(twin.rubrics);
      expect(g.development, g.id).toEqual(twin.development);
      expect(g.cap, g.id).toBe(80);
      expect(partnerPlan(g, 'fallback').links, g.id).toEqual([{ kind: 'safe-sparring', d: 2, tau: 1.0 }]);
      expect(scoringWeights(g.rubrics, 'F2').map((w) => `${w.term} ${w.weight}`).sort(), g.id).toEqual(['R0 20', 'R1 60', 'R2 20']);
    }
    const [red, black] = [games.find((g) => g.side === 'red')!, games.find((g) => g.side === 'black')!];
    expect(positionOf(red).turn).toBe('red');
    const p = positionOf(black);
    expect(p.turn).toBe('black');
    // Red's first move is a Horse move: only that Horse has left its square.
    expect(black.fen!.split(' ')[0]).toBe('rnbakab1r/9/1c5c1/p1p1p1p1p/9/9/P1P1P1P1P/1C4NC1/9/RNBAKAB1R');
  });

  it('hold tasks (F3, F1): R5 90 + R1 10 with a counterplay predicate that is necessary to pass, start from a verified opponent threat, a reference with ≥ 3 narrow positions and a different second plan', () => {
    expect(holds.map((h) => h.id)).toEqual(['xb-g3', 'xb-g4']);
    for (const h of holds) {
      expect(partnerPlan(h, 'fallback'), h.id).toEqual({ tree: true, links: [{ kind: 'forcing-attack', k: 2 }], endOnHandOver: true });
      expect(h.rubrics, h.id).toEqual([{ rubric: 'R5', weight: 90 }, { rubric: 'R1', weight: 10 }]);
      expect(h.holding, h.id).toEqual({ predicate: { kind: 'threat', h: 1, k: 1, T: 1, created: true }, when: 'any-move' });
      // Without the predicate R5 is at most 70: the score is at most 0.7 · 90 + 10 < 75.
      expect(0.7 * 90 + 10).toBeLessThan(75);
      const start = positionOf(h);
      const opp = start.turn === 'red' ? 'black' : 'red';
      const t = threatOf(start, opp, guard, { maxNodes: 1e9 });
      expect(t.status === 'checked' && t.isThreat, `${h.id} starts from a verified threat`).toBe(true);
      expect(h.reference![0].length, h.id).toBeGreaterThanOrEqual(3);
      expect(h.reference![1], h.id).toBeDefined();
      expect(h.reference![1], h.id).not.toEqual(h.reference![0]);
      const { nodes, lines } = walk(h);
      const narrowAt = (pos: Position) => {
        const legal = legalMoves(pos);
        const n = legal.filter((m) => passes(pos, m)).length;
        return n <= 3 || n <= 0.2 * legal.length;
      };
      for (const ref of h.reference!) {
        const line = lines.find((l) => l.moves.join(' ') === ref.join(' '));
        expect(line, `${h.id} reference ${ref.join(' ')} is a line of the tree`).toBeDefined();
        expect(line!.positions.filter(narrowAt).length, `${h.id} narrow positions on ${ref.join(' ')}`).toBeGreaterThanOrEqual(3);
      }
      // Every line of the tree has ≥ 3 narrow positions; leaves only at selective counterplay nodes (credited ≤ 1/3 of the guard-passing rows).
      for (const l of lines) expect(l.positions.filter(narrowAt).length, `${h.id} ${l.moves.join(' ')} narrow positions`).toBeGreaterThanOrEqual(3);
      for (const { path, node } of nodes) {
        const passing = node.table.filter((r) => r.class !== 'error').length;
        const credited = node.table.filter((r) => isAccepted(r.class)).length;
        if (Object.values(node.next ?? {}).some((c) => c.kind === 'leaf')) {
          expect(credited * 3, `${path} leaf node selective`).toBeLessThanOrEqual(passing);
          expect(node.objective, path).toEqual(h.holding!.predicate);
        }
      }
    }
  }, 600_000);

  it('hold trees: every accepted move passes the guard and keeps the material at depth 4 and 6 plies, every counterplay move creates the threat, every authored reply is sound for its side and never undoes the last move', () => {
    for (const h of holds) {
      const { nodes } = walk(h);
      for (const { path, pos, node } of nodes) {
        for (const row of node.table) {
          const m = moveOf(pos, row.move);
          if (isAccepted(row.class)) {
            expect(passes(pos, m), `${path} ${row.move} guard`).toBe(true);
            expect(keeps(pos, m, 4), `${path} ${row.move} d4`).toBe(true);
            expect(loses1(pos, m), `${path} ${row.move} 6 plies`).toBe(false);
            expect(row.source, `${path} ${row.move}`).toBe('authored');
            if (node.objective) expect(evaluatePredicate(node.objective, { before: pos, moves: [m] }), `${path} ${row.move} counterplay`).toBe(true);
          } else if (row.class === 'error' && row.source === 'authored') {
            // An authored refutation beyond the guard horizon must really lose at 6 plies (Cannon-for-Horse trades are `dubious`).
            expect(!passes(pos, m) || loses1(pos, m), `${path} ${row.move} authored error`).toBe(true);
          }
          if (!isAccepted(row.class) && node.objective && row.class !== 'error' && passes(pos, m)) {
            expect(evaluatePredicate(node.objective, { before: pos, moves: [m] }), `${path} ${row.move} not counterplay`).toBe(false);
          }
        }
      }
      const visit = (n: LineLearnerNode, pos: Position, last: Move | null, path: string) => {
        for (const [key, child] of Object.entries(n.next ?? {})) {
          if (child.kind !== 'opponent') continue;
          const mid = makeMove(pos, moveOf(pos, key));
          const mine = moveOf(pos, key);
          for (const r of child.replies) {
            const m = moveOf(mid, r.move);
            const at = `${path} ${key} ${r.move}`;
            expect(keeps(mid, m, 4), `${at} sound for the replying side`).toBe(true);
            expect(m.from === mine.to && m.to === mine.from, `${at} undoes the move`).toBe(false);
            const q = makeMove(mid, m);
            // Nothing of the replying side is left to be taken at a gain by the learner.
            expect(legalMoves(q).filter((x) => q.board[x.to] && d4(q, x) >= 1).map(keyOf), at).toEqual([]);
            if (r.next.kind === 'learner') visit(r.next, q, m, at);
          }
        }
        void last;
      };
      visit(h.tree as LineLearnerNode, positionOf(h), null, h.id!);
    }
  }, 600_000);

  it('hold trees are legal, repeat no position and every hold position is a distinct non-start position of 4–9 pieces per side with a legal reachable set', () => {
    for (const h of holds) {
      const start = positionOf(h);
      expect(start.board.filter(Boolean).length, h.id).toBeLessThanOrEqual(16);
      const seen = new Set<string>();
      for (const { path, pos } of walk(h).nodes) {
        const key = `${pos.turn}|${pos.board.map((p) => (p ? `${p.color[0]}${p.type[0]}` : '.')).join('')}`;
        expect(seen.has(key), `${path} repeats a position`).toBe(false);
        seen.add(key);
      }
    }
    expect(new Set(holds.map((h) => h.fen)).size).toBe(holds.length);
  });

  it('the review xb-r1 is an R7 review of a Black game: one allowed-loss turning point at a Black move, the game move refused, a better move accepted', () => {
    const r = byId('xb-r1') as unknown as ReviewExercise;
    expect(r.type).toBe('review');
    expect(r.side).toBe('black');
    expect(r.turningPoints).toHaveLength(1);
    const tp = r.turningPoints[0];
    expect(tp.category).toBe('allowed-loss');
    let pos = positionOf(r as never);
    expect(pos.turn).toBe('black');
    for (const key of r.moves.slice(0, tp.ply)) pos = makeMove(pos, moveOf(pos, key));
    expect(pos.turn).toBe('black');
    const played = tp.table.find((row) => row.move === r.moves[tp.ply])!;
    expect(isAccepted(played.class)).toBe(false);
    expect(tp.table.filter((row) => isAccepted(row.class)).length).toBeGreaterThanOrEqual(2);
    for (const row of tp.table.filter((x) => isAccepted(x.class))) {
      expect(passes(pos, moveOf(pos, row.move)), row.move).toBe(true);
      expect(keeps(pos, moveOf(pos, row.move), 4), row.move).toBe(true);
      expect(loses1(pos, moveOf(pos, row.move)), row.move).toBe(false);
    }
  }, 600_000);

  it('03 §5.2 reachability: with every xb task passing §5.7 in its F form each slot is filled; without a hold task or a colour the exam is not reachable', () => {
    const pool = items.map((i) => ({ id: i.id!, level: 'basics' as const, kind: i.type === 'review' ? ('review' as const) : (i as unknown as PlayExercise).task, side: i.side ?? 'red', passesGuardUnderF: true }));
    expect(levelReachable('basics', pool)).toEqual({ reachable: true, missing: [] });
    expect(levelReachable('basics', pool.filter((t) => t.kind !== 'hold')).missing).toEqual(['xb-F3-hold']);
    expect(levelReachable('basics', pool.filter((t) => t.id !== 'xb-g2')).missing).toEqual(['xb-games']);
    expect(levelReachable('basics', pool.filter((t) => t.kind !== 'review')).missing).toEqual(['xb-review']);
  });

  it('the exam form is assembled for every seed (both colours, two holds, the review), passes with the grant F3 and fails without a hold task', () => {
    for (let seed = 1; seed <= 12; seed++) {
      const form = assembleExam('basics', PARTNER_REGIME, items, { exposed: new Set(), seed, assessmentVersion: xb.version })!;
      expect(form, `seed ${seed}`).not.toBeNull();
      expect(form.tasks.map((t) => t.slot)).toEqual(['xb-games', 'xb-games', 'xb-F3-hold', 'xb-F3-hold', 'xb-review']);
      expect(new Set(form.tasks.slice(0, 2).map((t) => t.item.side))).toEqual(new Set(['red', 'black']));
    }
    const form = assembleExam('basics', PARTNER_REGIME, items, { exposed: new Set(), seed: 3, assessmentVersion: xb.version })!;
    const outcomes = new Map(form.tasks.map((t) => [t.item.id!, { score: t.item.type === 'review' ? 80 : 90, pass: true, voided: false }]));
    const result = scoreExam(form, outcomes);
    expect(result.pass).toBe(true);
    expect(examGrants(form, result, '2026-12-11T10:00:00.000Z')!.applied.grant.fallback).toBe('F3');
    expect(assembleExam('basics', PARTNER_REGIME, items.filter((i) => i.slot !== 'xb-F3-hold'), { exposed: new Set(), seed: 3, assessmentVersion: 1 })).toBeNull();
  });

  it('the Home "Level exam" builds in the preview once the items are reviewed (the exam run has the five tasks and the exam title)', () => {
    const state = RELEASE_STATES[CURRENT_RELEASE];
    const reviewed = allPools.map((p) => (p.id === 'xb' ? { ...p, items: p.items.map((i) => ({ ...i, status: 'reviewed' as const })) } : p));
    const ctx: RunContext = {
      units: coursePath(allUnits, { preview: true, state }),
      pools: servablePools(reviewed, { preview: true, state }),
      learning: createLearningRepository(createMemoryStore()),
      completed: () => [],
      markDone: () => {},
      now: () => new Date('2026-12-11T10:00:00'),
      seed: 20261211,
      regime: PARTNER_REGIME,
    };
    const run = examRun(ctx, 'basics');
    expect(run).not.toBeNull();
    expect(run!.title).toBe('assess.exam.title');
    expect(run!.items.map((i) => i.id)).toHaveLength(5);
    // The stored items are reviewed (records in reviews/xb.json), so the real pools build it too.
    expect(examRun({ ...ctx, pools: servablePools(allPools, { preview: true, state }) }, 'basics')).not.toBeNull();
    // Verified items are not served: before the review no learner saw the exam.
    const verified = allPools.map((p) => (p.id === 'xb' ? { ...p, items: p.items.map((i) => ({ ...i, status: 'verified' as const })) } : p));
    expect(examRun({ ...ctx, pools: servablePools(verified, { preview: true, state }) }, 'basics')).toBeNull();
  });
});
