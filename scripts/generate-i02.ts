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
//   pinthreat a constructed pin defence (`samplePinThreat`): Red's piece is pinned on a file and attacked, the defender has nothing simple of its
//             own, some move parries and every other guard-passing move loses at least a point at 6 plies (finding 7 of the S3.5.b review).
// Every fork / pin item (`fork`, `build-*`, `pinwin`, `trap`, `fakefork`) must also pass `patternChecks` (review S3.5.b): the mover has no forced
// mate within 2, at most 3 first moves win (the accepted ones), the first move still wins ≥ 2 at 6 and at 8 plies without a forced mate.
// Output: one JSON line per kept seed on stdout (FEN with Red to move, the moves, the pieces). Dev-time only.
//
// Run: npx tsx scripts/generate-i02.ts <fork|fakefork|pinwin> [--from N] [--count M] [--piece horse|chariot|cannon|soldier]
//      [--max-winning K]   (seeds from..from+count−1, default 0..20000)
import { legalAttackers, legalTargetsOf } from '../src/analysis/features';
import { sampleFork, samplePin, samplePinThreat, samplePosition, sampleTrap, type ForkPiece, type PinKind } from '../src/content/i02-patterns';
import { searchMove } from '../src/analysis/search';
import { syncSafety } from '../src/lessons/decision-table';
import {
  hasForcedWin,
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


/** Gain of the mover of `move` over `depth` plies (the move + depth − 1); NaN when the search was cut. */
export function gainAt(p: Position, move: string, depth: number): number {
  const m = legalMoves(p).find((x) => key(x) === move);
  if (!m) return NaN;
  const r = searchMove(p, m, { depth, maxNodes: 4e8 });
  return r.complete ? r.score - bal(p) : NaN;
}

/**
 * The extra conditions of a fork / pin combination (review S3.5.b): no forced mate within 2 for the mover (the pattern, not a mate, wins),
 * at most `maxWinning` first moves win (the accepted ones, ≥ 2 at depth 4) and `move` wins ≥ 2 at 6 and at 8 plies with no forced mate in the line.
 */
export function patternChecks(p: Position, move: string, maxWinning = 3): { ok: boolean; mate: boolean; winning: number; g6: number; g8: number } {
  const mate = hasForcedWin(p, 1) || hasForcedWin(p, 2);
  const b = bal(p);
  const winning = legalMoves(p).filter((m) => moveScore(p, m, 4) - b >= 2).length;
  const g6 = gainAt(p, move, 6);
  const g8 = gainAt(p, move, 8);
  const good = (g: number) => g >= 2 && g < 1000;
  return { ok: !mate && winning <= maxWinning && good(g6) && good(g8), mate, winning, g6, g8 };
}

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

/**
 * `pinthreat` profile (finding 7 of the S3.5.b review): the defender has exactly one pinned piece besides the General (enemy pieces may be pinned by other geometry, e.g. a hobbled Horse leg), it is attacked, and Black
 * has a move that wins ≥ 2 at depth 4 by taking it or attacking it. Red has nothing simple of its own (no move gains ≥ 2 at depth 2 or 4), some
 * move parries (guard h = 3, keeps the material at depth 4 and 6 plies, no reply then gains a point within 4 plies), the parries are at most 1/3
 * of the guard-passing moves (or exactly one), and every other guard-passing move loses ≥ 1 at 6 plies.
 */
export function pinDefenceOf(bp: Position): { legal: number; pass: number; accepted: string[]; threats: string[] } | null {
  if (isGeneralAttacked(bp.board, bp.turn)) return null;
  const opp: Position = { ...bp, turn: bp.turn === 'red' ? 'black' : 'red' };
  const pinned: number[] = [];
  for (let s = 0; s < 90; s++) {
    const x = bp.board[s];
    if (!x || x.color !== bp.turn || x.type === 'general') continue;
    if (legalTargetsOf(bp.board, s).length < pseudoLegalTargets(bp.board, s).length) pinned.push(s);
  }
  if (pinned.length !== 1) return null;
  const ob = bal(opp);
  const threats: string[] = [];
  for (const m of legalMoves(opp)) {
    if (moveScore(opp, m, 4) - ob < 2) continue;
    if (m.to === pinned[0] || legalAttackers(makeMove(opp, m).board, pinned[0], opp.turn).length > 0) threats.push(key(m));
  }
  if (!threats.length) return null;
  const bb = bal(bp);
  const ms = legalMoves(bp);
  if (ms.length < 12) return null;
  if (ms.some((m) => moveScore(bp, m, 2) - bb >= 2 || moveScore(bp, m, 4) - bb >= 2)) return null;
  const pass = ms.filter((m) => {
    const v = syncSafety()(bp, m, { itemId: 'i02l3-x', override: { h: 3 } });
    return v.status === 'checked' && v.safe;
  });
  if (pass.length < 4) return null;
  const accepted: string[] = [];
  for (const m of pass) {
    const g4 = moveScore(bp, m, 4) - bb;
    const g6 = searchMove(bp, m, { depth: 6, maxNodes: 4e7 }).score - bb;
    const a = makeMove(bp, m);
    if (g4 >= 0 && g6 >= 0 && legalMoves(a).every((r) => moveScore(a, r, 4) - materialBalance(a.board, a.turn) < 1)) accepted.push(key(m));
    else if (g6 > -1) return null;
  }
  if (!accepted.length || (accepted.length > 1 && accepted.length * 3 > pass.length)) return null;
  return { legal: ms.length, pass: pass.length, accepted, threats };
}

function main() {
  const args = process.argv.slice(2);
  const profile = args[0];
  const flag = (name: string) => {
    const i = args.indexOf(name);
    return i >= 0 ? args[i + 1] : undefined;
  };
  if (!['fork', 'trap', 'build-horse', 'build-chariot', 'build-soldier', 'defence', 'pinthreat', 'fakefork', 'pinwin', 'pin-chariot', 'pin-general', 'pin-cannon'].includes(profile)) throw new Error('usage: generate-i02.ts <fork|fakefork|pinwin> [--from N] [--count M] [--piece P] [--max-winning K]');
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
      if (!rr || !good.length || rr.winning > 3 || !patternChecks(t.pos, t.real).ok) continue;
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
      const checks = good.length ? patternChecks(b.pos, b.first) : null;
      if (r && good.length && r.winning <= maxWinning && checks?.ok) console.log(JSON.stringify({ seed, profile, fen: toFen(b.pos), winning: r.winning, g6: checks.g6, g8: checks.g8, forks: good }));
      continue;
    }
    if (profile === 'pinthreat') {
      const sp = samplePinThreat(seed);
      if (!sp) continue;
      const d = pinDefenceOf(sp.pos);
      if (d) console.log(JSON.stringify({ seed, profile, fen: toFen(sp.pos), pinned: sp.pinned, legal: d.legal, pass: d.pass, accepted: d.accepted, threats: d.threats }));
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
      if (r) r.forks = r.forks.filter((f) => patternChecks(p, f.move).ok);
      if (r && r.forks.length && r.winning <= maxWinning) console.log(JSON.stringify({ seed, profile, fen: toFen(p), winning: r.winning, forks: r.forks }));
    } else if (profile === 'fakefork') {
      let f = fakeForksOf(p);
      const r = forksOf(p);
      if (args.includes('--strict')) {
        f = f.filter((x) => x.refuted);
        if (f.length < 2 || !f.some((x) => x.refutedWithCheck) || !r || !r.forks.some((x) => x.safe && x.minGain >= 4 && x.g4 < 50 && gainAt(p, x.move, 6) >= 2 && gainAt(p, x.move, 8) >= 2)) continue;
      }
      if (f.length && r) console.log(JSON.stringify({ seed, profile, fen: toFen(p), fake: f, forks: r.forks, winning: r.winning }));
    } else {
      let w = pinWinsOf(p);
      if (args.includes('--crisp')) w = w.filter((x) => x.captured && x.g4 >= 3.5 && x.g4 < 20 && ['chariot', 'cannon', 'general'].includes(x.by));
      w = w.filter((x) => patternChecks(p, x.move).ok);
      if (w.length) console.log(JSON.stringify({ seed, profile, fen: toFen(p), pinWins: w }));
    }
  }
}

if (process.argv[1]?.endsWith('generate-i02.ts')) main();
