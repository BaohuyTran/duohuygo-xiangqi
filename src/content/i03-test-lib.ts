// TEST-ONLY helpers shared by pilot-i03.test.ts and pilot-i03-defence.test.ts.
import { expect } from 'vitest';
import {
  hasForcedWin,
  legalMoves,
  makeMove,
  materialBalance,
  moveScore,
  parseFen,
  parseSquare,
  searchScore,
  squareName,
  START_FEN,
  toFen,
  type Move,
  type Position,
} from '../engine';
import { searchMove } from '../analysis/search';
import { checkCombinationMove } from '../lessons/combination';
import { syncSafety } from '../lessons/decision-table';
import { messages } from '../i18n/messages';
import { formatMove } from '../notation/format';
import { retiredLegacyUnits } from './retired-legacy';
import { poolFiles } from './pools';
import { allUnits } from './index';
import type { AssessmentItem, CombinationExercise, DecisionExercise, Exercise, Unit } from './types';

export const i03 = allUnits.find((u) => u.id === 'i03') as Unit;
export const lessonItems = i03.lessons.flatMap((l) => l.exercises);
export const unitPool = (i03.pool ?? []) as Exercise[];
export const pool = poolFiles['i03-check'].items as AssessmentItem[];
export const own: Exercise[] = [...lessonItems, ...unitPool, ...pool];
export const practice = lessonItems.filter((e) => e.type !== 'learn');
export const byId = (id: string) => own.find((e) => e.id === id) as Exercise;
export const texts = messages as Record<string, { en: string; vi: string }>;
export const legacyUnits = [...retiredLegacyUnits, ...allUnits.filter((u) => /^u\d+$/.test(u.id))];
export const legacy = (ref: string): Exercise => {
  const [lesson, index] = ref.split('#');
  return legacyUnits.flatMap((u) => u.lessons).find((l) => l.id === lesson)!.exercises[Number(index)];
};

export const keyOf = (m: Move) => `${squareName(m.from)}-${squareName(m.to)}`;
export const mv = (p: Position, key: string) => {
  const m = legalMoves(p).find((x) => keyOf(x) === key);
  if (!m) throw new Error(`illegal ${key} in ${toFen(p)}`);
  return m;
};
export const play = (seq: string) => seq.split(' ').reduce((p, key) => makeMove(p, mv(p, key)), parseFen(START_FEN));
export const after = (p: Position, key: string) => makeMove(p, mv(p, key));
export const bal = (p: Position) => materialBalance(p.board, p.turn);
/** Gain of the mover of `key` after the move and 3 more plies with capture quiescence (the combination judge: win-material, 2 moves). */
export const gain4 = (p: Position, key: string) => moveScore(p, mv(p, key), 4) - bal(p);
export const gain2 = (p: Position, key: string) => moveScore(p, mv(p, key), 2) - bal(p);
/** Gain of the mover of `key` over `depth` plies (the move + depth − 1; exact, from the analysis search; a forced mate shows as ±99 9xx). */
export const gainAt = (p: Position, key: string, depth: number) => {
  const r = searchMove(p, mv(p, key), { depth, maxNodes: 4e8 });
  expect(r.complete, `${key} at ${depth} plies`).toBe(true);
  return r.score - bal(p);
};
/** A finite material gain (no forced mate in the line). */
export const finite = (g: number) => Math.abs(g) < 1000;
export const noMoverMate = (p: Position) => !hasForcedWin(p, 1) && !hasForcedWin(p, 2);
export const guardOk = (e: Exercise, p: Position, key: string) => {
  const v = syncSafety()(p, mv(p, key), { itemId: e.id, override: { h: 3 } });
  return v.status === 'checked' && v.safe;
};

export function bestReplyKeys(p: Position, key: string): { keys: string[]; after: Position } {
  const a = after(p, key);
  const scored = legalMoves(a).map((r) => ({ k: keyOf(r), s: searchScore(makeMove(a, r), 3) }));
  const best = Math.min(...scored.map((x) => x.s));
  return { keys: scored.filter((x) => x.s === best).map((x) => x.k), after: a };
}
export const firstOf = (e: Exercise) => `${(e as CombinationExercise).solution[0].from}-${(e as CombinationExercise).solution[0].to}`;
/** The tempting alternative of a combination: rejected, gains nothing (≤ 0 at 4 and at 6 plies), the text claims what is true at 6 plies and names the opponent's best reply. */
export function checkTempting(id: string, e: CombinationExercise | DecisionExercise, p: Position) {
  const t = e.feedback!.temptingAlternative;
  if (e.type === 'combination') expect(checkCombinationMove(e, 0, p, mv(p, t.move)), id).toBe('wrong');
  const g4 = gain4(p, t.move);
  const g6 = gainAt(p, t.move, 6);
  expect(g4, `${id} tempting at 4 plies`).toBeLessThanOrEqual(0);
  expect(g6, `${id} tempting at 6 plies`).toBeLessThanOrEqual(0);
  const br = bestReplyKeys(p, t.move);
  for (const lang of ['en', 'vi'] as const) {
    expect(texts[t.text][lang], `${id} ${lang}`).toContain(formatMove(mv(p, t.move), p, 'traditional', lang));
    expect(
      br.keys.some((k) => texts[t.text][lang].includes(formatMove(mv(br.after, k), br.after, 'traditional', lang))),
      `${id} ${lang} best reply`,
    ).toBe(true);
  }
  // what the text says is what the engine finds: a mate, a loss of material, or nothing
  expect(texts[t.text].en, id).toContain(g6 < -1000 ? 'get checkmated' : g6 < 0 ? 'lose material' : 'win nothing');
  expect(texts[t.text].vi, id).toContain(g6 < -1000 ? 'bị chiếu bí' : g6 < 0 ? 'mất quân' : 'không thắng được gì');
}

export const sq = parseSquare;
export const languages = ['en', 'vi'] as const;
export const notation = (p: Position, m: Move, ref: string) => {
  for (const l of languages) expect(texts[ref][l]).toContain(formatMove(m, p, 'traditional', l));
};
