// Content checks of unit i02 "Forks and pins" (S3.5.b): lessons i02l1–i02l3, the unit pool i02-p01 and the check pool i02-check
// (16 items). The validator, the pool validator and the release test run on it with everything else; this file pins what 02 i02
// needs: the ladder, both colours, the misconceptions i02.m1–m3, the reuse of u9l1 (05 §4, T2: change tags FB / LEAK / HINT /
// BLK / POS / MOTIF resolved), where every position comes from (a recorded seed of src/content/i02-patterns.ts, or a recorded
// self-play game) and, for EVERY item, the facts its text claims:
//  - fork items: the move attacks two things at once (two pieces, or a check and a piece), the forker cannot be captured at
//    once, and the combination wins ≥ 2 points against every defence (the engine's win-material search, as the player judges it);
//    the tempting alternative is rejected and its text names the opponent's actual best reply in traditional notation;
//  - contrast items: the forks offered as wrong answers lose material because the forker is captured (i02.m1);
//  - pin items: the legal squares are the pinned piece's moves along its line, the pin kind is what the text says (Chariot,
//    facing Generals, two pieces in front of a Cannon), and a pin win captures a piece that is pinned;
//  - defence decisions: the table rule of i01 / b10, with the guard at h = 3 and the 6-ply facts: accepted rows pass the guard,
//    keep the material at depth 4 and at 6 plies, and are all the parries; at most 1/3 of the guard-passing moves unless exactly
//    one move parries (`alternatives: false`); an authored `error` fails the guard or loses ≥ 1 at 6 plies; −½ trades are `dubious`;
//  - in pool items no guard-passing, non-accepted move gains ≥ 1 over the best accepted move at 6 plies (review S3.5.a).
// i02 has no practical task (02 i02: "Practical task —"), so there is no §5.7 check.
import { describe, expect, it } from 'vitest';
import {
  hasForcedWin, isGeneralAttacked, legalMoves, makeMove, materialBalance, moveScore, opposite, parseFen, parseSquare, PIECE_VALUES, pseudoLegalTargets,
  searchScore, squareName, START_FEN, toFen, type Move, type PieceType, type Position,
} from '../engine';
import { searchAtLeast, searchMove } from '../analysis/search';
import { legalAttackers, legalTargetsOf } from '../analysis/features';
import { assembleCheckForm } from '../assessment/checks';
import { positionOf } from '../lessons/answers';
import { bestCombinationReplies, checkCombinationMove, isWinningMove } from '../lessons/combination';
import { isAccepted } from '../lessons/decision';
import { syncSafety } from '../lessons/decision-table';
import { messages } from '../i18n/messages';
import { formatMove, sideFileNumber } from '../notation/format';
import { retiredLegacyUnits } from './retired-legacy';
import { nearDuplicate } from './near-duplicate';
import { normalKey, swapColours } from './normalize';
import { poolFiles } from './pools';
import { allUnits } from './index';
import { samplePin, samplePinThreat, samplePosition, sampleFork, sampleTrap, type ForkPiece, type PinKind } from './i02-patterns';
import type { AssessmentItem, ChoiceExercise, CombinationExercise, DecisionExercise, Exercise, LearnExercise, SelectSquaresExercise, Unit } from './types';

const i02 = allUnits.find((u) => u.id === 'i02') as Unit;
const lessonItems = i02.lessons.flatMap((l) => l.exercises);
const unitPool = (i02.pool ?? []) as Exercise[];
const pool = poolFiles['i02-check'].items as AssessmentItem[];
const own: Exercise[] = [...lessonItems, ...unitPool, ...pool];
const practice = lessonItems.filter((e) => e.type !== 'learn');
const byId = (id: string) => own.find((e) => e.id === id) as Exercise;
const texts = messages as Record<string, { en: string; vi: string }>;
const legacyUnits = [...retiredLegacyUnits, ...allUnits.filter((u) => /^u\d+$/.test(u.id))];
const legacy = (ref: string): Exercise => {
  const [lesson, index] = ref.split('#');
  return legacyUnits.flatMap((u) => u.lessons).find((l) => l.id === lesson)!.exercises[Number(index)];
};

// @@DATA-START
/** Self-play move sequences from the start position (random games that never lose material at depth 2) that reach each item's position. */
const SEQ: Record<string, string> = {
  'i02l3-07': 'b2-b1 b7-b8 b1-a1 g6-g5 h2-h6 h7-g7 h0-i2 g7-c7 c0-a2 i9-i7 a1-g1 c6-c5 h6-h1 c7-a7 a2-c0 i7-b7 b0-c2 g9-e7 h1-h8 d9-e8 h8-h3 b7-b2 g1-h1 h9-f8 c2-e1',
};
// @@DATA-END

const keyOf = (m: Move) => `${squareName(m.from)}-${squareName(m.to)}`;
const mv = (p: Position, key: string) => {
  const m = legalMoves(p).find((x) => keyOf(x) === key);
  if (!m) throw new Error(`illegal ${key} in ${toFen(p)}`);
  return m;
};
const play = (seq: string) => seq.split(' ').reduce((p, key) => makeMove(p, mv(p, key)), parseFen(START_FEN));
const after = (p: Position, key: string) => makeMove(p, mv(p, key));
const bal = (p: Position) => materialBalance(p.board, p.turn);
const mirrorSq = (s: string) => `${s[0]}${9 - Number(s[1])}`;
/** Gain of the mover of `key` after the move and 3 more plies with capture quiescence (the combination judge: win-material, 2 moves). */
const gain4 = (p: Position, key: string) => moveScore(p, mv(p, key), 4) - bal(p);
const gain2 = (p: Position, key: string) => moveScore(p, mv(p, key), 2) - bal(p);
/** Gain of the mover of `key` over `depth` plies (the move + depth − 1; exact, from the analysis search; a forced mate shows as ±99 9xx). */
const gainAt = (p: Position, key: string, depth: number) => {
  const r = searchMove(p, mv(p, key), { depth, maxNodes: 4e8 });
  expect(r.complete, `${key} at ${depth} plies`).toBe(true);
  return r.score - bal(p);
};
/** A finite material gain (no forced mate in the line). */
const finite = (g: number) => Math.abs(g) < 1000;
/** 03 §4.1 / review S3.5.b: the mover has no forced mate within 2 moves (a fork or pin item must be won by the pattern, not by a mate). */
const noMoverMate = (p: Position) => !hasForcedWin(p, 1) && !hasForcedWin(p, 2);
/** 6-ply null-window facts (the move + 5 plies after it, as `searchMove`) for the mover: loses ≥ 1, keeps ≥ 0. */
const six = (p: Position, key: string, threshold: number) => {
  const r = searchAtLeast(makeMove(p, mv(p, key)), -bal(p) + threshold, { depth: 5, maxNodes: 5e8 });
  expect(r.complete, key).toBe(true);
  return r.value;
};
const loses6 = (p: Position, key: string) => six(p, key, 1);
const keeps6 = (p: Position, key: string) => !six(p, key, 1e-6);
const guardOk = (e: Exercise, p: Position, key: string) => {
  const v = syncSafety()(p, mv(p, key), { itemId: e.id, override: (e as DecisionExercise).guard });
  return v.status === 'checked' && v.safe;
};

/** `<n>:<profile>[:<piece letter>][:flip][:black]` → the position (and the first move a constructed fork was built around). */
function patternPosition(seed: string): { pos: Position; first?: string } {
  const [n, profile, ...ops] = seed.split(':');
  let pos: Position | null;
  let first: string | undefined;
  if (profile === 'trap') {
    const t = sampleTrap(Number(n));
    pos = t?.pos ?? null;
    first = t?.real;
  } else if (profile.startsWith('build-')) {
    const b = sampleFork(Number(n), profile.slice(6) as ForkPiece);
    pos = b?.pos ?? null;
    first = b?.first;
  } else if (profile === 'pinthreat') {
    pos = samplePinThreat(Number(n))?.pos ?? null;
  } else if (profile.startsWith('pin-')) {
    const letter = ops.find((o) => /^[RNCP]$/.test(o));
    pos = samplePin(Number(n), profile.slice(4) as PinKind, letter)?.pos ?? null;
  } else {
    pos = samplePosition(Number(n));
  }
  if (!pos) throw new Error(`no position for ${seed}`);
  if (ops.includes('flip')) pos = { ...pos, turn: opposite(pos.turn) };
  if (ops.includes('black')) {
    pos = swapColours(pos);
    if (first) first = first.split('-').map(mirrorSq).join('-');
  }
  return { pos, first };
}

/** What the forking piece attacks after the first move: its non-General targets, and whether it gives check. */
function forkFacts(p: Position, key: string) {
  const m = mv(p, key);
  const a = makeMove(p, m);
  const targets = legalTargetsOf(a.board, m.to).filter((s) => a.board[s] && a.board[s]!.type !== 'general').map((s) => a.board[s]!.type);
  return { piece: p.board[m.from]!.type, targets, check: isGeneralAttacked(a.board, a.turn), safe: legalAttackers(a.board, m.to, a.turn).length === 0, after: a };
}
/** The opponent's best replies to `key` (the mover's search score after the reply is lowest). */
function bestReplyKeys(p: Position, key: string): { keys: string[]; after: Position } {
  const a = after(p, key);
  const scored = legalMoves(a).map((r) => ({ k: keyOf(r), s: searchScore(makeMove(a, r), 3) }));
  const best = Math.min(...scored.map((x) => x.s));
  return { keys: scored.filter((x) => x.s === best).map((x) => x.k), after: a };
}
/** The opponent's replies that capture the forker of `key`: the mover's result after them (search, 3 plies) and whether the capture gives check. */
function capturesForker(p: Position, key: string) {
  const a = after(p, key);
  const to = mv(p, key).to;
  return legalMoves(a)
    .filter((r) => r.to === to)
    .map((r) => ({ k: keyOf(r), loss: searchScore(makeMove(a, r), 3) - bal(p), check: isGeneralAttacked(makeMove(a, r).board, p.turn) }));
}
const PN: Record<PieceType, { en: string; vi: string }> = {
  general: { en: 'General', vi: 'Tướng' }, advisor: { en: 'Advisor', vi: 'Sĩ' }, elephant: { en: 'Elephant', vi: 'Tượng' }, chariot: { en: 'Chariot', vi: 'Xe' },
  horse: { en: 'Horse', vi: 'Mã' }, cannon: { en: 'Cannon', vi: 'Pháo' }, soldier: { en: 'Soldier', vi: 'Tốt' },
};

// @@TESTS-START
const FORK_IDS = ['i02l1-02', 'i02l1-03', 'i02l1-04', 'i02l1-05', 'i02l1-06', 'i02l1-07', 'i02l1-08', 'i02-p01', 'i02-c01', 'i02-c02', 'i02-c03', 'i02l3-07'];
const CONTRAST_IDS = ['i02l1-09', 'i02-c04', 'i02-c05'];
const PINWIN_IDS = ['i02l2-07', 'i02l2-08', 'i02-c10'];
const PIN_SELECT_IDS = ['i02l2-03', 'i02l2-04', 'i02-c06', 'i02-c07', 'i02-c08', 'i02-c09'];
const DEF_DECISION_IDS = own.filter((e) => e.type === 'decision').map((e) => e.id!);
/** The defence items about a pinned piece (finding 7): break the pin, or avoid it. */
const PIN_DEF_IDS = ['i02l3-08', 'i02-c16'];
const DEF_CHOICE_IDS = own.filter((e) => e.type === 'choice' && (e.id!.startsWith('i02l3') || pool.some((i) => i.id === e.id && i.objective === 'i02l3'))).map((e) => e.id!);
/** The first move of the stored line of a combination item. */
const firstOf = (e: Exercise) => `${(e as CombinationExercise).solution[0].from}-${(e as CombinationExercise).solution[0].to}`;
const comboOf = (id: string) => byId(id) as CombinationExercise;
/** The tempting alternative of a combination: rejected, gains nothing (≤ 0 at 4 and at 6 plies), the text claims what is true at 6 plies and names the opponent's best reply. */
function checkTempting(id: string, e: CombinationExercise, p: Position) {
  const t = e.feedback!.temptingAlternative;
  expect(checkCombinationMove(e, 0, p, mv(p, t.move)), id).toBe('wrong');
  const g4 = gain4(p, t.move);
  const g6 = gainAt(p, t.move, 6);
  expect(g4, `${id} tempting at 4 plies`).toBeLessThanOrEqual(0);
  expect(g6, `${id} tempting at 6 plies`).toBeLessThanOrEqual(0);
  const br = bestReplyKeys(p, t.move);
  for (const lang of ['en', 'vi'] as const) {
    expect(texts[t.text][lang], `${id} ${lang}`).toContain(formatMove(mv(p, t.move), p, 'traditional', lang));
    expect(br.keys.some((k) => texts[t.text][lang].includes(formatMove(mv(br.after, k), br.after, 'traditional', lang))), `${id} ${lang} best reply`).toBe(true);
  }
  // what the text says is what the engine finds: a mate, a loss of material, or nothing
  expect(texts[t.text].en, id).toContain(g6 < -1000 ? 'get checkmated' : g6 <= -1 ? 'lose material' : 'win nothing');
  expect(texts[t.text].vi, id).toContain(g6 < -1000 ? 'bị chiếu bí' : g6 <= -1 ? 'mất quân' : 'không thắng được gì');
}
/** The piece (type) that attacks the General of `x`'s side once the piece on `sq` is removed. */
function pinnerType(p: Position, sq: number): string {
  const x = p.board[sq]!;
  const b2 = p.board.slice();
  b2[sq] = null;
  const gen = b2.findIndex((q) => q && q.type === 'general' && q.color === x.color);
  for (let s = 0; s < b2.length; s++) {
    const e = b2[s];
    if (e && e.color !== x.color && pseudoLegalTargets(b2, s).includes(gen)) return e.type;
  }
  return isGeneralAttacked(b2, x.color) ? 'general' : 'none';
}
const isPinned = (p: Position, sq: number) => legalTargetsOf(p.board, sq).length < pseudoLegalTargets(p.board, sq).length;
const names = (squares: number[]) => squares.map(squareName).sort();

describe('unit i02 (S3.5.b)', () => {
  it('follows 02 i02: three lessons, learn cards first, ladders G2 G2 G2 G1 G1 G1 G0 G0 / G2 G2 G1 G1 G1 G0 / G2 G2 G1 G1 G1 G0 TR, both colours, strands TC and DE', () => {
    expect(i02.track).toBe('intermediate');
    expect(i02.lessons.map((l) => l.id)).toEqual(['i02l1', 'i02l2', 'i02l3']);
    expect(i02.lessons.map((l) => l.exercises.filter((e) => e.type === 'learn').length)).toEqual([1, 2, 1]);
    for (const l of i02.lessons) {
      const first = l.exercises.findIndex((e) => e.type !== 'learn');
      expect(l.exercises.slice(0, first).every((e) => e.type === 'learn'), l.id).toBe(true);
      expect(l.exercises.slice(first).every((e) => e.type !== 'learn'), l.id).toBe(true);
    }
    expect(i02.lessons.map((l) => l.exercises.filter((e) => e.type !== 'learn').map((e) => e.assist ?? 'TR'))).toEqual([
      ['G2', 'G2', 'G2', 'G1', 'G1', 'G1', 'G0', 'G0'],
      ['G2', 'G2', 'G1', 'G1', 'G1', 'G0'],
      ['G2', 'G2', 'G1', 'G1', 'G1', 'G0', 'TR'],
    ]);
    expect(practice.every((e) => e.nature === 'tactic' && e.critical === false)).toBe(true);
    expect(i02.lessons.map((l) => [...new Set(l.exercises.filter((e) => e.type !== 'learn').map((e) => e.strand))].sort())).toEqual([['TC'], ['TC'], ['DE', 'TC']]);
    expect(practice.filter((e) => e.side === 'black').length * 3).toBeGreaterThanOrEqual(practice.length);
    expect(practice.filter((e) => e.side === 'red').length * 3).toBeGreaterThanOrEqual(practice.length);
    expect(own.every((e) => e.status === 'verified' && e.version === 1)).toBe(true);
    // Move items at G1 / G0 / TR carry the four feedback parts, and the tempting move is a legal move the item rejects.
    for (const e of lessonItems.filter((x) => ['combination', 'decision'].includes(x.type) && ['G1', 'G0', 'TR'].includes(x.assist ?? 'TR'))) {
      expect(e.feedback, e.id).toMatchObject({ purpose: expect.any(String), keyReply: expect.any(String), commonError: expect.any(String) });
      expect(e.feedback?.temptingAlternative.move, e.id).toMatch(/^[a-i]\d-[a-i]\d$/);
    }
    // The unit pool (MU1): the second Cannon fork of u9l1.
    expect(unitPool.map((e) => e.id)).toEqual(['i02-p01']);
    expect(i02.pool?.every((e) => e.type !== 'learn')).toBe(true);
  });

  it('positions come from recorded seeds of src/content/i02-patterns.ts (colour-swapped for Black), a recorded self-play game, or the legacy / derived reuse of u9l1', () => {
    for (const e of own) {
      const src = e.source!;
      if (src.kind === 'legacy' || src.kind === 'derived') continue;
      expect(src.kind, e.id).toBe('generated');
      if (src.generator === 'i02-patterns') {
        const { pos, first } = patternPosition(String(src.seed));
        expect(toFen(positionOf(e)), e.id).toBe(toFen(pos));
        if (first && e.type === 'combination') expect(firstOf(e), e.id).toBe(first);
      } else {
        expect(src.generator, e.id).toBe('i02-selfplay');
        expect(toFen(positionOf(e)), e.id).toBe(toFen(play(SEQ[e.id!])));
      }
    }
    expect(Object.keys(SEQ).sort()).toEqual(own.filter((e) => e.source?.generator === 'i02-selfplay').map((e) => e.id!).sort());
  });

  it('reuse (05 §4, T2): u9l1#0–#4 stay in i02l1 (positions kept, POS fixed by an edit, one BLK twin), #5 goes to the unit pool; change tags resolved', () => {
    const l1 = i02.lessons[0].exercises;
    const ref = (id: string) => byId(id).source!;
    expect(ref('i02l1-01')).toEqual({ kind: 'legacy', legacyRef: 'u9l1#0' });
    for (const [id, r] of [['i02l1-02', 'u9l1#1'], ['i02l1-03', 'u9l1#2'], ['i02l1-06', 'u9l1#4']] as const) {
      expect(ref(id), id).toEqual({ kind: 'legacy', legacyRef: r });
      expect(normalKey(positionOf(byId(id))), id).toBe(normalKey(positionOf(legacy(r))));
    }
    expect(normalKey(positionOf(byId('i02l1-01')))).toBe(normalKey(positionOf(legacy('u9l1#0'))));
    // POS (a Red Soldier on d1, behind its start rank; on h3, an odd file before the river): the Soldier moves to the nearest reachable point.
    const diff = (a: Position, b: Position) => a.board.flatMap((p, sq) => (p?.type !== b.board[sq]?.type || p?.color !== b.board[sq]?.color ? [squareName(sq)] : []));
    expect(ref('i02l1-05')).toEqual({ kind: 'derived', derivedFrom: 'u9l1#3', transform: ['edit-pieces'] });
    expect(diff(positionOf(byId('i02l1-05')), positionOf(legacy('u9l1#3'))).sort()).toEqual(['c3', 'd1']);
    expect(ref('i02-p01')).toEqual({ kind: 'derived', derivedFrom: 'u9l1#5', transform: ['edit-pieces'] });
    expect(diff(positionOf(byId('i02-p01')), positionOf(legacy('u9l1#5'))).sort()).toEqual(['h3', 'i3']);
    // BLK: the colour-swapped twin of u9l1#4, with one Advisor moved so that the position is not a duplicate.
    expect(ref('i02l1-07')).toEqual({ kind: 'derived', derivedFrom: 'u9l1#4', transform: ['colour-swap', 'edit-pieces'] });
    expect(diff(swapColours(positionOf(legacy('u9l1#4'))), positionOf(byId('i02l1-07')))).toHaveLength(2);
    expect(positionOf(byId('i02l1-07')).turn).toBe('black');
    // Every practice item of u9l1 (#1–#5) is reused, #0 is the learn card; none of u9l1's explanation keys is kept.
    const reused = [...lessonItems, ...unitPool].filter((e) => (e.source?.legacyRef ?? e.source?.derivedFrom ?? '').startsWith('u9l1#'));
    expect(reused.map((e) => e.source!.legacyRef ?? e.source!.derivedFrom).sort()).toEqual(['u9l1#0', 'u9l1#1', 'u9l1#2', 'u9l1#3', 'u9l1#4', 'u9l1#4', 'u9l1#5']);
    expect(l1.filter((e) => e.type !== 'learn' && (e.source?.legacyRef ?? e.source?.derivedFrom)?.startsWith('u9l1#')).length).toBeGreaterThanOrEqual(1);
    expect(JSON.stringify(i02)).not.toContain('u9l1.');
    // FB / LEAK / HINT: new feedback parts, prompts that name the idea only at G2 / G1, hints on the ladder (idea text, no stored hint key of the legacy lesson).
    for (const id of ['i02l1-02', 'i02l1-03', 'i02l1-05', 'i02l1-06', 'i02l1-07']) expect((byId(id) as CombinationExercise).hints, id).toEqual(['i02.h.fork']);
  });

  it('misconceptions: i02.m1 (every fork wins), i02.m2 (a pinned piece cannot capture), i02.m3 (a Cannon cannot pin) each have a tagged learn card and tagged wrong answers', () => {
    const cards = lessonItems.filter((e) => e.type === 'learn').flatMap((e) => (e.misconceptions ?? []).map((m) => `${m} ${e.id}`));
    expect(cards.sort()).toEqual(['i02.m1 i02l3-01', 'i02.m2 i02l2-01', 'i02.m3 i02l2-02']);
    const tagged = (e: Exercise) => (e.type === 'choice' ? e.options.filter((o) => !o.correct).map((o) => o.misconception) : e.type === 'decision' ? e.table.map((r) => r.misconception) : []);
    expect([...new Set(own.flatMap(tagged).filter(Boolean))].sort()).toEqual(['i02.m1', 'i02.m2', 'i02.m3']);
    // m2 / m3 only in the pin choices, m1 in the contrast choices (a fork the forker's capture refutes) and in the defence items.
    for (const id of ['i02l2-06']) expect(tagged(byId(id)).filter(Boolean), id).toEqual(['i02.m2', 'i02.m2']);
    for (const id of ['i02l2-05']) expect(tagged(byId(id)).filter(Boolean), id).toEqual(['i02.m3', 'i02.m3']);
    for (const id of CONTRAST_IDS) expect(tagged(byId(id)).filter(Boolean), id).toEqual(['i02.m1', 'i02.m1']);
    expect([...new Set(own.flatMap((e) => e.misconceptions ?? []))].sort()).toEqual(['i02.m1', 'i02.m2', 'i02.m3']);
  });

  it('learn cards count what they say: the fork jump checks and attacks, the pinned piece’s legal points, the two pieces in front of a Cannon, the threat of the defence card', () => {
    // i02l1-01: the Horse jump e6-g7 gives check and attacks the Cannon, and it wins the Cannon.
    const l101 = positionOf(byId('i02l1-01'));
    const f = forkFacts(l101, 'e6-g7');
    expect(f.check).toBe(true);
    expect(f.targets).toEqual(['cannon']);
    expect(gain4(l101, 'e6-g7')).toBeGreaterThanOrEqual(2);
    expect(texts['i02l1-01.text'].en).toContain(formatMove(mv(l101, 'e6-g7'), l101, 'traditional', 'en'));
    expect(texts['i02l1-01.text'].vi).toContain(formatMove(mv(l101, 'e6-g7'), l101, 'traditional', 'vi'));
    // i02l2-01 / -02: the marked piece is pinned, has the stated number of legal points and the stated file number.
    for (const id of ['i02l2-01', 'i02l2-02']) {
      const e = byId(id) as LearnExercise;
      const p = positionOf(e);
      const sq = parseSquare(e.square!);
      expect(isPinned(p, sq), id).toBe(true);
      const n = legalTargetsOf(p.board, sq).length;
      expect(texts[`${id}.text`].en, id).toContain(`${n} point`);
      expect(texts[`${id}.text`].vi, id).toContain(`${n} điểm`);
      const file = sideFileNumber(p.turn, sq % 9);
      expect(texts[`${id}.text`].en, id).toContain(`file ${file}`);
      expect(texts[`${id}.text`].vi, id).toContain(`cột ${file}`);
    }
    const a = positionOf(byId('i02l2-01'));
    expect(pinnerType(a, parseSquare((byId('i02l2-01') as LearnExercise).square!))).toBe('chariot');
    const b = positionOf(byId('i02l2-02'));
    const bsq = parseSquare((byId('i02l2-02') as LearnExercise).square!);
    expect(pinnerType(b, bsq)).toBe('cannon');
    // two pieces in front of the Cannon: the other one is pinned too
    const other = [...b.board.keys()].find((s) => s !== bsq && b.board[s] && b.board[s]!.color === b.turn && s % 9 === bsq % 9 && isPinned(b, s));
    expect(other).toBeDefined();
    // i02l3-01: the opponent threatens a fork (the stated first move wins ≥ 2 for it, attacks two things, cannot be captured at once)
    const c = byId('i02l3-01') as LearnExercise;
    const lp = positionOf(c);
    expect(lp.turn).toBe(c.side);
    const cp: Position = { ...lp, turn: opposite(lp.turn) }; // the opponent's view: what it threatens to play
    const threat = [...texts['i02l3-01.text'].en.matchAll(/threatens ([^ ]+) with/g)][0][1];
    const first = legalMoves(cp).map(keyOf).find((k) => formatMove(mv(cp, k), cp, 'traditional', 'en') === threat);
    expect(first, threat).toBeDefined();
    const cf = forkFacts(cp, first!);
    expect(cf.targets.length + (cf.check ? 1 : 0)).toBeGreaterThanOrEqual(2);
    expect(cf.safe).toBe(true);
    expect(gain4(cp, first!)).toBeGreaterThanOrEqual(2);
    expect(texts['i02l3-01.text'].vi).toContain(formatMove(mv(cp, first!), cp, 'traditional', 'vi'));
    expect((c as LearnExercise).highlight).toEqual(first!.split('-'));
  });

  it('fork items: the first move attacks two things at once, the forker cannot be captured at once (Cannon forks: check + screen), the combination wins ≥ 2 against every defence', () => {
    for (const id of FORK_IDS) {
      const e = comboOf(id);
      const p = positionOf(e);
      const first = firstOf(e);
      expect(e.goal, id).toBe('win-material');
      expect(e.moves, id).toBe(2);
      expect(checkCombinationMove(e, 0, p, mv(p, first)), id).toBe('correct');
      expect(gain4(p, first), id).toBeGreaterThanOrEqual(2);
      const f = forkFacts(p, first);
      expect(f.safe, id).toBe(true);
      // whatever the best defence is (the player's engine replies), a capture that keeps the win is left
      for (const reply of bestCombinationReplies(e, f.after, 1)) {
        const a = makeMove(f.after, reply);
        expect(legalMoves(a).some((m) => a.board[m.to] && isWinningMove(e, a, 2, m)), `${id} after ${keyOf(reply)}`).toBe(true);
      }
      // the stored line: the engine's best defence, then a capture that wins at least 2 points of material
      expect(bestCombinationReplies(e, f.after, 1).map(keyOf), id).toContain(`${e.solution[1].from}-${e.solution[1].to}`);
      const a2 = after(f.after, `${e.solution[1].from}-${e.solution[1].to}`);
      const finish = mv(a2, `${e.solution[2].from}-${e.solution[2].to}`);
      expect(a2.board[finish.to], id).not.toBeNull();
      expect(PIECE_VALUES[a2.board[finish.to]!.type], id).toBeGreaterThanOrEqual(2);
      if (id === 'i02l1-03') {
        // the Chariot checks along the rank, the General's only answer leaves the rank, and the Chariot behind it falls
        expect(f.check).toBe(true);
        expect(legalMoves(f.after)).toHaveLength(1);
        expect(a2.board[finish.to]!.type).toBe('chariot');
      } else if (['i02l1-05', 'i02-p01'].includes(id)) {
        // Cannon forks (u9l1#3 / #5, MOTIF): the Cannon checks over a screen, and after EVERY defence the Cannon captures the piece behind
        expect(f.piece).toBe('cannon');
        expect(f.check).toBe(true);
        const target = finish.to;
        for (const reply of legalMoves(f.after)) {
          const a = makeMove(f.after, reply);
          expect(legalMoves(a).some((m) => m.from === mv(p, first).to && m.to === target), `${id} after ${keyOf(reply)}`).toBe(true);
        }
        expect(texts[`${id}.x`].en).toMatch(/check/);
        expect(texts[`${id}.x`].en).toMatch(/screen/);
        expect(texts[`${id}.x`].vi).toMatch(/chiếu/);
        expect(texts[`${id}.x`].vi).toMatch(/ngòi/);
      } else {
        expect(f.targets.length + (f.check ? 1 : 0), id).toBeGreaterThanOrEqual(2);
        // the explanation names the move and what it attacks
        const text = texts[`${id}.x`];
        expect(text.en, id).toContain(formatMove(mv(p, first), p, 'traditional', 'en'));
        expect(text.vi, id).toContain(formatMove(mv(p, first), p, 'traditional', 'vi'));
        if (f.check) {
          expect(f.targets, id).toHaveLength(1);
          expect(text.en, id).toContain(`attacks the ${PN[f.targets[0]].en}`);
        } else {
          for (const t of new Set(f.targets)) expect(text.en, id).toContain(PN[t].en);
        }
      }
      // generated positions: nothing simpler (no capture gains ≥ 2 at depth 2), the fork itself pays only after the reply (< 2 at depth 2)
      if (e.source!.kind === 'generated' && e.source!.generator === 'i02-patterns') {
        for (const m of legalMoves(p)) if (p.board[m.to]) expect(moveScore(p, m, 2) - bal(p), `${id} ${keyOf(m)}`).toBeLessThan(2);
        expect(gain2(p, first), id).toBeLessThan(2);
      }
      // hints on the ladder: G2 / G1 have one, G0 / TR and pool items none; the prompt of G0 / TR is neutral
      if (e.assist === 'G2' || e.assist === 'G1') expect(e.hints, id).toBeDefined();
      else expect(e.hints, id).toBeUndefined();
      // the tempting alternative is rejected, gains nothing within 6 plies (review S3.5.b), and its text names the opponent's actual best reply
      if (e.feedback) checkTempting(id, e, p);
    }
    // the Black share of the forks: Soldier (i02l1-04), the twin and the neutral items are Black
    expect(['i02l1-04', 'i02l1-07', 'i02-c02', 'i02-c03', 'i02l3-07'].every((id) => byId(id).side === 'black')).toBe(true);
    // the forkers: every piece type of the design forks (Horse, Chariot, Cannon, Soldier)
    const types = new Set(FORK_IDS.map((id) => forkFacts(positionOf(byId(id)), firstOf(byId(id))).piece));
    expect([...types].sort()).toEqual(['cannon', 'chariot', 'horse', 'soldier']);
  }, 1_800_000);

  it('every fork and pin combination: the mover has no forced mate within 2, at most 3 first moves are accepted, the solution wins ≥ 2 at 6 and 8 plies without a mate (review S3.5.b)', () => {
    for (const id of [...FORK_IDS, ...PINWIN_IDS]) {
      const e = comboOf(id);
      const p = positionOf(e);
      expect(noMoverMate(p), `${id}: the mover has a forced mate within 2`).toBe(true);
      const accepted = legalMoves(p).filter((m) => checkCombinationMove(e, 0, p, m) === 'correct');
      expect(accepted.length, `${id}: accepted first moves ${accepted.map(keyOf)}`).toBeLessThanOrEqual(3);
      expect(accepted.map(keyOf), id).toContain(firstOf(e));
      for (const depth of [6, 8]) {
        const g = gainAt(p, firstOf(e), depth);
        expect(g, `${id} gains ${g} at ${depth} plies`).toBeGreaterThanOrEqual(2);
        // a generated pattern position is won by the pattern, not by a mate behind the horizon (the explanation says "you take it next move")
        if (e.source!.generator === 'i02-patterns') expect(finite(g), `${id} wins by a mate at ${depth} plies`).toBe(true);
      }
    }
  }, 1_800_000);

  it('contrast choices (i02.m1): one fork wins, the forks offered as wrong answers attack two things but lose the forker (and material) to a capture', () => {
    for (const id of CONTRAST_IDS) {
      const c = byId(id) as ChoiceExercise;
      const p = positionOf(c);
      expect(c.options, id).toHaveLength(3);
      const [right, ...wrong] = [c.options.find((o) => o.correct)!, ...c.options.filter((o) => !o.correct)];
      expect(c.options.filter((o) => o.correct), id).toHaveLength(1);
      const rf = forkFacts(p, right.move!);
      expect(rf.safe && rf.targets.length + (rf.check ? 1 : 0) >= 2, id).toBe(true);
      expect(gain4(p, right.move!), id).toBeGreaterThanOrEqual(2);
      // review S3.5.b: the fork still wins at 6 and 8 plies (no refutation behind the horizon), without a mate, and no legal move gains ≥ 1 more at 6 plies
      expect(noMoverMate(p), `${id}: the mover has a forced mate within 2`).toBe(true);
      const g6 = gainAt(p, right.move!, 6);
      for (const depth of [6, 8]) {
        const g = gainAt(p, right.move!, depth);
        expect(g, `${id} the fork gains ${g} at ${depth} plies`).toBeGreaterThanOrEqual(2);
      }
      for (const m of legalMoves(p)) expect(gainAt(p, keyOf(m), 6), `${id} ${keyOf(m)} beats the fork`).toBeLessThan(g6 + 1);
      for (const w of wrong) {
        const wf = forkFacts(p, w.move!);
        expect(wf.targets.length + (wf.check ? 1 : 0), `${id} ${w.id} looks like a fork`).toBeGreaterThanOrEqual(2);
        expect(wf.safe, `${id} ${w.id}: the forker can be captured`).toBe(false);
        expect(gain4(p, w.move!), `${id} ${w.id}`).toBeLessThanOrEqual(-1);
        expect(gainAt(p, w.move!, 6), `${id} ${w.id} at 6 plies`).toBeLessThanOrEqual(-1);
        // the opponent takes the forker, and that reply leaves the mover at least a point down
        expect(capturesForker(p, w.move!).some((r) => r.loss <= -1), `${id} ${w.id}: capturing the forker loses material`).toBe(true);
      }
    }
    // the lesson item (i02l1-09, 02 "contrast where the forker is captured with check"): a wrong fork whose capture gives check
    const c = byId('i02l1-09') as ChoiceExercise;
    const p = positionOf(c);
    const withCheck = c.options.filter((o) => !o.correct).some((o) => capturesForker(p, o.move!).some((r) => r.loss <= -1 && r.check));
    expect(withCheck).toBe(true);
  }, 1_800_000);

  it('pin items: select-squares answers are the pinned piece’s legal points along its line; the pin kind is the one the item says', () => {
    const kinds: Record<string, string> = { 'i02l2-03': 'chariot', 'i02l2-04': 'general', 'i02-c06': 'chariot', 'i02-c07': 'general', 'i02-c08': 'cannon', 'i02-c09': 'chariot' };
    for (const id of PIN_SELECT_IDS) {
      const e = byId(id) as SelectSquaresExercise;
      const p = positionOf(e);
      const sq = parseSquare(e.square!);
      expect(p.board[sq]!.color, id).toBe(p.turn);
      expect(isPinned(p, sq), id).toBe(true);
      expect(pinnerType(p, sq), id).toBe(kinds[id]);
      const legal = names(legalTargetsOf(p.board, sq));
      expect(legal.length, id).toBeGreaterThanOrEqual(2);
      expect(legal.every((s) => s[0] === e.square![0]), `${id}: along the file`).toBe(true);
      expect(texts[`${id}.x`].en, id).toContain(`${legal.length} point`);
      expect(texts[`${id}.x`].vi, id).toContain(`${legal.length} điểm`);
      if (kinds[id] === 'cannon') {
        // two own pieces between the General and the Cannon: the other one is pinned too, and neither may leave the file
        const mates = [...p.board.keys()].filter((s) => s !== sq && s % 9 === sq % 9 && p.board[s] && p.board[s]!.color === p.turn && p.board[s]!.type !== 'general' && isPinned(p, s));
        expect(mates, id).toHaveLength(1);
      }
      if (kinds[id] === 'general') expect(pseudoLegalTargets(p.board, sq).some((s) => s % 9 !== sq % 9), id).toBe(true);
    }
    // the G2 / G1 prompts name the idea, the pool prompts do not
    for (const id of ['i02l2-03', 'i02l2-04']) expect(byId(id).type === 'select-squares' && (byId(id) as SelectSquaresExercise).prompt).toBe('i02.ss.pin.g2');
  });

  it('pin choices: the true statement holds in the engine (a pinned Chariot moves along the file and captures the pinner; two pieces in front of a Cannon are both pinned), the wrong ones are false', () => {
    const f = byId('i02l2-06') as ChoiceExercise;
    const fp = positionOf(f);
    const pinned = [...fp.board.keys()].filter((s) => fp.board[s] && fp.board[s]!.color === fp.turn && fp.board[s]!.type === 'chariot' && isPinned(fp, s));
    expect(pinned).toHaveLength(1);
    const fsq = pinned[0];
    const legal = legalMoves(fp).filter((m) => m.from === fsq);
    expect(legal.length).toBeGreaterThanOrEqual(2); // it can move (option c is false)
    expect(legal.some((m) => fp.board[m.to]), 'it can capture the piece that pins it (option b is false)').toBe(true);
    expect(legal.some((m) => !fp.board[m.to])).toBe(true);
    expect(pinnerType(fp, fsq)).toBe('chariot');
    for (const lang of ['en', 'vi'] as const) expect(texts[f.prompt][lang]).toContain(String(sideFileNumber(fp.turn, fsq % 9)));
    expect(f.options.map((o) => o.correct)).toEqual([true, false, false]);
    const g = byId('i02l2-05') as ChoiceExercise;
    const gp = positionOf(g);
    const pinnedBoth = [...gp.board.keys()].filter((s) => gp.board[s] && gp.board[s]!.color === gp.turn && isPinned(gp, s));
    expect(pinnedBoth).toHaveLength(2);
    expect(pinnedBoth.every((s) => s % 9 === pinnedBoth[0] % 9)).toBe(true);
    expect(pinnerType(gp, pinnedBoth[0])).toBe('cannon');
    // no single piece in front of the Cannon (that would be a check): the Cannon gives no check now
    expect(isGeneralAttacked(gp.board, gp.turn)).toBe(false);
    expect(pinnedBoth.map((s) => gp.board[s]!.type)).toContain('chariot');
    const chariot = pinnedBoth.find((s) => gp.board[s]!.type === 'chariot')!;
    for (const lang of ['en', 'vi'] as const) expect(texts[g.prompt][lang]).toContain(String(sideFileNumber(gp.turn, chariot % 9)));
    const rest = pinnedBoth.find((s) => s !== chariot)!;
    expect(texts[g.prompt].en).toContain(PN[gp.board[rest]!.type].en);
    expect(g.options.map((o) => o.correct)).toEqual([true, false, false]);
  });

  it('pin wins: the first move attacks a pinned piece that cannot get away, and the captured piece is pinned by a Chariot or a Cannon after the defender’s reply', () => {
    for (const id of PINWIN_IDS) {
      const e = comboOf(id);
      const p = positionOf(e);
      const first = firstOf(e);
      expect(checkCombinationMove(e, 0, p, mv(p, first)), id).toBe('correct');
      expect(gain4(p, first), id).toBeGreaterThanOrEqual(2);
      for (const m of legalMoves(p)) if (p.board[m.to]) expect(moveScore(p, m, 2) - bal(p), `${id} ${keyOf(m)}`).toBeLessThan(2);
      const reply = `${e.solution[1].from}-${e.solution[1].to}`;
      expect(bestCombinationReplies(e, after(p, first), 1).map(keyOf), id).toContain(reply);
      const a2 = after(after(p, first), reply);
      const finish = mv(a2, `${e.solution[2].from}-${e.solution[2].to}`);
      const victim = a2.board[finish.to]!;
      expect(isPinned(a2, finish.to), `${id}: the captured ${victim.type} is pinned`).toBe(true);
      const by = pinnerType(a2, finish.to);
      expect(['chariot', 'cannon'], id).toContain(by);
      expect(texts[`${id}.x`].en, id).toContain(by === 'cannon' ? 'by the Cannon' : 'by your Chariot');
      expect(texts[`${id}.x`].vi, id).toContain(by === 'cannon' ? 'bởi Pháo' : 'bởi Xe của bạn');
      expect(texts[`${id}.x`].en, id).toContain('gives check. If your opponent blocks it, the blocking piece is pinned');
      expect(texts[`${id}.x`].vi, id).toContain('chiếu. Nếu đối phương chặn, quân chặn bị ghim');
      expect(texts[`${id}.x`].en, id).toContain('If the General steps aside instead, you still win material.');
      expect(texts[`${id}.x`].vi, id).toContain('Nếu Tướng tránh sang bên thay vì chặn, bạn vẫn thắng quân.');
      expect(texts[`${id}.x`].en, id).toContain(formatMove(mv(p, first), p, 'traditional', 'en'));
      expect(texts[`${id}.x`].vi, id).toContain(formatMove(mv(p, first), p, 'traditional', 'vi'));
      // the claim of the texts, at the moment they are shown: the first move gives check, the General is not pinned-to anything yet, so every best reply
      // (every reply that does not lose more) is an interposition by a piece other than the General, and that blocker is then pinned and captured
      const afterFirst = after(p, first);
      expect(isGeneralAttacked(afterFirst.board, afterFirst.turn), `${id}: the first move gives check`).toBe(true);
      const blockers = bestCombinationReplies(e, afterFirst, 1);
      for (const r of blockers) {
        const a = makeMove(afterFirst, r);
        const gen = afterFirst.board.findIndex((q) => q && q.type === 'general' && q.color === afterFirst.turn);
        expect(r.from, `${id} ${keyOf(r)} is not a General move`).not.toBe(gen);
        expect(r.to, `${id} ${keyOf(r)} does not take the checking piece`).not.toBe(mv(p, first).to);
        expect(isGeneralAttacked(a.board, a.turn === 'red' ? 'black' : 'red'), `${id} ${keyOf(r)} answers the check`).toBe(false);
        expect(isPinned(a, r.to), `${id} ${keyOf(r)}: the blocker is pinned`).toBe(true);
        expect(legalMoves(a).some((m) => m.to === r.to && isWinningMove(e, a, 2, m)), `${id} ${keyOf(r)}: the blocker is taken`).toBe(true);
      }
      // review S3.5.b attempt 3: the texts name the General step; every legal General move after the check still loses ≥ 2 (mover's search, 5 plies)
      const genSq = afterFirst.board.findIndex((q) => q && q.type === 'general' && q.color === afterFirst.turn);
      for (const r of legalMoves(afterFirst).filter((m) => m.from === genSq)) {
        const a = makeMove(afterFirst, r);
        expect(searchScore(a, 5) - bal(a), `${id} ${keyOf(r)}: the General step does not save the material`).toBeGreaterThanOrEqual(2);
      }
      // every best reply (the player's engine replies) leaves a winning capture of a pinned piece: it never escapes
      for (const reply of bestCombinationReplies(e, after(p, first), 1)) {
        const a = makeMove(after(p, first), reply);
        expect(legalMoves(a).some((m) => a.board[m.to] && isPinned(a, m.to) && isWinningMove(e, a, 2, m)), `${id} after ${keyOf(reply)}`).toBe(true);
      }
      checkTempting(id, e, p);
    }
    expect(byId('i02l2-07').side).toBe('black');
  }, 1_800_000);

  it('defence decisions: guard h = 3, accepted rows are all the parries (guard + material at depth 4 and 6 plies), ≤ 1/3 of the guard-passing moves or exactly one, refusals lose, trades are dubious', () => {
    expect(DEF_DECISION_IDS.length).toBeGreaterThanOrEqual(6);
    for (const id of DEF_DECISION_IDS) {
      const d = byId(id) as DecisionExercise;
      const p = positionOf(d);
      expect(d.guard, id).toEqual({ h: 3 });
      expect(typeof d.objective === 'object', id).toBe(false); // lesson items: none; pool items: the lesson id (every accepted row is authored)
      expect(d.table.map((r) => r.move).sort(), id).toEqual(legalMoves(p).map(keyOf).sort());
      // the defender has nothing simple of its own (no move gains ≥ 2 at depth 2 or 4), so no winning move is refused
      for (const m of legalMoves(p)) {
        expect(moveScore(p, m, 2) - bal(p), `${id} ${keyOf(m)} wins at depth 2`).toBeLessThan(2);
        expect(gain4(p, keyOf(m)), `${id} ${keyOf(m)} wins at depth 4`).toBeLessThan(2);
      }
      const accepted = d.table.filter((r) => isAccepted(r.class));
      const passing = d.table.filter((r) => guardOk(d, p, r.move));
      expect(accepted.length, id).toBeGreaterThanOrEqual(1);
      expect(d.alternatives === false, id).toBe(accepted.length === 1);
      if (accepted.length > 1) expect(accepted.length * 3, id).toBeLessThanOrEqual(passing.length);
      if (id.startsWith('i02l3') || pool.some((i) => i.id === id && i.objective === 'i02l3')) expect(texts[d.prompt].en, id).toMatch(/without losing material/);
      for (const row of d.table) {
        const tag = `${id} ${row.move}`;
        const ok = guardOk(d, p, row.move);
        if (isAccepted(row.class)) {
          expect(row.source, tag).toBe('authored');
          expect(ok, tag).toBe(true);
          expect(gain4(p, row.move), tag).toBeGreaterThanOrEqual(0);
          expect(keeps6(p, row.move), tag).toBe(true);
          // "your opponent has no move that wins material": no reply gains a point within 4 plies
          const a = after(p, row.move);
          for (const r of legalMoves(a)) expect(moveScore(a, r, 4) - materialBalance(a.board, a.turn), `${tag} ${keyOf(r)}`).toBeLessThan(1);
        } else if (row.class === 'error') {
          if (row.reason === 'i02.r.later') {
            expect(ok, tag).toBe(true);
            expect(loses6(p, row.move), tag).toBe(true);
          } else {
            expect(ok, tag).toBe(false);
          }
        } else if (row.source === 'authored') {
          // a −½ trade: nothing lost at depth 4, not safe and not lost at 6 plies
          expect(row.reason, tag).toBe('i02.r.trade');
          expect([loses6(p, row.move), keeps6(p, row.move)], tag).toEqual([false, false]);
        } else {
          expect(ok, tag).toBe(true);
          expect(loses6(p, row.move), tag).toBe(false);
        }
        // every guard-passing move that keeps the material at 4 and 6 plies is accepted (a parry is never refused)
        if (!isAccepted(row.class) && ok) expect(gain4(p, row.move) >= 0 && keeps6(p, row.move), `${tag} is a parry`).toBe(false);
        // pool items: no guard-passing, non-accepted move gains ≥ 1 at 6 plies, so none beats the credited answer
        if (pool.some((i) => i.id === id) && !isAccepted(row.class) && ok) expect(six(p, row.move, -1 + 1e-6), `${tag} gains ≥ 1`).toBe(true);
      }
      // the tempting row: a refusal whose text names the opponent's real best reply
      const t = d.feedback!.temptingAlternative;
      const row = d.table.find((r) => r.move === t.move)!;
      expect(row.class, id).toBe('error');
      expect(guardOk(d, p, t.move), id).toBe(false);
      expect(row.misconception, id).toBe((d.misconceptions ?? [])[0]); // the fork defences tag i02.m1, the pin defences none
      const br = bestReplyKeys(p, t.move);
      for (const lang of ['en', 'vi'] as const) {
        expect(texts[t.text][lang], `${id} ${lang}`).toContain(formatMove(mv(p, t.move), p, 'traditional', lang));
        expect(br.keys.some((k) => texts[t.text][lang].includes(formatMove(mv(br.after, k), br.after, 'traditional', lang))), `${id} ${lang} best reply`).toBe(true);
      }
      expect(gain4(p, t.move), id).toBeLessThanOrEqual(-1);
      if (d.hints) {
        expect(accepted.map((r) => r.move), id).toContain(d.hints.move);
        expect(d.assist, id).toBe('G1');
      }
      // the opponent threatens a fork or an attack on a pinned piece: with the learner's side to pass, the opponent has a quiet move that wins ≥ 2 (the threat the item is about)
      const flipped: Position = { ...p, turn: opposite(p.turn) };
      expect(legalMoves(flipped).some((m) => !flipped.board[m.to] && moveScore(flipped, m, 4) - bal(flipped) >= 2), `${id}: a threat to win material`).toBe(true);
      if (PIN_DEF_IDS.includes(id)) {
        // review S3.5.b (finding 7): a piece of the learner is pinned now, and the threat is a quiet move that attacks it (it cannot run away)
        const mine = [...p.board.keys()].filter((s) => p.board[s] && p.board[s]!.color === p.turn && p.board[s]!.type !== 'general' && isPinned(p, s));
        expect(mine, `${id}: exactly one pinned piece of the learner (enemy pieces may be pinned by other geometry, e.g. a hobbled Horse leg)`).toHaveLength(1);
        expect(isGeneralAttacked(p.board, p.turn), id).toBe(false);
        const attacks = legalMoves(flipped).filter((m) => moveScore(flipped, m, 4) - bal(flipped) >= 2 && (mine.includes(m.to) || mine.some((s) => legalAttackers(makeMove(flipped, m).board, s, flipped.turn).length > 0)));
        expect(attacks.length, `${id}: the threat takes or attacks the pinned piece`).toBeGreaterThanOrEqual(1);
        expect(mine.every((s) => ['chariot', 'cannon'].includes(pinnerType(p, s))), id).toBe(true);
        // finding 2 of attempt 3: every accepted move is one of the methods the hint and the learn card name
        const ps = mine[0];
        const pinnerSq = [...p.board.keys()].find((q) => p.board[q] && p.board[q]!.color !== p.turn && (() => { const b2 = p.board.slice(); b2[ps] = null; const g = b2.findIndex((z) => z && z.type === 'general' && z.color === p.turn); return pseudoLegalTargets(b2, q).includes(g); })())!;
        expect(pinnerSq, `${id}: the pinning piece`).toBeDefined();
        for (const row of d.table.filter((r) => isAccepted(r.class))) {
          const m = mv(p, row.move);
          const a = makeMove(p, m);
          const between = (q: number) => q % 9 === ps % 9 && q % 9 === pinnerSq % 9 && Math.min(ps, pinnerSq) < q && q < Math.max(ps, pinnerSq);
          const captures = legalMoves(a).filter((c) => c.to === ps);
          const methods = {
            guard: captures.length > 0 && captures.every((c) => legalMoves(makeMove(a, c)).some((r) => r.to === ps)),
            block: between(m.to),
            attackPinner: legalAttackers(a.board, pinnerSq, p.turn).length > 0,
            moveGeneral: p.board[m.from]!.type === 'general' && !isPinned(a, ps),
            check: isGeneralAttacked(a.board, a.turn),
          };
          expect(Object.values(methods).some(Boolean), `${id} ${row.move} is guard / block / attack the pinner / move the General / check: ${JSON.stringify(methods)}`).toBe(true);
        }
      }
    }
  }, 3_600_000);

  it('defence choices: the correct move parries (guard h = 3, keeps the material at 4 and 6 plies, the opponent then has no winning move); the wrong moves fail the guard', () => {
    expect(DEF_CHOICE_IDS.length).toBeGreaterThanOrEqual(6);
    for (const id of DEF_CHOICE_IDS) {
      const c = byId(id) as ChoiceExercise;
      const p = positionOf(c);
      expect(c.options, id).toHaveLength(3);
      expect(c.options.filter((o) => o.correct), id).toHaveLength(1);
      expect(c.assist === 'G2' || c.assist === 'G0', id).toBe(true);
      expect(texts[c.prompt].en, id).toMatch(/without losing material|does not lose material/);
      for (const o of c.options) {
        const tag = `${id} ${o.id}`;
        const guard = syncSafety()(p, mv(p, o.move!), { itemId: id, override: { h: 3 } });
        const ok = guard.status === 'checked' && guard.safe;
        if (o.correct) {
          expect(ok, tag).toBe(true);
          expect(gain4(p, o.move!), tag).toBeGreaterThanOrEqual(0);
          expect(keeps6(p, o.move!), tag).toBe(true);
          const a = after(p, o.move!);
          for (const r of legalMoves(a)) expect(moveScore(a, r, 4) - materialBalance(a.board, a.turn), `${tag} ${keyOf(r)}`).toBeLessThan(1);
        } else {
          expect(ok, tag).toBe(false);
          expect(o.misconception, tag).toBe('i02.m1');
        }
      }
      // review S3.5.b: no guard-passing move gains ≥ 1 more than the correct option at 6 plies (the answer is the best move)
      const right = gainAt(p, c.options.find((o) => o.correct)!.move!, 6);
      for (const m of legalMoves(p)) {
        const gv = syncSafety()(p, m, { itemId: id, override: { h: 3 } });
        if (!(gv.status === 'checked' && gv.safe)) continue;
        expect(gainAt(p, keyOf(m), 6), `${id} ${keyOf(m)} beats the correct option`).toBeLessThan(right + 1);
      }
      // the opponent has a quiet winning move if the learner passes: the threat is a fork
      const flipped: Position = { ...p, turn: opposite(p.turn) };
      expect(legalMoves(flipped).some((m) => !flipped.board[m.to] && moveScore(flipped, m, 4) - bal(flipped) >= 2), `${id}: a fork is threatened`).toBe(true);
    }
    // critical (03 §4.1): the six defence items of the check pool, none of the lesson items
    expect(pool.filter((i) => i.critical).map((i) => i.id)).toEqual(pool.filter((i) => i.objective === 'i02l3').map((i) => i.id));
  }, 3_600_000);
});

describe('i02 check pool (03 §4.1–§4.3)', () => {
  it('16 items: objectives 5 · 5 · 6, all G0, neutral prompts, no hints or highlights, tactic items, both colours, six critical defence items', () => {
    expect(pool).toHaveLength(16);
    expect(poolFiles['i02-check']).toMatchObject({ id: 'i02-check', kind: 'check', unit: 'i02', primaryStrand: 'TC' });
    expect(pool.every((i) => i.status === 'verified')).toBe(true);
    expect(['i02l1', 'i02l2', 'i02l3'].map((l) => pool.filter((i) => i.objective === l).length)).toEqual([5, 5, 6]);
    expect(pool.every((i) => i.unit === 'i02' && i.assist === 'G0' && i.version === 1)).toBe(true);
    for (const i of pool as (AssessmentItem & { hints?: unknown; highlight?: unknown; prompt?: string; explanation?: string })[]) {
      expect(i.hints, i.id).toBeUndefined();
      expect(i.highlight, i.id).toBeUndefined();
      expect(i.prompt, i.id).toMatch(/^(a03\.n\.|i01\.n\.c\.|i02\.n\.)/);
    }
    expect(pool.filter((i) => i.side === 'black').length * 3).toBeGreaterThanOrEqual(pool.length);
    expect(pool.filter((i) => i.side === 'red').length * 3).toBeGreaterThanOrEqual(pool.length);
    expect(pool.every((i) => i.nature === 'tactic')).toBe(true);
    expect(pool.filter((i) => i.critical)).toHaveLength(6);
    expect(pool.filter((i) => i.critical).every((i) => i.objective === 'i02l3')).toBe(true);
    // every lesson objective has a combination or select-squares item; the defence objective has decisions and choices
    expect(new Set(pool.filter((i) => i.objective === 'i02l3').map((i) => i.type))).toEqual(new Set(['decision', 'choice']));
  });

  it('unseen (03 §4.2 rule 4): no check item repeats a lesson, unit-pool or other pool position, and no two i02 check items are near each other', () => {
    const lessonKeys = new Map(allUnits.flatMap((u) => [...u.lessons.flatMap((l) => l.exercises.map((e, i) => [normalKey(positionOf(e)), e.id ?? `${l.id}#${i}`] as const)), ...(u.pool ?? []).map((e) => [normalKey(positionOf(e)), e.id!] as const)]));
    const poolKeys = new Map(Object.values(poolFiles).filter((p) => p.id !== 'i02-check').flatMap((p) => (p.items as AssessmentItem[]).map((e) => [normalKey(positionOf(e)), e.id!] as const)));
    for (const c of pool) {
      expect(lessonKeys.get(normalKey(positionOf(c))), c.id).toBeUndefined();
      expect(poolKeys.get(normalKey(positionOf(c))), c.id).toBeUndefined();
    }
    const others = pool.map((e) => ({ ref: e.id!, pos: positionOf(e) }));
    const hits = pool.flatMap((c) => others.filter((o) => o.ref !== c.id && nearDuplicate(positionOf(c), o.pos)).map((o) => `${c.id} ~ ${o.ref}`));
    expect(hits).toEqual([]);
    // the lesson items are pairwise distinct as well (normal form: mirror, colour swap)
    const seen = new Map<string, string>();
    for (const e of [...lessonItems, ...unitPool]) {
      const k = normalKey(positionOf(e));
      if (e.source?.kind === 'legacy' && e.type === 'learn') continue;
      expect(seen.get(k), `${e.id} repeats ${seen.get(k)}`).toBeUndefined();
      seen.set(k, e.id!);
    }
  });

  it('builds at least two forms of 8 (6 own + 2 interleaved items of earlier units; ≥ 3 Black, every objective, a critical item, no exposed item)', () => {
    const earlier = [...Array.from({ length: 10 }, (_, n) => `b${String(n + 1).padStart(2, '0')}-check`), 'i01-check'].flatMap((p) => poolFiles[p].items as AssessmentItem[]);
    const base = { unit: 'i02', objectives: i02.lessons.map((l) => l.id), primaryStrand: 'TC' as const, poolId: 'i02-check', assessmentVersion: 1, own: pool, earlier };
    const exposed = new Set<string>();
    for (const attempt of [1, 2]) {
      const r = assembleCheckForm({ ...base, exposed, seed: attempt });
      expect(r.ok, `attempt ${attempt}`).toBe(true);
      if (!r.ok) continue;
      expect(r.form.items).toHaveLength(8);
      expect(r.form.items.filter((i) => i.unit === 'i02')).toHaveLength(6);
      expect(new Set(r.form.items.filter((i) => i.unit === 'i02').map((i) => i.objective)).size).toBe(3);
      expect(r.form.items.filter((i) => i.side === 'black').length).toBeGreaterThanOrEqual(3);
      expect(r.form.items.some((i) => i.critical)).toBe(true);
      expect(r.form.exposedCount).toBe(0);
      for (const i of r.form.items) exposed.add(i.id!);
    }
  });
});
// @@TESTS-END
