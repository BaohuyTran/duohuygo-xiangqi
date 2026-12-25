// Dev-time: unit i11 (S3.7.d, From opening to middlegame, both colours) as data, and its drafts with complete tables from the engine (text KEYS only).
// Every position is a move sequence from the start position. Board helpers come from i08-items.ts.
import { isGeneralAttacked, legalMoves, makeMove, squareName, toFen, type Color, type Position } from '../src/engine';
import { legalAttackers } from '../src/analysis/features';
import { trackPiece, type Predicate } from '../src/analysis/judge';
import { formatMove } from '../src/notation/format';
import { searchAtLeast, someMoveGains } from '../src/content/proof-search';
import { bal, guardOk, keeps, key, meets, mv, play } from './i08-items';

/* eslint-disable @typescript-eslint/no-explicit-any */
// ---------- Goals: what a prompt asks for ----------

/**
 * check: settle an open point of the checklist (a Chariot leaves its corner, a Horse leaves home, an Advisor or an Elephant comes to the
 * centre in front of the General) · weak: attack a Soldier that no enemy piece guards · second: bring one more attacker to a piece that two
 * then attack · third: … that three then attack · plan: a Chariot or a Horse comes out, or `second` (the tasks).
 */
export type Goal = 'check' | 'weak' | 'second' | 'third' | 'plan';
const development = (measure: 'horses-out' | 'chariots-out'): Predicate => ({ kind: 'development', measure, increaseBy: 1 });
const any = (of: Predicate[]): Predicate => (of.length === 1 ? of[0] : { kind: 'any', of });
const COVER: Record<Color, [string, string[], string][]> = {
  red: [['advisor', ['d0', 'f0'], 'e1'], ['elephant', ['c0', 'g0'], 'e2']],
  black: [['advisor', ['d9', 'f9'], 'e8'], ['elephant', ['c9', 'g9'], 'e7']],
};
const at = (s: string) => Number(s[1]) * 9 + s.charCodeAt(0) - 97;
/** The enemy pieces that could take back on `sq`. */
export const guards = (p: Position, sq: number): number[] => {
  const x = p.board[sq]!;
  const b = p.board.slice();
  b[sq] = { ...x, color: x.color === 'red' ? 'black' : 'red' };
  return legalAttackers(b, sq, x.color);
};
/** Enemy Soldiers without a guard, now and after the legal move of the learner that attacks them. */
const weakTargets = (p: Position): string[] => {
  const out = new Set<string>();
  for (const m of legalMoves(p)) {
    const q = makeMove(p, m);
    p.board.forEach((x, i) => {
      if (x?.type === 'soldier' && x.color !== p.turn && m.to !== i && !guards(p, i).length && !legalAttackers(p.board, i, p.turn).length && legalAttackers(q.board, i, p.turn).length && !guards(q, i).length) out.add(squareName(i));
    });
  }
  return [...out].sort();
};
export function predicateOf(g: Goal, p: Position): Predicate {
  const own = (s: string, type: string) => p.board[at(s)]?.type === type && p.board[at(s)]!.color === p.turn;
  // the General is covered already: another Advisor or Elephant settles nothing
  const covered = COVER[p.turn].some(([type, , to]) => own(to, type));
  const covers = covered ? [] : COVER[p.turn].flatMap(([type, from, to]) => from.filter((s) => own(s, type) && !p.board[at(to)]).map((piece): Predicate => ({ kind: 'reach', piece, squares: [to] })));
  switch (g) {
    case 'check': return any([development('chariots-out'), development('horses-out'), ...covers]);
    case 'weak': return any(weakTargets(p).map((target) => ({ kind: 'attacks', target })));
    case 'second': return { kind: 'attacks', min: 2, increaseBy: 1 };
    case 'third': return { kind: 'attacks', min: 3, increaseBy: 1 };
    case 'plan': return any([development('chariots-out'), development('horses-out'), { kind: 'attacks', min: 2, increaseBy: 1 }]);
  }
}
/** A move tree: learner move → null (the line ends there) or the opponent's replies, each with the next node. */
export type Tree = { [learner: string]: null | { [reply: string]: Node } };
export interface Node { goal: Goal; tree: Tree }
export interface Item {
  id: string;
  kind: 'card' | 'select' | 'choice' | 'decision' | 'line' | 'play';
  seq: string;
  assist?: 'G2' | 'G1' | 'G0';
  /** Prompt family `i11.p.<prompt>` (own prompt `<id>.p` when missing). */
  prompt?: string;
  goal?: Goal;
  tree?: Tree;
  /** Accepted moves whose own reason is `<id>.r.<move>`. */
  own?: string[];
  tempt?: string;
  /** Misconception of the tempting move. */
  tag?: string;
  misconceptions?: string[];
  hint?: string;
  highlight?: string[];
  query?: object;
  /** Choice: options in order a–d; a move or a text; the first is right. `fb` = shared feedback `i11.<fb>` (check items). */
  options?: { move?: string; tag?: string; fb?: string }[];
  critical?: boolean;
  strand?: 'OD' | 'PA' | 'PP';
  objective?: string;
  /** Task: the scripted lines (the learner's and the opponent's moves in turn); their union is the tree. */
  lines?: string[];
  /** Task: the known plans accepted as `sound` beside the goal. */
  sound?: string[];
  reference?: string[][];
}
const M1 = 'i11.m1', M2 = 'i11.m2', M3 = 'i11.m3';
// `S`: the Screen Horses with the Soldier on file 7; `A`: Red has both Chariots out; `N`: Black's Horse stands on the riverbank.
const S = 'h2-e2 h9-g7 h0-g2 i9-h9 i0-h0 b9-c7 b0-c2 g6-g5';
const A = `${S} c3-c4 c9-e7 a0-a1`;
const N = `${S} c3-c4 g7-f5`;
/** The known plans that a practice game accepts beside a developing move and a second attacker. */
const RED = ['c3-c4', 'g3-g4', 'h0-h4', 'a1-d1', 'a1-f1', 'd0-e1', 'f0-e1'];
const BLACK = ['c6-c5', 'c9-e7', 'g9-e7', 'd9-e8', 'f9-e8', 'g7-f5', 'c7-d5', 'h7-i7', 'a8-d8', 'a8-f8'];
/* ITEMS */
export const LESSONS: Record<string, Item[]> = {
  i11l1: [
    { id: 'i11l1-01', kind: 'card', seq: `${A} a9-a8 a1-f1 f9-e8 d0-e1 a6-a5`, highlight: ['f1', 'h0', 'c2', 'g2', 'e1'] },
    { id: 'i11l1-02', kind: 'card', seq: `${S} c3-c4 c9-e7 h0-h6 f9-e8`, misconceptions: [M1], highlight: ['a0', 'h6', 'e2', 'e6'] },
    { id: 'i11l1-03', kind: 'choice', seq: 'h2-e2 h9-g7 h0-g2 h7-i7 i0-h0 i9-i8 a0-a1 b9-c7 a1-d1 c9-e7 f0-e1 g6-g5', assist: 'G2', strand: 'OD', highlight: ['d1', 'h0', 'b0', 'g2', 'e1'], options: [{}, { tag: M1 }, { tag: M2 }] },
    { id: 'i11l1-04', kind: 'choice', seq: `${S} a0-a1 c9-e7 a1-f1 a9-a8 c3-c4`, assist: 'G2', strand: 'OD', highlight: ['a8', 'h9', 'c7', 'g7', 'e7'], options: [{}, { tag: M2 }, { tag: M1 }] },
    { id: 'i11l1-05', kind: 'decision', seq: 'h2-e2 h9-g7 h0-g2 h7-i7 f0-e1 c6-c5 i0-h0 f9-e8 b0-c2 c9-e7 g3-g4 b9-c7', assist: 'G1', strand: 'OD', prompt: 'check', goal: 'check', tempt: 'a0-b0', tag: M2, hint: 'a0-a1' },
    { id: 'i11l1-06', kind: 'decision', seq: `${S} c3-c4 a9-a8 a0-a1`, assist: 'G1', strand: 'OD', prompt: 'check', goal: 'check', tempt: 'a8-b8', tag: M1, hint: 'c9-e7' },
    { id: 'i11l1-07', kind: 'decision', seq: 'h2-e2 h9-g7 h0-g2 i9-h9 i0-h0 g6-g5 b0-c2 c9-e7 c3-c4 a9-a8 a0-a1', assist: 'G0', strand: 'OD', prompt: 'check', goal: 'check', tempt: 'a8-d8', tag: M1 },
  ],
  i11l2: [
    { id: 'i11l2-01', kind: 'card', seq: 'h2-e2 h9-g7 f0-e1 h7-i7 h0-g2 d9-e8 c3-c4 i9-h9 b0-c2 b9-c7', highlight: ['c6', 'c2', 'd4'] },
    { id: 'i11l2-02', kind: 'card', seq: 'h2-e2 h9-g7 h0-g2 i9-i8 g3-g4 i8-d8 b0-c2 d8-d5', misconceptions: [M3], highlight: ['d5', 'g2', 'f4'] },
    { id: 'i11l2-03', kind: 'choice', seq: 'h2-e2 b9-c7 b0-c2 h9-g7 f0-e1 g6-g5 c3-c4 c9-e7 h0-g2 h7-h3 i0-h0 i9-h9', assist: 'G2', highlight: ['c6', 'g5', 'h9'], options: [{}, { tag: M1 }, { tag: M3 }] },
    { id: 'i11l2-04', kind: 'select', seq: 'h2-e2 h9-g7 h0-g2 h7-i7 i0-h0 b9-c7 b0-c2 c6-c5 f0-e1 c9-e7', assist: 'G2', query: { kind: 'point', square: 'g6' } },
    { id: 'i11l2-05', kind: 'decision', seq: 'h2-e2 h9-g7 c3-c4 b9-c7 f0-e1 c9-e7 b0-c2 f9-e8 h0-g2 g6-g5', assist: 'G1', prompt: 'weak', goal: 'weak', tempt: 'c4-c5', tag: M1, hint: 'c2-d4' },
    { id: 'i11l2-06', kind: 'decision', seq: 'h2-e2 b7-e7 a0-a1 g6-g5 b2-b6 h9-g7 h0-g2 i9-h9 a1-d1', assist: 'G1', prompt: 'second', goal: 'second', tempt: 'g7-f5', tag: M1, hint: 'h7-h3' },
    { id: 'i11l2-07', kind: 'decision', seq: 'h2-e2 h7-e7 b0-c2 h9-g7 h0-g2 i9-h9 i0-h0 b9-c7 c3-c4', assist: 'G0', prompt: 'weak', goal: 'weak', tempt: 'c6-c5', tag: M1 },
  ],
  i11l3: [
    { id: 'i11l3-01', kind: 'card', seq: `${A} f9-e8 a1-d1 h7-i7`, highlight: ['e6', 'e2', 'd1', 'c2'] },
    { id: 'i11l3-02', kind: 'card', seq: `${A} g7-f5`, misconceptions: [M2], highlight: ['e6', 'e2', 'c2', 'f5', 'h0'] },
    { id: 'i11l3-03', kind: 'line', seq: `${A} a9-a8`, assist: 'G2', goal: 'second', tempt: 'e2-e6', tag: M1, tree: { 'h0-h6': { 'g7-f5': { goal: 'third', tree: { 'b2-b6': null } }, 'b7-b3': { goal: 'third', tree: { 'c2-d4': null } } }, 'b2-b6': { 'a8-d8': { goal: 'third', tree: { 'h0-h6': null } } }, 'c2-d4': { 'c6-c5': { goal: 'third', tree: { 'h0-h6': null } } } } },
    { id: 'i11l3-04', kind: 'choice', seq: `${A} b7-b3`, assist: 'G2', goal: 'second', highlight: ['e6', 'e2', 'b3'], options: [{ move: 'c2-d4' }, { move: 'h0-h6', tag: M2 }, { move: 'e2-e6', tag: M1 }] },
    { id: 'i11l3-05', kind: 'decision', seq: `${A} h7-i7`, assist: 'G1', prompt: 'second', goal: 'second', tempt: 'h0-h6', tag: M2, hint: 'c2-d4' },
    { id: 'i11l3-06', kind: 'decision', seq: `${A} c6-c5`, assist: 'G1', prompt: 'second', goal: 'second', tempt: 'c2-d4', tag: M2, hint: 'h0-h6' },
    { id: 'i11l3-07', kind: 'decision', seq: `${A} f9-e8 a1-d1 g7-f5`, assist: 'G0', prompt: 'second', goal: 'second', tempt: 'd1-d6', tag: M2 },
    // two plans: the left Chariot and the Cannon beside it against the central Soldier; Horse, Chariot and Cannon of the right side against the Soldier on file 7
    {
      id: 'i11-g1', kind: 'play', seq: 'h2-e2 h9-g7 h0-g2 i9-h9 i0-h0 b9-c7 b0-c2 c6-c5', goal: 'plan', sound: RED,
      lines: [
        'a0-a1 c9-e7 a1-d1 b7-a7 d1-d6 f9-e8 b2-b6 a6-a5 d0-e1 a9-a8 c3-c4',
        'a0-a1 c9-e7 a1-d1 b7-a7 d1-d6 f9-e8 b2-b6 a6-a5 d0-e1 i6-i5 c3-c4',
        'a0-a1 c9-e7 g3-g4 f9-e8 g2-f4 b7-a7 d0-e1 g6-g5 h0-h4 a9-a8 e2-g2',
        'a0-a1 c9-e7 g3-g4 f9-e8 g2-f4 b7-a7 d0-e1 g6-g5 h0-h4 a9-c9 e2-g2',
      ],
      reference: [['a0-a1', 'a1-d1', 'd1-d6', 'b2-b6', 'd0-e1', 'c3-c4'], ['a0-a1', 'g3-g4', 'g2-f4', 'd0-e1', 'h0-h4', 'e2-g2']],
    },
  ],
  i11l4: [
    { id: 'i11l4-01', kind: 'card', seq: `${N} f0-e1`, highlight: ['f5', 'g3', 'e3', 'b7', 'h7'] },
    { id: 'i11l4-02', kind: 'card', seq: `${N} a3-a4`, misconceptions: [M1], highlight: ['f5', 'e3', 'c2', 'g2', 'a9'] },
    { id: 'i11l4-03', kind: 'line', seq: `${N} a0-a1`, assist: 'G2', goal: 'second', tempt: 'g5-g4', tag: M1, tree: { 'h7-h3': { 'b2-b6': { goal: 'plan', tree: { 'a9-a8': null } } }, 'b7-b3': { 'c2-b4': { goal: 'plan', tree: { 'h7-h3': null } } } } },
    { id: 'i11l4-04', kind: 'choice', seq: `${S} f0-e1 g7-f5 h0-h6`, assist: 'G2', goal: 'second', highlight: ['f5', 'e3', 'g3', 'h6'], options: [{ move: 'b7-b3' }, { move: 'h7-g7', tag: M2 }, { move: 'f5-e3', tag: M1 }] },
    { id: 'i11l4-05', kind: 'decision', seq: `${N} b2-b6`, assist: 'G1', prompt: 'second', goal: 'second', tempt: 'g5-g4', tag: M2, hint: 'h7-h3' },
    { id: 'i11l4-06', kind: 'decision', seq: 'h2-e2 h9-g7 h0-g2 c6-c5 b0-c2 g9-e7 i0-h0 h7-i7 h0-h6 g6-g5 c3-c4', assist: 'G1', prompt: 'second', goal: 'second', tempt: 'g7-h5', tag: M1, hint: 'b7-c7' },
    { id: 'i11l4-07', kind: 'decision', seq: 'h2-e2 h9-g7 b0-c2 i9-h9 h0-g2 f9-e8 i0-h0 g6-g5 b2-b6 g9-e7 c3-c4 b9-c7 h0-h6 g7-f5 a0-a1', assist: 'G0', prompt: 'second', goal: 'second', tempt: 'h7-g7', tag: M2 },
    // two plans: Horse and Cannon of the right side and then the last Chariot against the central Soldier; Horse and Cannon of the left side against the Soldier on file 3
    {
      id: 'i11-g2', kind: 'play', seq: `${S} f0-e1`, goal: 'plan', sound: BLACK,
      lines: [
        'g7-f5 b2-b6 h7-h3 a3-a4 a9-a8 a0-a1 c9-e7 g0-i2 a8-d8 c0-a2 d8-d3',
        'g7-f5 b2-b6 h7-h3 c3-c4 a9-a8 a0-a1 c9-e7 g0-i2 a8-d8 c0-a2 d8-d3',
        'c6-c5 a0-a1 c7-d5 b2-b6 a9-a8 h0-h4 c9-e7 a3-a4 a8-d8 c0-a2 b7-c7',
        'c6-c5 a0-a1 c7-d5 b2-b6 a9-a8 a1-c1 c9-e7 h0-h4 a8-d8 a3-a4 b7-c7',
      ],
      reference: [['g7-f5', 'h7-h3', 'a9-a8', 'c9-e7', 'a8-d8', 'd8-d3'], ['c6-c5', 'c7-d5', 'a9-a8', 'c9-e7', 'a8-d8', 'b7-c7']],
    },
  ],
};
export const CHECKS: Item[] = [
  { id: 'i11-c01', kind: 'choice', seq: 'h2-e2 h9-g7 h0-g2 i9-h9 i0-h0 b9-c7 b0-c2 f9-e8 c3-c4 a9-a8 a0-a1 g6-g5 f0-e1', objective: 'i11l1', strand: 'OD', options: [{ fb: 'fb.check.purpose' }, { tag: M2, fb: 'fb.m2' }, { tag: M1, fb: 'fb.m1' }] },
  { id: 'i11-c02', kind: 'decision', seq: 'h2-e2 h9-g7 h0-g2 i9-h9 i0-h0 b9-c7 f0-e1 g6-g5 a0-a1 c9-e7', objective: 'i11l1', strand: 'OD', prompt: 'check', goal: 'check', tempt: 'e2-e6', tag: M1, critical: true },
  { id: 'i11-c03', kind: 'decision', seq: 'h2-e2 h9-g7 b0-c2 i9-h9 h0-g2 b9-c7 c3-c4 d9-e8 g3-g4', objective: 'i11l1', strand: 'OD', prompt: 'check', goal: 'check', tempt: 'a9-b9', tag: M2, critical: true },
  { id: 'i11-c04', kind: 'decision', seq: `${S} a0-a1 c9-e7 a1-f1 f9-e8 c3-c4 i6-i5`, objective: 'i11l1', strand: 'OD', prompt: 'check', goal: 'check', tempt: 'e2-e6', tag: M1 },
  { id: 'i11-c05', kind: 'choice', seq: 'h2-e2 b7-e7 c3-c4 b9-c7 b0-c2 h7-i7 a0-a1 h9-g7 a1-f1 a9-b9', objective: 'i11l2', options: [{ fb: 'fb.target.purpose' }, { tag: M1, fb: 'fb.m1' }, { tag: M3, fb: 'fb.m3' }] },
  { id: 'i11-c06', kind: 'decision', seq: 'h2-e2 b9-c7 b0-c2 h9-g7 g3-g4 i9-h9 a0-a1 c9-e7 h0-g2 h7-i7', objective: 'i11l2', prompt: 'weak', goal: 'weak', tempt: 'g4-g5', tag: M1 },
  { id: 'i11-c07', kind: 'decision', seq: 'h2-e2 b9-c7 b0-c2 h7-h3 f0-e1 c6-c5 a0-a1 h9-g7 h0-g2', objective: 'i11l2', prompt: 'weak', goal: 'weak', tempt: 'c7-b5', tag: M1 },
  { id: 'i11-c08', kind: 'decision', seq: 'h2-e2 b7-e7 a0-a1 b9-c7 b2-b6 g6-g5 c3-c4 h9-g7 b0-c2 i9-h9 a1-f1', objective: 'i11l2', prompt: 'weak', goal: 'weak', tempt: 'g7-f5', tag: M1 },
  { id: 'i11-c09', kind: 'choice', seq: 'h2-e2 h9-g7 h0-g2 i9-h9 i0-h0 d9-e8 b0-c2 g6-g5 c3-c4 b9-c7 d0-e1 a6-a5 c2-d4 b7-b3', objective: 'i11l3', prompt: 'second', goal: 'second', options: [{ move: 'b2-c2', fb: 'r.second' }, { move: 'a0-a1', tag: M2, fb: 'fb.m2' }, { move: 'd4-e6', tag: M1, fb: 'r.loses' }] },
  { id: 'i11-c10', kind: 'line', seq: 'h2-e2 b7-e7 b0-c2 b9-c7 c3-c4 h9-g7 i0-i1 i9-h9 i1-d1 a9-b9', objective: 'i11l3', prompt: 'line', goal: 'second', tempt: 'c2-d4', tag: M1, tree: { 'd1-d6': { 'h7-h3': { goal: 'plan', tree: { 'h0-g2': null } }, 'g6-g5': { goal: 'plan', tree: { 'h0-g2': null } } } } },
  { id: 'i11-c11', kind: 'decision', seq: 'h2-e2 h9-g7 b0-c2 i9-i8 g3-g4 i8-d8 a0-a1 b9-c7 h0-g2 h7-h3 c3-c4 f9-e8', objective: 'i11l3', prompt: 'second', goal: 'second', tempt: 'c2-d4', tag: M2, critical: true },
  { id: 'i11-c12', kind: 'decision', seq: 'h2-e2 h9-g7 g3-g4 b9-c7 c3-c4 g9-e7 h0-g2 i9-h9 i0-h0 g6-g5', objective: 'i11l3', prompt: 'second', goal: 'second', tempt: 'h0-h5', tag: M1 },
  { id: 'i11-c13', kind: 'choice', seq: 'h2-e2 b7-e7 b0-c2 b9-c7 h0-g2 f9-e8 g0-i2 c6-c5 i0-h0 h9-g7 a0-b0', objective: 'i11l4', prompt: 'second', goal: 'second', options: [{ move: 'c7-d5', fb: 'r.second' }, { move: 'a9-b9', tag: M2, fb: 'fb.m2' }, { move: 'h7-h3', tag: M1, fb: 'r.hangs' }] },
  { id: 'i11-c14', kind: 'line', seq: 'h2-e2 b7-e7 b0-c2 b9-c7 a0-b0 g6-g5 h0-g2 a9-b9 c3-c4', objective: 'i11l4', prompt: 'line', goal: 'second', tempt: 'h7-h3', tag: M1, tree: { 'b9-b3': { 'i0-h0': { goal: 'plan', tree: { 'h9-g7': null } }, 'c2-d4': { goal: 'plan', tree: { 'h9-g7': null } } } } },
  { id: 'i11-c15', kind: 'decision', seq: 'h2-e2 h7-e7 h0-g2 b9-c7 i0-h0 h9-g7 f0-e1 g6-g5 h0-h6', objective: 'i11l4', prompt: 'weak', goal: 'weak', tempt: 'g7-h5', tag: M1 },
  { id: 'i11-c16', kind: 'decision', seq: 'h2-e2 h9-g7 b0-c2 i9-h9 h0-g2 f9-e8 i0-h0 g6-g5 b2-b6', objective: 'i11l4', prompt: 'weak', goal: 'weak', tempt: 'g5-g4', tag: M1 },
];
export const ITEMS: Item[] = [...Object.values(LESSONS).flat(), ...CHECKS];

// ---------- Drafts ----------

export interface Draft { item: any; facts: string[]; problems: string[] }
export interface Judged { table: any[]; problems: string[] }
/** What the rule of a table needs to know about an item. */
export type Rule = Pick<Item, 'id' | 'kind' | 'sound' | 'tempt' | 'tag' | 'own'>;

/** What an accepted move does, as the key of its reason `i11.r.<…>`. */
function done(p: Position, k: string, g: Goal): string {
  const m = mv(p, k);
  const type = p.board[m.from]!.type;
  if (g === 'weak') return 'weak';
  // how many pieces now attack the target that the move joins
  const joined = Math.max(...p.board.map((x, i) => {
    if (!x || x.color === p.turn || x.type === 'general' || trackPiece(i, [m]) === null) return 0;
    const now = legalAttackers(makeMove(p, m).board, i, p.turn).length;
    return now > legalAttackers(p.board, i, p.turn).length ? now : 0;
  }));
  if (g !== 'check' && joined >= 2) return joined > 2 ? 'third' : 'second';
  return type === 'chariot' ? 'chariot' : type === 'horse' ? 'horse' : 'cover';
}

/** The capture wins a point or more by the sixth ply. */
export const keepsGain = (p: Position, k: string) => !!p.board[mv(p, k).to] && !searchAtLeast(makeMove(p, mv(p, k)), -bal(p) - 1 + 1e-6, { depth: 5 }).value;

/** The class of a move and its reason `i11.r.<reason>` (rule: i11-plan.md §2). What counts is the eighth ply: a loss before it that is won back is none. */
export function rowOf(it: Rule, p: Position, k: string, goal: Goal): any {
  const known = !!it.sound?.includes(k);
  const row = (cls: string, reason?: string, tag?: string) => ({ move: k, class: cls, source: reason ? 'authored' : 'computed', ...(reason ? { reason: reason.startsWith('i11') ? reason : `i11.r.${reason}` } : {}), ...(tag ? { misconception: tag } : {}) });
  const q = makeMove(p, mv(p, k));
  const force = !!p.board[mv(p, k).to] || isGeneralAttacked(q.board, q.turn);
  const wanted = meets(predicateOf(goal, p), p, k);
  const tempting = k === it.tempt;
  const tag = tempting ? it.tag : undefined;
  const lost = () => (force ? 'loses' : !keeps(p, k, 2) && !keeps(p, k, 4) ? 'hangs' : 'later');
  if (!guardOk(it.id, p, k)) return force || wanted || known || tempting ? row('error', force && keeps(p, k, 4) ? 'trade' : lost(), tag) : row('error');
  if (wanted || known || force || tempting) {
    if (!keeps(p, k, 8)) return row('error', lost(), tag);
    if (wanted) return row('target', it.own?.includes(k) ? `${it.id}.r.${k.replace('-', '')}` : done(p, k, goal));
    if (known) return row('sound', `plan.${k.replace('-', '')}`);
    if (force && keepsGain(p, k)) return row('sound', 'wins');
    if (force) return row('dubious', p.board[mv(p, k).to] ? 'trade' : 'check');
  }
  return row('dubious');
}
/** The union of the scripted lines of a task as a tree. */
export function treeOf(it: Item): Tree | undefined {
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
/** The learner's positions of a line, a decision or a task, by path ('' = the first). */
export function positionsOf(it: Item): Map<string, { p: Position; goal: Goal }> {
  const all = new Map<string, { p: Position; goal: Goal }>();
  const walk = (p: Position, goal: Goal, tree: Tree | undefined, path: string[]) => {
    all.set(path.join(' '), { p, goal });
    for (const [k, replies] of Object.entries(tree ?? {})) for (const [r, n] of Object.entries(replies ?? {})) { const q = makeMove(p, mv(p, k)); walk(makeMove(q, mv(q, r)), n.goal, n.tree, [...path, k, r]); }
  };
  if (['decision', 'line', 'play'].includes(it.kind)) walk(play(it.seq), it.goal!, treeOf(it), []);
  return all;
}
/** Items of one family share the text for a common error; check items share all their feedback, which a check never shows. */
const family = (g: Goal) => (g === 'check' ? 'check' : 'target');
/** No move may win 2 points: a position with a tactic is another exercise. */
export const wins = (p: Position, depth: number): boolean => someMoveGains(p, depth, 2);
/** Problems of the opponent's reply `r` at `q`: it must be sound and leave the learner no Soldier to win. */
export function replyProblems(id: string, q: Position, r: string): string[] {
  const next = makeMove(q, mv(q, r));
  const free = legalMoves(next).map(key).filter((m) => keepsGain(next, m));
  return [...(!guardOk(id, q, r) || !keeps(q, r, 4) ? ['the reply loses something'] : []), ...(free.length ? [`leaves ${free}`] : [])];
}

// ---------- Items as JSON ----------

type Given = Record<string, Judged & { reply?: string[] }>;
function nodeOf(it: Item, p: Position, goal: Goal, tree: Tree | undefined, path: string[], d: Draft, given: Given): any {
  const { table, problems, reply } = given[path.join(' ')];
  const where = path.length ? `after ${path.join(' ')}: ` : '';
  d.problems.push(...(reply ?? []).map((x) => where + x));
  const good = table.filter((r) => r.class === 'target' || r.class === 'sound').map((r) => r.move);
  const pass = table.filter((r) => r.class !== 'error').length;
  const n = (k: string) => `${k}(${formatMove(mv(p, k), p, 'traditional', 'en')})`;
  const list = (cls: string) => table.filter((r) => r.class === cls && r.source === 'authored').map((r) => `${n(r.move)}:${r.reason.split('.').at(-1)}`).join(' ');
  d.facts.push(`${where}accepted ${list('target')}${list('sound') ? ` · plans ${list('sound')}` : ''}; ${table.length} legal, ${pass} no error; errors by hand ${list('error')}; dubious by hand ${list('dubious')}`);
  if (!good.length) d.problems.push(`${where}nothing accepted`);
  if (good.length * 3 > pass) d.problems.push(`${where}not selective: ${good.length} of ${pass}`);
  for (const x of problems) d.problems.push(where + x);
  if (!path.length && it.kind !== 'play') {
    const t = table.find((r) => r.move === it.tempt);
    if (t?.class !== 'error') d.problems.push(`tempting ${it.tempt} is ${t?.class ?? 'illegal'}, not an error`);
  }
  const base = { table, ...(good.length === 1 ? { alternatives: false } : {}) };
  if (it.kind === 'decision') return base;
  for (const k of Object.keys(tree!)) if (!good.includes(k)) d.problems.push(`${where}${k} is in the tree but not accepted`);
  const task = it.kind === 'play';
  const last = Object.values(tree!).every((x) => !x);
  return {
    kind: 'learner', ...base, ...(it.objective ? {} : { objective: predicateOf(goal, p) }),
    ...(it.assist ? { hints: { idea: `${it.id}.hint${path.length ? '2' : ''}`, move: Object.keys(tree!)[0] } } : {}),
    // a task leaves its tree at an accepted move that is not scripted: the training partner goes on
    next: Object.fromEntries((task ? Object.keys(tree!) : good).map((k) => {
      const replies = tree![k];
      if (!replies) return [k, task || it.objective ? { kind: 'leaf', goal: { kind: 'end' } } : { kind: 'leaf', goal: { kind: 'end' }, text: !last ? `${it.id}.early` : k in tree! ? `${it.id}.done` : 'i11.done.other' }];
      const q = makeMove(p, mv(p, k));
      return [k, { kind: 'opponent', replies: Object.entries(replies).map(([r, node]) => {
        const next = makeMove(q, mv(q, r));
        return { move: r, ...(task || it.objective ? {} : { text: `${it.id}.${r.replace('-', '')}` }), next: nodeOf(it, next, node.goal, node.tree, [...path, k, r], d, given) };
      }) }];
    })),
  };
}
export function draft(it: Item, given: Given = {}): Draft {
  const p = play(it.seq);
  const d: Draft = { item: null, facts: [], problems: [] };
  const check = !!it.objective;
  if (!positionsOf(it).size) for (const depth of [4, 6]) if (wins(p, depth)) d.problems.push(`a move wins 2 points at ${depth} plies`);
  const common = { id: it.id, version: 1, status: 'verified', source: { kind: 'authored' }, side: p.turn };
  if (it.kind === 'card') {
    d.item = { type: 'learn', ...common, ...(it.misconceptions ? { misconceptions: it.misconceptions } : {}), fen: toFen(p), text: `${it.id}.text`, highlight: it.highlight };
    return d;
  }
  let body: any;
  if (it.kind === 'select') body = { query: it.query, explanation: `${it.id}.x` };
  else if (it.kind === 'choice') {
    body = {
      ...(it.highlight ? { highlight: it.highlight } : {}),
      options: it.options!.map((o, i) => ({ id: 'abcd'[i], ...(o.move ? { move: o.move } : { text: `${it.id}.${'abcd'[i]}.t` }), correct: i === 0, feedback: o.fb ? `i11.${o.fb}` : `${it.id}.${'abcd'[i]}`, ...(o.tag ? { misconception: o.tag } : {}) })),
    };
    it.options!.forEach((o, i) => {
      if (!o.move) return;
      const deep = keeps(p, o.move, 8);
      d.facts.push(`${o.move} (${formatMove(mv(p, o.move), p, 'traditional', 'en')}): guard ${guardOk(it.id, p, o.move)}, holds at 4 / 6 / 8 ${[4, 6, 8].map((x) => keeps(p, o.move!, x)).join(' / ')}`);
      if (i === 0 && !deep) d.problems.push(`option ${o.move} is not sound`);
      if (it.goal && (deep && meets(predicateOf(it.goal, p), p, o.move)) !== (i === 0)) d.problems.push(`option ${o.move} ${i ? 'does the job too' : 'does not do the job'}`);
    });
  } else if (it.kind === 'decision') {
    body = nodeOf(it, p, it.goal!, undefined, [], d, given);
    if (!check) body.objective = predicateOf(it.goal!, p);
    if (it.hint) body.hints = { idea: `${it.id}.hint`, move: it.hint };
  } else if (it.kind === 'play') {
    body = {
      task: 'opening', cap: 8, rubrics: [{ rubric: 'R6', weight: 40 }, { rubric: 'R3', weight: 35 }, { rubric: 'R1', weight: 25 }],
      objective: predicateOf(it.goal!, p), plan: { kind: 'attacks', min: 2 }, development: { n: 6, target: 5 }, lineShare: 6,
      tree: nodeOf(it, p, it.goal!, treeOf(it), [], d, given), reference: it.reference,
    };
  } else body = { root: nodeOf(it, p, it.goal!, it.tree, [], d, given) };
  const tags = new Set(JSON.stringify(body).match(/i11\.m[123]/g) ?? []);
  const four = it.kind === 'decision' || it.kind === 'line';
  const text = (part: string) => (check ? `i11.fb.${family(it.goal!)}.${part}` : `${it.id}.${part}`);
  const tempting = ((body.table ?? body.root?.table) as any[] | undefined)?.find((r) => r.move === it.tempt); // eslint-disable-line @typescript-eslint/no-explicit-any
  d.item = {
    type: it.kind === 'select' ? 'select-squares' : it.kind, ...common, ...(it.kind === 'play' ? {} : { assist: it.assist ?? 'G0' }), strand: it.strand ?? 'PA', nature: 'quiet', critical: !!it.critical, misconceptions: [...tags].sort(),
    fen: toFen(p), prompt: it.prompt ? `i11.p.${it.prompt}` : `${it.id}.p`, ...body,
    ...(four ? { feedback: { purpose: text('purpose'), keyReply: text('key'), commonError: `i11.fb.${family(it.goal!)}.error`, temptingAlternative: { move: it.tempt, text: check ? tempting!.reason : `${it.id}.tempt` } } } : {}),
    ...(check ? { unit: 'i11', objective: it.objective } : {}),
  };
  return d;
}
