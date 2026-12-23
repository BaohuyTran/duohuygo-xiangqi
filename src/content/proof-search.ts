// TEST-ONLY searches for the content proofs (pilot-*.test.ts with their helper and pattern files, and the dev-time scripts
// that use those); never import it from app code.
//
// The proofs ask for exact scores of hundreds of moves and replies, often the same one in several assertions. The
// functions here have the names, arguments and answers of the ones they stand in for, in a fraction of the time:
//  - `moveScore` / `searchScore` equal the engine's (src/engine/solver.ts). They run the analysis search, whose contract
//    is exactly that equality (src/analysis/search.ts), with its transposition table;
//  - `search`, `searchMove`, `searchAtLeast` are the analysis functions, `syncSafety` is the guard of decision-table.ts;
//  - results are remembered by everything they depend on (board, side to move, move, limits, threshold or guard), and
//    computed from nothing else.
// proof-search.test.ts compares them with the engine and the analysis layer on content positions.
import { materialBalance, toFen, type Move, type Position } from '../engine';
import * as analysis from '../analysis/search';
import type { SearchResult } from '../analysis/search';
import type { SafetyCheck } from '../lessons/answers';
import * as decisionTable from '../lessons/decision-table';
import { resolveGuard } from '../lessons/guard';

/** Limits that name a result completely: another evaluation or an abort flag would change the answer, not its key. */
export interface ProofLimits {
  readonly depth: number;
  readonly maxNodes?: number;
  readonly evaluate?: never;
  readonly abort?: never;
}

/** Forget everything at this size, so that a dev-time search over many seeds does not grow without bound. */
const MAX_REMEMBERED = 200_000;
const results = new Map<string, unknown>();

function remember<T>(question: string, pos: Position, compute: () => T): T {
  // Board and side to move; the move counters change no answer.
  const key = `${toFen(pos).split(' ', 2).join(' ')} ${question}`;
  if (!results.has(key)) {
    if (results.size >= MAX_REMEMBERED) results.clear();
    results.set(key, compute());
  }
  return results.get(key) as T;
}
const moveKey = (m: Move) => `${m.from}-${m.to}`;

export const search = (pos: Position, { depth, maxNodes }: ProofLimits): SearchResult =>
  remember(`best depth ${depth} nodes ${maxNodes}`, pos, () => analysis.search(pos, { depth, maxNodes }));

export const searchMove = (pos: Position, move: Move, { depth, maxNodes }: ProofLimits): SearchResult =>
  remember(`move ${moveKey(move)} depth ${depth} nodes ${maxNodes}`, pos, () => analysis.searchMove(pos, move, { depth, maxNodes }));

export const searchAtLeast = (pos: Position, threshold: number, { depth, maxNodes }: ProofLimits): ReturnType<typeof analysis.searchAtLeast> =>
  remember(`at least ${threshold} depth ${depth} nodes ${maxNodes}`, pos, () => analysis.searchAtLeast(pos, threshold, { depth, maxNodes }));

/** The engine's `searchScore(pos, depth)`. */
export const searchScore = (pos: Position, depth: number): number => search(pos, { depth }).score;

/** The engine's `moveScore(pos, move, depth)`. */
export const moveScore = (pos: Position, move: Move, depth: number): number => searchMove(pos, move, { depth }).score;

/**
 * Has the side to move a move that gains ≥ `gain` at `depth` (≥ 1)? The answer of
 * `legalMoves(pos).some((m) => moveScore(pos, m, depth) - materialBalance(pos.board, pos.turn) >= gain)` from ONE
 * null-window search: the score of the position is the score of its best move.
 */
export const someMoveGains = (pos: Position, depth: number, gain: number): boolean =>
  searchAtLeast(pos, materialBalance(pos.board, pos.turn) + gain, { depth }).value;

/** The safety guard with its runtime node limits, `syncSafety()` of src/lessons/decision-table.ts. */
export const syncSafety = (): SafetyCheck => (pos, move, spec) =>
  remember(`guard ${moveKey(move)} ${Object.entries(resolveGuard(spec)).join(' ')}`, pos, () => decisionTable.syncSafety()(pos, move, spec));
