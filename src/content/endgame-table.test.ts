// The complete endgame tables behind unit i10 (S3.7.c). Three independent checks: every result follows from the results after the moves, which by itself makes a
// table right (`contradictions`; here for two complete tables and samples of two others, `generate-i10.ts prove` for every table behind the items); they agree with
// the engine's forced-win search; and a colour-swapped table gives the same results.
import { describe, expect, it } from 'vitest';
import { hasForcedWin, legalMoves, toFen, type Position } from '../engine';
import { contradictions, solveEndgame, type EndgameTable, type Outcome } from './endgame-table';
import { after, key, position, resultsFrom, stronger, swapped } from './i10-endgames';

const SOLDIER = 'Kf1 Pc7 kd8',
  SOLDIER_ADVISOR = 'Kd0 Pf7 ke8 af9',
  TWO_SOLDIERS = 'Kf0 Pd6,e6 kd8',
  CHARIOT_ELEPHANT = 'Ke0 Rf7 kd8 bg5';
const same = (a: Outcome, b: Outcome) => a.kind === b.kind && (a.kind === 'open' || a.moves === (b as { moves: number }).moves);
const every = (t: EndgameTable, step: number): Position[] => [...t.positions()].filter((_, i) => i % step === 0);

describe('endgame tables', () => {
  it.each([
    ['Soldier', SOLDIER, 1],
    ['Soldier against an Advisor', SOLDIER_ADVISOR, 1],
    ['two Soldiers', TWO_SOLDIERS, 3],
    ['Chariot against an Elephant', CHARIOT_ELEPHANT, 7],
  ])('%s: every result follows from the results after its moves', (_name, seed, step) => {
    const t = solveEndgame([position(seed)]);
    const list = every(t, step);
    expect(list.length).toBeGreaterThan(1000);
    expect(contradictions(t, step)).toEqual([]);
    for (const kind of ['win', 'loss', 'open'] as const) expect(list.filter((p) => t.outcome(p).kind === kind).length, kind).toBeGreaterThan(100);
  }, 120_000);

  it('a single wrong result is found, whatever it is', () => {
    const t = solveEndgame([position(SOLDIER)]);
    const list = every(t, 97);
    expect(new Set(list.map((p) => t.outcome(p).kind)).size).toBe(3);
    for (const p of list) {
      const o = t.outcome(p);
      const others: Outcome[] = [{ kind: 'open' }, { kind: 'win', moves: 2 }, { kind: 'loss', moves: 2 }, ...(o.kind === 'open' ? [] : [{ kind: o.kind, moves: o.moves + 1 }])];
      for (const other of others.filter((x) => !same(x, o))) {
        const changed: EndgameTable = { ...t, outcome: (q) => (toFen(q) === toFen(p) ? other : t.outcome(q)) };
        expect(contradictions(changed, 97).map(toFen), JSON.stringify([o, other])).toContain(toFen(p));
      }
    }
  }, 120_000);

  it.each([
    [SOLDIER_ADVISOR, 60],
    [CHARIOT_ELEPHANT, 320],
  ])('%s: agrees with the engine’s forced-win search up to three moves', (seed, step) => {
    const t = solveEndgame([position(seed)]);
    for (const p of every(t, step)) {
      const o = t.outcome(p);
      for (const n of [1, 2, 3]) expect(hasForcedWin(p, n), JSON.stringify([seed, p.turn, o, n])).toBe(o.kind === 'win' && o.moves <= n);
    }
  }, 120_000);

  it('gives the same results with the colours swapped', () => {
    const red = solveEndgame([position(SOLDIER)]);
    const black = solveEndgame([position(`${SOLDIER} swap`)]);
    expect(black.size).toBe(red.size);
    for (const p of red.positions()) if (!same(black.outcome(swapped(p)), red.outcome(p))) throw new Error('the twins differ');
  });

  it('lists the positions after a capture, but none with other pieces', () => {
    const t = solveEndgame([position(SOLDIER_ADVISOR)]);
    expect(t.has(position('Kd0 Pf7 ke8'))).toBe(true);
    // two Generals alone: nobody can win
    expect(t.outcome(position('Kd0 ke8 b'))).toEqual({ kind: 'open' });
    expect(t.has(position(TWO_SOLDIERS))).toBe(false);
    expect(() => t.outcome(position(TWO_SOLDIERS))).toThrow(/not in the table/);
  });

  it('refuses what it cannot list', () => {
    expect(() => solveEndgame([position(SOLDIER), position(TWO_SOLDIERS)])).toThrow(/need the same pieces/);
    expect(() => solveEndgame([position('Kf0 Pa6,b6,c6,d6,e6 kd8 ad9')])).toThrow(/at most 7 pieces/);
    expect(() => solveEndgame([position(SOLDIER)], 1000)).toThrow(/beyond 1000 positions/);
  });
});

describe('i10 seeds and results', () => {
  it('a seed names the pieces and the side to move; `swap` turns the board', () => {
    const p = position('Kf1 Pc7 kd8 b');
    expect(p.turn).toBe('black');
    expect(p.board.filter(Boolean)).toHaveLength(3);
    expect(position('Kf1 Pc7 kd8 b swap')).toEqual(swapped(p));
    expect(swapped(swapped(p))).toEqual(p);
    expect([stronger(p), stronger(swapped(p)), stronger(position('Kd0 ke8'))]).toEqual(['red', 'black', null]);
  });

  it('counts for the side that plays the move, in both colours and after captures', () => {
    const p = position(SOLDIER);
    const r = resultsFrom([p, position(`${SOLDIER} swap`)]);
    const moves = r.moves(p);
    expect([...moves.keys()].sort()).toEqual(legalMoves(p).map(key).sort());
    expect(Object.fromEntries(moves)).toMatchObject({ 'f1-e1': 2, 'c7-d7': 0 });
    expect(r.moves(swapped(p)).get('f8-e8')).toBe(2);
    expect(r.of(p)).toBe(2);
    expect(r.of(after(p, 'f1-e1'))).toBe(-1);
    // the General takes the Soldier: the position is still in the table
    expect(r.of(after(after(p, 'c7-d7'), 'd8-d7'))).toBe(0);
    expect(() => r.of(position(TWO_SOLDIERS))).toThrow(/does not arise/);
    expect(() => r.of(after(after(after(p, 'f1-e1'), 'd8-d9'), 'c7-c8'))).toThrow(/game is over/);
  });
});
