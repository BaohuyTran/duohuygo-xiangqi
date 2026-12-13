// Content checks of unit i01 "Piece activity and coordination" (S3.5.a): lessons i01l1–i01l3, the practical task
// i01-g1 and the check pool i01-check (the S2.16 items i01-c01 / i01-c02 kept, 14 items added). The validator, the pool
// validator and the release test run on it with everything else; this file pins what 02 i01 needs: the ladder, the
// colours, the misconceptions i01.m1 / i01.m2, and, for EVERY table, the rule the Intermediate decisions follow:
//  - accepted rows pass the item's guard (guardForUnit('i01'): h 2, k 2, T 2, missed gain = free captures), meet the
//    predicate (a mobility objective), keep the material at depth 4 (≥ 0) and are > −1 at 6 plies (the move + 5 plies; here: ≥ 0);
//  - an authored `error` fails the guard or loses ≥ 1 at 6 plies; a trade (−½ at 6 plies) is an authored `dubious`;
//  - the positions are quiet: no legal move gains ≥ T (2) at depth 2 or 4, so no winning move is refused.
// i01 has no mate claims (a quiet unit): no item carries a `claim`, and no accepted move allows a forced mate within 2.
// The §5.7 checks of i01-g1: `npx tsx scripts/verify-practical.ts i01 --runs 20`.
import { describe, expect, it } from 'vitest';
import { hasForcedWin, legalMoves, makeMove, materialBalance, moveScore, parseFen, squareName, START_FEN, toFen, type Move, type Position } from '../engine';
import { searchAtLeast } from '../analysis/search';
import { evaluatePredicate, type Predicate } from '../analysis/judge';
import { pieceMobility } from '../analysis/features';
import { assembleCheckForm } from '../assessment/checks';
import { positionOf } from '../lessons/answers';
import { syncSafety } from '../lessons/decision-table';
import { isAccepted } from '../lessons/decision';
import { messages } from '../i18n/messages';
import { formatMove } from '../notation/format';
import { nearDuplicate } from './near-duplicate';
import { normalKey } from './normalize';
import { poolFiles } from './pools';
import { allUnits } from './index';
import type { AssessmentItem, ChoiceExercise, DecisionExercise, Exercise, LineLearnerNode, LineOpponentNode, MoveTableEntry, PlayExercise, Unit } from './types';

const i01 = allUnits.find((u) => u.id === 'i01') as Unit;
const lessonItems = i01.lessons.flatMap((l) => l.exercises);
const pool = poolFiles['i01-check'].items as AssessmentItem[];
const PILOT = ['i01-c01', 'i01-c02'];
const newPool = pool.filter((i) => !PILOT.includes(i.id!));
const everyItem: Exercise[] = [...lessonItems, ...pool];
const byId = (id: string) => everyItem.find((e) => e.id === id) as Exercise;
const texts = messages as Record<string, { en: string; vi: string }>;

// @@SEQ-START
/** Self-play move sequences from the start position (safe-sparring(1, 1.0) both sides) that reach each item's position. */
const SEQ: Record<string, string> = {
  'i01l1-01': 'b2-e2 e9-e8 h2-h1 b7-e7 h1-f1 a9-a8 h0-g2 b9-c7 e2-f2 c9-a7 f2-f4 e8-e9 f4-f5 h7-h8 f1-a1 a7-c9',
  'i01l1-02': 'b2-e2 g6-g5 h2-h3 h7-c7 e2-a2 b7-b8 c0-e2 c6-c5 h0-g2 a6-a5 b0-c2 b8-b5 a0-c0 g9-e7 g0-i2 b5-b7 h3-h2 b7-b1 d0-e1 c7-d7 c0-c1 b1-b8 g3-g4 i9-i7 g2-f4 a9-a6',
  'i01l1-03': 'b0-c2 b7-b5 g3-g4 h7-h8 g0-e2 d9-e8 a0-a1 e8-d9 a1-a2 i6-i5 b2-b3 b5-a5 a2-b2 a5-f5 h0-g2 f5-f8 d0-e1',
  'i01l1-04': 'b0-c2 h7-h5 h2-h4 b7-f7 a0-b0 g6-g5 g0-e2 g5-g4 h4-i4 f7-i7 i4-i7 h9-i7 b2-b6 i7-g8 i0-i1 g4-f4 e3-e4 c9-a7 h0-g2 g9-i7 g2-e1 b9-d8 e2-c4 i9-g9 b6-b4 h5-d5 c0-e2 d8-f7 b0-b2 a7-c5 e2-g0 d5-g5 b4-b7',
  'i01l1-05': 'h2-h6 b7-d7 i3-i4 a9-a8 b2-a2 c9-a7 f0-e1 a8-f8 e1-d2 d7-d4 b0-c2 h7-h8 e0-e1 d4-d5 h0-i2 d5-d8 g0-e2 d8-d5 a2-b2 b9-d8 i0-e0 d5-e5 e0-g0 h8-i8 g0-g2',
  'i01l1-06': 'c3-c4 h7-i7 b2-b5 b7-g7 c0-a2 g7-f7 h2-h3 f9-e8 a0-a1 i7-h7 d0-e1 b9-a7 a1-b1 f7-f6 b5-f5 c9-e7 e0-d0 a9-c9 b1-b6 h9-g7 a3-a4 f6-f7 d0-d1 i9-i8 h3-h1 c9-b9 b6-b9 a7-b9 d1-d2 i6-i5',
  'i01l2-01': 'e0-e1 a6-a5 e1-e2 b7-b0 a0-b0 f9-e8 b2-c2 h7-h0 i0-h0 i9-i8 h2-h3 i8-f8 c2-c6 f8-f0 a3-a4 g9-e7 c0-a2 f0-f8',
  'i01l2-02': 'b2-f2 h7-e7 i3-i4 i6-i5 c3-c4 b7-a7 b0-c2 i5-i4 f2-f6 g6-g5 f6-f8 a7-c7 g0-e2 i9-i5 h0-g2 e7-f7 i0-h0 e6-e5',
  'i01l2-03': 'g0-e2 g9-i7 h2-h3 b9-a7 b2-b6 e9-e8 c0-a2 e8-f8 a3-a4 h9-g7 e2-g0 i6-i5 b6-b4 b7-b9 b4-b6 f9-e8 f0-e1 b9-b8 b6-b4 c6-c5 h0-g2 b8-c8 g2-h0 i9-g9 b4-e4 g9-g8 g3-g4',
  'i01l2-04': 'h2-h6 h7-f7 h6-h3 i9-i8 b2-b1 a6-a5 b1-h1 h9-g7 b0-c2 i8-c8 c3-c4 b7-b2 e0-e1 f7-a7 a0-a2 c8-b8 h1-i1 g6-g5 i1-f1 a7-f7 f1-h1 a9-a7 a2-a0 f9-e8 c2-b0 b2-d2 h3-h4 a7-d7 e1-e0',
  'i01l2-05': 'b2-b9 a9-b9 h2-i2 d9-e8 i2-i1 a6-a5 g3-g4 e9-d9 i1-b1 b7-e7 b1-d1 h7-h6 b0-a2 c6-c5 g4-g5 h6-h8 c3-c4',
  'i01l2-06': 'b2-c2 b7-b8 g3-g4 b8-b4 c2-c6 h7-d7 h2-f2 d7-g7 c6-c5 a6-a5 e0-e1 b4-d4 c0-a2 g9-e7 c5-f5 a9-a8 i0-i1 i9-i7 i1-i2 a5-a4 e1-f1 i7-i9 f5-f4 g7-g4 f4-a4 d4-d2 i2-i0 g6-g5 a4-c4 i6-i5 c4-c6 d2-d7 b0-d1 i9-i8 a0-b0 b9-a7 c6-b6 i8-b8 f2-i2',
  'i01l3-01': 'b2-b1 b7-d7 h2-a2 d7-d6 g0-e2 d6-d5 c3-c4 d5-d3 a2-b2 h7-i7 f0-e1 i7-g7 h0-g2 g7-i7 a3-a4 i7-a7 g2-i1 d3-d7 e2-g4 f9-e8 b2-b8 d7-f7',
  'i01l3-02': 'h2-d2 h7-h6 b2-b6 g9-e7 b0-c2 h6-h8 d0-e1 i9-i8 b6-e6 f9-e8 a3-a4 h8-h2 c2-a1 i8-g8 d2-d4 h2-h8 d4-b4 b9-c7 e6-f6 g8-f8 f6-f2 a9-a8 h0-g2 a8-a9 f2-a2 g6-g5 a2-e2 b7-a7 i3-i4',
  'i01l3-03': 'h2-f2 f9-e8 i3-i4 h7-g7 b2-b1 b7-b2 f0-e1 g9-i7 f2-f4 g6-g5 f4-f0 h9-f8 f0-f4 e8-d7 h0-g2 b2-b4 f4-c4 c9-a7',
  'i01l3-04': 'i3-i4 b7-f7 h2-e2 f7-f1 b2-b4 a9-a8 b4-e4 g9-e7 f0-e1 h7-i7 c3-c4 f1-f6 h0-i2 a8-e8 e4-h4 i9-i8 h4-h2 i7-i4 i2-h0 i8-h8 h0-g2 i4-i5 b0-c2 h9-f8 c4-c5 e8-b8 c5-c6 a6-a5 c6-d6 f6-d6 e1-f0 h8-h5 a3-a4 h5-h9 e3-e4 i5-c5 a4-a5 d6-b6',
  'i01l3-05': 'h2-h1 c9-a7 c0-a2 b7-b0 a0-b0 g9-i7 e0-e1 a7-c5 h1-i1 i7-g9 b2-i2 i6-i5 i2-b2 h7-h3 e1-f1 e9-e8 b0-b1 b9-a7 b1-a1 a7-b9 h0-g2 h9-g7 e3-e4 e6-e5 i1-i2 c5-e7 a1-e1 a9-a8 i3-i4 h3-h5',
  'i01l3-06': 'g0-e2 b7-d7 e2-g0 d7-c7 d0-e1 h7-h6 g3-g4 h6-h0 i0-h0 c9-a7 h0-i0 c7-i7 b2-a2 d9-e8 a2-d2 g6-g5 d2-a2 a7-c9 a2-g2 e8-d7 i0-h0 i6-i5 h2-h1 i5-i4 h1-h7 h9-g7 g2-h2 c9-a7 g0-i2 c6-c5 h2-b2 e6-e5 b2-d2 b9-c7 h7-h5',
  'i01-g1': 'g0-e2 h9-g7 b2-b9 h7-h0 f0-e1 h0-h1 b9-b8 b7-a7 h2-h6 d9-e8 e0-f0 e9-d9 e1-f2 h1-g1 i0-h0 g9-i7 a3-a4 a7-a8 b8-b1 g1-c1 b1-b4 e6-e5 a0-a2',
  'i01-c03': 'i3-i4 h9-i7 b0-a2 h7-h3 g0-i2 f9-e8 h2-c2 b7-d7 i4-i5 i7-g8 b2-b5 b9-c7 c2-f2 d7-h7 f2-b2 e8-f9 b2-b1 h3-h6 c3-c4 c6-c5 b5-b3 c7-e8 g3-g4 g9-e7 b1-i1 h6-h4 b3-b1 e7-g9',
  'i01-c04': 'c0-a2 i6-i5 i3-i4 b7-b5 b2-e2 b5-a5 h2-h5 h7-e7 h5-d5 a5-c5 b0-d1 e7-h7 a2-c4 h7-h3 a3-a4 f9-e8 e3-e4 a9-a7 d5-d8 i5-i4 e2-g2 h9-g7 g2-h2 g9-e7 d0-e1 h3-h6 h2-h1 g7-f9 c4-e2 a7-a8 d8-d3 h6-h5',
  'i01-c05': 'h2-h4 h7-h5 h0-i2 h5-h8 h4-g4 g9-e7 g4-i4 h8-i8 b2-f2 a9-a8 c0-a2 a8-c8 i0-h0 e7-c5 g0-e2 b7-e7 f0-e1 g6-g5 a0-a1 c8-d8 h0-h1',
  'i01-c06': 'b2-b9 a9-b9 a0-a2 g9-i7 e0-e1 h7-h4 h2-h3 i7-g9 a2-d2 h9-g7 h3-h1 e6-e5 d2-d3 g9-i7',
  'i01-c07': 'b2-b4 h7-g7 f0-e1 i9-i7 h2-c2 c9-a7 c2-g2 b7-d7 g2-d2 a7-c9 b4-b1 i7-i8 h0-i2 a9-a8',
  'i01-c08': 'b0-c2 h7-h0 i0-h0 b7-b6 h2-h3 g9-e7 g0-e2 e7-g5 e2-g4 f9-e8 h3-h8 h9-f8 a3-a4 c9-a7',
  'i01-c09': 'c0-e2 h7-h8 b2-d2 b7-i7 d2-b2 i7-f7 b2-b8 c6-c5 h2-h6 f7-i7 e2-c0 i7-g7 b8-b4 g6-g5 h0-i2 h8-b8 b4-a4 b8-a8 i0-i1 g7-f7 i3-i4 h9-i7 a4-f4',
  'i01-c10': 'e3-e4 b7-b6 b2-g2 h7-g7 h2-h7 b6-b8 a0-a1 b8-c8 h7-h2 f9-e8 a1-g1 g7-c7 g1-b1 c7-h7 g2-g6 c9-a7 h2-h6 e8-d7 b1-f1 d7-e8 b0-c2 a6-a5 g3-g4 a7-c5 c2-e1 h7-h8 h0-i2 b9-d8 f1-f2 a9-a6 h6-h9 i9-h9 c0-e2 h8-h4 a3-a4',
  'i01-c11': 'b2-b4 b9-a7 c0-e2 h7-d7 b4-b3 e9-e8 h2-h6 e8-e9 h6-h4 g6-g5 h4-h8 d7-d8 h8-h7 a7-b9 h7-h3 d8-f8 h3-h8 b7-b4 i0-i1 b9-a7 i1-f1 f8-d8 b0-c2 d8-d6 h8-h7 a6-a5 h7-h1 d9-e8',
  'i01-c12': 'c0-e2 a6-a5 b0-c2 a5-a4 b2-b6 h9-i7 e0-e1 h7-h4 a0-a1 a4-b4 h2-h1 b9-c7 a1-a0 h4-h5',
  'i01-c13': 'b2-a2 c6-c5 h0-i2 g9-i7 c0-e2 b7-b6 b0-c2 b6-b8 h2-h3 b8-c8 a2-a1 h9-f8 a1-a2 h7-e7 g3-g4 i7-g9 c2-e1 c8-c7 a2-b2 f8-d7 b2-b0 c7-b7 h3-f3 b9-c7 b0-b6',
  'i01-c14': 'h2-f2 f9-e8 i3-i4 h7-g7 b2-b1 b7-b2 f0-e1 g9-i7 f2-f4 g6-g5 f4-f0 h9-f8 f0-f4 e8-d7 h0-g2 b2-b4 f4-c4 c9-a7 c4-d4 b4-b2 e1-f0 b2-b3 d4-d1 i9-f9 d0-e1 g7-f7',
  'i01-c15': 'h2-h3 b7-b8 h3-h2 b8-c8 g0-e2 h7-e7 b0-c2 e7-c7 c2-b0 c8-e8 h2-h5 i9-i8 c0-a2 c7-c3 h5-h3 e8-b8 e2-c0 d9-e8 i0-i1',
  'i01-c16': 'b2-b1 b7-d7 h2-a2 d7-d6 g0-e2 d6-d5 c3-c4 d5-d3 a2-b2 h7-i7 f0-e1 i7-g7 h0-g2 g7-i7',
};
// @@SEQ-END

// @@OBJ-START
/** The mobility objectives of the decisions and choices (pool decisions carry the lesson id as `objective`). */
const OBJ: Record<string, unknown> = {
  'i01l1-04': {"kind": "mobility", "piece": "g9", "increaseBy": 2},
  'i01l1-05': {"kind": "mobility", "piece": "i9", "increaseBy": 2},
  'i01l1-06': {"kind": "mobility", "piece": "h0", "increaseBy": 2},
  'i01l2-02': {"kind": "all", "of": [{"kind": "mobility", "piece": "g2", "increaseBy": 2}, {"kind": "mobility", "piece": "f8", "min": 8}]},
  'i01l2-03': {"kind": "all", "of": [{"kind": "mobility", "piece": "g7", "increaseBy": 2}, {"kind": "mobility", "piece": "c8", "min": 6}]},
  'i01l2-04': {"kind": "all", "of": [{"kind": "mobility", "piece": "b9", "increaseBy": 2}, {"kind": "mobility", "piece": "d2", "min": 13}]},
  'i01l2-05': {"kind": "all", "of": [{"kind": "mobility", "piece": "h9", "increaseBy": 2}, {"kind": "mobility", "piece": "e7", "min": 8}]},
  'i01l2-06': {"kind": "all", "of": [{"kind": "mobility", "piece": "a8", "increaseBy": 2}, {"kind": "mobility", "piece": "b8", "min": 10}]},
  'i01l3-02': {"kind": "mobility", "piece": "h9", "increaseBy": 2},
  'i01l3-03': {"kind": "mobility", "piece": "b0", "increaseBy": 2},
  'i01l3-04': {"kind": "mobility", "piece": "g2", "increaseBy": 2},
  'i01l3-05': {"kind": "mobility", "piece": "i0", "increaseBy": 2},
  'i01l3-06': {"kind": "mobility", "piece": "i9", "increaseBy": 2},
  'i01-c03': {"kind": "mobility", "piece": "i0", "increaseBy": 2},
  'i01-c04': {"kind": "mobility", "piece": "h0", "increaseBy": 2},
  'i01-c06': {"kind": "mobility", "piece": "h0", "increaseBy": 2},
  'i01-c07': {"kind": "all", "of": [{"kind": "mobility", "piece": "b0", "increaseBy": 2}, {"kind": "mobility", "piece": "d2", "min": 13}]},
  'i01-c08': {"kind": "all", "of": [{"kind": "mobility", "piece": "c2", "increaseBy": 2}, {"kind": "mobility", "piece": "h0", "min": 9}]},
  'i01-c09': {"kind": "all", "of": [{"kind": "mobility", "piece": "a9", "increaseBy": 2}, {"kind": "mobility", "piece": "f7", "min": 11}]},
  'i01-c10': {"kind": "all", "of": [{"kind": "mobility", "piece": "d8", "increaseBy": 2}, {"kind": "mobility", "piece": "h4", "min": 10}]},
  'i01-c11': {"kind": "all", "of": [{"kind": "mobility", "piece": "h0", "increaseBy": 2}, {"kind": "mobility", "piece": "f1", "min": 14}]},
  'i01-c12': {"kind": "mobility", "piece": "h0", "increaseBy": 2},
  'i01-c13': {"kind": "mobility", "piece": "d7", "increaseBy": 2},
  'i01-c14': {"kind": "mobility", "piece": "b0", "increaseBy": 2},
  'i01-c15': {"kind": "mobility", "piece": "b9", "increaseBy": 2},
  'i01-c16': {"kind": "mobility", "piece": "b0", "increaseBy": 2},
};
// @@OBJ-END

const keyOf = (m: Move) => `${squareName(m.from)}-${squareName(m.to)}`;
const mv = (p: Position, key: string) => {
  const m = legalMoves(p).find((x) => keyOf(x) === key);
  if (!m) throw new Error(`illegal ${key}`);
  return m;
};
const play = (seq: string) => seq.split(' ').reduce((p, key) => makeMove(p, mv(p, key)), parseFen(START_FEN));
const guardOk = (id: string, p: Position, key: string) => {
  const v = syncSafety()(p, mv(p, key), { itemId: id });
  return v.status === 'checked' && v.safe;
};
const meets = (pred: Predicate, p: Position, key: string) => evaluatePredicate(pred, { before: p, moves: [mv(p, key)] }) === true;
const bal = (p: Position) => materialBalance(p.board, p.turn);
/** Null-window: does the mover of `key` end ≥ `t` ahead of the current balance after `depth` more plies (the engine search after the move)? */
const gainsAtLeast = (p: Position, key: string, depth: number, t: number) => {
  const r = searchAtLeast(makeMove(p, mv(p, key)), -bal(p) - t + 1e-6, { depth, maxNodes: 4e6 });
  expect(r.complete, key).toBe(true);
  return !r.value;
};
/** 6-ply null-window facts (the move + 5 plies after it, as `searchMove`) for the mover: `loses6` (≤ −1), `keeps6` (≥ 0); −½ is neither. */
const six = (p: Position, key: string, threshold: number) => {
  const r = searchAtLeast(makeMove(p, mv(p, key)), -bal(p) + threshold, { depth: 5, maxNodes: 5e8 });
  expect(r.complete, key).toBe(true);
  return r.value;
};
/** Loses ≥ 1 at 6 plies (one null-window search). */
const loses6 = (p: Position, key: string) => six(p, key, 1);
/** Keeps the material (≥ 0) at 6 plies (one null-window search). */
const keeps6 = (p: Position, key: string) => !six(p, key, 1e-6);
const MOBILE = ['chariot', 'horse', 'cannon'];
/** Moves of the side to move's Chariots, Horses and Cannons, fewest first. */
const mobilities = (p: Position) =>
  p.board
    .flatMap((x, sq) => (x && x.color === p.turn && MOBILE.includes(x.type) ? [{ sq, name: squareName(sq), type: x.type, mob: pieceMobility(p.board, sq) }] : []))
    .sort((a, b) => a.mob - b.mob);

/** The objective of a decision: stored on lesson items, in OBJ for pool items (their `objective` is the lesson id). */
const objectiveOf = (e: Exercise): Predicate => ((e as DecisionExercise).objective && typeof (e as DecisionExercise).objective === 'object' ? (e as DecisionExercise).objective : OBJ[e.id!]) as Predicate;
const kindOf = (pred: Predicate): 'A' | 'B' => (pred.kind === 'all' ? 'B' : 'A');
/** The piece that has to gain room (named by its square in the position) and, for kind B, the long-line piece. */
const piecesOf = (pred: Predicate): { X: string; P?: string; dd: number; Pmin?: number } => {
  if (pred.kind === 'mobility') return { X: pred.piece, dd: pred.increaseBy! };
  if (pred.kind === 'all') {
    const [a, b] = pred.of as [Extract<Predicate, { kind: 'mobility' }>, Extract<Predicate, { kind: 'mobility' }>];
    return { X: a.piece, dd: a.increaseBy!, P: b.piece, Pmin: b.min };
  }
  throw new Error('objective');
};

/**
 * One table (decision or play-tree node): complete, every accepted row passes the guard, meets the predicate, keeps the
 * material at depth 4 and at 6 plies; errors fail the guard or lose ≥ 1 at 6 plies; −½ trades are `dubious`; the
 * position is quiet; at most 1/3 of the guard-passing moves are accepted.
 */
function checkTable(id: string, p: Position, rows: readonly MoveTableEntry[], pred: Predicate, tempt?: string, maxAccepted = 8) {
  const P = pred.kind === 'all' ? piecesOf(pred).P : undefined;
  expect(rows.map((r) => r.move).sort(), id).toEqual(legalMoves(p).map(keyOf).sort());
  for (const m of legalMoves(p)) {
    expect(moveScore(p, m, 2) - bal(p), `${id} ${keyOf(m)} wins at depth 2`).toBeLessThan(2);
    expect(gainsAtLeast(p, keyOf(m), 4, 2), `${id} ${keyOf(m)} wins at depth 4`).toBe(false);
  }
  const accepted = rows.filter((r) => isAccepted(r.class));
  expect(accepted.length, id).toBeGreaterThanOrEqual(1);
  expect(accepted.length, id).toBeLessThanOrEqual(maxAccepted);
  expect(accepted.length * 3, id).toBeLessThanOrEqual(rows.filter((r) => r.class !== 'error').length);
  for (const row of rows) {
    const tag = `${id} ${row.move}`;
    if (isAccepted(row.class)) {
      expect(row.source, tag).toBe('authored');
      expect(guardOk(id, p, row.move), tag).toBe(true);
      expect(meets(pred, p, row.move), tag).toBe(true);
      expect(gainsAtLeast(p, row.move, 4, 0), tag).toBe(true);
      expect(keeps6(p, row.move), tag).toBe(true);
    } else if (row.class === 'error') {
      if (row.source === 'computed' || !guardOk(id, p, row.move)) expect(guardOk(id, p, row.move), tag).toBe(false);
      else expect(loses6(p, row.move), tag).toBe(true);
    } else if (row.source === 'authored') {
      if (row.reason === 'i01.r.trade') expect([loses6(p, row.move), keeps6(p, row.move)], tag).toEqual([false, false]);
      else if (row.reason === 'i01.r.risky') {
        expect(meets(pred, p, row.move), tag).toBe(true);
        expect(gainsAtLeast(p, row.move, 4, 0), tag).toBe(false);
        expect(loses6(p, row.move), tag).toBe(false);
      } else if (row.reason === 'i01.r.nogain' || row.reason === 'i01.r.nogain.b') {
        expect(meets(pred, p, row.move), tag).toBe(false);
        expect(guardOk(id, p, row.move), tag).toBe(true);
        expect(loses6(p, row.move), tag).toBe(false);
      } else if (row.reason === 'i01.r.blocks') {
        // The long-line piece loses ≥ 2 moves (it stays on its square).
        const m = mv(p, row.move);
        const after = makeMove(p, m);
        expect(P, tag).toBeDefined();
        const Psq = p.board.findIndex((_, s) => squareName(s) === P);
        expect(m.from, tag).not.toBe(Psq);
        expect(pieceMobility(after.board, Psq), tag).toBeLessThanOrEqual(pieceMobility(p.board, Psq) - 2);
        expect(loses6(p, row.move), tag).toBe(false);
        expect(meets(pred, p, row.move), tag).toBe(false);
      }
    }
  }
  if (tempt) {
    const row = rows.find((r) => r.move === tempt)!;
    expect(isAccepted(row.class), id).toBe(false);
    expect(row.misconception, id).toMatch(/^i01\.m[12]$/);
    if (!P) expect(row.class === 'error' && (!guardOk(id, p, tempt) || loses6(p, tempt)), id).toBe(true);
    else {
      const Psq = p.board.findIndex((_, s) => squareName(s) === P);
      const m = mv(p, tempt);
      const after = makeMove(p, m);
      expect(row.class, id).toBe('dubious');
      expect(guardOk(id, p, tempt), id).toBe(true);
      expect(pieceMobility(after.board, Psq), id).toBeLessThanOrEqual(pieceMobility(p.board, Psq) - 2);
      expect(pieceMobility(after.board, m.to) - pieceMobility(p.board, m.from), id).toBeGreaterThanOrEqual(1);
    }
  }
}

describe('unit i01 (S3.5.a)', () => {
  it('follows 02 i01: three lessons, learn cards first, ladders G2 G2 G1 G1 G0 / G2 G2 G1 G1 G0 / G2 G2 G1 G1 G0 + TR, both colours, all quiet', () => {
    expect(i01.track).toBe('intermediate');
    expect(i01.lessons.map((l) => l.id)).toEqual(['i01l1', 'i01l2', 'i01l3']);
    for (const l of i01.lessons) {
      const first = l.exercises.findIndex((e) => e.type !== 'learn');
      expect(first, l.id).toBe(1);
      expect(l.exercises.slice(first).every((e) => e.type !== 'learn'), l.id).toBe(true);
    }
    expect(i01.lessons.map((l) => l.exercises.filter((e) => e.type !== 'learn').map((e) => e.assist ?? 'TR'))).toEqual([
      ['G2', 'G2', 'G1', 'G1', 'G0'],
      ['G2', 'G2', 'G1', 'G1', 'G0'],
      ['G2', 'G2', 'G1', 'G1', 'G0', 'TR'],
    ]);
    const practice = lessonItems.filter((e) => e.type !== 'learn');
    expect(practice.every((e) => e.nature === 'quiet' && ['PA', 'OD'].includes(e.strand!) && e.critical === false)).toBe(true);
    expect(practice.filter((e) => e.side === 'black').length * 3).toBeGreaterThanOrEqual(practice.length);
    expect(practice.filter((e) => e.side === 'red').length * 3).toBeGreaterThanOrEqual(practice.length);
    expect(byId('i01-g1')).toMatchObject({ type: 'play', task: 'plan' });
    expect(lessonItems.every((e) => e.status === 'verified' && e.version === 1)).toBe(true);
    // Feedback in four parts on every G1 / G0 move item.
    for (const e of lessonItems.filter((x) => x.type === 'decision')) {
      expect(e.feedback, e.id).toMatchObject({ purpose: expect.any(String), keyReply: expect.any(String), commonError: expect.any(String) });
      expect(e.feedback?.temptingAlternative.move, e.id).toMatch(/^[a-i]\d-[a-i]\d$/);
    }
  });

  it('positions come from legal move sequences from the start position (safe-sparring self-play), not from books', () => {
    const own = [...lessonItems, ...newPool];
    expect(Object.keys(SEQ).sort()).toEqual(own.map((e) => e.id!).sort());
    for (const e of own) {
      expect(toFen(positionOf(e)), e.id).toBe(toFen(play(SEQ[e.id!])));
      expect(e.source, e.id).toMatchObject({ kind: 'generated', generator: 'i01-selfplay' });
    }
  });

  it('misconceptions: i01.m1 (active = advanced as far as possible) and i01.m2 (more attackers is better) have a learn card and tagged wrong answers', () => {
    const cards = lessonItems.filter((e) => e.type === 'learn').flatMap((e) => (e.misconceptions ?? []).map((m) => `${m} ${e.id}`));
    expect(cards.sort()).toEqual(['i01.m1 i01l3-01', 'i01.m2 i01l2-01']);
    const wrong = [...lessonItems, ...newPool].flatMap((e) => (e.type === 'choice' ? e.options.filter((o) => !o.correct).map((o) => o.misconception) : e.type === 'decision' ? e.table.map((r) => r.misconception) : []));
    expect([...new Set(wrong.filter(Boolean))].sort()).toEqual(['i01.m1', 'i01.m2']);
    // m1 belongs to the activity items (kind A), m2 to the coordination ones (kind B).
    for (const e of [...lessonItems, ...newPool].filter((x): x is DecisionExercise => x.type === 'decision')) {
      const kind = kindOf(objectiveOf(e));
      for (const r of e.table.filter((x) => x.misconception)) expect(r.misconception, `${e.id} ${r.move}`).toBe(kind === 'A' ? 'i01.m1' : 'i01.m2');
    }
  });

  it('select-squares: the point is the unique piece with the fewest moves (≤ 3), the explanation counts every piece', () => {
    for (const e of [...lessonItems, ...newPool].filter((x) => x.type === 'select-squares')) {
      if (e.type !== 'select-squares' || !('query' in e) || e.query?.kind !== 'point') throw new Error(e.id);
      const p = positionOf(e);
      const list = mobilities(p);
      expect(list[0].name, e.id).toBe(e.query.square);
      expect(list[0].mob, e.id).toBeLessThanOrEqual(3);
      expect(list[1].mob, e.id).toBeGreaterThan(list[0].mob);
      if (e.explanation) for (const lang of ['en', 'vi'] as const) for (const x of list) expect(texts[e.explanation][lang], `${e.id} ${x.name}`).toContain(`: ${x.mob}`);
    }
  });

  it('learn cards count what they say (engine mobility; the shown move)', () => {
    for (const e of lessonItems.filter((x) => x.type === 'learn')) {
      const p = positionOf(e);
      const list = mobilities(p);
      const text = texts[`${e.id}.text`];
      if (e.id === 'i01l1-01') {
        expect(text.en).toContain(list[0].mob === 0 ? 'cannot move at all' : `has only ${list[0].mob} move`);
        expect(text.en).toContain(`has ${list[list.length - 1].mob}.`);
      }
      expect(text.en.length, e.id).toBeGreaterThan(40);
      expect(text.vi.length, e.id).toBeGreaterThan(40);
    }
  });

  it('decisions: every accepted move passes the guard, meets the mobility predicate and keeps the material (4 and 6 plies); refusals lose; positions are quiet', () => {
    const decisions = [...lessonItems, ...newPool].filter((e): e is DecisionExercise => e.type === 'decision');
    expect(decisions.length).toBeGreaterThanOrEqual(15);
    for (const d of decisions) {
      const p = positionOf(d);
      const pred = objectiveOf(d);
      // The objective names the least active piece (A) or that piece plus the long-line piece (B).
      const { X, P, dd } = piecesOf(pred);
      const list = mobilities(p);
      expect(list[0].name, d.id).toBe(X);
      expect(list[0].mob, d.id).toBeLessThanOrEqual(3);
      expect(dd, d.id).toBeGreaterThanOrEqual(2);
      if (P) {
        const long = list.find((x) => x.name === P)!;
        expect(long.mob, d.id).toBeGreaterThanOrEqual(7);
        expect(piecesOf(pred).Pmin, d.id).toBe(long.mob);
      }
      checkTable(d.id!, p, d.table, pred, d.feedback!.temptingAlternative.move);
      expect(d.table.filter((r) => isAccepted(r.class)).length === 1, d.id).toBe(d.alternatives === false);
      // i01-c13 (critical): the tempting row d7-e5 is an `error` through the guard branch of checkTable (the guard fails;
      // the move is 0 at 6 plies and −2 at 7), not through the 6-ply branch.
      // Pool decisions (all G0, graded): no guard-passing, non-accepted move gains ≥ 1 at 6 plies, so none beats the
      // best accepted move (≥ 0) by a point (review S3.5.a: a free Soldier capture graded `nogain`).
      if (newPool.includes(d as unknown as AssessmentItem)) {
        for (const r of d.table.filter((x) => !isAccepted(x.class) && x.class !== 'error')) {
          expect(six(p, r.move, -1 + 1e-6), `${d.id} ${r.move} gains ≥ 1 at 6 plies`).toBe(true);
        }
      }
    }
  }, 3_600_000);

  it('choices: the correct answer meets the predicate safely; m1 answers lose material, m2 answers take moves from the long-line piece', () => {
    const choices = [...lessonItems, ...newPool].filter((e): e is ChoiceExercise => e.type === 'choice');
    expect(choices.length).toBeGreaterThanOrEqual(7);
    for (const c of choices) {
      const p = positionOf(c);
      const pred = OBJ[c.id!] as Predicate;
      const { P } = piecesOf(pred);
      expect(c.options.filter((o) => o.correct), c.id).toHaveLength(1);
      // The prompt of a lesson choice states the safety condition, so a wrong option never answers the question as asked.
      if (c.id!.startsWith('i01l')) {
        expect(texts[c.prompt].en, c.id).toMatch(/material/);
        expect(texts[c.prompt].vi, c.id).toMatch(/mất quân/);
      }
      for (const o of c.options.filter((x) => !x.correct)) expect(meets(pred, p, o.move!) && guardOk(c.id!, p, o.move!) && keeps6(p, o.move!), `${c.id} ${o.id} answers the question`).toBe(false);
      for (const o of c.options) {
        const tag = `${c.id} ${o.id}`;
        if (o.correct) {
          expect(guardOk(c.id!, p, o.move!), tag).toBe(true);
          expect(meets(pred, p, o.move!), tag).toBe(true);
          expect(gainsAtLeast(p, o.move!, 4, 0), tag).toBe(true);
          expect(keeps6(p, o.move!), tag).toBe(true);
        } else if (o.misconception === 'i01.m1') {
          // A forward move that loses material (a B item may use one as its second wrong answer).
          expect(!guardOk(c.id!, p, o.move!) || loses6(p, o.move!), tag).toBe(true);
        } else {
          expect(P, tag).toBeDefined();
          expect(o.misconception, tag).toBe('i01.m2');
          const Psq = p.board.findIndex((_, s) => squareName(s) === P);
          expect(pieceMobility(makeMove(p, mv(p, o.move!)).board, Psq), tag).toBeLessThanOrEqual(pieceMobility(p.board, Psq) - 2);
          expect(meets(pred, p, o.move!), tag).toBe(false);
          expect(guardOk(c.id!, p, o.move!), tag).toBe(true);
        }
      }
    }
  }, 1_800_000);

  it('no mate claims: no item carries a `claim`, and no accepted move allows a forced mate within 2 (the guard)', () => {
    for (const e of everyItem) expect(JSON.stringify(e).includes('"claim"'), e.id).toBe(false);
    for (const d of [...lessonItems, ...pool].filter((e): e is DecisionExercise => e.type === 'decision')) {
      const p = positionOf(d);
      for (const r of d.table.filter((x) => isAccepted(x.class))) expect(hasForcedWin(makeMove(p, mv(p, r.move)), 2), `${d.id} ${r.move}`).toBe(false);
    }
  }, 1_800_000);

  it('i01-g1: a plan task, R3 70 + R1 30, three selective learner nodes on every path; accepted moves keep the material; scripted replies hang nothing', () => {
    const g1 = byId('i01-g1') as unknown as PlayExercise;
    expect(g1.rubrics).toEqual([
      { rubric: 'R3', weight: 70 },
      { rubric: 'R1', weight: 30 },
    ]);
    expect(g1.objective).toMatchObject({ kind: 'all' });
    expect(g1.reference?.[0]).toHaveLength(3);
    expect(g1.reference?.[1]).toHaveLength(3);
    expect(g1.reference?.[1]).not.toEqual(g1.reference?.[0]);
    const walk = (node: LineLearnerNode, p: Position, path: string, depth: number) => {
      const guardId = 'i01-g1';
      const acc = node.table.filter((r) => isAccepted(r.class));
      expect(acc.length * 3, path).toBeLessThanOrEqual(node.table.filter((r) => r.class !== 'error').length);
      checkTable(guardId, p, node.table, node.objective as Predicate, undefined, 4);
      for (const row of acc) {
        const child = node.next![row.move];
        if (child.kind === 'leaf') {
          expect(depth, `${path} ${row.move}`).toBe(3);
          continue;
        }
        const mid = makeMove(p, mv(p, row.move));
        for (const reply of (child as LineOpponentNode).replies) {
          expect(guardOk(guardId, mid, reply.move), `${path} ${row.move} ${reply.move}`).toBe(true);
          expect(gainsAtLeast(mid, reply.move, 4, -1 + 1e-5), `${path} ${row.move} ${reply.move}`).toBe(true);
          expect(loses6(mid, reply.move), `${path} ${row.move} ${reply.move}`).toBe(false);
          const next = makeMove(mid, mv(mid, reply.move));
          expect(legalMoves(next).filter((x) => next.board[x.to] && moveScore(next, x, 2) - materialBalance(next.board, next.turn) >= 1), `${path} ${row.move} ${reply.move}: something hangs`).toEqual([]);
          if (reply.next.kind === 'learner') walk(reply.next, next, `${path} ${row.move} ${reply.move}`, depth + 1);
        }
      }
    };
    walk(g1.tree as LineLearnerNode, positionOf(g1), 'i01-g1', 1);
  }, 3_600_000);
});

describe('i01 check pool (03 §4.1–§4.3)', () => {
  it('16 items: the two S2.16 pilot items kept unchanged, objectives 5 · 5 · 6, all G0, neutral prompts, no hints or highlights', () => {
    expect(pool).toHaveLength(16);
    expect(poolFiles['i01-check']).toMatchObject({ id: 'i01-check', kind: 'check', unit: 'i01', primaryStrand: 'PA' });
    expect(pool.slice(0, 2).map((i) => i.id)).toEqual(PILOT);
    expect(pool.filter((i) => PILOT.includes(i.id!)).every((i) => i.status === 'reviewed')).toBe(true);
    expect(newPool.every((i) => i.status === 'verified')).toBe(true);
    expect(['i01l1', 'i01l2', 'i01l3'].map((l) => pool.filter((i) => i.objective === l).length)).toEqual([5, 5, 6]);
    expect(pool.every((i) => i.unit === 'i01' && i.assist === 'G0')).toBe(true);
    for (const i of pool as (AssessmentItem & { hints?: unknown; highlight?: unknown; prompt?: string })[]) {
      expect(i.hints, i.id).toBeUndefined();
      expect(i.highlight, i.id).toBeUndefined();
      expect(i.prompt, i.id).toMatch(/^(a03\.n\.|i01\.n\.c\.)/);
    }
    expect(pool.filter((i) => i.side === 'black').length * 3).toBeGreaterThanOrEqual(pool.length);
    expect(pool.filter((i) => i.nature === 'quiet').length * 4).toBeGreaterThanOrEqual(pool.length);
    // Safety-critical: the contrast items (i01l3, activation that loses material).
    expect(pool.filter((i) => i.critical).every((i) => i.objective === 'i01l3')).toBe(true);
    expect(pool.filter((i) => i.critical).length).toBeGreaterThanOrEqual(4);
  });

  it('unseen (03 §4.2 rule 4): no check item repeats a lesson or pool position, and no two i01 check items are near', () => {
    const lessonKeys = new Map(allUnits.flatMap((u) => u.lessons.flatMap((l) => l.exercises.map((e, i) => [normalKey(positionOf(e)), e.id ?? `${l.id}#${i}`] as const))));
    const poolKeys = new Map(Object.values(poolFiles).filter((p) => p.id !== 'i01-check').flatMap((p) => (p.items as AssessmentItem[]).map((e) => [normalKey(positionOf(e)), e.id!] as const)));
    for (const c of pool) {
      expect(lessonKeys.get(normalKey(positionOf(c))), c.id).toBeUndefined();
      expect(poolKeys.get(normalKey(positionOf(c))), c.id).toBeUndefined();
    }
    const others = pool.map((e) => ({ ref: e.id!, pos: positionOf(e) }));
    const hits = pool.flatMap((c) => others.filter((o) => o.ref !== c.id && nearDuplicate(positionOf(c), o.pos)).map((o) => `${c.id} ~ ${o.ref}`));
    expect(hits).toEqual([]);
  });

  it('builds at least two forms of 8 (6 own + 2 interleaved Basic items; ≥ 3 Black, every objective, a critical item, no exposed item)', () => {
    const earlier = Array.from({ length: 10 }, (_, n) => `b${String(n + 1).padStart(2, '0')}-check`).flatMap((p) => poolFiles[p].items as AssessmentItem[]);
    const base = { unit: 'i01', objectives: i01.lessons.map((l) => l.id), primaryStrand: 'PA' as const, poolId: 'i01-check', assessmentVersion: 1, own: pool, earlier };
    const exposed = new Set<string>();
    for (const attempt of [1, 2]) {
      const r = assembleCheckForm({ ...base, exposed, seed: attempt });
      expect(r.ok, `attempt ${attempt}`).toBe(true);
      if (!r.ok) continue;
      expect(r.form.items).toHaveLength(8);
      expect(r.form.items.filter((i) => i.unit === 'i01')).toHaveLength(6);
      expect(new Set(r.form.items.filter((i) => i.unit === 'i01').map((i) => i.objective)).size).toBe(3);
      expect(r.form.items.filter((i) => i.side === 'black').length).toBeGreaterThanOrEqual(3);
      expect(r.form.items.some((i) => i.critical)).toBe(true);
      expect(r.form.exposedCount).toBe(0);
      for (const i of r.form.items) exposed.add(i.id!);
    }
  });

  it('formatMove stays in step with the text of a tempting row (traditional notation in both languages)', () => {
    for (const e of [...lessonItems, ...newPool].filter((x): x is DecisionExercise => x.type === 'decision')) {
      const p = positionOf(e);
      const tempt = e.feedback!.temptingAlternative;
      for (const lang of ['en', 'vi'] as const) expect(texts[tempt.text][lang], e.id).toContain(formatMove(mv(p, tempt.move), p, 'traditional', lang));
    }
  });
});
