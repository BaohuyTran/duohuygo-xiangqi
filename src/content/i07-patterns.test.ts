// Threats, defence methods and seeds of unit i07 (S3.6.c, docs/curriculum-upgrade/i07-plan.md), and what the old rows u9l3 and u11l3 are worth
// under its rule. Cheap on purpose (a few seconds): small tables, mostly on positions of the plan.
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { legalMoves, makeMove, parseFen, START_FEN, toFen } from '../engine';
import { positionOf } from '../lessons/answers';
import { flip, gives, mv } from './i04-patterns';
import { matesIn1, rowOf, rowsOf, type Profile as I06Profile } from './i06-patterns';
import { counterOf, factsOf, fasterOf, isLate, isSlow, isWrongTrade, sample, sampleArena, sampleFork, settles, threatOf, wayOf, type ArenaProfile, type Way } from './i07-patterns';
import type { PositionSpec } from './types';

type OldRow = PositionSpec & { type: string; solution?: { from: string; to: string } };
const files = ['09-tactics', '11-hidden-attacks'].map((f) => JSON.parse(readFileSync(`src/content/lessons/${f}.json`, 'utf8')) as { lessons: { id: string; exercises: OldRow[] }[] });
const oldRow = (ref: string) => files.flatMap((f) => f.lessons).find((l) => l.id === ref.split('#')[0])!.exercises[Number(ref.split('#')[1])];

describe('the old rows u9l3 and u11l3 (plan §4)', () => {
  // the stored answer stops the mate the old lesson asks about, but what follows it is no defence under the rule of the course
  it.each<[ref: string, answer: string, mate: 0 | 2]>([
    ['u9l3#1', 'g9-e8', 2],
    ['u9l3#2', 'i4-e4', 0],
    ['u9l3#3', 'f2-e2', 2],
    ['u9l3#4', 'd5-d7', 2],
    ['u9l3#5', 'c3-f3', 0], // repaired: i07l1-02
    ['u11l3#1', 'd1-d0', 0], // repaired: i07l1-06
    ['u11l3#2', 'e1-d1', 0],
    ['u11l3#3', 'a0-a3', 0],
    ['u11l3#4', 'd8-d9', 0],
  ])('%s: after %s the learner is mated in two (2) or loses at least a point (0), and no other move is better', (ref, answer, mate) => {
    const { solution } = oldRow(ref);
    expect(`${solution!.from}-${solution!.to}`).toBe(answer);
    const { rows } = rowsOf(positionOf(oldRow(ref)), false, 3_000_000)!;
    expect(rows.filter((r) => r.cls !== 'error')).toEqual([]);
    expect(rows.find((r) => r.move === answer)!.mate).toBe(mate);
  }, 60000);
});

describe('what the opponent threatens', () => {
  it.each<[seed: string, kind: string, moves: string, targets: string]>([
    ['i06:2029:rh:def', 'mate1', 'b3-b9', ''],
    ['i06:75:mix:def', 'mate2', 'b6-b9', ''],
    ['arena:3097:lean', 'capture', 'b1-a1', 'a1'],
    ['fork:66357:rhlean', 'fork', 'g7-f9 g7-i8 e8-f9 e9-f9', 'f9 i8'],
  ])('%s: %s by %s', (seed, kind, moves, targets) => {
    const t = threatOf(sample(seed)!)!;
    expect([t.kind, t.moves.join(' '), t.targets.join(' ')]).toEqual([kind, moves, targets]);
  });

  it('is null at the start, for a learner in check, and when two different moves mate', () => {
    expect(threatOf(parseFen(START_FEN))).toBeNull();
    const check = positionOf(oldRow('u11l3#1'));
    expect(threatOf(makeMove(flip(check), mv(flip(check), 'd3-b2')))).toBeNull();
    const two = positionOf(oldRow('u9l3#3'));
    expect(matesIn1(flip(two)).map((m) => m.move)).toEqual(['g3-g2', 'c5-c2']);
    expect(threatOf(two)).toBeNull();
  });
});

describe('how a defence works', () => {
  it.each<[seed: string, move: string, way: Way | null]>([
    // against a mate
    ['i06:3859:mix:def:black', 'a1-a8', 'check'],
    ['i06:2029:rh:def', 'e9-f9', 'step'],
    ['i06:41356:rr:def', 'g9-g8', 'exchange'],
    ['i06:6571:mix:def', 'g5-e4', 'guard'],
    ['i06:183211:mix:def', 'h9-f9', 'stop'],
    ['i06:10197:mix:def', 'f9-g9', 'exit'],
    ['i06:9772:mix:def:black', 'c0-e2', 'file'],
    ['arena:6533:duel', 'a7-a3', 'back'],
    ['i06:356:mix:def:black', 'd5-d1', null], // works only later in the line
    // against a capture
    ['fork:4440:mixlean', 'b7-b9', 'check'],
    ['fork:66357:rhlean', 'f9-g7', 'exchange'],
    ['arena:624:lean', 'f3-g5', 'capture'],
    ['fork:2927:rhlean:black', 'b2-c2', 'counter'],
    ['arena:65:lean', 'f0-e0', 'guard'],
    ['arena:27:lean', 'b2-c0', 'away'],
    ['arena:65:lean', 'e2-g4', 'block'], // the Cannon loses its screen
  ])('%s: %s is "%s"', (seed, move, way) => {
    const p = sample(seed)!,
      m = mv(p, move);
    expect(rowOf(p, m)!.cls).toBe('target');
    expect(wayOf(p, m, threatOf(p)!)).toBe(way);
  });

  it('a counter-threat mates or wins back elsewhere; a quiet Advisor move does not', () => {
    const p = sample('fork:2927:rhlean:black')!;
    const answer = (move: string, capture: string) => counterOf(p, mv(p, move), mv(makeMove(p, mv(p, move)), capture));
    expect(answer('b2-c2', 'f2-e1')).toEqual({ answer: 'c2-c0', kind: 'mate' });
    expect(answer('b2-d2', 'f2-e1')).toEqual({ answer: 'd2-d3', kind: 'gain' });
    expect(answer('f7-e8', 'f2-e1')).toBeNull();
  });

  it('a check settles the matter only when a quiet move can follow every reply', () => {
    const p = sample('i06:3859:mix:def:black')!;
    expect(settles(p, mv(p, 'a1-a8'))).toEqual([
      { reply: 'e8-e9', quiet: 'd0-e1' },
      { reply: 'e8-e7', quiet: 'd0-e1' },
    ]);
    // sound for eight plies, but only because the Chariot can check again and again
    const q = sample('i06:56:mix:def')!,
      m = mv(q, 'i3-i0');
    expect([gives(q, m), rowOf(q, m)!.cls]).toEqual([true, 'target']);
    expect(settles(q, m)).toBeNull();
    expect(factsOf(q)).toBeNull();
  });
});

describe('why a defence fails', () => {
  it('i07-c04: every wrong move with a misconception, by its rule', () => {
    const p = sample('i06:262946:rh:def:black')!,
      d = factsOf(p)!;
    const moves = (test: (f: (typeof d.facts)[number]) => boolean) => d.facts.filter(test).map((f) => f.move).join(' ');
    expect(d.accepted).toEqual(['f1-f4']);
    expect(d.facts).toHaveLength(legalMoves(p).length);
    expect(moves(isLate)).toBe('d1-d0 e1-f2 e1-f0 f1-f3 h6-d6 h6-h4 h6-h3'); // i07.m1: the mate is stopped, and something else is lost
    expect(moves(isSlow)).toBe('f1-f7 h6-f6 h6-e6 h6-c6 h6-h7 h6-h9'); // i07.m2: a threat, but the mate comes first
    expect(moves((f) => isWrongTrade(p, f))).toBe('g0-i2'); // i07.m3: takes a Horse
  }, 60000);
});

describe('the faster attack', () => {
  it('threatened with mate, the learner mates first by two checks', () => {
    expect(fasterOf(sample('arena:100730:duel')!)).toEqual({ threats: ['b4-b0'], first: 'g8-d8', reply: 'd9-e9', second: 'h8-e8', replies: 1 });
  });
  it('is null without a threat of mate, and when the learner has no forced mate', () => {
    for (const seed of ['arena:3097:lean', 'i06:2029:rh:def']) expect(fasterOf(sample(seed)!), seed).toBeNull();
  });
});

describe('seeds of the plan', () => {
  // a change of the sampler would silently replace every planned position
  it.each([
    ['arena:3097:lean', '3a1aR2/5k3/4b4/2C6/9/2P6/9/7r1/Nr2A4/4KAB2 w - - 0 1'],
    ['arena:7126:duel:black', '3a1a3/5k3/9/7R1/2p1R4/9/9/6r1B/8r/3K1A3 b - - 0 1'],
    ['fork:66357:rhlean', '4kN3/4a3R/b3can2/9/9/4P4/6P2/9/4A4/3K5 w - - 0 1'],
    ['i06:6100:mixfull:def', '2b2r3/1N2ak3/P4aR2/4p4/9/6P2/1c7/5A3/3K1c3/2B4N1 b - - 0 1'],
  ])('%s is this position', (seed, fen) => {
    expect(toFen(sample(seed)!)).toBe(fen);
  });

  it('the samplers still draw the same positions', () => {
    const print = (drawn: (ReturnType<typeof sampleArena>)[]) => [drawn.filter(Boolean).length, createHash('sha256').update(drawn.map((p) => (p ? toFen(p) : '-')).join('\n')).digest('hex').slice(0, 16)];
    const first60 = <T,>(profiles: readonly T[], draw: (n: number, x: T) => ReturnType<typeof sampleArena>) => profiles.flatMap((x) => Array.from({ length: 60 }, (_, i) => draw(i + 1, x)));
    expect(print(first60<ArenaProfile>(['lean', 'duel', 'full'], sampleArena))).toEqual([70, '93c21e26cd8fd85f']);
    expect(print(first60<I06Profile>(['rhlean', 'mixlean', 'mix'], sampleFork))).toEqual([8, 'cc12b2ce17c803e7']);
  });
});
