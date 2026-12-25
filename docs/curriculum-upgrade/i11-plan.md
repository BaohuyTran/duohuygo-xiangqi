# Unit i11: plan (S3.7.d)

Unit i11 "From opening to middlegame", built on 2026-12-25, the last unit of the Intermediate level. This document fixes the positions, answers and proofs of the four lessons, the tasks `i11-g1` (Red) and `i11-g2` (Black) and the check pool `i11-check`.
The wording is in `src/i18n/messages.ts`. The decisions are in DECISIONS D24.

| Part | File |
| --- | --- |
| The items as data, the rule of the tables, their drafts with text keys | `scripts/i11-items.ts` (`scripts/i11-queue.ts` runs the searches in parallel and remembers the answers) |
| Proof of this plan | `scripts/generate-i11.ts` |
| Writer of the content files | `scripts/build-i11.ts` |
| Proofs of the built unit | `src/content/pilot-i11-unit.test.ts`, `pilot-i11-lessons.test.ts`, `pilot-i11-pool.test.ts`, `pilot-i11-task.test.ts`, `pilot-i11-texts.test.ts`, with `i11-test-lib.ts` and the found lines in `i11-proofs.ts` |

```
npx tsx scripts/generate-i11.ts plan [ids] [--fresh]   # every table (minutes for all with --fresh; else answers kept in ui-check-output/i11/cache are used)
npx tsx scripts/generate-i11.ts try <goal> "<moves>"   # what the rule says about any position (goal: check, weak, second, third, plan)
npx tsx scripts/verify-lines.ts i11                    # the lines
npx tsx scripts/verify-practical.ts i11 --runs 20      # the tasks i11-g1 and i11-g2 (give each its own file to run them side by side)
```

## 1. Summary

- **Lessons:** four, both colours (02 i11), 8 cards and 22 practice items (5, 5, 6 and 6, the last two with the tasks `i11-g1` and `i11-g2`). Lessons 1 and 2 change sides; lesson 3 is Red, lesson 4 Black.
- **Check pool:** 16 items, 4 per lesson, 8 of them as Black: 10 decisions, 4 choices, 2 lines. Two forms of 6 own + 2 earlier items.
- **The checklist (exact):** both Chariots have left their corners, both Horses have left the back rank, and an Advisor stands in the middle of the palace or an Elephant in the centre. Lesson 1 asks "which move settles the last open point?".
- **A target** is an enemy piece. The learner chooses it: no prompt of a table names the piece, except the central Soldier in the line `i11l3-03`.
- **Positions:** every position is a sequence of moves from the start position. None is equal to a position of another unit or of a check pool, and no check item is near to any item of the course. Three starts are one piece away from an item of i08 or i09 (`i11-g1`, `i11-g2`, `i11l4-03`); there the other side is to move, or the older item is a card. Nothing is reused (02 i11).

## 2. The rule of a table

The prompt names one job, and the table follows it. The five jobs (`predicateOf` in `scripts/i11-items.ts`, asked again without that code by `ASK` in `i11-test-lib.ts`):

| Job | What the move does |
| --- | --- |
| `check` | settles an open point of the checklist: a Chariot leaves its corner, a Horse leaves the back rank, the General gets its cover |
| `weak` | attacks a Soldier that has no guard and was not attacked before |
| `second` | adds an attacker, so that at least two own pieces attack one enemy piece |
| `third` | the same with three |
| `plan` | brings a Chariot or Horse out from home, or does `second` (later moves of a line and the tasks) |

1. **error**: the move fails the guard of the level, or a wanted, forcing or tempting move is a Soldier or more down and has not won it back after 8 plies. Refused by hand with a reason: `hangs` (something falls at once), `loses` (a capture or check that loses more than it wins),
   `later` (nothing falls at once, but the learner is a Soldier down after 8 plies), `trade` (an even exchange that the prompt did not ask for).
2. **target**: the move does the job and is less than a Soldier down after 8 plies. Most are never a Soldier down; those that are at 4 or 6 plies and win it back are listed as `BACK` in `i11-proofs.ts`.
3. **sound** (only in the tasks): a known plan that keeps the same balance: for Red P7+1, P3+1, R2+4, R9=6, R9=4, A6+5, A4+5; for Black P3+1, E3+5, E7+5, A4+5, A6+5, H7+6, H3+4, C8=9, R1=4, R1=6.
4. **dubious**: everything else that is safe. It does not do what the prompt asks: no heart, try again.

In every table at most a third of the moves that are no errors are accepted, and every safe move that does the job is accepted. No position contains a move that wins 2 points. The replies of the opponent in the lines and in the trees of the tasks are sound and leave nothing to win.

The generator searches every accepted move 8 plies deep. The tests search all of them again at 4 and 6 plies, and at 8 plies those that are down in between (`BACK`). A refused move is proven by search; where the loss comes late, `LATE` holds the refuting reply.

## 3. Lessons

Moves are in ICCS squares. Learners see the traditional notation. "after …" is a later position of a line.

| Item | Type | Moves from the start position | Accepted (`s` = known plan) or options | Refused by hand |
| --- | --- | --- | --- | --- |
| i11l1-01 | learn | h2-e2 h9-g7 h0-g2 i9-h9 i0-h0 b9-c7 b0-c2 g6-g5 c3-c4 c9-e7 a0-a1 a9-a8 a1-f1 f9-e8 d0-e1 a6-a5 |  |  |
| i11l1-02 | learn | h2-e2 h9-g7 h0-g2 i9-h9 i0-h0 b9-c7 b0-c2 g6-g5 c3-c4 c9-e7 h0-h6 f9-e8 |  |  |
| i11l1-03 | choice G2 | h2-e2 h9-g7 h0-g2 h7-i7 i0-h0 i9-i8 a0-a1 b9-c7 a1-d1 c9-e7 f0-e1 g6-g5 | a (right) · b i11.m1 · c i11.m2 |  |
| i11l1-04 | choice G2 | h2-e2 h9-g7 h0-g2 i9-h9 i0-h0 b9-c7 b0-c2 g6-g5 a0-a1 c9-e7 a1-f1 a9-a8 c3-c4 | a (right) · b i11.m2 · c i11.m1 |  |
| i11l1-05 | decision G1 | h2-e2 h9-g7 h0-g2 h7-i7 f0-e1 c6-c5 i0-h0 f9-e8 b0-c2 c9-e7 g3-g4 b9-c7 | a0-a1 | a0-b0 hangs, a0-a2 later, e2-e6 loses |
| i11l1-06 | decision G1 | h2-e2 h9-g7 h0-g2 i9-h9 i0-h0 b9-c7 b0-c2 g6-g5 c3-c4 a9-a8 a0-a1 | c9-e7 d9-e8 f9-e8 g9-e7 | a8-b8 hangs |
| i11l1-07 | decision G0 | h2-e2 h9-g7 h0-g2 i9-h9 i0-h0 g6-g5 b0-c2 c9-e7 c3-c4 a9-a8 a0-a1 | b9-c7 b9-d8 | a8-d8 hangs, b9-a7 later |
| i11l2-01 | learn | h2-e2 h9-g7 f0-e1 h7-i7 h0-g2 d9-e8 c3-c4 i9-h9 b0-c2 b9-c7 |  |  |
| i11l2-02 | learn | h2-e2 h9-g7 h0-g2 i9-i8 g3-g4 i8-d8 b0-c2 d8-d5 |  |  |
| i11l2-03 | choice G2 | h2-e2 b9-c7 b0-c2 h9-g7 f0-e1 g6-g5 c3-c4 c9-e7 h0-g2 h7-h3 i0-h0 i9-h9 | a (right) · b i11.m1 · c i11.m3 |  |
| i11l2-04 | select-squares G2 | h2-e2 h9-g7 h0-g2 h7-i7 i0-h0 b9-c7 b0-c2 c6-c5 f0-e1 c9-e7 |  |  |
| i11l2-05 | decision G1 | h2-e2 h9-g7 c3-c4 b9-c7 f0-e1 c9-e7 b0-c2 f9-e8 h0-g2 g6-g5 | c2-d4 | c2-b4 hangs, e2-e6 loses, c4-c5 hangs |
| i11l2-06 | decision G1 | h2-e2 b7-e7 a0-a1 g6-g5 b2-b6 h9-g7 h0-g2 i9-h9 a1-d1 | h7-h3 | e7-e3 loses, g7-f5 hangs |
| i11l2-07 | decision G0 | h2-e2 h7-e7 b0-c2 h9-g7 h0-g2 i9-h9 i0-h0 b9-c7 c3-c4 | b7-b3 | c6-c5 hangs, e7-e3 loses, h9-h4 hangs, h9-h3 hangs |
| i11l3-01 | learn | h2-e2 h9-g7 h0-g2 i9-h9 i0-h0 b9-c7 b0-c2 g6-g5 c3-c4 c9-e7 a0-a1 f9-e8 a1-d1 h7-i7 |  |  |
| i11l3-02 | learn | h2-e2 h9-g7 h0-g2 i9-h9 i0-h0 b9-c7 b0-c2 g6-g5 c3-c4 c9-e7 a0-a1 g7-f5 |  |  |
| i11l3-03 | line G2 | h2-e2 h9-g7 h0-g2 i9-h9 i0-h0 b9-c7 b0-c2 g6-g5 c3-c4 c9-e7 a0-a1 a9-a8 | h0-h6 b2-b6 c2-d4 | h0-h7 loses, e2-e6 loses |
|  |  |  | after h0-h6 g7-f5: b2-b6 | c2-d4 hangs, h6-e6 loses, h6-h7 loses |
|  |  |  | after h0-h6 b7-b3: c2-d4 | e2-e6 loses, h6-i6 loses, h6-e6 loses, h6-h7 loses |
|  |  |  | after b2-b6 a8-d8: h0-h6 | h0-h7 loses, c2-d4 hangs, e2-e6 loses, b6-e6 loses |
|  |  |  | after c2-d4 c6-c5: h0-h6 | h0-h7 loses, e2-e6 loses, d4-e6 loses |
| i11l3-04 | choice G2 | h2-e2 h9-g7 h0-g2 i9-h9 i0-h0 b9-c7 b0-c2 g6-g5 c3-c4 c9-e7 a0-a1 b7-b3 | c2-d4 (right) · h0-h6 i11.m2 · e2-e6 i11.m1 |  |
| i11l3-05 | decision G1 | h2-e2 h9-g7 h0-g2 i9-h9 i0-h0 b9-c7 b0-c2 g6-g5 c3-c4 c9-e7 a0-a1 h7-i7 | c2-d4 | h0-h6 hangs, b2-b6 hangs, e2-e6 loses |
| i11l3-06 | decision G1 | h2-e2 h9-g7 h0-g2 i9-h9 i0-h0 b9-c7 b0-c2 g6-g5 c3-c4 c9-e7 a0-a1 c6-c5 | h0-h6 | h0-h7 loses, c2-d4 hangs, e2-e6 loses |
| i11l3-07 | decision G0 | h2-e2 h9-g7 h0-g2 i9-h9 i0-h0 b9-c7 b0-c2 g6-g5 c3-c4 c9-e7 a0-a1 f9-e8 a1-d1 g7-f5 | b2-b6 c2-d4 | h0-h6 later, h0-h7 loses, d1-d6 hangs, d1-d9 loses, e2-e6 loses |
| i11l4-01 | learn | h2-e2 h9-g7 h0-g2 i9-h9 i0-h0 b9-c7 b0-c2 g6-g5 c3-c4 g7-f5 f0-e1 |  |  |
| i11l4-02 | learn | h2-e2 h9-g7 h0-g2 i9-h9 i0-h0 b9-c7 b0-c2 g6-g5 c3-c4 g7-f5 a3-a4 |  |  |
| i11l4-03 | line G2 | h2-e2 h9-g7 h0-g2 i9-h9 i0-h0 b9-c7 b0-c2 g6-g5 c3-c4 g7-f5 a0-a1 | b7-b3 h7-h3 | f5-e3 loses, g5-g4 hangs, h7-g7 hangs, h7-e7 hangs |
|  |  |  | after b7-b3 c2-b4: h7-h3 a9-a8 | f5-e3 loses, g5-g4 hangs, h7-g7 hangs, h7-e7 hangs, a9-b9 later, a9-a7 hangs |
|  |  |  | after h7-h3 b2-b6: a9-a8 a9-a7 | h3-e3 loses, f5-e3 loses, g5-g4 hangs, a9-b9 hangs |
| i11l4-04 | choice G2 | h2-e2 h9-g7 h0-g2 i9-h9 i0-h0 b9-c7 b0-c2 g6-g5 f0-e1 g7-f5 h0-h6 | b7-b3 (right) · h7-g7 i11.m2 · f5-e3 i11.m1 |  |
| i11l4-05 | decision G1 | h2-e2 h9-g7 h0-g2 i9-h9 i0-h0 b9-c7 b0-c2 g6-g5 c3-c4 g7-f5 b2-b6 | h7-h3 | f5-e3 loses, g5-g4 hangs, h7-g7 hangs, h7-e7 hangs |
| i11l4-06 | decision G1 | h2-e2 h9-g7 h0-g2 c6-c5 b0-c2 g9-e7 i0-h0 h7-i7 h0-h6 g6-g5 c3-c4 | b7-c7 | g7-h5 hangs, i7-i3 loses |
| i11l4-07 | decision G0 | h2-e2 h9-g7 b0-c2 i9-h9 h0-g2 f9-e8 i0-h0 g6-g5 b2-b6 g9-e7 c3-c4 b9-c7 h0-h6 g7-f5 a0-a1 | g5-g4 | f5-e3 loses, h7-g7 hangs |

## 4. The tasks i11-g1 and i11-g2

Kind `opening`, fallback F5, at most 8 moves, line share over 6 counted moves, R6 40 + R3 35 + R1 25, pass mark 75. R6 judges each move (`objective`: the job `plan`), R3 the last position (`plan`: at least two own pieces attack one enemy piece). Without R3 a game reaches at most
72 points, so a learner who only brings pieces out does not pass.

| Task | Start | First plan | Second plan |
| --- | --- | --- | --- |
| `i11-g1` (Red) | `h2-e2 h9-g7 h0-g2 i9-h9 i0-h0 b9-c7 b0-c2 c6-c5` | `a0-a1 a1-d1 d1-d6 b2-b6 d0-e1 c3-c4` | `a0-a1 g3-g4 g2-f4 d0-e1 h0-h4 e2-g2` |
| `i11-g2` (Black) | `h2-e2 h9-g7 h0-g2 i9-h9 i0-h0 b9-c7 b0-c2 g6-g5 f0-e1` | `g7-f5 h7-h3 a9-a8 c9-e7 a8-d8 d8-d3` | `c6-c5 c7-d5 a9-a8 c9-e7 a8-d8 b7-c7` |

| Item | Type | Moves from the start position | Accepted (`s` = known plan) or options | Refused by hand |
| --- | --- | --- | --- | --- |
| i11-g1 | play | h2-e2 h9-g7 h0-g2 i9-h9 i0-h0 b9-c7 b0-c2 c6-c5 | a0-a1 a0-a2 d0-e1 (s) f0-e1 (s) h0-h4 (s) c3-c4 (s) g3-g4 (s) | a0-b0 hangs, h0-h7 loses, e2-e6 loses |
|  |  |  | after a0-a1 c9-e7: d0-e1 (s) f0-e1 (s) h0-h4 (s) a1-d1 (s) a1-f1 (s) c3-c4 (s) g3-g4 (s) | h0-h7 loses, e2-e6 loses |
|  |  |  | after a0-a1 c9-e7 a1-d1 b7-a7: d0-e1 (s) f0-e1 (s) h0-h4 (s) d1-d6 | h0-h7 loses, d1-d9 loses, b2-b9 loses, e2-e6 loses, c3-c4 hangs, g3-g4 hangs |
|  |  |  | after a0-a1 c9-e7 a1-d1 b7-a7 d1-d6 f9-e8: d0-e1 (s) f0-e1 (s) h0-h4 (s) b2-a2 b2-b6 e2-d2 c3-c4 (s) | h0-h7 loses, b2-b9 loses, e2-e6 loses, g3-g4 hangs, d6-e6 loses, d6-a6 loses, d6-d9 loses |
|  |  |  | after a0-a1 c9-e7 a1-d1 b7-a7 d1-d6 f9-e8 b2-b6 a6-a5: d0-e1 (s) f0-e1 (s) h0-h4 (s) e2-d2 c3-c4 (s) g3-g4 (s) | h0-h7 loses, b6-b9 loses, d6-e6 loses, d6-d9 loses |
|  |  |  | after a0-a1 c9-e7 a1-d1 b7-a7 d1-d6 f9-e8 b2-b6 a6-a5 d0-e1 a9-a8: h0-h4 (s) e2-d2 c3-c4 (s) g3-g4 (s) | h0-h7 loses, b6-b9 loses, d6-e6 loses, d6-d9 loses |
|  |  |  | after a0-a1 c9-e7 a1-d1 b7-a7 d1-d6 f9-e8 b2-b6 a6-a5 d0-e1 i6-i5: h0-h4 (s) e2-d2 c3-c4 (s) g3-g4 (s) | h0-h7 loses, b6-b9 loses, d6-e6 loses, d6-d9 loses |
|  |  |  | after a0-a1 c9-e7 g3-g4 f9-e8: h0-h4 (s) a1-f1 (s) g2-f4 c3-c4 (s) | d0-e1 later, f0-e1 later, h0-h7 loses, a1-d1 later, e2-e6 loses |
|  |  |  | after a0-a1 c9-e7 g3-g4 f9-e8 g2-f4 b7-a7: d0-e1 (s) h0-h4 (s) h0-h6 b2-b6 e2-g2 c3-c4 (s) | f0-e1 later, h0-h7 loses, a1-d1 later, a1-f1 later, b2-b9 loses, e2-e6 loses, f4-e6 loses, g4-g5 hangs |
|  |  |  | after a0-a1 c9-e7 g3-g4 f9-e8 g2-f4 b7-a7 d0-e1 g6-g5: h0-h4 (s) | h0-h5 hangs, h0-h6 later, h0-h7 loses, a1-d1 hangs, b2-b5 hangs, b2-b9 loses, e2-g2 later, e2-e6 loses, c3-c4 hangs, f4-e6 loses |
|  |  |  | after a0-a1 c9-e7 g3-g4 f9-e8 g2-f4 b7-a7 d0-e1 g6-g5 h0-h4 a9-a8: a1-d1 (s) e2-g2 | b2-b5 hangs, b2-b9 loses, e2-h2 hangs, e2-e6 loses, c3-c4 hangs, f4-e6 loses, h4-h5 hangs, h4-h6 later, h4-h7 loses |
|  |  |  | after a0-a1 c9-e7 g3-g4 f9-e8 g2-f4 b7-a7 d0-e1 g6-g5 h0-h4 a9-c9: a1-d1 (s) e2-g2 | b2-b5 hangs, e2-h2 hangs, e2-e6 loses, c3-c4 hangs, f4-e6 loses, h4-h5 hangs, h4-h6 later, h4-h7 loses |
| i11-g2 | play | h2-e2 h9-g7 h0-g2 i9-h9 i0-h0 b9-c7 b0-c2 g6-g5 f0-e1 | c6-c5 (s) g7-f5 (s) h7-i7 (s) a9-a8 a9-a7 c9-e7 (s) d9-e8 (s) f9-e8 (s) g9-e7 (s) | a9-b9 hangs |
|  |  |  | after g7-f5 b2-b6: g5-g4 c6-c5 (s) h7-h3 a9-a8 a9-a7 c9-e7 (s) d9-e8 (s) f9-e8 (s) g9-e7 (s) | f5-e3 loses, h7-i7 hangs, h7-g7 hangs, h7-e7 hangs, a9-b9 hangs |
|  |  |  | after g7-f5 b2-b6 h7-h3 a3-a4: g5-g4 c6-c5 (s) a9-a8 a9-a7 c9-e7 (s) d9-e8 (s) f9-e8 (s) g9-e7 (s) | h3-e3 loses, f5-e3 loses, a9-b9 hangs |
|  |  |  | after g7-f5 b2-b6 h7-h3 a3-a4 a9-a8 a0-a1: g5-g4 c6-c5 (s) a8-d8 (s) a8-f8 (s) c9-e7 (s) d9-e8 (s) f9-e8 (s) g9-e7 (s) | h3-e3 loses, f5-e3 loses |
|  |  |  | after g7-f5 b2-b6 h7-h3 a3-a4 a9-a8 a0-a1 c9-e7 g0-i2: g5-g4 c6-c5 (s) a8-d8 (s) a8-f8 (s) d9-e8 (s) f9-e8 (s) | h3-e3 loses, f5-e3 loses |
|  |  |  | after g7-f5 b2-b6 h7-h3 a3-a4 a9-a8 a0-a1 c9-e7 g0-i2 a8-d8 c0-a2: c6-c5 (s) d8-d3 d9-e8 (s) f9-e8 (s) | h3-e3 loses, f5-e3 loses, g5-g4 hangs, d8-d0 loses |
|  |  |  | after g7-f5 b2-b6 h7-h3 c3-c4: a9-a8 a9-a7 c9-e7 (s) d9-e8 (s) f9-e8 (s) g9-e7 (s) | h3-e3 loses, f5-e3 loses, g5-g4 hangs, c6-c5 later, a9-b9 hangs |
|  |  |  | after g7-f5 b2-b6 h7-h3 c3-c4 a9-a8 a0-a1: c6-c5 (s) a8-d8 (s) a8-f8 (s) c9-e7 (s) d9-e8 (s) f9-e8 (s) g9-e7 (s) | h3-e3 loses, f5-e3 loses, g5-g4 hangs |
|  |  |  | after g7-f5 b2-b6 h7-h3 c3-c4 a9-a8 a0-a1 c9-e7 g0-i2: c6-c5 (s) a8-d8 (s) a8-f8 (s) d9-e8 (s) f9-e8 (s) | h3-e3 loses, f5-e3 loses, g5-g4 hangs |
|  |  |  | after g7-f5 b2-b6 h7-h3 c3-c4 a9-a8 a0-a1 c9-e7 g0-i2 a8-d8 c0-a2: c6-c5 (s) d8-d3 d9-e8 (s) f9-e8 (s) | h3-e3 loses, f5-e3 loses, g5-g4 hangs, d8-d0 loses |
|  |  |  | after c6-c5 a0-a1: c7-d5 (s) g7-f5 (s) h7-i7 (s) a9-a8 a9-a7 c9-e7 (s) d9-e8 (s) f9-e8 (s) g9-e7 (s) | a9-b9 hangs |
|  |  |  | after c6-c5 a0-a1 c7-d5 b2-b6: c5-c4 b7-c7 b7-e7 g7-f5 h7-h3 a9-a8 a9-a7 c9-e7 (s) d9-e8 (s) f9-e8 (s) g9-e7 (s) | d5-e3 loses, h7-i7 hangs, a9-b9 hangs |
|  |  |  | after c6-c5 a0-a1 c7-d5 b2-b6 a9-a8 h0-h4: c5-c4 b7-c7 b7-e7 a8-d8 (s) a8-f8 (s) c9-e7 (s) d9-e8 (s) f9-e8 (s) g9-e7 (s) | d5-e3 loses, g7-f5 later, h7-i7 hangs |
|  |  |  | after c6-c5 a0-a1 c7-d5 b2-b6 a9-a8 h0-h4 c9-e7 a3-a4: c5-c4 b7-c7 a8-d8 (s) a8-f8 (s) d9-e8 (s) f9-e8 (s) | d5-e3 loses, g7-f5 hangs, h7-i7 hangs |
|  |  |  | after c6-c5 a0-a1 c7-d5 b2-b6 a9-a8 h0-h4 c9-e7 a3-a4 a8-d8 c0-a2: c5-c4 b7-c7 d9-e8 (s) f9-e8 (s) | d5-e3 loses, g7-f5 hangs, h7-i7 hangs |
|  |  |  | after c6-c5 a0-a1 c7-d5 b2-b6 a9-a8 a1-c1: c5-c4 b7-c7 b7-e7 h7-h3 a8-d8 (s) a8-f8 (s) c9-e7 (s) d9-e8 (s) f9-e8 (s) g9-e7 (s) | d5-e3 loses, g7-f5 later, h7-i7 hangs |
|  |  |  | after c6-c5 a0-a1 c7-d5 b2-b6 a9-a8 a1-c1 c9-e7 h0-h4: c5-c4 b7-c7 a8-d8 (s) a8-f8 (s) d9-e8 (s) f9-e8 (s) | d5-e3 loses, g7-f5 hangs, h7-i7 hangs |
|  |  |  | after c6-c5 a0-a1 c7-d5 b2-b6 a9-a8 a1-c1 c9-e7 h0-h4 a8-d8 a3-a4: c5-c4 b7-c7 d9-e8 (s) f9-e8 (s) | d5-e3 loses, g7-f5 hangs, h7-i7 hangs |

**§5.7 checks** (`verify-practical.ts`, 20 runs per player, regime fallback, 2026-12-25): all pass.

| Task | First plan | Second plan | N1 (random moves) | N2 (random safe moves) | Void runs of all players |
| --- | --- | --- | --- | --- | --- |
| `i11-g1` | 20 of 20 (96 points each) | 20 of 20 | fails all 17 scored runs (3 void) | fails all 16 scored runs (4 void) | 7 of 80 (9 %) |
| `i11-g2` | 20 of 20 (100 points, one run 96.2) | 20 of 20 | fails all 11 scored runs (9 void) | fails all 17 scored runs (3 void) | 12 of 80 (15 %) |

Item 3 (narrow positions) is n/a by ruling D: the partner after the tree adds no pressure, and the task text says so. The simulated good player knows the goal of the prompt (D24 no. 9).

## 5. Check pool

G0, no hints and no marked pieces. `objective` is the lesson (c01–c04 `i11l1`, c05–c08 `i11l2`, c09–c12 `i11l3`, c13–c16 `i11l4`). Critical: `i11-c02`, `i11-c03`, `i11-c11` (a natural move loses a piece).

| Item | Type | Moves from the start position | Accepted (`s` = known plan) or options | Refused by hand |
| --- | --- | --- | --- | --- |
| i11-c01 | choice G0 | h2-e2 h9-g7 h0-g2 i9-h9 i0-h0 b9-c7 b0-c2 f9-e8 c3-c4 a9-a8 a0-a1 g6-g5 f0-e1 | a (right) · b i11.m2 · c i11.m1 |  |
| i11-c02 | decision G0 critical | h2-e2 h9-g7 h0-g2 i9-h9 i0-h0 b9-c7 f0-e1 g6-g5 a0-a1 c9-e7 | b0-c2 b0-a2 | h0-h7 loses, e2-e6 loses |
| i11-c03 | decision G0 critical | h2-e2 h9-g7 b0-c2 i9-h9 h0-g2 b9-c7 c3-c4 d9-e8 g3-g4 | a9-a8 | a9-b9 hangs, a9-a7 later |
| i11-c04 | decision G0 | h2-e2 h9-g7 h0-g2 i9-h9 i0-h0 b9-c7 b0-c2 g6-g5 a0-a1 c9-e7 a1-f1 f9-e8 c3-c4 i6-i5 | d0-e1 f0-e1 | h0-h7 loses, f1-f9 loses, e2-e6 loses |
| i11-c05 | choice G0 | h2-e2 b7-e7 c3-c4 b9-c7 b0-c2 h7-i7 a0-a1 h9-g7 a1-f1 a9-b9 | a (right) · b i11.m1 · c i11.m3 |  |
| i11-c06 | decision G0 | h2-e2 b9-c7 b0-c2 h9-g7 g3-g4 i9-h9 a0-a1 c9-e7 h0-g2 h7-i7 | g2-f4 | e2-e6 loses, g2-h4 hangs, g4-g5 hangs |
| i11-c07 | decision G0 | h2-e2 b9-c7 b0-c2 h7-h3 f0-e1 c6-c5 a0-a1 h9-g7 h0-g2 | c7-d5 | h3-e3 loses, h3-h0 loses, c5-c4 hangs, c7-b5 hangs |
| i11-c08 | decision G0 | h2-e2 b7-e7 a0-a1 b9-c7 b2-b6 g6-g5 c3-c4 h9-g7 b0-c2 i9-h9 a1-f1 | g7-h5 | g5-g4 hangs, c6-c5 hangs, e7-e3 loses, g7-f5 hangs |
| i11-c09 | choice G0 | h2-e2 h9-g7 h0-g2 i9-h9 i0-h0 d9-e8 b0-c2 g6-g5 c3-c4 b9-c7 d0-e1 a6-a5 c2-d4 b7-b3 | b2-c2 (right) · a0-a1 i11.m2 · d4-e6 i11.m1 |  |
| i11-c10 | line G0 | h2-e2 b7-e7 b0-c2 b9-c7 c3-c4 h9-g7 i0-i1 i9-h9 i1-d1 a9-b9 | d1-d6 | d1-d9 loses, b2-b6 hangs, c2-d4 hangs, e2-e6 loses |
|  |  |  | after d1-d6 h7-h3: h0-g2 | a0-b0 hangs, a0-a1 hangs, a0-a2 hangs, h0-i2 hangs, c2-d4 hangs, c2-b4 hangs, e2-d2 hangs, e2-e6 loses, c4-c5 hangs, d6-e6 loses, d6-c6 loses, d6-d9 loses |
|  |  |  | after d1-d6 g6-g5: a0-b0 a0-a1 a0-a2 h0-g2 | h0-i2 later, c2-d4 hangs, c2-b4 hangs, e2-d2 hangs, e2-e6 loses, c4-c5 hangs, d6-e6 loses, d6-d9 loses |
| i11-c11 | decision G0 critical | h2-e2 h9-g7 b0-c2 i9-i8 g3-g4 i8-d8 a0-a1 b9-c7 h0-g2 h7-h3 c3-c4 f9-e8 | b2-b6 g2-f4 | c2-d4 hangs, e2-e6 loses |
| i11-c12 | decision G0 | h2-e2 h9-g7 g3-g4 b9-c7 c3-c4 g9-e7 h0-g2 i9-h9 i0-h0 g6-g5 | h0-h6 b2-b6 g2-f4 | h0-h5 hangs, h0-h7 loses, e2-e6 loses |
| i11-c13 | choice G0 | h2-e2 b7-e7 b0-c2 b9-c7 h0-g2 f9-e8 g0-i2 c6-c5 i0-h0 h9-g7 a0-b0 | c7-d5 (right) · a9-b9 i11.m2 · h7-h3 i11.m1 |  |
| i11-c14 | line G0 | h2-e2 b7-e7 b0-c2 b9-c7 a0-b0 g6-g5 h0-g2 a9-b9 c3-c4 | b9-b3 | e7-e3 loses, h7-h3 later, b9-b2 loses |
|  |  |  | after b9-b3 i0-h0: h9-g7 i9-i7 | b3-e3 loses, b3-a3 loses, b3-b2 loses, e7-e3 loses, h7-h3 hangs, h9-i7 hangs, i9-i8 hangs |
|  |  |  | after b9-b3 c2-d4: h7-h3 h9-i7 h9-g7 i9-i8 i9-i7 | b3-e3 loses, b3-b2 loses |
| i11-c15 | decision G0 | h2-e2 h7-e7 h0-g2 b9-c7 i0-h0 h9-g7 f0-e1 g6-g5 h0-h6 | g5-g4 g7-f5 | b7-b0 loses, e7-e3 loses, g7-h5 hangs |
| i11-c16 | decision G0 | h2-e2 h9-g7 b0-c2 i9-h9 h0-g2 f9-e8 i0-h0 g6-g5 b2-b6 | b7-c7 | g5-g4 hangs, g7-h5 hangs, g7-f5 hangs |

## 6. Misconceptions

| Id | Idea | Card | Where it is answered |
| --- | --- | --- | --- |
| `i11.m1` | Attack as soon as possible | `i11l1-02`, `i11l4-02` | the tempting move or an option of 27 items: a capture, a check or a Soldier push that loses more than it wins |
| `i11.m2` | A plan is a fixed list of moves | `i11l3-02` | the tempting move or an option of 15 items: the usual developing or attacking move where the last move of the opponent makes it lose something |
| `i11.m3` | The most valuable piece is the best target (an addition to 02 i11) | `i11l2-02` | options of `i11l2-03` and `i11-c05`: a Chariot that simply moves away |

## 7. Texts

The texts were written by Codex from fact sheets. `pilot-i11-texts.test.ts` lists every move that a text names as part of a line on the board, in both languages, and searches the lines: suggested continuations hold, and the reply to a tempting move wins at least a Soldier. Claims without a move
("nothing guards it", "two Horses guard it") are checked on the board too. Hints and common errors never name a right move.
