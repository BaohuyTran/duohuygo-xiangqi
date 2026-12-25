// TEST-ONLY: complete tables of small endgames (unit i10, S3.7.c); never import it from app code.
//
// A search that looks N moves deep can prove "this wins", never "this does not win". An elementary endgame has so few positions that all
// of them can be listed. `solveEndgame(roots)` plays every legal move of the ENGINE from the given positions until nothing new appears and
// then works backwards from the positions without a legal move (checkmate or stalemate: a loss for the side to move). The answer for every
// listed position is exact under the engine's rules:
//  - `win`   the side to move can force it, in `moves` own moves at the latest and not sooner against the best defence;
//  - `loss`  the opponent can force it; `moves` = the opponent's moves until then, against the longest resistance;
//  - `open`  neither side can force anything, however long they play.
// Repetition is the only rule the engine does not know. A forced win never repeats a position, so `win` and `loss` stand. An `open` result
// could only change if the holding side had to check for ever (perpetual check loses): use the table where that side has no piece that can
// give check (General, Advisors, Elephants).
import { isGeneralAttacked, legalMoves, makeMove, opposite, pseudoLegalTargets, type Board, type Color, type Move, type Piece, type Position } from '../engine';

export type Outcome = { readonly kind: 'win' | 'loss'; readonly moves: number } | { readonly kind: 'open' };

export interface MoveOutcome {
  readonly move: Move;
  /** For the side that plays the move. */
  readonly outcome: Outcome;
}

export interface EndgameTable {
  /** Listed positions (both sides to move). */
  readonly size: number;
  /** Every listed position, in the order in which it was found. */
  positions(): IterableIterator<Position>;
  /** Is the position listed? */
  has(pos: Position): boolean;
  /** The exact result for the side to move; throws for a position that is not in the table. */
  outcome(pos: Position): Outcome;
  /** The result of every legal move, for the side to move: a win in n counts this move. */
  moves(pos: Position): MoveOutcome[];
}

/**
 * The listed positions whose result does not follow from the results after their moves; of every `step` positions it looks at one, number `part`. If a whole table has
 * none, every result in it is right, however it was found: a win in 1 leaves no legal move; by induction over n a win in n is forced and no faster win exists; and a
 * side that can always move to an `open` position is never beaten.
 */
export function contradictions(t: EndgameTable, step = 1, part = 0): Position[] {
  const wrong: Position[] = [];
  let i = 0;
  for (const p of t.positions()) {
    if (i++ % step !== part) continue;
    let win = Infinity;
    let loss = 0;
    let open = false;
    for (const m of legalMoves(p)) {
      const o = t.outcome(makeMove(p, m));
      if (o.kind === 'loss') win = Math.min(win, o.moves + 1);
      else if (o.kind === 'win') loss = Math.max(loss, o.moves);
      else open = true;
    }
    const o = t.outcome(p);
    if (!(win < Infinity ? o.kind === 'win' && o.moves === win : open ? o.kind === 'open' : o.kind === 'loss' && o.moves === loss)) wrong.push(p);
  }
  return wrong;
}

const TYPES = ['general', 'advisor', 'elephant', 'horse', 'chariot', 'cannon', 'soldier'] as const;
const kindOf = (p: Piece) => TYPES.indexOf(p.type) + (p.color === 'red' ? 0 : 7);
const OFF = 90;

/** Numbers stay exact below 2^53: at most 7 pieces. */
const MAX_PIECES = 7;

/** Grows by doubling; plain arrays of tens of millions of numbers are too slow. */
class Ints {
  data = new Int32Array(1 << 16);
  length = 0;
  push(v: number) {
    if (this.length === this.data.length) {
      const next = new Int32Array(this.data.length * 2);
      next.set(this.data);
      this.data = next;
    }
    this.data[this.length++] = v;
  }
}

/** Position number → position, by open addressing: a Map of millions of numbers beyond 2^31 is several times slower. */
class Index {
  private keys = new Float64Array(1 << 17).fill(-1);
  private values = new Int32Array(1 << 17);
  private used = 0;
  private slot(n: number): number {
    const mask = this.keys.length - 1;
    // Mixes the low 32 bits with the rest of the number (up to 2^53).
    let h = (Math.imul(n | 0, 0x9e3779b1) ^ Math.imul((n / 4294967296) | 0, 0x85ebca6b)) >>> 0;
    for (h = (h ^ (h >>> 15)) & mask; this.keys[h] !== -1 && this.keys[h] !== n; h = (h + 1) & mask);
    return h;
  }
  get(n: number): number | undefined {
    const h = this.slot(n);
    return this.keys[h] === n ? this.values[h] : undefined;
  }
  /** `n` must be new. */
  add(n: number, id: number) {
    if (this.used * 2 >= this.keys.length) {
      const { keys, values } = this;
      this.keys = new Float64Array(keys.length * 2).fill(-1);
      this.values = new Int32Array(keys.length * 2);
      for (let i = 0; i < keys.length; i++) {
        if (keys[i] === -1) continue;
        const h = this.slot(keys[i]);
        this.keys[h] = keys[i];
        this.values[h] = values[i];
      }
    }
    const h = this.slot(n);
    this.keys[h] = n;
    this.values[h] = id;
    this.used++;
  }
}

const emptyBoard = (): Board => Array.from({ length: 90 }, () => null);

export function solveEndgame(roots: readonly Position[], limit = 4_000_000): EndgameTable {
  // The pieces of all roots must be the same set; a captured piece stands on OFF.
  const slots = roots[0].board.filter((p): p is Piece => p !== null).sort((a, b) => kindOf(a) - kindOf(b));
  if (slots.length > MAX_PIECES) throw new Error(`an endgame table takes at most ${MAX_PIECES} pieces`);
  const kinds = slots.map(kindOf);

  /** Number of a position: the squares of the pieces in the order of `slots` (equal pieces in rising order), then the side to move. */
  const numberOf = (squares: ArrayLike<number>, turn: Color): number => {
    let n = 0;
    for (let s = 0; s < kinds.length; s++) n = n * 91 + squares[s];
    return n * 2 + (turn === 'red' ? 0 : 1);
  };
  /** The squares of a board in that order, or null when it holds a piece that the table does not have. */
  const squaresOf = (board: Board): number[] | null => {
    const squares = slots.map(() => OFF);
    for (let at = 0; at < board.length; at++) {
      const p = board[at];
      if (!p) continue;
      const s = kinds.findIndex((k, i) => k === kindOf(p) && squares[i] === OFF);
      if (s < 0) return null;
      squares[s] = at;
    }
    return squares;
  };

  const index = new Index();
  const boards: Int8Array[] = [];
  const turns = new Ints();
  const place = (squares: ArrayLike<number>, turn: Color): number => {
    const n = numberOf(squares, turn);
    const known = index.get(n);
    if (known !== undefined) return known;
    const id = boards.length;
    if (id >= limit) throw new Error(`the table grows beyond ${limit} positions`);
    index.add(n, id);
    boards.push(Int8Array.from(squares));
    turns.push(turn === 'red' ? 0 : 1);
    return id;
  };
  for (const r of roots) {
    const squares = squaresOf(r.board);
    if (!squares) throw new Error('all roots of an endgame table need the same pieces');
    place(squares, r.turn);
  }

  // Forward: every legal move of every position (`first[i]`..`first[i + 1]` are the successors of position i).
  const first = new Ints();
  const next = new Ints();
  const board = emptyBoard();
  const moved = new Int8Array(slots.length);
  /** Puts the piece in slot `s` on `to` and keeps equal pieces in rising order. */
  const set = (s: number, to: number) => {
    for (; s > 0 && kinds[s - 1] === kinds[s] && moved[s - 1] > to; s--) moved[s] = moved[s - 1];
    for (; s + 1 < kinds.length && kinds[s + 1] === kinds[s] && moved[s + 1] < to; s++) moved[s] = moved[s + 1];
    moved[s] = to;
  };
  for (let i = 0; i < boards.length; i++) {
    first.push(next.length);
    const packed = boards[i];
    const turn: Color = turns.data[i] === 0 ? 'red' : 'black';
    for (let s = 0; s < slots.length; s++) if (packed[s] !== OFF) board[packed[s]] = slots[s];
    for (let s = 0; s < slots.length; s++) {
      const from = packed[s];
      if (from === OFF || slots[s].color !== turn) continue;
      for (const to of pseudoLegalTargets(board, from)) {
        const captured = board[to];
        board[to] = slots[s];
        board[from] = null;
        if (!isGeneralAttacked(board, turn)) {
          moved.set(packed);
          // The captured piece is of another kind, so slot `s` still holds the piece that moves.
          if (captured) set(packed.indexOf(to), OFF);
          set(s, to);
          next.push(place(moved, opposite(turn)));
        }
        board[from] = slots[s];
        board[to] = captured;
      }
    }
    for (let s = 0; s < slots.length; s++) if (packed[s] !== OFF) board[packed[s]] = null;
  }
  first.push(next.length);
  const size = boards.length;

  // Backward: predecessors, then results in rising distance (plies until the side to move has no legal move).
  const degree = new Int32Array(size + 1);
  for (let e = 0; e < next.length; e++) degree[next.data[e] + 1]++;
  for (let i = 0; i < size; i++) degree[i + 1] += degree[i];
  const back = new Int32Array(next.length);
  const fill = degree.slice();
  for (let i = 0; i < size; i++) for (let e = first.data[i]; e < first.data[i + 1]; e++) back[fill[next.data[e]]++] = i;
  /** -1 open; even: loss for the side to move in that many plies; odd: win. */
  const plies = new Int32Array(size).fill(-1);
  const left = new Int32Array(size);
  const queue = new Int32Array(size);
  let tail = 0;
  for (let i = 0; i < size; i++) {
    left[i] = first.data[i + 1] - first.data[i];
    if (left[i] === 0) {
      plies[i] = 0;
      queue[tail++] = i;
    }
  }
  for (let head = 0; head < tail; head++) {
    const i = queue[head];
    for (let e = degree[i]; e < degree[i + 1]; e++) {
      const p = back[e];
      if (plies[p] >= 0) continue;
      if (plies[i] % 2 === 0 || --left[p] === 0) {
        plies[p] = plies[i] + 1;
        queue[tail++] = p;
      }
    }
  }

  const find = (pos: Position): number | undefined => {
    const squares = squaresOf(pos.board);
    return squares ? index.get(numberOf(squares, pos.turn)) : undefined;
  };
  const idOf = (pos: Position): number => {
    const id = find(pos);
    if (id === undefined) throw new Error('the position is not in the table');
    return id;
  };
  const outcomeOf = (id: number): Outcome =>
    plies[id] < 0 ? { kind: 'open' } : plies[id] % 2 === 1 ? { kind: 'win', moves: (plies[id] + 1) / 2 } : { kind: 'loss', moves: plies[id] / 2 };

  return {
    size,
    *positions() {
      for (let i = 0; i < size; i++) {
        const squares = emptyBoard();
        boards[i].forEach((at, s) => {
          if (at !== OFF) squares[at] = slots[s];
        });
        yield { board: squares, turn: turns.data[i] === 0 ? 'red' : 'black', halfmoveClock: 0, fullmoveNumber: 1 };
      }
    },
    has: (pos) => find(pos) !== undefined,
    outcome: (pos) => outcomeOf(idOf(pos)),
    moves: (pos) => {
      const out: MoveOutcome[] = [];
      for (let from = 0; from < 90; from++) {
        if (pos.board[from]?.color !== pos.turn) continue;
        for (const to of pseudoLegalTargets(pos.board, from)) {
          const after = makeMove(pos, { from, to });
          if (isGeneralAttacked(after.board, pos.turn)) continue;
          const o = outcomeOf(idOf(after));
          out.push({ move: { from, to }, outcome: o.kind === 'open' ? o : o.kind === 'loss' ? { kind: 'win', moves: o.moves + 1 } : { kind: 'loss', moves: o.moves } });
        }
      }
      return out;
    },
  };
}
