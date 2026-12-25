// TEST-ONLY helpers of the i11 proofs (S3.7.d): the items, their decision nodes and the table rule. Everything reads the content files and
// asks the engine; nothing comes from scripts/i11-items.ts, which wrote the items. Board helpers are shared with i08-test-lib.ts.
import { expect } from 'vitest';
import { isGeneralAttacked, legalMoves, materialBalance, squareName, type Color, type Position } from '../engine';
import { isAccepted } from '../lessons/decision';
import { BACK, LATE } from './i11-proofs';
import { accepted, after, gains, keeps, keyOf, mv, safe, spotsOf as lineSpots, type Spot } from './i08-test-lib';
import { allUnits } from './index';
import { poolFiles } from './pools';
import { searchAtLeast, someMoveGains } from './proof-search';
import type { AssessmentItem, Exercise, LineExercise, LineLearnerNode, LineNode, PlayExercise, Unit } from './types';

export const i11 = allUnits.find((u) => u.id === 'i11') as Unit;
export const pool = poolFiles['i11-check'].items as AssessmentItem[];
export const lessonItems: Exercise[] = i11.lessons.flatMap((l) => l.exercises);
export const own: Exercise[] = [...lessonItems, ...pool];
export const byId = (id: string) => own.find((e) => e.id === id) as Exercise;
export const tasks = own.filter((e): e is PlayExercise => e.type === 'play');
/** Every position in which the learner has to find a move: decisions, the learner nodes of the lines and of the trees of the tasks. */
export const spotsOf = (e: Exercise): Spot[] => lineSpots(e.type === 'play' ? ({ ...e, type: 'line', root: e.tree! } as unknown as LineExercise) : e);

const bal = (p: Position) => materialBalance(p.board, p.turn);
export const other = (c: Color): Color => (c === 'red' ? 'black' : 'red');
const typeAt = (p: Position, s: string) => p.board.find((_, i) => squareName(i) === s)?.type;
const has = (p: Position, c: Color, s: string, type: string) => p.board.some((x, i) => x?.type === type && x.color === c && squareName(i) === s);
const forcing = (p: Position, k: string) => {
  const q = after(p, k);
  return !!p.board[mv(p, k).to] || isGeneralAttacked(q.board, q.turn);
};
/** The pieces of `c` that could legally take the piece on `s`. */
export const attackers = (p: Position, c: Color, s: string): string[] => legalMoves({ ...p, turn: c }).filter((m) => squareName(m.to) === s && p.board[m.to] && p.board[m.to]!.color !== c).map((m) => squareName(m.from)).sort();
/** The pieces that could take back on `s`: attackers of a piece of the other colour that stands there. */
export const guards = (p: Position, s: string): string[] => {
  const board = [...p.board];
  const i = board.findIndex((_, n) => squareName(n) === s);
  const c = board[i]!.color;
  board[i] = { type: board[i]!.type, color: other(c) };
  return attackers({ ...p, board }, c, s);
};
/** The checklist of the unit for `c`: what is still open. */
export function openPoints(p: Position, c: Color): string[] {
  const home = c === 'red' ? 0 : 9;
  const covered = c === 'red' ? has(p, c, 'e1', 'advisor') || has(p, c, 'e2', 'elephant') : has(p, c, 'e8', 'advisor') || has(p, c, 'e7', 'elephant');
  return [...['a', 'i'].filter((f) => has(p, c, f + home, 'chariot')).map((f) => `chariot ${f}${home}`), ...['b', 'h'].filter((f) => has(p, c, f + home, 'horse')).map((f) => `horse ${f}${home}`), ...(covered ? [] : ['general'])];
}
/** Every enemy piece but the General, with the attackers before and after the move (a piece that is taken is not counted). */
const targets = (p: Position, k: string) => {
  const q = after(p, k);
  return p.board.flatMap((x, i) => {
    const s = squareName(i);
    if (!x || x.color === p.turn || x.type === 'general' || s === k.slice(3)) return [];
    return [{ s, type: x.type, was: attackers(p, p.turn, s).length, now: attackers(q, p.turn, s).length, guards: guards(q, s).length }];
  });
};
export type Ask = (p: Position, k: string) => boolean;
/** What a prompt can ask for, read from the move and the board (not from the item's stored predicate). */
export const ASK = {
  chariot: ((p, k) => openPoints(p, p.turn).includes(`chariot ${k.slice(0, 2)}`)) as Ask,
  horse: ((p, k) => openPoints(p, p.turn).includes(`horse ${k.slice(0, 2)}`)) as Ask,
  cover: ((p, k) => openPoints(p, p.turn).includes('general') && !openPoints(after(p, k), p.turn).includes('general')) as Ask,
  /** A Soldier that nothing guards is attacked, and was not before. */
  weak: ((p, k) => targets(p, k).some((t) => t.type === 'soldier' && !t.was && t.now > 0 && !t.guards)) as Ask,
  second: ((p, k) => targets(p, k).some((t) => t.now >= 2 && t.now > t.was)) as Ask,
  third: ((p, k) => targets(p, k).some((t) => t.now >= 3 && t.now > t.was)) as Ask,
};
const either = (...a: Ask[]): Ask => (p, k) => a.some((f) => f(p, k));
const CHECK = either(ASK.chariot, ASK.horse, ASK.cover);
const PLAN = either(ASK.chariot, ASK.horse, ASK.second);
/** What each item asks for; `+<move> <reply>` = the later position of a line after them, `+` = every later one. */
const GOAL: Record<string, Ask> = {
  'i11l1-05': CHECK, 'i11l1-06': CHECK, 'i11l1-07': CHECK,
  'i11l2-05': ASK.weak, 'i11l2-06': ASK.second, 'i11l2-07': ASK.weak,
  'i11l3-03': ASK.second, 'i11l3-03+': ASK.third, 'i11l3-05': ASK.second, 'i11l3-06': ASK.second, 'i11l3-07': ASK.second,
  'i11l4-03': ASK.second, 'i11l4-03+': PLAN, 'i11l4-05': ASK.second, 'i11l4-06': ASK.second, 'i11l4-07': ASK.second,
  'i11-c02': CHECK, 'i11-c03': CHECK, 'i11-c04': CHECK, 'i11-c06': ASK.weak, 'i11-c07': ASK.weak, 'i11-c08': ASK.weak,
  'i11-c10': ASK.second, 'i11-c10+': PLAN, 'i11-c11': ASK.second, 'i11-c12': ASK.second, 'i11-c14': ASK.second, 'i11-c14+': PLAN, 'i11-c15': ASK.weak, 'i11-c16': ASK.weak,
};
/** The known plans that the tasks accept beside a developing move and a second attacker. */
const PLANS: Record<Color, readonly string[]> = {
  red: ['c3-c4', 'g3-g4', 'h0-h4', 'a1-d1', 'a1-f1', 'd0-e1', 'f0-e1'],
  black: ['c6-c5', 'c9-e7', 'g9-e7', 'd9-e8', 'f9-e8', 'g7-f5', 'c7-d5', 'h7-i7', 'a8-d8', 'a8-f8'],
};
function goalOf(s: Spot): Ask {
  if (tasks.some((t) => t.id === s.id)) return either(PLAN, (p, k) => PLANS[p.turn].includes(k));
  if (s.name === s.id) return GOAL[s.id];
  return GOAL[`${s.id}+${s.name.slice(s.id.length + 1)}`] ?? GOAL[`${s.id}+`];
}

/** A refused move that passes the guard of the level is wrong only if the loss lasts: after the reply in LATE the learner is still a point down 6 plies later (8 in all). */
const lasts = (s: Spot, k: string) => {
  const reply = LATE[`${s.name} ${k}`];
  return !!reply && !searchAtLeast(after(s.p, k, reply), bal(s.p) - 1 + 1e-6, { depth: 6 }).value;
};
const wrong = (s: Spot, k: string) => (safe(s.id, s.p, k) ? lasts(s, k) : ![4, 6].every((depth) => keeps(s.p, k, depth)));
/** How many pieces attack the target that the move joins (the most, when it joins two). */
const joined = (p: Position, k: string) => Math.max(0, ...targets(p, k).filter((t) => t.now > t.was).map((t) => t.now));
/** What each shared reason says, checked on the board. */
const CLAIM: Record<string, (s: Spot, k: string) => boolean> = {
  'i11.r.chariot': ({ p }, k) => ASK.chariot(p, k),
  'i11.r.horse': ({ p }, k) => ASK.horse(p, k),
  'i11.r.cover': ({ p }, k) => ASK.cover(p, k),
  'i11.r.weak': ({ p }, k) => ASK.weak(p, k),
  'i11.r.second': ({ p }, k) => joined(p, k) === 2,
  'i11.r.third': ({ p }, k) => joined(p, k) === 3,
  'i11.r.wins': ({ p }, k) => !!p.board[mv(p, k).to] && gains(p, k, 6),
  'i11.r.trade': ({ p }, k) => !!p.board[mv(p, k).to] && keeps(p, k, 6) && !gains(p, k, 6),
  // no item needs this reason today; an item that does also needs its text (the validator says so)
  'i11.r.check': ({ p }, k) => !p.board[mv(p, k).to] && forcing(p, k) && keeps(p, k, 6) && !gains(p, k, 6),
  // a capture or check that costs more than it wins, at once or (proven in LATE) a few moves later
  'i11.r.loses': (s, k) => forcing(s.p, k) && wrong(s, k),
  // the very next move takes something for good; what the learner can win back first is lost `later`
  'i11.r.hangs': (s, k) => !keeps(s.p, k, 2) && !keeps(s.p, k, 4) && wrong(s, k),
  'i11.r.later': (s, k) => (keeps(s.p, k, 2) || keeps(s.p, k, 4)) && wrong(s, k),
};
/** The moves that do what the prompt asks and are neither accepted nor proven wrong. */
export const missing = (s: Spot): string[] => {
  const good = accepted(s.table);
  return legalMoves(s.p).map(keyOf).filter((k) => !good.includes(k) && goalOf(s)(s.p, k) && safe(s.id, s.p, k) && !lasts(s, k));
};
/** The opponent's replies in a tree: each keeps everything for the opponent at 4 plies and leaves the learner no capture that wins a Soldier. Returns what is wrong. */
export function badReplies(s: Spot, next: LineLearnerNode['next']): string[] {
  return Object.entries(next ?? {}).flatMap(([k, n]) => {
    if (n.kind !== 'opponent') return [];
    const mid = after(s.p, k);
    return n.replies.flatMap((r) => {
      const q = after(mid, r.move);
      const wins = legalMoves(q).filter((m) => q.board[m.to] && gains(q, keyOf(m), 6)).map(keyOf);
      return [...(keeps(mid, r.move, 4) ? [] : [`${s.name} ${k} ${r.move}: the opponent loses something`]), ...wins.map((w) => `${s.name} ${k} ${r.move}: ${w} wins a Soldier`)];
    });
  });
}
/** The learner nodes of a tree by the name of their position (`spotsOf`). */
export const nodesOf = (id: string, root: LineNode, path: string[] = []): [string, LineLearnerNode][] =>
  root.kind !== 'learner' ? [] : [[[id, ...path].join(' '), root], ...Object.entries(root.next ?? {}).flatMap(([k, n]) => (n.kind === 'opponent' ? n.replies.flatMap((r) => nodesOf(id, r.next, [...path, k, r.move])) : []))];
/** The rule of every table: complete; no move wins 2 points; accepted moves do what the prompt asks and stay less than a Soldier down at 4 and 6 plies,
 *  except those of BACK (even again at 8); at most a third is accepted; every reason is true. */
export function checkSpot(s: Spot) {
  const { p, table } = s;
  expect(table.map((r) => r.move).sort()).toEqual(legalMoves(p).map(keyOf).sort());
  for (const depth of [4, 6]) expect(someMoveGains(p, depth, 2), `a move wins 2 points at ${depth} plies`).toBe(false);
  const good = accepted(table);
  expect(good.length).toBeGreaterThan(0);
  expect(missing(s), 'does what the prompt asks and is not accepted').toEqual([]);
  expect(good.length * 3, 'selective').toBeLessThanOrEqual(table.filter((r) => r.class !== 'error').length);
  for (const r of table) {
    const tag = `${s.name}: ${r.move} (${r.reason ?? r.class})`;
    if (isAccepted(r.class)) {
      const now = [4, 6].every((depth) => keeps(p, r.move, depth));
      expect(now, tag).toBe(!BACK.includes(`${s.name} ${r.move}`));
      if (!now) expect(keeps(p, r.move, 8), tag).toBe(true);
      if (r.reason !== 'i11.r.wins') expect(goalOf(s)(p, r.move), tag).toBe(true);
    }
    if (r.source !== 'authored') continue;
    const claim = CLAIM[r.reason!];
    if (r.reason!.startsWith('i11.r.plan.')) expect([PLANS[p.turn].includes(r.move), r.reason], tag).toEqual([true, `i11.r.plan.${r.move.replace('-', '')}`]);
    else if (claim) expect(claim(s, r.move), tag).toBe(true);
    else expect(r.reason, tag).toBe(`${s.id}.r.${r.move.replace('-', '')}`);
  }
}
export { typeAt };
