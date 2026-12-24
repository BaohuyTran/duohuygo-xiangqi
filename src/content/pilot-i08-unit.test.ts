// Unit i08 (S3.7.a, Central Cannon plans as Red): structure of the lessons i08l1, i08l2, i08l4 and of the check pool, check forms, positions,
// lines, cards and choices. Tables: pilot-i08-lessons.test.ts and pilot-i08-pool.test.ts; texts: pilot-i08-texts.test.ts; the pilot lesson
// i08l3 with the task i08-g1 (S2.15): pilot-i08.test.ts.
import { describe, expect, it } from 'vitest';
import { isGeneralAttacked, legalMoves, squareName, type Position } from '../engine';
import { assembleCheckForm } from '../assessment/checks';
import { positionOf } from '../lessons/answers';
import { learnerNodeStats } from '../lessons/line';
import { accepted, after, byId, gains, i08, keyOf, keeps, newLessons, own, play, pool, spots } from './i08-test-lib';
import { nearDuplicate } from './near-duplicate';
import { normalKey } from './normalize';
import { poolFiles } from './pools';
import { searchAtLeast } from './proof-search';
import type { AssessmentItem, ChoiceExercise, LineExercise } from './types';

const lines = own.filter((e): e is LineExercise => e.type === 'line');
const choices = own.filter((e): e is ChoiceExercise => e.type === 'choice');
/** The pieces of the side to move that could take back on `s` (own pieces that guard it). */
const guards = (p: Position, s: string) => {
  const board = [...p.board];
  const at = board.findIndex((_, i) => squareName(i) === s);
  board[at] = { ...board[at]!, color: p.turn === 'red' ? 'black' : 'red' };
  return legalMoves({ ...p, board }).filter((m) => m.to === at).map((m) => squareName(m.from)).sort();
};
const black = (p: Position): Position => ({ ...p, turn: 'black' });
const checks = (p: Position) => isGeneralAttacked(p.board, p.turn);

describe('unit i08 (S3.7.a)', () => {
  it('follows 02 i08: four lessons, Red only, the Intermediate ladder, a card per misconception, OD and PA', () => {
    expect(i08.lessons.map((l) => l.id)).toEqual(['i08l1', 'i08l2', 'i08l3', 'i08l4']);
    expect(newLessons.map((l) => l.exercises.filter((e) => e.type === 'learn').length)).toEqual([3, 2, 2]);
    expect(newLessons.map((l) => l.exercises.filter((e) => e.type !== 'learn').map((e) => [e.type, e.assist].join(' ')))).toEqual([
      ['select-squares G2', 'choice G2', 'decision G1', 'decision G1', 'choice G0'],
      ['line G2', 'line G2', 'decision G1', 'line G1', 'decision G0'],
      ['choice G2', 'choice G2', 'decision G1', 'decision G1', 'line G1', 'decision G0'],
    ]);
    const cards = newLessons.flatMap((l) => l.exercises).filter((e) => e.type === 'learn');
    expect(Object.fromEntries(cards.filter((e) => e.misconceptions?.length).map((e) => [e.id, e.misconceptions]))).toEqual({ 'i08l1-03': ['i08.m2'], 'i08l2-02': ['i08.m1'], 'i08l4-01': ['i08.m3'] });
    for (const e of own) {
      expect(e, e.id).toMatchObject({ side: 'red', version: 1, source: { kind: 'authored' } });
      if (e.type !== 'learn') expect(e.strand, e.id).toBe((e.id!.startsWith('i08l4') || (e as { objective?: unknown }).objective === 'i08l4') ? 'PA' : 'OD');
    }
    // approved together, never one by one
    expect(new Set(own.map((e) => e.status)).size).toBe(1);
    expect(['verified', 'reviewed']).toContain(own[0].status);
  });

  it('check pool: 16 items, four per lesson, G0, no hints; three quiet decisions with a loose-looking move are critical; no authored predicate', () => {
    expect(poolFiles['i08-check']).toMatchObject({ id: 'i08-check', kind: 'check', unit: 'i08', primaryStrand: 'OD' });
    expect(i08.lessons.map((l) => pool.filter((i) => i.objective === l.id).length)).toEqual([4, 4, 4, 4]);
    for (const i of pool) expect(i, i.id).toMatchObject({ unit: 'i08', assist: 'G0' });
    expect(pool.filter((i) => 'hints' in i)).toEqual([]);
    expect(pool.filter((i) => i.critical).map((i) => i.id)).toEqual(['i08-c07', 'i08-c11', 'i08-c12']);
    expect(pool.filter((i) => i.type === 'line').map((i) => i.id)).toEqual(['i08-c05', 'i08-c06', 'i08-c09', 'i08-c10']);
    // quiet where no capture is right, tactic where one is (or a piece is attacked)
    expect(own.filter((e) => e.type !== 'learn' && e.nature === 'tactic').map((e) => e.id)).toEqual(['i08l1-06', 'i08l1-08', 'i08l4-08', 'i08-c03', 'i08-c04']);
  });

  it('builds two forms of 8 (6 own + 2 interleaved) over 20 seeds: every objective, a quarter quiet, a critical item, nothing exposed', () => {
    const units = [...Array.from({ length: 10 }, (_, n) => `b${String(n + 1).padStart(2, '0')}`), 'i01', 'i02', 'i03', 'i04', 'i05', 'i06', 'i07'];
    const earlier = units.flatMap((u) => poolFiles[`${u}-check`].items as AssessmentItem[]);
    const base = { unit: 'i08', objectives: i08.lessons.map((l) => l.id), primaryStrand: 'OD' as const, poolId: 'i08-check', assessmentVersion: 1, own: pool, earlier };
    for (let start = 1; start <= 20; start++) {
      const exposed = new Set<string>();
      for (const attempt of [0, 1]) {
        const at = `seed ${start}, attempt ${attempt}`;
        const r = assembleCheckForm({ ...base, exposed, seed: start * 10 + attempt });
        expect(r.ok, at).toBe(true);
        if (!r.ok) continue;
        const mine = r.form.items.filter((i) => i.unit === 'i08');
        expect([r.form.items.length, mine.length, r.form.exposedCount], at).toEqual([8, 6, 0]);
        expect(new Set(mine.map((i) => i.objective)).size, at).toBe(4);
        expect(r.form.items.filter((i) => i.nature === 'quiet').length, at).toBeGreaterThanOrEqual(2);
        expect(r.form.items.some((i) => i.critical), at).toBe(true);
        for (const i of r.form.items) exposed.add(i.id!);
      }
    }
  });

  it('every position is reached from the start position by its recorded moves, all are different, and nobody can be captured in check', () => {
    const seen = new Map<string, string>();
    for (const e of [...own, ...i08.lessons.find((l) => l.id === 'i08l3')!.exercises.filter((x) => x.type !== 'play')]) {
      const p = positionOf(e),
        k = normalKey(p);
      expect(seen.get(k), `${e.id} repeats ${seen.get(k)}`).toBeUndefined();
      seen.set(k, e.id!);
      expect(p.board.filter(Boolean).length, e.id).toBeGreaterThanOrEqual(30);
      expect(checks({ ...p, turn: p.turn === 'red' ? 'black' : 'red' }), e.id).toBe(false);
    }
  });

  it('opening positions lie one move apart, so the "one piece moved" rule holds inside the pool, and no check decision has the position of another', () => {
    const near = pool.flatMap((a, i) => pool.slice(i + 1).filter((b) => nearDuplicate(positionOf(a), positionOf(b))).map((b) => `${a.id} ~ ${b.id}`));
    expect(near).toEqual([]);
  });

  it('lines: each one has two different Black replies (02 i08: deviations); every learner node is selective', () => {
    for (const l of lines) {
      const replies = Object.values(l.root.kind === 'learner' ? l.root.next! : {}).filter((n) => n.kind === 'opponent');
      expect(replies.map((n) => (n.kind === 'opponent' ? n.replies.length : 0)), l.id).toEqual([2]);
      for (const s of learnerNodeStats(l)) expect(s.selective, `${l.id} ${s.path.join(' ')}`).toBe(true);
    }
  });

  it('lines: every scripted reply is sound for Black and leaves no Soldier to win', () => {
    for (const l of lines) {
      const root = l.root;
      for (const [k, n] of Object.entries(root.next!)) {
        if (n.kind !== 'opponent') continue;
        const mid = after(positionOf(l), k);
        for (const r of n.replies) {
          expect(keeps(mid, r.move, 4), `${l.id} ${k} ${r.move}`).toBe(true);
          const q = after(mid, r.move);
          // a capture may win a Soldier only where the table accepts it (i08.r.wins)
          const wins = legalMoves(q).filter((m) => q.board[m.to] && gains(q, keyOf(m), 4)).map(keyOf);
          expect(wins.filter((w) => r.next.kind !== 'learner' || !accepted(r.next.table).includes(w)), `${l.id} ${k} ${r.move}: something hangs`).toEqual([]);
        }
      }
    }
  }, 120_000);

  it('the central Soldier decides C5+4: it is right exactly where no Horse can take back, and never before', () => {
    const verdicts: string[] = [];
    for (const s of spots) {
      const m = legalMoves(s.p).find((x) => keyOf(x) === 'e2-e6');
      if (!m) continue;
      const free = guards(black(s.p), 'e6').length === 0;
      const row = s.table.find((r) => r.move === 'e2-e6')!;
      expect(accepted(s.table).includes('e2-e6'), `${s.name}: e6 guarded by ${guards(black(s.p), 'e6')}`).toBe(free);
      if (!free) expect(row, s.name).toMatchObject({ class: 'error', reason: 'i08.r.capture', misconception: 'i08.m2' });
      else verdicts.push(s.name);
    }
    expect(verdicts).toEqual(['i08l1-06', 'i08-c04']);
  });
});

describe('i08 cards', () => {
  const card = (id: string) => positionOf(byId(id));
  it('i08l1-01: the Cannon attacks the Soldier over its own Soldier, the General stands behind it, one Horse guards it', () => {
    const p = card('i08l1-01');
    expect(p).toEqual(play('h2-e2 h9-g7'));
    expect(legalMoves(p).map(keyOf)).toContain('e2-e6');
    expect(guards(black(p), 'e6')).toEqual(['g7']);
    expect([4, 5, 7, 8].map((r) => p.board[r * 9 + 4])).toEqual([null, null, null, null]);
    expect(p.board[9 * 9 + 4]).toMatchObject({ type: 'general', color: 'black' });
  });
  it('i08l1-02: the Cannon stands on the point both Elephants could go to, and nothing guards the central Soldier', () => {
    const p = card('i08l1-02');
    expect(legalMoves(play('b0-c2 b9-c7')).map(keyOf)).toEqual(expect.arrayContaining(['c0-e2', 'g0-e2']));
    expect(legalMoves(p).filter((m) => squareName(m.to) === 'e2')).toEqual([]);
    expect(guards(p, 'e3')).toEqual([]);
    for (const k of ['b0-c2', 'h0-g2']) expect(guards({ ...after(p, k), turn: 'red' }, 'e3'), k).toEqual([k.slice(3)]);
  });
  it('i08l1-03 (i08.m2): a Cannon for a Soldier', () => {
    const before = play('h2-e2 h9-g7 h0-g2 b9-c7');
    expect(card('i08l1-03')).toEqual(after(before, 'e2-e6', 'g7-e6'));
    expect(guards(black(before), 'e6')).toEqual(['c7', 'g7']);
    expect(keeps(before, 'e2-e6', 4, 3)).toBe(false);
  });
  it('i08l2-01: the Screen Horses both guard the central Soldier', () => expect(guards(black(card('i08l2-01')), 'e6')).toEqual(['c7', 'g7']));
  it('i08l2-02 (i08.m1): another order, the same set-up: both Red Horses guard the centre and R1=2 is sound', () => {
    const p = card('i08l2-02');
    expect(guards(p, 'e3')).toEqual(['c2', 'g2']);
    expect(p.board[7]).toBeNull();
    for (const depth of [4, 6]) expect(keeps(p, 'i0-h0', depth)).toBe(true);
  }, 120_000);
  it('i08l4-01 (i08.m3): one attacker against two defenders', () => {
    const p = card('i08l4-01');
    expect(legalMoves(p).filter((m) => squareName(m.to) === 'e6').map(keyOf)).toEqual(['e2-e6']);
    expect(guards(black(p), 'e6')).toEqual(['c7', 'g7']);
  });
  it('i08l4-02: the advanced Soldier lets the left Horse jump toward the centre, and both Horses guard the central Soldier', () => {
    const p = card('i08l4-02');
    expect(legalMoves(p).map(keyOf)).toContain('c2-d4');
    expect(legalMoves(play('h2-e2 h9-g7 h0-g2 i9-h9 i0-h0 b9-c7 b0-c2 g6-g5')).map(keyOf)).not.toContain('c2-d4');
    expect(guards(p, 'e3')).toEqual(['c2', 'g2']);
  });
});

describe('i08 choices', () => {
  it('about C5+4: "good" is right exactly when nothing can take back; the capture gives check only where the text says so', () => {
    const facts = Object.fromEntries(
      choices.filter((e) => !e.options.some((o) => o.move)).map((e) => {
        const p = positionOf(e);
        return [e.id, { right: e.options.find((o) => o.correct)!.id, wins: gains(p, 'e2-e6', 4) && gains(p, 'e2-e6', 6), loses: !keeps(p, 'e2-e6', 4, 3), check: checks(after(p, 'e2-e6')), guards: guards(black(p), 'e6') }];
      }),
    );
    expect(facts).toEqual({
      'i08l1-05': { right: 'a', wins: false, loses: true, check: false, guards: ['c7', 'g7'] },
      'i08l1-08': { right: 'a', wins: true, loses: false, check: false, guards: [] },
      'i08-c01': { right: 'a', wins: false, loses: true, check: true, guards: ['c7'] },
      'i08-c03': { right: 'a', wins: true, loses: false, check: false, guards: [] },
    });
    // the check of i08-c01 is answered by the capture
    expect(legalMoves(after(positionOf(byId('i08-c01')), 'e2-e6')).map(keyOf)).toContain('c7-e6');
  }, 120_000);
  it('about a move: the right one keeps everything 6 plies deep and does what the question asks; each wrong one loses a piece at once', () => {
    for (const e of choices.filter((x) => x.options.some((o) => o.move))) {
      const p = positionOf(e),
        right = e.options.find((o) => o.correct)!.move!;
      for (const depth of [4, 6]) expect(keeps(p, right, depth), `${e.id} ${right} ${depth}`).toBe(true);
      if (right === 'c3-c4') expect(legalMoves({ ...after(p, right), turn: 'red' }).map(keyOf), e.id).toEqual(expect.arrayContaining(['c2-d4', 'c2-b4']));
      else if (right === 'b2-c2') {
        // the Cannon leaves the file: the Chariot step that was wrong before is now sound
        const q = { ...after(p, right), turn: 'red' as const };
        for (const depth of [4, 6]) expect([keeps(p, 'a0-b0', depth), keeps(q, 'a0-b0', depth)], e.id).toEqual([false, true]);
      } else expect(legalMoves({ ...after(p, right), turn: 'red' }).filter((m) => squareName(m.from) === 'd1' && squareName(m.to)[0] === 'd' && m.to > m.from).length, e.id).toBeGreaterThanOrEqual(5);
      for (const o of e.options.filter((x) => !x.correct)) expect(searchAtLeast(after(p, o.move!), 2, { depth: 3 }).value, `${e.id} ${o.move}`).toBe(true);
    }
  }, 120_000);
});

describe('i08 tasks beyond the table rule', () => {
  it('i08l1-04: the two Cannons attack exactly the central Soldier and the Horse on its home point, both guarded', () => {
    const p = positionOf(byId('i08l1-04'));
    expect([...new Set(legalMoves(p).filter((m) => p.board[m.to]).map((m) => squareName(m.to)))].sort()).toEqual(['b9', 'e6']);
    expect([guards(black(p), 'b9'), guards(black(p), 'e6')]).toEqual([['a9'], ['g7']]);
  });
  it('i08l4-08: the Cannon step opened a line between two Chariots', () => {
    const p = positionOf(byId('i08l4-08'));
    expect(legalMoves(black(p)).map(keyOf)).toContain('h9-h4');
    expect(legalMoves(p).map(keyOf)).toContain('h4-h9');
  });
});
