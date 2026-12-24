# Unit i08: plan (S3.7.a)

Unit i08 "Central Cannon plans as Red", built on 2026-12-24. This document fixes positions, answers and proofs of the new parts: the lessons `i08l1`, `i08l2` and
`i08l4` and the check pool `i08-check`. The pilot lesson `i08l3` and the task `i08-g1` (S2.15, `reviewed`) are unchanged. The wording is in `src/i18n/messages.ts`. The decisions are in DECISIONS D21.

| Part | File |
| --- | --- |
| The items as data, the rule of the tables, their drafts with text keys | `scripts/i08-items.ts` (`scripts/i08-queue.ts` runs them in parallel and remembers the answers) |
| Proof of this plan and the longer search | `scripts/generate-i08.ts` |
| Writer of the content files | `scripts/build-i08.ts` |
| Proofs of the built unit | `src/content/pilot-i08-unit.test.ts`, `pilot-i08-lessons.test.ts`, `pilot-i08-pool.test.ts`, `pilot-i08-texts.test.ts`, `i08-test-lib.ts`; the pilot: `pilot-i08.test.ts` |

```
npx tsx scripts/generate-i08.ts plan [ids] [--fresh]   # every table (about 1 minute for all with --fresh; else answers kept in ui-check-output/i08/cache are used)
npx tsx scripts/generate-i08.ts deep [ids]             # every accepted move 8 plies deep (about 7 minutes for all with 12 processes)
npx tsx scripts/verify-lines.ts i08                    # the lines
npx tsx scripts/verify-practical.ts i08 --runs 20      # the task i08-g1 (unchanged)
```

## 1. Summary

- **Lessons:** four, Red only (02 i08). New: 7 cards and 16 practice items (5 · 5 · 6). With the pilot the unit has 9 cards and 22 practice items.
- **Check pool:** 16 items, 4 per lesson: 8 decisions, 4 lines, 4 choices. Two forms of 6 own + 2 earlier items.
- **Deviations:** every new line has two Black replies at its first Black move, so more than the required half of the line items show a deviation.
- **Positions:** every position is a sequence of moves from the start position. None repeats a position of another pool. One card (`i08l1-01`, the position after `h2-e2 h9-g7`) shows the position of the notation exercise `b01l4-06`.

## 2. The rule of a table

An opening position has 33 to 49 legal moves and many of them are playable. The prompt says what is graded ("bring out a Horse or a Chariot, or follow another sound plan"), and the table follows it:

1. **error**: the move fails the guard of the level, or a wanted move or a capture loses a Soldier or more and does not win it back by the eighth ply. Refused by hand with a reason: `capture` (C5+4 on a guarded Soldier, `i08.m2`), `hangs` (a natural move that
   leaves a piece that Black takes at once; `i08.m1` where it is the tempting move), `loses` (another capture or check), `later` (nothing falls at once, but Red is a Soldier down after 8 plies).
2. **target**: the move does what the prompt asks (an engine predicate) and is less than a Soldier down after 4 and after 6 plies, or at least after 8.
3. **sound**: a known plan that keeps the same balance where the prompt allows other plans: C8=7, R2+6, R2+4, P7+1, P3+1 (extends D14), or a capture that wins a Soldier.
4. **dubious**: everything else that is safe. It does not do what the prompt asks: no heart, try again.

In every table at most a third of the moves that are no errors are accepted. In `i08l4-08`, where the task is to find a safe move, at most a third of the legal moves are. No position contains a move that wins 2 points.
Every accepted move was also searched **8 plies** deep, and none is a Soldier down there.

## 3. Lessons

Moves are in ICCS squares. Learners see the traditional notation. "after …" is a later position of a line.

| Item | Type | Moves from the start position | Accepted (`s` = known plan) or options | Refused by hand |
| --- | --- | --- | --- | --- |
| i08l1-01 | learn | h2-e2 h9-g7 |  |  |
| i08l1-02 | learn | h2-e2 b9-c7 g3-g4 c6-c5 |  |  |
| i08l1-03 | learn | h2-e2 h9-g7 h0-g2 b9-c7 e2-e6 g7-e6 |  |  |
| i08l1-04 | select-squares G2 | h2-e2 h9-g7 g3-g4 i9-h9 |  |  |
| i08l1-05 | choice G2 | h2-e2 h9-g7 c3-c4 b9-c7 | a (right) · b i08.m2 · c i08.m3 |  |
| i08l1-06 | decision G1 tactic | h2-e2 h9-i7 h0-g2 i6-i5 | e2-e6 |  |
| i08l1-07 | decision G1 | h2-e2 h9-g7 h0-g2 b9-c7 g3-g4 g9-e7 | b0-c2 i0-h0 i0-i1 i0-i2 b2-c2 (s) c3-c4 (s) | e2-e6 capture |
| i08l1-08 | choice G0 tactic | h2-e2 c6-c5 h0-g2 h7-i7 | a (right) · b i08.m1 · c i08.m3 |  |
| i08l2-01 | learn | h2-e2 h9-g7 h0-g2 i9-h9 i0-h0 b9-c7 |  |  |
| i08l2-02 | learn | h2-e2 b9-c7 h0-g2 h9-g7 b0-c2 c6-c5 |  |  |
| i08l2-03 | line G2 | h2-e2 h9-g7 h0-g2 i9-h9 c3-c4 c9-e7 | b0-c2 i0-h0 i0-i1 i0-i2 b2-c2 (s) g3-g4 (s) | a0-a1 hangs, e2-e6 capture |
|  |  |  | after i0-h0 b9-c7: b0-c2 h0-h4 (s) h0-h6 (s) b2-c2 (s) g3-g4 (s) | a0-a1 hangs, h0-h7 loses, e2-e6 capture |
|  |  |  | after i0-h0 g6-g5: b0-c2 h0-h4 (s) h0-h6 (s) b2-c2 (s) g3-g4 (s) | a0-a1 hangs, h0-h7 loses, e2-e6 capture |
| i08l2-04 | line G2 | h2-e2 h9-g7 h0-g2 i9-h9 i0-h0 b9-c7 b0-c2 g6-g5 | a0-a1 a0-a2 | a0-b0 hangs, h0-h7 loses, e2-e6 capture |
|  |  |  | after a0-a1 c9-e7: a1-d1 a1-f1 | h0-h7 loses, e2-e6 capture |
|  |  |  | after a0-a1 f9-e8: a1-d1 a1-f1 | h0-h7 loses, e2-e6 capture |
| i08l2-05 | decision G1 | h2-e2 h9-g7 h0-g2 i9-h9 i0-h0 b9-c7 b2-c2 c6-c5 h0-h6 c9-e7 | a0-a1 a0-a2 b0-a2 c3-c4 (s) g3-g4 (s) h6-i6 (s) h6-g6 (s) | c2-c5 loses, e2-e6 capture, h6-h7 loses |
| i08l2-06 | line G1 | h2-e2 h9-g7 b0-c2 b9-c7 g3-g4 c9-e7 | a0-a1 a0-a2 h0-g2 i0-i1 i0-i2 c3-c4 (s) | a0-b0 hangs, e2-e6 capture |
|  |  |  | after h0-g2 i9-h9: a0-a1 a0-a2 i0-h0 i0-i1 i0-i2 c3-c4 (s) | a0-b0 hangs, e2-e6 capture |
|  |  |  | after h0-g2 c6-c5: i0-h0 i0-i1 i0-i2 | a0-b0 hangs, a0-a1 later, a0-a2 later, e2-e6 capture, c3-c4 hangs |
| i08l2-07 | decision G0 critical | h2-e2 h9-g7 h0-g2 i9-h9 i0-h0 g6-g5 b0-c2 b9-c7 c3-c4 f9-e8 | a0-a1 a0-a2 h0-h4 (s) h0-h6 (s) g3-g4 (s) | a0-b0 hangs, h0-h7 loses, e2-e6 capture |
| i08l4-01 | learn | h2-e2 h9-g7 h0-g2 i9-h9 i0-h0 b9-c7 b0-c2 f9-e8 |  |  |
| i08l4-02 | learn | h2-e2 h9-g7 h0-g2 i9-h9 i0-h0 b9-c7 c3-c4 g6-g5 b0-c2 c9-e7 |  |  |
| i08l4-03 | choice G2 | h2-e2 h9-g7 h0-g2 i9-h9 i0-h0 b9-c7 b0-c2 g6-g5 h0-h6 c9-e7 | c3-c4 (right) · e2-e6 i08.m3 · a0-b0 i08.m1 |  |
| i08l4-04 | choice G2 | h2-e2 h9-g7 h0-g2 i9-h9 i0-h0 b9-c7 b0-c2 g6-g5 a0-a1 c9-e7 | a1-d1 (right) · e2-e6 i08.m3 · a1-b1 i08.m1 |  |
| i08l4-05 | decision G1 | h2-e2 h9-g7 h0-g2 i9-h9 i0-h0 b9-c7 c3-c4 g6-g5 b0-c2 c9-e7 a0-a1 f9-e8 | a1-d1 a1-f1 | h0-h7 loses, a1-b1 hangs, e2-e6 capture |
| i08l4-06 | decision G1 | h2-e2 h9-g7 h0-g2 i9-h9 i0-h0 b9-c7 b0-c2 g6-g5 a0-a1 g9-e7 a1-d1 f9-e8 | c3-c4 | h0-h7 loses, d1-d9 loses, e2-e6 capture, g3-g4 hangs |
| i08l4-07 | line G1 | h2-e2 h9-g7 h0-g2 i9-h9 i0-h0 b9-c7 b0-c2 g6-g5 a0-a1 d9-e8 | a1-d1 a1-f1 | h0-h7 loses, a1-b1 hangs, e2-e6 capture |
|  |  |  | after a1-d1 c9-e7: c3-c4 | h0-h7 loses, d1-d9 loses, e2-e6 capture, g3-g4 hangs |
|  |  |  | after a1-d1 h7-h5: c3-c4 | h0-h5 loses, d1-d9 loses, e2-e6 capture, g3-g4 hangs |
| i08l4-08 | decision G0 critical tactic | h2-e2 h9-g7 h0-g2 i9-h9 i0-h0 b9-c7 b0-c2 g6-g5 h0-h4 f9-e8 a0-a1 g9-e7 a1-d1 h7-i7 | d1-h1 d1-d4 h4-f4 h4-d4 h4-c4 h4-b4 h4-h9 h4-h2 h4-h1 | d1-d9 loses, e2-e6 capture, c3-c4 hangs, g3-g4 hangs, h4-e4 later, h4-a4 later, h4-h0 hangs |

## 4. Check pool

G0, no hints. `objective` is the lesson (c01–c04 `i08l1`, c05–c08 `i08l2`, c09–c12 `i08l3`, c13–c16 `i08l4`). Critical: `i08-c07`, `i08-c11`, `i08-c12` (a natural move loses a piece).

| Item | Type | Moves from the start position | Accepted (`s` = known plan) or options | Refused by hand |
| --- | --- | --- | --- | --- |
| i08-c01 | choice G0 | h2-e2 b9-c7 b0-c2 c9-e7 | a (right) · b i08.m2 · c i08.m3 · d i08.m1 |  |
| i08-c02 | decision G0 | h2-e2 h9-g7 g3-g4 b9-c7 | b0-c2 h0-g2 i0-i1 i0-i2 b2-c2 (s) c3-c4 (s) | e2-e6 capture |
| i08-c03 | choice G0 tactic | h2-e2 b9-a7 h0-g2 h7-h5 | a (right) · b i08.m1 · c i08.m3 |  |
| i08-c04 | decision G0 tactic | h2-e2 g6-g5 b0-c2 h7-h5 | e2-e6 |  |
| i08-c05 | line G0 | h2-e2 b9-c7 h0-g2 h9-g7 i0-h0 i9-h9 g3-g4 c6-c5 | b0-c2 h0-h4 (s) h0-h6 (s) b2-c2 (s) c3-c4 (s) | h0-h7 loses, e2-e6 capture |
|  |  |  | after b0-c2 g9-e7: a0-a1 h0-h4 (s) h0-h6 (s) c3-c4 (s) | a0-a2 later, h0-h7 loses, e2-e6 capture |
|  |  |  | after b0-c2 c9-e7: a0-a1 h0-h4 (s) h0-h6 (s) c3-c4 (s) | a0-a2 later, h0-h7 loses, e2-e6 capture |
| i08-c06 | line G0 | h2-e2 h9-g7 b0-c2 i9-h9 | h0-g2 c3-c4 (s) g3-g4 (s) | a0-b0 hangs, a0-a1 later, a0-a2 later, i0-i1 later, i0-i2 later, e2-e6 capture |
|  |  |  | after h0-g2 b9-c7: a0-a1 a0-a2 i0-h0 i0-i1 i0-i2 c3-c4 (s) g3-g4 (s) | a0-b0 hangs, e2-e6 capture |
|  |  |  | after h0-g2 g6-g5: i0-h0 i0-i1 i0-i2 c3-c4 (s) | a0-b0 hangs, a0-a1 later, a0-a2 later, e2-e6 capture, g3-g4 hangs |
| i08-c07 | decision G0 critical | h2-e2 h9-g7 h0-g2 i9-h9 i0-h0 b9-c7 b0-c2 h7-h3 | a0-a1 a0-a2 c3-c4 (s) | h0-h3 loses, e2-e6 capture, g3-g4 hangs |
| i08-c08 | decision G0 | h2-e2 h9-g7 h0-g2 i9-h9 i0-h0 b9-c7 b2-c2 c6-c5 h0-h4 g9-e7 | a0-a1 a0-a2 b0-a2 c3-c4 (s) g3-g4 (s) | c2-c5 loses, e2-e6 capture, h4-h7 loses |
| i08-c09 | line G0 | h2-e2 h7-e7 h0-g2 b9-c7 | b0-c2 i0-h0 i0-i1 i0-i2 b2-c2 (s) c3-c4 (s) g3-g4 (s) | e2-e6 capture |
|  |  |  | after i0-h0 h9-g7: b0-c2 h0-h4 (s) h0-h6 (s) b2-c2 (s) c3-c4 (s) g3-g4 (s) | e2-e6 capture |
|  |  |  | after i0-h0 a9-a8: b0-c2 h0-h4 (s) h0-h6 (s) b2-c2 (s) c3-c4 (s) g3-g4 (s) | h0-h9 loses, e2-e6 capture |
| i08-c10 | line G0 | h2-e2 b7-e7 b0-c2 h9-g7 g3-g4 b9-c7 | a0-b0 a0-a1 a0-a2 h0-g2 i0-i1 i0-i2 c3-c4 (s) | e2-e6 capture |
|  |  |  | after h0-g2 a9-b9: i0-h0 | a0-b0 later, a0-a1 later, a0-a2 later, i0-i1 later, i0-i2 later, e2-e6 capture, c3-c4 later |
|  |  |  | after h0-g2 i9-h9: a0-b0 a0-a1 a0-a2 i0-h0 i0-i1 i0-i2 c3-c4 (s) | e2-e6 capture |
| i08-c11 | decision G0 critical | h2-e2 h7-e7 h0-g2 b7-b3 g3-g4 b9-c7 i0-h0 c6-c5 | b0-c2 h0-h4 (s) h0-h6 (s) b2-c2 (s) c3-c4 (s) | a0-a1 hangs, h0-h9 loses, e2-e6 capture |
| i08-c12 | decision G0 critical | h2-e2 b7-e7 h0-g2 b9-c7 i0-h0 a9-b9 b0-c2 h9-g7 | a0-b0 a0-a1 a0-a2 h0-h4 (s) h0-h6 (s) c3-c4 (s) g3-g4 (s) | h0-h7 loses, e2-e6 capture |
| i08-c13 | choice G0 | h2-e2 h9-g7 h0-g2 i9-h9 i0-h0 b9-c7 g3-g4 c6-c5 b0-a2 g9-e7 | b2-c2 (right) · e2-e6 i08.m3 · a0-b0 i08.m1 |  |
| i08-c14 | choice G0 | h2-e2 h9-g7 h0-g2 b9-c7 b0-c2 i9-i8 a0-a1 i8-f8 c3-c4 c9-e7 | a1-d1 (right) · e2-e6 i08.m3 · a1-f1 i08.m1 |  |
| i08-c15 | decision G0 | h2-e2 h9-g7 h0-g2 b9-c7 b0-c2 c6-c5 i0-i1 c9-e7 | g3-g4 | e2-e6 capture, c3-c4 hangs |
| i08-c16 | decision G0 | h2-e2 b7-e7 h0-g2 b9-c7 b0-c2 h9-g7 a0-a1 i9-i8 | a1-d1 a1-f1 | e2-e6 capture |

## 5. Misconceptions

| Id | Idea | Card | Where it is answered |
| --- | --- | --- | --- |
| `i08.m1` | The opening is a fixed sequence | `i08l2-02` | moves that are normal elsewhere and lose a piece here (R9=8, R9+1), and options that follow a rule instead of the board |
| `i08.m2` | Always take the central Soldier at once | `i08l1-03` | C5+4 in every table where a Horse can take back. In `i08l1-06`, `i08l1-08`, `i08-c03` and `i08-c04` no Horse can, and the capture is right |
| `i08.m3` | The Cannon alone makes an attack | `i08l4-01` | options that count on the check or on the Cannon alone |

## 6. Texts

The texts were written by Codex from fact sheets. `pilot-i08-texts.test.ts` lists every move that a text names as part of a line on the board, in both languages, and searches the lines: suggested continuations hold, and the reply to a tempting move wins at least a Soldier.
Hints and common errors never name a right move.
