// TEST-ONLY helpers of the i09 proofs (S3.7.b): the items, their decision nodes and the table rule. Everything reads the content files and
// asks the engine; nothing comes from scripts/i09-items.ts, which wrote the items. Board helpers are shared with i08-test-lib.ts.
import { expect } from 'vitest';
import { isGeneralAttacked, legalMoves, squareName, type Position } from '../engine';
import { isAccepted } from '../lessons/decision';
import { accepted, after, gains, keeps, keyOf, mv, safe, spotsOf as lineSpots, type Spot } from './i08-test-lib';
import { allUnits } from './index';
import { BACK, LATE, STANDARD } from './i09-proofs';
import { poolFiles } from './pools';
import { searchAtLeast, someMoveGains } from './proof-search';
import { materialBalance } from '../engine';
import type { AssessmentItem, Exercise, LineExercise, LineLearnerNode, LineNode, PlayExercise, Unit } from './types';

export const i09 = allUnits.find((u) => u.id === 'i09') as Unit;
export const pool = poolFiles['i09-check'].items as AssessmentItem[];
export const lessonItems: Exercise[] = i09.lessons.flatMap((l) => l.exercises);
export const own: Exercise[] = [...lessonItems, ...pool];
export const byId = (id: string) => own.find((e) => e.id === id) as Exercise;
export const task = byId('i09-g1') as PlayExercise;
/** Every position in which the learner has to find a move: decisions, the learner nodes of the lines and of the task's tree. */
export const spotsOf = (e: Exercise): Spot[] => lineSpots(e.type === 'play' ? ({ ...e, type: 'line', root: e.tree! } as unknown as LineExercise) : e);

const bal = (p: Position) => materialBalance(p.board, p.turn);
const type = (p: Position, k: string) => p.board[mv(p, k).from]!.type;
const forcing = (p: Position, k: string) => {
  const q = after(p, k);
  return !!p.board[mv(p, k).to] || isGeneralAttacked(q.board, q.turn);
};
const [file, rank, to] = [(k: string) => k[0], (k: string) => Number(k[1]), (k: string) => k.slice(3)];
/** What a prompt can ask for, read from the move and the board (not from the item's stored predicate). */
const ASK = {
  horse: (p: Position, k: string) => type(p, k) === 'horse' && rank(k) === 9 && ['c7', 'g7'].includes(to(k)),
  edge: (p: Position, k: string) => type(p, k) === 'horse' && rank(k) === 9 && ['b', 'h'].includes(file(k)) && ['a7', 'i7'].includes(to(k)),
  chariot: (p: Position, k: string) => type(p, k) === 'chariot' && ['a9', 'i9'].includes(k.slice(0, 2)),
  elephant: (p: Position, k: string) => type(p, k) === 'elephant' && to(k) === 'e7',
  step: (_: Position, k: string) => ['c6-c5', 'g6-g5'].includes(k),
  jump: (p: Position, k: string) => type(p, k) === 'horse' && rank(k) <= 7 && Number(k[4]) < rank(k),
  /** A Chariot of Red on the h-file loses at least two of its moves. */
  block: (p: Position, k: string) => {
    const on = (q: Position) => legalMoves({ ...q, turn: 'red' }).filter((m) => squareName(m.from) === 'h0').length;
    return on(p) - on(after(p, k)) >= 2;
  },
  offer: (p: Position, k: string) => legalMoves({ ...after(p, k), turn: 'black' }).some((m) => squareName(m.to) === 'h6' && squareName(m.from) === 'h9'),
  take: (_: Position, k: string) => to(k) === 'e6',
  /** The right Chariot goes along its file. */
  file: (_: Position, k: string) => k.startsWith('h9-h'),
  safe: () => true,
};
type Ask = (p: Position, k: string) => boolean;
const either = (...a: Ask[]): Ask => (p, k) => a.some((f) => f(p, k));
/** What each item asks for; `+<move> <reply>` = the later position of a line after them. */
export const GOAL: Record<string, Ask> = {
  'i09l1-05': ASK.horse, 'i09l1-06': either(ASK.horse, ASK.edge, ASK.chariot),
  'i09l2-03': ASK.chariot, 'i09l2-03+': ASK.step, 'i09l2-04': ASK.elephant, 'i09l2-04+': ASK.chariot, 'i09l2-05': ASK.step, 'i09l2-06': ASK.block, 'i09l2-07': ASK.chariot,
  'i09l3-04': ASK.jump, 'i09l3-04+': ASK.elephant, 'i09l3-05': ASK.offer, 'i09l3-06': ASK.jump, 'i09l3-07': either(ASK.jump, ASK.offer),
  'i09l4-03': ASK.horse, 'i09l4-03+': ASK.chariot, 'i09l4-04': either(ASK.horse, ASK.edge), 'i09l4-05': ASK.elephant, 'i09l4-06': ASK.horse, 'i09l4-06+': ASK.elephant, 'i09l4-07': ASK.step,
  'i09-c02': either(ASK.horse, ASK.edge), 'i09-c04': ASK.take,
  'i09-c05': ASK.horse, 'i09-c05+h9-g7 i0-i1': ASK.chariot, 'i09-c05+h9-g7 h0-g2': ASK.step, 'i09-c06': ASK.step, 'i09-c07': ASK.chariot, 'i09-c08': ASK.elephant,
  'i09-c09': ASK.jump, 'i09-c09+': ASK.elephant, 'i09-c10': ASK.file, 'i09-c11': ASK.safe, 'i09-c13': ASK.block, 'i09-c14': ASK.step, 'i09-c14+': ASK.elephant, 'i09-c15': ASK.safe,
};
/** The known plans that the task accepts beside a developing Horse or Chariot. */
export const PLANS = ['c6-c5', 'g6-g5', 'c9-e7', 'g9-e7', 'g7-f5', 'c7-d5', 'h7-i7', 'h7-h3'];
export function goalOf(s: Spot): Ask {
  if (s.id === 'i09-g1') return either(ASK.horse, ASK.edge, ASK.chariot, (_, k) => PLANS.includes(k));
  if (s.name === s.id) return GOAL[s.id];
  return GOAL[`${s.id}+${s.name.slice(s.id.length + 1)}`] ?? GOAL[`${s.id}+`];
}

/** A refused move that passes the guard of the level is wrong only if the loss lasts: after Red's reply in LATE Black is still a point down 6 plies later (8 in all). */
const lasts = (s: Spot, k: string) => {
  const reply = LATE[`${s.name} ${k}`];
  return !!reply && !searchAtLeast(after(s.p, k, reply), bal(s.p) - 1 + 1e-6, { depth: 6 }).value;
};
const wrong = (s: Spot, k: string) => (safe(s.id, s.p, k) ? lasts(s, k) : ![4, 6].every((depth) => keeps(s.p, k, depth)));
/** What each shared reason says, checked on the board. */
const CLAIM: Record<string, (s: Spot, k: string) => boolean> = {
  'i09.r.horse': ({ p }, k) => ASK.horse(p, k) || ASK.edge(p, k),
  'i09.r.edge': ({ p }, k) => ASK.edge(p, k),
  'i09.r.chariot': ({ p }, k) => ASK.chariot(p, k),
  // the other Elephant can take back on e7
  'i09.r.elephant': ({ p }, k) => ASK.elephant(p, k) && legalMoves({ ...p, turn: 'black' }).filter((m) => p.board[m.from]!.type === 'elephant' && squareName(m.to) === 'e7').length === 2,
  // the Soldier leaves the point in front of a Horse that stands behind it, or can come there
  'i09.r.step': ({ p }, k) => ASK.step(p, k) && ['horse', undefined].includes(p.board[7 * 9 + k.charCodeAt(0) - 97]?.type),
  'i09.r.jump': ({ p }, k) => ASK.jump(p, k),
  'i09.r.block': ({ p }, k) => ASK.block(p, k),
  'i09.r.offer': ({ p }, k) => ASK.offer(p, k),
  // no Soldier stands on the file
  'i09.r.file': ({ p }, k) => ASK.file(p, k) && !p.board.some((x, i) => x?.type === 'soldier' && squareName(i)[0] === 'h'),
  'i09.r.take': ({ p }, k) => ASK.take(p, k) && gains(p, k, 6),
  'i09.r.safe': ({ p }, k) => keeps(p, k, 4),
  'i09.r.wins': ({ p }, k) => !!p.board[mv(p, k).to] && gains(p, k, 6),
  'i09.r.trade': ({ p }, k) => !!p.board[mv(p, k).to] && keeps(p, k, 6) && !gains(p, k, 6),
  'i09.r.quiet': ({ p }, k) => ['advisor', 'general', 'elephant'].includes(type(p, k)) || Number(k[4]) > rank(k),
  // a capture or check that costs more than it wins, at once or (proven in LATE) a few moves later
  'i09.r.loses': (s, k) => forcing(s.p, k) && wrong(s, k),
  // the very next move takes something for good; what Black can win back first is lost `later`
  'i09.r.hangs': (s, k) => !keeps(s.p, k, 2) && !keeps(s.p, k, 4) && wrong(s, k),
  'i09.r.later': (s, k) => (keeps(s.p, k, 2) || keeps(s.p, k, 4)) && wrong(s, k),
};
/** The moves that do what the prompt asks and are neither accepted nor proven wrong. */
export const missing = (s: Spot): string[] => {
  const good = accepted(s.table);
  return legalMoves(s.p).map(keyOf).filter((k) => !good.includes(k) && goalOf(s)(s.p, k) && safe(s.id, s.p, k) && !lasts(s, k));
};
/** The replies of Red in a tree: each keeps everything for Red at 4 plies and leaves Black no capture that wins a Soldier. Returns what is wrong. */
export function badReplies(s: Spot, next: LineLearnerNode['next']): string[] {
  return Object.entries(next ?? {}).flatMap(([k, n]) => {
    if (n.kind !== 'opponent') return [];
    const mid = after(s.p, k);
    return n.replies.flatMap((r) => {
      const q = after(mid, r.move);
      const wins = legalMoves(q).filter((m) => q.board[m.to] && gains(q, keyOf(m), 6)).map(keyOf);
      return [...(keeps(mid, r.move, 4) ? [] : [`${s.name} ${k} ${r.move}: Red loses something`]), ...wins.map((w) => `${s.name} ${k} ${r.move}: ${w} wins a Soldier`)];
    });
  });
}
/** The learner nodes of a tree by the name of their position (`spotsOf`). */
export const nodesOf = (id: string, root: LineNode, path: string[] = []): [string, LineLearnerNode][] =>
  root.kind !== 'learner' ? [] : [[[id, ...path].join(' '), root], ...Object.entries(root.next ?? {}).flatMap(([k, n]) => (n.kind === 'opponent' ? n.replies.flatMap((r) => nodesOf(id, r.next, [...path, k, r.move])) : []))];
/** The rule of every table: complete; no move wins 2 points (except the capture of a tactic item); accepted moves do what the prompt asks and stay
 *  less than a Soldier down at 4 and 6 plies, except those of BACK (even again at 8); at most a third is accepted; every reason is true. */
export function checkSpot(s: Spot) {
  const { p, table } = s;
  expect(table.map((r) => r.move).sort()).toEqual(legalMoves(p).map(keyOf).sort());
  if (s.id !== 'i09-c04') for (const depth of [4, 6]) expect(someMoveGains(p, depth, 2), `a move wins 2 points at ${depth} plies`).toBe(false);
  const good = accepted(table);
  expect(good.length).toBeGreaterThan(0);
  expect(missing(s), 'does what the prompt asks and is not accepted').toEqual([]);
  const of = goalOf(s) === ASK.safe ? table.length : table.filter((r) => r.class !== 'error').length;
  expect(good.length * 3, 'selective').toBeLessThanOrEqual(of);
  for (const r of table) {
    const tag = `${s.name}: ${r.move} (${r.reason ?? r.class})`;
    if (isAccepted(r.class)) {
      const name = `${s.name} ${r.move}`;
      if (STANDARD.includes(name)) expect([keeps(p, r.move, 6, 2), keeps(p, r.move, 4) && keeps(p, r.move, 6)], tag).toEqual([true, false]);
      else {
        const now = [4, 6].every((depth) => keeps(p, r.move, depth));
        expect(now, tag).toBe(!BACK.includes(name));
        if (!now) expect(keeps(p, r.move, 8), tag).toBe(true);
      }
      if (r.reason !== 'i09.r.wins') expect(goalOf(s)(p, r.move), tag).toBe(true);
    }
    if (r.source !== 'authored') continue;
    const claim = CLAIM[r.reason!];
    if (r.reason!.startsWith('i09.r.plan.')) expect([PLANS.includes(r.move), r.reason], tag).toEqual([true, `i09.r.plan.${r.move.replace('-', '')}`]);
    else if (claim) expect(claim(s, r.move), tag).toBe(true);
    else expect(r.reason, tag).toBe(`${s.id}.r.${r.move.replace('-', '')}`);
  }
}
