// Battery defences of unit i03 (S3.5.c, fix round): decisions and choices of i03l3 and the critical pool items.
// Proof rules F.1 to F.7 of the brief: the battery is the only danger, the accepted set is complete (all parries, exact
// depths), every method is classified by `methodOf`, and the 13 items together meet the variety targets.
import { describe, expect, it } from 'vitest';
import { isGeneralAttacked, legalMoves, makeMove, moveScore, parseFen, squareName, toFen } from '../engine';
import { searchAtLeast } from '../analysis/search';
import { positionOf } from '../lessons/answers';
import { isAccepted } from '../lessons/decision';
import { formatMove } from '../notation/format';
import { normalKey } from './normalize';
import { battery, discoveries, flip, game, methodOf, checkers, type Method } from './i03-patterns';
import type { ChoiceExercise, DecisionExercise, Exercise } from './types';
import { bal, bestReplyKeys, checkTempting, gain4, gainAt, guardOk, i03, keyOf, languages, mv, own, pool, texts } from './i03-test-lib';

const batteries = own.filter(
  (e): e is DecisionExercise | ChoiceExercise =>
    (e.id!.startsWith('i03l3-') && e.type !== 'learn') || pool.some((c) => c.id === e.id && c.critical),
);
const acceptedOf = (e: DecisionExercise | ChoiceExercise) =>
  e.type === 'choice' ? [e.options.find((o) => o.correct)!.move!] : e.table.filter((r) => isAccepted(r.class)).map((r) => r.move);
const info = (e: DecisionExercise | ChoiceExercise) => {
  const p = positionOf(e);
  const b = battery(p)!;
  return { p, b, accepted: acceptedOf(e), methods: acceptedOf(e).map((k) => methodOf(p, mv(p, k), b)) };
};
const lessonBatteries = batteries.filter((e) => e.id!.startsWith('i03l3-'));
const poolBatteries = batteries.filter((e) => !e.id!.startsWith('i03l3-'));
const reasonOf: Record<Method, string> = {
  block: 'i03.r.block',
  screen: 'i03.r.screen',
  // no item accepts taking the rear piece, so there is no text for it (add `i03.r.takerear` with the first item that does)
  'capture rear': '',
  'capture front': 'i03.r.takefront',
  'move target': 'i03.r.target',
  'counter-check': 'i03.r.check',
  // no item accepts attacking the rear piece (those moves leave the discovery standing or lose), so there is no text for it
  'attack rear': '',
  'attack front': 'i03.r.attack',
  guard: 'i03.r.guard',
  other: '',
};

for (const e of batteries) {
  const p = positionOf(e),
    q = flip(p),
    id = e.id!;
  it(
    id + ' has one enemy battery and no competing danger or immediate win',
    () => {
      expect(isGeneralAttacked(p.board, p.turn)).toBe(false);
      for (const m of legalMoves(p)) for (const depth of [2, 4]) expect(moveScore(p, m, depth) - bal(p), keyOf(m)).toBeLessThan(2);
      const wins = legalMoves(q).filter((m) => moveScore(q, m, 4) - bal(q) >= 2);
      expect(wins.length).toBeGreaterThan(0);
      const d = discoveries(q, keyOf(wins[0]))[0];
      expect(d).toBeDefined();
      // single-discovery rule: every winning move newly opens exactly one rear piece
      for (const m of wins) expect(discoveries(q, keyOf(m)), keyOf(m)).toHaveLength(1);
      for (const m of wins) expect(discoveries(q, keyOf(m)).some((x) => x.rear === d.rear && x.front === d.front)).toBe(true);
      const b = battery(p)!;
      expect(b.wins.sort()).toEqual(wins.map(keyOf).sort());
      const tag = b.kind === 'chariot' ? 'i03.m3' : 'i03.m2';
      expect(e.misconceptions).toContain(tag);
      // `i03.m2` (only Chariots make discoveries) is the Cannon misconception: a Chariot battery never carries it
      if (b.kind === 'chariot') expect(e.misconceptions).not.toContain('i03.m2');
      else expect(e.misconceptions).not.toContain('i03.m3');
      if (e.type === 'decision') for (const row of e.table.filter((r) => r.class === 'error')) expect(row.misconception).toBe(tag);
      else for (const o of e.options.filter((o) => !o.correct)) expect(o.misconception).toBe(tag);
      // the prompt of a battery item does not give away the kind, and the tempting row is an error whose best reply is the discovery
      if (e.type === 'decision') {
        const t = e.feedback!.temptingAlternative;
        expect(e.table.find((x) => x.move === t.move)).toMatchObject({ class: 'error', misconception: tag });
        const best = bestReplyKeys(p, t.move);
        expect(
          best.keys.some(
            (k) =>
              wins.some((w) => keyOf(w) === k) &&
              discoveries(best.after, k).some((x) => x.front === d.front && x.rear === d.rear) &&
              languages.every((l) => texts[t.text][l].includes(formatMove(mv(best.after, k), best.after, 'traditional', l))),
          ),
        ).toBe(true);
        checkTempting(id, e, p);
      }
    },
    240000,
  );

  it(
    id + ' accepts exactly the complete set of sound defences (guard {h: 3}, >= 0 at 4, 6 and 8 plies, no reply gains 1 within 4 plies)',
    () => {
      const accepted = new Set(acceptedOf(e));
      const moves = legalMoves(p);
      const sound = new Set<string>();
      const best: number[] = [];
      for (const m of moves) {
        const k = keyOf(m),
          z = makeMove(p, m);
        const quiet = !legalMoves(z).some((r) => moveScore(z, r, 4) - bal(z) >= 1);
        const eight = () => {
          const r = searchAtLeast(z, -bal(p) + 0.5, { depth: 7, maxNodes: 5e8 });
          expect(r.complete, k).toBe(true);
          return !r.value;
        };
        if (guardOk(e, p, k) && gain4(p, k) >= 0 && quiet && gainAt(p, k, 6) >= 0 && eight()) {
          sound.add(k);
          best.push(gainAt(p, k, 6));
        }
      }
      expect([...sound].sort()).toEqual(e.type === 'choice' ? [...sound].sort() : [...accepted].sort());
      if (e.type === 'choice') {
        expect(e.options.filter((o) => o.correct)).toHaveLength(1);
        expect(sound.has([...accepted][0])).toBe(true);
        for (const o of e.options.filter((o) => !o.correct)) {
          expect(sound.has(o.move!), o.move).toBe(false);
          expect(guardOk(e, p, o.move!)).toBe(false);
          expect(gain4(p, o.move!)).toBeLessThanOrEqual(-2);
        }
      } else {
        expect(e.guard).toEqual({ h: 3 });
        expect(e.table.map((r) => r.move).sort()).toEqual(moves.map(keyOf).sort());
        expect(e.alternatives).toBe(accepted.size === 1 ? false : undefined);
        // selective: at most a third of the legal moves
        expect(accepted.size * 3).toBeLessThanOrEqual(moves.length);
        const top = Math.max(...best);
        for (const m of moves) {
          const k = keyOf(m),
            row = e.table.find((r) => r.move === k)!;
          if (accepted.has(k)) {
            expect(['target', 'sound'], k).toContain(row.class);
            continue;
          }
          const ok = guardOk(e, p, k);
          const loss = searchAtLeast(makeMove(p, m), -bal(p) + 1, { depth: 5, maxNodes: 5e8 });
          expect(loss.complete).toBe(true);
          if (loss.value || !ok) {
            expect(row.class, k).toBe('error');
            continue;
          }
          // a guard-passing move that is not accepted is a small trade: never better than an accepted move by 1
          const g = gainAt(p, k, 6);
          expect(g).toBeLessThan(1);
          expect(g < 0 || gain4(p, k) < 0, k).toBe(true);
          expect(g).toBeLessThan(top + 1);
          expect(row).toMatchObject({ class: 'dubious', source: 'authored', reason: 'i03.r.trade' });
        }
      }
    },
    // the full-board transfer item (47 legal moves, depth-8 searches) needs about 8 minutes on a loaded machine
    id === 'i03l3-08' ? 1500000 : 420000,
  );

  it(id + ' classifies every accepted move by a method the item names', () => {
    const { methods, accepted } = info(e);
    expect(methods, id).not.toContain('other');
    expect(methods, id).not.toContain('attack rear');
    if (e.type === 'decision')
      for (const [i, k] of accepted.entries()) expect(e.table.find((r) => r.move === k)!.reason, k).toBe(reasonOf[methods[i]]);
    if (e.type === 'choice') {
      const o = e.options.find((x) => x.correct)!;
      expect(o.feedback).toBe(id + '.ok');
      for (const l of languages) expect(texts[o.feedback][l]).toContain(formatMove(mv(info(e).p, o.move!), info(e).p, 'traditional', l));
    }
  }, 300000);
}

describe('the 13 battery defences together (F.1 variety targets)', () => {
  const all = batteries.map((e) => ({ e, ...info(e) }));
  const items = (m: Method[]) => all.filter((x) => x.methods.some((y) => m.includes(y)));

  it('has 13 batteries, both colours, and at least eight items with a quiet accepted move', () => {
    expect(batteries).toHaveLength(13);
    expect(lessonBatteries).toHaveLength(7);
    expect(poolBatteries).toHaveLength(6);
    expect(new Set(batteries.map((e) => e.side)).size).toBe(2);
    expect(
      all.filter((x) => x.accepted.some((k) => !x.p.board[mv(x.p, k).to] && !checkers(makeMove(x.p, mv(x.p, k))).length)).length,
    ).toBeGreaterThanOrEqual(8);
    expect(batteries.filter((e) => e.critical && e.misconceptions?.includes('i03.m2')).length).toBeGreaterThanOrEqual(2);
  });

  it('target 1: at least 6 items (3 in the lesson, 2 in the pool) accept 2 or more moves, and 4 of them moves of 2 or more methods', () => {
    const multi = all.filter((x) => x.accepted.length >= 2);
    expect(multi.length).toBeGreaterThanOrEqual(6);
    expect(multi.filter((x) => x.e.id!.startsWith('i03l3-')).length).toBeGreaterThanOrEqual(3);
    expect(multi.filter((x) => !x.e.id!.startsWith('i03l3-')).length).toBeGreaterThanOrEqual(2);
    expect(multi.filter((x) => new Set(x.methods).size >= 2).length).toBeGreaterThanOrEqual(4);
  });

  it('target 2: the methods occur (block in 3 items, take the rear or front piece in 2, change screens in 2, move the target)', () => {
    expect(items(['block']).length).toBeGreaterThanOrEqual(3);
    expect(items(['capture rear', 'capture front']).length).toBeGreaterThanOrEqual(2);
    expect(items(['screen']).length).toBeGreaterThanOrEqual(2);
    expect(items(['move target']).length).toBeGreaterThanOrEqual(1);
  });

  it('target 2: the card and the hint name exactly the methods that some lesson item accepts', () => {
    const words: Record<string, { method: Method[]; en: string; vi: string }> = {
      target: { method: ['move target'], en: 'move the target', vi: 'đưa mục tiêu' },
      block: { method: ['block'], en: 'block the line', vi: 'chặn đường' },
      screen: { method: ['screen'], en: 'add a screen', vi: 'thêm một ngòi' },
      take: { method: ['capture rear', 'capture front'], en: 'take the', vi: 'ăn' },
      attack: { method: ['attack front'], en: 'attack the front piece', vi: 'tấn công quân phía trước' },
      guard: { method: ['guard'], en: 'guard the target', vi: 'bảo vệ mục tiêu' },
      check: { method: ['counter-check'], en: 'give check', vi: 'chiếu lại' },
    };
    const lesson = all.filter((x) => lessonBatteries.includes(x.e as never));
    for (const ref of ['i03l3-01.text', 'i03.h.battery']) {
      for (const [name, w] of Object.entries(words)) {
        const occurs = lesson.some((x) => x.methods.some((m) => w.method.includes(m)));
        for (const l of languages) expect(texts[ref][l].toLowerCase().includes(w[l]), `${ref} ${l} ${name}`).toBe(occurs);
      }
      // attacking the REAR piece is accepted nowhere, and the old wording ("attack the Chariot or Cannon") is false
      expect(lesson.some((x) => x.methods.includes('attack rear'))).toBe(false);
      expect(texts[ref].en.toLowerCase()).not.toContain('attack the chariot or cannon');
      expect(texts[ref].vi.toLowerCase()).not.toContain('tấn công xe hoặc pháo');
    }
  });

  it('target 3: the General stepping aside is the only accepted idea in at most 3 items', () => {
    const aside = all.filter((x) => x.accepted.every((k) => x.p.board[mv(x.p, k).from]?.type === 'general'));
    expect(aside.length).toBeLessThanOrEqual(3);
  });

  it('target 4: Cannon-out batteries in the lesson and in the pool; Chariot and Cannon batteries in both', () => {
    const kinds = (list: typeof all) => new Set(list.map((x) => x.b.kind));
    const lesson = all.filter((x) => lessonBatteries.includes(x.e as never)),
      inPool = all.filter((x) => poolBatteries.includes(x.e as never));
    expect(kinds(lesson).has('cannon-out')).toBe(true);
    expect(kinds(inPool).has('cannon-out')).toBe(true);
    for (const list of [lesson, inPool]) {
      expect(kinds(list).has('chariot')).toBe(true);
      expect(list.some((x) => x.b.kind !== 'chariot')).toBe(true);
    }
  });

  it('target 5: no two items share rear piece, front piece, target piece, file and answer up to mirror and colour swap', () => {
    const seen = new Map<string, string>();
    for (const x of all) {
      const t = (s: number) => x.p.board[s]?.type;
      const file = x.b.rear % 9;
      const sig = [t(x.b.rear), t(x.b.front), t(x.b.target), Math.min(file, 8 - file), [...new Set(x.methods)].sort().join('+')].join('|');
      expect(seen.get(sig), `${x.e.id} repeats ${seen.get(sig)}`).toBeUndefined();
      seen.set(sig, x.e.id!);
    }
    const forms = new Set(all.map((x) => normalKey(x.p)));
    expect(forms.size).toBe(13);
  });

  it('target 6: at most 4 items in which only one legal move passes the guard', () => {
    const single = all.filter((x) => legalMoves(x.p).filter((m) => guardOk(x.e as Exercise, x.p, keyOf(m))).length === 1);
    expect(single.length).toBeLessThanOrEqual(4);
  }, 300000);

  it('target 7: the transfer item replays a seeded self-play game: Black to move, 20 or more pieces, no forced last move, a real defusing move', () => {
    const e = batteries.find((x) => x.id === 'i03l3-08')!;
    const x = all.find((y) => y.e === e)!;
    expect(e.assist).toBe('TR');
    expect(e.side).toBe('black');
    expect(e.source).toMatchObject({ kind: 'generated', generator: 'i03-selfplay', generatorVersion: '1' });
    const seed = Number((e.source as { seed: number }).seed);
    const played = [...game(seed, 20)].find((s) => toFen(s.p) === toFen(x.p));
    expect(played, 'the seeded game reaches the position').toBeDefined();
    expect(played!.seq.split(' ').length).toBeGreaterThan(20);
    expect(x.p.turn).toBe('black');
    expect(x.p.board.filter(Boolean).length).toBeGreaterThanOrEqual(20);
    expect(toFen(x.p)).toBe(toFen(parseFen(toFen(x.p))));
    const defusing = x.methods.filter((m) => ['block', 'screen', 'capture rear', 'capture front', 'move target'].includes(m));
    expect(defusing.length).toBeGreaterThan(0);
    expect(x.methods.some((m) => m !== 'counter-check')).toBe(true);
    // the method was practised before at G1 or G0
    const practised = new Set(
      all
        .filter((y) => lessonBatteries.includes(y.e as never) && ['G1', 'G0'].includes((y.e as Exercise).assist ?? ''))
        .flatMap((y) => y.methods),
    );
    expect(defusing.some((m) => practised.has(m))).toBe(true);
  });

  it('the wrong options of a battery choice are tries that ignore or mishandle the battery (they move neither piece to a safe point)', () => {
    for (const x of all.filter((y) => y.e.type === 'choice')) {
      const e = x.e as ChoiceExercise;
      for (const o of e.options.filter((o) => !o.correct)) {
        const m = mv(x.p, o.move!);
        // never a move that the card lists as a defence
        expect(methodOf(x.p, m, x.b), `${e.id} ${o.move}`).not.toBe('capture rear');
        expect(x.accepted).not.toContain(o.move);
        expect(texts[o.feedback].en).not.toContain(squareName(m.to));
      }
    }
  });

  it('every battery of the unit is in this file once (13 ids)', () => {
    expect(new Set(batteries.map((e) => e.id)).size).toBe(13);
    expect(i03.lessons[2].exercises.filter((e) => e.type !== 'learn')).toHaveLength(7);
  });
});
