// TEST-ONLY / dev-time (never imported by app code): seeded positions and classifiers of unit i06 (S3.6.b, Horse and Chariot
// mating patterns and their defence). Every generated position of i06 is a pure function of its seed:
// `sample("<n>:<profile>[:back=<move>][:def|:after=<move>][:black]")`: Red attacks a Black palace; `back` = Red's quiet move is
// taken back (it becomes the first move), `def` = the defender to move instead, `after` = Red's move already played, `black` = the
// position colour-swapped (the learner attacks as Black or defends as Red).
// `anatomy` reads a finished checkmate from the board (who checks, which pieces it needs, who closes each exit), and
// `patternsOf` names the i06 patterns from it. `attackOf`, `rowsOf`, `defenceOf` and `inCheckOf` describe the three kinds of item.
// scripts/generate-i06.ts searches seeds and re-proves the candidates of docs/curriculum-upgrade/i06-plan.md.
import { placementProblems } from './legality';
import { swapColours } from './normalize';
import {
  forcedWinMoves,
  hasForcedWin,
  isGeneralAttacked,
  legalMoves,
  makeMove,
  MATE_SCORE,
  opposite,
  PIECE_VALUES,
  positionFromPieces,
  pseudoLegalTargets,
  squareName,
  type Color,
  type Move,
  type Position,
} from '../engine';
import { searchAtLeast } from './proof-search';
import { bal, flip, gives, key, mv } from './i04-patterns';
import { between, generalOf, palaceSteps, patternOf as cannonPattern } from './i05-patterns';

export const GENERATOR_VERSION = '1';

const file = (s: number) => s % 9;
const rank = (s: number) => Math.floor(s / 9);
const sqn = (f: number, r: number) => `${'abcdefghi'[f]}${r}`;
const squareIndex = (name: string) => Number(name[1]) * 9 + 'abcdefghi'.indexOf(name[0]);

// ---------- The finished mate ----------

/**
 * The four patterns of i06, read from the pieces the mate NEEDS (without one of them it is no checkmate):
 * - `trough` (Ngọa tào mã, 卧槽马): a needed Horse stands on the trough point (c8 / g8 beside a Black palace, c1 / g1 beside a Red one);
 * - `chariots` (Song xa): both Chariots are needed;
 * - `chariot-horse` (Xe Mã): a Chariot and a Horse that is NOT on the trough point are needed;
 * - `general` (Tướng trợ chiến): the attacker's General is needed (the Generals may not face each other).
 */
export type Pattern = 'trough' | 'chariots' | 'chariot-horse' | 'general';
export const PATTERNS: readonly Pattern[] = ['trough', 'chariots', 'chariot-horse', 'general'];

/** Is `s` the trough point beside the palace of `mated`: file c or g, one rank in front of the back rank? */
export const isTrough = (s: number, mated: Color) => (file(s) === 2 || file(s) === 6) && rank(s) === (mated === 'black' ? 8 : 1);

const without = (p: Position, s: number): Position => ({ ...p, board: p.board.map((x, i) => (i === s ? null : x)) });
const isMate = (p: Position) => isGeneralAttacked(p.board, p.turn) && legalMoves(p).length === 0;
/** The pieces that give check to the side to move (the enemy General never does: facing Generals are no legal position). */
export const checkersOf = (p: Position) =>
  p.board.flatMap((x, s) => (x && x.color !== p.turn && x.type !== 'general' && pseudoLegalTargets(p.board, s).includes(generalOf(p, p.turn)) ? [s] : []));

export interface Anatomy {
  /** The attacker's pieces that give check. */
  checkers: number[];
  /** The attacker's pieces, General included, without any one of which the position is no checkmate. */
  needed: number[];
  /** Every palace step of the mated General: held by its own piece, or the attackers that cover it. */
  exits: { at: number; own: boolean; by: number[] }[];
}

/** The parts of a finished checkmate (`p`: the mated side to move), or null when `p` is no checkmate. */
export function anatomy(p: Position): Anatomy | null {
  if (!isMate(p)) return null;
  const k = generalOf(p, p.turn),
    g = generalOf(p, opposite(p.turn));
  const attackers = p.board.flatMap((x, s) => (x && x.color !== p.turn ? [s] : []));
  const exits = palaceSteps(k).map((at) => {
    if (p.board[at]?.color === p.turn) return { at, own: true, by: [] };
    const board = p.board.slice();
    board[at] = board[k];
    board[k] = null;
    const facing = file(g) === file(at) && between(g, at)!.every((s) => !board[s]);
    const by = attackers.filter((s) => s !== at && (s === g ? facing : pseudoLegalTargets(board, s).includes(at)));
    return { at, own: false, by };
  });
  return {
    checkers: checkersOf(p),
    needed: attackers.filter((s) => !isMate(without(p, s))),
    exits,
  };
}

/** The i06 patterns the finished checkmate `p` shows ([] when it shows none or is no checkmate). */
export function patternsOf(p: Position): Pattern[] {
  const a = anatomy(p);
  if (!a) return [];
  const has = (test: (s: number) => boolean) => a.needed.some(test);
  const type = (s: number) => p.board[s]!.type;
  const out: Pattern[] = [];
  if (has((s) => type(s) === 'horse' && isTrough(s, p.turn))) out.push('trough');
  if (a.needed.filter((s) => type(s) === 'chariot').length === 2) out.push('chariots');
  if (has((s) => type(s) === 'chariot') && has((s) => type(s) === 'horse' && !isTrough(s, p.turn))) out.push('chariot-horse');
  if (has((s) => type(s) === 'general')) out.push('general');
  return out;
}

/** Does the finished mate `p` show `pattern` and need no piece from outside it? (Partners of the trough Horse are free.) */
export function isPure(p: Position, pattern: Pattern): boolean {
  if (!patternsOf(p).includes(pattern)) return false;
  const needed = anatomy(p)!.needed.map((s) => p.board[s]!.type).sort().join();
  if (pattern === 'chariots') return needed === 'chariot,chariot';
  if (pattern === 'chariot-horse') return needed === 'chariot,horse';
  return true;
}

export interface Mate {
  move: string;
  patterns: Pattern[];
  /** The i05 Cannon pattern of the mate, when it shows one (mixed transfer items). */
  cannon: string | null;
  /** False: the move leaves no legal reply without giving check (a stalemate win). */
  check: boolean;
}
/** The moves that end the game at once for the side to move, each with its patterns. */
export const matesIn1 = (p: Position): Mate[] =>
  legalMoves(p).flatMap((m) => {
    const q = makeMove(p, m);
    return legalMoves(q).length ? [] : [{ move: key(m), patterns: patternsOf(q), cannon: cannonPattern(q), check: isGeneralAttacked(q.board, q.turn) }];
  });

export const isQuiet = (p: Position, m: Move) => !p.board[m.to] && !gives(p, m);

// ---------- Attack items ----------

export interface Attack {
  /** 1 or 2: the number of moves to checkmate. */
  moves: 1 | 2;
  first: string;
  kind: 'quiet' | 'check' | 'capture' | 'capture+check';
  /** Mate in 2: a best defence and the mating answer that shows the pattern. */
  reply?: string;
  second?: string;
  /** Mate in 2: the number of legal replies and of best defences. */
  replies?: number;
  best?: number;
  /** The final position of the line. */
  final: Position;
  /** Checks that spoil the attack: no forced mate within 3 after them (i06.m1), each with a reply that proves it; can the General step away? */
  loose: { move: string; reply: string; byGeneral: boolean }[];
}

/** After the attacker's `m`: the replies that leave no forced mate within `n` more moves (taking the moved piece first, then General steps). */
export function escapes(p: Position, m: Move, n: number): Move[] {
  const q = makeMove(p, m);
  const general = generalOf(q, q.turn);
  const order = (r: Move) => (r.to === m.to ? 0 : r.from === general ? 1 : 2);
  return legalMoves(q)
    .filter((r) => !hasForcedWin(makeMove(q, r), n))
    .sort((a, b) => order(a) - order(b));
}

/** A wrong attacking move must fail, not only win more slowly: this many further moves are searched for a forced mate. */
export const SLOWER = 4;
/**
 * After the attacker's `m` and the reply `r`: is no mate forced within `SLOWER` more moves? One null-window search; it follows captures
 * further, so it finds a few longer mates too. A wrong move of an item whose prompt states no number of moves needs such a reply.
 */
export function holds(p: Position, m: Move, r: Move): boolean {
  const s = searchAtLeast(makeMove(makeMove(p, m), r), MATE_SCORE / 2, { depth: 2 * SLOWER - 1, maxNodes: LATE_NODES });
  if (!s.complete) throw new Error(`${key(m)} ${key(r)}: the search for a slower mate hits the node limit`);
  return !s.value;
}

/**
 * The side to move mates in one or two with `pattern`: exactly one first move does it (no stalemate win instead), every reply is
 * mated, and after EVERY best defence (fewest mating answers, the combination judge) some mate shows the pure pattern. Null otherwise.
 */
export function attackOf(p: Position, pattern: Pattern): Attack | null {
  if (isGeneralAttacked(p.board, p.turn)) return null;
  const ones = matesIn1(p);
  if (ones.some((m) => !m.check)) return null;
  const kindOf = (m: Move): Attack['kind'] => (p.board[m.to] ? (gives(p, m) ? 'capture+check' : 'capture') : gives(p, m) ? 'check' : 'quiet');
  const loose = (win: string) =>
    legalMoves(p).flatMap((m) => {
      if (key(m) === win || !gives(p, m)) return [];
      const out = escapes(p, m, 2);
      return out.length ? [{ move: key(m), reply: key(out[0]), byGeneral: out.some((r) => r.to !== m.to && p.board[r.from]?.type === 'general') }] : [];
    });
  if (ones.length) {
    const final = makeMove(p, mv(p, ones[0].move));
    if (ones.length > 1 || !isPure(final, pattern)) return null;
    return { moves: 1, first: ones[0].move, kind: kindOf(mv(p, ones[0].move)), final, loose: loose(ones[0].move) };
  }
  const wins = forcedWinMoves(p, 2);
  if (wins.length !== 1) return null;
  const a = makeMove(p, wins[0]);
  const scored = legalMoves(a).map((r) => {
    const b = makeMove(a, r);
    return { r, b, w: matesIn1(b) };
  });
  if (scored.some((x) => x.w.some((m) => !m.check))) return null;
  const fewest = Math.min(...scored.map((x) => x.w.length));
  const best = scored.filter((x) => x.w.length === fewest);
  const shown = best.map((x) => x.w.find((m) => isPure(makeMove(x.b, mv(x.b, m.move)), pattern)));
  if (!best.length || shown.some((m) => !m)) return null;
  return {
    moves: 2,
    first: key(wins[0]),
    kind: kindOf(wins[0]),
    reply: key(best[0].r),
    second: shown[0]!.move,
    replies: scored.length,
    best: best.length,
    final: makeMove(best[0].b, mv(best[0].b, shown[0]!.move)),
    loose: loose(key(wins[0])),
  };
}

// ---------- Defence items ----------

/** The point that must be empty for a Horse on `from` to jump to (or attack) `to`: the Horse's leg. */
const legOf = (from: number, to: number) => (Math.abs(file(to) - file(from)) === 2 ? from + Math.sign(file(to) - file(from)) : from + 9 * Math.sign(to - from));

/**
 * How a move of the defender deals with the threatened move `threat` of `p`: a mate in one, or the first move of a mate in two (first match):
 * - `check`: it gives check, which must be answered first;
 * - `step`: the General moves;
 * - `capture` / `exchange`: it takes an attacker (the piece that mates, checks or holds an exit), which cannot / can be taken back;
 * - `leg`: a piece stands on the Horse's leg, so the jump or the check is gone;
 * - `line`: a piece stands between the checking piece and the General;
 * - `stop`: the threatened move is no longer possible for another reason (its path or its point is blocked);
 * - `guard`: the piece that arrives, or the piece that checks, can be taken when the check comes;
 * - `file`: a piece now stands between the two Generals, so the General may step onto that file;
 * - `exit`: the General has another point to step to when the check comes;
 * - `back`: only the piece that moved can answer the check when it comes, by stepping in between;
 * - `answer`: another piece can answer the check when it comes;
 * - null: the threatened mate in one still works, or (mate in two) the defence works later in the line.
 */
export type Method = 'check' | 'step' | 'capture' | 'exchange' | 'leg' | 'line' | 'stop' | 'guard' | 'file' | 'exit' | 'back' | 'answer';
export function methodOf(p: Position, m: Move, threat: string): Method | null {
  const q = makeMove(p, m);
  if (hasForcedWin(q, 1)) return null;
  if (isGeneralAttacked(q.board, q.turn)) return 'check';
  if (p.board[m.from]!.type === 'general') return 'step';
  const o = flip(p),
    t = mv(o, threat),
    end = makeMove(o, t);
  const mate = anatomy(end);
  const attackers = mate ? mate.needed.filter((s) => s === t.to || mate.checkers.includes(s) || mate.exits.some((x) => x.by.includes(s))) : [t.to];
  const targets = attackers.map((s) => (s === t.to ? t.from : s));
  if (targets.includes(m.to)) return legalMoves(q).some((r) => r.to === m.to) ? 'exchange' : 'capture';
  const a = legalMoves(q).find((x) => key(x) === threat);
  const z = a && makeMove(q, a);
  const horse = (s: number) => end.board[s]!.type === 'horse';
  if (!z || (mate && !isGeneralAttacked(z.board, z.turn))) {
    const k = generalOf(end, end.turn);
    const legs = [...(horse(t.to) ? [legOf(t.from, t.to)] : []), ...(mate?.checkers ?? []).filter(horse).map((s) => legOf(s, k))];
    return legs.includes(m.to) ? 'leg' : mate?.checkers.some((s) => between(s, k)?.includes(m.to)) ? 'line' : 'stop';
  }
  if (!isGeneralAttacked(z.board, z.turn)) return null;
  const replies = legalMoves(z);
  if (replies.some((r) => r.to === a.to || checkersOf(z).includes(r.to))) return 'guard';
  if (!mate) return null;
  const steps = replies.filter((r) => z.board[r.from]!.type === 'general').map((r) => r.to);
  if (!steps.length) return replies.every((r) => r.from === m.to) ? 'back' : 'answer';
  const g = generalOf(z, q.turn);
  return steps.some((s) => file(s) === file(g) && between(g, s)!.includes(m.to)) ? 'file' : 'exit';
}

/** How a move answers the check the mover stands in: `step`, `capture` of the checker, the Horse's `leg`, or a block of its `line`. */
export function answerOf(p: Position, m: Move): 'step' | 'capture' | 'leg' | 'line' | 'answer' {
  if (p.board[m.from]!.type === 'general') return 'step';
  const k = generalOf(p, p.turn);
  const checkers = checkersOf(p);
  if (checkers.includes(m.to)) return 'capture';
  if (checkers.some((s) => p.board[s]!.type === 'horse' && legOf(s, k) === m.to)) return 'leg';
  return checkers.some((s) => between(s, k)?.includes(m.to)) ? 'line' : 'answer';
}

export interface Row {
  move: string;
  /** `unclear`: fails the guard but loses nothing at 6 plies, so no row could be both valid and true: the position is not used. */
  cls: 'target' | 'error' | 'dubious' | 'unclear';
  /** The opponent's forced mate after the move: in 1, in 2, or 0. */
  mate: 0 | 1 | 2;
  /** The moved piece is the General. */
  general: boolean;
}

/** Most nodes of one null-window search of a table row, of one 8-ply search of `lasts`, and of a whole table; a position that needs more is too expensive to prove. */
export const ROW_NODES = 100_000;
export const LATE_NODES = 700_000;
export const TABLE_NODES = 250_000;

/** Is the mover of `m` at most `g` up after `plies` plies, the move included (`g` < 0: at least that far down)? Gains count from the position BEFORE the move. */
const gainAtMost = (p: Position, m: Move, plies: number, g: number, maxNodes = ROW_NODES) =>
  searchAtLeast(makeMove(p, m), -bal(p) - g, { depth: plies - 1, maxNodes });

/**
 * The class of a defender's move. `error`: the opponent mates by force within 2, or ≥ 1 point is lost at 6 plies. Otherwise the
 * move must pass the guard {h: 3, T: 2} (a loss < 2 at 4 plies), else `unclear`. `target`: ≥ 0 at 4 and 6 plies and never 2 down at
 * 5 plies; anything else is `dubious`. Gains count from the position BEFORE the move, so an even exchange that is recaptured is
 * no loss (the i04 / i05 rule counted from the position after it and called every exchange dubious). Null-window searches give
 * the same answer as exact ones for a fraction of the nodes. Null: a search hit the node limit.
 */
export function rowOf(p: Position, m: Move): (Row & { nodes: number }) | null {
  const q = makeMove(p, m);
  const base = { move: key(m), general: p.board[m.from]!.type === 'general' };
  for (const n of [1, 2] as const) if (hasForcedWin(q, n)) return { ...base, cls: 'error', mate: n, nodes: 0 };
  let nodes = 0,
    complete = true;
  const down = (plies: number, g: number) => {
    const r = gainAtMost(p, m, plies, g);
    nodes += r.nodes;
    complete &&= r.complete;
    return r.value;
  };
  let cls: Row['cls'];
  if (down(6, -1)) cls = 'error';
  else if (down(4, -2)) cls = 'unclear';
  else cls = down(4, -0.5) || down(6, -0.5) || down(5, -2) ? 'dubious' : 'target';
  return complete ? { ...base, cls, mate: 0, nodes } : null;
}

/**
 * The longer look at a finished table: does its verdict still hold at 8 plies? Every accepted move is less than 2 points down there
 * (a Soldier at most), and every rejected move that is not mated is still down: an error by at least 1, a dubious move by at least ½, and
 * both by at least 2 when an accepted move is down as well. So no rejected move is as good as an accepted one. False when a search hits the
 * node limit.
 */
export function lasts(p: Position, rows: readonly Row[]): boolean {
  const down = (r: Row, g: number) => {
    const s = gainAtMost(p, mv(p, r.move), 8, g, LATE_NODES);
    return s.complete ? s.value : null;
  };
  const late = rows.filter((r) => r.cls === 'target' && down(r, -0.5) !== false);
  if (late.some((r) => down(r, -2) !== false)) return false;
  return rows.every((r) => r.cls === 'target' || r.mate || down(r, late.length ? -2 : r.cls === 'dubious' ? -0.5 : -1) === true);
}

/**
 * The complete table of a defence position, rows in the order of `legalMoves`. `strict` stops early (null) at an unclear row, over a
 * third accepted, or `maxNodes`; `plain` also when a check is accepted (a delaying check answers the threat only for a move).
 */
export function rowsOf(p: Position, strict = false, maxNodes = TABLE_NODES, plain = false): { rows: Row[]; nodes: number } | null {
  const rows: Row[] = [];
  let nodes = 0,
    ok = 0;
  const ms = legalMoves(p);
  for (const m of plain ? [...ms].sort((a, b) => Number(gives(p, b)) - Number(gives(p, a))) : ms) {
    const r = rowOf(p, m);
    if (!r) return null;
    const { nodes: n, ...row } = r;
    nodes += n;
    rows.push(row);
    if (row.cls === 'target') ok++;
    if (strict && (row.cls === 'unclear' || ok * 3 > ms.length || nodes > maxNodes)) return null;
    if (plain && row.cls === 'target' && gives(p, m)) return null;
  }
  const order = ms.map(key);
  return { rows: rows.sort((a, b) => order.indexOf(a.move) - order.indexOf(b.move)), nodes };
}

/** The defender has nothing better than defending: no forced mate within 2 and no move that wins ≥ 2 within 4 plies. */
export const noOwnWin = (p: Position) => {
  if (hasForcedWin(p, 2)) return false;
  const r = searchAtLeast(p, bal(p) + 2, { depth: 4, maxNodes: ROW_NODES });
  return r.complete && !r.value;
};

export interface Defence {
  /** 1: the opponent threatens mate in one; 2: a forced mate in two and none in one. */
  depth: 1 | 2;
  /** The threatened mating move (depth 2: the first move of the threatened line). */
  threat: string;
  patterns: Pattern[];
  cannon: string | null;
  rows: Row[];
  /** `method` null (depth 2 only): the answer works later in the line and is described by hand. */
  accepted: { move: string; method: Method | null }[];
  /** General steps that are mated within 2 (i06.m2). */
  steps: string[];
  nodes: number;
}

/**
 * The defender to move, not in check and without a win of its own; the opponent has exactly ONE mating move (depth 1), or exactly one
 * first move of a forced mate in 2 (depth 2; its line shows the pattern after every best defence). The complete table follows
 * `rowOf`: no unclear row, at least one accepted move and at most a third of them (`plain`: none of them a check). It also `lasts`.
 */
export function defenceOf(p: Position, wanted?: Pattern, maxNodes = TABLE_NODES, plain = false): Defence | null {
  if (isGeneralAttacked(p.board, p.turn)) return null;
  const o = flip(p);
  const ones = matesIn1(o);
  const ms = legalMoves(p);
  let threat: string, patterns: Pattern[], cannon: string | null, depth: 1 | 2;
  if (ones.length) {
    if (ones.length > 1 || !ones[0].check) return null;
    ({ move: threat, patterns, cannon } = ones[0]);
    depth = 1;
    if (wanted ? !isPure(makeMove(o, mv(o, threat)), wanted) : !patterns.length && !cannon) return null;
  } else {
    if (!hasForcedWin(o, 2)) return null;
    const a = PATTERNS.filter((x) => !wanted || x === wanted).map((x) => ({ x, a: attackOf(o, x) })).filter((x) => x.a);
    if (!a.length) return null;
    threat = a[0].a!.first;
    patterns = a.map((x) => x.x);
    cannon = null;
    depth = 2;
  }
  // cheap facts before the searches: some, but at most half, of the moves stop the mate
  const free = ms.filter((m) => !hasForcedWin(makeMove(p, m), depth));
  if (!free.length || free.length * 2 > ms.length || !noOwnWin(p)) return null;
  const t = rowsOf(p, true, maxNodes, plain);
  if (!t) return null;
  const accepted = t.rows.filter((r) => r.cls === 'target').map((r) => ({ move: r.move, method: methodOf(p, mv(p, r.move), threat) }));
  if (!accepted.length || !lasts(p, t.rows)) return null;
  return { depth, threat, patterns, cannon, rows: t.rows, accepted, steps: t.rows.filter((r) => r.general && r.mate).map((r) => r.move), nodes: t.nodes };
}

export interface InCheck {
  rows: Row[];
  /** Accepted answers that do not move the General: a block or a capture. */
  hold: { move: string; method: ReturnType<typeof answerOf> }[];
  /** General steps the opponent mates within 2 (i06.m2), each with the mating move when it is mate in one. */
  steps: { move: string; mate: 1 | 2; by: string | null; patterns: Pattern[] }[];
  /** Answers that are not mated but lose material (b08.m1). */
  loses: string[];
  nodes: number;
}

/** In check (i06.m2): stepping away with the General is mated, while putting a piece in between or taking the checker holds. */
export function inCheckOf(p: Position): InCheck | null {
  if (!isGeneralAttacked(p.board, p.turn)) return null;
  const ms = legalMoves(p);
  if (ms.length < 3) return null;
  const mated = (m: Move) => p.board[m.from]!.type === 'general' && hasForcedWin(makeMove(p, m), 2);
  if (!ms.some(mated) || ms.every((m) => p.board[m.from]!.type === 'general')) return null;
  const t = rowsOf(p);
  if (!t || t.rows.some((r) => r.cls === 'unclear') || !lasts(p, t.rows)) return null;
  const hold = t.rows.filter((r) => r.cls === 'target' && !r.general).map((r) => ({ move: r.move, method: answerOf(p, mv(p, r.move)) }));
  if (!hold.length) return null;
  const steps = t.rows
    .filter((r) => r.general && r.mate)
    .map((r) => {
      const by = matesIn1(makeMove(p, mv(p, r.move)))[0];
      return { move: r.move, mate: r.mate as 1 | 2, by: by?.move ?? null, patterns: by?.patterns ?? [] };
    });
  return { rows: t.rows, hold, steps, loses: t.rows.filter((r) => r.cls === 'error' && !r.mate).map((r) => r.move), nodes: t.nodes };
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

/** One profile per pattern and `mix` (any of them); `<x>full` = fuller boards (transfer), `<x>lean` = few defenders (quiet attacks). */
type Kind = 'tr' | 'rr' | 'rh' | 'kg' | 'mix';
export type Profile = Kind | `${Kind}full` | `${Kind}lean`;
export const PROFILE_OF: Readonly<Record<Pattern, Kind>> = { trough: 'tr', chariots: 'rr', 'chariot-horse': 'rh', general: 'kg' };

const ALL = Array.from({ length: 90 }, (_, i) => sqn(file(i), rank(i)));
const ranks = (lo: number, hi: number) => ALL.filter((s) => Number(s[1]) >= lo && Number(s[1]) <= hi);
/** A Red home point seen from Black's side. */
const over = (s: string) => `${s[0]}${9 - Number(s[1])}`;
const GENERAL = ['e0', 'e0', 'e0', 'd0', 'f0', 'e1', 'd1', 'f1'];
const ADVISORS = [['d0', 'f0'], ['d0', 'e1'], ['f0', 'e1'], ['e1', 'd2'], ['e1', 'f2'], ['e1'], ['d0'], ['f0'], ['d2'], ['f2'], []];
const ELEPHANTS = [['c0', 'g0'], ['c0', 'e2'], ['g0', 'e2'], ['e2', 'g4'], ['e2', 'c4'], ['c0'], ['g0'], ['e2'], ['a2'], ['i2'], [], []];
const SOLDIERS = ['a3', 'c3', 'e3', 'g3', 'i3', 'a4', 'c4', 'e4', 'g4', 'i4'];
/** Points a developed piece usually stands on (Red's side of the board; the rest of the board is drawn half of the time). */
const HOME = {
  R: ['a0', 'i0', 'b0', 'h0', 'd0', 'f0', 'a1', 'i1', 'd1', 'f1', 'b4', 'h4', 'b6', 'h6', 'd5', 'f5'],
  N: ['b0', 'h0', 'c2', 'g2', 'e2', 'a2', 'i2', 'd3', 'f3', 'e4', 'c4', 'g4', 'e5', 'd4', 'f4'],
  C: ['b2', 'h2', 'e2', 'c2', 'g2', 'd2', 'f2', 'b4', 'h4', 'e4', 'b0', 'h0', 'e6', 'b6', 'h6'],
};

/** Red's attackers near a Black palace, built towards one pattern; near-equal in material unless `lean`; Red to move, or null. */
export function samplePosition(n: number, profile: Profile): Position | null {
  const full = profile.endsWith('full'),
    lean = profile.endsWith('lean');
  const kinds = ['tr', 'rr', 'rh', 'kg'];
  const name = profile.replace(/full|lean/, '');
  const rng = mulberry32(n * 2654435761 + ([...kinds, 'mix'].indexOf(name) * 3 + (full ? 1 : lean ? 2 : 0) + 101) * 7919);
  const int = (k: number) => Math.floor(rng() * k);
  const pick = <T,>(xs: readonly T[]): T => xs[int(xs.length)];
  const kind = name === 'mix' ? pick(kinds) : name;
  const pieces: Record<string, string> = {};
  const place = (letter: string, squares: readonly string[]) => {
    const free = squares.filter((s) => !pieces[s]);
    if (free.length) pieces[pick(free)] = letter;
  };
  // the two palaces: General, Advisors and Elephants on their usual points
  const bk = over(pick(GENERAL));
  pieces[bk] = 'k';
  const side = (letter: string, sets: readonly (readonly string[])[], map: (s: string) => string) => {
    for (const s of pick(sets)) if (!pieces[map(s)]) pieces[map(s)] = letter;
  };
  side('a', ADVISORS, over);
  side('b', ELEPHANTS, over);
  const same = (s: string) => s;
  if (kind === 'kg') place('K', [...'def'].flatMap((f) => (f === bk[0] ? [] : [`${f}0`, `${f}0`, `${f}1`, `${f}2`])));
  else place('K', GENERAL);
  side('A', full ? ADVISORS : [...ADVISORS, [], [], []], same);
  side('B', full ? ELEPHANTS : [...ELEPHANTS, [], [], []], same);
  // the attackers
  const chariot = () => place('R', int(5) < 3 ? ranks(5, 9) : ranks(0, 9));
  const near = ranks(4, 9).filter((s) => s !== bk);
  if (kind === 'tr') {
    const left = int(2) === 0;
    const jump = left ? ['a7', 'a9', 'b6', 'd6', 'e7'] : ['i7', 'i9', 'h6', 'f6', 'e7'];
    place('N', int(10) < 3 ? [left ? 'c8' : 'g8'] : jump);
    if (int(10) < 9) chariot();
    if (int(10) < 4) place(pick(['P', 'C', 'P', 'N']), near);
  } else if (kind === 'rr') {
    chariot();
    chariot();
    if (int(10) < 2) place(pick(['P', 'C', 'N']), near);
  } else if (kind === 'rh') {
    chariot();
    place('N', near);
    if (int(10) < 2) place(pick(['P', 'C']), near);
  } else {
    chariot();
    if (int(10) < 6) place(pick(['N', 'P', 'C', 'N']), near);
  }
  const total = (red: boolean) =>
    Object.values(pieces).reduce((sum, l) => {
      const type = ({ r: 'chariot', n: 'horse', c: 'cannon', a: 'advisor', b: 'elephant', p: 'soldier', k: null } as const)[l.toLowerCase() as 'r'];
      return (l === l.toUpperCase()) === red && type ? sum + PIECE_VALUES[type] : sum;
    }, 0);
  const add = (letter: 'R' | 'N' | 'C', red: boolean) => {
    const home = red ? HOME[letter] : HOME[letter].map(over);
    place(red ? letter : letter.toLowerCase(), int(2) === 0 ? home : ALL);
  };
  const soldiers = (red: boolean, count: number) => {
    for (let i = count; i > 0; i--) place(red ? 'P' : 'p', int(10) < 7 ? (red ? SOLDIERS : SOLDIERS.map(over)) : red ? ranks(5, 8) : ranks(1, 4));
  };
  if (full) {
    for (const red of [true, false]) add(pick(['N', 'C', 'R']), red);
    if (int(2) === 0) for (const red of [true, false]) add(pick(['N', 'C']), red);
  }
  soldiers(true, int(3) + (full ? 1 : 0));
  soldiers(false, int(3) + (full ? 1 : 0));
  if (lean && int(2) === 0) add(pick(['N', 'C']), false);
  // near-equal material: the side that is more than two points behind gets a piece
  for (let i = 0; i < 4 && !lean; i++) {
    const diff = total(true) - total(false);
    if (Math.abs(diff) <= 2) break;
    const gap = Math.abs(diff);
    add(gap >= 7 ? 'R' : pick(['N', 'C']), diff < 0);
  }
  let pos: Position;
  try {
    pos = positionFromPieces(pieces, 'red');
  } catch {
    return null;
  }
  if (placementProblems(pos.board).length || isGeneralAttacked(pos.board, 'black') || isGeneralAttacked(pos.board, 'red')) return null;
  if (legalMoves(pos).length < 8 || legalMoves(flip(pos)).length < 5) return null;
  return pos;
}

/** The position before the quiet move `from`-`to` of the side to move: its piece goes back. Null when that is no legal position. */
export function takeBack(p: Position, from: number, to: number): Position | null {
  const x = p.board[to];
  if (x?.color !== p.turn || p.board[from]) return null;
  const board = p.board.map((y, s) => (s === from ? x : s === to ? null : y));
  if (!pseudoLegalTargets(board, from).includes(to) || placementProblems(board).length) return null;
  return isGeneralAttacked(board, 'red') || isGeneralAttacked(board, 'black') ? null : { ...p, board };
}

/** `"<n>:<profile>[:back=<move>][:def|:after=<move>][:black]"` → the position, the learner to move. */
export function sample(seed: string): Position | null {
  const [n, profile, ...mods] = seed.split(':');
  const value = (name: string) => mods.find((m) => m.startsWith(`${name}=`))?.slice(name.length + 1);
  let p = samplePosition(Number(n), profile as Profile);
  const back = value('back')?.split('-').map(squareIndex);
  if (p && back) p = takeBack(p, back[0], back[1]);
  if (!p) return null;
  if (mods.includes('def')) p = flip(p);
  const played = value('after');
  if (played) p = makeMove(p, mv(p, played));
  return mods.includes('black') ? swapColours(p) : p;
}

/** The pieces of `squares` as "Rc9 Hg8" (internal notation of the plan and the generator output). */
export const cast = (p: Position, squares: readonly number[]) =>
  squares.map((s) => `${{ general: 'K', advisor: 'A', elephant: 'E', horse: 'H', chariot: 'R', cannon: 'C', soldier: 'P' }[p.board[s]!.type]}${squareName(s)}`).join(' ');
