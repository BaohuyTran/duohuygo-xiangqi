// TEST-ONLY helpers of the i08 proofs (S3.7.a): the new items, the move sequences of their positions, their decision nodes, and the
// table rule. Everything here reads the content files and asks the engine; nothing comes from scripts/i08-items.ts, which wrote the items.
import { expect } from 'vitest';
import { isGeneralAttacked, legalMoves, makeMove, materialBalance, parseFen, squareName, START_FEN, type Position } from '../engine';
import { evaluatePredicate, type Predicate } from '../analysis/judge';
import { positionOf } from '../lessons/answers';
import { isAccepted } from '../lessons/decision';
import { messages } from '../i18n/messages';
import { allUnits } from './index';
import { poolFiles } from './pools';
import { searchAtLeast, someMoveGains, syncSafety } from './proof-search';
import type { AssessmentItem, Exercise, LineNode, MoveTableEntry, Unit } from './types';

export const i08 = allUnits.find((u) => u.id === 'i08') as Unit;
export const pool = poolFiles['i08-check'].items as AssessmentItem[];
/** The lessons written in S3.7.a; i08l3 with the task i08-g1 is the pilot (pilot-i08.test.ts). */
export const newLessons = i08.lessons.filter((l) => l.id !== 'i08l3');
export const own: Exercise[] = [...newLessons.flatMap((l) => l.exercises), ...pool];
export const byId = (id: string) => [...i08.lessons.flatMap((l) => l.exercises), ...pool].find((e) => e.id === id) as Exercise;
export const texts = messages as Record<string, { en: string; vi: string }>;
export const languages = ['en', 'vi'] as const;

export const keyOf = (m: { from: number; to: number }) => `${squareName(m.from)}-${squareName(m.to)}`;
export const mv = (p: Position, k: string) => {
  const m = legalMoves(p).find((x) => keyOf(x) === k);
  if (!m) throw new Error(`illegal ${k}`);
  return m;
};
export const after = (p: Position, ...ks: string[]) => ks.reduce((q, k) => makeMove(q, mv(q, k)), p);
export const play = (seq: string) => after(parseFen(START_FEN), ...seq.split(' '));
const bal = (p: Position) => materialBalance(p.board, p.turn);
/** After `k` and best play, `depth` plies in all: is the mover less than `t` points down? */
export const keeps = (p: Position, k: string, depth: number, t = 1) => !searchAtLeast(after(p, k), t - bal(p) - 1e-6, { depth: depth - 1 }).value;
/** After `k` and best play, `depth` plies in all: is the mover at least `t` points up? */
export const gains = (p: Position, k: string, depth: number, t = 1) => !searchAtLeast(after(p, k), -bal(p) - t + 1e-6, { depth: depth - 1 }).value;
export const safe = (id: string, p: Position, k: string) => {
  const v = syncSafety()(p, mv(p, k), { itemId: id });
  return v.status === 'checked' && v.safe;
};
const forcing = (p: Position, k: string) => {
  const q = after(p, k);
  return !!p.board[mv(p, k).to] || isGeneralAttacked(q.board, q.turn);
};

/** Every position in which the learner has to find a move: decisions and the learner nodes of the lines. */
export interface Spot {
  name: string;
  id: string;
  p: Position;
  table: readonly MoveTableEntry[];
}
export function spotsOf(e: Exercise): Spot[] {
  const p = positionOf(e);
  if (e.type === 'decision') return [{ name: e.id!, id: e.id!, p, table: e.table }];
  if (e.type !== 'line') return [];
  const walk = (n: LineNode, q: Position, path: string[]): Spot[] => {
    if (n.kind !== 'learner') return [];
    const here = { name: [e.id!, ...path].join(' '), id: e.id!, p: q, table: n.table };
    return [here, ...Object.entries(n.next ?? {}).flatMap(([k, x]) => (x.kind === 'opponent' ? x.replies.flatMap((r) => walk(r.next, after(q, k, r.move), [...path, k, r.move])) : []))];
  };
  return walk(e.root, p, []);
}
export const spots = own.flatMap(spotsOf);
export const accepted = (table: readonly MoveTableEntry[]) => table.filter((r) => isAccepted(r.class)).map((r) => r.move);

const develops = (p: Position, k: string, measure: 'horses-out' | 'chariots-out') => {
  const goal: Predicate = { kind: 'development', measure, increaseBy: 1 };
  return evaluatePredicate(goal, { before: p, moves: [mv(p, k)] }) === true;
};
const PLAN: Record<string, string> = { 'i08.r.c87': 'b2-c2', 'i08.r.r26': 'h0-h6', 'i08.r.r24': 'h0-h4' };
/** A move that fails at 4 or 6 plies may still win everything back by the eighth: only a loss that lasts makes a move wrong. For every move
 *  refused although it passes the guard (`i08.r.later`, some `i08.r.hangs`): the reply after which Red is a Soldier down 6 plies later (8 plies in all). */
const LATE: Record<string, string> = {
  'i08-c05 b0-c2 c9-e7 a0-a2': 'h7-h3',
  'i08-c05 b0-c2 g9-e7 a0-a2': 'h7-h3',
  'i08-c06 a0-a1': 'b7-c7',
  'i08-c06 a0-a2': 'b7-c7',
  'i08-c06 h0-g2 g6-g5 a0-a1': 'b7-c7',
  'i08-c06 h0-g2 g6-g5 a0-a2': 'b7-c7',
  'i08-c06 h0-g2 g6-g5 g3-g4': 'g5-g4',
  'i08-c06 i0-i1': 'b7-c7',
  'i08-c06 i0-i2': 'b7-c7',
  'i08-c07 g3-g4': 'h3-c3',
  'i08-c10 h0-g2 a9-b9 a0-a1': 'b9-b4',
  'i08-c10 h0-g2 a9-b9 a0-a2': 'b9-b3',
  'i08-c10 h0-g2 a9-b9 a0-b0': 'b9-b3',
  'i08-c10 h0-g2 a9-b9 c3-c4': 'b9-b3',
  'i08-c10 h0-g2 a9-b9 i0-i1': 'b9-b4',
  'i08-c10 h0-g2 a9-b9 i0-i2': 'b9-b4',
  'i08-c15 c3-c4': 'c5-c4',
  'i08l2-06 h0-g2 c6-c5 a0-a1': 'h7-h3',
  'i08l2-06 h0-g2 c6-c5 a0-a2': 'c7-d5',
  'i08l2-06 h0-g2 c6-c5 c3-c4': 'c5-c4',
  'i08l4-06 g3-g4': 'g5-g4',
  'i08l4-07 a1-d1 c9-e7 g3-g4': 'g5-g4',
  'i08l4-07 a1-d1 h7-h5 g3-g4': 'g5-g4',
  'i08l4-08 g3-g4': 'h9-h4',
  'i08l4-08 h4-a4': 'b7-a7',
  'i08l4-08 h4-e4': 'h9-h3',
  'i08l4-08 h4-h0': 'h9-h0',
};
const lasts = (s: Spot, k: string) => {
  const late = LATE[`${s.name} ${k}`];
  return !!late && !searchAtLeast(after(s.p, k, late), bal(s.p) - 1 + 1e-6, { depth: 6 }).value;
};
const opensRoad = (p: Position, k: string) => {
  if (!['c3-c4', 'g3-g4'].includes(k)) return false;
  const point = k === 'c3-c4' ? 'c2' : 'g2',
    home = k === 'c3-c4' ? 'b0' : 'h0';
  const horse = (q: Position) => q.board.some((x, i) => x?.type === 'horse' && x.color === 'red' && squareName(i) === point);
  const there = horse(p) ? p : legalMoves(p).some((m) => keyOf(m) === `${home}-${point}`) ? { ...after(p, `${home}-${point}`), turn: 'red' as const } : null;
  if (!there || !horse(there)) return false;
  const jumps = (q: Position) => legalMoves(q).filter((m) => squareName(m.from) === point && Number(squareName(m.to)[1]) >= 4).length;
  return jumps({ ...after(there, k), turn: 'red' }) >= 1 && jumps(there) === 0;
};
/** What each shared reason says, checked on the board. */
const CLAIM: Record<string, (s: Spot, k: string) => boolean> = {
  'i08.r.horse': ({ p }, k) => develops(p, k, 'horses-out') && ['c2', 'g2'].includes(k.slice(3)),
  'i08.r.chariot': ({ p }, k) => develops(p, k, 'chariots-out'),
  'i08.r.edge': ({ p }, k) => develops(p, k, 'horses-out') && ['a2', 'i2'].includes(k.slice(3)),
  // a Horse on (or on its way to) the point behind the Soldier gets a forward jump; not when a Cannon stands there
  'i08.r.soldier': ({ p }, k) => opensRoad(p, k),
  'i08.r.file': ({ p }, k) => p.board[mv(p, k).from]!.type === 'chariot' && ['d1', 'f1'].includes(k.slice(3)),
  // the Chariot that Black attacks (h9-h4) can no longer be won, and nothing else either
  'i08.r.safe': ({ p }, k) => legalMoves({ ...p, turn: 'black' }).some((m) => keyOf(m) === 'h9-h4') && !someMoveGains(after(p, k), 3, 1),
  'i08.r.wins': ({ p }, k) => !!p.board[mv(p, k).to] && gains(p, k, 6),
  // a capture or check that keeps the balance within a Soldier and wins none
  'i08.r.trade': ({ p }, k) => forcing(p, k) && keeps(p, k, 6) && !gains(p, k, 6),
  'i08.r.capture': (s, k) => !!s.p.board[mv(s.p, k).to] && !keeps(s.p, k, 4),
  'i08.r.loses': (s, k) => forcing(s.p, k) && !keeps(s.p, k, 4),
  // the very next move takes something (and the loss lasts, where the guard of the level does not refuse the move)
  'i08.r.hangs': (s, k) => !keeps(s.p, k, 2) && !keeps(s.p, k, 4) && (!safe(s.id, s.p, k) || lasts(s, k)),
  // passes the short check of the level and is still a Soldier or more down later
  'i08.r.later': (s, k) => {
    return safe(s.id, s.p, k) && keeps(s.p, k, 2) && lasts(s, k);
  },
};

// ---------- Every right move is accepted ----------

const out = (measure: 'horses-out' | 'chariots-out'): Predicate => ({ kind: 'development', measure, increaseBy: 1 });
const DEV: Predicate = { kind: 'any', of: [out('horses-out'), out('chariots-out')] };
const FILE: Predicate = { kind: 'reach', piece: 'a1', squares: ['d1', 'f1'] };
const ROOM: Predicate = { kind: 'any', of: [{ kind: 'mobility', piece: 'c2', increaseBy: 2 }, { kind: 'mobility', piece: 'g2', increaseBy: 2 }] };
const E6: Predicate = { kind: 'captured', piece: 'e6' };
const SAFE: Predicate = { kind: 'mobility', piece: 'e0', min: 0 };
/** What each prompt asks for; a line names its later positions with `+`. All others: bring out a Horse or a Chariot, or follow a known plan. */
const GOAL: Record<string, Predicate> = {
  'i08l1-06': E6, 'i08-c04': E6, 'i08l2-04': out('chariots-out'), 'i08l2-04+': FILE, 'i08l4-05': FILE, 'i08-c16': FILE, 'i08l4-06': ROOM, 'i08-c15': ROOM,
  'i08l4-07': FILE, 'i08l4-07+': ROOM, 'i08l4-08': SAFE,
};
const PLANS = ['b2-c2', 'h0-h6', 'h0-h4', 'c3-c4', 'g3-g4'];
/** Accepted moves that are a Soldier down at 4 or 6 plies and have it back by the eighth (`generate-i08.ts deep` searches 8 plies). */
const BACK = [
  'i08-c05 b0-c2 c9-e7 c3-c4',
  'i08-c05 b0-c2 g9-e7 c3-c4',
  'i08-c06 h0-g2 g6-g5 i0-i1',
  'i08-c06 h0-g2 g6-g5 i0-i2',
  'i08-c08 a0-a1',
  'i08-c08 a0-a2',
  'i08-c09 b0-c2',
  'i08-c09 i0-i1',
  'i08-c09 i0-i2',
  'i08-c11 c3-c4',
  'i08l2-03 i0-h0 g6-g5 g3-g4',
  'i08l2-07 g3-g4',
  'i08l4-08 h4-h2',
];
/** The moves that do what the prompt asks and are neither accepted nor proven wrong. */
export function missing(s: Spot): string[] {
  const goal = GOAL[s.name === s.id ? s.id : `${s.id}+`];
  const right = accepted(s.table);
  return legalMoves(s.p)
    .map(keyOf)
    .filter((k) => !right.includes(k))
    .filter((k) => evaluatePredicate(goal ?? DEV, { before: s.p, moves: [mv(s.p, k)] }) === true || (!goal && PLANS.includes(k)))
    // the prompt asks for more than a Horse on the edge: said by its reason; every other reason of a refused move proves a loss (`CLAIM`)
    .filter((k) => !['i08.r.edge', 'i08.r.later', 'i08.r.hangs'].includes(s.table.find((r) => r.move === k)!.reason!))
    .filter((k) => safe(s.id, s.p, k));
}

/** The rule of every table: complete; no move wins 2 points; accepted moves stay less than a Soldier down at 4 and 6 plies, except those of `BACK`; every reason is true. */
export function checkSpot(s: Spot) {
  const { p, table } = s;
  expect(table.map((r) => r.move).sort()).toEqual(legalMoves(p).map(keyOf).sort());
  for (const depth of [4, 6]) expect(someMoveGains(p, depth, 2), `a move wins 2 points at ${depth} plies`).toBe(false);
  const good = accepted(table);
  expect(good.length).toBeGreaterThan(0);
  expect(missing(s), 'does what the prompt asks and is not accepted').toEqual([]);
  // i08l4-08 accepts every safe move: few of the legal ones, but all that pass the guard
  const of = s.id === 'i08l4-08' ? table.length : table.filter((r) => r.class !== 'error').length;
  expect(good.length * 3, 'selective').toBeLessThanOrEqual(of);
  for (const r of table) {
    const tag = `${s.name}: ${r.move} (${r.reason ?? r.class})`;
    if (isAccepted(r.class)) expect([4, 6].every((depth) => keeps(p, r.move, depth)), tag).toBe(!BACK.includes(`${s.name} ${r.move}`));
    if (r.source !== 'authored') continue;
    const claim = CLAIM[r.reason!];
    if (PLAN[r.reason!]) expect(r.move, tag).toBe(PLAN[r.reason!]);
    else if (claim) expect(claim(s, r.move), tag).toBe(true);
    else expect(r.reason, tag).toBe(`${s.id}.r.${r.move.replace('-', '')}`);
  }
}
