// Dev-time: the new items of unit i08 (S3.7.a: lessons i08l1, i08l2, i08l4 and the check pool) as data, and their drafts with complete
// tables from the engine (text KEYS only). The pilot lesson i08l3 and the task i08-g1 (S2.15) are not built here: scripts/build-i08.ts
// keeps them as they are in the unit file. Every position is a move sequence from the start position.
import { isGeneralAttacked, legalMoves, makeMove, materialBalance, parseFen, squareName, START_FEN, toFen, type Move, type Position } from '../src/engine';
import { evaluatePredicate, type Predicate } from '../src/analysis/judge';
import { formatMove } from '../src/notation/format';
import { searchAtLeast, someMoveGains, syncSafety } from '../src/content/proof-search';

/* eslint-disable @typescript-eslint/no-explicit-any */
export const key = (m: Move) => `${squareName(m.from)}-${squareName(m.to)}`;
export const mv = (p: Position, k: string): Move => {
  const m = legalMoves(p).find((x) => key(x) === k);
  if (!m) throw new Error(`illegal ${k} in ${toFen(p)}`);
  return m;
};
export const play = (seq: string): Position => seq.split(' ').reduce((p, k) => makeMove(p, mv(p, k)), parseFen(START_FEN));
export const bal = (p: Position) => materialBalance(p.board, p.turn);
/** Less than `t` points down after the move and the best play of `depth` plies in all (one null-window search). */
export const keeps = (p: Position, k: string, depth: number, t = 1): boolean => !searchAtLeast(makeMove(p, mv(p, k)), t - bal(p) - 1e-6, { depth: depth - 1 }).value;
export const guardOk = (id: string, p: Position, k: string): boolean => (syncSafety()(p, mv(p, k), { itemId: id }) as { safe?: boolean }).safe === true;
export const meets = (goal: Predicate, p: Position, k: string): boolean => evaluatePredicate(goal, { before: p, moves: [mv(p, k)] }) === true;
const forcing = (p: Position, k: string) => {
  const m = mv(p, k),
    q = makeMove(p, m);
  return !!p.board[m.to] || isGeneralAttacked(q.board, q.turn);
};

// ---------- Goals ----------

const out = (measure: 'horses-out' | 'chariots-out'): Predicate => ({ kind: 'development', measure, increaseBy: 1 });
/** dev: a Horse or a Chariot comes into play · chariot · horse: only that piece. Others name a piece by its square. */
/** free: a Horse gets its two forward jumps (its Soldier steps off its leg) · safe: every move that keeps everything. */
export type Goal = 'dev' | 'chariot' | 'horse' | 'free' | 'safe' | Predicate;
export const predicateOf = (g: Goal): Predicate =>
  g === 'dev' ? { kind: 'any', of: [out('horses-out'), out('chariots-out')] } : g === 'chariot' ? out('chariots-out') : g === 'horse' ? out('horses-out') : g === 'free' ? { kind: 'any', of: [{ kind: 'mobility', piece: 'c2', increaseBy: 2 }, { kind: 'mobility', piece: 'g2', increaseBy: 2 }] } : g === 'safe' ? { kind: 'mobility', piece: 'e0', min: 0 } : g;

/** A move tree: learner move → null (the line ends there) or the opponent's replies, each with the next node. */
export type Tree = { [learner: string]: null | { [reply: string]: Node } };
export interface Node {
  goal: Goal;
  tree: Tree;
}
export interface Item {
  id: string;
  kind: 'card' | 'select' | 'choice' | 'decision' | 'line';
  seq: string;
  assist?: 'G2' | 'G1' | 'G0';
  /** Prompt family `i08.p.<prompt>` (own prompt `<id>.p` when missing). */
  prompt?: string;
  goal?: Goal;
  tree?: Tree;
  /** Known plans accepted as `sound` beside the goal (default at goal `dev`: C8=7, R2+6, R2+4, P7+1, P3+1; D14). */
  sound?: string[];
  /** Accepted moves whose own reason is `<id>.r.<move>`. */
  own?: string[];
  tempt?: string;
  /** Moves (after their path in a line) that hold at 4 and 6 plies and lose a Soldier at 8 (`generate-i08.ts deep`): refused as `i08.r.later`. */
  later?: string[];
  misconceptions?: string[];
  /** Hint move of a decision, or of every node of a line (its first tree move). */
  hint?: string;
  highlight?: string[];
  query?: object;
  /** Choice: options in order a–d; a move or a text; the first is right. */
  options?: { move?: string; tag?: string }[];
  critical?: boolean;
  tactic?: boolean;
  strand?: 'OD' | 'PA';
  objective?: string;
}

const PLANS = ['b2-c2', 'h0-h6', 'h0-h4', 'c3-c4', 'g3-g4'];
const M1 = 'i08.m1',
  M2 = 'i08.m2',
  M3 = 'i08.m3';
// Moves of the Screen Horses that many items share.
const S0 = 'h2-e2 h9-g7 h0-g2 i9-h9';
const S1 = `${S0} i0-h0 b9-c7`;

export const LESSONS: Record<string, Item[]> = {
  i08l1: [
    { id: 'i08l1-01', kind: 'card', seq: 'h2-e2 h9-g7', highlight: ['e2', 'e3', 'e6', 'g7'] },
    { id: 'i08l1-02', kind: 'card', seq: 'h2-e2 b9-c7 g3-g4 c6-c5', highlight: ['e2', 'c0', 'g0', 'e3'] },
    { id: 'i08l1-03', kind: 'card', seq: 'h2-e2 h9-g7 h0-g2 b9-c7 e2-e6 g7-e6', highlight: ['e6', 'c7'], misconceptions: [M2] },
    { id: 'i08l1-04', kind: 'select', seq: 'h2-e2 h9-g7 g3-g4 i9-h9', assist: 'G2', query: { kind: 'attacked-pieces', side: 'black' } },
    { id: 'i08l1-05', kind: 'choice', seq: 'h2-e2 h9-g7 c3-c4 b9-c7', assist: 'G2', options: [{}, { tag: M2 }, { tag: M3 }] },
    { id: 'i08l1-06', kind: 'decision', seq: 'h2-e2 h9-i7 h0-g2 i6-i5', assist: 'G1', goal: { kind: 'captured', piece: 'e6' }, own: ['e2-e6'], tempt: 'b2-b9', hint: 'e2-e6', tactic: true },
    { id: 'i08l1-07', kind: 'decision', seq: 'h2-e2 h9-g7 h0-g2 b9-c7 g3-g4 g9-e7', assist: 'G1', prompt: 'dev', goal: 'dev', tempt: 'e2-e6', hint: 'i0-h0' },
    { id: 'i08l1-08', kind: 'choice', seq: 'h2-e2 c6-c5 h0-g2 h7-i7', assist: 'G0', options: [{}, { tag: M1 }, { tag: M3 }], tactic: true },
  ],
  i08l2: [
    { id: 'i08l2-01', kind: 'card', seq: S1, highlight: ['c7', 'g7', 'e6'] },
    { id: 'i08l2-02', kind: 'card', seq: 'h2-e2 b9-c7 h0-g2 h9-g7 b0-c2 c6-c5', highlight: ['c5', 'i0', 'h0'], misconceptions: [M1] },
    {
      id: 'i08l2-03', kind: 'line', seq: `${S0} c3-c4 c9-e7`, assist: 'G2', goal: 'dev', tempt: 'a0-a1',
      tree: { 'i0-h0': { 'b9-c7': { goal: 'dev', tree: { 'b0-c2': null } }, 'g6-g5': { goal: 'dev', tree: { 'b0-c2': null } } } },
    },
    {
      id: 'i08l2-04', kind: 'line', seq: `${S1} b0-c2 g6-g5`, assist: 'G2', goal: 'chariot', sound: [], tempt: 'a0-b0',
      tree: {
        'a0-a1': {
          'c9-e7': { goal: { kind: 'reach', piece: 'a1', squares: ['d1', 'f1'] }, tree: { 'a1-d1': null } },
          'f9-e8': { goal: { kind: 'reach', piece: 'a1', squares: ['d1', 'f1'] }, tree: { 'a1-d1': null } },
        },
      },
    },
    { id: 'i08l2-05', kind: 'decision', seq: `${S1} b2-c2 c6-c5 h0-h6 c9-e7`, assist: 'G1', goal: 'dev', sound: ['c3-c4', 'g3-g4', 'h6-i6'], own: ['b0-a2', 'c3-c4', 'h6-i6'], tempt: 'e2-e6', hint: 'b0-a2' },
    {
      id: 'i08l2-06', kind: 'line', later: ['h0-g2 c6-c5 a0-a1'], seq: 'h2-e2 h9-g7 b0-c2 b9-c7 g3-g4 c9-e7', assist: 'G1', goal: 'dev', tempt: 'a0-b0',
      tree: { 'h0-g2': { 'i9-h9': { goal: 'dev', tree: { 'i0-h0': null } }, 'c6-c5': { goal: 'dev', tree: { 'i0-h0': null } } } },
    },
    { id: 'i08l2-07', kind: 'decision', seq: `${S0} i0-h0 g6-g5 b0-c2 b9-c7 c3-c4 f9-e8`, assist: 'G0', prompt: 'dev', goal: 'dev', tempt: 'a0-b0', hint: 'a0-a1', critical: true },
  ],
  i08l4: [
    { id: 'i08l4-01', kind: 'card', seq: `${S1} b0-c2 f9-e8`, highlight: ['e2', 'e6', 'c7', 'g7'], misconceptions: [M3] },
    { id: 'i08l4-02', kind: 'card', seq: `${S1} c3-c4 g6-g5 b0-c2 c9-e7`, highlight: ['c2', 'c4', 'a0', 'h0'] },
    { id: 'i08l4-03', kind: 'choice', seq: `${S1} b0-c2 g6-g5 h0-h6 c9-e7`, assist: 'G2', strand: 'PA', options: [{ move: 'c3-c4' }, { move: 'e2-e6', tag: M3 }, { move: 'a0-b0', tag: M1 }] },
    { id: 'i08l4-04', kind: 'choice', seq: `${S1} b0-c2 g6-g5 a0-a1 c9-e7`, assist: 'G2', strand: 'PA', options: [{ move: 'a1-d1' }, { move: 'e2-e6', tag: M3 }, { move: 'a1-b1', tag: M1 }] },
    { id: 'i08l4-05', kind: 'decision', seq: `${S1} c3-c4 g6-g5 b0-c2 c9-e7 a0-a1 f9-e8`, assist: 'G1', strand: 'PA', goal: { kind: 'reach', piece: 'a1', squares: ['d1', 'f1'] }, sound: [], tempt: 'a1-b1', hint: 'a1-d1' },
    { id: 'i08l4-06', kind: 'decision', seq: `${S1} b0-c2 g6-g5 a0-a1 g9-e7 a1-d1 f9-e8`, assist: 'G1', strand: 'PA', goal: 'free', sound: [], tempt: 'e2-e6', hint: 'c3-c4' },
    {
      id: 'i08l4-07', kind: 'line', seq: `${S1} b0-c2 g6-g5 a0-a1 d9-e8`, assist: 'G1', strand: 'PA', goal: { kind: 'reach', piece: 'a1', squares: ['d1', 'f1'] }, sound: [], tempt: 'a1-b1',
      tree: { 'a1-d1': { 'c9-e7': { goal: 'free', tree: { 'c3-c4': null } }, 'h7-h5': { goal: 'free', tree: { 'c3-c4': null } } } },
    },
    { id: 'i08l4-08', kind: 'decision', seq: `${S1} b0-c2 g6-g5 h0-h4 f9-e8 a0-a1 g9-e7 a1-d1 h7-i7`, assist: 'G0', strand: 'PA', goal: 'safe', own: ['h4-h9', 'd1-h1', 'h4-h2'], later: ['h4-e4'], tempt: 'c3-c4', critical: true, tactic: true },
  ],
};

export const CHECKS: Item[] = [
  { id: 'i08-c01', kind: 'choice', seq: 'h2-e2 b9-c7 b0-c2 c9-e7', objective: 'i08l1', options: [{}, { tag: M2 }, { tag: M3 }, { tag: M1 }] },
  { id: 'i08-c02', kind: 'decision', seq: 'h2-e2 h9-g7 g3-g4 b9-c7', objective: 'i08l1', prompt: 'dev', goal: 'dev', tempt: 'e2-e6' },
  { id: 'i08-c03', kind: 'choice', seq: 'h2-e2 b9-a7 h0-g2 h7-h5', objective: 'i08l1', tactic: true, options: [{}, { tag: M1 }, { tag: M3 }] },
  { id: 'i08-c04', kind: 'decision', seq: 'h2-e2 g6-g5 b0-c2 h7-h5', objective: 'i08l1', prompt: 'best', goal: { kind: 'captured', piece: 'e6' }, own: ['e2-e6'], tempt: 'h0-g2', tactic: true },
  {
    id: 'i08-c05', kind: 'line', seq: 'h2-e2 b9-c7 h0-g2 h9-g7 i0-h0 i9-h9 g3-g4 c6-c5', objective: 'i08l2', prompt: 'dev', goal: 'dev', tempt: 'e2-e6',
    tree: { 'b0-c2': { 'g9-e7': { goal: 'dev', tree: { 'a0-a1': null } }, 'c9-e7': { goal: 'dev', tree: { 'a0-a1': null } } } },
  },
  {
    id: 'i08-c06', kind: 'line', seq: 'h2-e2 h9-g7 b0-c2 i9-h9', objective: 'i08l2', prompt: 'dev', goal: 'dev', tempt: 'a0-b0',
    tree: { 'h0-g2': { 'b9-c7': { goal: 'dev', tree: { 'i0-h0': null } }, 'g6-g5': { goal: 'dev', tree: { 'i0-h0': null } } } },
  },
  { id: 'i08-c07', kind: 'decision', seq: `${S1} b0-c2 h7-h3`, objective: 'i08l2', prompt: 'dev', goal: 'dev', tempt: 'h0-h3', critical: true },
  { id: 'i08-c08', kind: 'decision', seq: `${S1} b2-c2 c6-c5 h0-h4 g9-e7`, objective: 'i08l2', prompt: 'dev', goal: 'dev', sound: ['c3-c4', 'g3-g4'], own: ['b0-a2', 'c3-c4'], tempt: 'e2-e6' },
  {
    id: 'i08-c09', kind: 'line', seq: 'h2-e2 h7-e7 h0-g2 b9-c7', objective: 'i08l3', prompt: 'dev', goal: 'dev', tempt: 'e2-e6',
    tree: { 'i0-h0': { 'h9-g7': { goal: 'dev', tree: { 'b0-c2': null } }, 'a9-a8': { goal: 'dev', tree: { 'b0-c2': null } } } },
  },
  {
    id: 'i08-c10', kind: 'line', later: ['h0-g2 a9-b9 c3-c4'], seq: 'h2-e2 b7-e7 b0-c2 h9-g7 g3-g4 b9-c7', objective: 'i08l3', prompt: 'dev', goal: 'dev', tempt: 'e2-e6',
    tree: { 'h0-g2': { 'a9-b9': { goal: 'dev', tree: { 'i0-h0': null } }, 'i9-h9': { goal: 'dev', tree: { 'i0-h0': null } } } },
  },
  { id: 'i08-c11', kind: 'decision', seq: 'h2-e2 h7-e7 h0-g2 b7-b3 g3-g4 b9-c7 i0-h0 c6-c5', objective: 'i08l3', prompt: 'dev', goal: 'dev', tempt: 'a0-a1', critical: true },
  { id: 'i08-c12', kind: 'decision', seq: 'h2-e2 b7-e7 h0-g2 b9-c7 i0-h0 a9-b9 b0-c2 h9-g7', objective: 'i08l3', prompt: 'dev', goal: 'dev', sound: ['h0-h6', 'h0-h4', 'c3-c4', 'g3-g4'], tempt: 'h0-h7', critical: true },
  { id: 'i08-c13', kind: 'choice', seq: `${S1} g3-g4 c6-c5 b0-a2 g9-e7`, objective: 'i08l4', strand: 'PA', options: [{ move: 'b2-c2' }, { move: 'e2-e6', tag: M3 }, { move: 'a0-b0', tag: M1 }] },
  { id: 'i08-c14', kind: 'choice', seq: 'h2-e2 h9-g7 h0-g2 b9-c7 b0-c2 i9-i8 a0-a1 i8-f8 c3-c4 c9-e7', objective: 'i08l4', strand: 'PA', options: [{ move: 'a1-d1' }, { move: 'e2-e6', tag: M3 }, { move: 'a1-f1', tag: M1 }] },
  { id: 'i08-c15', kind: 'decision', seq: 'h2-e2 h9-g7 h0-g2 b9-c7 b0-c2 c6-c5 i0-i1 c9-e7', objective: 'i08l4', strand: 'PA', prompt: 'horse', goal: 'free', sound: [], tempt: 'c3-c4' },
  { id: 'i08-c16', kind: 'decision', seq: 'h2-e2 b7-e7 h0-g2 b9-c7 b0-c2 h9-g7 a0-a1 i9-i8', objective: 'i08l4', strand: 'PA', prompt: 'char', goal: { kind: 'reach', piece: 'a1', squares: ['d1', 'f1'] }, sound: [], tempt: 'e2-e6' },
];
export const ITEMS: Item[] = [...Object.values(LESSONS).flat(), ...CHECKS];

// ---------- Drafts ----------

export interface Draft {
  item: any;
  facts: string[];
  problems: string[];
}

/** The rule's name for a refused or accepted move; the texts are `i08.r.<reason>` unless the item has its own. */
function rowOf(it: Item, p: Position, k: string, goal: Goal, sound: readonly string[], path: string): any {
  const ok = guardOk(it.id, p, k),
    force = forcing(p, k),
    wanted = meets(predicateOf(goal), p, k);
  const own = it.own?.includes(k) ? { reason: `${it.id}.r.${k.replace('-', '')}` } : null;
  if (!ok) {
    const tag = k === 'e2-e6' ? M2 : k === it.tempt ? M1 : undefined;
    return force || tag ? { move: k, class: 'error', source: 'authored', reason: k === 'e2-e6' ? 'i08.r.capture' : force ? 'i08.r.loses' : 'i08.r.hangs', ...(tag ? { misconception: tag } : {}) } : { move: k, class: 'error', source: 'computed' };
  }
  if (it.later?.includes(path ? `${path} ${k}` : k)) return { move: k, class: 'error', source: 'authored', reason: 'i08.r.later' };
  const edge = goal === 'dev' && !own && ['b0-a2', 'h0-i2'].includes(k);
  const grab = force && goal === 'dev' && !!p.board[mv(p, k).to] && keepsGain(p, mv(p, k));
  if (grab && keeps(p, k, 4)) return { move: k, class: 'sound', source: 'authored', reason: 'i08.r.wins' };
  if (wanted || sound.includes(k) || force) {
    // a loss at 4 or 6 plies that is won back by the eighth is none
    const safe = (keeps(p, k, 4) && keeps(p, k, 6)) || keeps(p, k, 8);
    if (!safe && !keeps(p, k, 2)) return { move: k, class: 'error', source: 'authored', reason: 'i08.r.hangs', ...(k === it.tempt ? { misconception: M1 } : {}) };
    if (!safe) return { move: k, class: 'error', source: 'authored', reason: 'i08.r.later' };
    if (edge) return { move: k, class: 'dubious', source: 'authored', reason: 'i08.r.edge' };
    if (wanted || sound.includes(k)) {
      const horse = p.board[mv(p, k).from]!.type === 'horse';
      const reason = own?.reason ?? (k === 'b2-c2' ? 'i08.r.c87' : k === 'h0-h6' ? 'i08.r.r26' : k === 'h0-h4' ? 'i08.r.r24' : ['c3-c4', 'g3-g4'].includes(k) ? 'i08.r.soldier' : goal === 'dev' || goal === 'chariot' || goal === 'horse' ? (horse ? 'i08.r.horse' : 'i08.r.chariot') : goal === 'safe' ? 'i08.r.safe' : 'i08.r.file');
      return { move: k, class: wanted ? 'target' : 'sound', source: 'authored', reason };
    }
    return { move: k, class: 'dubious', source: 'authored', reason: 'i08.r.trade' };
  }
  return { move: k, class: 'dubious', source: 'computed' };
}

/** What the engine says about one position of an item: its table and the problems found (the slow part of a draft). */
export interface Judged {
  table: any[];
  problems: string[];
}
function judge(it: Item, p: Position, goal: Goal, sound: readonly string[], path: string): Judged {
  const table = legalMoves(p).map((m) => rowOf(it, p, key(m), goal, sound, path));
  const problems: string[] = [];
  for (const depth of [4, 6]) if (someMoveGains(p, depth, 2)) problems.push(`a move wins 2 points at ${depth} plies`);
  // a tactic item asks for the capture: no refused move may win a point as well
  if (it.tactic && goal !== 'safe') for (const r of table) if (r.class === 'dubious' && keepsGain(p, mv(p, r.move))) problems.push(`refused ${r.move} wins a point too`);
  for (const r of table) if (r.reason === 'i08.r.trade' && keepsGain(p, mv(p, r.move))) problems.push(`${r.move} is no trade: it wins a point`);
  return { table, problems };
}
/** The learner's positions of a line or decision, by path ('' = the first). */
export function positionsOf(it: Item): Map<string, { p: Position; goal: Goal; sound: readonly string[] }> {
  const all = new Map<string, { p: Position; goal: Goal; sound: readonly string[] }>();
  const walk = (p: Position, goal: Goal, sound: readonly string[], tree: Tree | undefined, path: string[]) => {
    all.set(path.join(' '), { p, goal, sound });
    for (const [k, replies] of Object.entries(tree ?? {})) for (const [r, n] of Object.entries(replies ?? {})) walk(makeMove(makeMove(p, mv(p, k)), mv(makeMove(p, mv(p, k)), r)), n.goal, n.goal === 'dev' ? PLANS : [], n.tree, [...path, k, r]);
  };
  if (it.kind === 'decision' || it.kind === 'line') walk(play(it.seq), it.goal ?? 'dev', it.sound ?? ((it.goal ?? 'dev') === 'dev' ? PLANS : []), it.tree, []);
  return all;
}
export const judgeAt = (it: Item, path: string): Judged => {
  const { p, goal, sound } = positionsOf(it).get(path)!;
  return judge(it, p, goal, sound, path);
};

function nodeOf(it: Item, p: Position, goal: Goal, sound: readonly string[], tree: Tree | undefined, path: string[], d: Draft, given: Given): any {
  const { table, problems } = given?.[path.join(' ')] ?? judge(it, p, goal, sound, path.join(' '));
  const good = table.filter((r) => r.class === 'target' || r.class === 'sound').map((r) => r.move);
  const pass = table.filter((r) => r.class !== 'error').length;
  const at = path.length ? `after ${path.join(' ')}: ` : '';
  const n = (k: string) => `${k}(${formatMove(mv(p, k), p, 'traditional', 'en')})`;
  d.facts.push(`${at}accepted ${good.map(n).join(' ')}; ${table.length} legal, ${pass} pass the guard; errors by hand ${table.filter((r) => r.class === 'error' && r.source === 'authored').map((r) => `${n(r.move)}:${r.reason.split('.').at(-1)}`).join(' ')}; trades ${table.filter((r) => r.reason === 'i08.r.trade').map((r) => n(r.move)).join(' ')}`);
  if (!good.length) d.problems.push(`${at}nothing accepted`);
  if (good.length * 3 > (goal === 'safe' ? table.length : pass)) d.problems.push(`${at}not selective: ${good.length} of ${pass}`);
  for (const x of problems) d.problems.push(at + x);
  if (!path.length && it.tempt && (good.includes(it.tempt) || !table.some((r) => r.move === it.tempt))) d.problems.push(`tempting ${it.tempt} is accepted or illegal`);
  const base = { table, ...(good.length === 1 ? { alternatives: false } : {}) };
  if (it.kind === 'decision') return base;
  for (const k of Object.keys(tree!)) if (!good.includes(k)) d.problems.push(`${at}${k} is in the tree but not accepted`);
  const last = Object.values(tree!).every((x) => !x);
  return {
    kind: 'learner', ...base, ...(it.objective ? {} : { objective: predicateOf(goal) }),
    ...(it.assist ? { hints: { idea: `${it.id}.hint${path.length ? '2' : ''}`, move: Object.keys(tree!)[0] } } : {}),
    next: Object.fromEntries(
      good.map((k) => {
        const replies = tree![k];
        if (!replies) return [k, { kind: 'leaf', goal: { kind: 'end' }, text: !last ? `${it.id}.early` : k in tree! ? `${it.id}.done` : 'i08.done.other' }];
        const q = makeMove(p, mv(p, k));
        return [
          k,
          {
            kind: 'opponent',
            replies: Object.entries(replies).map(([r, node]) => {
              if (!guardOk(it.id, q, r)) d.problems.push(`${at}${k} ${r}: the reply fails the guard`);
              const after = makeMove(q, mv(q, r));
              const free = legalMoves(after).filter((m) => after.board[m.to] && keepsGain(after, m));
              if (free.length) d.problems.push(`${at}${k} ${r}: leaves ${free.map(key)}`);
              return { move: r, text: `${it.id}.${r.replace('-', '')}`, next: nodeOf(it, after, node.goal, typeof node.goal === 'string' && node.goal === 'dev' ? PLANS : [], node.tree, [...path, k, r], d, given) };
            }),
          },
        ];
      }),
    ),
  };
}
/** The capture wins a point or more by the sixth ply. */
const keepsGain = (p: Position, m: Move) => !searchAtLeast(makeMove(p, m), -bal(p) - 1 + 1e-6, { depth: 5 }).value;

/** Judged positions by path, computed elsewhere (scripts/i08-queue.ts). */
type Given = Record<string, Judged> | undefined;
export function draft(it: Item, given?: Given): Draft {
  const p = play(it.seq);
  const d: Draft = { item: null, facts: [], problems: [] };
  const check = !!it.objective;
  const common = { id: it.id, version: 1, status: 'verified', source: { kind: 'authored' }, side: 'red' };
  if (it.kind === 'card') {
    d.item = { type: 'learn', ...common, ...(it.misconceptions ? { misconceptions: it.misconceptions } : {}), fen: toFen(p), text: `${it.id}.text`, highlight: it.highlight };
    return d;
  }
  if (p.turn !== 'red') d.problems.push('Black to move');
  const goal = it.goal ?? 'dev';
  const sound = it.sound ?? (goal === 'dev' ? PLANS : []);
  let body: any;
  if (it.kind === 'select') body = { query: it.query, explanation: `${it.id}.x` };
  else if (it.kind === 'choice') {
    body = {
      options: it.options!.map((o, i) => ({ id: 'abcd'[i], ...(o.move ? { move: o.move } : { text: `${it.id}.${'abcd'[i]}.t` }), correct: i === 0, feedback: `${it.id}.${'abcd'[i]}`, ...(o.tag ? { misconception: o.tag } : {}) })),
    };
    const seen = it.options!.map((o) => o.move).filter((k): k is string => !!k);
    for (const k of seen.length ? seen : ['e2-e6']) d.facts.push(`${k} (${formatMove(mv(p, k), p, 'traditional', 'en')}): guard ${guardOk(it.id, p, k)}, keeps 4/6 ${keeps(p, k, 4)}/${keeps(p, k, 6)}, wins a point at 6: ${keepsGain(p, mv(p, k))}`);
    if (it.tactic && !keepsGain(p, mv(p, 'e2-e6'))) d.problems.push('the capture wins nothing');
    if (seen.length) {
      if (!guardOk(it.id, p, seen[0]) || !keeps(p, seen[0], 4) || !keeps(p, seen[0], 6)) d.problems.push(`${seen[0]} is not sound`);
      for (const k of seen.slice(1)) if (keeps(p, k, 4) && keeps(p, k, 6)) d.problems.push(`wrong option ${k} loses nothing`);
    }
  } else if (it.kind === 'decision') {
    body = nodeOf(it, p, goal, sound, undefined, [], d, given);
    if (!check) body.objective = predicateOf(goal);
    if (it.hint) body.hints = { idea: `${it.id}.hint`, move: it.hint };
  } else body = { root: nodeOf(it, p, goal, sound, it.tree, [], d, given) };
  const tags = new Set(JSON.stringify(body).match(/i08\.m[123]/g) ?? []);
  const four = it.kind === 'decision' || it.kind === 'line';
  if (four && !it.tempt) d.problems.push('no tempting move');
  d.item = {
    type: it.kind === 'select' ? 'select-squares' : it.kind, ...common, assist: it.assist ?? 'G0', strand: it.strand ?? 'OD', nature: it.tactic ? 'tactic' : 'quiet', critical: !!it.critical, misconceptions: [...tags].sort(),
    fen: toFen(p), prompt: it.prompt ? `i08.p.${it.prompt}` : `${it.id}.p`, ...body,
    ...(four ? { feedback: { purpose: `${it.id}.purpose`, keyReply: `${it.id}.key`, commonError: `${it.id}.error`, temptingAlternative: { move: it.tempt, text: `${it.id}.tempt` } } } : {}),
    ...(check ? { unit: 'i08', objective: it.objective } : {}),
  };
  return d;
}
