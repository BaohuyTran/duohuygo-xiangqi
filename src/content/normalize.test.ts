import { describe, expect, it } from 'vitest';
import { parseFen, positionFromPieces, toFen } from '../engine';
import { positionOf } from '../lessons/answers';
import { puzzles } from '../puzzles/catalog';
import { startPosition } from '../puzzles/logic';
import { allUnits } from './index';
import { retiredLegacyUnits } from './retired-legacy';
import { duplicateGroups, mirrorFiles, normalKey, swapColours, variants } from './normalize';

// The legacy Basic units u1–u4 were retired in REL-1 (S3.4.c); the corpus checks below still cover their frozen copies.
const shippedLegacy = [...retiredLegacyUnits, ...allUnits.filter((u) => /^u\d+$/.test(u.id))];
const everyUnit = [...retiredLegacyUnits, ...allUnits];

// A lopsided position so every transformation gives a different placement.
const base = positionFromPieces({ e0: 'K', a0: 'R', c3: 'P', h2: 'C', d9: 'k', b7: 'n', g6: 'p' });
const fen = (pos: Parameters<typeof toFen>[0]) => toFen(pos);

describe('normalize', () => {
  it('mirrors files a <-> i and keeps ranks, colours and the side to move', () => {
    const m = mirrorFiles(base);
    expect(fen(m)).toBe(fen(positionFromPieces({ e0: 'K', i0: 'R', g3: 'P', b2: 'C', f9: 'k', h7: 'n', c6: 'p' })));
    expect(fen(mirrorFiles(m))).toBe(fen(base));
  });

  it('swaps colours: ranks flipped, colours and side to move exchanged', () => {
    const s = swapColours(base);
    expect(fen(s)).toBe(fen(positionFromPieces({ e9: 'k', a9: 'r', c6: 'p', h7: 'c', d0: 'K', b2: 'N', g3: 'P' }, 'black')));
    expect(fen(swapColours(s))).toBe(fen(base));
  });

  it('gives the four variants one normal form, and a different one to other positions', () => {
    const keys = variants(base).map(normalKey);
    expect(new Set(keys).size).toBe(1);
    expect(new Set(variants(base).map(fen)).size).toBe(4);
    // Same pieces, other side to move: a different position.
    expect(normalKey({ ...base, turn: 'black' })).not.toBe(normalKey(base));
    // One piece moved: different.
    expect(normalKey(positionFromPieces({ e0: 'K', a1: 'R', c3: 'P', h2: 'C', d9: 'k', b7: 'n', g6: 'p' }))).not.toBe(normalKey(base));
    // Move counters do not matter.
    expect(normalKey({ ...base, halfmoveClock: 7, fullmoveNumber: 12 })).toBe(normalKey(base));
  });

  it('groups duplicate positions in input order', () => {
    const entries = [
      { ref: 'a', position: base },
      { ref: 'b', position: parseFen('4k4/9/9/9/9/9/9/9/9/4K4 w') },
      { ref: 'c', position: swapColours(mirrorFiles(base)) },
      { ref: 'd', position: mirrorFiles(base) },
    ];
    expect(duplicateGroups(entries)).toEqual([['a', 'c', 'd']]);
  });

  // 05-migration.md §9 command 4: over the 195 lesson positions and 60 puzzles, 7 groups, each a learn card
  // showing the position of the item after it; no lesson position equals a puzzle.
  it('reproduces the 7 duplicate groups of the shipped lessons and puzzles', () => {
    const entries = [
      ...shippedLegacy.flatMap((u) => u.lessons.flatMap((l) => l.exercises.map((e, i) => ({ ref: `${l.id}#${i}`, position: positionOf(e) })))),
      ...puzzles.map((p) => ({ ref: p.id, position: startPosition(p) })),
    ];
    expect(entries).toHaveLength(255);
    expect(duplicateGroups(entries)).toEqual([
      ['u1l1#0', 'u1l1#1'],
      ['u1l1#2', 'u1l1#3'],
      ['u9l3#0', 'u9l3#1'],
      ['u11l2#0', 'u11l2#1'],
      ['u11l3#0', 'u11l3#1'],
      ['u13l1#0', 'u13l1#1'],
      ['u15l3#0', 'u15l3#1'],
    ]);
  });

  // New-course items (REL-P pilot b09, S2.14) against every loaded lesson position and puzzle. The only duplicate is
  // intended: the practical task b09-g1 starts from the initial position (02 b09: "play from the start position"),
  // which the legacy learn cards u1l1#0/#1 also show. The lesson positions themselves are all distinct.
  it('new-course positions duplicate nothing except the initial position (b09-g1, i08-g1, the b01 setup cards) and reused legacy items', () => {
    const entries = [
      ...everyUnit.flatMap((u) => u.lessons.flatMap((l) => l.exercises.map((e, i) => ({ ref: e.id ?? `${l.id}#${i}`, position: positionOf(e) })))),
      ...puzzles.map((p) => ({ ref: p.id, position: startPosition(p) })),
    ];
    // 264 + the 8 items of the i08 pilot (S2.15).
    // + the 18 lesson items of the a03 pilot (S2.16; its assessment pools are checked by the pool validator's corpus).
    // + the 7 items of the a07 pilot (S2.17: a07l4 and a07-g1; positions from distinct seeded games, no duplicates).
    // + the 33 items of unit b01 (S3.1.a: 4 lessons, 12 learn cards + 21 practice items).
    // + the 25 items of unit b02 (S3.1.b: 3 lessons, 9 learn cards + 16 practice items).
    // + the 22 items of unit b03 (S3.1.c: 3 lessons, 6 learn cards + 16 practice items).
    // + the 23 items of unit b04 (S3.1.d: 3 lessons, 7 learn cards + 16 practice items).
    // + the 26 items of unit b05 (S3.2.a: 3 lessons, 8 learn cards + 18 practice items).
    // + the 24 items of unit b06 (S3.2.b: 3 lessons, 8 learn cards + 16 practice items).
    // + the 23 items of unit b07 (S3.2.c: 3 lessons, 7 learn cards + 16 practice items; no legacy reuse, 05 DV3).
    // + the 22 items of unit b08 (S3.3.a: 3 lessons, 6 learn cards + 15 practice items + the task b08-g1).
    // + the 21 new items of unit b09 (S3.3.b: b09l1, b09l2, b09l4: 6 learn cards + 15 practice items; b09l3 + b09-g1 are the pilot).
    // + the 29 items of unit b10 (S3.3.c: 4 lessons, 5 learn cards + 20 practice items + the tasks b10-g1–g4).
    // + the 19 items of unit i01 (S3.5.a: 3 lessons, 3 learn cards + 15 practice items + the task i01-g1; positions from distinct seeded games).
    // + the 25 items of unit i02 (S3.5.b: 3 lessons, 4 learn cards + 21 practice items; the u9l1 items it reuses are the 4 intended pairs below, the unit pool item and the derived items differ).
    // + the 28 items of unit i03 (S3.5.c: 3 lessons, 6 learn cards + 22 practice items; the u11l1 and u9l2 items it reuses are the 7 intended pairs below, the unit pool items and the derived items differ).
    // + the 31 items of unit i04 (S3.5.d: 4 lessons, 7 learn cards + 24 practice items; the u10l1 items it reuses are 3 intended pairs below, the u11l2 card and
    //   exercise join the legacy group of u11l2#0 / #1 (the card shows the exercise's position), the unit pool items differ).
    // + the 35 items of unit i05 (S3.6.a: 4 lessons, 6 learn cards + 29 practice items; the 18 items of u7l1–u7l3 it reuses are intended pairs below).
    // + the 40 items of unit i06 (S3.6.b: 5 lessons, 7 learn cards + 33 practice items; the 20 lesson items of u8l1–u8l4 it reuses are intended pairs below, u8l3#3 / #4 are in the unit pool).
    // + the 33 items of unit i07 (S3.6.c: 4 lessons, 7 learn cards + 26 practice items with the task i07-g1; the cards u9l3#0 and u11l3#0 it reuses join the legacy groups
    //   with their exercises, the two repaired exercises and the unit pool items differ).
    // + the 23 new items of unit i08 (S3.7.a: i08l1, i08l2, i08l4: 7 learn cards + 16 practice items; i08l3 + i08-g1 are the pilot).
    // + the 29 items of unit i09 (S3.7.b: 4 lessons, 8 learn cards + 20 practice items + the task i09-g1).
    // + the 35 items of unit i10 (S3.7.c: 4 lessons, 9 learn cards + 25 practice items + the task i10-g1; every position is its own).
    // + the 30 items of unit i11 (S3.7.d: 4 lessons, 8 learn cards + 20 practice items + the tasks i11-g1 and i11-g2; every position is its own).
    expect(entries).toHaveLength(873);
    const isNew = (ref: string) => /^[biaem]\d\d/.test(ref);
    // i08-g1 (S2.15, `line` → `play` from the initial position) joins the same intended group.
    // b01 (S3.1.a) adds three intended learn cards of the initial position: b01l1-01 and b01l2-01 reuse u1l1#1 and
    // u1l1#0 (05 §4: the river and the setup), b01l2-02 shows the same setup from Black's side (02 b01: both colours).
    // b10 (S3.3.c) adds three more: the training-result card b10l1-01, the full game b10-g1 and the review b10-g4 (an
    // authored game from the start); its card b10l2-01 shows the position of the guided game b10l2-03 that follows it.
    // b01l1-03 / b01l1-04 reuse the palace learn card and its exercise u1l1#2 / u1l1#3 (a learn card showing the next
    // item's position, as in the legacy lesson). Every other b01 position is its own.
    // b02 (S3.1.b: u1l2, u1l3, u4l1#0/#1), b03 (S3.1.c: u2l1#0–#2, u2l2), b04 (S3.1.d: u3l1, u3l2 without the POS
    // and mate items), b05 (S3.2.a: u4l1#2–#5, u4l2, u3l1#5, u3l2#4) and b06 (S3.2.b: u2l1#3, 05 DV2) reuse 13 + 8 + 7 +
    // 12 + 1 legacy positions unchanged
    // (05 §4): each is a pair of the legacy item and the new item whose `source.legacyRef` names it, and nothing else
    // (T2: the reused position is the legacy one).
    const legacyRefs = new Map(everyUnit.flatMap((u) => u.lessons.flatMap((l) => l.exercises)).filter((e) => e.id && e.source?.legacyRef).map((e) => [e.id!, e.source!.legacyRef!]));
    const groups = duplicateGroups(entries).filter((g) => g.some(isNew));
    // The group lists entries in load order: i03 loads before u11 (track rank, then file name), so the new item may come first.
    const newIn = (g: string[]) => g.find(isNew)!;
    const reusePair = (g: string[]) => g.length === 2 && g.filter(isNew).length === 1 && /^(b0[2-6]|i02l1|i03l[12]|i04l2|i05l[123]|i06l[1-4])/.test(newIn(g)) && legacyRefs.get(newIn(g)) === g.find((r) => !isNew(r));
    expect(groups.filter(reusePair).map(newIn).sort()).toEqual([
      'b02l1-01', 'b02l1-02', 'b02l1-03', 'b02l1-04', 'b02l1-05', 'b02l1-06', 'b02l2-01', 'b02l2-02', 'b02l3-01',
      'b02l3-02', 'b02l3-04', 'b02l3-05', 'b02l3-06', 'b03l1-01', 'b03l1-03', 'b03l1-05', 'b03l2-01', 'b03l2-02',
      'b03l2-04', 'b03l2-06', 'b03l3-02', 'b04l1-01', 'b04l1-02', 'b04l1-04', 'b04l1-06', 'b04l2-01', 'b04l2-02',
      'b04l2-04', 'b05l1-01', 'b05l1-04', 'b05l1-05', 'b05l1-06', 'b05l2-01', 'b05l2-03', 'b05l2-04', 'b05l2-05',
      'b05l2-06', 'b05l2-07', 'b05l2-08', 'b05l3-01', 'b06l2-06', 'i02l1-01', 'i02l1-02', 'i02l1-03', 'i02l1-06',
      'i03l1-01', 'i03l1-03', 'i03l1-04', 'i03l2-01', 'i03l2-04', 'i03l2-05', 'i03l2-07', 'i04l2-01', 'i04l2-04', 'i04l2-05',
      'i05l1-01', 'i05l1-03', 'i05l1-04', 'i05l1-05', 'i05l1-06', 'i05l1-07', 'i05l2-01', 'i05l2-02', 'i05l2-03', 'i05l2-04', 'i05l2-05', 'i05l2-06',
      'i05l3-01', 'i05l3-02', 'i05l3-03', 'i05l3-04', 'i05l3-05', 'i05l3-06',
      'i06l1-01', 'i06l1-03', 'i06l1-04', 'i06l1-05', 'i06l1-06', 'i06l2-01', 'i06l2-02', 'i06l2-03', 'i06l2-04', 'i06l2-05',
      'i06l3-01', 'i06l3-02', 'i06l3-03', 'i06l3-04', 'i06l4-01', 'i06l4-02', 'i06l4-03', 'i06l4-04', 'i06l4-05', 'i06l4-06',
    ]);
    expect(groups.filter((g) => !reusePair(g))).toEqual([
      ['u1l1#0', 'u1l1#1', 'b01l1-01', 'b01l2-01', 'b01l2-02', 'b09-g1', 'b10l1-01', 'b10-g1', 'b10-g4', 'i08-g1'],
      ['u1l1#2', 'u1l1#3', 'b01l1-03', 'b01l1-04'],
      // i08l1-01 (S3.7.a) explains the position after 1. C2=5 H8+7, which b01l4-06 uses to practise notation
      ['b01l4-06', 'i08l1-01'],
      // i09 (S3.7.b) starts from common opening positions: b01l4-09 practises notation there, the card b09l3-01 and the full game b10-g2 begin there
      ['b01l4-09', 'i09l2-05'],
      ['b09l3-01', 'i09-g1'],
      ['b10l2-01', 'b10l2-03'],
      ['b10-g2', 'i09l2-03'],
      // i07 (S3.6.c) keeps the legacy cards u9l3#0 and u11l3#0, which show the position of the exercise after them
      ['u9l3#0', 'u9l3#1', 'i07l1-01'],
      // i04 (S3.5.d) keeps the legacy card u11l2#0, which shows the position of the exercise u11l2#1, as i04l2-02 / i04l2-07
      ['i04l2-02', 'i04l2-07', 'u11l2#0', 'u11l2#1'],
      ['i07l1-05', 'u11l3#0', 'u11l3#1'],
    ]);
  });
});
