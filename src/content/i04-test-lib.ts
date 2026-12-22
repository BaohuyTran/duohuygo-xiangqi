// TEST-ONLY helpers shared by pilot-i04.test.ts and pilot-i04-sac.test.ts (unit i04, S3.5.d).
import { expect } from 'vitest';
import { legalMoves, makeMove, materialBalance, moveScore, parseFen, searchScore, START_FEN, toFen, type Move, type Position } from '../engine';
import { searchAtLeast, searchMove } from '../analysis/search';
import { syncSafety } from '../lessons/decision-table';
import { messages } from '../i18n/messages';
import { formatMove } from '../notation/format';
import { poolFiles } from './pools';
import { allUnits } from './index';
import { game } from './i03-patterns';
import { classify, sample, type Tactic } from './i04-patterns';
import type { AssessmentItem, Exercise, Unit } from './types';

export const i04 = allUnits.find((u) => u.id === 'i04') as Unit;
export const lessonItems = i04.lessons.flatMap((l) => l.exercises);
export const unitPool = (i04.pool ?? []) as Exercise[];
export const pool = poolFiles['i04-check'].items as AssessmentItem[];
export const own: Exercise[] = [...lessonItems, ...unitPool, ...pool];
export const practice = lessonItems.filter((e) => e.type !== 'learn');
export const byId = (id: string) => own.find((e) => e.id === id) as Exercise;
export const texts = messages as Record<string, { en: string; vi: string }>;
export const languages = ['en', 'vi'] as const;

export const keyOf = (m: Move) => `${'abcdefghi'[m.from % 9]}${Math.floor(m.from / 9)}-${'abcdefghi'[m.to % 9]}${Math.floor(m.to / 9)}`;
export const mv = (p: Position, key: string) => {
  const m = legalMoves(p).find((x) => keyOf(x) === key);
  if (!m) throw new Error(`illegal ${key} in ${toFen(p)}`);
  return m;
};
export const after = (p: Position, key: string) => makeMove(p, mv(p, key));
export const bal = (p: Position) => materialBalance(p.board, p.turn);
/** Gain of the mover of `key` at 4 plies (the move + 3, capture quiescence): the 2-move win-material judge. */
export const gain4 = (p: Position, key: string) => moveScore(p, mv(p, key), 4) - bal(p);
/** Exact gain of the mover of `key` over `depth` plies (a forced mate shows as ±99 9xx). */
export const gainAt = (p: Position, key: string, depth: number) => {
  const r = searchMove(p, mv(p, key), { depth, maxNodes: 6e8 });
  expect(r.complete, `${key} at ${depth} plies`).toBe(true);
  return r.score - bal(p);
};
/** Does `key` gain at least `need` for its mover within 6 plies? (null-window test from the opponent's side) */
export const winsAt6 = (p: Position, key: string, need: number) => {
  const r = searchAtLeast(after(p, key), -bal(p) - need + 1e-6, { depth: 5, maxNodes: 6e8 });
  expect(r.complete).toBe(true);
  return !r.value;
};
export const finite = (g: number) => Math.abs(g) < 1000;
export const guardOk = (id: string, p: Position, key: string) => {
  const v = syncSafety()(p, mv(p, key), { itemId: id, override: { h: 3 } });
  return v.status === 'checked' && v.safe;
};
export function bestReplyKeys(p: Position, key: string): { keys: string[]; after: Position } {
  const a = after(p, key);
  const scored = legalMoves(a).map((r) => ({ k: keyOf(r), s: searchScore(makeMove(a, r), 3) }));
  const best = Math.min(...scored.map((x) => x.s));
  return { keys: scored.filter((x) => x.s === best).map((x) => x.k), after: a };
}
export const notation = (p: Position, m: Move, ref: string) => {
  for (const l of languages) expect(texts[ref][l], `${ref} ${l}`).toContain(formatMove(m, p, 'traditional', l));
};
export const flipMove = (m: string) => m.replace(/\d/g, (d) => String(9 - Number(d)));

/** The engine's tactic of a generated item: a Black item is the Red pattern colour-swapped (its moves mirrored by rank). */
export function tacticOf(seed: string, goal: 'win-material' | 'checkmate'): Tactic | null {
  const black = seed.endsWith(':black');
  const t = classify(sample(black ? seed.replace(/:black$/, '') : seed)!, goal);
  if (!t || !black) return t;
  return { ...t, first: flipMove(t.first), reply: flipMove(t.reply), second: flipMove(t.second), accepted: t.accepted.map(flipMove), piece: flipMove(t.piece), guarded: t.guarded.map(flipMove) };
}

/** The state of the seeded self-play game `seed` (i03-patterns `game`, 20+ pieces) with this position, replayed from the start. */
export function selfPlayState(seed: number, p: Position) {
  const state = [...game(seed, 20)].find((x) => toFen(x.p) === toFen(p));
  if (!state) return null;
  const replay = state.seq.split(' ').reduce((q, k) => makeMove(q, mv(q, k)), parseFen(START_FEN));
  return { ...state, replay };
}

/** What a tempting text claims, by the 6-ply gain of the move (a half-point trade is "slightly behind", not "lose material"). */
export function claimOf(g6: number) {
  if (g6 < -1000) return { en: 'get checkmated', vi: 'bị chiếu bí' };
  if (g6 <= -1) return { en: 'lose material', vi: 'mất quân' };
  if (g6 < 0) return { en: 'slightly behind', vi: 'thiệt một chút' };
  return { en: 'win nothing', vi: 'không thắng được gì' };
}
