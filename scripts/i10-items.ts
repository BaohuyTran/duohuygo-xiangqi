// Dev-time: the items of unit i10 (S3.7.c) as data, the exact result of every move from complete endgame tables, the rule of their move
// tables and their drafts in memory (text KEYS only). Writes no file: `npx tsx scripts/generate-i10.ts plan` prints and proves the item
// rows of docs/curriculum-upgrade/i10-plan.md, `npx tsx scripts/build-i10.ts` writes the two content files.
// All positions and moves below are written with Red as the stronger side; `black: true` stores the item with the colours swapped.
import { isGeneralAttacked, legalMoves, squareName, toFen, type Position } from '../src/engine';
import { after, key, parse, position, resultsFrom } from '../src/content/i10-endgames';
import { bestCombinationReplies } from '../src/lessons/combination';

/* eslint-disable @typescript-eslint/no-explicit-any */
/** Learner's move → the scripted replies → the next learner's moves; null = the game is won. */
export type Tree = { [learner: string]: null | { [reply: string]: Tree } };
export interface Item {
  id: string;
  kind: 'card' | 'select' | 'combination' | 'decision' | 'choice' | 'line' | 'play';
  /** `Kf1 Pc7 kd8`, a last `b` = the weaker side to move (i10-endgames.ts `position`). */
  at: string;
  /** The learner plays the stronger side as Black, or the weaker side as Red. */
  black?: true;
  assist?: 'G2' | 'G1' | 'G0' | 'TR';
  /** `decision`: the enemy General may have at most this many moves left (predicate `restricts`); else the fastest win or a holding move is asked. */
  max?: number;
  /** The refused move that looks best. */
  tempt?: string;
  /** `choice`: the right move, then the wrong ones with their misconception. */
  options?: [string, ...[move: string, misconception: string][]];
  /** `combination`: the first moves of the main line where several are equally good. */
  main?: string[];
  tree?: Tree;
  reference?: string[][];
  strand?: 'PA';
  highlight?: string[];
  misconceptions?: string[];
  /** Pool items: the lesson the item tests. */
  objective?: string;
  critical?: true;
}

const M1 = 'i10.m1',
  M2 = 'i10.m2',
  M3 = 'i10.m3',
  CAPTURE = 'b07.m1',
  MY_PLAN = 'b08.m1',
  PREPARE = 'i06.m3';

export const LESSONS: Record<string, Item[]> = {
  i10l1: [
    { id: 'i10l1-01', kind: 'card', at: 'Ke1 Pd6 kd8 b', highlight: ['e7', 'e8', 'e9'], misconceptions: [M1] },
    { id: 'i10l1-02', kind: 'card', at: 'Kf0 Ph7 kf9 af7', highlight: ['f7'] },
    { id: 'i10l1-10', kind: 'card', at: 'Ke1 Pc7 ad7 kd8 b', black: true, highlight: ['d7', 'e8'], misconceptions: [M1] },
    { id: 'i10l1-03', kind: 'select', at: 'Kd1 Pg8 ke8 b', assist: 'G2', strand: 'PA' },
    { id: 'i10l1-04', kind: 'combination', at: 'Kf1 Pc7 kd8', assist: 'G2' },
    { id: 'i10l1-05', kind: 'decision', at: 'Kf0 Rd7 ke9 ae8,f9', assist: 'G2', tempt: 'd7-c7' },
    { id: 'i10l1-06', kind: 'combination', at: 'Kd0 Pf7 ke8', black: true, assist: 'G1', tempt: 'f7-f8' },
    { id: 'i10l1-07', kind: 'decision', at: 'Ke0 Pg7 kf8 af7', assist: 'G1', tempt: 'g7-f7' },
    { id: 'i10l1-08', kind: 'combination', at: 'Kf0 Pd8 ke9 af9', black: true, assist: 'G0', tempt: 'd8-e8' },
    { id: 'i10l1-09', kind: 'decision', at: 'Kf1 Pc8 ke8 af7 b', assist: 'G0', tempt: 'e8-e9' },
  ],
  i10l2: [
    { id: 'i10l2-01', kind: 'card', at: 'Kf0 Pd8 ke9 b', highlight: ['d9', 'e8', 'f9'] },
    { id: 'i10l2-02', kind: 'card', at: 'Kd0 Pc8 ke9', highlight: ['c9', 'd8'], misconceptions: [M3] },
    { id: 'i10l2-03', kind: 'combination', at: 'Ke1 Pi8 kf8', assist: 'G2' },
    { id: 'i10l2-04', kind: 'combination', at: 'Kf0 Pd6,e6 kd8', black: true, assist: 'G2' },
    {
      id: 'i10l2-05', kind: 'line', at: 'Kd0 Pb7 ke9', assist: 'G1', tempt: 'b7-b8',
      tree: {
        'b7-c7': {
          'e9-f9': { 'c7-d7': { 'f9-f8': { 'd7-e7': { 'f8-f9': { 'e7-e8': null } } } } },
          'e9-e8': { 'c7-d7': { 'e8-e9': { 'd7-d8': { 'e9-f9': { 'd8-e8': null } }, 'd7-e7': { 'e9-f9': { 'e7-e8': null } } } } },
        },
      },
    },
    { id: 'i10l2-06', kind: 'decision', at: 'Ke0 Pf7 kd8 ad9', black: true, assist: 'G1', tempt: 'f7-f8' },
    { id: 'i10l2-07', kind: 'decision', at: 'Ke0 Pe7 kd9 ae8 b', black: true, assist: 'G0', tempt: 'd9-d8' },
    { id: 'i10l2-08', kind: 'combination', at: 'Ke1 Pb9,b8 kd9 ae8', black: true, assist: 'G0', tempt: 'b9-c9' },
  ],
  i10l3: [
    { id: 'i10l3-01', kind: 'card', at: 'Ke0 Rd4 kd8 ba7 b', highlight: ['d9', 'e8', 'd7'] },
    { id: 'i10l3-02', kind: 'card', at: 'Kf1 Re7 kd8 af9', highlight: ['d7', 'e8'] },
    { id: 'i10l3-03', kind: 'combination', at: 'Ke0 Rb5 kf8 af7', assist: 'G2' },
    { id: 'i10l3-04', kind: 'combination', at: 'Ke1 Rc8 kd7 ba7,c5', black: true, assist: 'G2' },
    { id: 'i10l3-05', kind: 'combination', at: 'Kf0 Rd7 ke9 ae8', assist: 'G1', tempt: 'd7-d9' },
    { id: 'i10l3-06', kind: 'choice', at: 'Kd1 Rc6 kf7 bc9,c5', black: true, assist: 'G1', options: ['d1-e1', ['c6-f6', M2], ['c6-c5', CAPTURE], ['c6-c9', CAPTURE]] },
    { id: 'i10l3-07', kind: 'combination', at: 'Ke1 Rg8 kd8 ae8,d7', black: true, assist: 'G0', tempt: 'g8-e8' },
    { id: 'i10l3-08', kind: 'combination', at: 'Kf0 Rf3 ke9 af9,e8', assist: 'G0', tempt: 'f3-f9' },
  ],
  i10l4: [
    { id: 'i10l4-01', kind: 'card', at: 'Kf0 Pd6 kd8', highlight: ['d9', 'e8', 'd7'], misconceptions: [M2] },
    { id: 'i10l4-02', kind: 'card', at: 'Kf0 Rd7 ke9 af9', highlight: ['d9', 'e8', 'd8'] },
    { id: 'i10l4-03', kind: 'decision', at: 'Kf0 Pb9,c7 kd8', assist: 'G2', max: 1, tempt: 'c7-d7', strand: 'PA' },
    { id: 'i10l4-04', kind: 'decision', at: 'Ke1 Rb7 kf7 bc9,e7', black: true, assist: 'G2', max: 0, tempt: 'b7-e7', strand: 'PA' },
    { id: 'i10l4-05', kind: 'choice', at: 'Kd1 Pb8,c8 kd9 ad7', assist: 'G1', options: ['d1-e1', ['c8-d8', M2], ['c8-c9', M2], ['b8-b9', M3]], strand: 'PA' },
    { id: 'i10l4-06', kind: 'combination', at: 'Kf1 Re0 kd9 ba7', black: true, assist: 'G1', tempt: 'e0-e9' },
    { id: 'i10l4-07', kind: 'decision', at: 'Ke0 Pb9,c7 kd9 af9', black: true, assist: 'G0', max: 0, tempt: 'b9-c9', strand: 'PA' },
    { id: 'i10l4-08', kind: 'combination', at: 'Ke0 Pf7 kd7 ae8', assist: 'G0', tempt: 'e0-e1' },
    {
      id: 'i10-g1', kind: 'play', at: 'Kf0 Ra7 kd8 bi7,c5',
      tree: {
        'a7-i7': {
          'd8-e8': {
            'i7-c7': { 'c5-e7': { 'f0-e0': { 'e8-f8': { 'c7-e7': { 'f8-f9': { 'e7-f7': null, 'e7-e8': null } } } } } },
            'i7-i5': { 'c5-a7': { 'i5-e5': { 'e8-d8': { 'f0-e0': { 'a7-c9': { 'e5-d5': null } } } } } },
          },
        },
      },
      reference: [['a7-i7', 'i7-c7', 'f0-e0', 'c7-e7', 'e7-f7'], ['a7-i7', 'i7-i5', 'i5-e5', 'f0-e0', 'e5-d5']],
    },
  ],
};

export const CHECKS: Item[] = [
  { id: 'i10-c01', kind: 'decision', at: 'Kd0 Pe6 kf7 af9', objective: 'i10l1', tempt: 'e6-e7' },
  { id: 'i10-c02', kind: 'decision', at: 'Kf0 Pd6 ke8 ad7 b', objective: 'i10l1', tempt: 'e8-e9' },
  { id: 'i10-c03', kind: 'combination', at: 'Kf1 Pc9,f8 kd8 ad7', black: true, objective: 'i10l1', tempt: 'f8-e8' },
  { id: 'i10-c04', kind: 'choice', at: 'Kd0 Pc9,d8 ke9 ae8', objective: 'i10l1', options: ['d0-e0', ['d8-e8', M2], ['c9-d9', M2], ['d8-c8', M1]] },
  { id: 'i10-c05', kind: 'decision', at: 'Kf1 Pb8 kf9 af7', objective: 'i10l2', tempt: 'b8-b9' },
  { id: 'i10-c06', kind: 'decision', at: 'Kf1 Pd6 ke7 af9,d7 b', black: true, objective: 'i10l2', tempt: 'f9-e8', critical: true },
  { id: 'i10-c07', kind: 'combination', at: 'Kf0 Pg9,c8 ke9 af7', black: true, objective: 'i10l2', tempt: 'g9-f9' },
  { id: 'i10-c08', kind: 'decision', at: 'Kf1 Pe6 kd8 be7', objective: 'i10l2', tempt: 'f1-e1' },
  { id: 'i10-c09', kind: 'choice', at: 'Kf1 Rd7 kf8 ae8,f7', objective: 'i10l3', options: ['d7-d8', ['d7-f7', M2], ['f1-e1', MY_PLAN]], critical: true },
  { id: 'i10-c10', kind: 'combination', at: 'Kf1 Re5 kd7 af7 bc5', black: true, objective: 'i10l3', tempt: 'e5-e7' },
  { id: 'i10-c11', kind: 'combination', at: 'Ke0 Rf7 kd8 bg5', objective: 'i10l3', tempt: 'f7-f8' },
  { id: 'i10-c12', kind: 'choice', at: 'Kf1 Re7 kd8 bg9', black: true, objective: 'i10l3', options: ['e7-g7', ['e7-e8', M2], ['e7-d7', M2], ['f1-e1', MY_PLAN]], critical: true },
  { id: 'i10-c13', kind: 'decision', at: 'Kf0 Pe8,c7 ke7 af9', objective: 'i10l4', tempt: 'c7-d7', strand: 'PA' },
  { id: 'i10-c14', kind: 'decision', at: 'Kf1 Pf7 kf9 ae8', black: true, objective: 'i10l4', tempt: 'f1-e1' },
  { id: 'i10-c15', kind: 'choice', at: 'Kf2 Pb9,f8 kd9 bi7', objective: 'i10l4', options: ['f8-e8', ['b9-c9', M2], ['f8-f9', M3], ['f2-e2', PREPARE]], strand: 'PA' },
  { id: 'i10-c16', kind: 'combination', at: 'Kf1 Pe8,d6 kd9 af9', black: true, objective: 'i10l4', tempt: 'e8-e9' },
];
export const ITEMS: readonly Item[] = [...Object.values(LESSONS).flat(), ...CHECKS];

// ---------- Exact results (normal form: Red is the stronger side) ----------

const results = resultsFrom(ITEMS.map((it) => position(it.at)));
/** The result of every legal move, for the side that plays it: > 0 it wins in n moves, 0 nobody can force a win, < 0 it loses in −n moves. */
const movesOf = (p: Position): Map<string, number> => results.moves(p);

const givesCheck = (p: Position, k: string) => {
  const q = after(p, k);
  return isGeneralAttacked(q.board, q.turn);
};
const pieceAt = (p: Position, k: string) => p.board[parse(k).from]!.type;
const isCapture = (p: Position, k: string) => p.board[parse(k).to] !== null;
const isQuiet = (p: Position, k: string) => !isCapture(p, k) && !givesCheck(p, k);
/** The legal moves the General of the side to move has at `p`. */
const generalMoves = (p: Position) => legalMoves(p).filter((m) => p.board[m.from]!.type === 'general').length;
const forward = (k: string) => k[1] !== k[4];

/** The replies after which the mover of `k` can no longer force a win (or, for the holder, after which the opponent wins). */
const best = (p: Position, k: string) => {
  const q = after(p, k);
  if (!legalMoves(q).length) return [];
  const all = [...results.moves(q)];
  const top = all.some(([, n]) => n > 0) ? Math.min(...all.filter(([, n]) => n > 0).map(([, n]) => n)) : all.some(([, n]) => n === 0) ? 0 : Math.min(...all.map(([, n]) => n));
  return all.filter(([, n]) => n === top).map(([m]) => m);
};

/** The accepted moves of a decision, choice or tree node: the fastest win, every win that does the job (`max`), or every holding move. */
function acceptedOf(it: Item, p: Position): string[] {
  const all = [...movesOf(p)];
  const wins = all.filter(([, n]) => n > 0).map(([, n]) => n);
  if (!wins.length) return all.filter(([, n]) => n === 0).map(([k]) => k);
  if (it.max !== undefined) return all.filter(([k, n]) => n > 0 && generalMoves(after(p, k)) <= it.max!).map(([k]) => k);
  return all.filter(([, n]) => n === Math.min(...wins)).map(([k]) => k);
}

/** Class, reason and misconception of one move (rule: i10-plan.md §2). */
function rowOf(it: Item, p: Position, k: string): { move: string; class: string; source: 'authored'; reason: string; misconception?: string } {
  const all = movesOf(p);
  const n = all.get(k)!;
  const right = acceptedOf(it, p);
  const holding = ![...all.values()].some((x) => x > 0);
  const row = (cls: string, reason: string, misconception?: string) => ({ move: k, class: cls, source: 'authored' as const, reason: `i10.r.${reason}`, ...(misconception ? { misconception } : {}) });
  if (right.includes(k)) return row('target', holding ? 'holds' : it.max !== undefined ? 'tight' : 'wins');
  if (n > 0) return row('dubious', it.max !== undefined ? 'loose' : 'slow');
  const type = pieceAt(p, k);
  if (holding) return row('error', n === -1 ? 'loses1' : 'loses', type === 'general' && k[4] === '9' ? M1 : undefined);
  const check = givesCheck(p, k);
  const onlyGeneral = right.every((r) => pieceAt(p, r) === 'general');
  const tag = check ? M2 : onlyGeneral && type !== 'general' ? M1 : type === 'soldier' && forward(k) && right.every((r) => pieceAt(p, r) === 'soldier' && !forward(r)) ? M3 : undefined;
  const q = after(p, k);
  const takes = best(p, k).filter((r) => isCapture(q, r));
  const reason = takes.some((r) => r.slice(3) === k.slice(3)) ? 'taken' : takes.length ? 'hangs' : type === 'soldier' && k[1] === '8' && k[4] === '9' ? 'last' : check ? 'out' : 'gone';
  return row('error', reason, tag);
}

// ---------- Items as JSON ----------

interface Draft {
  item: any;
  /** Main line of the right move, stored orientation. */
  line: string[];
  problems: string[];
}
/** A move or square of the normal form as it is stored. */
const stored = (it: Item, s: string) => (it.black ? s.replace(/\d/g, (r) => String(9 - Number(r))) : s);
export const seedOf = (it: Item) => `${it.at}${it.black ? ' swap' : ''}`;
const positionOfItem = (it: Item): Position => position(seedOf(it));
const isPool = (it: Item) => it.objective !== undefined;

/** The longest play after `first`: the winner's fastest moves against the longest resistance (the app's best defence first where they agree). */
function mainLine(it: Item, p: Position, first: string, moves: number): string[] {
  const line = [first];
  let q = after(p, first);
  for (let left = moves - 1; legalMoves(q).length && left > 0; left--) {
    const replies = best(p, line.at(-1)!);
    const app = bestCombinationReplies({ type: 'combination', goal: 'checkmate', moves, solution: [], prompt: '' } as any, q, line.length).map(key);
    const r = it.main?.[line.length] ?? replies.find((x) => app.includes(x)) ?? replies[0];
    p = after(q, r);
    const wins = acceptedOf({ ...it, max: undefined }, p);
    const w = it.main?.[line.length + 1] ?? wins.find((x) => givesCheck(p, x)) ?? wins[0];
    line.push(r, w);
    q = after(p, w);
  }
  return line;
}

/** Would the item refuse a winning move before the last of its `left` moves, because it takes longer? */
function refusesSlowerWin(p: Position, left: number): boolean {
  const wins = [...movesOf(p)].filter(([, n]) => n > 0);
  if (left < 2 || wins.some(([, n]) => n > left)) return left >= 2;
  return wins.some(([k]) => legalMoves(after(p, k)).some((r) => refusesSlowerWin(after(after(p, k), key(r)), left - 1)));
}

/** Is the side without a move in check at the end of the line (checkmate), or not (stalemate, which also wins)? */
function endsInCheck(p: Position, line: string[]): boolean {
  const end = line.reduce(after, p);
  return isGeneralAttacked(end.board, end.turn);
}

export function draft(it: Item): Draft {
  const p = position(it.at);
  const at = positionOfItem(it);
  const problems: string[] = [];
  const need = (ok: unknown, why: string) => void (ok || problems.push(why));
  const st = (s: string) => stored(it, s);
  const common = { id: it.id, version: 1, status: 'verified', source: { kind: 'generated', generator: 'i10-endgames', generatorVersion: '1', seed: seedOf(it) } };
  if (it.kind === 'card')
    return { item: { type: 'learn', ...common, side: 'red', ...(it.misconceptions ? { misconceptions: it.misconceptions } : {}), fen: toFen(at), text: `${it.id}.text`, highlight: it.highlight!.map(st) }, line: [], problems };

  const neutral = isPool(it) || it.assist === 'G0';
  const assist = it.assist ?? (it.kind === 'play' ? 'TR' : 'G0');
  const hinted = assist === 'G2' || assist === 'G1';
  const legal = it.kind === 'select' ? new Map<string, number>() : movesOf(p);
  const right = it.kind === 'select' ? [] : it.kind === 'choice' ? [it.options![0]] : acceptedOf(it, p);
  const wins = Math.min(...[...legal.values()].filter((n) => n > 0));
  const row = (q: Position, k: string) => { const r = rowOf(it, q, k); return { ...r, move: st(k) }; };
  if (it.tempt) need(legal.has(it.tempt) && !right.includes(it.tempt), `the tempting move ${it.tempt} is right or illegal`);
  // Pool items share their feedback texts: a check never shows them (S2.19 W3).
  const temptRow = it.tempt ? rowOf(it, p, it.tempt) : undefined;
  const family = !Number.isFinite(wins) ? 'hold' : 'win';
  const feedback = () => ({
    feedback: isPool(it)
      ? { purpose: `i10.fb.${family}.purpose`, keyReply: `i10.fb.${family}.key`, commonError: `i10.fb.${family}.error`, temptingAlternative: { move: st(it.tempt!), text: temptRow!.reason } }
      : { purpose: `${it.id}.purpose`, keyReply: `${it.id}.key`, commonError: `i10.fb.${family}.error`, temptingAlternative: { move: st(it.tempt!), text: `${it.id}.tempt` } },
  });

  let body: any;
  let line: string[] = [];
  let quiet = false;
  let prompt = `${it.id}.p`;
  if (it.kind === 'select') {
    body = { square: squareName(at.board.findIndex((x) => x?.type === 'general' && x.color === at.turn)), explanation: `${it.id}.x` };
  } else if (it.kind === 'combination') {
    need(right.length === 1, `${right.length} first moves are equally fast`);
    need(wins === 2 || wins === 3, `wins in ${wins}`);
    line = mainLine(it, p, right[0], wins);
    // A check names the number of moves only where it refuses a slower win (03 §4.2, D23 no. 6).
    if (neutral) prompt = isPool(it) && !refusesSlowerWin(p, wins) ? `a03.n.${at.turn}` : `i10.n.win${wins}.${at.turn}`;
    body = {
      goal: 'checkmate', moves: wins, ...(endsInCheck(p, line) ? {} : { ending: 'stalemate' }), solution: line.map(st).map((k) => ({ from: k.slice(0, 2), to: k.slice(3) })),
      ...(hinted ? { hints: [`${it.id}.hint`] } : {}), ...(assist === 'G2' ? { flightPoints: true, explanation: `${it.id}.x` } : feedback()),
    };
  } else if (it.kind === 'choice') {
    quiet = isQuiet(p, right[0]);
    const best = acceptedOf(it, p);
    need(best.length === 1 && best[0] === right[0], `the right option is not the only best move (${best})`);
    const wrong = it.options!.slice(1) as [string, string][];
    // Without a number in the prompt every wrong option must give the win away.
    const numbered = !neutral && it.id === 'i10l3-06';
    for (const [k, why] of wrong) {
      need(legal.has(k) && (numbered ? legal.get(k)! > wins : legal.get(k) === 0), `${k} is no wrong option (${legal.get(k)})`);
      need(why === M2 ? givesCheck(p, k) : why === M3 ? pieceAt(p, k) === 'soldier' && forward(k) : why === CAPTURE ? isCapture(p, k) : isQuiet(p, k), `${k} does not show ${why}`);
    }
    if (!numbered) prompt = `i01.n.c.${at.turn}`;
    line = mainLine(it, p, right[0], wins);
    const why = (k: string, i: number) => (isPool(it) ? rowOf(it, p, k).reason : `${it.id}.${'abcd'[i]}`);
    body = { options: it.options!.map((o, i) => (i === 0 ? { id: 'a', move: st(o as string), correct: true, feedback: why(o as string, 0) } : { id: 'abcd'[i], move: st(o[0]), correct: false, feedback: why(o[0], i), misconception: o[1] })) };
  } else {
    quiet = right.every((k) => isQuiet(p, k));
    need(right.length * 3 <= legal.size, `not selective: ${right.length} of ${legal.size}`);
    if (it.max !== undefined) for (const [k, n] of legal) need(n > 0 || generalMoves(after(p, k)) > it.max, `${k} does the job but gives the win away`);
    if (Number.isFinite(wins)) line = mainLine(it, p, right[0], wins);
    const node = (q: Position, tree: Tree | undefined, first: boolean): any => {
      const good = acceptedOf(it, q);
      const table = legalMoves(q).map((m) => row(q, key(m)));
      const n = movesOf(q).get(good[0])!;
      const base = { table, ...(good.length === 1 ? { alternatives: false } : {}) };
      if (!tree) return base;
      const next = Object.keys(tree);
      need(next.every((k) => good.includes(k)) && (it.kind === 'play' || next.length === good.length), `the tree plays ${next}, right are ${good}`);
      return {
        kind: 'learner', ...base, ...(n >= 1 && n <= 3 ? { claim: { kind: 'mate', moves: n } } : {}),
        ...(first && it.kind === 'line' ? { hints: { idea: `${it.id}.hint`, move: st(next[0]) } } : {}),
        next: Object.fromEntries(next.map((k) => {
          const replies = tree[k];
          if (!replies) return [st(k), { kind: 'leaf', goal: { kind: 'checkmate' }, ...(it.kind === 'line' ? { text: `${it.id}.done` } : {}) }];
          const z = after(q, k);
          return [st(k), { kind: 'opponent', replies: Object.entries(replies).map(([r, t]) => ({ move: st(r), next: node(after(z, r), t, false) })) }];
        })),
      };
    };
    if (it.kind === 'play') {
      body = { task: 'convert', cap: 12, tree: node(p, it.tree, true), rubrics: [{ rubric: 'R4', weight: 90 }, { rubric: 'R1', weight: 10 }], measured: true, reference: it.reference!.map((l) => l.map(st)) };
    } else if (it.kind === 'line') body = { root: node(p, it.tree, true), ...feedback() };
    else {
      // An independent item with a predicate (02 i10) has to name the job it grades.
      if (neutral && it.max === undefined) prompt = `a03.n.${at.turn}`;
      const target = squareName(at.board.findIndex((x) => x?.type === 'general' && x.color !== at.turn));
      body = { ...node(p, undefined, true), ...(it.max !== undefined ? { ...(assist === 'G2' ? { flightPoints: true } : {}), objective: { kind: 'restricts', target, max: it.max } } : {}), ...(hinted ? { hints: { idea: `${it.id}.hint`, move: st(right[0]) } } : {}), ...feedback() };
    }
  }
  const tags = new Set([...(JSON.stringify(body).match(/"misconception":"([bi]\d\d\.m\d)"/g) ?? []).map((x) => x.slice(17, -1)), ...(it.kind === 'combination' && temptRow?.misconception ? [temptRow.misconception] : [])]);
  return {
    item: {
      type: it.kind === 'select' ? 'select-squares' : it.kind, ...common, side: at.turn, ...(it.kind === 'play' ? {} : { assist }), strand: it.strand ?? 'DE', nature: quiet ? 'quiet' : 'tactic', critical: it.critical ?? false,
      misconceptions: [...tags].sort(), fen: toFen(at), prompt, ...body, ...(isPool(it) ? { unit: 'i10', objective: it.objective } : {}),
    },
    line: line.map(st),
    problems,
  };
}
