// Unit i04, lesson i04l4 and the critical check items: "when the sacrifice fails" (02 i04, i04.m1). The opponent threatens
// to win material (or mate); a check that offers a piece looks tempting and loses; the right moves keep the material.
// Slow (6-ply searches of every guard-passing move): run per item with -t "i04l4-03 ".
import { describe, expect, it } from 'vitest';
import { hasForcedWin, isGeneralAttacked, legalMoves, makeMove, materialBalance, moveScore, type Position } from '../engine';
import { positionOf } from '../lessons/answers';
import { formatMove } from '../notation/format';
import { flip, gives } from './i04-patterns';
import type { ChoiceExercise, DecisionExercise } from './types';
import { own, byId, texts, languages, keyOf, mv, gain4, gainAt, guardOk, bestReplyKeys, claimOf, selfPlayState } from './i04-test-lib';

const SAC = ['i04l4-02', 'i04l4-03', 'i04l4-04', 'i04l4-06', 'i04l4-07', 'i04-c13', 'i04-c14', 'i04-c15', 'i04-c16'];

/** A check that offers the moved piece (the opponent can capture on its new point). */
const checkOffer = (p: Position, key: string) => gives(p, mv(p, key)) && legalMoves(after(p, key)).some((r) => keyOf(r).endsWith('-' + key.slice(3)));
const after = (p: Position, key: string) => makeMove(p, mv(p, key));
/** After the move, the opponent has no reply winning ≥ 2 within 4 plies. */
const quietAfter = (p: Position, key: string) => {
  const q = after(p, key);
  return !legalMoves(q).some((r) => moveScore(q, r, 4) - materialBalance(q.board, q.turn) >= 2);
};
/** The class rule of the i04l4 tables (as the i02 defence decisions, guard {h: 3}). */
function classOf(id: string, p: Position, key: string): { cls: 'target' | 'error' | 'dubious'; g4: number; g6: number } {
  const g4 = gain4(p, key);
  const guard = guardOk(id, p, key);
  // an error either way; checks get the exact 6-ply gain (the tempting-row rule reads it)
  if (!guard && g4 <= -2 && !gives(p, mv(p, key))) return { cls: 'error', g4, g6: g4 };
  const g6 = gainAt(p, key, 6);
  if (!guard || g6 <= -1) return { cls: 'error', g4, g6 };
  if (g4 >= 0 && g6 >= 0 && quietAfter(p, key)) return { cls: 'target', g4, g6 };
  return { cls: 'dubious', g4, g6 };
}
function threatens(p: Position) {
  const o = flip(p);
  if (isGeneralAttacked(o.board, o.turn)) return false;
  return hasForcedWin(o, 1) || legalMoves(o).some((m) => gain4(o, keyOf(m)) >= 2);
}

describe('i04 "the sacrifice fails" items', () => {
  it('are the decisions and choices of i04l4 and the four critical check items', () => {
    expect(own.filter((e) => e.type === 'decision' || (e.type === 'choice' && e.misconceptions?.includes('b08.m1'))).map((e) => e.id).sort()).toEqual([...SAC].sort());
  });
  for (const id of SAC)
    it(
      `${id} `,
      () => {
        const e = byId(id) as DecisionExercise | ChoiceExercise,
          p = positionOf(e);
        // the position: no working sacrifice or other win for the mover, the opponent threatens, nobody in check
        expect(isGeneralAttacked(p.board, p.turn)).toBe(false);
        expect(hasForcedWin(p, 1) || hasForcedWin(p, 2)).toBe(false);
        for (const m of legalMoves(p)) expect(gain4(p, keyOf(m)), keyOf(m)).toBeLessThan(2);
        expect(threatens(p)).toBe(true);
        expect(e.misconceptions).toContain('i04.m1');
        if (e.type === 'choice') {
          expect(e.options).toHaveLength(3);
          for (const o of e.options) {
            const c = classOf(id, p, o.move!);
            if (o.correct) expect(c.cls, o.move).toBe('target');
            else if (o.misconception === 'i04.m1') {
              expect(checkOffer(p, o.move!)).toBe(true);
              expect(c.g4).toBeLessThanOrEqual(-2);
              expect(c.g6).toBeLessThanOrEqual(-2);
            } else {
              expect(o.misconception).toBe('b08.m1');
              expect(gives(p, mv(p, o.move!)) || !!p.board[mv(p, o.move!).to]).toBe(false);
              expect(guardOk(id, p, o.move!)).toBe(false);
              expect(c.g4).toBeLessThanOrEqual(-2);
            }
          }
          expect(e.options.filter((o) => o.correct)).toHaveLength(1);
          const right = mv(p, e.options.find((o) => o.correct)!.move!);
          expect(e.nature).toBe(!gives(p, right) && !p.board[right.to] ? 'quiet' : 'tactic');
          return;
        }
        // decision: the table is the complete class rule
        expect(e.guard).toEqual({ h: 3 });
        const rows = legalMoves(p).map((m) => ({ key: keyOf(m), ...classOf(id, p, keyOf(m)) }));
        for (const r of rows) {
          const row = e.table.find((x) => x.move === r.key)!;
          expect(row.class, r.key).toBe(r.cls);
          expect(row.source).toBe('authored');
          const offer = r.cls === 'error' && checkOffer(p, r.key) && r.g6 <= -2;
          expect(row.misconception, r.key).toBe(offer ? 'i04.m1' : undefined);
          expect(row.reason, r.key).toBe(r.cls === 'target' ? 'i04.r.ok' : r.cls === 'dubious' ? 'i04.r.trade' : offer ? 'i04.r.sac' : 'i02.r.fails');
        }
        const accepted = rows.filter((r) => r.cls === 'target');
        expect(accepted.length).toBeGreaterThan(0);
        expect(accepted.length * 3).toBeLessThanOrEqual(rows.length);
        expect(e.alternatives).toBe(accepted.length === 1 ? false : undefined);
        const quiet = accepted.every((r) => !gives(p, mv(p, r.key)) && !p.board[mv(p, r.key).to]);
        expect(e.nature).toBe(quiet ? 'quiet' : 'tactic');
        if (e.hints) expect(accepted.map((r) => r.key)).toContain(e.hints.move);
        // the tempting alternative is a check that offers a piece and loses; the text names it and the best reply
        const t = e.feedback!.temptingAlternative;
        expect(checkOffer(p, t.move)).toBe(true);
        expect(rows.find((r) => r.key === t.move)!.g6).toBeLessThanOrEqual(-2);
        const br = bestReplyKeys(p, t.move);
        for (const l of languages) {
          expect(texts[t.text][l], `${id} ${l}`).toContain(formatMove(mv(p, t.move), p, 'traditional', l));
          expect(br.keys.some((k) => texts[t.text][l].includes(formatMove(mv(br.after, k), br.after, 'traditional', l))), `${id} ${l} best reply`).toBe(true);
          expect(texts[t.text][l]).toContain(claimOf(gainAt(p, t.move, 6))[l]);
        }
        if (e.source?.generator === 'i04-selfplay') {
          // the transfer item: a state of a seeded self-play game (20+ pieces), replayed from the start, Black to move
          const s = selfPlayState(Number(e.source.seed), p)!;
          expect(s, 'the seeded game reaches the position').not.toBeNull();
          expect(s.replay.board).toEqual(p.board);
          expect(p.board.filter(Boolean).length).toBeGreaterThanOrEqual(20);
          expect(e.side).toBe('black');
          expect(e.assist).toBe('TR');
        }
      },
      600000,
    );
});
