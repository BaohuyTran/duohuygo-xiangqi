// TEST-ONLY / dev-time (never imported by app code): seeded positions and motif classifiers of unit i04 (S3.5.d,
// removing defenders, deflection, decoys, overload and unsound sacrifices). Every generated position of i04 is a pure
// function of its seed: `sample("<n>:<profile>[:black]")` (Red to move, a sparse random position; `black` = the same
// position colour-swapped, Black to move). The classifiers name the motif of a combination from the engine's main line
// (`classify`), and `unsound` describes a "the sacrifice fails" decision position. scripts/generate-i04.ts searches the
// seeds; src/content/pilot-i04.test.ts re-creates every position from its seed and proves the claims with the engine.
import { placementProblems } from './legality';
import { swapColours } from './normalize';
import { legalAttackers } from '../analysis/features';
import { moveScore, searchScore } from './proof-search';
import {
  forcedWinMoves,
  hasForcedWin,
  isGeneralAttacked,
  legalMoves,
  makeMove,
  materialBalance,
  opposite,
  PIECE_VALUES,
  positionFromPieces,
  pseudoLegalTargets,
  squareName,
  type Move,
  type Position,
} from '../engine';

export const GENERATOR_VERSION = '1';

export const key = (m: Move) => `${squareName(m.from)}-${squareName(m.to)}`;
export const bal = (p: Position) => materialBalance(p.board, p.turn);
/** Material the mover of `m` gains over `d` plies (the move + d − 1, capture quiescence), from the mover's side. */
export const gain = (p: Position, m: Move, d = 4) => moveScore(p, m, d) - bal(p);
export const flip = (p: Position): Position => ({ ...p, turn: opposite(p.turn) });
export const mv = (p: Position, k: string): Move => {
  const m = legalMoves(p).find((x) => key(x) === k);
  if (!m) throw new Error(`illegal ${k}`);
  return m;
};
export const value = (p: Position, s: number) => (p.board[s] ? PIECE_VALUES[p.board[s]!.type] : 0);
export const gives = (p: Position, m: Move) => isGeneralAttacked(makeMove(p, m).board, opposite(p.turn));

function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const sqn = (file: number, rank: number) => `${'abcdefghi'[file]}${rank}`;
const mirror = (name: string) => `${name[0]}${9 - Number(name[1])}`;
const ANY = Array.from({ length: 90 }, (_, i) => sqn(i % 9, Math.floor(i / 9)));
const RED = {
  general: ['d0', 'e0', 'f0', 'd1', 'e1', 'f1', 'd2', 'e2', 'f2'],
  advisor: ['d0', 'f0', 'e1', 'd2', 'f2'],
  elephant: ['c0', 'g0', 'a2', 'e2', 'i2', 'c4', 'g4'],
  soldier: [...ANY.filter((n) => Number(n[1]) >= 5), 'a3', 'c3', 'e3', 'g3', 'i3', 'a4', 'c4', 'e4', 'g4', 'i4'],
};
const BLACK = { general: RED.general.map(mirror), advisor: RED.advisor.map(mirror), elephant: RED.elephant.map(mirror), soldier: RED.soldier.map(mirror) };
const BLACK_HALF = ANY.filter((n) => Number(n[1]) >= 5);
const RED_HALF = ANY.filter((n) => Number(n[1]) <= 4);
const MIDDLE = ANY.filter((n) => Number(n[1]) >= 2 && Number(n[1]) <= 7);

/**
 * Profiles: `mat` — a sparse middlegame, both sides with a few pieces and some palace guards (material tactics);
 * `mate` — Black's palace defended by Advisors / Elephants and a piece, Red's attackers near it (mating tactics);
 * `full` — a fuller board (more pieces of both sides, used for decisions where a sacrifice fails).
 */
export type Profile = 'mat' | 'mate' | 'full' | CoreKind;

/** The position of seed `n` and `profile`, Red to move, or null when the placement is not legal or not quiet. */
export function samplePosition(n: number, profile: Profile): Position | null {
  const rng = mulberry32(n * 2654435761 + (profile === 'mat' ? 11 : profile === 'mate' ? 23 : 37));
  const int = (k: number) => Math.floor(rng() * k);
  const pick = <T,>(xs: readonly T[]): T => xs[int(xs.length)];
  const pieces: Record<string, string> = {};
  const place = (letter: string, squares: readonly string[]) => {
    for (let t = 0; t < 20; t++) {
      const s = pick(squares);
      if (!pieces[s]) {
        pieces[s] = letter;
        return;
      }
    }
  };
  place('k', profile === 'mate' ? ['d9', 'e9', 'f9', 'e8', 'e9'] : BLACK.general);
  place('K', RED.general);
  const extra = profile === 'full' ? 2 : 0;
  for (let i = (profile === 'mate' ? 1 : 0) + int(profile === 'mate' ? 2 : 3); i > 0; i--) place('a', BLACK.advisor);
  for (let i = int(3); i > 0; i--) place('b', BLACK.elephant);
  for (let i = int(3) + (extra ? 1 : 0); i > 0; i--) place('p', BLACK.soldier);
  for (let i = (profile === 'mate' ? 1 : 2) + int(3) + extra; i > 0; i--) place(pick(['r', 'n', 'c', 'n', 'c', 'r']), profile === 'mate' ? BLACK_HALF : MIDDLE);
  for (let i = int(3) + (extra ? 1 : 0); i > 0; i--) place('A', RED.advisor);
  for (let i = int(3); i > 0; i--) place('B', RED.elephant);
  for (let i = int(2) + (extra ? 1 : 0); i > 0; i--) place('P', RED.soldier);
  for (let i = 2 + int(3) + extra; i > 0; i--) {
    const letter = pick(['R', 'N', 'C', 'R', 'N', 'C', 'P']);
    place(letter, letter === 'P' ? RED.soldier.slice(0, 45) : profile === 'mate' ? BLACK_HALF : pick([MIDDLE, RED_HALF, BLACK_HALF]));
  }
  let pos: Position;
  try {
    pos = positionFromPieces(pieces, 'red');
  } catch {
    return null;
  }
  if (placementProblems(pos.board).length > 0) return null;
  if (isGeneralAttacked(pos.board, 'black') || isGeneralAttacked(pos.board, 'red')) return null;
  if (legalMoves(pos).length < 8 || legalMoves(flip(pos)).length < 6) return null;
  return pos;
}

/**
 * A constructed "defended target", Red to move: a Black Horse / Cannon T, a Red piece X that attacks it, a Black piece D
 * that defends it (so X takes T only at a loss or in an even trade), then by `kind`: `rd` a Red piece Y that attacks D
 * (remove the defender); `ov` a second Black piece T2 that D also defends and a Red piece X2 attacking it (overload);
 * `df` nothing more (deflection is left to the filler). Then the Generals, palace guards and seeded filler. Whether
 * the motif really works is decided by `classify`.
 */
export type CoreKind = 'rd' | 'ov' | 'df';
export function sampleCore(n: number, kind: CoreKind): Position | null {
  const rng = mulberry32(n * 40503 + (kind === 'rd' ? 7 : kind === 'ov' ? 19 : 31));
  const int = (k: number) => Math.floor(rng() * k);
  const pick = <T,>(xs: readonly T[]): T => xs[int(xs.length)];
  const pieces: Record<string, string> = {};
  const free = (s: string) => !pieces[s];
  const place = (letter: string, squares: readonly string[]) => {
    for (let t = 0; t < 20; t++) {
      const s = pick(squares);
      if (free(s)) {
        pieces[s] = letter;
        return s;
      }
    }
    return null;
  };
  const legalFor = (l: string) =>
    l === 'p' ? BLACK.soldier : l === 'P' ? RED.soldier.slice(0, 45) : l === 'b' ? BLACK.elephant : l === 'B' ? RED.elephant : l === 'a' ? BLACK.advisor : l === 'A' ? RED.advisor : MIDDLE;
  pieces[pick(BLACK.general)] = 'k';
  pieces[pick(RED.general)] = 'K';
  // a little filler first, so that Cannons may find screens
  for (let i = int(3); i > 0; i--) {
    const l = pick(['p', 'P', 'b', 'B', 'a', 'A']);
    place(l, legalFor(l));
  }
  const board = () => {
    try {
      return positionFromPieces(pieces, 'red').board;
    } catch {
      return null;
    }
  };
  // squares from which `letter` attacks `target` (a defender is probed with an enemy piece standing on the target)
  const attackersFrom = (letter: string, target: string, squares: readonly string[]) =>
    squares.filter((s) => {
      if (!free(s)) return false;
      const held = pieces[target];
      if (letter === letter.toLowerCase()) pieces[target] = 'R';
      else if (!held) pieces[target] = 'n';
      pieces[s] = letter;
      const b = board();
      delete pieces[s];
      if (held) pieces[target] = held;
      else delete pieces[target];
      return !!b && pseudoLegalTargets(b, ANY.indexOf(s)).includes(ANY.indexOf(target));
    });
  const put = (letter: string, target: string, squares: readonly string[]) => {
    const xs = attackersFrom(letter, target, squares);
    if (!xs.length) return null;
    const s = pick(xs);
    pieces[s] = letter;
    return s;
  };
  const t = pick(ANY.filter((s) => Number(s[1]) >= 3 && Number(s[1]) <= 8 && free(s)));
  pieces[t] = pick(['n', 'c']);
  if (!put(pick(['R', 'R', 'N', 'C']), t, ANY)) return null;
  const dLetter = pick(['n', 'c', 'r', 'a', 'b', 'n', 'c', 'r']);
  const d = put(dLetter, t, legalFor(dLetter) === MIDDLE ? ANY.filter((s) => Number(s[1]) >= 2) : legalFor(dLetter));
  if (!d) return null;
  if (kind === 'rd') {
    // Y attacks D, and D is defended in turn, so taking it is an exchange, not a free piece
    if (!put(pick(['R', 'N', 'C', 'N', 'C']), d, ANY)) return null;
    const eLetter = pick(['n', 'c', 'r', 'a', 'b']);
    if (!put(eLetter, d, legalFor(eLetter) === MIDDLE ? ANY.filter((s) => Number(s[1]) >= 2) : legalFor(eLetter))) return null;
  } else if (kind === 'ov') {
    // a second target that D also defends (probe: D could capture an enemy piece standing there)
    const t2s = ANY.filter((s) => {
      if (!free(s) || s === t || Number(s[1]) < 2) return false;
      pieces[s] = 'R';
      const b = board();
      delete pieces[s];
      return !!b && pseudoLegalTargets(b, ANY.indexOf(d)).includes(ANY.indexOf(s));
    });
    if (!t2s.length) return null;
    const t2 = pick(t2s);
    pieces[t2] = pick(['n', 'c', 'r']);
    if (!put(pick(['R', 'N', 'C']), t2, ANY)) return null;
  }
  for (let i = int(3); i > 0; i--) place('a', BLACK.advisor);
  for (let i = int(2); i > 0; i--) place('b', BLACK.elephant);
  for (let i = int(2); i > 0; i--) place('A', RED.advisor);
  for (let i = int(2); i > 0; i--) place('B', RED.elephant);
  for (let i = int(3); i > 0; i--) place(pick(['r', 'n', 'c', 'R', 'N', 'C', 'p', 'P']), MIDDLE);
  let pos: Position;
  try {
    pos = positionFromPieces(pieces, 'red');
  } catch {
    return null;
  }
  if (placementProblems(pos.board).length > 0) return null;
  if (isGeneralAttacked(pos.board, 'black') || isGeneralAttacked(pos.board, 'red')) return null;
  if (legalMoves(pos).length < 8 || legalMoves(flip(pos)).length < 6) return null;
  if (freeCapture(pos) || freeCapture(flip(pos))) return null;
  return pos;
}

/** `"<n>:<profile>[:black]"` → the position (Black to move when `black`: the Red position colour-swapped). */
export function sample(seed: string): Position | null {
  const [n, profile, ...mods] = seed.split(':');
  const p = ['rd', 'ov', 'df'].includes(profile) ? sampleCore(Number(n), profile as CoreKind) : samplePosition(Number(n), profile as Profile);
  if (!p) return null;
  return mods.includes('black') ? swapColours(p) : p;
}

/**
 * The opponent's pieces that defend the opponent piece on `target`: those with a LEGAL recapture on `target` after the
 * mover's piece on `from` captures there (pins, facing Generals and Cannon screens as they are after the capture).
 */
export function defenders(p: Position, from: number, target: number): number[] {
  const board = p.board.slice();
  board[target] = board[from];
  board[from] = null;
  return legalAttackers(board, target, opposite(p.turn));
}

/** The defenders of `target` against any capture by the mover (union over every legal capture of it). */
export function defendersOfTarget(p: Position, target: number): number[] {
  const out = new Set<number>();
  for (const m of legalMoves(p)) if (m.to === target) for (const d of defenders(p, m.from, target)) out.add(d);
  return [...out].sort((a, b) => a - b);
}

/** A capture worth ≥ 2 that the opponent cannot answer by a legal recapture (a free piece). */
export function freeCapture(p: Position): Move | undefined {
  return legalMoves(p).find((m) => value(p, m.to) >= 2 && defenders(p, m.from, m.to).length === 0);
}

/** Best replies of a 2-move win-material combination after `first` (the combination judge: lowest score at 3 plies). */
export function bestReplies(p: Position, first: Move): Move[] {
  const a = makeMove(p, first);
  const scored = legalMoves(a).map((r) => ({ r, s: searchScore(makeMove(a, r), 3) }));
  const best = Math.min(...scored.map((x) => x.s));
  return scored.filter((x) => x.s === best).map((x) => x.r);
}

/** Learner moves at step 2 of a 2-move win-material combination that keep ≥ 2 by the judge (search at 2 plies). */
export function secondWins(p: Position, q: Position): Move[] {
  const b0 = bal(p);
  return legalMoves(q).filter((m) => moveScore(q, m, 2) - b0 >= 2);
}

/** The second move after reply `r` that wins ≥ 2 ON THE BOARD at once and keeps it by the judge (A7/D of i03). */
export function boardWin(p: Position, q: Position, need = 2): Move | undefined {
  const me = p.turn,
    b0 = bal(p);
  return legalMoves(q).find((x) => materialBalance(makeMove(q, x).board, me) - b0 >= need && moveScore(q, x, 2) - b0 >= need);
}

export type Motif = 'remove' | 'overload' | 'deflect' | 'decoy';

export interface Tactic {
  goal: 'win-material' | 'checkmate';
  motif: Motif;
  first: string;
  /** Every first move the judge accepts. */
  accepted: string[];
  reply: string;
  second: string;
  /** The opponent piece whose job is attacked (defender, overloaded or deflected piece, or the decoyed piece). */
  piece: string;
  /** What it guarded: the target(s) or the mating point. */
  guarded: string[];
}

/**
 * The motif of the 2-move combination of `p` (mover = learner), or null. Material: 1–3 first moves win ≥ 2 by the judge,
 * no free piece, no mate in 2, and the main line (first accepted move, best reply, a second move winning ≥ 2 on the board)
 * shows the motif. Mate: mate in 2 (no mate in 1), 1–3 first moves.
 */
export function classify(p: Position, goal: 'win-material' | 'checkmate'): Tactic | null {
  if (isGeneralAttacked(p.board, p.turn)) return null;
  if (hasForcedWin(p, 1)) return null;
  const moves = legalMoves(p);
  if (goal === 'win-material') {
    if (freeCapture(p)) return null;
    // cheap filter: the judge's depth-4 win shows at 2 plies + quiescence in nearly all 2-move material combinations
    const cand = moves.filter((m) => gain(p, m, 2) >= 2);
    if (!cand.length || cand.length > 4) return null;
    if (hasForcedWin(p, 2)) return null;
    const accepted = moves.filter((m) => gain(p, m, 4) >= 2);
    if (!accepted.length || accepted.length > 3) return null;
    for (const first of accepted) {
      const t = materialMotif(p, first);
      if (t) return { ...t, accepted: accepted.map(key) };
    }
    return null;
  }
  const wins = forcedWinMoves(p, 2);
  if (!wins.length || wins.length > 3) return null;
  for (const first of wins) {
    const t = mateMotif(p, first);
    if (t) return { ...t, accepted: wins.map(key) };
  }
  return null;
}

function materialMotif(p: Position, first: Move): Omit<Tactic, 'accepted'> | null {
  const replies = bestReplies(p, first);
  const a = makeMove(p, first);
  const r = replies[0];
  const q = makeMove(a, r);
  const second = boardWin(p, q);
  if (!second) return null;
  // every best reply must leave a board win as well
  for (const x of replies.slice(1)) if (!boardWin(p, makeMove(a, x))) return null;
  if (p.board[first.from]?.type === 'general') return null;
  const base = { goal: 'win-material' as const, first: key(first), reply: key(r), second: key(second) };
  const target = second.to;
  // the second move captures the final target, which stood there from the start
  const tp = p.board[target],
    tq = q.board[target];
  if (!tp || tp.color === p.turn || !tq || tq.color !== tp.color || tq.type !== tp.type) return null;
  // the direct capture of the final target fails (gains < 2), if it is legal at the start
  const direct = moves(p).filter((m) => m.to === target);
  const directFails = direct.every((m) => gain(p, m, 4) < 2);
  const defs = defendersOfTarget(p, target);
  if (!defs.length || !directFails) return null;
  const capt = p.board[first.to];
  if (capt && capt.color !== p.turn && defs.includes(first.to)) {
    // remove the defender: the first move captures the (or a) defender of the final target
    if (defs.length !== 1) return null;
    return { ...base, motif: 'remove', piece: squareName(first.to), guarded: [squareName(target)] };
  }
  if (defs.includes(r.from) && r.to === first.to && capt && capt.color !== p.turn) {
    // overload: the first move captures something the same defender guards; recapturing abandons the final target
    const firstDefs = defenders(p, first.from, first.to);
    if (!firstDefs.includes(r.from) || defs.length !== 1) return null;
    return { ...base, motif: 'overload', piece: squareName(r.from), guarded: [squareName(first.to), squareName(target)] };
  }
  if (defs.includes(r.from) && !capt) {
    // deflection: a non-capturing first move drives the defender away: it takes the offered piece, answers a check, or
    // runs from an attack on itself
    const still = defendersOfTarget(q, target);
    if (still.length || defs.length !== 1) return null;
    if (p.board[r.from]?.type === 'general') return null;
    const attacksD = legalAttackers(a.board, r.from, p.turn).includes(first.to);
    if (!(r.to === first.to || gives(p, first) || attacksD)) return null;
    return { ...base, motif: 'deflect', piece: squareName(r.from), guarded: [squareName(target)] };
  }
  if (r.to === first.to && p.board[r.from]?.type === 'general' && gives(q, second)) {
    return { ...base, motif: 'decoy', piece: squareName(r.from), guarded: [squareName(first.to)] };
  }
  return null;
}
const moves = legalMoves;

/** Is `m` from `q` a mate in one (the opponent has no legal move afterwards)? */
const mates = (q: Position, m: Move) => legalMoves(makeMove(q, m)).length === 0;

function mateMotif(p: Position, first: Move): Omit<Tactic, 'accepted'> | null {
  const a = makeMove(p, first);
  const replies = legalMoves(a);
  if (!replies.length) return null;
  // the opponent's best defence: the reply leaving the fewest mating answers (the combination judge)
  const scored = replies.map((r) => ({ r, n: forcedWinMoves(makeMove(a, r), 1).length }));
  const fewest = Math.min(...scored.map((x) => x.n));
  const r = scored.find((x) => x.n === fewest)!.r;
  const q = makeMove(a, r);
  const second = legalMoves(q).find((m) => mates(q, m));
  if (!second) return null;
  const base = { goal: 'checkmate' as const, first: key(first), reply: key(r), second: key(second) };
  // the first move must be a sacrifice: the moved piece can be taken, or it captures a defended piece
  const capt = p.board[first.to];
  const sacrifice = replies.some((x) => x.to === first.to);
  if (!sacrifice) return null;
  if (capt && capt.color !== p.turn && capt.type !== 'general') {
    // remove the defender: with the captured piece gone (same side to move), a mate in one exists
    const board = p.board.slice();
    board[first.to] = null;
    const without = { ...p, board };
    if (!isGeneralAttacked(board, opposite(p.turn)) && hasForcedWin(without, 1) && !hasForcedWin(p, 1))
      return { ...base, motif: 'remove', piece: squareName(first.to), guarded: [squareName(second.to)] };
  }
  if (r.to === first.to && p.board[r.from]?.type === 'general') {
    return { ...base, motif: 'decoy', piece: squareName(r.from), guarded: [squareName(first.to)] };
  }
  if (r.to === first.to && p.board[r.from] && p.board[r.from]!.type !== 'general') {
    // the reply's piece took the offered piece. Deflection: it guarded the mating point before. Decoy: on its new point it
    // blocks its own General (with that piece gone, the final move is not mate).
    const guardedBefore = legalMoves(flip({ ...p, board: withPiece(p, second.to) })).some((x) => x.from === r.from && x.to === second.to);
    if (guardedBefore) return { ...base, motif: 'deflect', piece: squareName(r.from), guarded: [squareName(second.to)] };
    const board = q.board.slice();
    board[r.to] = null;
    const qq = { ...q, board };
    const m2 = legalMoves(qq).find((x) => key(x) === key(second));
    if (m2 && !mates(qq, m2)) return { ...base, motif: 'decoy', piece: squareName(r.from), guarded: [squareName(first.to)] };
  }
  return null;
}

/** `p`'s board with a mover's Soldier placed on `s` (a probe: which opponent pieces could capture there). */
function withPiece(p: Position, s: number) {
  const board = p.board.slice();
  board[s] = { color: p.turn, type: 'soldier' };
  return board;
}

export interface Unsound {
  /** The tempting sacrifice with check (loses ≥ 2 at 4 and 6 plies). */
  sacrifice: string;
  /** The opponent's threat if the mover passed (≥ 2 at 4 plies), or 'mate'. */
  threat: string;
}

/**
 * A "the sacrifice fails" position: the mover is not in check, has no move winning ≥ 2 at 4 plies and no mate in 2, the
 * opponent threatens to win ≥ 2 (or mate) if the mover passed, and the mover has a checking move that offers a piece and
 * loses ≥ 2 at 4 plies. The complete table and its depth-6 classes are computed by the caller (scripts/generate-i04.ts).
 */
export function unsound(p: Position): Unsound | null {
  if (isGeneralAttacked(p.board, p.turn)) return null;
  if (hasForcedWin(p, 1) || hasForcedWin(p, 2)) return null;
  const ms = legalMoves(p);
  if (ms.some((m) => gain(p, m, 2) >= 2)) return null;
  const opp = flip(p);
  if (isGeneralAttacked(opp.board, opp.turn)) return null;
  let threat: string | null = null;
  if (hasForcedWin(opp, 1)) threat = 'mate';
  else {
    const t = legalMoves(opp).find((m) => gain(opp, m, 4) >= 2);
    if (t) threat = key(t);
  }
  if (!threat) return null;
  const sacs = ms.filter((m) => gives(p, m) && legalMoves(makeMove(p, m)).some((r) => r.to === m.to) && gain(p, m, 4) <= -2);
  if (!sacs.length) return null;
  if (ms.some((m) => gain(p, m, 4) >= 2)) return null;
  return { sacrifice: key(sacs[0]), threat };
}
