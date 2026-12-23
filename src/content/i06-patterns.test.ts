// Classifiers and seeds of unit i06 (S3.6.b, docs/curriculum-upgrade/i06-plan.md): what the old rows u8l1–u8l4 really show, and the
// positions, defence methods and decision rule the plan relies on. Cheap on purpose (a few seconds): five small tables.
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { forcedWinMoves, legalMoves, makeMove, parseFen, squareName, toFen, type Position } from '../engine';
import { positionOf } from '../lessons/answers';
import { bal, key, mv } from './i04-patterns';
import { anatomy, attackOf, cast, defenceOf, inCheckOf, isQuiet, lasts, methodOf, patternsOf, rowOf, rowsOf, sample, samplePosition, type Method, type Profile } from './i06-patterns';
import { searchScore } from './proof-search';
import type { PositionSpec } from './types';

type OldRow = PositionSpec & { type: string; solution?: { from: string; to: string } | { from: string; to: string }[] };
const u8 = JSON.parse(readFileSync('src/content/lessons/08-horse-and-chariot-mates.json', 'utf8')) as { lessons: { id: string; exercises: OldRow[] }[] };
const oldRow = (ref: string) => u8.lessons.find((l) => l.id === ref.slice(0, 4))!.exercises[Number(ref.slice(5))];
const at = (ref: string) => positionOf(oldRow(ref));
/** The position after `moves` from an old row (its stored line by default). */
const after = (ref: string, moves = [oldRow(ref).solution ?? []].flat().map((s) => `${s.from}-${s.to}`)) => moves.reduce((p, m) => makeMove(p, mv(p, m)), at(ref));
const without = (p: Position, square: string): Position => ({ ...p, board: p.board.map((x, s) => (squareName(s) === square ? null : x)) });

describe('the old rows u8l1–u8l4 read by the classifier (plan §4)', () => {
  // the pieces the finished mate needs, and the patterns that follow from them
  const shown: Record<string, [needed: string, patterns: string]> = {
    'u8l1#0': ['Kd1 Hc8 Pf8', 'trough + general'],
    'u8l1#1': ['Hc7 Pe8', ''], // a Horse on c7 and a cornered General: no Trough Horse
    'u8l1#2': ['Kf1 Rd8 Hg8', 'trough + general'],
    'u8l1#3': ['Hg7 Re8', 'chariot-horse'], // not the Trough Horse of its old lesson
    'u8l1#4': ['Kd0 Hc8 Rf8', 'trough + general'],
    'u8l1#5': ['Kf1 Rd8 Hg8', 'trough + general'],
    'u8l2#0': ['Rg8 Rc9', 'chariots'],
    'u8l2#1': ['Ri8 Rh9', 'chariots'],
    'u8l2#2': ['Rg8 Rc9', 'chariots'],
    'u8l2#3': ['Kd0 Re3 Rf8', 'chariots + general'],
    'u8l2#4': ['Ri8 Rg9', 'chariots'],
    'u8l3#0': ['Rf6 Hc7', 'chariot-horse'],
    'u8l3#1': ['Kd2 Rd8', 'general'], // the Horse is needed for the line, not for the final mate
    'u8l3#2': ['He6 Re9', 'chariot-horse'],
    'u8l3#3': ['Ke1 Rf6', 'general'],
    'u8l3#4': ['Ke1 Rd7', 'general'],
    'u8l4#0': ['Ke0 Rf5', 'general'],
    'u8l4#1': ['Kd1 Re6 Hh9', 'chariot-horse + general'],
    'u8l4#2': ['Ke0 Rf3', 'general'],
    'u8l4#3': ['Ke2 Rd5', 'general'],
    'u8l4#4': ['Ke0 Rf7', 'general'],
    'u8l4#5': ['Ke1 Rf4', 'general'],
  };

  it('covers every row', () => {
    expect(Object.keys(shown)).toEqual(u8.lessons.flatMap((l) => l.exercises.map((_, i) => `${l.id}#${i}`)));
  });

  it.each(Object.entries(shown))('%s needs %s', (ref, [needed, patterns]) => {
    const end = after(ref);
    expect(cast(end, anatomy(end)!.needed)).toBe(needed);
    expect(patternsOf(end).join(' + ')).toBe(patterns);
  });

  it('u8l2#1 ends with one Chariot and the General when the General steps forward', () => {
    expect(patternsOf(after('u8l2#1', ['i7-i8', 'e8-e7', 'h6-e6']))).toEqual(['general']);
  });

  it.each([
    ['u8l3#3', 'g8', 'b6-i6'],
    ['u8l3#4', 'a3', 'b6-d6'],
  ])('%s: the same first move forces mate in two without the Horse on %s', (ref, horse, first) => {
    expect(at(ref).board.some((x, s) => squareName(s) === horse && x?.type === 'horse')).toBe(true);
    expect(forcedWinMoves(without(at(ref), horse), 2).map(key)).toContain(first);
  });

  it('the quiet first moves are u8l1#5, u8l2#3, u8l2#4, u8l3#2 and u8l4#5', () => {
    const twoMoves = Object.keys(shown).filter((ref) => oldRow(ref).type === 'combination');
    const quiet = twoMoves.filter((ref) => {
      const s = [oldRow(ref).solution!].flat()[0];
      return isQuiet(at(ref), mv(at(ref), `${s.from}-${s.to}`));
    });
    expect(quiet).toEqual(['u8l1#5', 'u8l2#3', 'u8l2#4', 'u8l3#2', 'u8l4#5']);
  });
});

describe('seeds of the plan', () => {
  // a change of the sampler would silently replace every planned position
  it.each([
    ['14992:tr:black', '3k5/4a4/9/p1R6/4N4/6P2/2P2n3/1r7/p8/2B1K4 b - - 0 1'],
    ['9301:rr:back=i1-i9:black', '3a1k3/8r/2R1b4/9/1P2N4/6B2/6P2/4B4/5r3/3K1A3 b - - 0 1'],
    ['994:rh:after=b6-d7', '4k4/8r/1R1Nb4/9/6bn1/2P5P/9/9/4A4/3AK4 b - - 0 1'],
    ['8273:kgfull', '3rk1b2/6P2/2P1b1c2/p8/3C2Rc1/7C1/4p4/4BK3/1p7/2BA5 w - - 0 1'],
    ['57679:rh:def', 'r2k5/4a4/R4a2n/2N6/6p2/6P2/2P6/8B/4K4/5A3 b - - 0 1'],
  ])('%s is this position', (seed, fen) => {
    expect(toFen(sample(seed)!)).toBe(fen);
  });

  it('the sampler still draws the same positions', () => {
    const profiles = ['tr', 'rr', 'rh', 'kg', 'mix'].flatMap((k) => [k, `${k}full`, `${k}lean`]) as Profile[];
    const drawn = profiles.flatMap((x) => Array.from({ length: 60 }, (_, i) => samplePosition(i + 1, x)));
    expect(drawn.filter(Boolean)).toHaveLength(450);
    expect(createHash('sha256').update(drawn.map((p) => (p ? toFen(p) : '-')).join('\n')).digest('hex').slice(0, 16)).toBe('14a556186b669c6d');
  });

  // every way to stop a threat, each on a position of the plan
  it.each<[seed: string, threat: string, move: string, method: Method | null]>([
    ['61429:kg:def', 'b5-d5', 'a3-e3', 'check'],
    ['2224:rr:def', 'f5-d5', 'd8-d9', 'step'],
    ['103177:rr:def', 'a5-a9', 'a9-a5', 'capture'],
    ['57679:rh:def', 'a7-a9', 'a9-a7', 'exchange'],
    ['100101:tr:def', 'i9-g8', 'g9-h9', 'leg'],
    ['5756:tr:def', 'b6-c8', 'a7-b7', 'leg'], // the first move of a mate in two
    ['57679:rh:def', 'a7-a9', 'a9-c9', 'line'],
    ['1025:tr:def', 'd8-f8', 'd9-e8', 'stop'],
    ['115:kg:def', 'h5-d5', 'f1-d1', 'guard'],
    ['115:kg:def', 'h5-d5', 'f9-e8', 'file'],
    ['105236:tr:def', 'a7-c8', 'e8-f7', 'exit'],
    ['2224:rr:def', 'f5-d5', 'c8-c7', 'back'], // the same Chariot steps in between
    ['34800:kg:def', 'g1-d1', 'f7-e8', 'answer'], // the Advisor opens the rank for the Chariot
    ['6101:tr:def', 'e6-d6', 'b7-d7', null], // works only later in the line
    ['2224:rr:def', 'f5-d5', 'd8-d7', null], // does not stop the mate
  ])('%s: against %s, %s is "%s"', (seed, threat, move, method) => {
    const p = sample(seed)!;
    expect(methodOf(p, mv(p, move), threat)).toBe(method);
  });

  it('an i06.m1 item: one quiet first move, every reply mated, and the checks let the General go', () => {
    const p = sample('9301:rr:back=i1-i9:black')!;
    const a = attackOf(p, 'chariots')!;
    expect([a.moves, a.first, a.kind, a.replies, a.best]).toEqual([2, 'i8-i0', 'quiet', 27, 27]);
    expect(a.loose).toEqual([
      { move: 'f1-d1', reply: 'd0-d1', byGeneral: true },
      { move: 'i8-d8', reply: 'd0-e0', byGeneral: true },
    ]);
    // the finish is not a mate without the second Chariot
    expect(cast(a.final, anatomy(a.final)!.needed)).toBe('Rf0 Rf1');
  });

  it('an i06.m2 item: a block and an even exchange hold, the General step is mated', () => {
    const d = defenceOf(sample('57679:rh:def')!)!;
    expect([d.depth, d.threat, d.patterns.join()]).toEqual([1, 'a7-a9', 'chariot-horse']);
    expect(d.accepted).toEqual([
      { move: 'a9-c9', method: 'line' },
      { move: 'a9-a7', method: 'exchange' },
    ]);
    expect(d.steps).toEqual(['d9-e9']);
    expect(d.rows.filter((r) => r.cls === 'dubious').map((r) => r.move)).toEqual(['a9-b9']);
  });

  it.each([
    ['21018:kg:def', 'g9-e7', -2], // looks level for six plies, then an Elephant is lost
    ['4404:rh:def', 'f7-g9', 0], // a refused move that is level again: no reason to refuse it
  ])('%s is no item: %s stands at %i after 8 plies, against the verdict at 6 plies', (seed, move, later) => {
    const p = sample(seed)!,
      q = makeMove(p, mv(p, move));
    const { cls } = rowOf(p, mv(p, move))!;
    expect(cls).toBe(later < 0 ? 'target' : 'error');
    expect(-searchScore(q, 7) - bal(p)).toBe(later);
    const { rows } = rowsOf(p)!;
    expect(rows.every((r) => r.cls === 'target' || r.cls === 'error')).toBe(true);
    expect(lasts(p, rows)).toBe(false);
    expect(defenceOf(p)).toBeNull();
  }, 60000);

  it('in check: only the block of the Horse’s leg holds', () => {
    const p = sample('994:rh:after=b6-d7')!;
    const c = inCheckOf(p)!;
    expect(c.hold).toEqual([{ move: 'i8-d8', method: 'leg' }]);
    expect(c.steps.map((s) => [s.move, s.by])).toEqual([['e9-e8', 'b7-b8']]);
    expect(c.loses).toEqual(['e9-f9', 'e9-d9']);
    expect(c.rows).toHaveLength(legalMoves(p).length);
  });

  it('names no pattern in a position that is no checkmate', () => {
    const start = parseFen('rnbakabnr/9/1c5c1/p1p1p1p1p/9/9/P1P1P1P1P/1C5C1/9/RNBAKABNR w - - 0 1');
    expect(anatomy(start)).toBeNull();
    expect(patternsOf(start)).toEqual([]);
  });
});
