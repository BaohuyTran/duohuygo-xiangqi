/**
 * Lesson content format. Units live as static JSON in src/content/lessons/ (one file per unit,
 * loaded in file-name order). Every user-visible string is an i18n key into src/i18n/messages.ts.
 *
 * Squares use ICCS names ("e0" = Red general's start square). Exercises are played by `side`
 * (default Red; the legacy course is Red only).
 *
 * Two kinds of unit share this format (src/content/validate.ts):
 * - legacy units (ids `u1`–`u15`, lessons `u<n>l<k>`): every metadata field below is optional;
 * - new-course units (ids per 02-curriculum.md §3.3: `b05`, lessons `b05l2`, items `b05l2-04`, pool items
 *   `b05-p03`): every exercise must carry `ExerciseMeta`, and no id may appear in src/content/retired-ids.json.
 */
import type { Predicate } from '../analysis/judge';

/** Content statuses (07-sourcing.md §6): draft -> verified -> reviewed -> published; retired = id reserved. */
export const CONTENT_STATUSES = ['draft', 'verified', 'reviewed', 'published', 'retired'] as const;
export type ContentStatus = (typeof CONTENT_STATUSES)[number];

/** Competency strands (02-curriculum.md §3.1). */
export const STRANDS = ['RS', 'TC', 'OD', 'PA', 'DE', 'PP'] as const;
export type Strand = (typeof STRANDS)[number];

/** Where a position comes from (07-sourcing.md §2.1). */
export const SOURCE_KINDS = ['generated', 'authored', 'derived', 'course-game', 'legacy'] as const;
export type SourceKind = (typeof SOURCE_KINDS)[number];

/** Recorded transformations of a `derived` item (07-sourcing.md §2.1). */
export const TRANSFORMS = ['colour-swap', 'file-mirror', 'after-moves', 'edit-pieces'] as const;
export type Transform = (typeof TRANSFORMS)[number];

/** A checked reference (07-sourcing.md §2.2): added only after a reviewer opened the source. */
export interface Citation {
  title: string;
  author?: string;
  edition?: string;
  year?: number;
  /** "art. 23", "p. 41". */
  locator: string;
  checkedBy: string;
  /** ISO date, YYYY-MM-DD. */
  checkedAt: string;
}

/**
 * Provenance of an item. Required fields per kind: `generated` -> `generator` + `seed`;
 * `derived` -> `derivedFrom` (an item id or legacy ref) + `transform`; `course-game` -> `gameId` +
 * `moveNumber`; `legacy` -> `legacyRef` (`u7l1#2` = 0-based index into the old lesson's exercises, or a
 * puzzle id `m2-07`). `authored` needs nothing extra.
 */
export interface Source {
  kind: SourceKind;
  generator?: string;
  /** Generator version string (07-sourcing.md §7). */
  generatorVersion?: string;
  seed?: string | number;
  derivedFrom?: string;
  transform?: Transform[];
  legacyRef?: string;
  gameId?: string;
  moveNumber?: number;
  refs?: Citation[];
}

/**
 * Per-item metadata (07-sourcing.md §5.1, 03-assessment.md §4.2 rule 9). Optional on legacy exercises.
 * On new-course exercises `id`, `version`, `status`, `source` and `side` are required on every item;
 * `strand`, `nature`, `critical` and `misconceptions` on every item except `learn` cards.
 */
export interface ExerciseMeta {
  /** `<lessonId>-NN` in a lesson, `<unitId>-pNN` in a unit pool. Never reused. */
  id?: string;
  /** Integer ≥ 1, incremented on a substantive change (07-sourcing.md §7). */
  version?: number;
  status?: ContentStatus;
  source?: Source;
  /** The side the learner plays; it must be the side to move. Default `red`. */
  side?: 'red' | 'black';
  strand?: Strand;
  /** `tactic` (a forcing idea decides) or `quiet` (no tactic; improve, prepare, defend). */
  nature?: 'tactic' | 'quiet';
  /** Safety-critical item (03-assessment.md §3: a miss blocks mastery). */
  critical?: boolean;
  /** Misconception ids (`b06.m2`) that wrong answers of this item tag. May be empty. */
  misconceptions?: string[];
  /**
   * Assistance level (02-curriculum.md §5.2): G3 demonstrate, G2 guided, G1 prompted, G0 independent,
   * TR transfer. Required on `decision`, `choice` and `line` items. Items at G1, G0 or TR that ask for a move
   * (`move`, `capture`, `combination`, `decision`, `line`) need `feedback`.
   */
  assist?: AssistLevel;
  /** The four feedback parts of 02-curriculum.md §7 (required for G1/G0/TR move items, see `assist`). */
  feedback?: ItemFeedback;
  /**
   * The opponent's threat (02 i07): the move the opponent would play if the learner passed. The board draws it as an arrow and a line under the prompt
   * names it, both until the learner moves. The validator proves that it wins: mate within 2, or at least WIN_MATERIAL_THRESHOLD points. It is help, so
   * only `learn` cards and G2 items of the types in THREAT_TYPES may have it.
   */
  threat?: { from: string; to: string };
  /**
   * Marks the points the opponent's General could step to if it were to move (02 i10), on every position the item shows, and counts them under the
   * prompt: the learner sees which moves take points away. The engine computes them. It is help, so only G2 items of the types in FLIGHT_TYPES may have it.
   */
  flightPoints?: true;
}

/** Item types that can show the opponent's threat (`threat`). */
export const THREAT_TYPES = ['learn', 'move', 'combination', 'decision'] as const;

/** Item types that can mark the points of the opponent's General (`flightPoints`). */
export const FLIGHT_TYPES = ['combination', 'decision'] as const;

export const ASSIST_LEVELS = ['G3', 'G2', 'G1', 'G0', 'TR'] as const;
export type AssistLevel = (typeof ASSIST_LEVELS)[number];

/**
 * Feedback of a move item (02-curriculum.md §7). Every field is an i18n key.
 * - `purpose`: what the right move achieves HERE (shown when correct);
 * - `keyReply`: the opponent's most important reply to it (shown when correct);
 * - `commonError`: the error behind the most common wrong answer (shown when wrong);
 * - `temptingAlternative`: the most tempting wrong move (ICCS `from-to`, must be a move the item rejects)
 *   and why it fails; its text replaces `commonError` when the learner plays exactly that move.
 */
export interface ItemFeedback {
  purpose: string;
  keyReply: string;
  commonError: string;
  temptingAlternative: { move: string; text: string };
}

/**
 * Either a full FEN or a square -> FEN-letter map such as { "e0": "K", "e9": "k" }.
 * The side to move must be the exercise's `side` (default Red); only "learn" exercises may show the other
 * side to move (e.g. a finished checkmate).
 */
export type PositionSpec =
  | { fen: string; pieces?: never; turn?: never }
  | { pieces: Record<string, string>; turn?: 'red' | 'black'; fen?: never };

/** Board areas computed by the engine, so answers are not hard-coded. */
export type Region = 'red-palace' | 'black-palace' | 'red-side' | 'black-side';

/** Show a piece and its legal moves (from the engine), or highlight squares, with an explanation. */
export type LearnExercise = PositionSpec & ExerciseMeta & {
  type: 'learn';
  text: string;
  /** Piece whose legal moves are highlighted. */
  square?: string;
  /** Extra squares to highlight, e.g. a region. */
  highlight?: string[] | Region;
  /** Set when `square` is intentionally a piece with no legal moves (e.g. a pinned piece). */
  allowNoMoves?: boolean;
};

/**
 * What a `select-squares` exercise asks for, computed from the position by src/lessons/answers.ts
 * (`querySquares`), never stored. Every fact is LEGAL (02 b06.m4): a pinned piece (or one standing between
 * the Generals) neither attacks nor defends, and cannon screens count as they are before and after a capture.
 * - `attacked-by`: every point (not holding a `side` piece) where `side` could legally capture an enemy piece;
 * - `attacked-pieces`: pieces of `side` (Generals excluded) the other side can legally capture;
 * - `hanging`: pieces of `side` (Generals excluded) with a legal capture that has no legal recapture;
 * - `can-capture`: the opponent's pieces that can legally capture the piece on `target` now;
 * - `point`: one authored point or piece (e.g. "the worst-placed piece"): a judgement, reviewed.
 */
export type SquareQuery =
  | { kind: 'attacked-by'; side: 'red' | 'black' }
  | { kind: 'attacked-pieces'; side: 'red' | 'black' }
  | { kind: 'hanging'; side: 'red' | 'black' }
  | { kind: 'can-capture'; target: string }
  | { kind: 'point'; square: string };

/**
 * Tap every square the piece on `square` can legally move to, every point of `region`, or every point
 * matching `query`. Exactly one of the three.
 */
export type SelectSquaresExercise = PositionSpec & ExerciseMeta & {
  type: 'select-squares';
  prompt: string;
  explanation?: string;
} & (
    | { square: string; region?: never; query?: never }
    | { region: Region; square?: never; query?: never }
    | { query: SquareQuery; square?: never; region?: never }
  );

export type MoveGoal =
  /** Land on one of these squares. */
  | { kind: 'reach'; squares: string[] }
  /** Any legal move is correct; illegal attempts are rejected (e.g. "escape check"). */
  | { kind: 'any' }
  /** The move must give check. */
  | { kind: 'check' }
  /** The move must checkmate. */
  | { kind: 'checkmate' }
  /**
   * Black threatens mate in `depth` moves (1 to 3, default 1): the move must leave Black without a forced
   * checkmate (or stalemate) within `depth` Black moves.
   */
  | { kind: 'defend'; depth?: number }
  /**
   * The move passes the safety guard of the item's level (03-assessment.md §5.3, src/analysis `safetyGuard`):
   * no allowed mate within k, no allowed loss ≥ T within h compared with the best alternative. The level
   * comes from the item id (`b05l2-04` -> Basic; `guardForUnit`), else Basic; `guard` overrides h/k/T.
   */
  | { kind: 'safe'; guard?: GuardOverride };

/** Per-item safety-horizon override (04-architecture.md §5.4, R7): h 0–3 plies, k 0–2 moves, T ≥ 1 point. */
export interface GuardOverride {
  h?: number;
  k?: number;
  T?: number;
}

/** Make one move that satisfies `goal`. `solution` documents a correct answer and is verified in tests. */
export type MoveExercise = PositionSpec & ExerciseMeta & {
  type: 'move';
  prompt: string;
  goal: MoveGoal;
  /** If set, only this piece may be moved. */
  from?: string;
  solution: { from: string; to: string };
  explanation?: string;
};

/**
 * Find the winning capture: the engine accepts any capture whose material gain (value taken minus
 * value lost to an immediate recapture) is positive and the best available. `solution` is verified.
 */
export type CaptureExercise = PositionSpec & ExerciseMeta & {
  type: 'capture';
  prompt: string;
  solution: { from: string; to: string };
  explanation?: string;
};

/**
 * A short combination played against the engine: Red moves, the engine answers with a best
 * defence, and so on. `checkmate`: mate (or stalemate, also a win) within `moves` Red moves, and
 * not sooner. `win-material`: end at least WIN_MATERIAL_THRESHOLD points up by the search in
 * src/puzzles/logic.ts. Every Red move the engine confirms is accepted, not only the stored line.
 * `solution` is the main line, alternating Red and Black moves and ending with a Red move.
 */
export type CombinationExercise = PositionSpec & ExerciseMeta & {
  type: 'combination';
  prompt: string;
  goal: 'checkmate' | 'win-material';
  /** Number of Red moves: 2 to 4 (win-material: 2 or 3). */
  moves: number;
  solution: { from: string; to: string }[];
  /**
   * Every winning first move (required when `moves` ≥ 4). Listing all winning first moves of a mate in 4
   * takes the engine seconds, too slow for a tap on a phone, so they are computed once at authoring time;
   * `npm run content:deep` re-proves the list is complete. Later moves are always judged by the engine.
   */
  firstMoves?: { from: string; to: string }[];
  /** Optional i18n hint per Red move (index 0 = first Red move). */
  hints?: string[];
  /**
   * Varied defence (02-curriculum.md e01, 05 `VAR`; opt-in): in practice the opponent picks among ALL its
   * best-defence replies (`bestCombinationReplies`), unseen ones first (from the local attempt log), then by
   * the seed, instead of the stored main line. Jump tests keep the stored line. Default false: unchanged.
   */
  variedDefence?: boolean;
  /**
   * How the stored line ends (goal `checkmate` only). Without it the line must end in checkmate. `stalemate` (elementary endgames, i10):
   * the line must end with an opponent who is not in check and has no legal move, which also wins; the player then speaks of a win, not of
   * checkmate.
   */
  ending?: 'stalemate';
  explanation?: string;
};

/**
 * Move classes of a `decision` (02-curriculum.md §5.1/§5.3; 04-architecture.md §5.3 names in brackets):
 * - `target` [best/good]: serves the lesson's idea — accepted;
 * - `sound` [best/good]: good, but not the idea — accepted (authored only);
 * - `dubious` [playable]: safe, misses the objective — "try again, no penalty" or accepted with a comment
 *   (`dubious`); assessments give 0, or 0.5 with `partial`;
 * - `error` [mistake/blunder]: fails the safety guard (an allowed mate within k or a loss ≥ T within h) —
 *   rejected, the refutation is shown, a heart is lost.
 */
export const MOVE_CLASSES = ['target', 'sound', 'dubious', 'error'] as const;
export type MoveClass = (typeof MOVE_CLASSES)[number];

/**
 * One row of a complete move table: every legal move of the position has exactly one row.
 * `computed`: the class the analysis rule gives (src/lessons/decision.ts `computeMoveClass`: guard fails ->
 * error; objective met -> target; else dubious); the validator recomputes it and fails on drift.
 * `authored`: set or confirmed by the author; `reason` (an i18n key saying why) is then required. An authored
 * target/sound/dubious move must still pass the guard; an authored `error` may be a refutation beyond the horizon.
 */
export interface MoveTableEntry {
  /** ICCS `from-to`, e.g. "h2-e2". */
  move: string;
  class: MoveClass;
  source: 'computed' | 'authored';
  /** i18n key: feedback for this move. Required when `source` is `authored`. */
  reason?: string;
  /** Misconception id (`b06.m2`) a learner playing this move shows; must be listed in `misconceptions`. */
  misconception?: string;
}

/**
 * One move where several are reasonable (02-curriculum.md §5.1). The verdict is a lookup in the complete,
 * committed `table` (no runtime search; `scripts/move-table.ts` proposes the table, the author edits, the
 * validator recomputes the computed rows). `objective` is the declarative predicate (src/analysis
 * `Predicate`) that widens "target"; `guard` overrides the level's safety horizon.
 */
export type DecisionExercise = PositionSpec & ExerciseMeta & {
  type: 'decision';
  prompt: string;
  objective?: Predicate;
  guard?: GuardOverride;
  table: MoveTableEntry[];
  /**
   * Default true: the objective allows several moves, so at least two moves must be target/sound (a single
   * stored variation is never silently forced). false: exactly one accepted move.
   */
  alternatives?: boolean;
  /** `retry` (default): a dubious move is "try again", no heart. `accept`: accepted with a comment. */
  dubious?: 'retry' | 'accept';
  /** Assessments: a dubious move earns 0.5 instead of 0 (03-assessment.md §3.2). */
  partial?: boolean;
  /** Hint ladder (02 §5.2): 1 the idea (`idea` key), 2 the piece (`move`'s from point), 3 the move. `move` is a target. */
  hints?: { idea: string; move: string };
  explanation?: string;
};

/** One answer of a `choice`. `text` is an i18n key; `move` (ICCS `from-to`) shows a move on the board and in notation. */
export interface ChoiceOption {
  /** Stable id within the item (`a`, `b`, `none`): attempts and feedback refer to it, never to the shuffled position. */
  id: string;
  text?: string;
  move?: string;
  correct: boolean;
  /** i18n key shown after answering when this option was picked (or, for a correct one, missed). */
  feedback: string;
  /** Distractors: the misconception id this choice reveals (listed in the item's `misconceptions`). */
  misconception?: string;
  /** Keep this option at its authored place when shuffling (e.g. "none of these" last). */
  fixed?: boolean;
}

/**
 * A question about a position with 3–4 options, shuffled with a seed (src/lessons/choice.ts). `multi`: tick
 * every correct option (exact set). Never the only evidence for an outcome about acting (02 §5.1).
 */
export type ChoiceExercise = PositionSpec & ExerciseMeta & {
  type: 'choice';
  prompt: string;
  multi?: boolean;
  options: ChoiceOption[];
  /**
   * Pieces marked on the board: the features the question is about (02 i11). It is help, so only G2 items may have it, and
   * the prompt or the options must also name the pieces (a mark has no text).
   */
  highlight?: string[];
  explanation?: string;
};

// ---------- `line`: an authored move tree (04-architecture.md §5.2; S2.8) ----------

/**
 * What a leaf of a line tree states (validated at authoring time on the stored path; reaching the leaf ends the item):
 * - `checkmate`: the opponent, to move, has no legal move (mate, or stalemate, also a win);
 * - `material`: the learner's material (static count, `materialBalance`) is ≥ `gain` points above the start;
 * - `predicate`: the objective predicate holds, evaluated with `before` = the line's start position and `moves` =
 *   the whole path (so pieces are named by their squares in the start position);
 * - `end`: "reached the plan position": nothing to prove; the leaf's `text` is the summary.
 */
export type LineGoal =
  | { kind: 'checkmate' }
  | { kind: 'material'; gain: number }
  | { kind: 'predicate'; predicate: Predicate }
  | { kind: 'end' };

export interface LineLeaf {
  kind: 'leaf';
  goal: LineGoal;
  /** i18n key shown when the leaf is reached (the summary). */
  text?: string;
}

/**
 * A forced claim at a learner node, proven by the validator for EVERY defence (not only the authored replies):
 * `mate`: the learner forces mate within `moves` (1–3) and every accepted move keeps it; `material`: the learner
 * wins ≥ `gain` points within `depth` plies (searchScore / moveScore + capture quiescence) and every accepted move
 * keeps it.
 */
export type LineClaim = { kind: 'mate'; moves: number } | { kind: 'material'; gain: number; depth: number };

/**
 * A learner node: the COMPLETE move table of its position (the `decision` table format and rules: classes, computed
 * vs authored rows, guard), and the continuation after each move that has one. A target/sound move without a
 * continuation leaves the tree (hand-over, or the item ends under F1). `error` rows never have a continuation.
 */
export interface LineLearnerNode {
  kind: 'learner';
  table: MoveTableEntry[];
  /** The objective of the computed rows (default: the item's `objective`). */
  objective?: Predicate;
  /** As on `decision`: false = exactly one accepted move (a forced line); default ≥ 2. */
  alternatives?: boolean;
  claim?: LineClaim;
  /** Hint ladder of this node (as `decision.hints`; practice only). */
  hints?: { idea: string; move: string };
  /** Move key ("h2-e2") -> what follows it. */
  next?: Record<string, LineOpponentNode | LineLeaf>;
}

/** One authored opponent reply: a weight for the seeded choice (default 1) and an explanation key ("Black deviates…"). */
export interface LineReply {
  move: string;
  weight?: number;
  text?: string;
  next: LineLearnerNode | LineLeaf;
}

/**
 * An opponent node: one or more authored replies (main line first). Practice picks one by coverage (replies this
 * learner has not met yet first, from the local attempt log) and the seed, weighted; tests always play the first.
 * Every authored reply must pass the item's safety guard from the opponent's side (07-sourcing.md §4.1).
 */
export interface LineOpponentNode {
  kind: 'opponent';
  replies: LineReply[];
}

export type LineNode = LineLearnerNode | LineOpponentNode | LineLeaf;

/** A training partner of src/play by name (03-assessment.md §5.2), for play off the tree. */
export type PartnerSpec =
  | { kind: 'best-defence'; k?: number; resist?: boolean; d?: number }
  | { kind: 'forcing-attack'; k?: number }
  | { kind: 'safe-sparring'; d?: number; tau?: number }
  | { kind: 'pressing'; d?: number };

/**
 * Play after the learner leaves the tree: the opponent is the chain of `partner` (src/play `chain`), the learner's
 * moves are classed in the analysis Worker by the default class (04 §5.4), and the item ends when `goal` holds, after
 * `moves` learner moves, or when the partner has no move. Without `handOver` the item ends where the tree ends (F1).
 */
export interface LineHandOver {
  partner: PartnerSpec[];
  /** Learner moves off the tree before the item ends (1–20). */
  moves: number;
  goal?: Exclude<LineGoal, { kind: 'end' }>;
}

/**
 * A move tree played from one side (02-curriculum.md §5.1 `line`, 04 §5.2). `objective` is the default objective of
 * the computed rows and of the default class off the tree; `guard` overrides the level's safety horizon (for the
 * learner's moves and the authored replies). Credit (03 §3.2): 1 when every on-tree learner move was target/sound at
 * the first answer; with `partial`, the per-node credit (sum ÷ nodes); 0 after an error-class move.
 */
export type LineExercise = PositionSpec & ExerciseMeta & {
  type: 'line';
  prompt: string;
  root: LineLearnerNode;
  objective?: Predicate;
  guard?: GuardOverride;
  /** As on `decision`: a dubious move is "try again" (default) or accepted with a comment. */
  dubious?: 'retry' | 'accept';
  partial?: boolean;
  handOver?: LineHandOver;
  explanation?: string;
};

// ---------- `play` and `review`: practical tasks (03-assessment.md §5; S2.12) ----------

/**
 * Task kinds of 03 §5.2 (the "task kind → partner" table). The kind fixes the partner chain of each regime
 * (src/assessment/practical.ts `partnerPlan`):
 * - `drill`: safety and development drills (`b08-g1`): safe-sparring(2, τ of the level) in both regimes;
 * - `opening`: scripted tree → pressing(2); under fallback F5: tree → safe-sparring(2, τ);
 * - `plan`, `hold`: (threat) tree → forcing-attack(2) → pressing(2); under F1 the task ends when only pressing would move;
 * - `convert`: counterplay tree → forcing-attack(2) → pressing(2); under F1c → best-defence in resist mode;
 * - `game`: a full game (80-move cap, 30-move no-capture limit, material rule): optional tree → pressing(2); under
 *   F2 safe-sparring(2, 1.0), result not scored; F2b (task flag `f2b`) adds the scripted line and its line share.
 */
export const TASK_KINDS = ['drill', 'opening', 'plan', 'hold', 'convert', 'game'] as const;
export type TaskKind = (typeof TASK_KINDS)[number];

/** Rubrics of 03 §5.3 (R7 only on `review` items). */
export const RUBRIC_IDS = ['R0', 'R1', 'R2', 'R3', 'R4', 'R5', 'R6', 'R7'] as const;
export type RubricId = (typeof RUBRIC_IDS)[number];

/** One rubric of a task and its weight in percent (the weights of a task sum to 100). */
export interface RubricWeight {
  rubric: Exclude<RubricId, 'R7'>;
  weight: number;
}

/**
 * A practical task (03-assessment.md §5.1): start position, learner side (`side`), task kind (→ partner chain and
 * fallback), move cap, rubrics with weights, objective predicates, pass mark and a neutral prompt (the goal, not the
 * method). Played by src/components/PlayView.tsx through src/assessment/practical.ts; scored by
 * src/assessment/rubrics.ts.
 */
export type PlayExercise = PositionSpec & ExerciseMeta & {
  type: 'play';
  prompt: string;
  task: TaskKind;
  /** Learner moves before the task ends with no result (1–80). `game` tasks use the full-game rules (80) instead. */
  cap: number;
  /** The scripted first part: opening tree, threat tree or counterplay tree, in the `line` node format. */
  tree?: LineLearnerNode;
  rubrics: RubricWeight[];
  /** R3's objective predicate (judged at the end, `before` = the start position, `moves` = the whole game); also the
   * objective of the default class off the tree (line share). */
  objective?: Predicate;
  /**
   * R3's predicate when a task also scores line share (02 i11: R6 + R3): there `objective` says what ONE move does ("brings
   * out a piece or joins the attack on a target") and `plan` what the position shows at the END ("two pieces attack one
   * target"). Judged like R3's `objective`, which it replaces.
   */
  plan?: Predicate;
  /**
   * R5's holding predicate (03 §5.3): `end` = judged at the end like `objective`; `any-move` = after some learner move
   * (`before` = the position before that move, `moves` = [that move]; e.g. `threat { created: true }` = counterplay).
   */
  holding?: { predicate: Predicate; when?: 'end' | 'any-move' };
  /** R2: developed pieces by learner move `n` ≥ `target` (03 §5.3). */
  development?: { n: number; target: number };
  /** Line share window L (≥ 6 counted moves) of R6 and of F2b. */
  lineShare?: number;
  /** A serious allowed loss is a critical failure (03 §5.6). */
  safetyGate?: boolean;
  /** Pass mark (default 75). */
  passMark?: number;
  guard?: GuardOverride;
  /** Resist mode may run at k = d = 3: the task's positions were measured within budget (S2.6). Default k = d = 2. */
  measured?: boolean;
  /** `game` tasks: F2 failed the §5.7 guard, so the fallback is F2b (scripted tree + line share; needs `tree`, `lineShare`). */
  f2b?: boolean;
  /** The task claims counterplay or resistance: §5.7 item 5 requires a partner threat in the reference run. */
  resistance?: boolean;
  /**
   * §5.7 reference runs: authored learner lines (move keys, learner moves only, in order). The first is the reference
   * run, the second the reviewer's second plan. Where a line runs out (or does not apply), the reference player
   * (forcing-attack, then pressing) continues.
   */
  reference?: string[][];
  explanation?: string;
};

/** The 03 §5.3 signal categories a review asks for (R7: "reason category"). */
export const REVIEW_CATEGORIES = ['allowed-loss', 'missed-gain', 'missed-mate', 'allowed-mate'] as const;
export type ReviewCategory = (typeof REVIEW_CATEGORIES)[number];

/** One turning point of a reviewed game: a learner move, its detected category and the better-move table there. */
export interface TurningPoint {
  /** Index into `moves` (a learner move). */
  ply: number;
  category: ReviewCategory;
  /** COMPLETE move table of the position before that move (the `decision` rules): target/sound = a better move. */
  table: MoveTableEntry[];
  objective?: Predicate;
  /** i18n key: what went wrong (shown after the review). */
  text?: string;
}

/**
 * A `review` task (03-assessment.md §5.3 R7, `a10-g1`): an authored game from the start position (both sides' moves,
 * the learner plays `side`). The learner marks the turning point, plays a better move there (as a `decision`, judged
 * by the turning point's table) and chooses the reason. `turningPoints`: the top 1–3 by size, largest first
 * (verified by the validator with the level's signals). Positional reflection is not scored.
 */
export type ReviewExercise = PositionSpec & ExerciseMeta & {
  type: 'review';
  prompt: string;
  /** Every move of the game, move keys ("h2-e2"). */
  moves: string[];
  turningPoints: TurningPoint[];
  guard?: GuardOverride;
  passMark?: number;
  explanation?: string;
};

export type Exercise =
  | LearnExercise
  | SelectSquaresExercise
  | MoveExercise
  | CaptureExercise
  | CombinationExercise
  | DecisionExercise
  | ChoiceExercise
  | LineExercise
  | PlayExercise
  | ReviewExercise;
export type ExerciseType = Exercise['type'];

export interface Lesson {
  id: string;
  title: string;
  exercises: Exercise[];
}

/** A track is a separate path: its first lesson is open from the start, then lessons unlock in order. */
export type Track = 'basics' | 'intermediate' | 'advanced' | 'expert' | 'master';

export interface Unit {
  id: string;
  title: string;
  description: string;
  /** Defaults to 'basics' (required, and matching the id prefix, in new-course units). Units of one track must be consecutive. */
  track?: Track;
  lessons: Lesson[];
  /**
   * Extra-practice pool (05-migration.md MU1): practice items outside the lesson sequence, used by "more
   * practice" and remediation. Validated like lesson items; no `learn` cards.
   */
  pool?: Exercise[];
}

// ---------- Assessment pools (03-assessment.md §4, §6, §7; backlog S2.13) ----------

/**
 * Pool kinds, each a separate file `src/content/assessment/<pool id>.json` (03 §4.3, §6, §7.2; separate from practice
 * and from each other):
 * - `check`: a unit check pool `<unit>-check` (items `<unit>-cNN`; interleaved items of an earlier unit live in that
 *   unit's check pool, tagged with it);
 * - `placement`: a level placement pool `p<prefix>` (items `p<prefix>-NN`, e.g. `pi-14`);
 * - `placement-practical`: a level's placement practical tasks `p<prefix>-g` (items `p<prefix>-gN`, each with
 *   `equivalentOf` = the unit task it stands for, 03 §7.4);
 * - `exam`: a level exam pool `x<prefix>` (items `x<prefix>-gN` play tasks, `x<prefix>-rN` reviews, each with `slot`).
 */
export const POOL_KINDS = ['check', 'placement', 'placement-practical', 'exam'] as const;
export type PoolKind = (typeof POOL_KINDS)[number];

/**
 * An assessment item: an exercise (every new-course metadata field required: id, version, status, source, side,
 * strand, nature, critical, misconceptions) plus the 03 §4.2 rule 9 fields that only assessment items carry.
 */
export type AssessmentItem = Exercise & {
  /** The unit the item is tagged with (coverage, interleaving, remediation). RS placement items: b01–b08. */
  unit: string;
  /** The lesson whose objective the item tests (`b05l2`); remediation maps a miss to it (03 §4.4). */
  objective: string;
  /** RS placement item set in a full-board position typical of a higher level (03 §7.2; tagged b08). */
  fullBoard?: boolean;
  /** Placement practical task: the unit task (`b10-g1`) a pass is counted as (03 §7.4). */
  equivalentOf?: string;
  /** Exam task: the slot of 03 §6 it fills (`xb-games`, `xi-F5-opening`, …; see src/assessment/exams.ts). */
  slot?: string;
};

export interface AssessmentPool {
  /** = the file name: `b09-check`, `pb`, `pb-g`, `xb`. */
  id: string;
  kind: PoolKind;
  /** Check pools: the unit. */
  unit?: string;
  /** Placement, placement-practical and exam pools: the level. */
  level?: Track;
  /** Check pools: the unit's primary strand (PA / OD / DE units need ≥ 1/4 quiet items, 03 §4.1). */
  primaryStrand?: Strand;
  /** Assessment version (recorded on grants as `assessmentVersion`), integer ≥ 1. */
  version: number;
  items: AssessmentItem[];
}
