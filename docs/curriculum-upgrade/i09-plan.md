# Unit i09: plan (S3.7.b)

Unit i09 "Screen Horses defence plans as Black", built on 2026-12-24. This document fixes the positions, answers and proofs of the four lessons, the task `i09-g1` and the check pool `i09-check`. The wording is in
`src/i18n/messages.ts`. The decisions are in DECISIONS D22.

| Part | File |
| --- | --- |
| The items as data, the rule of the tables, their drafts with text keys | `scripts/i09-items.ts` (`scripts/i09-queue.ts` runs them in parallel and remembers the answers) |
| Proof of this plan and the longer search | `scripts/generate-i09.ts` |
| Writer of the content files | `scripts/build-i09.ts` |
| Proofs of the built unit | `src/content/pilot-i09-unit.test.ts`, `pilot-i09-lessons.test.ts`, `pilot-i09-pool.test.ts`, `pilot-i09-task.test.ts`, `pilot-i09-texts.test.ts`, with `i09-test-lib.ts` and the found lines in `i09-proofs.ts` |

```
npx tsx scripts/generate-i09.ts plan [ids] [--fresh]   # every table (a few minutes for all with --fresh; else answers kept in ui-check-output/i09/cache are used)
npx tsx scripts/generate-i09.ts deep [ids]             # every accepted move 8 plies deep (minutes)
npx tsx scripts/verify-lines.ts i09                    # the lines
npx tsx scripts/verify-practical.ts i09 --runs 20      # the task i09-g1 (about 6 minutes)
```

## 1. Summary

- **Lessons:** four, Black only (02 i09), 8 cards and 21 practice items (5, 5, 5 and 6, the last with the task `i09-g1`).
- **Check pool:** 16 items, 4 per lesson: 9 decisions, 3 lines, 3 choices, 1 select-squares. Two forms of 6 own + 2 earlier items.
- **Deviations:** every line has two different replies of Red at its first Red move. The task has three set-ups of Red.
- **Positions:** every position is a sequence of moves from the start position. Three share a position with an older item: `i09l2-05` (the notation exercise `b01l4-09`), `i09l2-03` (the start of the full game `b10-g2`)
  and `i09-g1` (the card `b09l3-01` and the full game `pb-g2`). None repeats a position of a check pool.

## 2. The rule of a table

The prompt names the kind of move it wants ("bring out your second Horse", "bring an Elephant to the centre"), and the table follows it:

1. **error**: the move fails the guard of the level, or a wanted, forcing or tempting move loses a Soldier or more and has not won it back after 8 plies. Refused by hand with a reason: `hangs` (Red takes something at once), `loses` (a capture or check that loses
   more than it wins), `later` (nothing falls at once, but Black is a Soldier down after 8 plies), `trade` with class error (the guard fails at 2 plies, but it is an even exchange that the prompt did not ask for: only `i09-c10` `i7-i3`).
2. **target**: the move does what the prompt asks (an engine predicate) and is less than a Soldier down after 8 plies. Most are never a Soldier down; those that are at 4 or 6 plies and win it back are listed as `BACK` in `i09-proofs.ts`.
3. **sound** (only in the task): a known plan that keeps the same balance after 8 plies: P3+1, P7+1, E3+5, E7+5, H7+6, H3+4, C8=9, C8+4.
4. **dubious**: everything else that is safe. It does not do what the prompt asks: no heart, try again. Shared reasons say why: `edge`, `quiet`, `trade`.

**The standard second Horse.** In the task, H2+3 is accepted at three nodes (`STANDARD` in `i09-proofs.ts`) although Red can go after the Soldier in front of it with C8=7 and C7+4. It is the normal move order of the opening, and Red spends three Cannon moves
on one Soldier. A decision item asks for the edge Horse only where the Cannon already stands on file 7 and takes the Soldier at once (`i09l4-04`).

In every table at most a third of the moves that are no errors are accepted (in `i09-c11` and `i09-c15`, where any safe move is right, a third of the legal moves). No position contains a move that wins 2 points, except the capture in `i09-c04`.
The replies of Red in lines and in the task are sound for Red and leave nothing to win. `generate-i09.ts deep` searches every accepted move except the three standard ones **8 plies** deep again: none is a Soldier down there.

## 3. Lessons

Moves are in ICCS squares. Learners see the traditional notation. "after …" is a later position of a line.

| Item | Type | Moves from the start position | Accepted (`s` = known plan) or options | Refused by hand |
| --- | --- | --- | --- | --- |
| i09l1-01 | learn | h2-e2 h9-g7 h0-g2 b9-c7 b0-c2 |  |  |
| i09l1-02 | learn | h2-e2 h9-g7 b0-c2 b9-c7 c3-c4 g6-g5 |  |  |
| i09l1-03 | select-squares G2 | h2-e2 h9-g7 b0-c2 b9-c7 e2-e6 |  |  |
| i09l1-04 | choice G2 | h2-e2 b9-c7 h0-g2 h9-g7 i0-i1 | a (right) · b i09.m1 · c i09.m2 |  |
| i09l1-05 | decision G1 | h2-e2 b9-c7 c3-c4 | h9-g7 | a9-b9 hangs |
| i09l1-06 | decision G1 | h2-e2 h9-i7 h0-g2 | b9-c7 | a9-a8 hangs, a9-a7 hangs, b9-a7 hangs, i9-h9 hangs, i9-i8 hangs |
| i09l1-07 | choice G0 | h2-e2 b9-a7 b0-c2 | h9-g7 (right) · c9-e7 i09.m1 · i9-i8 i09.m3 |  |
| i09l2-01 | learn | h2-e2 h9-g7 h0-g2 i9-h9 b0-c2 b9-c7 |  |  |
| i09l2-02 | learn | h2-e2 h9-g7 h0-g2 i9-h9 i0-h0 b9-c7 b0-c2 g6-g5 a0-a1 g9-e7 |  |  |
| i09l2-03 | line G2 | h2-e2 h9-g7 h0-g2 | i9-h9 i9-i8 i9-i7 | a9-a8 hangs, a9-a7 hangs |
|  |  |  | after i9-h9 c3-c4: g6-g5 | c6-c5 hangs, a9-a8 hangs |
|  |  |  | after i9-h9 g3-g4: c6-c5 | g6-g5 hangs, a9-a8 hangs |
| i09l2-04 | line G2 | h2-e2 h9-g7 h0-g2 i9-h9 i0-h0 b9-c7 b0-c2 g6-g5 a0-a1 | c9-e7 g9-e7 | a9-b9 hangs |
|  |  |  | after c9-e7 a1-d1: a9-c9 a9-a8 a9-a7 | a9-b9 hangs |
|  |  |  | after c9-e7 a1-f1: a9-c9 a9-a8 a9-a7 | a9-b9 hangs |
| i09l2-05 | decision G1 | h2-e2 h9-g7 h0-g2 i9-h9 i0-h0 | g6-g5 | c6-c5 later, h7-i7 hangs |
| i09l2-06 | decision G1 | h2-e2 h9-g7 h0-g2 i9-h9 i0-h0 b9-c7 g3-g4 | h7-h5 h7-h3 | h7-h4 hangs, h7-h2 hangs, h7-h1 later |
| i09l2-07 | decision G0 critical | h2-e2 h9-g7 h0-g2 i9-h9 g3-g4 c6-c5 b0-c2 b9-c7 a0-a1 | a9-a8 a9-a7 | a9-b9 hangs |
| i09l3-01 | learn | h2-e2 h9-g7 h0-g2 i9-h9 i0-h0 b9-c7 b0-c2 g6-g5 h0-h6 h7-i7 |  |  |
| i09l3-02 | learn | h2-e2 h9-g7 h0-g2 i9-h9 i0-h0 b9-c7 b0-c2 g6-g5 a0-a1 g7-f5 |  |  |
| i09l3-03 | choice G2 | h2-e2 h9-g7 h0-g2 i9-h9 i0-h0 b9-c7 b0-c2 g6-g5 a0-a1 c9-e7 a1-d1 | g7-f5 (right) · h9-i9 i09.m3 · a9-b9 i09.m3 |  |
| i09l3-04 | line G2 | h2-e2 h9-g7 h0-g2 i9-h9 i0-h0 b9-c7 b0-c2 g6-g5 c3-c4 | g7-f5 | g7-h5 hangs |
|  |  |  | after g7-f5 h0-h5: c9-e7 g9-e7 | f5-e3 loses |
|  |  |  | after g7-f5 h0-h6: c9-e7 g9-e7 | f5-e3 loses |
| i09l3-05 | decision G1 | h2-e2 h9-g7 h0-g2 i9-h9 i0-h0 b9-c7 b0-c2 g6-g5 h0-h6 c9-e7 a0-a1 | h7-i7 | g5-g4 hangs |
| i09l3-06 | decision G1 | h2-e2 h9-g7 h0-g2 i9-h9 i0-h0 b9-c7 b0-c2 g6-g5 a0-a1 c6-c5 a1-f1 | c7-d5 | c7-b5 later, g7-h5 hangs, g7-f5 hangs |
| i09l3-07 | decision G0 critical | h2-e2 h9-g7 h0-g2 i9-h9 i0-h0 b9-c7 b0-c2 g6-g5 h0-h6 | g7-f5 h7-i7 | g7-h5 hangs, h9-i9 hangs |
| i09l4-01 | learn | h2-e2 h9-g7 h0-g2 i9-h9 i0-h0 g6-g5 b2-c2 b9-a7 |  |  |
| i09l4-02 | learn | h2-e2 h9-g7 h0-g2 b9-c7 i0-i1 i9-h9 |  |  |
| i09l4-03 | line G2 | h2-e2 h9-g7 i0-i1 | b9-c7 | a9-a8 hangs |
|  |  |  | after b9-c7 i1-d1: a9-a7 i9-h9 i9-i8 i9-i7 | a9-b9 hangs, a9-a8 later |
|  |  |  | after b9-c7 i1-f1: a9-a8 a9-a7 i9-h9 i9-i8 i9-i7 | a9-b9 hangs |
| i09l4-04 | decision G2 | h2-e2 h9-g7 h0-g2 i9-h9 i0-h0 g6-g5 b2-c2 | b9-a7 | b9-c7 hangs |
| i09l4-05 | decision G1 | h2-e2 h9-g7 h0-g2 b9-c7 e3-e4 | c9-e7 g9-e7 | e6-e5 hangs |
| i09l4-06 | line G1 | h2-e2 b9-c7 b2-b5 | h9-g7 | a9-b9 hangs |
|  |  |  | after h9-g7 h0-g2: c9-e7 g9-e7 | a9-b9 hangs |
|  |  |  | after h9-g7 b0-c2: c9-e7 g9-e7 | a9-b9 hangs |
| i09l4-07 | decision G0 | h2-e2 h9-g7 i0-i1 b9-c7 i1-f1 i9-h9 h0-g2 | c6-c5 g6-g5 | b7-b0 loses, a9-b9 hangs |

## 4. The task i09-g1

Black, from the position after `h2-e2`. Kind `opening`, fallback F5, at most 10 moves, line share over 6 counted moves, R6 50 + R1 50, development target 4 of 6 at move 6. Two reference orders: right side first (`h9-g7 i9-h9 g6-g5 b9-c7 c9-e7 g7-f5`) and both Horses first
(`b9-c7 h9-g7 i9-h9 c9-e7 h7-i7 a9-a8`).

| Item | Type | Moves from the start position | Accepted (`s` = known plan) or options | Refused by hand |
| --- | --- | --- | --- | --- |
| i09-g1 | play | h2-e2 | h7-h3 (s) b9-c7 h9-g7 | c6-c5 hangs, g6-g5 hangs, h7-i7 hangs, a9-a8 hangs, a9-a7 hangs, b9-a7 hangs, c9-e7 hangs, g9-e7 hangs, h9-i7 hangs, i9-i8 hangs, i9-i7 hangs |
|  |  |  | after h9-g7 h0-g2: c6-c5 (s) g6-g5 (s) h7-i7 (s) h7-h3 (s) b9-c7 c9-e7 (s) g9-e7 (s) i9-h9 i9-i8 i9-i7 | a9-a8 hangs, a9-a7 hangs, b9-a7 later |
|  |  |  | after h9-g7 h0-g2 i9-h9 i0-h0: g6-g5 (s) h7-h3 (s) b9-c7 c9-e7 (s) g9-e7 (s) | c6-c5 later, h7-i7 hangs, a9-a8 hangs, a9-a7 hangs, b9-a7 later |
|  |  |  | after h9-g7 h0-g2 i9-h9 i0-h0 g6-g5 b0-c2: c6-c5 (s) g7-f5 (s) h7-h3 (s) b9-c7 c9-e7 (s) g9-e7 (s) | h7-i7 hangs, a9-a8 hangs, a9-a7 hangs, b9-a7 later |
|  |  |  | after h9-g7 h0-g2 i9-h9 i0-h0 g6-g5 b0-c2 b9-c7 c3-c4: g7-f5 (s) h7-i7 (s) h7-h3 (s) a9-a8 c9-e7 (s) g9-e7 (s) | c6-c5 hangs, a9-b9 hangs, a9-a7 later |
|  |  |  | after h9-g7 h0-g2 i9-h9 i0-h0 g6-g5 b0-c2 b9-c7 c3-c4 c9-e7 a0-a1: c6-c5 (s) g7-f5 (s) h7-i7 (s) h7-h3 (s) a9-c9 a9-a8 a9-a7 | a9-b9 hangs |
|  |  |  | after h9-g7 h0-g2 i9-h9 c3-c4: g6-g5 (s) h7-i7 (s) h7-h3 (s) b9-c7 c9-e7 (s) g9-e7 (s) | c6-c5 hangs, a9-a8 hangs, a9-a7 hangs, b9-a7 later |
|  |  |  | after h9-g7 h0-g2 i9-h9 c3-c4 g6-g5 b0-c2: g7-f5 (s) h7-i7 (s) h7-h3 (s) b9-c7 c9-e7 (s) g9-e7 (s) | c6-c5 hangs, a9-a8 hangs, a9-a7 hangs, b9-a7 later |
|  |  |  | after h9-g7 h0-g2 i9-h9 c3-c4 g6-g5 b0-c2 b9-c7 i0-h0: g7-f5 (s) h7-i7 (s) h7-h3 (s) a9-a8 c9-e7 (s) g9-e7 (s) | c6-c5 hangs, a9-b9 hangs, a9-a7 later |
|  |  |  | after h9-g7 h0-g2 i9-h9 c3-c4 g6-g5 b0-c2 b9-c7 i0-h0 c9-e7 a0-a1: c6-c5 (s) g7-f5 (s) h7-i7 (s) h7-h3 (s) a9-c9 a9-a8 a9-a7 | a9-b9 hangs |
|  |  |  | after h9-g7 i0-i1: c6-c5 (s) g6-g5 (s) h7-i7 (s) h7-h3 (s) b9-c7 b9-a7 c9-e7 (s) g9-e7 (s) i9-h9 i9-i7 | a9-a8 hangs, a9-a7 hangs, i9-i8 later |
|  |  |  | after h9-g7 i0-i1 i9-h9 i1-d1: c6-c5 (s) g6-g5 (s) h7-i7 (s) h7-h3 (s) b9-c7 b9-a7 c9-e7 (s) g9-e7 (s) | a9-a8 hangs, a9-a7 hangs |
|  |  |  | after h9-g7 i0-i1 i9-h9 i1-d1 g6-g5 h0-g2: c6-c5 (s) h7-i7 (s) b9-c7 c9-e7 (s) g9-e7 (s) | g7-f5 later, h7-h3 later, a9-a8 hangs, a9-a7 hangs, b9-a7 later |
|  |  |  | after h9-g7 i0-i1 i9-h9 i1-d1 g6-g5 h0-g2 b9-c7 b0-c2: c6-c5 (s) g7-f5 (s) h7-i7 (s) h7-h3 (s) a9-a8 a9-a7 c9-e7 (s) g9-e7 (s) | a9-b9 hangs |
|  |  |  | after h9-g7 i0-i1 i9-h9 i1-d1 g6-g5 h0-g2 b9-c7 b0-c2 c9-e7 c3-c4: c6-c5 (s) g7-f5 (s) h7-i7 (s) h7-h3 (s) a9-c9 a9-a8 a9-a7 | a9-b9 hangs |
|  |  |  | after b9-c7 b0-c2: c6-c5 (s) g6-g5 (s) h7-i7 (s) h7-h3 (s) a9-a8 a9-a7 c9-e7 (s) g9-e7 (s) h9-i7 h9-g7 i9-i8 i9-i7 | a9-b9 hangs |
|  |  |  | after b9-c7 b0-c2 h9-g7 h0-g2: c6-c5 (s) g6-g5 (s) h7-i7 (s) h7-h3 (s) a9-a8 a9-a7 c9-e7 (s) g9-e7 (s) i9-h9 i9-i8 i9-i7 | a9-b9 hangs |
|  |  |  | after b9-c7 b0-c2 h9-g7 h0-g2 i9-h9 g3-g4: c6-c5 (s) h7-i7 (s) h7-h3 (s) a9-a8 a9-a7 c9-e7 (s) g9-e7 (s) | g6-g5 hangs, a9-b9 hangs |
|  |  |  | after b9-c7 b0-c2 h9-g7 h0-g2 i9-h9 g3-g4 c9-e7 a0-a1: c6-c5 (s) g6-g5 (s) h7-i7 (s) h7-h3 (s) a9-c9 a9-a8 a9-a7 | a9-b9 hangs |
|  |  |  | after b9-c7 b0-c2 h9-g7 h0-g2 i9-h9 g3-g4 c9-e7 a0-a1 h7-i7 i0-i1: c6-c5 (s) g6-g5 (s) a9-c9 a9-a8 a9-a7 | i7-i3 loses, a9-b9 hangs |
|  |  |  | after b9-c7 b0-c2 h9-g7 h0-g2 i9-h9 g3-g4 c6-c5 a0-a1: c7-d5 (s) h7-i7 (s) h7-h3 (s) a9-a8 a9-a7 c9-e7 (s) g9-e7 (s) | g6-g5 hangs, a9-b9 hangs |
|  |  |  | after b9-c7 b0-c2 h9-g7 h0-g2 i9-h9 g3-g4 c6-c5 a0-a1 c9-e7 i0-h0: g6-g5 (s) c7-d5 (s) h7-i7 (s) h7-h3 (s) a9-c9 a9-a8 a9-a7 | a9-b9 hangs |
|  |  |  | after b9-c7 c3-c4: g6-g5 (s) h7-i7 (s) h7-h3 (s) c9-e7 (s) g9-e7 (s) h9-i7 h9-g7 i9-i8 i9-i7 | c6-c5 hangs, a9-b9 hangs, a9-a8 later, a9-a7 later |
|  |  |  | after b9-c7 c3-c4 h9-g7 b0-c2: g6-g5 (s) h7-i7 (s) h7-h3 (s) a9-a8 c9-e7 (s) g9-e7 (s) i9-h9 i9-i8 i9-i7 | c6-c5 hangs, a9-b9 hangs, a9-a7 later |
|  |  |  | after b9-c7 c3-c4 h9-g7 b0-c2 i9-h9 h0-g2: g6-g5 (s) h7-i7 (s) h7-h3 (s) a9-a8 c9-e7 (s) g9-e7 (s) | c6-c5 hangs, a9-b9 hangs, a9-a7 later |
|  |  |  | after b9-c7 c3-c4 h9-g7 b0-c2 i9-h9 h0-g2 c9-e7 a0-a1: g6-g5 (s) h7-i7 (s) h7-h3 (s) a9-c9 a9-a8 | c6-c5 later, a9-b9 hangs, a9-a7 later |
|  |  |  | after b9-c7 c3-c4 h9-g7 b0-c2 i9-h9 h0-g2 c9-e7 a0-a1 h7-i7 i0-i1: c6-c5 (s) g6-g5 (s) a9-c9 a9-a8 | i7-i3 loses, a9-b9 hangs, a9-a7 later |
|  |  |  | after b9-c7 c3-c4 h9-g7 b0-c2 i9-h9 h0-g2 g6-g5 i0-h0: g7-f5 (s) h7-i7 (s) h7-h3 (s) a9-a8 c9-e7 (s) g9-e7 (s) | c6-c5 hangs, a9-b9 hangs, a9-a7 later |
|  |  |  | after b9-c7 c3-c4 h9-g7 b0-c2 i9-h9 h0-g2 g6-g5 i0-h0 c9-e7 a0-a1: c6-c5 (s) g7-f5 (s) h7-i7 (s) h7-h3 (s) a9-c9 a9-a8 a9-a7 | a9-b9 hangs |

**§5.7 checks** (`verify-practical.ts i09 --runs 20`, regime fallback, 2026-12-24): all pass. The reference player passes 20 of 20 runs (97.5 points each). The naive learners N1 and N2 each fail all 17 scored runs (3 of 20 void, within ruling D). Item 3 (narrow positions) is n/a by ruling D:
the partner after the tree adds no pressure, and the task text says so. The second plan passes 20 of 20. Void runs over all players: 6 of 80 (8 %).

## 5. Check pool

G0, no hints. `objective` is the lesson (c01–c04 `i09l1`, c05–c08 `i09l2`, c09–c12 `i09l3`, c13–c16 `i09l4`). Critical: `i09-c07`, `i09-c11`, `i09-c15` (a natural move loses a piece).

| Item | Type | Moves from the start position | Accepted (`s` = known plan) or options | Refused by hand |
| --- | --- | --- | --- | --- |
| i09-c01 | choice G0 | h2-e2 b9-c7 b0-c2 h9-i7 h0-g2 | a (right) · b i09.m1 · c i09.m3 · d i09.m2 |  |
| i09-c02 | decision G0 | h2-e2 h9-g7 h0-g2 i9-h9 g3-g4 c6-c5 b0-c2 | b9-c7 | b9-a7 later |
| i09-c03 | select-squares G0 | h2-e2 b9-c7 b0-c2 h7-f7 h0-g2 h9-g7 e2-e6 |  |  |
| i09-c04 | decision G0 tactic | h2-e2 h9-g7 b0-c2 b9-a7 e2-e6 | g7-e6 | i9-h9 hangs |
| i09-c05 | line G0 | h2-e2 b9-c7 b0-a2 | h9-g7 | a9-b9 hangs |
|  |  |  | after h9-g7 i0-i1: i9-h9 i9-i8 i9-i7 | a9-b9 hangs, a9-a8 later, a9-a7 later |
|  |  |  | after h9-g7 h0-g2: c6-c5 g6-g5 | a9-b9 hangs |
| i09-c06 | decision G0 | h2-e2 b9-c7 g3-g4 h9-g7 h0-g2 | c6-c5 | g6-g5 hangs |
| i09-c07 | decision G0 critical | h2-e2 h9-g7 h0-g2 i9-h9 i0-h0 b9-c7 b0-c2 g6-g5 h0-h4 | a9-a8 a9-a7 | a9-b9 hangs |
| i09-c08 | decision G0 | h2-e2 b9-c7 b0-c2 h9-g7 h0-g2 g6-g5 b2-b6 | c9-e7 g9-e7 | e6-e5 hangs |
| i09-c09 | line G0 | h2-e2 h9-g7 h0-g2 i9-h9 g3-g4 c6-c5 b0-c2 b9-c7 i0-h0 | c7-d5 | c7-b5 hangs |
|  |  |  | after c7-d5 h0-h6: c9-e7 g9-e7 | d5-e3 loses |
|  |  |  | after c7-d5 b2-b6: c9-e7 g9-e7 | d5-e3 loses |
| i09-c10 | decision G0 | h2-e2 h9-g7 h0-g2 i9-h9 i0-h0 b9-c7 b0-c2 g6-g5 h0-h6 h7-i7 h6-g6 | h9-h8 h9-h7 h9-h5 h9-h4 h9-h3 h9-h1 | i7-i3 trade, h9-h6 hangs, h9-h2 hangs, h9-h0 hangs |
| i09-c11 | decision G0 critical | h2-e2 h9-g7 h0-g2 i9-h9 i0-h0 b9-c7 b0-c2 g6-g5 h0-h6 g7-f5 h6-f6 | f5-g3 f5-d4 h7-h5 | f5-e3 loses, f5-d6 hangs, g5-g4 hangs, a6-a5 hangs, c6-c5 hangs, e6-e5 hangs, i6-i5 hangs, b7-a7 hangs, b7-b8 hangs, b7-b9 hangs, b7-b6 hangs, b7-b5 hangs, b7-b4 hangs, b7-b3 hangs, c7-b9 hangs, c7-e8 hangs, h7-i7 hangs, h7-g7 hangs, h7-f7 hangs, h7-e7 hangs, h7-d7 hangs, h7-h8 hangs, h7-h6 hangs, h7-h4 hangs, h7-h3 hangs, h7-h2 hangs, h7-h1 hangs, h7-h0 hangs, a9-b9 hangs, a9-a8 hangs, a9-a7 hangs, c9-e7 hangs, c9-a7 hangs, d9-e8 hangs, e9-e8 hangs, f9-e8 hangs, g9-i7 hangs, g9-e7 hangs, h9-i9 hangs, h9-h8 hangs |
| i09-c12 | choice G0 | h2-e2 h9-g7 h0-g2 i9-h9 i0-h0 b9-c7 b0-c2 g6-g5 a0-a1 c9-e7 a1-f1 | c6-c5 (right) · g7-f5 i09.m3 · h9-i9 i09.m3 |  |
| i09-c13 | decision G0 | h2-e2 h9-g7 h0-g2 i9-h9 i0-h0 g6-g5 b2-c2 b9-a7 b0-a2 | h7-h5 h7-h3 h7-h1 | g7-h5 hangs, h7-i7 hangs, h7-h4 later, h7-h2 hangs |
| i09-c14 | line G0 | h2-e2 h9-g7 i0-i1 b9-c7 i1-d1 i9-h9 d1-d6 | c6-c5 g6-g5 | c9-e7 hangs |
|  |  |  | after c6-c5 b0-c2: c9-e7 g9-e7 |  |
|  |  |  | after c6-c5 h0-g2: c9-e7 g9-e7 |  |
| i09-c15 | decision G0 critical | h2-e2 h9-g7 h0-i2 b9-c7 i0-h0 | h7-i7 i9-h9 | a6-a5 hangs, c6-c5 hangs, e6-e5 hangs, g6-g5 hangs, i6-i5 hangs, b7-a7 hangs, b7-b8 hangs, b7-b9 hangs, b7-b6 hangs, b7-b5 hangs, b7-b4 hangs, b7-b3 hangs, b7-b0 loses, c7-b9 later, c7-e8 hangs, g7-h9 hangs, g7-e8 hangs, h7-h8 hangs, h7-h9 later, h7-h6 hangs, h7-h5 hangs, h7-h4 hangs, h7-h3 hangs, h7-h2 hangs, h7-h1 hangs, a9-b9 hangs, a9-a8 hangs, a9-a7 hangs, c9-e7 hangs, c9-a7 hangs, d9-e8 hangs, e9-e8 hangs, f9-e8 hangs, g9-i7 hangs, g9-e7 hangs, i9-i8 hangs, i9-i7 later |
| i09-c16 | choice G0 | h2-e2 h9-g7 h0-i2 i9-h9 i0-h0 g6-g5 h0-h6 | b9-c7 (right) · c9-e7 i09.m1 · a9-a8 i09.m3 |  |

## 6. Misconceptions

| Id | Idea | Card | Where it is answered |
| --- | --- | --- | --- |
| `i09.m1` | Black only defends | `i09l3-01` | the purely defensive moves in the tables of the counterplay items, and one option in most choices |
| `i09.m2` | The Horses must never move again | `i09l3-02` | options of `i09l1-04` and `i09-c01`; `i09l3-04`, `i09l3-06` and `i09-c09`, where a Horse move is the answer |
| `i09.m3` | A move that is normal in one line is good against every set-up of Red (an addition to 02 i09) | `i09l4-01` | the tempting move of nearly every table: R1=2, H7+6 or H2+3 where Red's set-up makes it lose something |

## 7. Texts

The texts were written by Codex from fact sheets. `pilot-i09-texts.test.ts` lists every move that a text names as part of a line on the board, in both languages, and searches the lines: suggested continuations hold, and the reply to a tempting move wins at least a Soldier.
Hints and common errors never name a right move.
