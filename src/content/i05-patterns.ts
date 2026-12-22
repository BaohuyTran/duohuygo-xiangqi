// TEST-ONLY / dev-time (never imported by app code): seeded positions and pattern classifiers of unit i05 (S3.6.a, Cannon
// mating patterns and their defence). Every generated position of i05 is a pure function of its seed:
// `sample("<n>:<profile>[:def|:after=<move>][:black]")` (Red attacks a Black palace; `def` = the defender to move instead, `after` = Red's check already played; `black` = the
// position colour-swapped, so the learner plays Black in an attack and Red in a defence). `patternOf` names the pattern of a
// finished checkmate from the board alone. scripts/generate-i05.ts searches seeds; the pilot-i05 tests re-create them.
import { placementProblems } from './legality';
import { swapColours } from './normalize';
import {
  isGeneralAttacked,
  legalMoves,
  makeMove,
  opposite,
  positionFromPieces,
  type Move,
  type Position,
} from '../engine';
import { flip, key, mv } from './i04-patterns';

export const GENERATOR_VERSION = '1';

export type Pattern = 'double' | 'smothered' | 'horse';
/** Position profiles: one per pattern, plus `mix` (no preferred pattern) and the fuller boards `<x>full` (transfer). */
export type Profile = 'dc' | 'sm' | 'hc' | 'mix' | 'dcfull' | 'smfull' | 'hcfull' | 'mixfull';

const file = (s: number) => s % 9;
const rank = (s: number) => Math.floor(s / 9);
const sqn = (f: number, r: number) => `${'abcdefghi'[f]}${r}`;

/** The points strictly between two points of one line, from `a` towards `b` ([] when adjacent, null when not on a line). */
export function between(a: number, b: number): number[] | null {
  if (a === b || (file(a) !== file(b) && rank(a) !== rank(b))) return null;
  const step = file(a) === file(b) ? (b > a ? 9 : -9) : b > a ? 1 : -1;
  const out: number[] = [];
  for (let s = a + step; s !== b; s += step) out.push(s);
  return out;
}

export const generalOf = (p: Position, color: 'red' | 'black') => p.board.findIndex((x) => x?.type === 'general' && x.color === color);

/** The palace neighbours of the General on `k` (the points it could step to, whatever stands there). */
export function palaceSteps(k: number): number[] {
  const low = rank(k) <= 2 ? 0 : 7;
  return [k - 9, k + 9, k - 1, k + 1].filter((s) => s >= 0 && s < 90 && file(s) >= 3 && file(s) <= 5 && rank(s) >= low && rank(s) <= low + 2 && Math.abs(file(s) - file(k)) <= 1);
}

export interface CannonCheck {
  cannon: number;
  screen: number;
}
/** Every Cannon of `color` that attacks the enemy General through exactly one piece, with that screen. */
export function cannonChecks(p: Position, color: 'red' | 'black'): CannonCheck[] {
  const k = generalOf(p, opposite(color));
  return p.board.flatMap((x, s) => {
    if (x?.type !== 'cannon' || x.color !== color) return [];
    const mid = between(s, k)?.filter((m) => p.board[m]);
    return mid?.length === 1 ? [{ cannon: s, screen: mid[0] }] : [];
  });
}

/**
 * The pattern of a finished checkmate (`p`: the mated side to move), or null when the mate is not one of the three:
 * - `double` (Trùng pháo): a Cannon checks and its screen is the attacker's other Cannon;
 * - `horse` (Mã hậu pháo): a Cannon checks, its screen is the attacker's Horse on the General's line. In the
 *   classic form (`classicHorse`; every generated item) one point lies between Horse and General, so the Horse takes the points
 *   beside the General; the legacy item u7l3#3 has two points between them;
 * - `smothered` (Muộn cung): a Cannon checks through the mated side's own piece and every point next to the General holds a
 *   piece of its own side.
 */
export function patternOf(p: Position): Pattern | null {
  if (legalMoves(p).length || !isGeneralAttacked(p.board, p.turn)) return null;
  const me = opposite(p.turn),
    k = generalOf(p, p.turn);
  const kinds = cannonChecks(p, me).map(({ screen }): Pattern | null => {
    const s = p.board[screen]!;
    if (s.color === me && s.type === 'cannon') return 'double';
    if (s.color === me && s.type === 'horse') return 'horse';
    if (s.color === p.turn && palaceSteps(k).every((x) => p.board[x]?.color === p.turn)) return 'smothered';
    return null;
  });
  return kinds.find((x) => x) ?? null;
}

/** Is the finished checkmate `p` a classic Horse-behind-Cannon: exactly one point between the screening Horse and the General? */
export const classicHorse = (p: Position) =>
  cannonChecks(p, opposite(p.turn)).some((c) => p.board[c.screen]!.type === 'horse' && p.board[c.screen]!.color !== p.turn && between(c.screen, generalOf(p, p.turn))!.length === 1);

/** The mating moves of the side to move, each with its pattern. */
export const matesIn1 = (p: Position): { move: string; pattern: Pattern | null }[] =>
  legalMoves(p).flatMap((m) => {
    const q = makeMove(p, m);
    return legalMoves(q).length ? [] : [{ move: key(m), pattern: patternOf(q) }];
  });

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

const ALL = Array.from({ length: 90 }, (_, i) => sqn(file(i), rank(i)));
const K_RED = ['d0', 'e0', 'f0', 'e0', 'd1', 'e1', 'f1'];
const K_BLACK = ['e9', 'e9', 'e9', 'd9', 'f9', 'e8', 'd8', 'f8'];
const A_RED = ['d0', 'f0', 'e1', 'd2', 'f2'];
const A_BLACK = ['d9', 'f9', 'e8', 'd7', 'f7'];
const B_RED = ['c0', 'g0', 'a2', 'e2', 'i2', 'c4', 'g4'];
const B_BLACK = ['c9', 'g9', 'a7', 'e7', 'i7', 'c5', 'g5'];
const P_RED = ['a3', 'c3', 'e3', 'g3', 'i3', 'a4', 'c4', 'e4', 'g4', 'i4', ...ALL.filter((s) => Number(s[1]) >= 5 && Number(s[1]) <= 8)];
const P_BLACK = ['a6', 'c6', 'e6', 'g6', 'i6', 'a5', 'c5', 'e5', 'g5', 'i5', ...ALL.filter((s) => Number(s[1]) <= 4 && Number(s[1]) >= 1)];

/** Red's attackers near a Black palace, built towards one pattern; Red to move. Null when the placement is not legal. */
export function samplePosition(n: number, profile: Profile): Position | null {
  const kind = profile.replace('full', '');
  const full = profile.endsWith('full');
  const salt = { dc: 11, sm: 23, hc: 37, mix: 53 }[kind]! + (full ? 1000 : 0);
  const rng = mulberry32(n * 2654435761 + salt * 7919);
  const int = (k: number) => Math.floor(rng() * k);
  const pick = <T,>(xs: readonly T[]): T => xs[int(xs.length)];
  const pieces: Record<string, string> = {};
  const place = (letter: string, squares: readonly string[]) => {
    const free = squares.filter((s) => !pieces[s]);
    if (free.length) pieces[pick(free)] = letter;
  };
  const bk = kind === 'sm' ? pick(['e9', 'e9', 'e9', 'd9', 'f9']) : pick(K_BLACK);
  pieces[bk] = 'k';
  place('K', K_RED);
  const kf = 'abcdefghi'.indexOf(bk[0]),
    kr = Number(bk[1]);
  const lines = ALL.filter((s) => s[0] === bk[0] || s[1] === bk[1]);
  const LOW = ALL.filter((s) => Number(s[1]) >= 1 && Number(s[1]) <= 7);
  if (kind === 'sm') {
    // the General boxed in: most of its palace steps hold its own pieces
    const steps = palaceSteps(kr * 9 + kf).map((s) => sqn(file(s), rank(s)));
    for (const s of steps) {
      if (int(8) === 0) continue;
      const options = [...(A_BLACK.includes(s) ? ['a', 'a', 'a'] : []), ...(B_BLACK.includes(s) ? ['b'] : []), 'n', 'r', 'c'];
      pieces[s] = pick(options);
    }
    place('C', ALL.filter((s) => Number(s[1]) >= 2));
    if (int(3) > 0) place('C', LOW);
  } else {
    for (let i = 1 + int(2); i > 0; i--) place('a', A_BLACK);
    if (kind === 'dc') {
      place('C', int(3) > 0 ? lines.filter((s) => Number(s[1]) >= 2) : LOW);
      place('C', LOW);
    } else if (kind === 'hc') {
      place('C', LOW);
      const spots = [[2, 0], [-2, 0], [0, -2], [1, -1], [-1, -1], [1, -2], [-1, -2], [2, -1], [-2, -1], [3, -1], [-3, -1], [2, -2], [-2, -2], [1, -4], [-1, -4], [2, -3], [-2, -3]]
        .map(([df, dr]) => [kf + df, kr + dr])
        .filter(([f, r]) => f >= 0 && f < 9 && r >= 0 && r < 10)
        .map(([f, r]) => sqn(f, r));
      place('N', spots);
    } else {
      place('C', LOW);
      place(pick(['C', 'N']), LOW);
    }
  }
  for (let i = int(3); i > 0; i--) place('b', B_BLACK);
  for (let i = int(full ? 3 : 2); i > 0; i--) place('A', A_RED);
  for (let i = int(full ? 3 : 2); i > 0; i--) place('B', B_RED);
  for (let i = (full ? 1 : 0) + int(3); i > 0; i--) place('p', P_BLACK);
  for (let i = (full ? 1 : 0) + int(2); i > 0; i--) place('P', P_RED);
  for (let i = int(2) + (full ? 1 : 0); i > 0; i--) place(pick(['R', 'N', 'R']), ALL.filter((s) => Number(s[1]) <= 8));
  for (let i = 1 + int(2) + (full ? 1 : 0); i > 0; i--) place(pick(['r', 'n', 'c', 'r', 'n']), ALL);
  let pos: Position;
  try {
    pos = positionFromPieces(pieces, 'red');
  } catch {
    return null;
  }
  if (placementProblems(pos.board).length || isGeneralAttacked(pos.board, 'black') || isGeneralAttacked(pos.board, 'red')) return null;
  if (legalMoves(pos).length < 6 || legalMoves(flip(pos)).length < 4) return null;
  return pos;
}

/** `"<n>:<profile>[:def|:after=<move>][:black]"` → the position, the learner to move (`after`: Red's move is played first). */
export function sample(seed: string): Position | null {
  const [n, profile, ...mods] = seed.split(':');
  let p = samplePosition(Number(n), profile as Profile);
  if (!p) return null;
  if (mods.includes('def')) p = flip(p);
  const played = mods.find((m) => m.startsWith('after='))?.slice(6);
  if (played) p = makeMove(p, mv(p, played));
  return mods.includes('black') ? swapColours(p) : p;
}

/**
 * i05.m2: after the defender's move `m` the opponent mates in one with a Cannon whose screen is the piece just moved
 * (the block supplied the screen). Returns the mating move, or null.
 */
export function blockBecomesScreen(p: Position, m: Move): string | null {
  const q = makeMove(p, m);
  if (p.board[m.from]?.type === 'general') return null;
  for (const a of legalMoves(q)) {
    const z = makeMove(q, a);
    if (a.to === m.to || legalMoves(z).length) continue;
    if (cannonChecks(z, q.turn).some((c) => c.screen === m.to)) return key(a);
  }
  return null;
}

/** i05.m1: `m` puts a Cannon on the enemy General's line with no piece between them, so it gives no check. */
export function openLineNoCheck(p: Position, m: Move): boolean {
  if (p.board[m.from]?.type !== 'cannon') return false;
  const q = makeMove(p, m);
  const mid = between(m.to, generalOf(q, q.turn));
  return !!mid && mid.every((s) => !q.board[s]) && !isGeneralAttacked(q.board, q.turn);
}

/**
 * How a move of the defender deals with the threatened mates of `p` (first match):
 * - `check`: it gives check, which the opponent must answer first;
 * - `capture`: it takes a piece, and a threatened mating move is no longer possible;
 * - `stop`: a threatened mating move is no longer possible (the way or the point is closed);
 * - `guard`: when the mating piece arrives, it can be captured;
 * - `exit`: when the mating move comes, the General has a point to step to;
 * - `block`: when the mating move comes, another piece can answer it (a block, or the screen leaves);
 * - null: a threatened mate still works.
 */
export type Method = 'check' | 'capture' | 'stop' | 'guard' | 'exit' | 'block';
export function methodOf(p: Position, m: Move): Method | null {
  const q = makeMove(p, m);
  if (matesIn1(q).length) return null;
  if (isGeneralAttacked(q.board, q.turn)) return 'check';
  const answers = matesIn1(flip(p)).map(({ move }): Method => {
    const a = legalMoves(q).find((x) => key(x) === move);
    if (!a) return p.board[m.to] ? 'capture' : 'stop';
    const z = makeMove(q, a);
    const replies = legalMoves(z);
    if (replies.some((r) => r.to === a.to)) return 'guard';
    return replies.some((r) => z.board[r.from]?.type === 'general') ? 'exit' : 'block';
  });
  return answers[0] ?? null;
}
