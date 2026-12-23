// Dev-time: the planned items of unit i07 (S3.6.c) as data, their facts from the engine and their drafts in memory (text KEYS only).
// Writes no file: `npx tsx scripts/generate-i07.ts plan` prints the item rows of docs/curriculum-upgrade/i07-plan.md, checks that the
// plan contains them, and runs the content validators on the drafts; `npx tsx scripts/build-i07.ts` writes the two content files.
import { readFileSync } from 'node:fs';
import { hasForcedWin, isGeneralAttacked, legalMoves, makeMove, toFen, type Move, type Position } from '../src/engine';
import { positionOf } from '../src/lessons/answers';
import { bal, flip, gain, gives, key, mv } from '../src/content/i04-patterns';
import { escapes, GENERATOR_VERSION as I06_VERSION, holds, isQuiet, matesIn1, rowsOf, type Method, type Row } from '../src/content/i06-patterns';
import {
  counterOf, factOf, factsOf, fasterOf, GENERATOR_VERSION, isLate, isSlow, isWrongTrade, sample, settles, threatOf, wayOf, type Defence, type Fact, type Threat, type Way,
} from '../src/content/i07-patterns';
import { syncSafety } from '../src/content/proof-search';

/* eslint-disable @typescript-eslint/no-explicit-any */
const OLD: Record<string, any> = Object.fromEntries(
  ['09-tactics', '11-hidden-attacks'].flatMap((f) => JSON.parse(readFileSync(`src/content/lessons/${f}.json`, 'utf8')).lessons).map((l: any) => [l.id, l]),
);
const isLegacy = (from: string) => /^u\d+l\d+#\d+$/.test(from);
const old = (ref: string) => OLD[ref.split('#')[0]].exercises[Number(ref.split('#')[1])];
/** An old row with the edits of its item: a letter to put on a square, or null to take the piece away. */
const piecesOf = (from: string, edit: Item['edit'] = {}): Record<string, string> =>
  Object.fromEntries(Object.entries({ ...old(from).pieces, ...edit }).filter((x): x is [string, string] => x[1] !== null));
/** `u9l3#5` (an old row, perhaps edited) or a seed of i07-patterns.ts. */
export function positionFrom(from: string, edit?: Item['edit']): Position {
  const p = isLegacy(from) ? positionOf({ ...old(from), pieces: piecesOf(from, edit) }) : sample(from);
  if (!p) throw new Error(`no position for ${from}`);
  return p;
}
/** `i06:` seeds are positions of the i06 library, so they name that generator and its own seed. */
const sourceOf = ({ from, edit }: Item) =>
  isLegacy(from)
    ? edit
      ? { kind: 'derived', derivedFrom: from, transform: ['edit-pieces'] }
      : { kind: 'legacy', legacyRef: from }
    : from.startsWith('i06:')
      ? { kind: 'generated', generator: 'i06-patterns', generatorVersion: I06_VERSION, seed: from.slice(4) }
      : { kind: 'generated', generator: 'i07-patterns', generatorVersion: GENERATOR_VERSION, seed: from };

/** Shared feedback of an item: what its right moves have in common. */
type Family = 'stop' | 'trade' | 'counter' | 'later' | 'race';
export interface Item {
  id: string;
  /**
   * card · defend (`move`, every move that is not mated is sound) · decision (complete table) · pick (which of four moves is best) · race (threatened with
   * mate, the learner mates first) · line (two threats in a row) · play (the practical task).
   */
  kind: 'card' | 'defend' | 'decision' | 'pick' | 'race' | 'line' | 'play';
  from: string;
  /** An old row that needed a repair: a piece added (letter) or taken away (null), by square; the plan gives the reason. */
  edit?: Record<string, string | null>;
  assist?: 'G2' | 'G1' | 'G0' | 'TR';
  /** Prompt at G2 / G1: `i07.p.<prompt>`. */
  prompt?: string;
  fb?: Family;
  /** Hint idea of a decision or race at G2 / G1. */
  hint?: string;
  /** The tempting wrong move of a move item. */
  tempt?: string;
  /** Pick: the offered right move, and the wrong options with their misconception. */
  right?: string;
  wrong?: Record<string, string>;
  /** `defend`: the depth the judge uses (2 when a move stops the mate in one but allows a mate in two). */
  depth?: 2;
  /** `defend`: the stored solution. `decision` at G2 / G1: the accepted move the hint shows. */
  solution?: string;
  misconceptions?: string[];
  /** Marked points of a card. */
  highlight?: string[];
  /** The arrow of a card or a G2 item: a move of the opponent; default: the threat the engine finds. */
  threat?: string;
  /** Pool items: the lesson the item tests. */
  objective?: string;
  /** Unit pool or check pool. */
  extra?: boolean;
}

export const M1 = 'i07.m1',
  M2 = 'i07.m2',
  M3 = 'i07.m3';
const LESSONS: Record<string, Item[]> = {
  i07l1: [
    { id: 'i07l1-01', kind: 'card', from: 'u9l3#0', threat: 'b3-f3', misconceptions: [M1] },
    { id: 'i07l1-02', kind: 'defend', from: 'u9l3#5', edit: { d5: 'P' }, assist: 'G2', prompt: 'one', depth: 2, solution: 'c3-f3' },
    { id: 'i07l1-03', kind: 'defend', from: 'i06:2029:rh:def', assist: 'G2', prompt: 'one', depth: 2, solution: 'e9-f9' },
    { id: 'i07l1-04', kind: 'defend', from: 'i06:1380:tr:def', assist: 'G1', prompt: 'one', depth: 2, solution: 'e8-f7', fb: 'stop', tempt: 'b3-b0' },
    { id: 'i07l1-05', kind: 'card', from: 'u11l3#0' },
    { id: 'i07l1-06', kind: 'defend', from: 'u11l3#1', edit: { f3: null, h8: 'N', c0: null, g4: 'B' }, assist: 'G1', prompt: 'two', depth: 2, solution: 'd2-e1', fb: 'stop', tempt: 'f0-e1' },
    { id: 'i07l1-07', kind: 'decision', from: 'i06:356:mix:def:black', assist: 'G1', prompt: 'two', fb: 'stop', hint: 'two', solution: 'd0-e1', tempt: 'd5-f5' },
    { id: 'i07l1-08', kind: 'decision', from: 'i06:6571:mix:def', assist: 'G0', fb: 'stop', tempt: 'a9-a4' },
    { id: 'i07l1-09', kind: 'decision', from: 'i06:75:mix:def', assist: 'G0', fb: 'stop', tempt: 'c8-b8' },
  ],
  i07l2: [
    { id: 'i07l2-01', kind: 'card', from: 'i06:41356:rr:def' },
    { id: 'i07l2-02', kind: 'defend', from: 'i06:55096:rrfull:def', assist: 'G2', prompt: 'trade', depth: 2, solution: 'd9-d8' },
    { id: 'i07l2-03', kind: 'defend', from: 'i06:48794:rr:def:black', assist: 'G2', prompt: 'trade', depth: 2, solution: 'h4-h0' },
    { id: 'i07l2-04', kind: 'card', from: 'i06:117517:mix:def', misconceptions: [M3] },
    { id: 'i07l2-05', kind: 'decision', from: 'i06:8939:mix:def:black', assist: 'G1', prompt: 'trade', fb: 'trade', hint: 'trade', solution: 'g5-i4', tempt: 'd6-d3' },
    { id: 'i07l2-06', kind: 'decision', from: 'fork:66357:rhlean', assist: 'G1', prompt: 'fork', fb: 'trade', hint: 'trade', solution: 'f9-g7', tempt: 'f9-e7' },
    { id: 'i07l2-07', kind: 'pick', from: 'i06:183211:mix:def', assist: 'G0', right: 'h9-f9', wrong: { 'h9-h7': M3, 'c7-h7': M3, 'e9-f9': M1 } },
    { id: 'i07l2-08', kind: 'decision', from: 'i06:99385:mix:def', assist: 'G0', fb: 'trade', tempt: 'h9-i9' },
  ],
  i07l3: [
    { id: 'i07l3-01', kind: 'card', from: 'arena:3097:lean' },
    { id: 'i07l3-02', kind: 'race', from: 'arena:100730:duel', assist: 'G2', prompt: 'race', hint: 'race' },
    { id: 'i07l3-03', kind: 'decision', from: 'fork:2927:rhlean:black', assist: 'G2', prompt: 'counter', hint: 'counter', solution: 'b2-d2' },
    { id: 'i07l3-04', kind: 'card', from: 'arena:7126:duel:black', misconceptions: [M2] },
    { id: 'i07l3-05', kind: 'race', from: 'arena:1345163:lean:black', assist: 'G1', prompt: 'race', hint: 'race', fb: 'race', tempt: 'h1-f1' },
    { id: 'i07l3-06', kind: 'decision', from: 'i06:3859:mix:def:black', assist: 'G1', prompt: 'time', fb: 'counter', hint: 'time', solution: 'a1-a8', tempt: 'a1-b1' },
    { id: 'i07l3-07', kind: 'pick', from: 'i06:13620:mix:def', assist: 'G0', right: 'd5-c5', wrong: { 'd5-d0': M2, 'i8-f8': M2, 'e8-f9': M1 } },
    { id: 'i07l3-08', kind: 'decision', from: 'i06:11048:mix:def', assist: 'G0', fb: 'stop', tempt: 'c9-b9' },
  ],
  i07l4: [
    { id: 'i07l4-01', kind: 'card', from: 'i06:2097:mix:def', misconceptions: [M1] },
    { id: 'i07l4-02', kind: 'decision', from: 'i06:10197:mix:def', assist: 'G2', prompt: 'later', hint: 'later', solution: 'f9-g9' },
    { id: 'i07l4-03', kind: 'decision', from: 'i06:6838:mix:def:black', assist: 'G2', prompt: 'later', hint: 'later', solution: 'e1-f1' },
    { id: 'i07l4-04', kind: 'line', from: 'i06:6992:mix:def', assist: 'G1', prompt: 'line', fb: 'later', tempt: 'f8-h8' },
    { id: 'i07l4-05', kind: 'decision', from: 'i06:6585:mix:def:black', assist: 'G1', prompt: 'later', fb: 'later', hint: 'later', solution: 'c0-e2', tempt: 'g0-e2' },
    { id: 'i07l4-06', kind: 'pick', from: 'i06:6100:mixfull:def', assist: 'G0', right: 'f1-g1', wrong: { 'b3-g3': M1, 'f9-g9': M1, 'b3-b7': M2 } },
    { id: 'i07l4-07', kind: 'decision', from: 'arena:6533:duel', assist: 'G0', fb: 'later', tempt: 'a7-a4' },
    { id: 'i07-g1', kind: 'play', from: 'i06:61735:rr:def', assist: 'TR' },
  ],
};
const EXTRA: Item[] = [
  { id: 'i07-p01', kind: 'decision', from: 'i06:91674:rr:def', assist: 'G1', prompt: 'trade', fb: 'trade', hint: 'trade', solution: 'd9-d8', tempt: 'f6-g8', extra: true },
  { id: 'i07-p02', kind: 'decision', from: 'fork:4440:mixlean', assist: 'G1', prompt: 'time', fb: 'counter', hint: 'time', solution: 'b7-b9', tempt: 'f7-e5', extra: true },
  { id: 'i07-p03', kind: 'decision', from: 'i06:93157:mix:def:black', assist: 'G1', prompt: 'later', fb: 'later', hint: 'later', solution: 'a0-h0', tempt: 'a6-h6', extra: true },
];
const CHECKS: Item[] = [
  { id: 'i07-c01', kind: 'decision', from: 'i06:1678:mix:def', objective: 'i07l1', fb: 'stop', tempt: 'f4-f8' },
  { id: 'i07-c02', kind: 'decision', from: 'i06:28:rh:def:black', objective: 'i07l1', fb: 'stop', tempt: 'h2-g2' },
  { id: 'i07-c03', kind: 'decision', from: 'i06:607:mix:def', objective: 'i07l1', fb: 'stop', tempt: 'd4-f4' },
  { id: 'i07-c04', kind: 'decision', from: 'i06:262946:rh:def:black', objective: 'i07l1', fb: 'stop', tempt: 'h6-d6' },
  { id: 'i07-c05', kind: 'pick', from: 'i06:79499:rr:def', objective: 'i07l2', right: 'c8-c7', wrong: { 'b3-b7': M3, 'b3-c3': M1, 'c8-b8': M1 } },
  { id: 'i07-c06', kind: 'decision', from: 'i06:3430:rr:def', objective: 'i07l2', fb: 'trade', tempt: 'd8-e8' },
  { id: 'i07-c07', kind: 'decision', from: 'fork:210417:mixlean', objective: 'i07l2', fb: 'trade', tempt: 'd5-d0' },
  { id: 'i07-c08', kind: 'decision', from: 'i06:77799:mixfull:def:black', objective: 'i07l2', fb: 'trade', tempt: 'f0-e1' },
  { id: 'i07-c09', kind: 'race', from: 'arena:1004196:lean:black', objective: 'i07l3', fb: 'race', tempt: 'b3-c1' },
  { id: 'i07-c10', kind: 'pick', from: 'i06:9745:mix:def', objective: 'i07l3', right: 'd8-d9', wrong: { 'b9-f9': M2, 'b9-b2': M2, 'h7-h6': M1 } },
  { id: 'i07-c11', kind: 'decision', from: 'i06:10907:mixfull:def', objective: 'i07l3', fb: 'counter', tempt: 'b3-b5' },
  { id: 'i07-c12', kind: 'decision', from: 'fork:34485:mixlean', objective: 'i07l3', fb: 'counter', tempt: 'e5-e7' },
  { id: 'i07-c13', kind: 'decision', from: 'i06:8403:mix:def', objective: 'i07l4', fb: 'later', tempt: 'i9-h9' },
  { id: 'i07-c14', kind: 'pick', from: 'i06:9772:mix:def:black', objective: 'i07l4', right: 'c0-e2', wrong: { 'g0-e2': M1, 'i0-i1': M1, 'f0-f1': M1 } },
  { id: 'i07-c15', kind: 'decision', from: 'i06:3328:mix:def', objective: 'i07l4', fb: 'later', tempt: 'd8-c8' },
  { id: 'i07-c16', kind: 'decision', from: 'i06:4272:mixfull:def:black', objective: 'i07l4', fb: 'later', tempt: 'h0-h2' },
].map((x) => ({ ...x, assist: 'G0' as const, extra: true }) as Item);
export const ITEMS: readonly Item[] = [...Object.values(LESSONS).flat(), ...EXTRA, ...CHECKS];

/** Reason key of an accepted row, by the way it works (`wayOf`); null: a threatened mate in two that fails later in the line. */
const REASON: Readonly<Partial<Record<Way, string>>> = {
  check: 'i05.r.check', step: 'i06.r.step', exchange: 'i06.r.exchange', leg: 'i06.r.leg', stop: 'i05.r.stop', guard: 'i05.r.guard', file: 'i06.r.file', exit: 'i05.r.exit',
  back: 'i06.r.back', answer: 'i05.r.block',
};
/** The same for a threatened capture or fork. */
const REASON_GAIN: Readonly<Partial<Record<Way, string>>> = { check: 'i07.r.check', exchange: 'i06.r.exchange', counter: 'i07.r.counter', guard: 'i07.r.guard', away: 'i07.r.away' };

const sol = (k: string) => ({ from: k.slice(0, 2), to: k.slice(3) });
const flat = (k: string) => k.replace('-', '');
const signed = (n: number) => (n > 0 ? `+${n}` : `${n}`.replace('-', '−'));
const plus = (p: Position, k: string) => `${k}${gives(p, mv(p, k)) ? '+' : ''}`;
const isMate = (t: Threat) => t.kind === 'mate1' || t.kind === 'mate2';
/** A capture of a strong piece that does not help (i07.m3); taking a Soldier is no trade of attackers. */
const wrongTrade = (p: Position, r: Row) => isWrongTrade(p, r) && ['chariot', 'horse', 'cannon'].includes(p.board[mv(p, r.move).to]!.type);
/** The misconception a wrong move shows: a trade that does not help, a threat that is too slow, or an answer to the first threat only. */
export const tagOf = (p: Position, f: Fact): string | null => (wrongTrade(p, f) ? M3 : isSlow(f) ? M2 : isLate(f) ? M1 : null);
const WRONG: Record<string, string> = { [M1]: 'i07.r.later', [M2]: 'i07.r.slow', [M3]: 'i07.r.trade' };
/** What a wrong move allows, in general words. */
const plainReason = (r: Row) => (r.mate === 1 ? 'i05.r.mate' : r.mate === 2 ? 'i05.r.mate2' : 'i06.r.loses');
/** Reason key of a wrong row: its misconception, and whether the opponent then mates within two or wins material. */
export const wrongReason = (p: Position, f: Fact): string => {
  const tag = tagOf(p, f);
  return tag ? `${WRONG[tag]}.${f.mate ? 'mate' : 'loses'}` : plainReason(f);
};

export interface Draft {
  item: any;
  /** The engine facts of the plan's row. */
  facts: string;
  nodes: number;
}

// ---------- The practical task and the line: trees of accepted moves ----------

/** Accepted learner moves; each with the opponent's stored reply and what follows, or null: the end of the tree. */
interface Tree {
  [move: string]: { reply: string; next: Tree } | null;
}
const HOLD_END: Tree = { 'd9-e8': { reply: 'h9-h8', next: { 'e5-h5': null, 'e7-g6': null } }, 'f9-e8': { reply: 'h9-h8', next: { 'e5-h5': null, 'e7-g6': null } } };
export const TREES: Record<string, Tree> = {
  'i07l4-04': { 'g9-i7': { reply: 'g6-c6', next: { 'c9-e7': null } } },
  'i07-g1': { 'f8-f7': { reply: 'f6-f7', next: { 'e8-d8': { reply: 'f7-f8', next: HOLD_END } } } },
};
/** Counterplay at the end of the task: the learner's last move creates a threat (the holding predicate of the task). */
export const COUNTERPLAY = { kind: 'threat', created: true, h: 2, k: 2, T: 2 };

/** Every learner node of a tree: its number of learner moves so far, its position, the path to it and its branches. */
export function nodesOf(tree: Tree, p: Position, path: string[] = []): { depth: number; path: string[]; p: Position; branches: Tree }[] {
  return [
    { depth: path.length / 2 + 1, path, p, branches: tree },
    ...Object.entries(tree).flatMap(([k, x]) => {
      if (!x) return [];
      const q = makeMove(p, mv(p, k));
      return nodesOf(x.next, makeMove(q, mv(q, x.reply)), [...path, k, x.reply]);
    }),
  ];
}
/** Learner lines of a tree, for the reference runs of the task. */
const linesOf = (tree: Tree, path: string[] = []): string[][] => Object.entries(tree).flatMap(([k, x]) => (x ? linesOf(x.next, [...path, k]) : [[...path, k]]));

/** `<id>.n<depth>`, with a letter when several branches reach the same depth. */
const nodeKey = (id: string, tree: Tree, p: Position, path: string[]) => {
  const same = nodesOf(tree, p).filter((n) => n.path.length === path.length);
  return `${id}.n${path.length / 2 + 1}${same.length > 1 ? 'ab'[same.findIndex((n) => n.path.join() === path.join())] : ''}`;
};

// ---------- One item ----------

/** The item as it would be stored (text keys only) and its facts. Throws when a planned fact does not hold. */
export function draft(it: Item): Draft {
  const p = positionFrom(it.from, it.edit);
  const need = (ok: unknown, why: string) => {
    if (!ok) throw new Error(`${it.id}: ${why}`);
  };
  const o = isLegacy(it.from) ? old(it.from) : null;
  const neutral = it.assist === 'G0' || it.assist === 'TR';
  const place = o ? { pieces: piecesOf(it.from, it.edit) } : { fen: toFen(p) };
  const base = { id: it.id, version: 1, status: 'verified', source: sourceOf(it), side: p.turn };
  const meta = (strand: string, nature: string, critical: boolean, misconceptions: string[] = []) => ({
    ...base, strand, nature, critical: critical && !!it.objective, assist: it.assist, misconceptions, ...place, ...(it.objective ? { unit: 'i07', objective: it.objective } : {}),
  });
  const feedback = () => {
    need(it.tempt && it.fb, 'needs a tempting move and a feedback family');
    const f = it.fb === 'stop' ? 'i06.fb.stop' : `i07.fb.${it.fb}`;
    return { feedback: { purpose: `${f}.purpose`, keyReply: `${f}.key`, commonError: `${f}.error`, temptingAlternative: { move: it.tempt, text: `${it.id}.tempt` } } };
  };
  const size = `${p.board.filter(Boolean).length}p ${signed(bal(p))}`;
  const arrow = (k: string | undefined) => (k && (it.kind === 'card' || it.assist === 'G2') ? { threat: sol(k) } : {});

  if (it.kind === 'race') {
    const f = fasterOf(p);
    need(f, 'no faster attack');
    const line = [f!.first, f!.reply, f!.second];
    // no other first move mates, only later: the opponent mates first, or some reply leaves no forced mate within four more moves
    const first = (m: Move) => hasForcedWin(makeMove(p, m), 1) || hasForcedWin(makeMove(p, m), 2);
    const loose = legalMoves(p).filter((m) => key(m) !== f!.first && !first(m) && !escapes(p, m, 2).some((r) => holds(p, m, r)));
    need(!loose.length, `also a slower mate: ${loose.map(key)}`);
    const facts = `${size}; threat ${f!.threats.join(', ')}#; first ${f!.first}+ ${f!.reply} ${f!.second}#, ${f!.replies === 1 ? 'the only reply' : `${f!.replies} replies`}${it.tempt ? `; tempting ${punished(p, factOfAny(p, it.tempt, f!.threats[0]))}` : ''}`;
    return {
      item: {
        type: 'combination', ...meta('TC', 'tactic', true), prompt: neutral ? `a03.n.${p.turn}` : `i07.p.${it.prompt}`, goal: 'checkmate', moves: 2, solution: line.map(sol),
        ...(neutral ? {} : { hints: [`i07.h.${it.hint}`] }), explanation: `${it.id}.x`, ...arrow(f!.threats[0]), ...(it.assist === 'G2' ? {} : feedback()),
      },
      facts, nodes: 0,
    };
  }
  if (it.kind === 'line' || it.kind === 'play') return treeItem(it, p, size, meta, need, feedback);

  // a legacy position may have several mating moves or no sound table: its card says so, and a `defend` item proves its own moves
  const d = o ? null : factsOf(p, 400_000);
  const t = d?.threat ?? threatOf(p) ?? ({ kind: 'mate1', moves: matesIn1(flip(p)).map((m) => m.move), targets: [] } as Threat);
  if (it.kind === 'card') {
    need(o || d, 'no defence position');
    const holdsText = d ? defenceText(p, d) : legacyText(p, t);
    return { item: { type: 'learn', ...base, misconceptions: it.misconceptions ?? [], ...place, ...(it.highlight ? { highlight: it.highlight } : {}), ...arrow(it.threat ?? t.moves[0]), text: `${it.id}.text` }, facts: `${size}; ${holdsText}`, nodes: d?.nodes ?? 0 };
  }
  if (it.kind === 'defend') {
    // the judge only looks for a mate within `depth`: every move it accepts must also be sound
    const rows = (d?.facts ?? rowsOf(p, false, 3_000_000)!.rows.map((r) => factOf(p, r, t))) as Fact[];
    const stops = rows.filter((r) => !r.mate || r.mate > (it.depth ?? 1));
    need(stops.every((r) => r.cls === 'target') && stops.some((r) => r.move === it.solution), `a move stops the mate but is not sound: ${stops.filter((r) => r.cls !== 'target').map((r) => `${r.move} ${r.cls}`)}`);
    need(stops.every((r) => !gives(p, mv(p, r.move)) || settles(p, mv(p, r.move))), 'an accepted check does not settle the matter');
    if (it.tempt) need(rows.some((r) => r.move === it.tempt) && !stops.some((r) => r.move === it.tempt), `${it.tempt} is accepted or not legal`);
    const quiet = stops.every((r) => isQuiet(p, mv(p, r.move)));
    const text = d ? defenceText(p, d) : legacyText(p, t, rows);
    return {
      item: {
        type: 'move', ...meta('DE', quiet ? 'quiet' : 'tactic', false), prompt: `i07.p.${it.prompt}`, goal: { kind: 'defend', ...(it.depth ? { depth: it.depth } : {}) }, solution: sol(it.solution!),
        explanation: `${it.id}.x`, ...arrow(it.threat ?? t.moves[0]), ...(it.assist === 'G2' ? {} : feedback()),
      },
      facts: `${size}; ${text}${it.tempt ? `; tempting ${punished(p, rows.find((r) => r.move === it.tempt)!)}` : ''}`, nodes: d?.nodes ?? 0,
    };
  }

  need(d, 'no defence position');
  const row = (k: string) => {
    const r = d!.facts.find((x) => x.move === k);
    if (!r) throw new Error(`${it.id}: ${k} is not legal`);
    return r;
  };
  const quiet = d!.accepted.every((k) => isQuiet(p, mv(p, k)));
  const critical = t.kind === 'mate1';
  if (it.kind === 'pick') {
    need(d!.accepted.includes(it.right!), `${it.right} is not accepted`);
    for (const [k, why] of Object.entries(it.wrong!)) need(row(k).cls === 'error' && tagOf(p, row(k)) === why, `${k} shows ${tagOf(p, row(k))}, not ${why}`);
    const options = [
      { id: 'a', move: it.right, correct: true, feedback: `${it.id}.ok` },
      ...Object.entries(it.wrong!).map(([move, misconception], i) => ({ id: 'bcd'[i], move, correct: false, feedback: `${it.id}.${flat(move)}`, misconception })),
    ];
    return {
      item: { type: 'choice', ...meta('DE', quiet ? 'quiet' : 'tactic', critical, [...new Set(Object.values(it.wrong!))].sort()), prompt: `i01.n.c.${p.turn}`, options },
      facts: `${size}; ${defenceText(p, d!)}; right ${it.right}; wrong ${Object.keys(it.wrong!).map((k) => `${punished(p, row(k))} [${tagOf(p, row(k))}]`).join(', ')}`, nodes: d!.nodes,
    };
  }
  if (it.tempt) need(row(it.tempt).cls === 'error', `${it.tempt} is no error`);
  if (it.solution) need(d!.accepted.includes(it.solution), `${it.solution} is not accepted`);
  const table = tableOf(p, d!, need);
  return {
    item: {
      type: 'decision', ...meta('DE', quiet ? 'quiet' : 'tactic', critical, [...new Set(table.flatMap((r) => r.misconception ?? []))].sort()), prompt: neutral ? `a03.n.${p.turn}` : `i07.p.${it.prompt}`,
      guard: { h: 3 }, table, ...(d!.accepted.length === 1 ? { alternatives: false } : {}), ...arrow(it.threat ?? t.moves[0]),
      ...(neutral ? {} : { hints: { idea: `i07.h.${it.hint}`, move: it.solution } }), ...(it.assist === 'G2' ? {} : feedback()), ...(it.objective ? {} : { explanation: `${it.id}.x` }),
    },
    facts: `${size}; ${defenceText(p, d!)}${it.tempt ? `; tempting ${punished(p, row(it.tempt))}` : ''}`, nodes: d!.nodes,
  };
}

const reasonOf = (p: Position, k: string, t: Threat): string | null => {
  const way = wayOf(p, mv(p, k), t);
  return way === null ? (t.kind === 'mate2' ? 'i07.r.holds' : null) : ((isMate(t) ? REASON : REASON_GAIN)[way] ?? null);
};
/** The complete table of a decision or a line node, every row with its reason. */
function tableOf(p: Position, d: { threat: Threat; facts: Fact[] }, need: (ok: unknown, why: string) => void): any[] {
  return d.facts.map((r) => {
    const tag = tagOf(p, r);
    const reason = r.cls === 'target' ? reasonOf(p, r.move, d.threat) : wrongReason(p, r);
    need(reason, `${r.move}: no reason text for ${wayOf(p, mv(p, r.move), d.threat)}`);
    need(r.cls === 'target' || r.cls === 'error', `${r.move} is ${r.cls}: it needs its own reason`);
    return { move: r.move, class: r.cls, source: 'authored', reason, ...(r.cls === 'error' && tag ? { misconception: tag } : {}) };
  });
}

/** The class, tag and threat of one move of a race position (its table is not stored). */
function factOfAny(p: Position, k: string, threat: string): Fact {
  const r = rowsOf(p, false, 3_000_000)!.rows.find((x) => x.move === k)!;
  return factOf(p, r, { kind: 'mate1', moves: [threat], targets: [] });
}

type Meta = (strand: string, nature: string, critical: boolean, misconceptions?: string[]) => object;
/** The `line` of i07l4 and the practical task: every node with a complete table from the rule of i06 and the level's guard. */
function treeItem(it: Item, p: Position, size: string, meta: Meta, need: (ok: unknown, why: string) => void, feedback: () => object): Draft {
  const tree = TREES[it.id];
  const play = it.kind === 'play';
  const facts: string[] = [];
  const tags = new Set<string>();
  const guard = syncSafety();
  const node = (n: Tree, q: Position, path: string[]): any => {
    const name = nodeKey(it.id, tree, p, path);
    const t = threatOf(q);
    const last = Object.values(n).every((x) => !x);
    const rows = rowsOf(q, false, 3_000_000)!.rows.map((r) => (t ? factOf(q, r, t) : ({ ...r, stops: true, own: null } as Fact)));
    const ok = rows.filter((r) => r.cls === 'target').map((r) => r.move);
    need(Object.keys(n).every((k) => ok.includes(k)), `node ${path.join(' ')}: ${Object.keys(n)} but ${ok} hold`);
    if (!play || !last) need(ok.every((k) => k in n), `node ${path.join(' ')}: ${ok} hold, only ${Object.keys(n)} go on`);
    const table = rows.map((r) => {
      const accepted = r.move in n;
      if (play) {
        // the task judges by the level's guard; before the last node a move that passes it and still loses is refused by hand
        const m = mv(q, r.move),
          forcing = !!q.board[m.to] || gives(q, m); // the author decides captures and checks (04 §5.3)
        const v = guard(q, m, { itemId: it.id }) as { safe?: boolean };
        if (!accepted && !v.safe) return { move: r.move, class: 'error', ...(forcing ? { source: 'authored', reason: plainReason(r) } : { source: 'computed' }) };
        if (!accepted && (last || r.cls !== 'error')) {
          need(!forcing, `node ${path.join(' ')}: ${r.move} needs its own reason`);
          return { move: r.move, class: 'dubious', source: 'computed' };
        }
        return { move: r.move, class: accepted ? 'target' : 'error', source: 'authored', reason: `${name}.${flat(r.move)}` };
      }
      const tag = t && r.cls === 'error' ? tagOf(q, r) : null;
      if (tag) tags.add(tag);
      need(r.cls === 'target' || r.cls === 'error', `${r.move} is ${r.cls}`);
      const reason = r.cls === 'target' ? (t && reasonOf(q, r.move, t)) || 'i07.r.holds' : t ? wrongReason(q, r) : plainReason(r);
      return { move: r.move, class: r.cls, source: 'authored', reason, ...(tag ? { misconception: tag } : {}) };
    });
    const pass = table.filter((r) => r.class !== 'error').length;
    facts.push(`${path.length ? `after ${path.join(' ')}: ` : ''}${attackText(q, t)}; holds ${ok.map((k) => plus(q, k)).join(', ')}${play && last ? `; counter-threat ${Object.keys(n).join(', ')}` : ''}; ${rows.length} legal${play ? `, ${pass} pass the guard` : ''}`);
    return {
      kind: 'learner', table, ...(play && last ? { objective: COUNTERPLAY } : {}), ...(Object.keys(n).length === 1 ? { alternatives: false } : {}),
      ...(play || !it.hint ? {} : { hints: { idea: `i07.h.${it.hint}`, move: Object.keys(n)[0] } }),
      next: Object.fromEntries(
        Object.entries(n).map(([k, x]) => {
          if (!x) return [k, { kind: 'leaf', goal: { kind: 'end' }, text: `${it.id}.done` }];
          const r = makeMove(q, mv(q, k));
          return [k, { kind: 'opponent', replies: [{ move: x.reply, text: `${name}.reply`, next: node(x.next, makeMove(r, mv(r, x.reply)), [...path, k, x.reply]) }] }];
        }),
      ),
    };
  };
  const root = node(tree, p, []);
  const common = { explanation: `${it.id}.x` };
  if (!play) return { item: { type: 'line', ...meta('DE', 'quiet', false, [...tags].sort()), prompt: `i07.p.${it.prompt}`, guard: { h: 3 }, root, ...common, ...feedback() }, facts: `${size}; ${facts.join(' · ')}`, nodes: 0 };
  const lines = linesOf(tree);
  return {
    item: {
      type: 'play', ...meta('DE', 'tactic', false), prompt: `${it.id}.p`, task: 'hold', cap: 4, rubrics: [{ rubric: 'R5', weight: 90 }, { rubric: 'R1', weight: 10 }], holding: { predicate: COUNTERPLAY, when: 'end' },
      resistance: true, reference: [lines[0], lines.at(-1)], tree: root, ...common,
    },
    facts: `${size}; ${facts.join(' · ')}`, nodes: 0,
  };
}

// ---------- Facts as text ----------

const list = (p: Position, rows: readonly Row[]) => rows.map((r) => plus(p, r.move)).join(' ');
function threatText(p: Position, t: Threat): string {
  const o = flip(p);
  if (t.kind === 'mate1') return `threat ${t.moves.join(', ')}#`;
  if (t.kind === 'mate2') return `threat ${plus(o, t.moves[0])} and mate in two`;
  return `threat ${t.kind === 'fork' ? 'fork ' : ''}${t.moves.map((k) => plus(o, k)).join(' ')} (${t.targets.join(' ')})`;
}
/** The same at a node of a tree: the learner may be in check, or a move that takes nothing yet (a discovered check) may win material. */
function attackText(q: Position, t: Threat | null): string {
  if (t) return threatText(q, t);
  if (isGeneralAttacked(q.board, q.turn)) return 'in check';
  const o = flip(q);
  return `threat ${legalMoves(o).filter((m) => gain(o, m) >= 2).map((m) => plus(o, key(m))).join(', ')}`;
}
/** What a wrong move allows. */
export function punished(p: Position, r: Fact): string {
  const mate = r.mate === 1 ? matesIn1(makeMove(p, mv(p, r.move)))[0].move : null;
  return `${plus(p, r.move)} (${mate ? `then ${mate}#` : r.mate ? 'mate in two' : 'loses material'})`;
}
function defenceText(p: Position, d: Defence): string {
  const ok = d.accepted.map((k) => {
    const way = wayOf(p, mv(p, k), d.threat);
    const left = way === 'counter' ? d.threat.moves.map((x) => legalMoves(makeMove(p, mv(p, k))).find((y) => key(y) === x)).find(Boolean) : null;
    const answer = left ? counterOf(p, mv(p, k), left) : null;
    return `${plus(p, k)} (${way ?? 'later in the line'}${answer ? `: ${key(left!)} ${answer.answer}${answer.kind === 'mate' ? '#' : ''}` : ''})`;
  });
  const rest = d.facts.filter((r) => r.cls === 'error');
  const groups = [
    ['stops it but loses', rest.filter((r) => tagOf(p, r) === M1)],
    ['too slow', rest.filter((r) => tagOf(p, r) === M2)],
    ['wrong trade', rest.filter((r) => tagOf(p, r) === M3)],
  ] as const;
  return [threatText(p, d.threat), `holds ${ok.join(', ')}`, ...groups.flatMap(([text, rows]) => (rows.length ? [`${text} ${list(p, rows)}`] : [])), `${d.facts.length} legal`].join('; ');
}
/** A legacy row: its threat, the moves that stop it and whether they are sound. */
function legacyText(p: Position, t: Threat, rows = rowsOf(p, false, 3_000_000)!.rows as Row[]): string {
  const first = rows.filter((r) => (t.kind === 'mate2' ? !r.mate : r.mate !== 1));
  return `${threatText(p, t)}; stops it ${first.map((r) => `${plus(p, r.move)}${r.cls === 'target' ? '' : r.mate ? ' (then mate in two)' : ` (${r.cls})`}`).join(', ')}; ${rows.length} legal`;
}

const TYPE: Record<Item['kind'], string> = { card: 'learn', defend: 'move, defend', decision: 'decision', pick: 'choice', race: 'combination', line: 'line', play: 'play, hold' };
/** The generated cells of the item's row in the plan: `| id | type assist | side | source | facts |`. */
export function rowText(it: Item, d: Draft): string {
  const flags = [it.kind === 'card' ? '' : it.assist, d.item.critical ? 'critical' : '', d.item.nature === 'quiet' ? 'quiet' : ''].filter(Boolean).join(' ');
  return `| ${it.id} | ${TYPE[it.kind]}${it.depth ? ` ${it.depth}` : ''}${flags ? ` · ${flags}` : ''} | ${d.item.side === 'red' ? 'Red' : 'Black'} | \`${it.from}\` | ${d.facts} |`;
}

/** The unit and its check pool in memory, for the validators. */
export function build(drafts: ReadonlyMap<string, Draft>) {
  const at = (it: Item) => drafts.get(it.id)!.item;
  const unit = { id: 'i07', track: 'intermediate', title: 'i07.title', description: 'i07.desc', lessons: Object.entries(LESSONS).map(([id, items]) => ({ id, title: `${id}.title`, exercises: items.map(at) })), pool: EXTRA.map(at) };
  const pool = { id: 'i07-check', kind: 'check', unit: 'i07', primaryStrand: 'DE', version: 1, items: CHECKS.map(at) };
  return { unit, pool };
}
export type { Method };
