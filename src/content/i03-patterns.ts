// Test and authoring only. Discoveries are identified from the actual change of screens.
import { placementProblems } from './legality';
import { swapColours } from './normalize';
import {
  positionFromPieces,
  findGeneral,
  isGeneralAttacked,
  legalMoves,
  makeMove,
  materialBalance,
  opposite,
  parseFen,
  pseudoLegalTargets,
  squareName,
  START_FEN,
  type Move,
  type Position,
} from '../engine';
import { legalTargetsOf } from '../analysis/features';
import { moveScore, searchScore } from './proof-search';

export const key = (m: Move) => squareName(m.from) + '-' + squareName(m.to);
export const flip = (p: Position): Position => ({ ...p, turn: opposite(p.turn) });
export const gain = (p: Position, m: Move, d = 4) => moveScore(p, m, d) - materialBalance(p.board, p.turn);
export function line(a: number, b: number) {
  const step = a % 9 === b % 9 ? 9 : Math.floor(a / 9) === Math.floor(b / 9) ? 1 : 0;
  return step ? Array.from({ length: 1 + Math.abs(b - a) / step }, (_, i) => a + i * step * Math.sign(b - a)) : [];
}
export function checkers(p: Position) {
  const king = findGeneral(p.board, p.turn);
  return p.board.flatMap((piece, s) => (piece && piece.color !== p.turn && pseudoLegalTargets(p.board, s).includes(king) ? [s] : []));
}
export function discoveries(p: Position, move: string) {
  const m = legalMoves(p).find((x) => key(x) === move)!;
  const q = makeMove(p, m);
  return p.board.flatMap((r, rear) => {
    if (!r || r.color !== p.turn || rear === m.from || !['chariot', 'cannon'].includes(r.type)) return [];
    return legalTargetsOf(q.board, rear).flatMap((target) => {
      if (q.board[target]?.color !== q.turn || legalTargetsOf(p.board, rear).includes(target)) return [];
      const mid = line(rear, target).slice(1, -1);
      const change = mid.filter((s) => q.board[s]).length - mid.filter((s) => p.board[s]).length;
      if (!change || (change < 0 && mid.includes(m.to))) return [];
      const kind: Battery['kind'] = r.type === 'chariot' ? 'chariot' : change > 0 ? 'cannon-in' : 'cannon-out';
      return [{ rear, front: m.from, target, kind }];
    });
  });
}

function random(seed: number) {
  let x = seed;
  return (n: number) => {
    x = (Math.imul(x, 1664525) + 1013904223) >>> 0;
    return Math.floor((x * n) / 4294967296);
  };
}
// Random play, preferring moves that hold material at two plies.
export function* game(seed: number, minPieces = 24) {
  const roll = random(seed);
  let p = parseFen(START_FEN);
  const moves: string[] = [];
  for (let i = 0; i < 68; i++) {
    const options = legalMoves(p);
    if (!options.length) return;
    let m: Move;
    do {
      m = options.splice(roll(options.length), 1)[0];
    } while (options.length && gain(p, m, 2) < 0);
    p = makeMove(p, m);
    moves.push(key(m));
    if (p.board.filter(Boolean).length < minPieces) return;
    if (p.turn === 'black' && !isGeneralAttacked(p.board, p.turn)) yield { p, seq: moves.join(' ') };
  }
}

// Start with a line, then vary the targets and remaining forces. For answering
// double check, play the opening Horse jump so the position has a legal predecessor.
export function sample(seed: string): Position | null {
  const [n, profile, ...mods] = seed.split(':');
  if (profile === 'bat') return sampleBattery(Number(n), mods);
  const roll = random(Number(n) * 7919 + 17);
  const pick = (xs: string[]) => xs[roll(xs.length)];
  const pieces: Record<string, string> = {};
  const add = (piece: string, points: string) => {
    const free = points.split(' ').filter((s) => !pieces[s]);
    if (free.length) pieces[pick(free)] = piece;
  };
  const answer = profile === 'answer',
    double = answer || profile === 'double';
  const trap = profile === 'contrast';
  const stepIn = profile === 'in' || profile === 'screen' || trap;
  const out = profile === 'out' || (double && roll(2) === 1);
  const file = pick(['d', 'e', 'f']);
  const rank = double ? 8 : 9;
  const front = file + (rank - 2);
  const jump = (file === 'f' ? 'd' : file === 'd' ? 'f' : pick(['c', 'g'])) + (rank - 1);
  pieces[file + rank] = 'k';
  if (profile === 'piece' || profile === 'screen') {
    pieces[file + rank] = pick(['n', 'c', 'r']);
    add('k', 'd8 e8 f8 d9 e9 f9');
  }
  add('K', 'd0 f0 e1 d1 f1');
  if (profile === 'block') {
    pieces[file + '4'] = 'C';
    pieces[file + '6'] = 'R';
    add('r', 'a7 b7 h7 i7');
  } else {
    pieces[file + pick(['2', '3', '4'])] = stepIn || out ? 'C' : 'R';
    if (out) pieces[file + (answer ? '7' : '5')] = answer ? 'C' : 'P';
    if (stepIn) {
      const side = file === 'f' ? 'd' : file === 'd' ? 'f' : pick(['c', 'g']);
      pieces[side + '5'] = 'N';
      if (trap) {
        pieces[side + '2'] = 'R';
        // A reachable opposing piece on that file.
        pieces[side + '8'] = 'n';
      }
    } else pieces[front] = 'N';
    if (!double) {
      const t = stepIn
        ? ['b5', 'c5', 'd4', 'f4', 'g5', 'h5', 'c7', 'g7', 'd8', 'f8']
        : ['a6', 'b7', 'c6', 'c8', 'g6', 'g8', 'h7', 'i6', 'b5', 'h5'];
      add(pick(['n', 'c', 'r']), t.join(' '));
    }
    if (answer) {
      add('r', 'a7 b7 h7 i7 c7 g7');
      add('n', 'c6 g6 d5 f5 b8 h8');
    }
  }
  const any = Array.from({ length: 90 }, (_, i) => squareName(i)).join(' ');
  if (roll(2)) add('A', 'e1 f0 d0 d2 f2');
  if (roll(2)) add('a', 'e8 f9 d9 d7 f7');
  if (roll(2)) add('b', 'c9 g9 e7 a7 i7 c5 g5');
  if (roll(2)) add('B', 'c0 g0 a2 i2 e2 c4 g4');
  if (roll(2)) add('p', 'a6 c6 e6 g6 i6 c5 g5');
  if (roll(2) || double) add(pick(['N', 'C', 'R']), any);
  if (roll(2)) add(pick(['n', 'c', 'r']), any);
  while (Object.keys(pieces).length < 8) add(pick(['n', 'N', 'c', 'C']), any);
  let p: Position;
  try {
    p = positionFromPieces(pieces, profile === 'block' ? 'black' : 'red');
  } catch {
    return null;
  }
  if (placementProblems(p.board).length || isGeneralAttacked(p.board, 'red')) return null;
  if (profile !== 'block' && isGeneralAttacked(p.board, 'black')) return null;
  if (answer) {
    const m = legalMoves(p).find((x) => key(x) === front + '-' + jump);
    if (!m || p.board[m.to]) return null;
    p = makeMove(p, m);
  }
  if (mods.includes('def')) p = flip(p);
  return mods.includes('swap') ? swapColours(p) : p;
}

// Explore a three-ply continuation of a seeded opening, keeping the palace,
// front Cannon and rear Cannon in place until the last developing move.
function opening() {
  for (const state of game(1020)) if (state.seq.split(' ').length === 23) return state;
  throw Error('Seeded opening changed');
}
export function transfer(seed: number) {
  const prefix = opening();
  const roll = random(seed * 17111);
  let p = prefix.p;
  const moves = prefix.seq.split(' ');
  for (let i = 0; i < 4; i++) {
    const options = legalMoves(p).filter((m) => !['e9', 'd9', 'f9', 'i6', 'e2'].includes(squareName(m.from)));
    const m = i < 3 ? options[roll(options.length)] : legalMoves(p).find((x) => key(x) === 'i6-c6');
    if (!m) return null;
    p = makeMove(p, m);
    moves.push(key(m));
  }
  return { p, moves };
}

// ---------------------------------------------------------------------------------------------------------------
// Batteries and their defences (S3.5.c fix round). A battery position has the DEFENDER to move; the attacker's
// front piece F would open the line of the rear piece R onto a target T.

export interface Battery {
  rear: number;
  front: number;
  target: number;
  /** Every target hit by a winning discovery of this rear / front pair (the first one is `target`). */
  targets: number[];
  kind: 'chariot' | 'cannon-in' | 'cannon-out';
  /** Every move of the attacker that wins at least 2 points at 4 plies (all of them discoveries by this pair). */
  wins: string[];
}

/** Rules F.1 (no own win, not in check) and F.2 (every winning move of the opponent is a discovery by one pair). */
export function battery(p: Position, own = true, fast = false): Battery | null {
  if (isGeneralAttacked(p.board, p.turn)) return null;
  const a = flip(p);
  const moves = legalMoves(a);
  const worthy = ['general', 'chariot', 'cannon', 'horse'];
  // `fast` (authoring searches only): the discovering piece must also make a second threat (attack another piece or check)
  const second = (m: Move) => {
    const z = makeMove(a, m);
    return checkers(z).length > 0 || legalTargetsOf(z.board, m.to).some((t) => z.board[t]?.color === z.turn);
  };
  const disc = moves.filter((m) => discoveries(a, key(m)).some((d) => worthy.includes(a.board[d.target]?.type ?? '')) && (!fast || second(m)));
  if (!disc.length) return null;
  if (own && legalMoves(p).some((m) => gain(p, m, 2) >= 2)) return null;
  if (!disc.some((m) => gain(a, m) >= 2)) return null;
  const wins = moves.filter((m) => gain(a, m) >= 2);
  if (!wins.length) return null;
  // single-discovery rule: every winning move newly opens exactly ONE rear piece (no double discovery)
  if (wins.some((m) => discoveries(a, key(m)).length !== 1)) return null;
  const found = discoveries(a, key(wins[0]));
  const d = found.find((x) => wins.every((m) => discoveries(a, key(m)).some((y) => y.rear === x.rear && y.front === x.front)));
  if (!d) return null;
  if (own && legalMoves(p).some((m) => gain(p, m) >= 2)) return null;
  const targets = [...new Set(wins.flatMap((m) => discoveries(a, key(m)).filter((y) => y.rear === d.rear && y.front === d.front).map((y) => y.target)))];
  targets.sort((x, y) => (x === d.target ? -1 : y === d.target ? 1 : x - y));
  return { rear: d.rear, front: d.front, target: d.target, targets, kind: d.kind, wins: wins.map(key) };
}

export type Method = 'block' | 'screen' | 'capture rear' | 'capture front' | 'move target' | 'counter-check' | 'attack front' | 'attack rear' | 'guard' | 'other';

/**
 * How a defender move deals with a battery (one label, first match): take the rear or the front piece, move the
 * target, put a piece on the line (`block` for a Chariot, `screen` = add a Cannon screen), give check, attack the rear
 * or front piece, newly guard the target.
 */
export function methodOf(p: Position, m: Move, b: Battery): Method {
  const z = makeMove(p, m);
  const mid = line(b.rear, b.target).slice(1, -1);
  if (m.to === b.rear) return 'capture rear';
  if (m.to === b.front) return 'capture front';
  if (b.targets.includes(m.from)) {
    // only a target that really leaves the line counts (a step along the line is `other`)
    const vertical = b.rear % 9 === b.target % 9;
    return (vertical ? m.to % 9 : Math.floor(m.to / 9)) === (vertical ? b.rear % 9 : Math.floor(b.rear / 9)) ? 'other' : 'move target';
  }
  if (mid.includes(m.to) && m.to !== b.front) return b.kind === 'chariot' ? 'block' : 'screen';
  if (checkers(z).length) return 'counter-check';
  const reach = legalTargetsOf(z.board, m.to);
  if (reach.includes(b.rear)) return 'attack rear';
  if (reach.includes(b.front)) return 'attack front';
  const defends = (board: Position['board'], from: number) => {
    const t = board.slice();
    t[b.target] = { color: opposite(p.turn), type: 'soldier' };
    return pseudoLegalTargets(t, from).includes(b.target);
  };
  if (defends(z.board, m.to) && !defends(p.board, m.from)) return 'guard';
  return 'other';
}

const name = (f: number, r: number) => 'abcdefghi'[f] + r;
function sampleBattery(n: number, mods: string[]): Position | null {
  const roll = random(n * 104729 + 31);
  const pick = <T>(xs: T[]): T => xs[roll(xs.length)];
  const kind = mods[0].replace('+', '');
  const helped = mods[0].endsWith('+');
  const pieces: Record<string, string> = {};
  const inside = (f: number, r: number) => f >= 0 && f < 9 && r >= 0 && r < 10;
  const put = (f: number, r: number, letter: string) => {
    if (!inside(f, r) || pieces[name(f, r)]) return false;
    pieces[name(f, r)] = letter;
    return true;
  };
  const X = roll(9);
  const r0 = roll(5);
  if (!put(X, r0, kind === 'ch' ? 'R' : 'C')) return null;
  const targetLetter = () => pick(['n', 'c', 'r', 'n', 'c']);
  let r2: number;
  if (kind === 'ch') {
    const r1 = r0 + 1 + roll(3);
    if (r1 + 2 > 9) return null;
    r2 = r1 + 2 + roll(10 - (r1 + 2));
    if (!put(X, r1, pick(['N', 'N', 'N', 'C', 'R']))) return null;
  } else if (kind === 'ci') {
    if (r0 + 3 > 9) return null;
    r2 = r0 + 3 + roll(10 - (r0 + 3));
    const rf = r0 + 1 + roll(r2 - r0 - 1);
    const t = roll(20);
    if (t < 12) {
      const spots = [[1, 2], [1, -2], [-1, 2], [-1, -2], [2, 1], [2, -1], [-2, 1], [-2, -1]].map(([df, dr]) => [X + df, rf + dr]);
      const spot = pick(spots);
      if (!put(spot[0], spot[1], 'N')) return null;
    } else if (t < 17) {
      let f = roll(9);
      if (f === X) f = (f + 3) % 9;
      if (!put(f, rf, 'R')) return null;
    } else {
      if (rf < 5 || !put(X + pick([-1, 1]), rf, 'P')) return null;
    }
  } else {
    if (r0 + 4 > 9) return null;
    const ra = r0 + 1 + roll(3);
    const rb = ra + 1 + roll(2);
    if (rb + 1 > 9) return null;
    r2 = rb + 1 + roll(10 - (rb + 1));
    const frontLow = roll(2) === 0;
    if (!put(X, frontLow ? ra : rb, pick(['N', 'N', 'N', 'C', 'R']))) return null;
    if (!put(X, frontLow ? rb : ra, pick(['p', 'n', 'b', 'r', 'P', 'N', 'c', 'a']))) return null;
  }
  const general = X >= 3 && X <= 5 && r2 >= 7 && roll(4) === 0;
  if (!put(X, r2, general ? 'k' : targetLetter())) return null;
  if (helped) {
    // Helpers aimed at the line: a Horse or Chariot of the defender that can reach a point between the two (a block), or
    // the rear or a front piece (a capture or an attack).
    const aims: number[] = [];
    for (let r = r0 + 1; r < r2; r++) aims.push(r, r);
    aims.push(r0);
    for (let r = r0 + 1; r < r2; r++) if (pieces[name(X, r)]) aims.push(r);
    for (let i = 1 + roll(2); i > 0; i--) {
      const r = pick(aims);
      if (roll(5) < 3) {
        const [df, dr] = pick([[1, 2], [1, -2], [-1, 2], [-1, -2], [2, 1], [2, -1], [-2, 1], [-2, -1]]);
        put(X + df, r + dr, 'n');
      } else {
        const f = roll(9);
        if (f !== X) put(f, r, 'r');
      }
    }
  }
  const spots = (files: number[], from: number, to: number) => {
    const out: string[] = [];
    for (const f of files) for (let r = from; r <= to; r++) if (inside(f, r) && !pieces[name(f, r)]) out.push(name(f, r));
    return out;
  };
  const addAt = (letter: string, xs: string[]) => {
    if (xs.length) pieces[pick(xs)] = letter;
  };
  const near = [X - 3, X - 2, X - 1, X, X + 1, X + 2, X + 3];
  if (!general) addAt('k', ['d9', 'e9', 'f9', 'd8', 'e8', 'f8', 'd7', 'e7', 'f7']);
  addAt('K', ['d0', 'e0', 'f0', 'd1', 'e1', 'f1', 'd2', 'e2', 'f2']);
  if (roll(2)) addAt('A', ['d0', 'f0', 'e1', 'd2', 'f2']);
  if (roll(2)) addAt('a', ['d9', 'f9', 'e8', 'd7', 'f7']);
  if (roll(2)) addAt('B', ['c0', 'g0', 'a2', 'i2', 'e2', 'c4', 'g4']);
  if (roll(2)) addAt('b', ['c9', 'g9', 'a7', 'i7', 'e7', 'c5', 'g5']);
  const blacks = 2 + roll(4);
  for (let i = 0; i < blacks; i++) addAt(pick(['n', 'n', 'r', 'c', 'c', 'p', 'r']), spots(near, 3, 9));
  for (let i = roll(3); i > 0; i--) addAt(pick(['N', 'R', 'C', 'P', 'N']), spots(near, 0, 8));
  let p: Position;
  try {
    p = positionFromPieces(pieces, 'black');
  } catch {
    return null;
  }
  if (placementProblems(p.board).length || isGeneralAttacked(p.board, 'red') || isGeneralAttacked(p.board, 'black')) return null;
  return mods.includes('swap') ? swapColours(p) : p;
}

/**
 * Rule A7 / D: after EVERY best reply of the opponent to `first` (the replies with the lowest 3-ply score) the mover has a
 * second move after which it is at least `need` points up on the board compared with `p`, and still after the
 * opponent's best recapture (two plies, with captures). Returns the failing reply, or null when the rule holds.
 */
export function netWinFailure(p: Position, first: string, need = 2): string | null {
  const me = p.turn;
  const b0 = materialBalance(p.board, me);
  const a = makeMove(p, legalMoves(p).find((m) => key(m) === first)!);
  const scored = legalMoves(a).map((r) => ({ r, s: searchScore(makeMove(a, r), 3) }));
  const best = Math.min(...scored.map((x) => x.s));
  for (const { r } of scored.filter((x) => x.s === best)) {
    const q = makeMove(a, r);
    const ok = legalMoves(q).some((x) => materialBalance(makeMove(q, x).board, me) - b0 >= need && moveScore(q, x, 2) - b0 >= need);
    if (!ok) return key(r);
  }
  return null;
}
