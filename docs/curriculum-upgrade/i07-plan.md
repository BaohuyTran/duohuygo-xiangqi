# Unit i07: plan (S3.6.c)

This is the plan of unit i07 "Tactical defence, exchanges and counter-threats", written and built on 2026-12-23. It fixes positions, item types,
sources, misconceptions, the check pool, the practical task and the proofs. Its decisions are in §12 and in DECISIONS D20.
It contains no final wording. The texts are in `src/i18n/messages.ts`.

| Part | File |
| --- | --- |
| Positions from seeds, threats, ways to defend (test-only) | `src/content/i07-patterns.ts` |
| Test of the classifiers, the seeds and the old lessons | `src/content/i07-patterns.test.ts` |
| The items as data, their facts and their drafts with text keys | `scripts/i07-items.ts` |
| Seed search and re-proof of this plan | `scripts/generate-i07.ts` |
| Writer of the two content files | `scripts/build-i07.ts` |
| Proofs of the built unit | `src/content/pilot-i07.test.ts`, `pilot-i07-defence.test.ts`, `pilot-i07-task.test.ts`, `pilot-i07-texts.test.ts`, `i07-test-lib.ts` |

The engine rows in this plan are generated. These commands prove them again (they write nothing):

```
npx tsx scripts/generate-i07.ts plan                 # all items, their rows, the move lines in this document, the validators
npx tsx scripts/generate-i07.ts plan --part 0/6      # every sixth item; parts 0 to 5 can run at the same time
npx tsx scripts/generate-i07.ts show i06:2097:mix:def fork:2927:rhlean:black   # board and facts of single positions
npx tsx scripts/verify-practical.ts i07 --runs 20    # the §5.7 checks of the practical task
npx tsx scripts/verify-lines.ts i07                  # the line i07l4-04
```

## 1. Summary

- **Lessons:** four, as in 02 §i07. 26 practice items (7 · 6 · 6 · 7) and 7 cards. 15 practice items are played as Black (58 %).
- **Practical task:** `i07-g1`, a hold task as Black (F1, cap 4, R5 90 + R1 10). It passes all §5.7 checks (§6).
- **Old lessons:** `u9l3` and `u11l3` ask only whether the mate is stopped. Under the rule of this course all of their stored answers lose, within two or three
  moves or by material. Both cards stay. Two exercises are used with a repair, five are dropped, two were planned for a07 (§4).
- **Misconceptions:** `i07.m1` ("any move that stops the threat is fine"), `i07.m2` ("a counter-attack always beats defence") and `i07.m3` ("any trade helps the
  defender", an addition to design 02). Each has a card, tagged wrong answers in lessons and tagged wrong answers in the check pool.
- **New for the learner:** an arrow shows the opponent's threat on cards and on the most guided items (field `threat`, §2).
- **Check pool:** 16 items, 4 per lesson, 15 defences and one faster attack, 12 critical (§5).
- **Unit pool:** 3 more decisions (`i07-p01` to `-p03`).
- **Proof time:** about 105 seconds for the five test files of the unit with 3 test workers (§9).

## 2. How to read the tables

- Moves are in ICCS squares, always from the item's own position. `+` is check, `#` is checkmate. (Learners see traditional notation.)
- "13p −1" = 13 pieces, the learner is 1 point behind (Chariot 9, Cannon 4.5, Horse 4, Advisor and Elephant 2, Soldier 1).
- "threat" = what the opponent plays if the learner does nothing. "g6-g9#" is mate in one. "a9-a0+ and mate in two" is the only first move of a mate in two.
  "fork c5-d5 c5-c0+ (d5 c0)" lists every capture that wins at least 2 points within four plies, and the pieces that are hit.
- "holds" = every accepted move and the way it works (§8). "(later in the line)" = the threatened attack is still possible, but it no longer wins.
- "stops it but loses" = the threatened move does not work any more, and the learner is mated within two moves or loses at least a point anyway (`i07.m1`).
  "too slow" = the move makes a threat of its own, but the opponent's threat comes first (`i07.m2`). "wrong trade" = the move loses
  despite taking a Chariot, Horse or Cannon worth at least the capturing piece's value minus half a point (`i07.m3`). A legal move that is not listed loses as well and shows none of the three ideas.
- "tempting" = a wrong move with what it allows. For choices the row ends with the offered moves and their tags.
- The line and the task have several positions, divided by " · ".

**The arrow.** `ExerciseMeta.threat` is a move of the opponent. The board draws it as an arrow and a line under the prompt names it, both until the learner moves. The validator
allows it on cards and on `move`, `decision` and `combination` items, only with assistance G2, only as a legal move of the side that is not to move, and
the unit test proves that it is the threat the engine finds. At G1 and G0 the learner has to find the threat, because that is the first step of every defence.

**Keys, unless a note says otherwise.** Card `<id>.text`. Explanation `<id>.x`. Tempting text `<id>.tempt`. Choice options `<id>.ok` and `<id>.<move>`.
Positions of the task and the line `<id>.n<move number>[a|b].<move>` and `.reply`.

| Item | G2 and G1 prompt | G0 and check-pool prompt | Feedback (not at G2) |
| --- | --- | --- | --- |
| Stop the mate (`move`, `decision`) | `i07.p.one`, `.two`, `.trade`, `.later` | `a03.n.<side>` | `i06.fb.stop.*`, `i07.fb.trade.*`, `i07.fb.later.*` |
| Two pieces attacked, or mate and a piece | `i07.p.fork`, `.counter`, `.time` | `a03.n.<side>` | `i07.fb.trade.*`, `i07.fb.counter.*` |
| Mate first (`combination`) | `i07.p.race` | `a03.n.<side>` | `i07.fb.race.*` |
| Which move is best? (`choice`) | – | `i01.n.c.<side>` | per option |
| Two threats in a row (`line`) | `i07.p.line` | – | `i07.fb.later.*` |

Prompts of the check pool and of all G0 items do not say that there is a threat (as in i06, D19). In a decision every row has a reason of its own.
Lesson and unit-pool decisions also have an explanation with the moves of their position. Check-pool decisions do not: assessments never show it.

**Nature:** an item is `quiet` when all its accepted moves are quiet (no check, no capture), as in i05 and i06. **Strands:** the three faster attacks are `TC`, everything else is `DE`.

## 3. Lessons

| Lesson | Cards | Practice | Types | Ladder in order | Black | Old rows |
| --- | ---: | ---: | --- | --- | ---: | --- |
| i07l1 Stop the threat | 2 | 7 | move `defend` 4, decision 3 | G2 G2 G1 G1 G1 G0 G0 | 4 | `u9l3#0`, `u11l3#0` (cards), `u9l3#5`, `u11l3#1` (repaired) |
| i07l2 Defend by exchange | 2 | 6 | move `defend` 2, decision 3, choice 1 | G2 G2 G1 G1 G0 G0 | 3 | – |
| i07l3 Counter-threats | 2 | 6 | combination 2, decision 3, choice 1 | G2 G2 G1 G1 G0 G0 | 4 | – |
| i07l4 Choose the defence | 1 | 7 | decision 4, line 1, choice 1, play 1 | G2 G2 G1 G1 G0 G0 TR | 4 | – |
| Unit pool | – | 3 | decision 3 | G1 G1 G1 | 1 | – |

### i07l1 Stop the threat

| Id | Type · assist | Side | Source | Engine facts | Misconceptions | Notes |
| --- | --- | --- | --- | --- | --- | --- |
| i07l1-01 | learn | Red | `u9l3#0` | 6p −9.5; threat b3-f3#; stops it g9-e8 (then mate in two); 12 legal | `i07.m1` | Card for `i07.m1`, position of the old card. Only the Horse move stops the mate in one, because it stands between the Generals and lets the red General step to the middle. Mate in two follows: `g9-e8 b3-b1+ f1-f2 g8-g2#`. The text asks to look for the next threat too. |
| i07l1-02 | move, defend 2 · G2 | Red | `u9l3#5` | 11p −11.5; threat g2-f2#; stops it c3-f3+, e4-f4 (then mate in two); 31 legal | – | Old position with a Red Soldier added on d5 (§4). `c3-f3+ f9-e9 d5-c5` takes the Chariot, `c3-f3+ d8-f8` blocks. `e4-f4` stops the mate in one but allows mate in two (`e4-f4 c5-c3 g0-i2 c3-e3#`), so the goal needs `depth: 2`. |
| i07l1-03 | move, defend 2 · G2 | Black | `i06:2029:rh:def` | 8p −1; threat b3-b9#; holds g7-g0+ (check), e9-f9 (step), e9-d9 (step); too slow g7-g4 g7-g3; 13 legal | – | The General steps aside and can leave the back rank when the check comes: `e9-f9 b3-b9+ f9-f8`, `e9-d9 b3-b9+ d9-d8`. The check `g7-g0+ e0-e1` holds too. |
| i07l1-04 | move, defend 2 · G1 | Black | `i06:1380:tr:def` | 13p −1; threat i7-g8#; holds b3-f3+ (check), b3-g3 (guard), b3-b1+ (check), e8-f9 (exit), e8-f7 (file), e8-d7 (exit); too slow b3-b0 e7-g9 e7-g5; 24 legal; tempting b3-b0 (then i7-g8#) | – | Three kinds of answer. An Advisor move opens an exit: `e8-f9 i7-g8+ e9-e8`, `e8-f7 i7-g8+ e9-f9`, `e8-d7 i7-g8+ e9-e8`. The Chariot takes the Horse when it checks: `b3-g3 i7-g8+ g3-g8`. Checks first: `b3-f3+`, `b3-b1+`. Tempting `b3-b0 i7-g8#`. |
| i07l1-05 | learn | Red | `u11l3#0` | 12p −3; threat d3-b2+ and mate in two; stops it d1-d0 (error), d2-e1 (error); 15 legal | – | Card, position of the old card. Shows the threat with both answers of the General, `d3-b2+ d1-e1 a0-a1#` and `d3-b2+ d1-d0 a0-c0#`, and asks the two questions "which check, and where can the General go?". Both moves that prevent it lose 5 points, so the card discusses only the answers to the check. |
| i07l1-06 | move, defend 2 · G1 | Red | `u11l3#1` | 12p +2; threat d3-b2+ and mate in two; stops it d2-e1, h3-e3; 19 legal; tempting f0-e1 (then d3-b2#) | – | Old position with two pieces changed (§4). `d2-e1` leaves the Horse alone between the Generals, so it cannot give the check on b2 any more. `h3-e3` takes the Soldier that closes the middle: `h3-e3 d3-b2+ d1-e1 a0-a1+ e1-e2`. Tempting `f0-e1 d3-b2#`: the Advisor closes the General's exit. |
| i07l1-07 | decision · G1 | Red | `i06:356:mix:def:black` | 14p −1; threat h3-f2+ and mate in two; holds d0-e1 (guard), f0-e1 (guard), d5-e5+ (check), d5-d1 (later in the line); stops it but loses d5-f5 d5-g5 d5-h5; too slow d5-c5 d5-d9; 22 legal; tempting d5-f5 (loses material) | `i07.m1`, `i07.m2` | Threat `h3-f2+ e0-e1 h2-h1#`. An Advisor takes the Horse when it checks: `d0-e1 h3-f2+ e1-f2`, `f0-e1 h3-f2+ e1-f2`. `d5-d1 h3-f2+ d1-f1` comes back to stand on the Horse's leg. `d5-e5+` checks first. Tempting `d5-f5 h3-f2+ f5-f2 h2-f2`: takes the Horse and loses the Chariot. |
| i07l1-08 | decision · G0 quiet | Black | `i06:6571:mix:def` | 14p 0; threat b2-d2#; holds g5-e4 (guard); stops it but loses c5-c4 g5-f3 g5-e6 a9-a8 a9-a7 a9-a6 a9-a4 f9-e8; 17 legal; tempting a9-a4 (mate in two) | `i07.m1` | `g5-e4 b2-d2+ e4-d2+`: the Horse guards the mating point. Tempting `a9-a4 b2-d2+ a4-d4 d2-d4#`. |
| i07l1-09 | decision · G0 quiet | Black | `i06:75:mix:def` | 11p −1; threat b6-b9+ and mate in two; holds e9-d9 (step); stops it but loses c8-d8 c8-e8 c8-b8 c8-c9 f9-e8; 14 legal; tempting c8-b8 (loses material) | `i07.m1` | Threat `b6-b9+ c8-c9 b9-c9#`: the Elephant must stay between the Generals and the Chariot is taken with mate. `e9-d9 b6-b9+ e7-c9`: with the General off the file the Elephant can block. Tempting `c8-b8 b6-b8`. |

### i07l2 Defend by exchange

| Id | Type · assist | Side | Source | Engine facts | Misconceptions | Notes |
| --- | --- | --- | --- | --- | --- | --- |
| i07l2-01 | learn | Black | `i06:41356:rr:def` | 9p +0.5; threat d8-d9#; holds g9-g8 (exchange); stops it but loses f9-e8; too slow b9-b8; 17 legal | – | Card. `g9-g8 d8-g8` is an even exchange of the Chariot that controls the palace rank; the other one cannot mate alone. `f9-e8 d8-e8+ e9-f9 g8-f8#` stops the mate in one only. |
| i07l2-02 | move, defend 2 · G2 | Black | `i06:55096:rrfull:def` | 14p −1; threat d8-d9#; holds d9-d8 (exchange); stops it but loses d9-c9 d9-b9 d9-a9 f9-e9; too slow d6-c6 d6-b6 d6-a6 d6-d7 d6-d4 d6-d3 d6-d2 d6-d1 d6-d0 e6-h6; 28 legal | – | `d9-d8 g8-d8`: takes the Chariot that would mate. |
| i07l2-03 | move, defend 2 · G2 | Red | `i06:48794:rr:def:black` | 15p +1; threat g0-g1#; holds h4-h0 (exchange); stops it but loses h4-g4; too slow a5-a0; 40 legal | – | `h4-h0 g0-h0`: the exchange removes the Chariot that covers the back rank; after `h4-h0 g0-g1+ f1-f0` the General has its square back. |
| i07l2-04 | learn | Black | `i06:117517:mix:def` | 13p −1; threat a8-a9#; holds a9-a8 (exchange); stops it but loses b5-c5 b5-d5 a9-b9 a9-c9 a9-d9 f9-e8; wrong trade b5-b8; 25 legal | `i07.m3` | Card for `i07.m3`: two exchanges of Chariots are possible. `a9-a8 b8-a8` removes the attacker. `b5-b8 a8-a9+ e9-e8 a9-f9` takes the wrong one and loses a Chariot and an Advisor for a Chariot. |
| i07l2-05 | decision · G1 | Red | `i06:8939:mix:def:black` | 15p 0; threat i4-g3#; holds g5-i4 (exchange); stops it but loses e1-d2 e1-d0 g5-e4 d6-d3; too slow e2-g4 d6-h6 d6-i6 d6-c6 d6-b6 d6-a6 d6-d4; 29 legal; tempting d6-d3 (loses material) | `i07.m1`, `i07.m2` | `g5-i4 i2-i4` exchanges the Horse that would mate. Tempting `d6-d3 i4-g5`; the strongest answer is `d6-d3 i4-h2+ f1-f2 h2-g4+ f2-f1 i2-i1#`. |
| i07l2-06 | decision · G1 | Red | `fork:66357:rhlean` | 12p +2.5; threat fork g7-f9 g7-i8 e8-f9 e9-f9 (f9 i8); holds f9-g7 (exchange); too slow i8-h8 i8-g8 i8-i9 i8-i7 i8-i5 i8-i4 i8-i3 i8-i2 i8-i1 i8-i0; wrong trade f9-e7; 23 legal; tempting f9-e7 (loses material) | `i07.m2`, `i07.m3` | A fork, no mate. `f9-g7 e7-g7` takes the forking Horse, the Cannon takes back. Tempting `f9-e7 g7-i8` (`i07.m3`): it wins a Cannon and loses a Chariot. |
| i07l2-07 | choice · G0 quiet | Black | `i06:183211:mix:def` | 15p −0.5; threat f6-g8#; holds h9-f9 (stop); stops it but loses c7-c8 e8-f9 e8-f7 e8-d7 e9-f9 h9-g9 h9-h8; too slow c7-c6; wrong trade c7-h7 h9-h7; 23 legal; right h9-f9; wrong h9-h7 (then f6-g8#) [i07.m3], c7-h7 (then f6-g8#) [i07.m3], e9-f9 (loses material) [i07.m1] | `i07.m1`, `i07.m3` | Compare two captures and a General move with a pin. `h9-f9` pins the Horse against its own General, so the mating move is not legal any more. Both captures of a Chariot come too late: `h9-h7 f6-g8#`, `c7-h7 f6-g8#` (`i07.m3`). `e9-f9 h7-h9+` loses the Chariot (`i07.m1`). |
| i07l2-08 | decision · G0 | Black | `i06:99385:mix:def` | 12p −1; threat h5-h9#; holds h9-h5 (exchange); stops it but loses c7-e8 c9-e7 e9-d9 h9-i9 h9-g9 h9-f9 h9-h8 h9-h7 h9-h6; too slow c7-e6; 21 legal; tempting h9-i9 (loses material) | `i07.m1`, `i07.m2` | `h9-h5 g7-h5`: takes the attacker first. Tempting `h9-i9 h5-e5+`: avoids the exchange and loses a Soldier. |

### i07l3 Counter-threats

| Id | Type · assist | Side | Source | Engine facts | Misconceptions | Notes |
| --- | --- | --- | --- | --- | --- | --- |
| i07l3-01 | learn | Red | `i06:6578:mix` | 10p +1.5; threat g9-i7 (i7); holds i6-h6 (guard), i6-c6 (counter: g9-i7 c6-c9#), i6-b6 (counter: g9-i7 b6-b9#), i6-a6 (counter: g9-i7 a6-a9#), i7-h7 (away), i7-g7 (away), i7-e7 (away), i7-i8 (away), i7-i9+ (check); stops it but loses i7-f7; too slow i6-g6 i6-f6 i6-e6; 27 legal | – | Card. The Cannon on i7 is attacked. `i6-c6 g9-i7 c6-c9#`: the quiet Chariot move threatens mate, so there is no time to take. The best answer is `i6-c6 d9-e9 i7-i8`: the General leaves its Chariot without protection, and the Cannon, now safe, attacks it over the Advisor. Whatever the opponent answers, the learner is at least 2 points up ten plies later. Five Cannon moves hold as well but win nothing. The exception is `i7-f7 e8-f7`: the Cannon is lost. So the text says only that the Cannon can be moved to safety. |
| i07l3-02 | combination · G2 | Red | `arena:100730:duel` | 12p +0.5; threat b4-b0#; first g8-d8+ d9-e9 h8-e8#, the only reply | – | Both sides threaten mate. `g8-d8+ d9-e9 h8-e8#`: two checks, and the opponent never gets to play `b4-b0#`. |
| i07l3-03 | decision · G2 quiet | Black | `fork:2927:rhlean:black` | 10p +4; threat fork f2-e1 d3-e1 d3-b2 (e1 b2); holds b2-c2 (counter: f2-e1 c2-c0#), b2-d2 (counter: f2-e1 d2-d3), b2-b0 (counter: f2-e1 b0-c0#); too slow f7-e8 e9-f9 e9-d9; 18 legal | `i07.m2` | The Horse on e1 and the Chariot are attacked at once. `b2-c2 f2-e1 c2-c0#` and `b2-b0 f2-e1 b0-c0#` mate on the back rank; `b2-d2 f2-e1 d2-d3` wins a Horse for the Horse. |
| i07l3-04 | learn | Black | `arena:7126:duel:black` | 11p +1; threat h6-f6#; holds i1-f1 (guard), g2-f2 (guard); stops it but loses g2-g6 g2-g7 d9-e8 f9-e8; too slow i1-h1 i1-e1 i1-c1 i1-b1 i1-a1 i1-i0 g2-h2 g2-e2 g2-c2 g2-b2 g2-a2 g2-g5 g2-g0 c5-c4; 31 legal | `i07.m2` | Card for `i07.m2`: 14 moves make a threat of their own, and all of them are mated at once, for example `i1-i0 h6-f6#`. The two moves that hold are quiet: `i1-f1 h6-f6+ f1-f6`, `g2-f2 h6-f6+ f2-f6`. |
| i07l3-05 | combination · G1 | Black | `arena:1345163:lean:black` | 15p −1.5; threat f8-f9#; first h1-h0+ e2-g0 h0-g0#, the only reply; tempting h1-f1+ (loses material) | – | `h1-h0+ e2-g0 h0-g0#`: the Elephant is the only reply and is taken with mate. Tempting `h1-f1+ f0-e0`. |
| i07l3-06 | decision · G1 | Red | `i06:3859:mix:def:black` | 11p −1; threat h2-d2#; holds a1-a8+ (check); stops it but loses d0-e1 f0-e1 g0-e2 a1-a2; too slow a1-b1 a1-c1 a1-a3; 16 legal; tempting a1-b1 (then h2-d2#) | `i07.m1`, `i07.m2` | Two threats at once: mate, and the Chariot on a1. `a1-a8+ e8-e9 d0-e1` and `a1-a8+ e8-e7 d0-e1`: the check saves the Chariot, then the Advisor stops the mate. The Advisor at once loses the Chariot: `d0-e1 b3-a1`. Tempting `a1-b1 h2-d2#`. |
| i07l3-07 | choice · G0 | Black | `i06:13620:mix:def` | 14p −1.5; threat c6-c9#; holds d5-c5 (guard), i8-i1+ (check); stops it but loses e8-f9 e8-f7 e8-d7 e9-f9; too slow d5-b5 d5-d6 d5-d8 d5-d0 i8-f8; 33 legal; right d5-c5; wrong d5-d0 (then c6-c9#) [i07.m2], i8-f8 (then c6-c9#) [i07.m2], e8-f9 (loses material) [i07.m1] | `i07.m1`, `i07.m2` | `d5-c5 c6-c9+ c5-c9`: the Chariot goes behind the Cannon. (`i8-i1+` holds as well and is not offered.) Attacks that come too late (`i07.m2`): `d5-d0 c6-c9#`, `i8-f8 c6-c9#`. `e8-f9 b8-i8` loses a Chariot (`i07.m1`). |
| i07l3-08 | decision · G0 | Black | `i06:11048:mix:def` | 15p 0; threat i6-f6#; holds f8-f9 (step), c9-c1+ (check); stops it but loses d7-d8 d7-d6 e7-c5 c9-c8 c9-c6; too slow d7-b7 d7-a7 d7-d5 c9-b9; 21 legal; tempting c9-b9 (then i6-f6#) | `i07.m1`, `i07.m2` | A quiet step and a check, both right: `f8-f9 i6-f6+ f9-e9`, `c9-c1+ e1-e0`. So "always counter-attack" is not the lesson. Tempting `c9-b9 i6-f6#`. |

### i07l4 Choose the defence

| Id | Type · assist | Side | Source | Engine facts | Misconceptions | Notes |
| --- | --- | --- | --- | --- | --- | --- |
| i07l4-01 | learn | Black | `i06:2097:mix:def` | 11p 0; threat d6-f7#; holds d9-d7 (guard); stops it but loses d9-c9 d9-b9 d9-a9 d9-d8 d9-d6; 9 legal | `i07.m1` | Card for `i07.m1`: six moves stop the mate, five of them lose material. `d9-d6 f6-d6` loses the Chariot; `d9-c9 d6-f7+ e9-d9 f6-d6+ e8-d7 d6-d7#`. Only `d9-d7 d6-f7+ e9-d9 f6-d6 d7-d6` holds. |
| i07l4-02 | decision · G2 quiet | Black | `i06:10197:mix:def` | 9p −2; threat h4-h8#; holds f9-g9 (exit); stops it but loses f8-e8 f9-h9 f9-i9 f9-e9 f9-d9 f9-c9 f9-b9 f9-a9; 12 legal | `i07.m1` | Every Chariot move opens an exit: after `f9-g9 h4-h8+ f8-f9` the Chariot stands beside the General and shields it. The others lose material: `f9-e9 h4-h8+ f8-f9 h8-h9+` (the same on d9 and a9), `f9-h9 h4-h9`, `f9-b9 a7-b9`, `f9-c9 a7-c8`, `f9-i9 h4-h8+ f8-f9 h8-h7`. |
| i07l4-03 | decision · G2 quiet | Red | `i06:6838:mix:def:black` | 11p 0; threat c0-c1#; holds e1-f1 (step); stops it but loses e1-d1 h2-d2 h2-c2 b4-c4 b4-d4 b4-b1; too slow h2-e2 h2-h7 b4-e4 b4-b7 b4-b0; 36 legal | `i07.m1`, `i07.m2` | `e1-f1 c0-c1+ f0-e1`: the General protects the attacked Advisor and that Advisor can block. A move that only guards the mating point loses the Advisor: `h2-d2 c0-f0`. |
| i07l4-04 | line · G1 quiet | Black | `i06:6992:mix:def` | 12p +2; threat g6-g9#; holds g9-i7; 9 legal · after g9-i7 g6-c6: threat c6-c9+ and mate in two; holds c9-e7; 10 legal | `i07.m1` | Line of two threats. `g9-i7 g6-g9+ i7-g9`: the Elephant can return and take the Chariot. After `g9-i7 g6-c6` the same threat comes on the other side: `g9-i7 g6-c6 c9-e7 c6-c9+ e7-c9`. Tempting `f8-h8 g6-g9+`: an exit for the General, but the Elephant is lost. |
| i07l4-05 | decision · G1 | Red | `i06:4311:mix:def:black` | 14p +0.5; threat g4-g0#; holds g0-i2 (guard), g0-e2 (guard), a6-a8+ (check); stops it but loses c0-e2 e0-f0 e0-d0 c6-e6; too slow a6-a5 c6-d6 c6-f6 c6-g6 c6-h6 c6-c7 c6-c8 c6-c9 c6-c5 c6-c4 c6-c3 c6-c2 c6-c1; wrong trade c0-a2; 26 legal; tempting c0-e2 (loses material) | `i07.m1`, `i07.m2`, `i07.m3` | The attacked Elephant steps away and can come back to take the Chariot: `g0-e2 g4-g0+ e2-g0`, `g0-i2 g4-g0+ i2-g0`. The check `a6-a8+ e8-e9 g0-i2` works too. Tempting `c0-e2 a2-a0+`: the other Elephant guards the same point, but it opens the back rank, and mate follows (`c0-e2 a2-a0+ c6-c0 g4-g0+ e1-f0 a0-c0+ e0-e1 g0-g1#`). Wrong trade `c0-a2 g4-g0#`. |
| i07l4-06 | choice · G0 quiet | Black | `i06:6100:mixfull:def` | 16p +2; threat g7-g8#; holds f1-g1 (guard); stops it but loses b3-g3 f9-g9 f9-h9 f9-i9 f9-e9; too slow b3-b7; 29 legal; right f1-g1; wrong b3-g3 (loses material) [i07.m1], f9-g9 (loses material) [i07.m1], b3-b7 (then g7-g8#) [i07.m2] | `i07.m1`, `i07.m2` | `f1-g1 g7-g8+ g1-g8`: the attacked Cannon leaves and guards the mating point from behind the Chariot. Wrong: `b3-g3 g7-h7 g3-g1+ d1-d2 f9-g9 h0-f1` (the new threat, then the Cannon is lost), `f9-g9 g7-g9` (both `i07.m1`), `b3-b7 g7-g8#` (`i07.m2`). |
| i07l4-07 | decision · G0 quiet | Red | `arena:6533:duel` | 16p +1.5; threat b4-d4#; holds a7-a3 (back); stops it but loses d1-d0 e1-f2 e1-f0 e1-d0 a7-d7 a7-a4; too slow a7-a0; 27 legal; tempting a7-a4 (loses material) | `i07.m1`, `i07.m2` | `a7-a3 b4-d4+ a3-d3`: the Chariot blocks one move later. Tempting `a7-a4 b6-a4`: it guards the point and is taken by the Horse. |
| i07-g1 | play, hold · TR | Black | `i06:61735:rr:def` | 14p +0.5; threat f7-f8#; holds f8-f7; 23 legal, 1 pass the guard · after f8-f7 f6-f7: threat f7-f8#; holds e8-d8; 19 legal, 1 pass the guard · after f8-f7 f6-f7 e8-d8 f7-f8: in check; holds d9-e8, f9-e8; 3 legal, 2 pass the guard · after f8-f7 f6-f7 e8-d8 f7-f8 d9-e8 h9-h8: threat f8-f5+; holds e5-g5, e5-h5, e5-d5, e5-c5, e7-g6, d8-d9; counter-threat e5-h5, e7-g6; 22 legal, 7 pass the guard · after f8-f7 f6-f7 e8-d8 f7-f8 f9-e8 h9-h8: threat f8-f5+; holds e5-g5, e5-h5, e5-d5, e5-c5, e7-g6; counter-threat e5-h5, e7-g6; 21 legal, 6 pass the guard | – | Hold task. See §6 for all lines. |

### Unit pool

| Id | Type · assist | Side | Source | Engine facts | Misconceptions | Notes |
| --- | --- | --- | --- | --- | --- | --- |
| i07-p01 | decision · G1 | Black | `i06:91674:rr:def` | 15p −1; threat h8-h9#; holds d9-d8 (exchange); stops it but loses f6-e8 f6-h7 d7-e8; too slow a6-a8 f6-g8; 21 legal; tempting f6-g8 (then h8-h9#) | `i07.m1`, `i07.m2` | `d9-d8 h8-d8` exchanges the Chariot that controls the palace rank. If the mating Chariot checks instead, the General has room: `d9-d8 h8-h9+ e9-e8`. Tempting `f6-g8 h8-h9#`. |
| i07-p02 | decision · G1 | Red | `fork:4440:mixlean` | 13p +3; threat fork d6-f7 d6-b7 (f7 b7); holds b7-b9+ (check); too slow b7-b6 f7-e5; 26 legal; tempting f7-e5 (loses material) | `i07.m2` | A fork of Horse and Chariot. `b7-b9+ d9-d8 f7-e5`: the Chariot leaves with check, then the Horse is saved. Tempting `f7-e5 d6-b7`. |
| i07-p03 | decision · G1 | Red | `i06:93157:mix:def:black` | 14p 0; threat h4-h1#; holds a0-h0 (exchange); stops it but loses a0-g0 f1-e1 f2-e1 a6-g6 a6-h6; 32 legal; tempting a6-h6 (loses material) | `i07.m1` | `a0-h0 h4-h0` exchanges the attacker across the back rank; `a0-h0 h4-h1+ h0-h1` takes it. Tempting `a6-h6 h0-a0`. |

### How the misconceptions are taught

| Id | Cards | Tagged wrong answers in lessons and unit pool | In the check pool |
| --- | --- | --- | --- |
| `i07.m1` any move that stops the threat is fine | i07l1-01, i07l4-01 | 84 in 17 items | 71 in 14 items |
| `i07.m2` a counter-attack always beats defence | i07l3-04 | 56 in 14 items | 37 in 11 items |
| `i07.m3` any trade helps the defender | i07l2-04 | 4 in 3 items (i07l2-06, i07l2-07, i07l4-05) | 3 in 3 items (i07-c04, i07-c05, i07-c16) |

The numbers count table rows and choice options. The tag of a wrong move follows from the board (§8), so no text can call a move "too slow" that is really a bad trade.
Three things keep the lessons from teaching a wrong shortcut:

- Most accepted moves in i07l3 are checks or counter-threats, and the card i07l3-04 and the contrast i07l3-07 show counter-attacks that lose. In i07l3-08 a quiet step and a check are both right.
- Most accepted moves in i07l2 are exchanges, and i07l2-04, i07l2-06 and i07l2-07 show exchanges that lose. In i07l2-07 the right move is no exchange at all.
- A General step is right in i07l1-03, i07l3-08, i07l4-03, i07-c01, i07-c02 and i07-c10, and wrong in most other tables.

## 4. The old lessons u9l3 and u11l3

Both lessons ask "stop the mate in one" (`defend`) or "stop the mate in two" (`defend`, depth 2), and their judge accepts every move that does this. The course judges the whole
defence (§7). Under that rule every stored answer loses, and no other move of the position is better:

| Old row | Stored answer | What the engine shows | Used | New id |
| --- | --- | --- | --- | --- |
| `u9l3#0` | card | the only move that stops `b3-f3#` allows mate in two | kept, new text: "look for the next threat" (`i07.m1`) | i07l1-01 |
| `u9l3#1` | `g9-e8` | same position as the card: `g9-e8 b3-b1+ f1-f2 g8-g2#` | dropped | – |
| `u9l3#2` | `i4-e4` | loses the Chariot for a Cannon: `i4-e4 c3-d3+ d2-e2 d3-e3+ e2-d2 e3-e4` | dropped | – |
| `u9l3#3` | `f2-e2` | two mating threats; `f2-e2 g3-e3+ e2-f2 c5-c2#` | dropped | – |
| `u9l3#4` | `d5-d7+` | two mating threats; `d5-d7+ e8-d7 i2-g0 f1-h1` leaves no legal move | dropped | – |
| `u9l3#5` | `c3-f3+` | stops two moves, then mate in three: `c3-f3+ f9-e9 f3-d3 d1-f1 g0-i2 g2-f2#` | repaired: a Red Soldier on d5 | i07l1-02 |
| `u11l3#0` | card | the threat `d3-b2+ d1-e1 a0-a1#` | kept, new text | i07l1-05 |
| `u11l3#1` | `d1-d0` | both moves that stop the mate lose 5 points: `d1-d0 a0-c0+ d0-d1`, `d2-e1 e3-f3 e1-d0 a0-c0` | repaired: a Chariot on h3 in place of the Horse f3, Elephant c0 to g4; now two moves hold | i07l1-06 |
| `u11l3#2` | `e1-d1` | loses 6.5 points: `e1-d1 h5-e5 d0-e1 f4-d5 b6-d5 e5-d5+` | dropped | – |
| `u11l3#3` | `a0-a3` | mate in three: `a0-a3 h3-h2+ e2-e1 b4-c2+ e1-d1 f0-d0#` | not i07 (05 §4: a07 pool) | – |
| `u11l3#4` | `d8-d9+` | mate in three: `d8-d9+ e9-e8 f2-f1 b0-d1 f0-g0 g4-f4#` | not i07 (05 §4: a07 pool) | – |

`src/content/i07-patterns.test.ts` pins this result. **For a07:** its pool cannot take `u11l3#3` and `#4` as they are.

**Rules of 05.** T2 holds: i07l1 keeps the card of each old lesson at its old position (`legacyRef`) and one repaired exercise of each (`derivedFrom`, transform `edit-pieces`), so the planned
targets of `LEGACY_MAP` (`u9l3` and `u11l3` → `i07l1`) need no change. FB: every exercise has its own explanation, and the G1 items the four feedback parts. LEAK: the old rows stand
only on cards, at G2 and at G1. BLK: met by new Black items.

## 5. Check pool i07-check

| Objective | Items | Types | Threats |
| --- | --- | --- | --- |
| i07l1 | c01–c04 | decision 4 | mate in one 2, mate in two 2 |
| i07l2 | c05–c08 | decision 3, choice 1 | mate in one 3, fork 1 |
| i07l3 | c09–c12 | decision 2, choice 1, combination 1 | mate in one 3, fork 1 |
| i07l4 | c13–c16 | decision 3, choice 1 | mate in one 4 |

9 items are played as Black and 7 as Red. All are G0, without hints, arrows or highlights. No position comes from an old lesson, and none is a near duplicate of any stored position.
**Critical** are the 12 items with a threatened mate in one: a learner who misses it loses the game at once. A mate in two, a fork or a missed fork costs less, so these four are not critical.
A form has 8 items, 6 of its own and 2 from earlier units. Over 200 seeds the real form builder always gave a first form and a second form without a repeated item, each with all four
objectives, at least 3 Black items, 2 quiet items and 2 critical items of the unit. A third form repeats two items.

| Id | Type · assist | Side | Source | Engine facts | Misconceptions | Notes |
| --- | --- | --- | --- | --- | --- | --- |
| i07-c01 | decision · G0 critical quiet | Black | `i06:1678:mix:def` | 10p −2; threat c5-d5#; holds g1-d1 (guard), f4-d4 (guard), d9-d8 (step); stops it but loses f4-f5 f4-f6 f4-f7 f4-f8; too slow g1-f1 g1-c1 g1-g2 g1-g0 f4-e4 f4-c4 f4-f2; 28 legal; tempting f4-f8 (loses material) | `i07.m1`, `i07.m2` | Three ways to hold: `g1-d1 c5-d5+ d1-d5`, `f4-d4 c5-d5+ d4-d5`, `d9-d8 c5-d5+ d8-e8`. Tempting `f4-f8 c8-e7+ d9-e9 c5-c9+ e9-e8 c9-c8+ e8-e7 c8-f8`. |
| i07-c02 | decision · G0 | Red | `i06:28:rh:def:black` | 13p +1.5; threat a9-a0+ and mate in two; holds f0-e0 (step), e2-c0 (later in the line), h4-d4+ (check), h4-c4 (later in the line); stops it but loses d2-e1 h2-g2 h4-b4 h4-a4; too slow h4-g4 h4-h3; 27 legal; tempting h2-g2 (loses material) | `i07.m1`, `i07.m2` | Threat `a9-a0+ e2-c0 a0-c0#`. `f0-e0 a9-a0+ e0-e1`, `e2-c0 a9-a0 h4-d4+`, `h4-d4+ e8-d7`, `h4-c4 a9-a0+ e2-c0`. Tempting `h2-g2 a9-a0+ f0-f1 a0-g0`. Mate in two, so not critical. |
| i07-c03 | decision · G0 quiet | Black | `i06:607:mix:def` | 9p 0; threat g6-f6+ and mate in two; holds e8-d7 (later in the line); stops it but loses d4-f4 d4-d6 e8-f7 f8-f9; too slow d4-g4; 22 legal; tempting d4-f4 (loses material) | `i07.m1`, `i07.m2` | Threat `g6-f6+ e8-f7 f6-f7#`. `e8-d7 g6-f6+ f8-e8`: the Advisor makes room. Tempting `d4-f4 g6-g9`: it guards and loses an Elephant. |
| i07-c04 | decision · G0 critical quiet | Red | `i06:262946:rh:def:black` | 14p −0.5; threat e4-d4#; holds f1-f4 (guard); stops it but loses d1-d0 e1-f2 e1-f0 f1-f3 h6-d6 h6-h4 h6-h3; too slow f1-f7 h6-f6 h6-e6 h6-c6 h6-h7 h6-h9; wrong trade g0-i2; 32 legal; tempting h6-d6 (loses material) | `i07.m1`, `i07.m2`, `i07.m3` | `f1-f4 e4-d4+ f4-d4`. Tempting `h6-d6 c3-c1+ d1-d0 c1-c0+ d0-d1 c0-g0`: it guards the same point and loses an Elephant to two checks. `g0-i2 e4-d4#` takes a Horse (`i07.m3`) and allows the mate. |
| i07-c05 | choice · G0 critical | Black | `i06:79499:rr:def` | 16p +1; threat c7-c8#; holds b3-f3+ (check), c8-c7 (exchange); stops it but loses b3-c3 c8-b8 c8-a8; wrong trade b3-b7; 25 legal; right c8-c7; wrong b3-b7 (loses material) [i07.m3], b3-c3 (loses material) [i07.m1], c8-b8 (loses material) [i07.m1] | `i07.m1`, `i07.m3` | `c8-c7 b7-c7`. (`b3-f3+` holds as well and is not offered.) Wrong: `b3-b7 c7-c8+` (`i07.m3`); `b3-c3 c7-c8+ c3-c8 e4-e5` and `c8-b8 b7-b8+ b3-b8 c7-c9` (`i07.m1`). |
| i07-c06 | decision · G0 critical | Black | `i06:3430:rr:def` | 12p +1.5; threat e5-e9#; holds h5-e5 (exchange); stops it but loses h5-h9 c7-e7 c7-c9 d8-e8 d8-f8 d8-g8 d8-h8 d8-i8 d8-c8 d8-b8 d8-a8 d8-d7 d8-d6; 33 legal; tempting d8-e8 (loses material) | `i07.m1` | `h5-e5 e4-e5`: the only move of 33. Tempting `d8-e8 e5-e8`: the block loses a Chariot. |
| i07-c07 | decision · G0 | Red | `fork:210417:mixlean` | 17p +4; threat fork c5-d5 c5-c0+ (d5 c0); holds d5-c5 (exchange); stops it but loses e4-e5 d5-e5 d5-d7 d5-d0; too slow a5-b7 a5-b3; 23 legal; tempting d5-d0 (loses material) | `i07.m1`, `i07.m2` | `d5-c5 e7-c5` exchanges the Chariot that attacks two pieces. Tempting `d5-d0 c5-a5`: saves one, loses the other. |
| i07-c08 | decision · G0 critical | Red | `i06:77799:mixfull:def:black` | 17p −2; threat a3-d3#; holds d4-f3 (exchange); stops it but loses f0-e1 i0-i2 d1-d0 d4-b3 c6-e5; too slow d4-c2 d4-b5; 24 legal; tempting f0-e1 (mate in two) | `i07.m1`, `i07.m2` | `d4-f3 a3-f3`; if the attacker checks instead, `d4-f3 a3-d3+ f3-d2` blocks. Tempting `f0-e1 a3-d3+ e1-d2 d3-d2#`. |
| i07-c09 | combination · G0 critical | Black | `arena:1004196:lean:black` | 17p −2; threat e5-f5#; first b3-d2+ e0-e1 g2-g1#, the only reply; tempting b3-c1+ (loses material) | – | `b3-d2+ e0-e1 g2-g1#`, the only reply. Tempting `b3-c1+ d5-d1`: a check that lets the Cannon block the Horse's leg. |
| i07-c10 | choice · G0 critical quiet | Black | `i06:9745:mix:def` | 14p 0; threat c6-d6#; holds d8-d9 (step); stops it but loses h7-h6 e8-f9 e8-f7 e8-d9 b9-b6; too slow b9-f9 b9-b2; wrong trade a7-c5; 39 legal; right d8-d9; wrong b9-f9 (then c6-d6#) [i07.m2], b9-b2 (then c6-d6#) [i07.m2], h7-h6 (loses material) [i07.m1] | `i07.m1`, `i07.m2` | `d8-d9 c6-d6+ d9-e9`: the quiet step back. Attacks that come too late (`i07.m2`): `b9-f9 c6-d6#`, `b9-b2 c6-d6#`. `h7-h6 c5-e6+ d8-d9 e6-c7+ d9-e9 c7-b9` loses the Chariot (`i07.m1`). |
| i07-c11 | decision · G0 critical | Black | `i06:10907:mixfull:def` | 20p +0.5; threat i5-f5#; holds b3-b1+ (check); stops it but loses b3-b5 b3-b7 b3-b8 h3-h5 h8-h7 h8-h6; too slow b3-b4 h3-i3 h3-g3 h3-f3 h3-h2 i4-h4 h8-i8 h8-g8 h8-h9; 32 legal; tempting b3-b5 (loses material) | `i07.m1`, `i07.m2` | `b3-b1+ d1-d2 b1-f1`, `b3-b1+ d1-d0 b1-f1`: the check brings the Chariot to the threatened file with tempo. Tempting `b3-b5 i5-b5`. |
| i07-c12 | decision · G0 quiet | Red | `fork:34485:mixlean` | 16p +3.5; threat fork c6-e5 c6-a7 c9-a7 (e5 a7); holds e5-f5 (counter), e5-b5 (counter); 23 legal; tempting e5-e7+ (loses material) | – | `e5-f5 c6-a7 f5-f9+ e9-e8 f9-d9` and `e5-b5 c6-a7 b5-b7`: the Horse on a7 may be taken, and the Chariot wins as much elsewhere (two Advisors, or the Cannon). Tempting `e5-e7+ c9-e7`. |
| i07-c13 | decision · G0 critical quiet | Black | `i06:8403:mix:def` | 13p 0; threat h5-h8#; holds i9-i8 (guard); stops it but loses d4-f4 e7-c9 e7-c5 e8-d8 i9-h9; too slow d4-d9 g9-i7 i9-i5; 29 legal; tempting i9-h9 (loses material) | `i07.m1`, `i07.m2` | `i9-i8 h5-h8+ i8-h8`. Tempting `i9-h9 h5-h9`: the guard from the wrong point is lost. |
| i07-c14 | choice · G0 critical | Red | `i06:9772:mix:def:black` | 12p −2; threat g2-f2#; holds c0-e2 (file), i0-i9+ (check); stops it but loses f0-f1 g0-e2 i0-i1 i0-i2; 18 legal; right c0-e2; wrong g0-e2 (loses material) [i07.m1], i0-i1 (loses material) [i07.m1], f0-f1 (loses material) [i07.m1] | `i07.m1` | `c0-e2 g2-f2+ f0-e0`: the Elephant leaves the Soldier's reach and closes the central file, so the General can step there. (`i0-i9+` holds as well and is not offered.) The three wrong moves stop the mate and lose an Elephant: `g0-e2 c1-c0`, `i0-i1 g2-g0+`, `f0-f1 c1-c0`. |
| i07-c15 | decision · G0 critical quiet | Black | `i06:3328:mix:def` | 12p 0; threat f5-f9#; holds d8-b8 (exit), d8-a8 (exit); stops it but loses d8-c8 e8-f6 e8-g7 d9-e9; too slow e8-d6; 13 legal; tempting d8-c8 (loses material) | `i07.m1`, `i07.m2` | `d8-b8 f5-f9+ d9-d8`, `d8-a8 f5-f9+ d9-d8`: the Chariot opens an exit from a point where it cannot be attacked. Tempting `d8-c8 f5-f7`. |
| i07-c16 | decision · G0 critical quiet | Red | `i06:77250:rrfull:def:black` | 21p +1.5; threat a0-b0#; holds d1-b1 (guard); stops it but loses d0-e0 d1-c1 d1-a1 d1-d2 d1-d3 d1-d4 d1-d5 d1-d6 d1-d7; too slow b0-c0 a8-c9; wrong trade b0-a0; 22 legal; tempting d0-e0 (loses material) | `i07.m1`, `i07.m2`, `i07.m3` | `d1-b1 a0-b0+ b1-b0`: the second Chariot protects the first. Tempting `d0-e0 a0-b0+ e1-d0 b0-b8`: the General is out of the way, but the Chariot is lost. Taking first fails: `b0-a0 a4-a0#`. |

**No slower mate.** The three faster attacks (i07l3-02, i07l3-05, i07-c09) reject every other first move. No other first move forces mate within five moves: after each one the
opponent mates first, or a reply rules out a forced mate within four more moves.

## 6. The practical task i07-g1

The learner is Black, 14 pieces, half a point ahead, and holds for four moves against two Chariots and a Cannon:

| Item | Move | What happens | Lines |
| --- | ---: | --- | --- |
| i07-g1 | 1 | Red threatens mate with f7-f8. Only the exchange of a Chariot holds. | `f8-f7 f6-f7` |
| i07-g1 | 2 | Red threatens the same step again. Only the General's step aside holds. | `f8-f7 f6-f7 e8-d8 f7-f8+` |
| i07-g1 | 3 | Black is in check. Either Advisor blocks it, the third legal move (d8-d7) loses material. | `f8-f7 f6-f7 e8-d8 f7-f8+ d9-e8 h9-h8`, `f8-f7 f6-f7 e8-d8 f7-f8+ f9-e8 h9-h8` |
| i07-g1 | 4 | Red threatens a discovered check by the Cannon that wins the Chariot on e5. The last move must meet it and make a threat of its own. | threat (after an idle move) `f8-f7 f6-f7 e8-d8 f7-f8+ d9-e8 h9-h8 a7-c9 f8-f5+`; answers `f8-f7 f6-f7 e8-d8 f7-f8+ d9-e8 h9-h8 e7-g6`, `f8-f7 f6-f7 e8-d8 f7-f8+ d9-e8 h9-h8 e5-h5` and the same two after f9-e8 |

R5 (90 %) asks that nothing is lost and that the last move creates a threat (predicate `threat {created, h 2, k 2, T 2}` at the end). Without the threat R5 gives at most 70 of 100, so the best score is
73 and the pass mark is 75. R1 (10 %) counts serious errors. The last position accepts every sound move as "sound, but no threat" (`dubious`, no heart). There only the level's guard decides, so
the learner can also hold without passing.

`npx tsx scripts/verify-practical.ts i07 --runs 20`: all §5.7 checks pass. The reference player passes 20 of 20 runs, random legal moves (N1) none, and random moves
that pass the level's guard (N2) 4 of 20. That is exactly the limit of 20 %; over 120 seeds N2 passes 7.5 %. The reference run has 3 narrow positions, and no run is voided.

## 7. Decision rule

The rule of i06 (`rowOf`), unchanged: gains are counted from the position **before** the learner's move.

1. The opponent can force mate within two moves → `error`.
2. At least 1 point is lost at 6 plies → `error`.
3. Half a point is lost at 4 or 6 plies, or 2 points at 5 plies → `dubious`. No table of this unit has such a row, except at the end of the task.
4. Everything else → `target`.

A position is used only when the opponent has exactly one clear threat, the learner has no mate within two and wins nothing at once, at most a third of the legal moves are accepted, and the
verdicts hold at 8 plies (`lasts`, i06-plan.md §6). The guard of every table is `{ h: 3 }`.

**Checks have to settle the matter.** New in this unit. A check postpones every threat, so a table can call a check "sound" although only the next check keeps the position together. Perpetual
check loses, so such a move is no defence. `settles` asks for more: after every reply to an accepted check, the learner has a move that gives no check and keeps what the check kept, or a forced mate
within two. A position with an accepted check that fails this is not used. (Example: `i06:56:mix:def`, i3-i0.) A scan of the older units found nothing to change (DECISIONS D20 no. 5).

**A `defend` item** is used only when every move that stops the mate within two is sound, because its judge looks only for the mate. All six have `depth: 2`.

**Ten plies deep.** The verdicts look at most eight plies ahead, and a defence can fail just behind that. So 90 accepted moves are also searched ten plies deep: 43 of the decision tables, 14 of the
`defend` items, 9 in the positions of the choices, 10 of the two trees and 14 on the five new cards. Nothing is lost, but for one Soldier after `g5-e4` in i07l1-08, `e9-d9` in i07l1-09 and the exchange on the card i07l2-01, and no text says more
there than "no immediate loss". Left out are the three faster attacks, which end in mate and are proved move by move, and the two cards from the old lessons, which show positions that are lost in the long run. `npx tsx scripts/generate-i07.ts deep` proves this again. It takes about 18 minutes of CPU, too much for the test
suite, so run its parts at the same time (`--part 0/8` to `--part 7/8`, about 4 minutes). Run it after changing a position. The first version of four items failed it (i07l1-06, i07l3-01, i07l4-05, i07-c16); they were replaced.

## 8. Classifiers and candidates

**Threat** (`threatOf`): `mate1` = exactly one move mates. `mate2` = exactly one first move forces mate in two. `capture` / `fork` = every move that wins at least 2 points within four plies takes
the same piece / one of several pieces. Two different mating moves, or a win that takes nothing at once, are no clear threat, and the position is not used.

**Way to defend** (`wayOf`), checked in this order: check first, take the attacking piece (`exchange` when it is taken back, `capture` when not), for a mate the methods of i06 (step, leg, stop, guard,
file, exit, back, answer), for a capture `counter` (the capture is possible, then the learner mates or wins as much elsewhere), `guard`, `away` and `block`. The reason of an accepted table row follows
from this way, and the test proves each reason again as a fact of the board.

| Accepted moves of the 28 tables | guard | exchange | check | step | counter | later in the line | exit | back |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 43 rows | 10 | 8 | 7 | 5 | 5 | 4 | 3 | 1 |

**Tag of a wrong move**, the first that fits: `i07.m3` when the move loses despite taking a Chariot, Horse or Cannon worth at least the capturing piece's value minus half a point. `i07.m2` when it does not stop
the threat and makes one of its own. `i07.m1` when it stops the threat without a check. The reason says the same and adds whether mate or a loss of material follows (`i07.r.trade`, `.slow`,
`.later`, each with `.mate` and `.loses`). Every other wrong move gets a plain reason (`i05.r.mate`, `i05.r.mate2`, `i06.r.loses`).

**Seeds.** A position is a pure function of its seed:

| Family | Positions | Used |
| --- | --- | ---: |
| `i06:<n>:<profile>:def[:black]` | the library of i06: the learner defends against one of its patterns (i07l3-01 is a seed without `:def`, where the learner attacks) | 38 |
| `arena:<n>:<lean, duel, full>[:black]` | two armies of nearly equal material, both attacking | 5 |
| `fork:<n>:<profile>[:black]` | an i06 position in which a piece of the defender attacks two strong pieces at once | 5 |
| old rows | two unchanged, two repaired (§4) | 4 |

**Vetting.** Legal placement, no duplicate and no near duplicate among the stored positions or each other, the rule of §7, and for contrast items three wrong moves whose tags follow from the board.

What the search showed: even exchanges that lose (`i07.m3`) and threats of the learner that beat a real threat are rare. Most counter-attacks fail against a threatened mate, so i07l3 uses faster
mates, checks that gain time, and forks. Races are the rarest: a faster mate needs a first check with one answer, no other first move that forces mate within five moves, and a threatened mate on the other side.

## 9. Proofs

Measured on one machine with 3 test workers, as in the deploy job: about 105 seconds for all five files (the four files of i06 take 65 seconds in the same setting). Nearly all of it is the
defence file, about 2.3 seconds per item as in i06, but this unit has twice as many complete tables. Most of the time goes into the 8-ply searches.

| Test file | What it proves |
| --- | --- |
| `i07-patterns.test.ts` | the result of §4 for the nine old exercises, all kinds of threats, every way to defend, counter-threats, `settles`, the tags, the faster attack, a few seeds with their exact positions, and a fingerprint of both samplers |
| `pilot-i07.test.ts` | structure, ladder, prompts, sources re-created from seeds, T2 positions, near duplicates, two check forms for 10 seeds, the arrows, every claim of the cards, the three faster attacks |
| `pilot-i07-defence.test.ts` | one test per item, so `-t "i07l4-05:"` runs one: the threat, the class of every legal move from the rule of §7, the reason of every accepted move as a fact of the board, the tag of every wrong one, settling checks, the longer look at 8 plies |
| `pilot-i07-task.test.ts` | the line and the practical task: every table of both trees, sound replies of the opponent, the counter-threats of the last move, narrow positions |
| `pilot-i07-texts.test.ts` | every text exists in both languages and is used; each names the moves it relies on in the learner's notation; no text before a retry or for a wrong answer gives away a right move; neutral prompts and shared texts stay neutral |

The rules are written twice: in the libraries that search for candidates and build the items (`rowOf`, `threatOf`, `factOf`, `settles` of `i07-patterns.ts`) and in the test library, which reads the threat, the class and
the tag of every move, and the settling checks from the engine and from exact scores. So no proof repeats the code that made the tables.

## 10. Deviations from the design

1. **Old rows** (05 §4): only two of the seven planned exercises are used, both repaired (§4). The three positions of the unit pool are new.
2. **Lesson size:** 6 to 7 practice items, as in i05 and i06.
3. **Independent items** (02 "from the defender's side (Black)"): both colours, 8 of the 9 G0 lesson items as Black.
4. **`i07.m3`** is an addition to 02, because i07l2 teaches exchanges and needs the exchange that fails.
5. **i07l3** has two faster mates (`combination`). 02 asks for "a bigger threat as defence"; a forced mate by checks is the strongest case.
6. **Practical task:** 02 names `pressing(2)` at the end of the hold chain. The partner regime is `fallback` (D16), so the chain is the stored tree and then forcing-attack(2) (F1).
7. **Highlights:** the arrow takes their place (02 "with the threat shown as an arrow").

## 11. For the text writer

- **Terms** (glossary.md): exchange / đổi quân, even exchange / đổi ngang, counter-threat / dọa lại, new weakness / điểm yếu mới, discovered check / chiếu mở.
- **Names of moves:** a text names a move in the learner's notation, from the position in which the move is played. When two pieces of a kind stand on one file, front and rear are marked (i07-p03, i07-c06, i07-c16, i07-g1).
- **A tempting text or a wrong option never names the right move**, because the learner tries again after reading it.
- **"You lose material" is not "you are safe from mate".** Say what happens, not what cannot happen.
- **Not offered but right:** `i8-i1` in i07l3-07, `b3-f3` in i07-c05 and `i0-i9` in i07-c14 hold too. The explanations must not say "the only move" there. "Only" is true in i07l1-08, i07l4-01, i07l4-02, i07l4-07 and i07l2-01.
- **Older reasons** (`i05.r.*`, `i06.r.*`) are shared with units i05 and i06. The unit has 147 text keys of its own, and `lesson.threat` names the arrow.

## 12. Decisions

DECISIONS D20 has the reasons.

1. Old rows: §4. The unit pool has three new positions.
2. The threat arrow, only where the learner is guided most (cards and G2).
3. The misconception `i07.m3`.
4. Critical: only items with a threatened mate in one.
5. An accepted check has to settle the matter (§7).
6. Lesson and unit-pool decisions have an explanation of their own, check-pool decisions do not (§2).
7. No other first move of the faster attacks forces mate within five moves (§5).
8. The last position of the task is judged by the level's guard and the counter-threat (§6).
9. The accepted moves of the defences are also searched ten plies deep, by a script (§7).

After the build: `npx tsx scripts/build-i07.ts` writes both content files from `scripts/i07-items.ts` with status `verified`. Running it after the review resets the approved statuses.
When the old Intermediate lessons retire (REL-2), `scripts/i07-items.ts` and the tests must read `u9` and `u11` from their frozen copies.
