// Dev-time search of the "pattern" positions of unit i02 (S3.5.b, forks and pins). Every position is a pure
// function of its seed (src/content/i02-patterns.ts `samplePosition(seed)`: a sparse but plausible position with Red to
// move, built from the seeded random placement of scripts/generate-puzzles.ts; `samplePin` for the pins). A seed is KEPT only when the engine proves the profile:
//   fork      Red has a quiet (non-capture) move after which the moved piece attacks two things at once (two enemy
//             pieces, or a check and a piece) and which wins at least 2 points against every defence (the combination
//             search: move + 3 plies + capture quiescence), while no capture wins that much at depth 2 and the fork
//             itself does not win at depth 2 (the gain comes after the reply);
//   fakefork  Red has a move that looks like a fork (two attacked things) but loses material, because the forker
//             can be captured (the contrast of `i02.m1`);
//   pinwin    Red has a quiet move that wins ≥ 2 points, no capture wins 2 at depth 2, and after it an enemy piece that is
//             pinned is legally attacked.
// A Black item is the same pattern colour-swapped (ranks flipped, colours exchanged); its seed is written "<n>:black".
// Output: one JSON line per kept seed on stdout (FEN with Red to move, the moves, the pieces). Dev-time only.
//
// Run: npx tsx scripts/generate-i02.ts <fork|fakefork|pinwin> [--from N] [--count M] [--piece horse|chariot|cannon|soldier]
//      [--max-winning K]   (seeds from..from+count−1, default 0..20000)
import { legalAttackers, legalTargetsOf } from '../src/analysis/features';
import { sampleFork, samplePin, samplePosition, sampleTrap, type ForkPiece, type PinKind } from '../src/content/i02-patterns';
import {
  isGeneralAttacked,
  legalMoves,
  makeMove,
  materialBalance,
  moveScore,
  pseudoLegalTargets,
  searchScore,
  squareName,
  toFen,
  type Move,
  type Position,
} from '../src/engine';

const key = (m: Move) => `${squareName(m.from)}-${squareName(m.to)}`;
const bal = (p: Position) => materialBalance(p.board, p.turn);

export interface ForkInfo {
  move: string;
  piece: string;
  targets: string[];
  check: boolean;
  g2: number;
  g4: number;
  /** The forker cannot be captured at once. */
  safe: boolean;
  /** Against every best reply (search score), the least Red then wins by a capture at depth 2 (a crisp fork: ≥ 4). */
  minGain: number;
}

/** Red's quiet forks: two attacked things after the move, ≥ 2 points at depth 4, < 2 at depth 2, nothing simpler. */
export function forksOf(p: Position, onlyPiece?: string): { forks: ForkInfo[]; winning: number } | null {
  const b = bal(p);
  const ms = legalMoves(p);
  for (const m of ms) if (p.board[m.to] && moveScore(p, m, 2) - b >= 2) return null;
  const forks: ForkInfo[] = [];
  let winning = 0;
  for (const m of ms) {
    const after = makeMove(p, m);
    const targets = legalTargetsOf(after.board, m.to).filter((s) => after.board[s] && after.board[s]!.type !== 'general');
    const check = isGeneralAttacked(after.board, after.turn);
    const geometric = !p.board[m.to] && targets.length + (check ? 1 : 0) >= 2;
    if (!geometric && !(moveScore(p, m, 4) - b >= 2)) continue;
    const g4 = moveScore(p, m, 4) - b;
    if (g4 >= 2) winning++;
    if (!geometric || g4 < 2) continue;
    const piece = p.board[m.from]!.type;
    if (onlyPiece && piece !== onlyPiece) continue;
    const g2 = moveScore(p, m, 2) - b;
    if (g2 >= 2) continue;
    const safe = legalAttackers(after.board, m.to, after.turn).length === 0;
    const replies = legalMoves(after).map((x) => ({ x, s: searchScore(makeMove(after, x), 3) }));
    const best = Math.min(...replies.map((q) => q.s));
    let minGain = Infinity;
    for (const q of replies.filter((q) => q.s === best)) {
      const a2 = makeMove(after, q.x);
      const base = materialBalance(a2.board, a2.turn);
      const g = Math.max(0, ...legalMoves(a2).filter((c) => a2.board[c.to]).map((c) => moveScore(a2, c, 2) - base));
      minGain = Math.min(minGain, g);
    }
    forks.push({ move: key(m), piece, targets: targets.map(squareName), check, g2, g4, safe, minGain });
  }
  return forks.length ? { forks, winning } : null;
}

export interface FakeForkInfo {
  move: string;
  piece: string;
  targets: string[];
  capturedBy: string[];
  g4: number;
  /** Some capture of the forker leaves the mover at least a point down (3-ply search): the capture is the refutation. */
  refuted: boolean;
  /** ... and some such capture gives check. */
  refutedWithCheck: boolean;
}

/** Moves that look like a fork (two attacked things) but lose ≥ 1 point at depth 4 because the forker can be taken. */
export function fakeForksOf(p: Position): FakeForkInfo[] {
  const b = bal(p);
  const out: FakeForkInfo[] = [];
  for (const m of legalMoves(p)) {
    if (p.board[m.to]) continue;
    const after = makeMove(p, m);
    const targets = legalTargetsOf(after.board, m.to).filter((s) => after.board[s] && after.board[s]!.type !== 'general');
    const check = isGeneralAttacked(after.board, after.turn);
    if (targets.length + (check ? 1 : 0) < 2) continue;
    const att = legalAttackers(after.board, m.to, after.turn);
    if (!att.length) continue;
    const g4 = moveScore(p, m, 4) - b;
    if (g4 > -1) continue;
    const caps = legalMoves(after)
      .filter((r) => r.to === m.to)
      .map((r) => ({ loss: searchScore(makeMove(after, r), 3) - b, check: isGeneralAttacked(makeMove(after, r).board, p.turn) }))
      .filter((c) => c.loss <= -1);
    out.push({ move: key(m), piece: p.board[m.from]!.type, targets: targets.map(squareName), capturedBy: att.map(squareName), g4, refuted: caps.length > 0, refutedWithCheck: caps.some((c) => c.check) });
  }
  return out;
}

export interface PinWinInfo {
  move: string;
  pinned: string;
  g2: number;
  g4: number;
  /** What pins it: the enemy piece that would attack the General if the pinned piece left the line. */
  by: string;
  /** Against every best reply, Red's best capture is the pinned piece itself (it cannot get away). */
  captured: boolean;
}

/** The enemy piece type that attacks the General of `x`'s side once the piece on `sq` is removed ('none' when nothing does). */
export function pinnerOf(p: Position, sq: number): string {
  const x = p.board[sq]!;
  const b2 = p.board.slice();
  b2[sq] = null;
  const gen = b2.findIndex((q) => q && q.type === 'general' && q.color === x.color);
  for (let s = 0; s < b2.length; s++) {
    const e = b2[s];
    if (e && e.color !== x.color && pseudoLegalTargets(b2, s).includes(gen)) return e.type;
  }
  return 'none';
}

/** Quiet winning moves (≥ 2 at depth 4, < 2 at depth 2) after which an enemy piece that is pinned is legally attacked. */
export function pinWinsOf(p: Position): PinWinInfo[] {
  const b = bal(p);
  const ms = legalMoves(p);
  for (const m of ms) if (p.board[m.to] && moveScore(p, m, 2) - b >= 2) return [];
  const out: PinWinInfo[] = [];
  for (const m of ms) {
    if (p.board[m.to]) continue;
    const after = makeMove(p, m);
    for (let s = 0; s < 90; s++) {
      const x = after.board[s];
      if (!x || x.color === p.turn || x.type === 'general') continue;
      if (legalTargetsOf(after.board, s).length >= pseudoLegalTargets(after.board, s).length) continue;
      if (!legalAttackers(after.board, s, p.turn).length) continue;
      const g4 = moveScore(p, m, 4) - b;
      if (g4 < 2) break;
      const g2 = moveScore(p, m, 2) - b;
      if (g2 >= 2) break;
      const replies = legalMoves(after).map((q) => ({ q, v: searchScore(makeMove(after, q), 3) }));
      const best = Math.min(...replies.map((r) => r.v));
      let captured = true;
      for (const r of replies.filter((r) => r.v === best)) {
        const a2 = makeMove(after, r.q);
        const where = r.q.from === s ? r.q.to : s;
        const base = materialBalance(a2.board, a2.turn);
        const caps = legalMoves(a2).filter((c) => a2.board[c.to]).map((c) => ({ c, g: moveScore(a2, c, 2) - base })).sort((u, v) => v.g - u.g);
        if (!caps.length || caps[0].c.to !== where) captured = false;
      }
      out.push({ move: key(m), pinned: squareName(s), g2, g4, by: pinnerOf(after, s), captured });
      break;
    }
  }
  return out;
}

/**
 * `defence` profile: the position of `seed` with BLACK to move, where Red threatens a quiet fork (`forksOf` on the
 * same board with Red to move) and Black has nothing simple of its own (no move gains ≥ 2 at depth 2 or 4), and some Black
 * move parries the threat (the safety guard at h = 3 passes and the material is kept at depth 4).
 */
export function defenceOf(p: Position): { fork: ForkInfo[]; parries: string[]; legal: number } | null {
  const black: Position = { ...p, turn: 'black' };
  const bb = bal(black);
  const ms = legalMoves(black);
  if (ms.some((m) => moveScore(black, m, 2) - bb >= 2)) return null;
  const r = forksOf(p);
  if (!r) return null;
  if (ms.some((m) => moveScore(black, m, 4) - bb >= 2)) return null;
  const parries = ms.filter((m) => moveScore(black, m, 4) - bb >= 0).map(key);
  if (!parries.length) return null;
  return { fork: r.forks, parries, legal: ms.length };
}

function main() {
  const args = process.argv.slice(2);
  const profile = args[0];
  const flag = (name: string) => {
    const i = args.indexOf(name);
    return i >= 0 ? args[i + 1] : undefined;
  };
  if (!['fork', 'trap', 'build-horse', 'build-chariot', 'build-soldier', 'defence', 'fakefork', 'pinwin', 'pin-chariot', 'pin-general', 'pin-cannon'].includes(profile)) throw new Error('usage: generate-i02.ts <fork|fakefork|pinwin> [--from N] [--count M] [--piece P] [--max-winning K]');
  const from = Number(flag('--from') ?? 0);
  const count = Number(flag('--count') ?? 20000);
  const maxWinning = Number(flag('--max-winning') ?? 3);
  for (let seed = from; seed < from + count; seed++) {
    if (profile === 'trap') {
      const t = sampleTrap(seed);
      if (!t) continue;
      const m = legalMoves(t.pos).find((x) => key(x) === t.trap);
      const rm = legalMoves(t.pos).find((x) => key(x) === t.real);
      if (!m || !rm) continue;
      // the trap: the Chariot is captured with check and the mover ends a point or more down
      const aft = makeMove(t.pos, m);
      const caps = legalMoves(aft).filter((r) => r.to === m.to).map((r) => ({ loss: searchScore(makeMove(aft, r), 3) - bal(t.pos), check: isGeneralAttacked(makeMove(aft, r).board, 'red') }));
      if (!caps.some((c) => c.check && c.loss <= -1)) continue;
      const rr = forksOf(t.pos, 'horse');
      const good = rr?.forks.filter((f) => f.move === t.real && f.safe && f.minGain >= 4) ?? [];
      if (!rr || !good.length || rr.winning > 3) continue;
      // a contrast item needs two forks that lose (the trap and one more) next to the real one
      const fakes = fakeForksOf(t.pos).filter((f) => f.refuted);
      if (fakes.length < 2) continue;
      console.log(JSON.stringify({ seed, profile, fen: toFen(t.pos), real: t.real, trap: t.trap, forks: good, fakes: fakes.map((f) => [f.move, f.refutedWithCheck]) }));
      continue;
    }
    if (profile.startsWith('build-')) {
      const b = sampleFork(seed, profile.slice(6) as ForkPiece);
      if (!b) continue;
      // cheap tests first: the intended move is legal, forks, cannot be captured and wins ≥ 2 at depth 4
      const m = legalMoves(b.pos).find((x) => key(x) === b.first);
      if (!m) continue;
      const aft = makeMove(b.pos, m);
      if (legalTargetsOf(aft.board, m.to).filter((t) => aft.board[t] && aft.board[t]!.type !== 'general').length + (isGeneralAttacked(aft.board, aft.turn) ? 1 : 0) < 2) continue;
      if (legalAttackers(aft.board, m.to, aft.turn).length > 0 || moveScore(b.pos, m, 4) - bal(b.pos) < 2) continue;
      const r = forksOf(b.pos, profile.slice(6));
      const good = r?.forks.filter((f) => f.move === b.first && f.safe && f.minGain >= Number(flag('--min-gain') ?? 4)) ?? [];
      if (r && good.length && r.winning <= maxWinning) console.log(JSON.stringify({ seed, profile, fen: toFen(b.pos), winning: r.winning, forks: good }));
      continue;
    }
    if (profile.startsWith('pin-')) {
      const r = samplePin(seed, profile.slice(4) as PinKind, flag('--piece') ? { chariot: 'R', horse: 'N', cannon: 'C', soldier: 'P' }[flag('--piece')!] : undefined);
      if (r) {
        const s = r.pos.board.findIndex((_, i) => squareName(i) === r.pinned);
        console.log(JSON.stringify({ seed, profile, fen: toFen(r.pos), pinned: r.pinned, other: r.other, legal: legalTargetsOf(r.pos.board, s).map(squareName) }));
      }
      continue;
    }
    const p = samplePosition(seed);
    if (!p) continue;
    if (profile === 'defence') {
      const d = defenceOf(p);
      if (d && args.includes('--crisp')) d.fork = d.fork.filter((f) => f.safe && f.minGain >= 4);
      if (d && d.fork.length) console.log(JSON.stringify({ seed, profile, fen: toFen({ ...p, turn: 'black' }), fork: d.fork, parries: d.parries, legal: d.legal }));
    } else if (profile === 'fork') {
      const r = forksOf(p, flag('--piece'));
      if (r && args.includes('--crisp')) r.forks = r.forks.filter((f) => f.safe && f.minGain >= 4);
      if (r && r.forks.length && r.winning <= maxWinning) console.log(JSON.stringify({ seed, profile, fen: toFen(p), winning: r.winning, forks: r.forks }));
    } else if (profile === 'fakefork') {
      let f = fakeForksOf(p);
      const r = forksOf(p);
      if (args.includes('--strict')) {
        f = f.filter((x) => x.refuted);
        if (f.length < 2 || !f.some((x) => x.refutedWithCheck) || !r || !r.forks.some((x) => x.safe && x.minGain >= 4 && x.g4 < 50)) continue;
      }
      if (f.length && r) console.log(JSON.stringify({ seed, profile, fen: toFen(p), fake: f, forks: r.forks, winning: r.winning }));
    } else {
      let w = pinWinsOf(p);
      if (args.includes('--crisp')) w = w.filter((x) => x.captured && x.g4 >= 3.5 && x.g4 < 20 && ['chariot', 'cannon', 'general'].includes(x.by));
      if (w.length) console.log(JSON.stringify({ seed, profile, fen: toFen(p), pinWins: w }));
    }
  }
}

if (process.argv[1]?.endsWith('generate-i02.ts')) main();
