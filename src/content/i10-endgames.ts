// TEST-ONLY: the endgames of unit i10 (S3.7.c) written as short strings, and their exact results. Never import it from app code.
import { legalMoves, makeMove, opposite, parseSquare, squareName, type Board, type Color, type Move, type PieceType, type Position } from '../engine';
import { solveEndgame, type EndgameTable, type Outcome } from './endgame-table';

const TYPES: Readonly<Record<string, PieceType>> = { k: 'general', a: 'advisor', b: 'elephant', r: 'chariot', p: 'soldier' };

/** The same position with the colours swapped: the board turned by ranks, the other side to move. */
export const swapped = (p: Position): Position => ({
  ...p,
  turn: opposite(p.turn),
  board: p.board.map((_, i) => {
    const piece = p.board[(9 - Math.floor(i / 9)) * 9 + (i % 9)];
    return piece && { ...piece, color: opposite(piece.color) };
  }),
});

/**
 * The position of a seed: `Kf1 Pc7 kd8` = Red General f1, Red Soldier c7, Black General d8, Red to move (capitals are Red, `b` is an
 * Elephant). A last word `b` gives the move to Black, `swap` swaps the colours: seeds are written with Red as the stronger side.
 */
export function position(seed: string): Position {
  const words = seed.split(' ');
  const swap = words.at(-1) === 'swap' && words.pop();
  const turn: Color = words.at(-1) === 'b' ? (words.pop(), 'black') : 'red';
  const board: Board = Array.from({ length: 90 }, () => null);
  for (const w of words) {
    const color: Color = w[0] === w[0].toUpperCase() ? 'red' : 'black';
    for (const s of w.slice(1).split(',')) board[parseSquare(s)] = { type: TYPES[w[0].toLowerCase()], color };
  }
  const p: Position = { board, turn, halfmoveClock: 0, fullmoveNumber: 1 };
  return swap ? swapped(p) : p;
}

export const key = (m: Move) => `${squareName(m.from)}-${squareName(m.to)}`;
export const parse = (k: string): Move => ({ from: parseSquare(k.slice(0, 2)), to: parseSquare(k.slice(3)) });
export const after = (p: Position, k: string): Position => makeMove(p, parse(k));
const turned = (k: string) => k.replace(/\d/g, (r) => String(9 - Number(r)));

/** How the side to move stands: `n` > 0 it can force a win in n moves of its own, `n` < 0 it loses in −n moves of the opponent, 0 neither. */
export type Result = number;
const number = (o: Outcome): Result => (o.kind === 'open' ? 0 : o.kind === 'win' ? o.moves : -o.moves);

const pieces = (p: Position) => p.board.flatMap((x) => (x ? [`${x.color}${x.type}`] : [])).sort().join();
const HOLDER = ['general', 'advisor', 'elephant'];
/** The side with a piece that can give check, or null when both or neither have one. */
export function stronger(p: Position): Color | null {
  const can = (c: Color) => p.board.some((x) => x?.color === c && !HOLDER.includes(x.type));
  return can('red') === can('black') ? null : can('red') ? 'red' : 'black';
}

export interface Results {
  /** The result for the side to move, which must have a legal move (without one it has lost). */
  of(p: Position): Result;
  /** The result of every legal move, for the side that plays it: a win in n counts this move. */
  moves(p: Position): Map<string, Result>;
  /** The tables behind the answers, one for each set of pieces of the roots. */
  tables(): readonly EndgameTable[];
}

/**
 * The exact results of every position that can arise from `roots`. All roots with the same pieces share one table; it is built when it is
 * first needed.
 */
export function resultsFrom(roots: readonly Position[]): Results {
  const waiting = new Map<string, Position[]>();
  for (const r of roots) {
    const p = stronger(r) === 'black' ? swapped(r) : r;
    waiting.set(pieces(p), [...(waiting.get(pieces(p)) ?? []), p]);
  }
  const tables: EndgameTable[] = [];
  /** Builds the next table, or null when all are there. */
  const build = (): EndgameTable | null => {
    for (const [k, list] of waiting) {
      waiting.delete(k);
      tables.push(solveEndgame(list));
      return tables.at(-1)!;
    }
    return null;
  };
  // After a capture the position is still in the table of its root: look for the table that lists it.
  const tableOf = (p: Position): EndgameTable => {
    for (const t of tables) if (t.has(p)) return t;
    for (let t = build(); t; t = build()) if (t.has(p)) return t;
    throw new Error('the position does not arise from an i10 endgame');
  };
  return {
    tables() {
      while (build());
      return tables;
    },
    of(p) {
      const q = stronger(p) === 'black' ? swapped(p) : p;
      if (!legalMoves(q).length) throw new Error('the game is over');
      return number(tableOf(q).outcome(q));
    },
    moves(p) {
      const swap = stronger(p) === 'black';
      const q = swap ? swapped(p) : p;
      return new Map(tableOf(q).moves(q).map((m) => [swap ? turned(key(m.move)) : key(m.move), number(m.outcome)]));
    },
  };
}
