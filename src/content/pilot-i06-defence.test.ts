// Unit i06, lesson i06l5 and the ten critical check items: seeing a Horse or Chariot mate one move early and stopping it (02 i06,
// i06.m2). Every decision table is derived again from its rule (DECISIONS D19), and every reason shown for an accepted move is
// checked as a claim about the board. Run one item alone with `-t "i06-c05:"`.
import { describe, expect, it } from 'vitest';
import { hasForcedWin, isGeneralAttacked, legalMoves, makeMove, PIECE_VALUES, type Position } from '../engine';
import { checkMove, positionOf } from '../lessons/answers';
import { flip, gives } from './i04-patterns';
import { between, generalOf, patternOf as cannonPattern } from './i05-patterns';
import { attackOf, checkersOf, LATE_NODES, matesIn1, patternsOf, type Pattern } from './i06-patterns';
import { someMoveGains } from './proof-search';
import type { ChoiceExercise, DecisionExercise, LearnExercise, MoveExercise } from './types';
import { own, byId, lessonOf, keyOf, mv, after, bal, guardOk, keepsOver, punishers } from './i06-test-lib';

const DEFEND = ['i06l5-03', 'i06l5-04', 'i06l5-06'];
const DECISIONS = ['i06l5-07', 'i06l5-08', 'i06l5-09', 'i06l5-10', 'i06-c03', 'i06-c05', 'i06-c09', 'i06-c11', 'i06-c13', 'i06-c14', 'i06-c15', 'i06-c16'];
const ANSWERS = ['i06l5-05', 'i06-c06', 'i06-c12'];
/** The first move of the threatened mate, its length, and what the mate shows (i06l5-09 is a Horse behind Cannon of i05). */
const THREAT: Record<string, { move: string; in: 1 | 2; shows: Pattern | 'horse behind cannon' }> = {
  'i06l5-03': { move: 'a7-c8', in: 1, shows: 'trough' },
  'i06l5-04': { move: 'f5-d5', in: 1, shows: 'chariots' },
  'i06l5-06': { move: 'i3-d3', in: 1, shows: 'chariot-horse' },
  'i06l5-07': { move: 'h5-d5', in: 1, shows: 'general' },
  'i06l5-08': { move: 'a5-a9', in: 1, shows: 'chariots' },
  'i06l5-09': { move: 'f4-e6', in: 1, shows: 'horse behind cannon' },
  'i06l5-10': { move: 'd7-d9', in: 2, shows: 'chariots' },
  'i06-c03': { move: 'f6-g8', in: 1, shows: 'trough' },
  'i06-c05': { move: 'h8-h9', in: 1, shows: 'chariots' },
  'i06-c09': { move: 'e5-f7', in: 1, shows: 'chariot-horse' },
  'i06-c11': { move: 'e3-f3', in: 1, shows: 'general' },
  'i06-c13': { move: 'b6-c8', in: 2, shows: 'trough' },
  'i06-c14': { move: 'c4-f4', in: 2, shows: 'chariots' },
  'i06-c15': { move: 'f0-d0', in: 1, shows: 'chariot-horse' },
  'i06-c16': { move: 'h0-g2', in: 2, shows: 'chariot-horse' },
};

/**
 * The rule (gains count from the position before the move, so an even exchange loses nothing): error = the opponent mates by force
 * within 2, or ≥ 1 is lost at 6 plies; a move that fails the guard {h: 3} must be such an error, else "you lose material" would be
 * false; target = nothing lost at 4 and 6 plies and never 2 down at 5 plies; anything else is dubious (no i06 table has such a row).
 */
function classOf(id: string, p: Position, k: string): { cls: 'target' | 'error' | 'dubious'; mate: 0 | 1 | 2 } {
  const q = after(p, k);
  const mate = hasForcedWin(q, 1) ? 1 : hasForcedWin(q, 2) ? 2 : 0;
  if (mate) return { cls: 'error', mate };
  const loses = !keepsOver(p, k, 6, -1);
  if (!guardOk(id, p, k)) expect(loses, `${id} ${k}: fails the guard but keeps the material`).toBe(true);
  if (loses) return { cls: 'error', mate };
  return { cls: keepsOver(p, k, 4, -0.5) && keepsOver(p, k, 6, -0.5) && keepsOver(p, k, 5, -2) ? 'target' : 'dubious', mate };
}

/**
 * The rule looks six plies ahead; this looks two plies further, at every move that is not mated. An accepted move is less than 2 points
 * down (a Soldier at most). A refused move is still down: an error by at least 1 point, a dubious one by half a point, and both by more
 * than every accepted move.
 */
function holdsLater(p: Position, classes: ReadonlyMap<string, ReturnType<typeof classOf>>) {
  const over = (k: string, g: number) => keepsOver(p, k, 8, g, LATE_NODES);
  const of = (cls: string) => [...classes].filter(([, c]) => c.cls === cls && !c.mate).map(([k]) => k);
  const down = of('target').filter((k) => !over(k, -0.5));
  for (const k of down) expect(over(k, -2), `${k} is accepted but loses 2 points within 8 plies`).toBe(true);
  for (const [cls, g] of [['error', -1], ['dubious', -0.5]] as const)
    for (const k of of(cls)) expect(over(k, down.length ? -2 : g), `${k} is refused but as good as an accepted move after 8 plies`).toBe(false);
}
const classesOf = (id: string, p: Position) => new Map(legalMoves(p).map((m) => [keyOf(m), classOf(id, p, keyOf(m))]));

/** The learner is not in check and has nothing better than defending; the opponent threatens exactly this mate. */
function threatened(id: string, p: Position) {
  const { move, in: moves, shows } = THREAT[id];
  expect(isGeneralAttacked(p.board, p.turn)).toBe(false);
  expect(hasForcedWin(p, 1) || hasForcedWin(p, 2)).toBe(false);
  expect(someMoveGains(p, 4, 2)).toBe(false);
  const o = flip(p),
    ones = matesIn1(o);
  if (moves === 1) {
    expect(ones.map((m) => m.move)).toEqual([move]);
    const z = after(o, move);
    if (shows === 'horse behind cannon') expect(cannonPattern(z)).toBe('horse');
    else expect(patternsOf(z)).toContain(shows);
  } else {
    expect(ones).toEqual([]);
    expect(attackOf(o, shows as Pattern)?.first).toBe(move);
  }
}

const file = (s: number) => s % 9;
const legPoint = (from: number, to: number) => (Math.abs(file(to) - file(from)) === 2 ? from + Math.sign(file(to) - file(from)) : from + 9 * Math.sign(to - from));
/** The position after `k` and the threatened move `t`, or null when `t` is no longer possible. */
const comes = (p: Position, k: string, t: string) => (legalMoves(after(p, k)).some((m) => keyOf(m) === t) ? after(after(p, k), t) : null);
/** What each reason tells the learner about an accepted move, as a fact of the board. */
const CLAIM: Record<string, (p: Position, k: string, t: string) => boolean> = {
  /** "You can take the attacking piece when it arrives to give check." */
  'i05.r.guard': (p, k, t) => {
    const z = comes(p, k, t)!;
    return isGeneralAttacked(z.board, z.turn) && legalMoves(z).some((r) => r.to === mv(flip(p), t).to);
  },
  /** When the check comes, the piece that moves now can step in between. */
  'i06.r.back': (p, k, t) => {
    const z = comes(p, k, t)!;
    return isGeneralAttacked(z.board, z.turn) && legalMoves(z).some((r) => r.from === mv(p, k).to && !z.board[r.to]);
  },
  /** A piece now stands between the two Generals when the learner's General steps onto that file. */
  'i06.r.file': (p, k, t) => {
    const z = comes(p, k, t)!,
      g = generalOf(z, p.turn === 'red' ? 'black' : 'red');
    return isGeneralAttacked(z.board, z.turn) && legalMoves(z).some((r) => z.board[r.from]!.type === 'general' && file(r.to) === file(g) && between(g, r.to)!.includes(mv(p, k).to));
  },
  /** The moved piece stands on the leg of the Horse: of its jump, or of its check from the point it arrives on. */
  'i06.r.leg': (p, k, t) => {
    const horse = mv(flip(p), t);
    expect(p.board[horse.from]!.type).toBe('horse');
    const z = comes(p, k, t);
    return [legPoint(horse.from, horse.to), legPoint(horse.to, generalOf(p, p.turn))].includes(mv(p, k).to) && (!z || !isGeneralAttacked(z.board, z.turn));
  },
  /** The General moves now, and when the check comes it can still step away. */
  'i06.r.step': (p, k, t) => {
    const z = comes(p, k, t)!;
    return p.board[mv(p, k).from]!.type === 'general' && isGeneralAttacked(z.board, z.turn) && legalMoves(z).some((r) => z.board[r.from]!.type === 'general');
  },
  /** An attacker is taken and taken back on the same point, for a piece of the same value. */
  'i06.r.exchange': (p, k) => {
    const m = mv(p, k),
      q = after(p, k);
    return PIECE_VALUES[p.board[m.to]!.type as 'horse'] === PIECE_VALUES[p.board[m.from]!.type as 'horse'] && legalMoves(q).some((r) => r.to === m.to);
  },
  /** A Chariot is taken for good, and the opponent's best answer takes a Chariot elsewhere. */
  'i06.r.trade': (p, k) => {
    const m = mv(p, k),
      q = after(p, k);
    const back = legalMoves(q).filter((r) => q.board[r.to]?.type === 'chariot');
    return p.board[m.to]!.type === 'chariot' && !legalMoves(q).some((r) => r.to === m.to) && back.length > 0 && back.every((r) => bal(makeMove(q, r)) === bal(p));
  },
};
const quietMove = (p: Position, k: string) => !gives(p, mv(p, k)) && !p.board[mv(p, k).to];
const isGeneralMove = (p: Position, k: string) => p.board[mv(p, k).from]!.type === 'general';

it('the defending items of i06 are exactly these', () => {
  expect(own.filter((e) => e.type !== 'learn' && e.strand === 'DE').map((e) => e.id).sort()).toEqual([...DEFEND, ...DECISIONS, ...ANSWERS].sort());
  expect(own.filter((e) => e.type !== 'learn' && lessonOf(e) === 'i06l5').every((e) => e.type !== 'learn' && e.strand === 'DE')).toBe(true);
});

describe('i06l5 cards', () => {
  it('i06l5-01: a Trough Horse mate is threatened; a piece on the Horse’s leg stops it', () => {
    const p = positionOf(byId('i06l5-01') as LearnExercise),
      threat = matesIn1(flip(p));
    expect(threat.map((m) => m.move)).toEqual(['i9-g8']);
    expect(threat[0].patterns).toContain('trough');
    const classes = classesOf('i06l5-01', p);
    expect(classes.get('g9-h9')!.cls).toBe('target');
    holdsLater(p, classes);
    expect(CLAIM['i06.r.leg'](p, 'g9-h9', 'i9-g8')).toBe(true);
  }, 120000);
  it('i06l5-02 (i06.m2): every step of the General is mated or loses; the interposition and the even exchange hold', () => {
    const p = positionOf(byId('i06l5-02') as LearnExercise),
      threat = matesIn1(flip(p));
    expect(threat.map((m) => [m.move, m.patterns])).toEqual([['a7-a9', ['chariot-horse']]]);
    const classes = classesOf('i06l5-02', p);
    const steps = legalMoves(p).filter((m) => p.board[m.from]!.type === 'general').map(keyOf);
    expect(steps).toContain('d9-e9');
    for (const k of steps) expect(classes.get(k)!.cls, k).toBe('error');
    expect(classes.get('d9-e9')!.mate).toBe(1);
    for (const k of ['a9-c9', 'a9-a7']) expect(classes.get(k)!.cls, k).toBe('target');
    holdsLater(p, classes);
    expect(CLAIM['i06.r.exchange'](p, 'a9-a7', 'a7-a9')).toBe(true);
  }, 120000);
});

for (const id of DEFEND)
  it(`${id}: goal defend; every move that stops the mate is sound, no other move is`, () => {
    const e = byId(id) as MoveExercise,
      p = positionOf(e);
    threatened(id, p);
    expect(e.goal).toEqual(id === 'i06l5-04' ? { kind: 'defend', depth: 2 } : { kind: 'defend' });
    const stops = legalMoves(p).filter((m) => checkMove(e, m) === 'correct').map(keyOf);
    expect(stops).toContain(`${e.solution.from}-${e.solution.to}`);
    expect(stops.length * 3).toBeLessThanOrEqual(legalMoves(p).length);
    const classes = classesOf(id, p);
    for (const [k, { cls }] of classes) expect(cls === 'target', k).toBe(stops.includes(k));
    holdsLater(p, classes);
    expect(e.nature).toBe(stops.every((k) => quietMove(p, k)) ? 'quiet' : 'tactic');
    expect(e.prompt).toBe(`i06.p.stop.${{ trough: 'trough', chariots: 'pair', 'chariot-horse': 'team' }[THREAT[id].shows as 'trough']}`);
    if (e.feedback) expect(stops).not.toContain(e.feedback.temptingAlternative.move);
  }, 120000);

for (const id of DECISIONS)
  it(`${id}: the complete table follows the rule, and every reason is true`, () => {
    const e = byId(id) as DecisionExercise,
      p = positionOf(e);
    threatened(id, p);
    expect(e.guard).toEqual({ h: 3 });
    expect(e.table).toHaveLength(legalMoves(p).length);
    const classes = classesOf(id, p);
    const accepted = [...classes].filter(([, c]) => c.cls === 'target').map(([k]) => k);
    const stepHelps = accepted.some((k) => isGeneralMove(p, k));
    for (const [k, { cls, mate }] of classes) {
      const row = e.table.find((x) => x.move === k)!;
      expect(row, k).toMatchObject({ class: cls, source: 'authored' });
      if (cls === 'target') expect(CLAIM[row.reason!]?.(p, k, THREAT[id].move), `${k} ${row.reason}`).toBe(true);
      else expect(row.reason, k).toBe(mate === 1 ? 'i05.r.mate' : mate === 2 ? 'i05.r.mate2' : 'i06.r.loses');
      // i06.m2 is tagged only where moving the General never helps
      expect(row.misconception, k).toBe(cls === 'error' && isGeneralMove(p, k) && !stepHelps ? 'i06.m2' : undefined);
    }
    holdsLater(p, classes);
    expect(accepted.length).toBeGreaterThan(0);
    expect(accepted.length * 3).toBeLessThanOrEqual(legalMoves(p).length);
    expect(e.alternatives).toBe(accepted.length === 1 ? false : undefined);
    expect(e.nature).toBe(accepted.every((k) => quietMove(p, k)) ? 'quiet' : 'tactic');
    expect(e.misconceptions).toEqual(e.table.some((r) => r.misconception) ? ['i06.m2'] : []);
    if (e.assist === 'G1') expect([accepted.includes(e.hints!.move), e.table.find((r) => r.move === e.hints!.move)!.reason]).toEqual([true, 'i06.r.file']); // the hint shows the idea of the prompt
    else expect([e.hints, e.prompt]).toEqual([undefined, `a03.n.${e.side}`]);
    expect(accepted).not.toContain(e.feedback!.temptingAlternative.move);
    expect(punishers(p, e.feedback!.temptingAlternative.move).length).toBeGreaterThan(0);
    if (e.assist === 'TR') expect(p.board.filter(Boolean).length).toBeGreaterThanOrEqual(16); // the transfer item: a fuller board
  }, 120000);

for (const id of ANSWERS)
  it(`${id}: in check from a Horse or a Chariot; one answer holds, and it does not move the General (i06.m2)`, () => {
    const e = byId(id) as ChoiceExercise,
      p = positionOf(e);
    expect(checkersOf(p).map((s) => p.board[s]!.type)).toEqual([id === 'i06-c06' ? 'chariot' : 'horse']);
    const right = e.options.find((o) => o.correct)!.move!;
    const classes = classesOf(id, p);
    expect([...classes].filter(([, c]) => c.cls === 'target').map(([k]) => k)).toEqual([right]);
    holdsLater(p, classes);
    expect(isGeneralMove(p, right)).toBe(false);
    for (const [k, { cls }] of classes) if (isGeneralMove(p, k)) expect(cls, k).toBe('error');
    for (const o of e.options.filter((x) => !x.correct)) {
      expect(classes.get(o.move!)!.cls, o.move).toBe('error');
      expect(o.misconception, o.move).toBe(isGeneralMove(p, o.move!) ? 'i06.m2' : 'b08.m1');
    }
    expect(e.options.some((o) => o.misconception === 'i06.m2')).toBe(true);
    // at least one step of the General runs into mate at once
    expect(e.options.some((o) => !o.correct && classes.get(o.move!)!.mate === 1)).toBe(true);
  }, 120000);
