// TEST-ONLY / dev-time (never imported by app code): seeded positions and classifiers of unit i07 (S3.6.c, tactical defence, exchanges and
// counter-threats). Every generated position of i07 is a pure function of its seed (`sample`): the learner is to move and the opponent
// threatens something. `threatOf` names the threat, `factsOf` gives every legal move its class (the rule of i06, `rowOf`) and says whether it
// stops the threat and what it threatens itself, `wayOf` says how an accepted move works, `fasterOf` describes a faster attack of the learner.
// scripts/generate-i07.ts searches seeds and re-proves the items of docs/curriculum-upgrade/i07-plan.md.
import { placementProblems } from './legality';
import { swapColours } from './normalize';
import {
  forcedWinMoves,
  hasForcedWin,
  isGeneralAttacked,
  legalMoves,
  makeMove,
  positionFromPieces,
  pseudoLegalTargets,
  squareName,
  type Move,
  type PieceType,
  type Position,
} from '../engine';
import { searchAtLeast } from './proof-search';
import { bal, flip, gives, key, mv, value } from './i04-patterns';
import { lasts, matesIn1, methodOf, noOwnWin, ROW_NODES, rowsOf, sample as sampleI06, samplePosition as sampleI06Position, TABLE_NODES, type Method, type Profile as I06Profile, type Row } from './i06-patterns';

export const GENERATOR_VERSION = '1';

// ---------- The threat ----------

/**
 * What the opponent threatens when the learner (to move, not in check) does nothing:
 * - `mate1`: exactly one move mates at once; `mate2`: exactly one first move forces mate in two;
 * - `capture`: every move that wins ≥ 2 points within 4 plies takes the SAME piece of the learner;
 * - `fork`: every such move takes a piece, and two or more pieces are hit.
 */
export interface Threat {
  kind: 'mate1' | 'mate2' | 'capture' | 'fork';
  /** The threatened moves of the opponent (one for a mate). */
  moves: string[];
  /** The learner's pieces they take (none for a mate). */
  targets: string[];
}

/** Does the side to move of `q` get ≥ `g` points above `base` (its own balance to compare with) by `m` within `plies`? Null: node limit. */
function wins(q: Position, m: Move, base: number, plies: number, g: number): boolean | null {
  const r = searchAtLeast(makeMove(q, m), -(base + g) + 0.25, { depth: plies - 1, maxNodes: ROW_NODES });
  return r.complete ? !r.value : null;
}

/** The opponent's one clear threat, or null when there is none, several mating moves, or a win that takes nothing at once. */
export function threatOf(p: Position): Threat | null {
  if (isGeneralAttacked(p.board, p.turn)) return null;
  const o = flip(p);
  const ones = matesIn1(o);
  if (ones.length) return ones.length === 1 && ones[0].check ? { kind: 'mate1', moves: [ones[0].move], targets: [] } : null;
  if (hasForcedWin(o, 2)) {
    const first = forcedWinMoves(o, 2);
    return first.length === 1 ? { kind: 'mate2', moves: [key(first[0])], targets: [] } : null;
  }
  const some = searchAtLeast(o, bal(o) + 2, { depth: 4, maxNodes: ROW_NODES });
  if (!some.complete || !some.value) return null;
  const moves: Move[] = [];
  for (const m of legalMoves(o)) {
    const w = wins(o, m, bal(o), 4, 2);
    if (w === null || (w && !p.board[m.to])) return null;
    if (w) moves.push(m);
  }
  const targets = [...new Set(moves.map((m) => squareName(m.to)))];
  return moves.length ? { kind: targets.length > 1 ? 'fork' : 'capture', moves: moves.map(key), targets } : null;
}

// ---------- The learner's moves ----------

export interface Fact extends Row {
  /** The threatened moves do not work any more (a check postpones a threat, so it counts as stopping it for one move). */
  stops: boolean;
  /** What the move itself does: it gives check, threatens mate on the next move, or threatens to win ≥ 2 points; null: none of these. */
  own: 'check' | 'mate' | 'gain' | null;
}

/** The threatened captures that are still legal after the learner's `m`, with the piece they hit still in place. */
const pending = (p: Position, m: Move, t: Threat) => {
  const q = makeMove(p, m);
  return legalMoves(q).filter((x) => t.moves.includes(key(x)) && (!t.targets.length || (q.board[x.to]?.color === p.turn && x.to !== m.to)));
};

/** `stops` and `own` of one row. */
export function factOf(p: Position, row: Row, t: Threat): Fact {
  const m = mv(p, row.move),
    q = makeMove(p, m);
  if (gives(p, m)) return { ...row, stops: true, own: 'check' };
  const stops =
    t.kind === 'mate1' ? row.mate !== 1 : t.kind === 'mate2' ? !row.mate : row.mate !== 1 && pending(p, m, t).every((x) => wins(q, x, -bal(p), 4, 2) === false);
  const again = flip(q);
  // the learner had no such win before the move (`noOwnWin`), so a win now is a new threat
  const own = matesIn1(again).length ? 'mate' : searchAtLeast(again, bal(again) + 2, { depth: 3, maxNodes: ROW_NODES }).value ? 'gain' : null;
  return { ...row, stops, own };
}

export interface Defence {
  threat: Threat;
  facts: Fact[];
  accepted: string[];
  nodes: number;
}

/** Is the mover of `m` less than 1 point below `base` after 5 plies, the move included, and not mated by force within 2? */
function keeps(n: Position, m: Move, base: number): boolean {
  const q = makeMove(n, m);
  if (hasForcedWin(q, 1) || hasForcedWin(q, 2)) return false;
  const r = searchAtLeast(q, 1 - base, { depth: 4, maxNodes: ROW_NODES });
  return r.complete && !r.value;
}
/**
 * Does the check `m` settle the matter? After every reply the learner has a move that gives NO check and keeps what the check kept, or a forced
 * mate within 2. A check that only another check can follow holds by checking for ever, and perpetual check loses.
 * Returns the quiet move after each reply, or null.
 */
export function settles(p: Position, m: Move): { reply: string; quiet: string }[] | null {
  const q = makeMove(p, m);
  const out: { reply: string; quiet: string }[] = [];
  for (const r of legalMoves(q)) {
    const n = makeMove(q, r);
    const quiet = hasForcedWin(n, 2) ? (forcedWinMoves(n, 1)[0] ?? forcedWinMoves(n, 2)[0]) : legalMoves(n).find((x) => !gives(n, x) && keeps(n, x, bal(p)));
    if (!quiet) return null;
    out.push({ reply: key(r), quiet: key(quiet) });
  }
  return out;
}

/**
 * The learner to move against one clear threat, without a win of its own; the complete table follows the rule of i06 (`rowOf`: gains count
 * from the position before the move), has no unclear row and at most a third of the moves accepted, its verdicts last at 8 plies, and every
 * accepted check settles the matter.
 */
export function factsOf(p: Position, maxNodes = TABLE_NODES): Defence | null {
  const threat = threatOf(p);
  if (!threat || !noOwnWin(p)) return null;
  const t = rowsOf(p, true, maxNodes);
  const accepted = t?.rows.filter((r) => r.cls === 'target').map((r) => r.move) ?? [];
  if (!t || !accepted.length || !lasts(p, t.rows)) return null;
  if (accepted.some((k) => gives(p, mv(p, k)) && !settles(p, mv(p, k)))) return null;
  return { threat, facts: t.rows.map((r) => factOf(p, r, threat)), accepted, nodes: t.nodes };
}

/** i07.m1, "any move that stops the threat is fine": the move stops the threat without a check, and loses all the same. */
export const isLate = (f: Fact) => f.cls === 'error' && f.stops && f.own !== 'check';
/** i07.m2, "a counter-attack always beats defence": the move makes a threat of its own, but the opponent's threat comes first. */
export const isSlow = (f: Fact) => f.cls === 'error' && !f.stops && (f.own === 'mate' || f.own === 'gain');
/** i07.m3, "any trade helps the defender": the move takes a piece worth at least as much as the piece that takes it, and loses all the same. */
export const isWrongTrade = (p: Position, f: Row) => {
  const m = mv(p, f.move);
  return f.cls === 'error' && !!p.board[m.to] && value(p, m.to) >= value(p, m.from) - 0.5;
};

/**
 * How a move meets the threat:
 * - `check`: it gives check first;
 * - `exchange` / `capture`: it takes a piece that takes part in the threat, which can / cannot be taken back;
 * - `counter`: the threatened capture is still possible, but then the learner mates or wins more somewhere else;
 * - `guard`: the threatened capture is still possible, but the piece is protected now;
 * - `away`: the attacked piece has moved; `block`: the threatened capture is no longer possible for another reason;
 * - the methods of i06 (`methodOf`) for a threatened mate; null: none of these.
 */
export type Way = Method | 'counter' | 'away' | 'block';
export function wayOf(p: Position, m: Move, t: Threat): Way | null {
  if (t.kind === 'mate1' || t.kind === 'mate2') return methodOf(p, m, t.moves[0]);
  if (gives(p, m)) return 'check';
  const q = makeMove(p, m);
  if (t.moves.some((k) => k.slice(0, 2) === squareName(m.to))) return legalMoves(q).some((r) => r.to === m.to) ? 'exchange' : 'capture';
  const left = pending(p, m, t);
  if (!left.length) return t.targets.includes(squareName(m.from)) ? 'away' : 'block';
  return left.some((x) => counterOf(p, m, x)) ? 'counter' : 'guard';
}

/** After the learner's `m` and the threatened capture `x`: the answer elsewhere that mates or wins the material back, or null. */
export function counterOf(p: Position, m: Move, x: Move): { answer: string; kind: 'mate' | 'gain' } | null {
  const r = makeMove(makeMove(p, m), x);
  const mate = matesIn1(r)[0];
  if (mate) return { answer: mate.move, kind: 'mate' };
  // enough when the balance is at least what it was before the learner's move
  const even = legalMoves(r).filter((y) => r.board[y.to] && !searchAtLeast(makeMove(r, y), -bal(p) + 0.25, { depth: 3, maxNodes: ROW_NODES }).value);
  return !even.length || even.some((y) => y.to === x.to) ? null : { answer: key(even[0]), kind: 'gain' };
}

// ---------- The faster attack ----------

export interface Faster {
  /** The opponent's mating moves, had it the move. */
  threats: string[];
  first: string;
  reply: string;
  second: string;
  /** Legal replies to the first move, and the different mating moves after the best of them. */
  replies: number;
}

/**
 * The opponent threatens mate in one, but the learner mates first: exactly one first move forces mate in two (no mate in one), it gives check, and
 * every reply is mated by a checkmate. The stored reply leaves the fewest mating answers (the combination judge).
 */
export function fasterOf(p: Position): Faster | null {
  if (isGeneralAttacked(p.board, p.turn)) return null;
  const threats = matesIn1(flip(p));
  if (!threats.length || threats.some((m) => !m.check) || hasForcedWin(p, 1) || !hasForcedWin(p, 2)) return null;
  const first = forcedWinMoves(p, 2);
  if (first.length !== 1 || !gives(p, first[0])) return null;
  const a = makeMove(p, first[0]);
  const scored = legalMoves(a).map((r) => ({ r, w: matesIn1(makeMove(a, r)) }));
  if (scored.some((x) => !x.w.length || x.w.some((m) => !m.check))) return null;
  const fewest = Math.min(...scored.map((x) => x.w.length));
  const best = scored.find((x) => x.w.length === fewest)!;
  return { threats: threats.map((m) => m.move), first: key(first[0]), reply: key(best.r), second: best.w[0].move, replies: scored.length };
}

// ---------- Seeded positions ----------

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
const ALL = Array.from({ length: 90 }, (_, i) => sqn(i % 9, Math.floor(i / 9)));
const over = (s: string) => `${s[0]}${9 - Number(s[1])}`;
const ranks = (lo: number, hi: number) => ALL.filter((s) => Number(s[1]) >= lo && Number(s[1]) <= hi);
const GENERAL = ['e0', 'e0', 'e0', 'd0', 'f0', 'e1', 'd1', 'f1'];
const ADVISORS = [['d0', 'f0'], ['d0', 'e1'], ['f0', 'e1'], ['e1', 'd2'], ['e1', 'f2'], ['e1'], ['d0'], ['f0'], ['d2'], ['f2'], []];
const ELEPHANTS = [['c0', 'g0'], ['c0', 'e2'], ['g0', 'e2'], ['e2', 'g4'], ['e2', 'c4'], ['c0'], ['g0'], ['e2'], ['a2'], ['i2'], [], []];
const SOLDIERS = ['a3', 'c3', 'e3', 'g3', 'i3', 'a4', 'c4', 'e4', 'g4', 'i4'];
const POINTS: Readonly<Record<string, number>> = { r: 9, c: 4.5, n: 4, a: 2, b: 2, p: 1, k: 0 };

export type ArenaProfile = 'lean' | 'duel' | 'full';

/** Two armies of nearly equal material that both attack: 1–2 (`lean`), 2–3 (`duel`) or 3–4 (`full`) strong pieces a side. Red to move, or null. */
export function sampleArena(n: number, profile: ArenaProfile): Position | null {
  const rng = mulberry32(n * 2654435761 + { lean: 41, duel: 43, full: 47 }[profile] * 104729);
  const int = (k: number) => Math.floor(rng() * k);
  const pick = <T,>(xs: readonly T[]): T => xs[int(xs.length)];
  const pieces: Record<string, string> = {};
  const place = (letter: string, squares: readonly string[]) => {
    const free = squares.filter((s) => !pieces[s]);
    if (free.length) pieces[pick(free)] = letter;
  };
  const same = (s: string) => s;
  for (const [red, map] of [[false, over], [true, same]] as const) {
    const letter = (l: string) => (red ? l.toUpperCase() : l);
    pieces[map(pick(GENERAL))] = letter('k');
    for (const s of pick(ADVISORS)) if (!pieces[map(s)]) pieces[map(s)] = letter('a');
    for (const s of pick(ELEPHANTS)) if (!pieces[map(s)]) pieces[map(s)] = letter('b');
  }
  const total = (red: boolean) => Object.values(pieces).reduce((sum, l) => ((l === l.toUpperCase()) === red ? sum + POINTS[l.toLowerCase()] : sum), 0);
  // a strong piece stands in the enemy half (6 of 10), at home, or anywhere
  const strong = (letter: string, red: boolean) => {
    const zone = int(10) < 6 ? ranks(5, 9) : int(2) ? ranks(0, 4) : ALL;
    place(red ? letter : letter.toLowerCase(), red ? zone : zone.map(over));
  };
  const count = profile === 'lean' ? 1 + int(2) : profile === 'duel' ? 2 + int(2) : 3 + int(2);
  for (let i = 0; i < count; i++) for (const red of [true, false]) strong(pick(['R', 'N', 'C', 'R']), red);
  const soldiers = (red: boolean, k: number) => {
    for (let i = k; i > 0; i--) {
      const zone = int(10) < 6 ? SOLDIERS : ranks(5, 8);
      place(red ? 'P' : 'p', red ? zone : zone.map(over));
    }
  };
  soldiers(true, int(3) + (profile === 'full' ? 1 : 0));
  soldiers(false, int(3) + (profile === 'full' ? 1 : 0));
  for (let i = 0; i < 4; i++) {
    const diff = total(true) - total(false);
    if (Math.abs(diff) <= 2) break;
    strong(Math.abs(diff) >= 7 ? 'R' : pick(['N', 'C']), diff < 0);
  }
  if (Math.abs(total(true) - total(false)) > 3) return null;
  let pos: Position;
  try {
    pos = positionFromPieces(pieces, 'red');
  } catch {
    return null;
  }
  if (placementProblems(pos.board).length || isGeneralAttacked(pos.board, 'black') || isGeneralAttacked(pos.board, 'red')) return null;
  return legalMoves(pos).length < 8 || legalMoves(flip(pos)).length < 8 ? null : pos;
}

/** An attacking position of i06 (Red's pieces near the Black palace) in which a Black piece attacks two strong Red pieces at once. Red to move, or null. */
export function sampleFork(n: number, profile: I06Profile): Position | null {
  const p = sampleI06Position(n, profile);
  if (!p) return null;
  const rng = mulberry32(n * 40503 + 977);
  const int = (k: number) => Math.floor(rng() * k);
  const type: PieceType = (['horse', 'horse', 'chariot', 'cannon', 'soldier'] as const)[int(5)];
  const board = p.board.slice();
  // the forking piece replaces a Black piece of its type; without one it is added
  const own = board.flatMap((x, s) => (x?.color === 'black' && x.type === type ? [s] : []));
  if (own.length) board[own[int(own.length)]] = null;
  const forks = board.flatMap((x, s) => {
    if (x) return [];
    const b = board.slice();
    b[s] = { color: 'black', type };
    return pseudoLegalTargets(b, s).filter((y) => b[y]?.color === 'red' && value({ ...p, board: b }, y) >= 4).length >= 2 ? [s] : [];
  });
  if (!forks.length) return null;
  board[forks[int(forks.length)]] = { color: 'black', type };
  if (placementProblems(board).length || isGeneralAttacked(board, 'red') || isGeneralAttacked(board, 'black')) return null;
  const q: Position = { ...p, board };
  return Math.abs(bal(q)) <= 4 && legalMoves(q).length >= 8 ? q : null;
}

/**
 * A seed of i07 → the position, the learner to move, or null:
 * `arena:<n>:<lean|duel|full>[:black]`, `fork:<n>:<i06 profile>[:black]` or `i06:<seed of i06-patterns.ts>`; `black` = colour-swapped.
 */
export function sample(seed: string): Position | null {
  const [family, n, profile, ...mods] = seed.split(':');
  if (family === 'i06') return sampleI06(seed.slice(4));
  const p = family === 'arena' ? sampleArena(Number(n), profile as ArenaProfile) : sampleFork(Number(n), profile as I06Profile);
  return p && mods.includes('black') ? swapColours(p) : p;
}
