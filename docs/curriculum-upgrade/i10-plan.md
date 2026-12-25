# Unit i10: plan (S3.7.c)

Unit i10 "Elementary endgames", built on 2026-12-25. This document fixes the positions, answers and proofs of the four lessons, the task `i10-g1` and the check pool `i10-check`. The wording is in `src/i18n/messages.ts`. The decisions are in DECISIONS D23.

| Part | File |
| --- | --- |
| The complete endgame tables: every position with the given pieces, its exact result | `src/content/endgame-table.ts`, with positions written as short strings in `src/content/i10-endgames.ts` (both only for tests and scripts) |
| The items as data, the rule of the tables, their drafts with text keys | `scripts/i10-items.ts` |
| Facts of this plan, and the search for positions | `scripts/generate-i10.ts` |
| Writer of the content files | `scripts/build-i10.ts` |
| Proofs of the endgame tables | `src/content/endgame-table.test.ts` |
| Proofs of the built unit | `src/content/pilot-i10-unit.test.ts`, `pilot-i10-lessons.test.ts`, `pilot-i10-pool.test.ts`, `pilot-i10-texts.test.ts`, with `i10-test-lib.ts` |

```
npx tsx scripts/generate-i10.ts plan [ids]             # every table again (about 15 seconds)
npx tsx scripts/generate-i10.ts prove [k/4]            # every position of the endgame tables again (about 2 minutes; run the parts 0/4 … 3/4 together: 35 seconds)
npx tsx scripts/generate-i10.ts show "Kf1 Pc7 kd8"     # the exact result of every move of a position
npx tsx scripts/generate-i10.ts list "Kf1 Pc7 kd8" 3   # every position with these pieces in which exactly one move wins fastest, in 3 moves
npx tsx scripts/build-i10.ts                           # writes both JSON files with status `verified` (it resets approved statuses)
npx tsx scripts/verify-lines.ts i10                    # the line i10l2-05 and the tree of the task
npx tsx scripts/verify-practical.ts i10 --runs 20      # the task i10-g1 (about 20 seconds)
```

## 1. Summary

- **Lessons:** four, both colours, winning and holding (02 i10): 9 cards and 26 practice items (7, 6, 6 and 7, the last with the task `i10-g1`). 13 of the 26 are Black.
- **Check pool:** 16 items, 4 per lesson: 7 decisions, 5 combinations, 4 choices; 7 are Black, 9 quiet, 3 critical. Two forms of 6 own + 2 earlier items.
- **Holding:** in `i10l1-09`, `i10l2-07`, `i10-c02` and `i10-c06` the learner is the side with nothing to win and must find the move after which nobody can force a win. The card `i10l1-10` explains this job.
- **Positions:** all new (no legacy reuse), at most five pieces. No position repeats one of the course, and no check item is a near duplicate of any item of the course.

## 2. Exact results

With so few pieces no search depth is needed. `endgame-table.ts` starts from the positions of the items, collects every position that legal play can reach (captures included) and works backwards from the finished games. The engine decides which moves are legal; a side without a legal move has lost, in check or not. So
every move of every item has an exact result: it wins in *n* moves of the winner against every defence, it loses in *n*, or nobody can force a win.

The proof does not trust the way the results were found. A table is right when every result in it follows from the results after its moves (`contradictions`): a win in 1 leaves no legal move, by induction a win in *n* is forced and no faster win exists, and a side that can always move to an open position is never beaten.
`generate-i10.ts prove` checked all 1,208,558 positions of the tables below this way: none is wrong. The tests repeat it for a sample of every table, compare the short wins with the engine's own forced-win search, and check that the colours can be swapped (`endgame-table.test.ts`).

| Stronger side (with its General) | Other side | Positions | Items |
| --- | --- | ---: | --- |
| Soldier | nothing | 3,792 | i10l1-01, i10l1-03, i10l1-04, i10l1-06, i10l2-01, i10l2-02, i10l2-03, i10l2-05, i10l4-01 |
| Soldier | Advisor | 17,856 | i10l1-02, i10l1-10, i10l1-07, i10l1-08, i10l1-09, i10l2-06, i10l2-07, i10l4-08, i10-c01, i10-c02, i10-c05, i10-c14 |
| Chariot | 2 Advisors | 126,741 | i10l1-05, i10l3-07, i10l3-08, i10-c09 |
| 2 Soldiers | nothing | 34,190 | i10l2-04, i10l4-03 |
| 2 Soldiers | Advisor | 161,795 | i10l2-08, i10l4-05, i10l4-07, i10-c03, i10-c04, i10-c07, i10-c13, i10-c16 |
| Chariot | Elephant | 69,150 | i10l3-01, i10l4-06, i10-c11, i10-c12 |
| Chariot | Advisor | 49,899 | i10l3-02, i10l3-03, i10l3-05, i10l4-02 |
| Chariot | 2 Elephants | 249,306 | i10l3-04, i10l3-06, i10l4-04, i10-g1 |
| Soldier | 2 Advisors | 29,245 | i10-c06 |
| Soldier | Elephant | 15,297 | i10-c08 |
| Chariot | Advisor, Elephant | 395,613 | i10-c10 |
| 2 Soldiers | Elephant | 55,674 | i10-c15 |
| | | 1,208,558 | |

A result belongs to the position on the board. No text turns it into a rule ("a Chariot always beats …"), and none says "draw": 02 i10 allows general theory only with a cited source.

## 3. The rule of a table

1. **target**: a move that wins as fast as possible. Where the prompt asks to leave the enemy General at most *n* points (`i10l4-03`, `i10l4-04`, `i10l4-07`): every winning move that does so. For the side that holds: every move after which nobody can force a win.
2. **dubious**: it still wins, but slower (`slow`), or it leaves more points than asked (`loose`). No heart, try again. The check pool has no such move: there every other move gives the win away or loses.
3. **error**: the win is gone (`taken`, `hangs`, `last`, `out`, `gone`), or the holder loses (`loses`, `loses1`).

Every reason is proven for every row on the board (`checkSpot` in `i10-test-lib.ts`): `taken` = the piece that moved can be taken, `hangs` = another one can, `last` = a Soldier stepped to the last rank, `out` = the check can be answered, `loses1` = the opponent wins at once.

**Combinations** ask for a win in *n* moves. Exactly one first move does it, the stored replies last longest, and the tempting move gives the win away (only in `i10-c11` it is one move slower). 12 of the 18 combinations end without a legal move and without check (`ending: 'stalemate'`), the others in checkmate (`#`). In the lessons every prompt gives the number of moves. In the check pool only `i10-c10`, `i10-c11` and `i10-c16` do, because there a slower win would be refused before the last move (D23 no. 6).

## 4. Lessons

Moves are in ICCS squares. Learners see the traditional notation. A position is written as in `i10-endgames.ts`: `Kf1 Pc7 kd8` = Red General f1, Red Soldier c7, Black General d8 (`a` Advisor, `b` Elephant, `R` Chariot), Red to move; `b` = Black to move; `swap` = the same with the colours swapped, so that the
learner is Black (the moves in the table are those on the board after the swap). "after …" is a later position of a line.

| Item | Type | Position (seed) | Result | Right | Refused (reason) |
| --- | --- | --- | --- | --- | --- |
| i10l1-01 | learn | Ke1 Pd6 kd8 b | loses in 1 |  |  |
| i10l1-02 | learn | Kf0 Ph7 kf9 af7 | wins in 5 |  |  |
| i10l1-10 | learn | Ke1 Pc7 ad7 kd8 b swap | holds |  |  |
| i10l1-03 | select-squares G2 | Kd1 Pg8 ke8 b | loses in 6 |  |  |
| i10l1-04 | combination G2 | Kf1 Pc7 kd8 | wins in 2 | f1-e1 d8-d9 c7-c8 |  |
| i10l1-05 | decision G2 | Kf0 Rd7 ke9 ae8,f9 | wins in 1 | f0-e0 | f0-f1 (hangs) · 15 moves (slow) · d7-f7 (taken i10.m1) · d7-d9 (taken i10.m2) |
| i10l1-06 | combination G1 | Kd0 Pf7 ke8 swap | wins in 2 | d9-d8 e1-e0 f2-f1 | f2-f1 (tempting) |
| i10l1-07 | decision G1 | Ke0 Pg7 kf8 af7 | wins in 4 | e0-f0 | e0-d0 e0-e1 (gone) · g7-g8 (out i10.m2) · g7-f7 (taken i10.m2) · g7-h7 (gone i10.m1) |
| i10l1-08 | combination G0 | Kf0 Pd8 ke9 af9 swap | wins in 3 | f9-f8 f0-e1 f8-e8 e0-f0 d1-e1 | d1-e1 (tempting) |
| i10l1-09 | decision G0 | Kf1 Pc8 ke8 af7 b | holds | e8-e7 | e8-f8 (loses) · e8-e9 (loses i10.m1) |
| i10l2-01 | learn | Kf0 Pd8 ke9 b | game over |  |  |
| i10l2-02 | learn | Kd0 Pc8 ke9 | wins in 2 |  |  |
| i10l2-03 | combination G2 | Ke1 Pi8 kf8 | wins in 2 | i8-h8 f8-f9 h8-g8 |  |
| i10l2-04 | combination G2 | Kf0 Pd6,e6 kd8 swap | wins in 2 | e3-e2 d1-d0 e2-e1 |  |
| i10l2-05 | line G1 | Kd0 Pb7 ke9 | wins in 4 | b7-c7 | d0-d1 b7-b8 b7-a7 (slow) |
|  |  |  |  | after b7-c7 e9-f9: c7-d7 | d0-e0 d0-d1 c7-c8 c7-b7 (slow) |
|  |  |  |  | after b7-c7 e9-f9 c7-d7 f9-f8: d7-e7 | d0-e0 d0-d1 d7-d8 d7-c7 (slow) |
|  |  |  |  | after b7-c7 e9-f9 c7-d7 f9-f8 d7-e7 f8-f9: e7-e8 | d0-e0 d0-d1 e7-d7 e7-f7 (slow) |
|  |  |  |  | after b7-c7 e9-e8: c7-d7 | d0-d1 c7-c8 c7-b7 (slow) |
|  |  |  |  | after b7-c7 e9-e8 c7-d7 e8-e9: d7-d8 d7-e7 | d0-d1 d7-c7 (slow) |
|  |  |  |  | after b7-c7 e9-e8 c7-d7 e8-e9 d7-d8 e9-f9: d8-e8 | d0-e0 d0-d1 d8-c8 (slow) · d8-d9 (last i10.m3) |
|  |  |  |  | after b7-c7 e9-e8 c7-d7 e8-e9 d7-e7 e9-f9: e7-e8 | d0-e0 d0-d1 e7-d7 e7-f7 (slow) |
| i10l2-06 | decision G1 | Ke0 Pf7 kd8 ad9 swap | wins in 3 | f2-e2 | e9-f9 e9-e8 f2-g2 (gone) · f2-f1 (gone i10.m3) |
| i10l2-07 | decision G0 | Ke0 Pe7 kd9 ae8 b swap | holds | e1-f0 | e1-f2 d0-d1 (loses) · e1-d2 (loses1) · d0-e0 (loses i10.m1) |
| i10l2-08 | combination G0 | Ke1 Pb9,b8 kd9 ae8 swap | wins in 3 | b1-c1 d0-e0 c1-d1 e0-f0 d1-e1 | b0-c0 (tempting) |
| i10l3-01 | learn | Ke0 Rd4 kd8 ba7 b | game over |  |  |
| i10l3-02 | learn | Kf1 Re7 kd8 af9 | wins in 3 |  |  |
| i10l3-03 | combination G2 | Ke0 Rb5 kf8 af7 | wins in 2 | b5-f5 f8-f9 f5-f7 # |  |
| i10l3-04 | combination G2 | Ke1 Rc8 kd7 ba7,c5 swap | wins in 2 | c1-c3 c4-e2 c3-d3 # |  |
| i10l3-05 | combination G1 | Kf0 Rd7 ke9 ae8 | wins in 2 | d7-e7 e9-d9 e7-e8 | d7-d9 (tempting) |
| i10l3-06 | choice G1 | Kd1 Rc6 kf7 bc9,c5 swap | wins in 2 | d8-e8 | c3-f3 i10.m2 · c3-c4 b07.m1 · c3-c0 b07.m1 |
| i10l3-07 | combination G0 | Ke1 Rg8 kd8 ae8,d7 swap | wins in 2 | e8-d8 d1-d0 g1-e1 | g1-e1 (tempting) |
| i10l3-08 | combination G0 | Kf0 Rf3 ke9 af9,e8 | wins in 3 | f0-e0 e9-d9 f3-d3 e8-d7 d3-d7 # | f3-f9 (tempting) |
| i10l4-01 | learn | Kf0 Pd6 kd8 | wins in 2 |  |  |
| i10l4-02 | learn | Kf0 Rd7 ke9 af9 | wins in 3 |  |  |
| i10l4-03 | decision G2 | Kf0 Pb9,c7 kd8 | wins in 2 | f0-e0 b9-c9 | f0-f1 c7-c8 c7-b7 b9-a9 (loose) · c7-d7 (taken i10.m2) |
| i10l4-04 | decision G2 | Ke1 Rb7 kf7 bc9,e7 swap | wins in 3 | b2-b1 | 13 moves (loose) · b2-e2 (taken i10.m2) · b2-a2 (taken) |
| i10l4-05 | choice G1 | Kd1 Pb8,c8 kd9 ad7 | wins in 4 | d1-e1 | c8-d8 i10.m2 · c8-c9 i10.m2 · b8-b9 i10.m3 |
| i10l4-06 | combination G1 | Kf1 Re0 kd9 ba7 swap | wins in 2 | f8-e8 a2-c0 e9-d9 # | e9-e0 (tempting) |
| i10l4-07 | decision G0 | Ke0 Pb9,c7 kd9 af9 swap | wins in 4 | c2-c1 c2-d2 | e9-f9 e9-e8 c2-b2 b0-a0 (gone) · b0-c0 (out i10.m2) |
| i10l4-08 | combination G0 | Ke0 Pf7 kd7 ae8 | wins in 3 | f7-e7 d7-d8 e7-e8 d8-d7 e0-e1 | e0-e1 (tempting) |

## 5. The task i10-g1

Red has a Chariot against two Elephants, and one of them attacks it. Kind `convert`, fallback F1c: the tree, then `forcing-attack(2)`, then `best-defence` in resist mode at depth 3 (`measured`: at most 5 pieces). At most 12 moves for a win in 5, R4 90 + R1 10. Two reference lines, both won in 5: they part at the second move and mate on different files.

| Item | Type | Position (seed) | Result | Right | Refused (reason) |
| --- | --- | --- | --- | --- | --- |
| i10-g1 | play TR | Kf0 Ra7 kd8 bi7,c5 | wins in 5 | a7-i7 | f0-e0 f0-f1 (hangs) · 14 moves (slow) · a7-d7 (taken i10.m2) · a7-e7 (taken) |
|  |  |  |  | after a7-i7 d8-e8: i7-c7 i7-i5 | 14 moves (slow) · i7-e7 (taken i10.m2) · i7-a7 (taken) |
|  |  |  |  | after a7-i7 d8-e8 i7-c7 c5-e7: f0-e0 | 11 moves (slow) · c7-e7 (taken i10.m2) · c7-c9 c7-c5 (taken i10.m1) |
|  |  |  |  | after a7-i7 d8-e8 i7-c7 c5-e7 f0-e0 e8-f8: c7-e7 | 12 moves (slow) · c7-c9 c7-c5 (taken) |
|  |  |  |  | after a7-i7 d8-e8 i7-c7 c5-e7 f0-e0 e8-f8 c7-e7 f8-f9: e7-f7 e7-e8 | 16 moves (slow) |
|  |  |  |  | after a7-i7 d8-e8 i7-i5 c5-a7: i5-e5 | 16 moves (slow) · i5-c5 (taken) |
|  |  |  |  | after a7-i7 d8-e8 i7-i5 c5-a7 i5-e5 e8-d8: f0-e0 | 16 moves (slow) · e5-c5 (taken i10.m1) · e5-e8 (taken i10.m2) |
|  |  |  |  | after a7-i7 d8-e8 i7-i5 c5-a7 i5-e5 e8-d8 f0-e0 a7-c9: e5-d5 | 17 moves (slow) |

**§5.7 checks** (`verify-practical.ts i10 --runs 20`, regime fallback, 2026-12-25): all pass. The reference player passes 20 of 20 runs with 100 points. The naive learners N1 and N2 fail 20 of 20 each. Item 3 (narrow positions) is n/a by ruling F: without the win R4 stays below the pass mark. The second plan passes 20 of 20. No run was void (0 of 80).

## 6. Check pool

G0, no help. `objective` is the lesson (c01–c04 `i10l1`, c05–c08 `i10l2`, c09–c12 `i10l3`, c13–c16 `i10l4`). Critical: `i10-c06` (the natural block is mate in one), `i10-c09` and `i10-c12` (the Chariot is attacked, and every wrong option loses it).

| Item | Type | Position (seed) | Result | Right | Refused (reason) |
| --- | --- | --- | --- | --- | --- |
| i10-c01 | decision G0 | Kd0 Pe6 kf7 af9 | wins in 4 | d0-e0 | d0-d1 (gone) · e6-e7 (taken i10.m2) · e6-d6 (gone i10.m1) · e6-f6 (out i10.m2) |
| i10-c02 | decision G0 | Kf0 Pd6 ke8 ad7 b | holds | e8-d8 | e8-e9 (loses i10.m1) · e8-e7 (loses) |
| i10-c03 | combination G0 | Kf1 Pc9,f8 kd8 ad7 swap | wins in 3 | f8-e8 d2-e1 f1-e1 d1-d2 e8-e7 | f1-e1 (tempting) |
| i10-c04 | choice G0 | Kd0 Pc9,d8 ke9 ae8 | wins in 2 | d0-e0 | d8-e8 i10.m2 · c9-d9 i10.m2 · d8-c8 i10.m1 |
| i10-c05 | decision G0 | Kf1 Pb8 kf9 af7 | wins in 4 | b8-c8 | f1-e1 f1-f2 f1-f0 b8-a8 (gone) · b8-b9 (last i10.m3) |
| i10-c06 | decision G0 critical | Kf1 Pd6 ke7 af9,d7 b swap | holds | d2-e1 | e2-e1 (loses) · f0-e1 (loses1) |
| i10-c07 | combination G0 | Kf0 Pg9,c8 ke9 af7 swap | wins in 2 | c1-d1 f2-e1 f9-e9 | g0-f0 (tempting) |
| i10-c08 | decision G0 | Kf1 Pe6 kd8 be7 | wins in 2 | e6-e7 | f1-e1 f1-f2 f1-f0 e6-d6 e6-f6 (gone) |
| i10-c09 | choice G0 critical | Kf1 Rd7 kf8 ae8,f7 | wins in 2 | d7-d8 | d7-f7 i10.m2 · f1-e1 b08.m1 |
| i10-c10 | combination G0 | Kf1 Re5 kd7 af7 bc5 swap | wins in 2 | f8-e8 c4-e2 e4-d4 # | e4-e2 (tempting) |
| i10-c11 | combination G0 | Ke0 Rf7 kd8 bg5 | wins in 2 | f7-f6 g5-i7 f6-d6 # | f7-f8 (tempting) |
| i10-c12 | choice G0 critical | Kf1 Re7 kd8 bg9 swap | wins in 4 | e2-g2 | e2-e1 i10.m2 · e2-d2 i10.m2 · f8-e8 b08.m1 |
| i10-c13 | decision G0 | Kf0 Pe8,c7 ke7 af9 | wins in 4 | e8-d8 e8-f8 | f0-f1 c7-b7 (hangs) · c7-c8 (hangs i10.m3) · c7-d7 (taken i10.m2) · e8-e9 (last i10.m3) |
| i10-c14 | decision G0 | Kf1 Pf7 kf9 ae8 swap | wins in 3 | f2-f1 | f8-e8 f8-f7 f8-f9 (hangs) |
| i10-c15 | choice G0 | Kf2 Pb9,f8 kd9 bi7 | wins in 2 | f8-e8 | b9-c9 i10.m2 · f8-f9 i10.m3 · f2-e2 i06.m3 |
| i10-c16 | combination G0 | Kf1 Pe8,d6 kd9 af9 swap | wins in 3 | e1-f1 d0-e0 f1-f0 e0-d0 d3-d2 | e1-e0 (tempting) |

## 7. Misconceptions

| Id | Idea | Card | Where it is answered |
| --- | --- | --- | --- |
| `i10.m1` | The General must hide in an endgame | `i10l1-01`, `i10l1-10` | tables in which only a General move wins and the learner moves another piece quietly; in the holds, the step back to the home rank |
| `i10.m2` | A check is the fastest way to win | `i10l4-01` | every check that gives the win away. `i10l4-08` and `i10-c14` show the other side: there the check is the only move that wins |
| `i10.m3` | The Soldier should always go forward (an addition to 02 i10) | `i10l2-02` | steps to the last rank, and steps forward where only a step to the side wins |

Four choices also use older ones: `b07.m1` (a capture that wins more slowly, `i10l3-06`), `b08.m1` (the own plan while the Chariot is attacked, `i10-c09`, `i10-c12`) and `i06.m3` (a quiet preparing move that leaves the General a way out, `i10-c15`).

## 8. Marked points

02 i10 asks for guided combinations "with the General's flight points marked". `flightPoints: true` does it: the board marks the points the enemy General could go to, on every position the item shows, and a line under the prompt says how many there are. The learner sees which moves take points away. It is
help, so only the G2 items have it (five combinations and the two guided "restrict" decisions; the independent one, `i10l4-07`, shows no marks). The engine computes the points (`src/lessons/flight.ts`).

## 9. Texts

The texts were written by Codex from fact sheets. `pilot-i10-texts.test.ts` lists every move that a text names as part of a line on the board and marks each claim about it: the only legal move, the only winning move, checkmate, no legal move, how many points are left, how many moves the win takes (or only that it takes longer), "the win can
no longer be forced". Every mark is proven on the board. The phrases of these claims are listed for both languages (`PHRASES`): a text with such a phrase needs the mark, and a mark needs the phrase. Claims without a move have their own proof (`SAYS`), and the texts without any claim are listed (`PLAIN`). Hints and common errors name no move, tempting texts no right one.
