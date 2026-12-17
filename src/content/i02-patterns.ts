// TEST-ONLY / dev-time (never imported by app code): the seeded position samplers of unit i02 (S3.5.b, forks and pins).
// Every "pattern" position of i02 is a pure function of its seed: `samplePosition(seed)` (Red to move, a sparse but plausible
// random position, as scripts/generate-puzzles.ts), `sampleFork(seed, piece)` (a constructed fork), `sampleTrap(seed)` (a constructed contrast: a real
// fork next to a fork that is captured with check), `samplePin(seed, kind)` (a constructed pin on a file) and `samplePinThreat(seed)`
// (a constructed pin defence: Red's piece is pinned on a file and a Black Chariot is one move from attacking it). The search for
// seeds that make a fork / pin win lives in scripts/generate-i02.ts; src/content/pilot-i02.test.ts re-creates the positions
// from the seeds recorded in the items' `source` and proves the patterns with the engine. A Black item is the same pattern
// colour-swapped (`swapColours`); its seed is written "<n>:black".
import { placementProblems } from './legality';
import { legalTargetsOf } from '../analysis/features';
import { isGeneralAttacked, legalMoves, positionFromPieces, pseudoLegalTargets, squareName, type Position } from '../engine';

export const GENERATOR_VERSION = '1';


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

const sq = (file: number, rank: number) => `${'abcdefghi'[file]}${rank}`;
const mirror = (name: string) => `${name[0]}${9 - Number(name[1])}`;
const RED = {
  general: ['d0', 'e0', 'f0', 'd1', 'e1', 'f1', 'd2', 'e2', 'f2'],
  advisor: ['d0', 'f0', 'e1', 'd2', 'f2'],
  elephant: ['c0', 'g0', 'a2', 'e2', 'i2', 'c4', 'g4'],
  soldier: [...Array.from({ length: 9 * 5 }, (_, i) => sq(i % 9, 5 + Math.floor(i / 9))), 'a3', 'c3', 'e3', 'g3', 'i3', 'a4', 'c4', 'e4', 'g4', 'i4'],
  any: Array.from({ length: 90 }, (_, i) => sq(i % 9, Math.floor(i / 9))),
};
const BLACK = { general: RED.general.map(mirror), advisor: RED.advisor.map(mirror), elephant: RED.elephant.map(mirror), soldier: RED.soldier.map(mirror) };
const ATTACK_ZONE = RED.any.filter((n) => Number(n[1]) >= 3);

/** The position of `seed`, Red to move, or null when the placement is not a legal, quiet starting position. */
export function samplePosition(seed: number): Position | null {
  const rng = mulberry32(seed);
  const int = (n: number) => Math.floor(rng() * n);
  const pick = <T,>(xs: readonly T[]): T => xs[int(xs.length)];
  const pieces: Record<string, string> = {};
  const place = (letter: string, squares: readonly string[]) => {
    for (let tries = 0; tries < 20; tries++) {
      const s = pick(squares);
      if (!pieces[s]) {
        pieces[s] = letter;
        return;
      }
    }
  };
  place('k', BLACK.general);
  place('K', RED.general);
  for (let i = int(3); i > 0; i--) place('a', BLACK.advisor);
  for (let i = int(3); i > 0; i--) place('b', BLACK.elephant);
  for (let i = int(3); i > 0; i--) place('p', BLACK.soldier);
  for (let i = 2 + int(3); i > 0; i--) place(pick(['r', 'n', 'c', 'n', 'c']), RED.any);
  for (let i = int(3); i > 0; i--) place('A', RED.advisor);
  for (let i = int(3); i > 0; i--) place('B', RED.elephant);
  for (let i = int(2); i > 0; i--) place('P', RED.soldier);
  for (let i = 1 + int(3); i > 0; i--) {
    const letter = pick(['R', 'N', 'C', 'P', 'R', 'N', 'C']);
    place(letter, letter === 'P' ? RED.soldier.slice(0, 45) : ATTACK_ZONE);
  }
  let pos: Position;
  try {
    pos = positionFromPieces(pieces, 'red');
  } catch {
    return null;
  }
  if (placementProblems(pos.board).length > 0) return null;
  if (isGeneralAttacked(pos.board, 'black') || isGeneralAttacked(pos.board, 'red')) return null;
  if (legalMoves(pos).length < 8 || legalMoves({ ...pos, turn: 'black' }).length < 4) return null;
  return pos;
}

export type PinKind = 'chariot' | 'general' | 'cannon';

/**
 * A constructed pin on a file (the pattern of `i02l2`), Red to move; the pinned piece is Red's. `chariot`: one Red piece
 * stands between Red's General and a Black Chariot; `general`: it stands alone between the two Generals; `cannon`: TWO Red
 * pieces stand between the General and a Black Cannon, so moving either off the file leaves one screen. The pinned piece
 * (named by its square) is the Chariot / Horse / Cannon / Soldier chosen by the seed; the rest of the board is seeded
 * random filler. Returns null when the placement is not legal or the pin does not hold.
 */
export function samplePin(seed: number, kind: PinKind, pinnedType?: string): { pos: Position; pinned: string; other?: string } | null {
  const rng = mulberry32(seed * 7919 + 17);
  const int = (n: number) => Math.floor(rng() * n);
  const pick = <T,>(xs: readonly T[]): T => xs[int(xs.length)];
  const pieces: Record<string, string> = {};
  const gf = 3 + int(3);
  const gr = int(3);
  pieces[sq(gf, gr)] = 'K';
  const letter = pinnedType ?? (kind === 'general' ? pick(['C', 'N', 'C']) : pick(['R', 'N', 'C', 'R', 'N']));
  const xr = gr + 1 + int(3);
  pieces[sq(gf, xr)] = letter;
  let other: string | undefined;
  let top = xr;
  if (kind === 'cannon') {
    const yr = xr + 1 + int(2);
    pieces[sq(gf, yr)] = pick(['N', 'R', 'P', 'N']);
    other = sq(gf, yr);
    top = yr;
  }
  if (kind === 'general') {
    const br = 7 + int(3);
    if (br <= top) return null;
    pieces[sq(gf, br)] = 'k';
  } else {
    const pr = top + 1 + int(Math.max(1, 9 - top));
    if (pr > 9) return null;
    pieces[sq(gf, pr)] = kind === 'chariot' ? 'r' : 'c';
    const bf = 3 + int(3);
    const br = 7 + int(3);
    if (!pieces[sq(bf, br)] && bf !== gf) pieces[sq(bf, br)] = 'k';
    else return null;
  }
  const place = (l: string, squares: readonly string[], avoidFile = true) => {
    for (let t = 0; t < 20; t++) {
      const s = pick(squares);
      if (pieces[s] || (avoidFile && s[0] === 'abcdefghi'[gf])) continue;
      pieces[s] = l;
      return;
    }
  };
  for (let i = int(3); i > 0; i--) place('a', BLACK.advisor);
  for (let i = int(3); i > 0; i--) place('b', BLACK.elephant);
  for (let i = int(3); i > 0; i--) place('p', BLACK.soldier);
  for (let i = int(3); i > 0; i--) place('A', RED.advisor);
  for (let i = int(3); i > 0; i--) place('B', RED.elephant);
  for (let i = 1 + int(3); i > 0; i--) place(pick(['r', 'n', 'c', 'R', 'N', 'C']), RED.any);
  let pos: Position;
  try {
    pos = positionFromPieces(pieces, 'red');
  } catch {
    return null;
  }
  if (placementProblems(pos.board).length > 0) return null;
  if (isGeneralAttacked(pos.board, 'black') || isGeneralAttacked(pos.board, 'red')) return null;
  if (legalMoves(pos).length < 8 || legalMoves({ ...pos, turn: 'black' }).length < 4) return null;
  const pinned = sq(gf, xr);
  const s = pos.board.findIndex((_, i) => squareName(i) === pinned);
  if (legalTargetsOf(pos.board, s).length >= pseudoLegalTargets(pos.board, s).length) return null;
  if (other) {
    const o = pos.board.findIndex((_, i) => squareName(i) === other);
    if (legalTargetsOf(pos.board, o).length >= pseudoLegalTargets(pos.board, o).length) return null;
  }
  return { pos, pinned, other };
}


export type ForkPiece = 'horse' | 'chariot' | 'soldier';

/**
 * A constructed fork (the pattern of `i02l1`), Red to move: the forker stands on an origin from which one move reaches the fork
 * point, two Black pieces (a Chariot, Horse or Cannon each) stand on points the forker attacks from there, and the rest of the
 * board is seeded random filler. The caller keeps a seed only when the engine proves the fork wins (scripts/generate-i02.ts
 * `forksOf`); this function returns the first move it was built around, `origin-forkpoint`.
 */
export function sampleFork(seed: number, piece: ForkPiece): { pos: Position; first: string } | null {
  const rng = mulberry32(seed * 104729 + 31);
  const int = (n: number) => Math.floor(rng() * n);
  const pick = <T,>(xs: readonly T[]): T => xs[int(xs.length)];
  const pieces: Record<string, string> = {};
  const free = (s: string) => !pieces[s];
  const kingR = pick(RED.general);
  const kingB = pick(BLACK.general);
  pieces[kingR] = 'K';
  pieces[kingB] = 'k';
  const letter = { horse: 'N', chariot: 'R', soldier: 'P' }[piece];
  const onBoard = (f: number, r: number) => f >= 0 && f < 9 && r >= 0 && r < 10;
  // the fork point F (Black's half or the river bank) and the origin O of the forker
  const F = sq(int(9), piece === 'soldier' ? 5 + int(4) : 4 + int(5));
  if (!free(F)) return null;
  let O: string;
  const [ff, fr] = [FILES_IDX(F), Number(F[1])];
  if (piece === 'soldier') {
    O = pick([sq(ff, fr - 1), sq(ff - 1, fr), sq(ff + 1, fr)].filter((s) => /^[a-i][0-9]$/.test(s) && Number(s[1]) >= 5));
    if (!O) return null;
  } else if (piece === 'chariot') {
    O = pick([sq(ff, int(10)), sq(int(9), fr)]);
  } else {
    const jumps = [[1, 2], [-1, 2], [1, -2], [-1, -2], [2, 1], [2, -1], [-2, 1], [-2, -1]];
    const [df, dr] = pick(jumps);
    if (!onBoard(ff + df, fr + dr)) return null;
    O = sq(ff + df, fr + dr);
  }
  if (O === F || !free(O) || O === kingR || O === kingB) return null;
  pieces[O] = letter;
  // the squares the forker attacks from F (on a board with only the forker and the Generals)
  const probe = positionFromPieces({ [kingR]: 'K', [kingB]: 'k', [F]: letter }, 'red');
  const fs = probe.board.findIndex((_, i) => squareName(i) === F);
  const attackable = pseudoLegalTargets(probe.board, fs).map(squareName).filter((s) => free(s) && s !== O && !RED.general.includes(s) && !BLACK.general.includes(s));
  if (attackable.length < 2) return null;
  const targetLetters = ['r', 'n', 'c', 'n', 'c', 'r'];
  const t1 = pick(attackable);
  const t2 = pick(attackable.filter((s) => s !== t1 && (piece === 'chariot' ? s[0] !== t1[0] && s[1] !== t1[1] || (s[0] === t1[0]) !== (s[1] === t1[1]) : true)));
  if (!t2) return null;
  pieces[t1] = pick(targetLetters);
  pieces[t2] = pick(targetLetters);
  const place = (l: string, squares: readonly string[]) => {
    for (let t = 0; t < 20; t++) {
      const s = pick(squares);
      if (free(s)) {
        pieces[s] = l;
        return;
      }
    }
  };
  for (let i = int(3); i > 0; i--) place('a', BLACK.advisor);
  for (let i = int(3); i > 0; i--) place('b', BLACK.elephant);
  for (let i = int(3); i > 0; i--) place('p', BLACK.soldier);
  for (let i = int(3); i > 0; i--) place('A', RED.advisor);
  for (let i = int(3); i > 0; i--) place('B', RED.elephant);
  for (let i = int(3); i > 0; i--) place('P', RED.soldier);
  let pos: Position;
  try {
    pos = positionFromPieces(pieces, 'red');
  } catch {
    return null;
  }
  if (placementProblems(pos.board).length > 0) return null;
  if (isGeneralAttacked(pos.board, 'black') || isGeneralAttacked(pos.board, 'red')) return null;
  if (legalMoves(pos).length < 8 || legalMoves({ ...pos, turn: 'black' }).length < 4) return null;
  return { pos, first: `${O}-${F}` };
}
const FILES_IDX = (s: string) => 'abcdefghi'.indexOf(s[0]);

/**
 * A constructed contrast position (`i02.m1`, Red to move): a Red Horse has a real fork (two Black pieces, the Horse cannot be
 * captured), and a Red Chariot can step to a point one Horse move from Red's General, attacking two Black pieces at once, but a
 * Black Horse takes it there WITH CHECK (it then attacks the General: the leg point is empty). Returns the real first move and the
 * trap move; the caller keeps a seed when the engine proves both (scripts/generate-i02.ts `trap`).
 */
export function sampleTrap(seed: number): { pos: Position; real: string; trap: string } | null {
  const rng = mulberry32(seed * 15485863 + 7);
  const int = (n: number) => Math.floor(rng() * n);
  const pick = <T,>(xs: readonly T[]): T => xs[int(xs.length)];
  const pieces: Record<string, string> = {};
  const free = (s: string) => !pieces[s];
  const inB = (f: number) => f >= 0 && f <= 8;
  const gS = pick(['d0', 'e0', 'f0']);
  pieces[gS] = 'K';
  const gf = FILES_IDX(gS);
  // the trap point F is one Horse move from the General (the leg point stays empty); a Black Horse C stands one Horse move from F
  const ff = gf + pick([-1, 1]);
  if (!inB(ff)) return null;
  const F = sq(ff, 2);
  const [cdf, cdr] = pick([[1, 2], [-1, 2], [1, -2], [-1, -2], [2, 1], [2, -1], [-2, 1], [-2, -1]]);
  const [cf, cr] = [ff + cdf, 2 + cdr];
  if (!inB(cf) || cr < 0 || cr > 9) return null;
  const C = sq(cf, cr);
  if (!free(C) || C === F) return null;
  pieces[C] = 'n';
  // the Red Chariot O reaches F along F's rank or file; two Black pieces stand on the lines it attacks from F
  const t = () => pick(['r', 'n', 'c']);
  let O: string;
  if (int(2) === 0) {
    const side = pick([-1, 1]);
    const [fo, ft] = [ff + side * (2 + int(2)), ff - side * (2 + int(2))];
    if (!inB(fo) || !inB(ft)) return null;
    O = sq(fo, 2);
    const T1 = sq(ft, 2);
    const T2 = sq(ff, 4 + int(5));
    if (!free(O) || !free(T1) || !free(T2)) return null;
    pieces[O] = 'R';
    pieces[T1] = t();
    pieces[T2] = t();
  } else {
    O = sq(ff, 3 + int(2));
    const [fl, fr2] = [ff - (2 + int(2)), ff + (2 + int(2))];
    if (!inB(fl) || !inB(fr2)) return null;
    const [T1, T2] = [sq(fl, 2), sq(fr2, 2)];
    if (!free(O) || !free(T1) || !free(T2)) return null;
    pieces[O] = 'R';
    pieces[T1] = t();
    pieces[T2] = t();
  }
  const bk = pick(BLACK.general);
  if (!free(bk)) return null;
  pieces[bk] = 'k';
  // the real fork: a Red Horse jumps to a point attacking two Black pieces (same construction as sampleFork)
  const F2 = sq(int(9), 4 + int(5));
  if (!free(F2)) return null;
  const [f2f, f2r] = [FILES_IDX(F2), Number(F2[1])];
  const [df, dr] = pick([[1, 2], [-1, 2], [1, -2], [-1, -2], [2, 1], [2, -1], [-2, 1], [-2, -1]]);
  if (f2f + df < 0 || f2f + df > 8 || f2r + dr < 0 || f2r + dr > 9) return null;
  const O2 = sq(f2f + df, f2r + dr);
  if (!free(O2) || O2 === F2) return null;
  const probe = positionFromPieces({ [gS]: 'K', [bk]: 'k', [F2]: 'N' }, 'red');
  const fs = probe.board.findIndex((_, i) => squareName(i) === F2);
  const attackable = pseudoLegalTargets(probe.board, fs).map(squareName).filter((s) => free(s) && s !== O2 && s !== F && !RED.general.includes(s) && !BLACK.general.includes(s));
  if (attackable.length < 2) return null;
  const t1 = pick(attackable);
  const t2 = pick(attackable.filter((s) => s !== t1));
  if (!t2) return null;
  pieces[O2] = 'N';
  pieces[t1] = pick(['r', 'n', 'c']);
  pieces[t2] = pick(['r', 'n', 'c']);
  const place = (l: string, squares: readonly string[]) => {
    for (let t = 0; t < 20; t++) {
      const s = pick(squares);
      if (free(s)) {
        pieces[s] = l;
        return;
      }
    }
  };
  for (let i = int(3); i > 0; i--) place('a', BLACK.advisor);
  for (let i = int(3); i > 0; i--) place('b', BLACK.elephant);
  for (let i = int(2); i > 0; i--) place('A', RED.advisor);
  for (let i = int(2); i > 0; i--) place('B', RED.elephant);
  let pos: Position;
  try {
    pos = positionFromPieces(pieces, 'red');
  } catch {
    return null;
  }
  if (placementProblems(pos.board).length > 0) return null;
  if (isGeneralAttacked(pos.board, 'black') || isGeneralAttacked(pos.board, 'red')) return null;
  if (legalMoves(pos).length < 8 || legalMoves({ ...pos, turn: 'black' }).length < 4) return null;
  return { pos, real: `${O2}-${F2}`, trap: `${O}-${F}` };
}



/**
 * A constructed pin defence (the pattern of `i02l3-08`), Red to move: one Red piece (Chariot, Cannon or Horse) stands on the General's
 * file between the General and a Black Chariot, so it is pinned; a second Black Chariot stands one move from a point on the pinned piece's
 * rank from which it attacks it (the pinned piece cannot step off the file), and the rest is seeded filler. The caller keeps a seed
 * only when the engine proves the defence (scripts/generate-i02.ts `pindef`). Returns the pinned point and the threatening first move.
 */
export function samplePinThreat(seed: number): { pos: Position; pinned: string; threat: string } | null {
  const rng = mulberry32(seed * 6700417 + 91);
  const int = (n: number) => Math.floor(rng() * n);
  const pick = <T,>(xs: readonly T[]): T => xs[int(xs.length)];
  const pieces: Record<string, string> = {};
  const free = (s: string) => !pieces[s];
  const gf = 3 + int(3);
  const gr = int(3);
  pieces[sq(gf, gr)] = 'K';
  const xr = gr + 1 + int(3);
  const X = pick(['N', 'R', 'C', 'N']);
  pieces[sq(gf, xr)] = X;
  // the pinning Chariot on the same file, behind the pinned piece (clear line)
  const pr = xr + 2 + int(Math.max(1, 8 - xr));
  if (pr > 9) return null;
  pieces[sq(gf, pr)] = 'r';
  // the Black General (not on the pinned file)
  const bf = pick([3, 4, 5].filter((f) => f !== gf));
  pieces[sq(bf, pick([7, 8, 9]))] = 'k';
  // the threatening Chariot: on a file tf away from gf, on a rank ≠ xr; one move along its file reaches (tf, xr); the rank to X is clear
  const tf = pick(Array.from({ length: 9 }, (_, i) => i).filter((f) => f !== gf && Math.abs(f - gf) >= 2));
  const tr = pick(Array.from({ length: 10 }, (_, i) => i).filter((r) => r !== xr && Math.abs(r - xr) >= 2));
  if (!free(sq(tf, tr)) || !free(sq(tf, xr))) return null;
  pieces[sq(tf, tr)] = 'r';
  const place = (l: string, squares: readonly string[]) => {
    for (let t = 0; t < 20; t++) {
      const s = pick(squares);
      if (free(s) && s[0] !== 'abcdefghi'[gf]) {
        pieces[s] = l;
        return;
      }
    }
  };
  for (let i = int(3); i > 0; i--) place('a', BLACK.advisor);
  for (let i = int(3); i > 0; i--) place('b', BLACK.elephant);
  for (let i = int(3); i > 0; i--) place('p', BLACK.soldier);
  for (let i = int(3); i > 0; i--) place('A', RED.advisor);
  for (let i = int(3); i > 0; i--) place('B', RED.elephant);
  for (let i = int(3); i > 0; i--) place(pick(['R', 'N', 'C', 'P']), RED.any);
  let pos: Position;
  try {
    pos = positionFromPieces(pieces, 'red');
  } catch {
    return null;
  }
  if (placementProblems(pos.board).length > 0) return null;
  if (isGeneralAttacked(pos.board, 'black') || isGeneralAttacked(pos.board, 'red')) return null;
  if (legalMoves(pos).length < 12 || legalMoves({ ...pos, turn: 'black' }).length < 4) return null;
  const pinned = sq(gf, xr);
  const s = pos.board.findIndex((_, i) => squareName(i) === pinned);
  if (legalTargetsOf(pos.board, s).length >= pseudoLegalTargets(pos.board, s).length) return null;
  return { pos, pinned, threat: `${sq(tf, tr)}-${sq(tf, xr)}` };
}
