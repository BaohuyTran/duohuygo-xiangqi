// Dev-time: unit i09 (S3.7.b, Screen Horses as Black) as data, and its drafts with complete tables from the engine (text KEYS only).
// Every position is a move sequence from the start position with Black to move. Board helpers come from i08-items.ts.
import { isGeneralAttacked, legalMoves, makeMove, squareName, toFen, type Position } from '../src/engine';
import type { Predicate } from '../src/analysis/judge';
import { formatMove } from '../src/notation/format';
import { searchAtLeast, someMoveGains } from '../src/content/proof-search';
import { bal, guardOk, keeps, key, meets, mv, play } from './i08-items';

/* eslint-disable @typescript-eslint/no-explicit-any */
// ---------- Goals: what a prompt asks for ----------

/**
 * horse: a Horse leaves home toward the centre · horse-any: the edge counts too · chariot: a Chariot leaves its corner · dev: either ·
 * elephant: an Elephant to the centre · step: the Soldier in front of a Horse's point · jump: a Horse goes forward ·
 * safe: every move that keeps everything · others by piece: { attack: square }, { block: square },
 * { counter: square } a Horse goes forward or that piece is attacked · { file: square } that Chariot moves along its file.
 */
export type Goal = 'horse' | 'horse-any' | 'chariot' | 'dev' | 'elephant' | 'step' | 'jump' | 'safe' | { attack: string } | { block: string } | { take: string } | { counter: string } | { file: string };
const out = (measure: 'horses-out' | 'chariots-out'): Predicate => ({ kind: 'development', measure, increaseBy: 1 });
const any = (of: Predicate[]): Predicate => (of.length === 1 ? of[0] : { kind: 'any', of });
export function predicateOf(g: Goal, p: Position): Predicate {
  const on = (s: string, type: string) => p.board.some((x, i) => x?.type === type && x.color === 'black' && squareName(i) === s);
  const reach = (from: [string, string[]][], type: string) => any(from.filter(([s]) => on(s, type)).map(([piece, squares]) => ({ kind: 'reach', piece, squares })));
  if (typeof g === 'object') return 'counter' in g ? any([predicateOf('jump', p), { kind: 'attacks', target: g.counter }]) : 'file' in g ? { kind: 'reach', piece: g.file, squares: Array.from({ length: 10 }, (_, i) => `${g.file[0]}${i}`).filter((x) => x !== g.file) } : 'attack' in g ? { kind: 'attacks', target: g.attack } : 'block' in g ? { kind: 'restricts', target: g.block, reduceBy: 2 } : { kind: 'captured', piece: g.take };
  switch (g) {
    case 'horse': return reach([['b9', ['c7']], ['h9', ['g7']]], 'horse');
    case 'horse-any': return out('horses-out');
    case 'chariot': return out('chariots-out');
    case 'dev': return { kind: 'any', of: [out('horses-out'), out('chariots-out')] };
    case 'elephant': return reach([['c9', ['e7']], ['g9', ['e7']]], 'elephant');
    case 'step': return reach([['c6', ['c5']], ['g6', ['g5']]], 'soldier');
    case 'jump': return reach([['c7', ['b5', 'd5']], ['g7', ['f5', 'h5']], ['f5', ['d4', 'e3', 'g3', 'h4']], ['d5', ['b4', 'c3', 'e3', 'f4']]], 'horse');
    case 'safe': return { kind: 'mobility', piece: 'e9', min: 0 };
  }
}
const REASON: Record<string, string> = { horse: 'horse', 'horse-any': 'horse', chariot: 'chariot', elephant: 'elephant', step: 'step', jump: 'jump', safe: 'safe' };

/** A move tree: learner move → null (the line ends there) or Red's replies, each with the next node. */
export type Tree = { [learner: string]: null | { [reply: string]: Node } };
export interface Node { goal: Goal; tree: Tree }
export interface Item {
  id: string;
  kind: 'card' | 'select' | 'choice' | 'decision' | 'line' | 'play';
  seq: string;
  assist?: 'G2' | 'G1' | 'G0';
  /** Prompt family `i09.p.<prompt>` (own prompt `<id>.p` when missing). */
  prompt?: string;
  goal?: Goal;
  tree?: Tree;
  /** Accepted moves whose own reason is `<id>.r.<move>`. */
  own?: string[];
  tempt?: string;
  /** Misconception of the tempting move (default i09.m3). */
  tag?: string;
  misconceptions?: string[];
  hint?: string;
  highlight?: string[];
  query?: object;
  /** Choice: options in order a–d; a move or a text; the first is right. */
  options?: { move?: string; tag?: string }[];
  critical?: boolean;
  tactic?: boolean;
  strand?: 'OD' | 'DE';
  objective?: string;
  /** Task: the scripted lines (Black and Red moves in turn); their union is the tree. */
  lines?: string[];
  /** Task: the known plans accepted as `sound` beside the goal. */
  sound?: string[];
  reference?: string[][];
}
const M1 = 'i09.m1', M2 = 'i09.m2', M3 = 'i09.m3';
/* ITEMS */
const S = 'h2-e2 h9-g7 h0-g2 i9-h9';
const S1 = `${S} i0-h0 b9-c7`;
const R = `${S1} b0-c2 g6-g5`;

export const LESSONS: Record<string, Item[]> = {
  i09l1: [
    { id: 'i09l1-01', kind: 'card', seq: 'h2-e2 h9-g7 h0-g2 b9-c7 b0-c2', highlight: ['c7', 'g7', 'e6', 'e8'] },
    { id: 'i09l1-02', kind: 'card', seq: 'h2-e2 h9-g7 b0-c2 b9-c7 c3-c4 g6-g5', highlight: ['g7', 'g5', 'c7', 'c6'] },
    { id: 'i09l1-03', kind: 'select', seq: 'h2-e2 h9-g7 b0-c2 b9-c7 e2-e6', assist: 'G2', query: { kind: 'can-capture', target: 'e6' } },
    { id: 'i09l1-04', kind: 'choice', seq: 'h2-e2 b9-c7 h0-g2 h9-g7 i0-i1', assist: 'G2', options: [{}, { tag: M1 }, { tag: M2 }] },
    { id: 'i09l1-05', kind: 'decision', seq: 'h2-e2 b9-c7 c3-c4', assist: 'G1', goal: 'horse', tempt: 'a9-b9', hint: 'h9-g7' },
    { id: 'i09l1-06', kind: 'decision', seq: 'h2-e2 h9-i7 h0-g2', assist: 'G1', goal: 'dev', tempt: 'i9-h9', hint: 'b9-c7' },
    { id: 'i09l1-07', kind: 'choice', seq: 'h2-e2 b9-a7 b0-c2', assist: 'G0', options: [{ move: 'h9-g7' }, { move: 'c9-e7', tag: M1 }, { move: 'i9-i8', tag: M3 }] },
  ],
  i09l2: [
    { id: 'i09l2-01', kind: 'card', seq: `${S} b0-c2 b9-c7`, highlight: ['h9', 'h7', 'g7'] },
    { id: 'i09l2-02', kind: 'card', seq: `${R} a0-a1 g9-e7`, highlight: ['c9', 'e7', 'e6'] },
    { id: 'i09l2-03', kind: 'line', seq: 'h2-e2 h9-g7 h0-g2', assist: 'G2', goal: 'chariot', tempt: 'a9-a8', tree: { 'i9-h9': { 'c3-c4': { goal: 'step', tree: { 'g6-g5': null } }, 'g3-g4': { goal: 'step', tree: { 'c6-c5': null } } } } },
    { id: 'i09l2-04', kind: 'line', seq: `${R} a0-a1`, assist: 'G2', goal: 'elephant', tempt: 'a9-b9', tree: { 'c9-e7': { 'a1-d1': { goal: 'chariot', tree: { 'a9-a8': null } }, 'a1-f1': { goal: 'chariot', tree: { 'a9-a8': null } } } } },
    { id: 'i09l2-05', kind: 'decision', seq: `${S} i0-h0`, assist: 'G1', goal: 'step', tempt: 'h7-i7', hint: 'g6-g5' },
    { id: 'i09l2-06', kind: 'decision', seq: `${S1} g3-g4`, assist: 'G1', goal: { block: 'h0' }, tempt: 'h7-h4', hint: 'h7-h3' },
    { id: 'i09l2-07', kind: 'decision', seq: `${S} g3-g4 c6-c5 b0-c2 b9-c7 a0-a1`, assist: 'G0', prompt: 'chariot', goal: 'chariot', tempt: 'a9-b9', hint: 'a9-a8', critical: true },
  ],
  i09l3: [
    { id: 'i09l3-01', kind: 'card', seq: `${R} h0-h6 h7-i7`, highlight: ['h9', 'h6', 'i7'], misconceptions: [M1] },
    { id: 'i09l3-02', kind: 'card', seq: `${R} a0-a1 g7-f5`, highlight: ['f5', 'g5', 'd4', 'c7'], misconceptions: [M2] },
    { id: 'i09l3-03', kind: 'choice', seq: `${R} a0-a1 c9-e7 a1-d1`, assist: 'G2', strand: 'DE', options: [{ move: 'g7-f5' }, { move: 'h9-i9', tag: M3 }, { move: 'a9-b9', tag: M3 }] },
    { id: 'i09l3-04', kind: 'line', seq: `${R} c3-c4`, assist: 'G2', strand: 'DE', goal: 'jump', tempt: 'g7-h5', tree: { 'g7-f5': { 'h0-h5': { goal: 'elephant', tree: { 'c9-e7': null } }, 'h0-h6': { goal: 'elephant', tree: { 'c9-e7': null } } } } },
    { id: 'i09l3-05', kind: 'decision', seq: `${R} h0-h6 c9-e7 a0-a1`, assist: 'G1', strand: 'DE', goal: { attack: 'h6' }, tempt: 'g5-g4', hint: 'h7-i7' },
    { id: 'i09l3-06', kind: 'decision', seq: `${R} a0-a1 c6-c5 a1-f1`, assist: 'G1', strand: 'DE', goal: 'jump', tempt: 'g7-f5', hint: 'c7-d5' },
    { id: 'i09l3-07', kind: 'decision', seq: `${R} h0-h6`, assist: 'G0', prompt: 'counter', strand: 'DE', goal: { counter: 'h6' }, tempt: 'h9-i9', hint: 'h7-i7', critical: true },
  ],
  i09l4: [
    { id: 'i09l4-01', kind: 'card', seq: `${S} i0-h0 g6-g5 b2-c2 b9-a7`, highlight: ['a7', 'b7', 'c2', 'c6'], misconceptions: [M3] },
    { id: 'i09l4-02', kind: 'card', seq: 'h2-e2 h9-g7 h0-g2 b9-c7 i0-i1 i9-h9', highlight: ['i1', 'c7', 'g7', 'h9'] },
    { id: 'i09l4-03', kind: 'line', seq: 'h2-e2 h9-g7 i0-i1', assist: 'G2', goal: 'horse', tempt: 'a9-a8', tree: { 'b9-c7': { 'i1-d1': { goal: 'chariot', tree: { 'i9-h9': null } }, 'i1-f1': { goal: 'chariot', tree: { 'i9-h9': null } } } } },
    { id: 'i09l4-04', kind: 'decision', seq: `${S} i0-h0 g6-g5 b2-c2`, assist: 'G2', goal: 'horse-any', own: ['b9-a7'], tempt: 'b9-c7', hint: 'b9-a7' },
    { id: 'i09l4-05', kind: 'decision', seq: 'h2-e2 h9-g7 h0-g2 b9-c7 e3-e4', assist: 'G1', goal: 'elephant', tempt: 'e6-e5', hint: 'c9-e7' },
    { id: 'i09l4-06', kind: 'line', seq: 'h2-e2 b9-c7 b2-b5', assist: 'G1', goal: 'horse', tempt: 'a9-b9', tree: { 'h9-g7': { 'h0-g2': { goal: 'elephant', tree: { 'c9-e7': null } }, 'b0-c2': { goal: 'elephant', tree: { 'c9-e7': null } } } } },
    { id: 'i09l4-07', kind: 'decision', seq: 'h2-e2 h9-g7 i0-i1 b9-c7 c3-c4 i9-h9 b0-c2', assist: 'G0', prompt: 'step', goal: 'step', tempt: 'c6-c5', hint: 'g6-g5' },
    {
      id: 'i09-g1', kind: 'play', seq: 'h2-e2', goal: 'dev', tempt: 'a9-a8',
      sound: ['c6-c5', 'g6-g5', 'c9-e7', 'g9-e7', 'g7-f5', 'c7-d5', 'h7-i7', 'h7-h3'],
      lines: [
        // right side first: P7+1 against each set-up of Red
        'h9-g7 h0-g2 i9-h9 i0-h0 g6-g5 b0-c2 b9-c7 c3-c4 c9-e7 a0-a1 g7-f5',
        'h9-g7 h0-g2 i9-h9 c3-c4 g6-g5 b0-c2 b9-c7 i0-h0 c9-e7 a0-a1 g7-f5',
        'h9-g7 i0-i1 i9-h9 i1-d1 g6-g5 h0-g2 b9-c7 b0-c2 c9-e7 c3-c4 g7-f5',
        // both Horses first: the Soldier step answers the Soldier that Red has pushed, or an Elephant comes first
        'b9-c7 b0-c2 h9-g7 h0-g2 i9-h9 g3-g4 c9-e7 a0-a1 h7-i7 i0-i1 a9-a8',
        'b9-c7 b0-c2 h9-g7 h0-g2 i9-h9 g3-g4 c6-c5 a0-a1 c9-e7 i0-h0 c7-d5',
        'b9-c7 c3-c4 h9-g7 b0-c2 i9-h9 h0-g2 c9-e7 a0-a1 h7-i7 i0-i1 a9-a8',
        'b9-c7 c3-c4 h9-g7 b0-c2 i9-h9 h0-g2 g6-g5 i0-h0 c9-e7 a0-a1 g7-f5',
      ],
      reference: [['h9-g7', 'i9-h9', 'g6-g5', 'b9-c7', 'c9-e7', 'g7-f5'], ['b9-c7', 'h9-g7', 'i9-h9', 'c9-e7', 'h7-i7', 'a9-a8']],
    },
  ],
};

export const CHECKS: Item[] = [
  { id: 'i09-c01', kind: 'choice', seq: 'h2-e2 b9-c7 b0-c2 h9-i7 h0-g2', objective: 'i09l1', options: [{}, { tag: M1 }, { tag: M3 }, { tag: M2 }] },
  { id: 'i09-c02', kind: 'decision', seq: `${S} g3-g4 c6-c5 b0-c2`, objective: 'i09l1', prompt: 'horse', goal: 'horse-any', tempt: 'b9-a7' },
  { id: 'i09-c03', kind: 'select', seq: 'h2-e2 b9-c7 b0-c2 h7-f7 h0-g2 h9-g7 e2-e6', objective: 'i09l1', query: { kind: 'can-capture', target: 'e6' } },
  { id: 'i09-c04', kind: 'decision', seq: 'h2-e2 h9-g7 b0-c2 b9-a7 e2-e6', objective: 'i09l1', prompt: 'best', goal: { take: 'e6' }, tempt: 'i9-h9', tactic: true },
  { id: 'i09-c05', kind: 'line', seq: 'h2-e2 b9-c7 b0-a2', objective: 'i09l2', goal: 'horse', tempt: 'a9-b9', tree: { 'h9-g7': { 'i0-i1': { goal: 'chariot', tree: { 'i9-h9': null } }, 'h0-g2': { goal: 'step', tree: { 'g6-g5': null } } } } },
  { id: 'i09-c06', kind: 'decision', seq: 'h2-e2 b9-c7 g3-g4 h9-g7 h0-g2', objective: 'i09l2', prompt: 'step', goal: 'step', tempt: 'g6-g5' },
  { id: 'i09-c07', kind: 'decision', seq: `${R} h0-h4`, objective: 'i09l2', prompt: 'chariot', goal: 'chariot', tempt: 'a9-b9', critical: true },
  { id: 'i09-c08', kind: 'decision', seq: 'h2-e2 b9-c7 b0-c2 h9-g7 h0-g2 g6-g5 b2-b6', objective: 'i09l2', prompt: 'elephant', goal: 'elephant', tempt: 'e6-e5' },
  { id: 'i09-c09', kind: 'line', seq: `${S} g3-g4 c6-c5 b0-c2 b9-c7 i0-h0`, objective: 'i09l3', strand: 'DE', goal: 'jump', tempt: 'c7-b5', tree: { 'c7-d5': { 'h0-h6': { goal: 'elephant', tree: { 'c9-e7': null } }, 'b2-b6': { goal: 'elephant', tree: { 'c9-e7': null } } } } },
  { id: 'i09-c10', kind: 'decision', seq: `${R} h0-h6 h7-i7 h6-g6`, objective: 'i09l3', prompt: 'file', strand: 'DE', goal: { file: 'h9' }, tempt: 'h9-h2' },
  { id: 'i09-c11', kind: 'decision', seq: `${R} h0-h6 g7-f5 h6-f6`, objective: 'i09l3', prompt: 'safe', strand: 'DE', goal: 'safe', tempt: 'd9-e8', tag: M1, critical: true },
  { id: 'i09-c12', kind: 'choice', seq: `${R} a0-a1 c9-e7 a1-f1`, objective: 'i09l3', strand: 'DE', options: [{ move: 'c6-c5' }, { move: 'g7-f5', tag: M3 }, { move: 'h9-i9', tag: M3 }] },
  { id: 'i09-c13', kind: 'decision', seq: `${S} i0-h0 g6-g5 b2-c2 b9-a7 b0-a2`, objective: 'i09l4', prompt: 'block', goal: { block: 'h0' }, tempt: 'h7-i7' },
  { id: 'i09-c14', kind: 'line', seq: 'h2-e2 h9-g7 i0-i1 b9-c7 i1-d1 i9-h9 d1-d6', objective: 'i09l4', goal: 'step', tempt: 'c9-e7', tree: { 'c6-c5': { 'b0-c2': { goal: 'elephant', tree: { 'c9-e7': null } }, 'h0-g2': { goal: 'elephant', tree: { 'c9-e7': null } } } } },
  { id: 'i09-c15', kind: 'decision', seq: 'h2-e2 h9-g7 h0-i2 b9-c7 i0-h0', objective: 'i09l4', prompt: 'safe', goal: 'safe', tempt: 'g6-g5', critical: true },
  { id: 'i09-c16', kind: 'choice', seq: 'h2-e2 h9-g7 h0-i2 i9-h9 i0-h0 g6-g5 h0-h6', objective: 'i09l4', options: [{ move: 'b9-c7' }, { move: 'c9-e7', tag: M1 }, { move: 'a9-a8', tag: M3 }] },
];
export const ITEMS: Item[] = [...Object.values(LESSONS).flat(), ...CHECKS];

// ---------- Drafts ----------

export interface Draft { item: any; facts: string[]; problems: string[] }
export interface Judged { table: any[]; problems: string[] }

/** The capture wins a point or more by the sixth ply. */
const keepsGain = (p: Position, k: string) => !!p.board[mv(p, k).to] && !searchAtLeast(makeMove(p, mv(p, k)), -bal(p) - 1 + 1e-6, { depth: 5 }).value;
/** Goals of counterplay: a move that only defends is safe or not, but not what was asked. */
const active = (g: Goal) => g === 'jump' || (typeof g === 'object' && !('take' in g) && !('file' in g));
const passive = (p: Position, k: string) => ['advisor', 'general', 'elephant'].includes(p.board[mv(p, k).from]!.type) || Number(k[4]) > Number(k[1]);

/** The class of a move and its reason `i09.r.<reason>` (rule: i09-plan.md §2). What counts is the eighth ply: a loss before it that is won back is none. */
function rowOf(it: Item, p: Position, k: string, goal: Goal): any {
  const known = !!it.sound?.includes(k);
  const row = (cls: string, reason?: string, tag?: string) => ({ move: k, class: cls, source: reason ? 'authored' : 'computed', ...(reason ? { reason: reason.startsWith('i09') ? reason : `i09.r.${reason}` } : {}), ...(tag ? { misconception: tag } : {}) });
  const q = makeMove(p, mv(p, k));
  const force = !!p.board[mv(p, k).to] || isGeneralAttacked(q.board, q.turn);
  const wanted = meets(predicateOf(goal, p), p, k);
  const tempting = k === it.tempt;
  const tag = tempting ? (it.tag ?? M3) : undefined;
  const lost = () => (force ? 'loses' : !keeps(p, k, 2) && !keeps(p, k, 4) ? 'hangs' : 'later');
  if (!guardOk(it.id, p, k)) return force || wanted || tempting ? row('error', force && keeps(p, k, 4) ? 'trade' : lost(), tag) : row('error');
  if (wanted || known || force || tempting) {
    // the task: a Horse that completes the Screen Horses is the standard move even where Red can go after a Soldier with C8=7 (i09-plan.md §2)
    const standard = it.kind === 'play' && ['b9-c7', 'h9-g7'].includes(k) && keeps(p, k, 6, 2);
    const holds = standard || keeps(p, k, 8);
    if (!holds) return row('error', lost(), tag);
    if (wanted) return row('target', it.own?.includes(k) ? `${it.id}.r.${k.replace('-', '')}` : typeof goal === 'object' ? ('counter' in goal ? (p.board[mv(p, k).from]!.type === 'horse' ? 'jump' : 'offer') : 'file' in goal ? 'file' : 'attack' in goal ? 'offer' : 'block' in goal ? 'block' : 'take') : goal === 'dev' ? (p.board[mv(p, k).from]!.type === 'horse' ? 'horse' : 'chariot') : REASON[goal]);
    if (known) return row('sound', `plan.${k.replace('-', '')}`);
    if (force && keepsGain(p, k)) return row('sound', 'wins');
    if (force) return row('dubious', 'trade');
  }
  if (goal === 'horse' && ['b9-a7', 'h9-i7'].includes(k)) return row('dubious', 'edge');
  if (active(goal) && passive(p, k)) return row('dubious', 'quiet', M1);
  return row('dubious');
}
function judge(it: Item, p: Position, goal: Goal): Judged {
  const table = legalMoves(p).map((m) => rowOf(it, p, key(m), goal));
  const problems: string[] = [];
  if (!it.tactic) for (const depth of [4, 6]) if (someMoveGains(p, depth, 2)) problems.push(`a move wins 2 points at ${depth} plies`);
  return { table, problems };
}
/** The union of the scripted lines of a task as a tree. */
function treeOf(it: Item): Tree | undefined {
  if (!it.lines) return it.tree;
  const root: Tree = {};
  for (const line of it.lines) {
    const ks = line.split(' ');
    let t = root;
    for (let i = 0; i < ks.length; i += 2) {
      if (i + 1 === ks.length) t[ks[i]] ??= null;
      else {
        const replies = (t[ks[i]] ??= {});
        t = (replies![ks[i + 1]] ??= { goal: it.goal!, tree: {} }).tree;
      }
    }
  }
  return root;
}
/** The learner's positions of a line or decision, by path ('' = the first). */
export function positionsOf(it: Item): Map<string, { p: Position; goal: Goal }> {
  const all = new Map<string, { p: Position; goal: Goal }>();
  const walk = (p: Position, goal: Goal, tree: Tree | undefined, path: string[]) => {
    all.set(path.join(' '), { p, goal });
    for (const [k, replies] of Object.entries(tree ?? {})) for (const [r, n] of Object.entries(replies ?? {})) { const q = makeMove(p, mv(p, k)); walk(makeMove(q, mv(q, r)), n.goal, n.tree, [...path, k, r]); }
  };
  if (['decision', 'line', 'play'].includes(it.kind)) walk(play(it.seq), it.goal!, treeOf(it), []);
  return all;
}
export const judgeAt = (it: Item, path: string): Judged => { const { p, goal } = positionsOf(it).get(path)!; return judge(it, p, goal); };

// ---------- Items as JSON ----------

/** Problems of the Red reply that leads to the position at `path`: it must be sound and leave Black no Soldier to win. */
export function replyProblems(it: Item, path: string): string[] {
  const ks = path.split(' ');
  const [k, r] = ks.slice(-2);
  const p = positionsOf(it).get(ks.slice(0, -2).join(' '))!.p;
  const q = makeMove(p, mv(p, k));
  const next = makeMove(q, mv(q, r));
  const free = legalMoves(next).map(key).filter((m) => keepsGain(next, m));
  return [...(!guardOk(it.id, q, r) || !keeps(q, r, 4) ? [`${path}: Red's reply loses something`] : []), ...(free.length ? [`${path}: leaves ${free}`] : [])];
}
type Given = Record<string, Judged & { reply?: string[] }>;
function nodeOf(it: Item, p: Position, goal: Goal, tree: Tree | undefined, path: string[], d: Draft, given: Given): any {
  const { table, problems, reply } = given[path.join(' ')];
  d.problems.push(...(reply ?? []));
  const good = table.filter((r) => r.class === 'target' || r.class === 'sound').map((r) => r.move);
  const pass = table.filter((r) => r.class !== 'error').length;
  const at = path.length ? `after ${path.join(' ')}: ` : '';
  const n = (k: string) => `${k}(${formatMove(mv(p, k), p, 'traditional', 'en')})`;
  d.facts.push(`${at}accepted ${good.map(n).join(' ')}; ${table.length} legal, ${pass} no error; errors by hand ${table.filter((r) => r.class === 'error' && r.source === 'authored').map((r) => `${n(r.move)}:${r.reason.split('.').at(-1)}`).join(' ')}; dubious by hand ${table.filter((r) => r.class === 'dubious' && r.reason && r.reason !== 'i09.r.quiet').map((r) => `${n(r.move)}:${r.reason.split('.').at(-1)}`).join(' ')}`);
  if (!good.length) d.problems.push(`${at}nothing accepted`);
  if (good.length * 3 > (goal === 'safe' ? table.length : pass)) d.problems.push(`${at}not selective: ${good.length} of ${pass}`);
  for (const x of problems) d.problems.push(at + x);
  if (!path.length && (good.includes(it.tempt!) || !table.some((r) => r.move === it.tempt))) d.problems.push(`tempting ${it.tempt} is accepted or illegal`);
  if (!path.length && it.kind !== 'play' && table.find((r) => r.move === it.tempt)?.class !== 'error') d.problems.push(`tempting ${it.tempt} loses nothing`);
  const base = { table, ...(good.length === 1 ? { alternatives: false } : {}) };
  if (it.kind === 'decision') return base;
  for (const k of Object.keys(tree!)) if (!good.includes(k)) d.problems.push(`${at}${k} is in the tree but not accepted`);
  const task = it.kind === 'play';
  const last = Object.values(tree!).every((x) => !x);
  return {
    kind: 'learner', ...base, ...(it.objective ? {} : { objective: predicateOf(goal, p) }),
    ...(it.assist ? { hints: { idea: `${it.id}.hint${path.length ? '2' : ''}`, move: Object.keys(tree!)[0] } } : {}),
    // a task leaves its tree at an accepted move that is not scripted: the training partner goes on
    next: Object.fromEntries((task ? Object.keys(tree!) : good).map((k) => {
      const replies = tree![k];
      if (!replies) return [k, task ? { kind: 'leaf', goal: { kind: 'end' } } : { kind: 'leaf', goal: { kind: 'end' }, text: !last ? `${it.id}.early` : k in tree! ? `${it.id}.done` : 'i09.done.other' }];
      const q = makeMove(p, mv(p, k));
      return [k, { kind: 'opponent', replies: Object.entries(replies).map(([r, node]) => {
        const next = makeMove(q, mv(q, r));
        return { move: r, ...(task ? {} : { text: `${it.id}.${r.replace('-', '')}` }), next: nodeOf(it, next, node.goal, node.tree, [...path, k, r], d, given) };
      }) }];
    })),
  };
}
export function draft(it: Item, given: Given = {}): Draft {
  const p = play(it.seq);
  const d: Draft = { item: null, facts: [], problems: [] };
  const check = !!it.objective;
  const common = { id: it.id, version: 1, status: 'verified', source: { kind: 'authored' }, side: 'black' };
  if (it.kind === 'card') {
    d.item = { type: 'learn', ...common, ...(it.misconceptions ? { misconceptions: it.misconceptions } : {}), fen: toFen(p), text: `${it.id}.text`, highlight: it.highlight };
    return d;
  }
  if (p.turn !== 'black') d.problems.push('Red to move');
  let body: any;
  if (it.kind === 'select') body = { query: it.query, explanation: `${it.id}.x` };
  else if (it.kind === 'choice') {
    body = { options: it.options!.map((o, i) => ({ id: 'abcd'[i], ...(o.move ? { move: o.move } : { text: `${it.id}.${'abcd'[i]}.t` }), correct: i === 0, feedback: `${it.id}.${'abcd'[i]}`, ...(o.tag ? { misconception: o.tag } : {}) })) };
    it.options!.forEach((o, i) => {
      if (!o.move) return;
      const hold = [4, 6].every((x) => keeps(p, o.move!, x));
      const lose = !hold && !keeps(p, o.move, 8);
      d.facts.push(`${o.move} (${formatMove(mv(p, o.move), p, 'traditional', 'en')}): guard ${guardOk(it.id, p, o.move)}, holds ${hold}, loses for good ${lose}`);
      if (i === 0 ? !hold : !lose) d.problems.push(`option ${o.move} is ${i ? 'no loss' : 'not sound'}`);
    });
  } else if (it.kind === 'decision') {
    body = nodeOf(it, p, it.goal!, undefined, [], d, given);
    if (!check) body.objective = predicateOf(it.goal!, p);
    if (it.hint) body.hints = { idea: `${it.id}.hint`, move: it.hint };
  } else if (it.kind === 'play') {
    body = {
      task: 'opening', cap: 10, rubrics: [{ rubric: 'R6', weight: 50 }, { rubric: 'R1', weight: 50 }], objective: predicateOf(it.goal!, p), development: { n: 6, target: 4 }, lineShare: 6,
      tree: nodeOf(it, p, it.goal!, treeOf(it), [], d, given), reference: it.reference,
    };
  } else body = { root: nodeOf(it, p, it.goal!, it.tree, [], d, given) };
  const tags = new Set(JSON.stringify(body).match(/i09\.m[123]/g) ?? []);
  const four = it.kind === 'decision' || it.kind === 'line';
  d.item = {
    type: it.kind === 'select' ? 'select-squares' : it.kind, ...common, ...(it.kind === 'play' ? {} : { assist: it.assist ?? 'G0' }), strand: it.strand ?? 'OD', nature: it.tactic ? 'tactic' : 'quiet', critical: !!it.critical, misconceptions: [...tags].sort(),
    fen: toFen(p), prompt: it.prompt ? `i09.p.${it.prompt}` : `${it.id}.p`, ...body,
    ...(four ? { feedback: { purpose: `${it.id}.purpose`, keyReply: `${it.id}.key`, commonError: `${it.id}.error`, temptingAlternative: { move: it.tempt, text: `${it.id}.tempt` } } } : {}),
    ...(check ? { unit: 'i09', objective: it.objective } : {}),
  };
  return d;
}
