// The two i07 items with a tree of moves (02 i07): the line i07l4-04 (a second threat follows the first) and the hold task i07-g1 (F1, R5 + R1).
// Every table is derived again from the rule. The §5.7 checks of the task: `npx tsx scripts/verify-practical.ts i07 --runs 20`.
import { describe, expect, it } from 'vitest';
import { hasForcedWin, isGeneralAttacked, legalMoves, makeMove, type Position } from '../engine';
import { evaluatePredicate, guardForUnit, safetyGuard } from '../analysis';
import { partnerPlan } from '../assessment/practical';
import { positionOf } from '../lessons/answers';
import { flip, gain, gives } from './i04-patterns';
import type { LineExercise, LineLearnerNode, PlayExercise } from './types';
import { byId, keyOf, mv, after, keepsOver, punishers, classesOf, holdsLater, quietMove, threatened, tableFollowsTheRule } from './i07-test-lib';

interface Node {
  /** The moves that lead here, learner's and opponent's. */
  path: string[];
  p: Position;
  node: LineLearnerNode;
}
function nodesOf(node: LineLearnerNode, p: Position, path: string[] = []): Node[] {
  return [
    { path, p, node },
    ...Object.entries(node.next ?? {}).flatMap(([k, x]) =>
      x.kind !== 'opponent' ? [] : x.replies.flatMap((r) => (r.next.kind === 'learner' ? nodesOf(r.next, after(after(p, k), r.move), [...path, k, r.move]) : [])),
    ),
  ];
}
const targets = (n: Node) => n.node.table.filter((r) => r.class === 'target').map((r) => r.move);
const repliesOf = (n: Node) => Object.entries(n.node.next ?? {}).flatMap(([k, x]) => (x.kind === 'opponent' ? x.replies.map((r) => ({ after: k, ...r })) : []));

describe('i07l4-04: the answer to the first threat must also meet the next one', () => {
  const e = byId('i07l4-04') as LineExercise,
    nodes = nodesOf(e.root as LineLearnerNode, positionOf(e));
  it('two threats, one sound answer to each; both tables follow the rule', () => {
    expect(nodes.map((n) => n.path)).toEqual([[], ['g9-i7', 'g6-c6']]);
    const tags = new Set<string>();
    for (const [i, threat] of ['mate1 g6-g9', 'mate2 c6-c9'].entries()) {
      const { p, node } = nodes[i],
        t = threatened(p, threat),
        classes = classesOf(e.id!, p);
      expect(tableFollowsTheRule(e.id!, p, t, node.table, classes)).toEqual([['g9-i7'], ['c9-e7']][i]);
      holdsLater(p, classes);
      expect([node.alternatives, node.hints, node.objective]).toEqual([false, undefined, undefined]);
      for (const k of targets(nodes[i])) expect(quietMove(p, k)).toBe(true);
      for (const r of node.table) if (r.misconception) tags.add(r.misconception);
    }
    expect([e.nature, e.assist, e.prompt, e.guard, e.misconceptions]).toEqual(['quiet', 'G1', 'i07.p.line', { h: 3 }, [...tags].sort()]);
  }, 120000);
  it('the reply is sound for the attacker; the tempting move answers only the first threat (i07.m1)', () => {
    const { p, node } = nodes[0];
    for (const plies of [4, 6]) expect(keepsOver(after(p, 'g9-i7'), 'g6-c6', plies, -0.5), `${plies} plies`).toBe(true);
    const tempting = e.feedback!.temptingAlternative.move;
    expect(node.table.find((r) => r.move === tempting)).toMatchObject({ class: 'error', misconception: 'i07.m1' });
    expect(punishers(p, tempting).length).toBeGreaterThan(0);
  }, 120000);
});

describe('i07-g1: hold the position, then answer with a threat', () => {
  const e = byId('i07-g1') as PlayExercise,
    nodes = nodesOf(e.tree as LineLearnerNode, positionOf(e)),
    guard = guardForUnit('i07'),
    last = (n: Node) => !repliesOf(n).length;
  const passes = (p: Position, k: string) => {
    const g = safetyGuard(p, mv(p, k), guard, { maxNodes: 1e9 });
    expect(g.status, k).toBe('checked');
    return g.status === 'checked' && g.safe;
  };
  const counters = (p: Position, k: string) => evaluatePredicate(e.holding!.predicate, { before: p, moves: [mv(p, k)], limits: { maxNodes: 1e9 } });

  it('02 i07: as Black against the hold chain (F1), R5 + R1, the counter-threat is needed to pass; two reference lines of the tree', () => {
    expect(e).toMatchObject({ side: 'black', assist: 'TR', strand: 'DE', task: 'hold', cap: 4, resistance: true });
    expect(e.rubrics).toEqual([{ rubric: 'R5', weight: 90 }, { rubric: 'R1', weight: 10 }]);
    expect(e.holding).toEqual({ predicate: { kind: 'threat', created: true, h: 2, k: 2, T: 2 }, when: 'end' });
    expect(0.7 * 90 + 10).toBeLessThan(75); // R5 without the predicate is at most 70 (the pass mark is 75)
    expect(partnerPlan(e, 'fallback')).toEqual({ tree: true, links: [{ kind: 'forcing-attack', k: 2 }], endOnHandOver: true });
    const lines = nodes.filter(last).flatMap((n) => targets(n).map((k) => [...n.path.filter((_, i) => i % 2 === 0), k]));
    expect(lines).toHaveLength(4);
    expect(e.reference).toHaveLength(2);
    for (const ref of e.reference!) expect(lines).toContainEqual(ref);
    expect(e.reference![0]).not.toEqual(e.reference![1]);
  });

  it('the attack: mate in one is threatened twice, then a check, then a discovered check that would win a Chariot; every reply is sound for Red', () => {
    expect(nodes.map((n) => n.path.length / 2)).toEqual([0, 1, 2, 3, 3]);
    for (const n of nodes.slice(0, 2)) threatened(n.p, 'mate1 f7-f8');
    expect(nodes.map((n) => isGeneralAttacked(n.p.board, n.p.turn))).toEqual([false, false, true, false, false]);
    for (const n of nodes.slice(3)) {
      const o = flip(n.p);
      expect(legalMoves(o).filter((m) => gain(o, m) >= 2).map(keyOf)).toEqual(['f8-f5']);
      expect([gives(o, mv(o, 'f8-f5')), gain(o, mv(o, 'f8-f5'))]).toEqual([true, 9]);
    }
    for (const n of nodes)
      for (const r of repliesOf(n)) {
        const q = after(n.p, r.after);
        for (const plies of [4, 6]) expect(keepsOver(q, r.move, plies, -0.5), `${r.move} over ${plies} plies`).toBe(true);
        const before = n.path.at(-1);
        if (before) expect(r.move, 'the reply undoes the last move').not.toBe(before.split('-').reverse().join('-'));
      }
  }, 120000);

  it('before the last move exactly the sound moves go on; at the end the moves that also threaten something', () => {
    for (const n of nodes) {
      const at = n.path.join(' '),
        classes = classesOf(e.id!, n.p),
        sound = [...classes].filter(([, c]) => c.cls === 'target').map(([k]) => k);
      expect(n.node.table.map((r) => r.move).sort(), at).toEqual(legalMoves(n.p).map(keyOf).sort());
      expect(targets(n).sort(), at).toEqual((last(n) ? sound.filter((k) => counters(n.p, k)) : sound).sort());
      expect(Object.keys(n.node.next ?? {}).sort(), at).toEqual(targets(n).sort());
      expect(n.node.alternatives, at).toBe(targets(n).length === 1 ? false : undefined);
      expect(n.node.objective, at).toEqual(last(n) ? e.holding!.predicate : undefined);
      for (const row of n.node.table) {
        const m = mv(n.p, row.move),
          where = `${at} ${row.move}`,
          safe = passes(n.p, row.move);
        if (row.class === 'target') expect(safe, where).toBe(true);
        // a move that passes the guard is refused only when it loses beyond the guard's horizon; at the end it is "sound but no threat" (dubious)
        if (row.class === 'error' && safe) expect([last(n), classes.get(row.move)!.cls], where).toEqual([false, 'error']);
        if (row.class === 'dubious') expect([last(n), safe, counters(n.p, row.move)], where).toEqual([true, true, false]);
        if (row.class !== 'error') expect(safe, where).toBe(true);
        // captures, checks and every move with a text of its own are the author's; the plain reasons are true
        if (n.p.board[m.to] || gives(n.p, m) || row.class === 'target' || (row.class === 'error' && safe)) expect(row.source, where).toBe('authored');
        if (row.reason === 'i05.r.mate') expect(hasForcedWin(makeMove(n.p, m), 1), where).toBe(true);
        else if (row.reason === 'i05.r.mate2') expect(classes.get(row.move)!.mate, where).toBe(2);
        else if (row.reason === 'i06.r.loses') expect(classes.get(row.move), where).toEqual({ cls: 'error', mate: 0 });
        else if (row.reason) expect(row.reason, where).toMatch(new RegExp(`^i07-g1\\.n[1234][ab]?\\.${row.move.replace('-', '')}$`));
      }
    }
  }, 120000);

  it('narrow positions before the last move, a selective choice at the end (at most a third of the moves that pass the guard)', () => {
    for (const n of nodes) {
      const passing = n.node.table.filter((r) => passes(n.p, r.move)).length;
      if (last(n)) expect(targets(n).length * 3, n.path.join(' ')).toBeLessThanOrEqual(passing);
      else expect(passing, n.path.join(' ')).toBeLessThanOrEqual(3);
    }
  }, 120000);
});
