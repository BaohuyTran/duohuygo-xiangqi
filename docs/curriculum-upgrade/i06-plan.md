# Unit i06: plan (S3.6.b)

This is the plan of unit i06 "Horse and Chariot mates and how to stop them", written and built on 2026-12-23. It fixes positions,
item types, sources, misconceptions, the check pool and the proofs. The open questions are decided (§12, DECISIONS D19).
It contains no final wording. The texts are in `src/i18n/messages.ts`. Their first draft is Codex's `i06-copy-prep.md`, called "the copy draft" below.

| Part | File |
| --- | --- |
| Positions from seeds, classifiers, decision rule (test-only) | `src/content/i06-patterns.ts` |
| Test of the classifiers and of the seeds | `src/content/i06-patterns.test.ts` |
| The items as data, their facts and their drafts with text keys | `scripts/i06-items.ts` |
| Seed search, audit of the old lessons, re-proof of this plan | `scripts/generate-i06.ts` |
| Writer of the two content files | `scripts/build-i06.ts` |
| Proofs of the built unit | `src/content/pilot-i06.test.ts`, `pilot-i06-defence.test.ts`, `pilot-i06-texts.test.ts`, `i06-test-lib.ts` |

The engine rows in this plan are generated. These commands prove them again (they write nothing; missing text keys are only counted):

```
npx tsx scripts/generate-i06.ts plan              # all items, their rows, the move lines in the notes, the validators
npx tsx scripts/generate-i06.ts plan --keys       # the same, and lists the text keys to write
npx tsx scripts/generate-i06.ts plan --spares     # the spare candidates of the appendix
npx tsx scripts/generate-i06.ts legacy --boards   # the 22 old positions with boards
npx tsx scripts/generate-i06.ts show 14992:tr:black u8l3#3   # board and facts of single positions
```

## 1. Summary

- **Lessons:** five, as in 02 §i06. 33 practice items (6 · 6 · 6 · 7 · 8), 7 cards. 15 practice items are played as Black (45 %), two are
  transfer items. No practical task.
- **Old lessons:** all 22 rows of `u8l1`–`u8l4` keep their positions and stored lines. 16 show the pattern of their old lesson, 2 show it only
  in part, 4 do not show it (§4).
- **Misconceptions:** `i06.m1` ("the attack needs a check every move"), `i06.m2` ("defending means moving the General") and `i06.m3` ("any quiet
  preparing move is enough", an addition to design 02). Each has a card and tagged wrong answers.
- **Check pool:** 16 items over five objectives (3 · 3 · 3 · 3 · 4), 6 attack and 10 defence. Every form has at least 3 own defending items, and
  every first form leaves a second form without a repeated item (§5).
- **Candidates:** 100 generated positions are vetted: 36 are used, 64 are spare (§7, appendix).
- **Proof time:** about one minute for the four test files of the unit in one run (§8).
- **Decisions:** §12 and DECISIONS D19.

## 2. How to read the tables

- Moves are in ICCS squares, always from the item's own position. `+` is check, `#` is checkmate. (Learners see traditional notation.)
- "13p −1" = 13 pieces, the learner is 1 point behind (Chariot 9, Cannon 4.5, Horse 4, Advisor and Elephant 2, Soldier 1).
- Attack rows: the stored line, then how the other replies are mated. "Hc8 checks, needs Kd1 Pf8" = the piece that checks in the final
  position, and the other pieces without which it would be no checkmate. In brackets: the patterns that follow from these pieces.
- "Tempting" = wrong first moves with the reply that refutes them. "(a slower mate)" = that move mates by force too, only later. It is wrong only because the
  prompt states the number of moves (§5, "No slower mate").
- Defence rows: "threat" = what the opponent plays if nothing is done. "Holds" = every accepted move and the way it works. "Loses
  material" = the mate within two is stopped, but at least 1 point is lost within six plies. Every legal move that is not listed allows a mate in one or two.
- "In check" rows: one answer holds, all others are wrong.
- Pattern names here are the working names of the glossary: Trough Horse (Ngọa tào mã), Two Chariots (Song xa), Chariot and Horse (Xe Mã phối hợp),
  The General joins the attack (Tướng trợ chiến). Tags in the rows: `trough`, `chariots`, `chariot-horse`, `general`.

**Keys, unless a note says otherwise.** Card `<id>.text`. Explanation `<id>.x`. Tempting text `<id>.tempt`. Choice options `<id>.ok` and `<id>.<move>`.

| Item | G2 and G1 prompt | G0 prompt in a lesson | Transfer and pool prompt | Feedback (not at G2) |
| --- | --- | --- | --- | --- |
| Mate in one | `i06.p.<family>.mate1` | – | `a03.n.<side>` | `i06.fb.<family>.*` |
| Mate in two | `i06.p.<family>.mate2` | `i03.n.mate.<side>` | `a03.n.<side>` | `i06.fb.<family>.*` |
| Which move is best? | – | `i01.n.c.<side>` | `i01.n.c.<side>` | per option |
| In check | `i06.p.answer` | – | `i01.n.c.<side>` | per option |
| Stop the mate | `i06.p.stop.<family>` | `a03.n.<side>` | `a03.n.<side>` | `i06.fb.stop.*`, and a reason for every row of a table |

`a03.n` = "Play the best move", `i01.n.c` = "Which move is best?": only a G0 mate inside a lesson says that there is a mate (D19).

Families: `trough` in i06l1, `pair` in i06l2, `team` in i06l3, `general` in i06l4. In i06l5 the family names the pattern that threatens: `trough` in -03, `pair` in -04,
`team` in -06, `general` in -07.

**Nature:** a defending `move` or `decision` whose right answers are all quiet is `quiet`. All other items are `tactic`. This is the rule of i05.

## 3. Lessons

| Lesson | Cards | Practice | Types | Ladder in order | Black | Old rows |
| --- | ---: | ---: | --- | --- | ---: | --- |
| i06l1 Trough Horse | 2 | 6 | move 3, combination 2, choice 1 | G2 G2 G1 G1 G0 G0 | 2 | `u8l1#0` (card), `#1`, `#2`, `#4`, `#5` |
| i06l2 Two Chariots | 1 | 6 | combination 5, choice 1 | G2 G2 G1 G1 G0 G0 | 2 | `u8l2#0` (card), `#1`–`#4` |
| i06l3 Chariot and Horse | 1 | 6 | move 1, combination 5 | G2 G2 G1 G1 G0 G0 | 2 | `u8l3#0` (card), `#1`, `#2`; `u8l1#3` |
| i06l4 The General joins the attack | 1 | 7 | move 3, combination 4 | G2 G2 G1 G1 G1 G0 TR | 1 | `u8l4#0` (card), `#1`–`#5` |
| i06l5 Stop it one move early | 2 | 8 | move `defend` 3, choice 1, decision 4 | G2 G2 G1 G1 G1 G0 G0 TR | 8 | – |
| Unit pool | – | 2 | combination 2 | G1 G1 | 0 | `u8l3#3`, `#4` |

The ladder and the lesson sizes fit `content.test.ts` (5–8 practice items; G2 2–3, G1 2–3, G0 1–2, TR 0–1). Strands: TC 25, DE 8.

### i06l1 Trough Horse

| Id | Type · assist | Side | Source | Engine facts | Misconception | Notes for the texts |
| --- | --- | --- | --- | --- | --- | --- |
| i06l1-01 | learn | Red | `u8l1#0` | 6p −1; Hc8 checks, needs Kd1 Pf8 [trough + general] | – | Pattern card. The Horse checks from c8, beside the palace. The Soldier covers e8 and f9; on d9 the General would face the red General. Remove "corner" (tag NAME). |
| i06l1-02 | learn | Red | `13217:trlean:back=g8-f8` | 13p +13; g8-f8 (quiet) e7-g5 a7-c8#, the same mate after all 7 replies; Hc8 checks, needs Rf8 [trough]; tempting a7-c8+ e9-f9, g8-e8+ d9-e8, g8-g9+ e7-g9 | `i06.m1`, `i06.m3` | Card for `i06.m1` and `i06.m3`. The check at once lets the General out: `a7-c8+ e9-f9`. The quiet `g8-f8 e7-g5 a7-c8#` first covers f9, the only open exit (Black's own Advisors stand on d9 and e8). The text must say that all 7 replies allow the mate, not only the one it shows. 13 points up, so a card and no exercise. Highlight g8, f8, a7, c8. |
| i06l1-03 | move, checkmate · G2 | Red | `u8l1#2` | 7p −1.5; f6-g8#; Hg8 checks, needs Kf1 Rd8 [trough + general] | – | Shows the pattern. `f6-g8#`: the Chariot covers e8 and d9; on f9 the Generals would face. |
| i06l1-04 | move, checkmate · G2 | Red | `u8l1#4` | 10p +0.5; d8-f8#; Hc8 checks, needs Kd0 Rf8 [trough + general] | – | Shows the pattern, but the Chariot moves: `d8-f8#` clears the Horse's leg on d8, so the Horse gives a discovered check. The text must name the piece that moves and the piece that checks. |
| i06l1-05 | move, checkmate · G1 | Red | `u8l1#1` | 9p −10; b9-c7#; Hc7 checks, needs Pe8 [none of the four]; tempting e8-d8+ d9-e9 | – | Does **not** show it (§4): Horse on c7, General in the corner d9. `b9-c7#`: one Soldier covers both exits. Prompt `i06.p.side.mate1`. The text says that this Horse stands one rank lower than a Trough Horse. Tempting `e8-d8+ d9-e9`. |
| i06l1-06 | combination · G1 | Red | `u8l1#5` | 6p +10; f8-d8 (quiet) h0-g0 i9-g8#, the same mate after all 3 replies; Hg8 checks, needs Kf1 Rd8 [trough + general]; tempting i9-g8 e9-d9 (a slower mate) | – | Shows the pattern; quiet first move. `f8-d8 h0-g0 i9-g8#`: the Chariot leaves f8 (the leg of a Horse on g8) and opens the f-file for the red General. Tempting `i9-g8 e9-d9`: the Horse gives no check, its own Chariot stands on its leg. |
| i06l1-07 | choice · G0 | Black | `72786:tr:back=d2-e1:black` | 13p +1; d7-e8 (quiet) f0-e1 a0-c1#, the same mate after all 17 replies; Hc1 checks, needs Rf1 Kd8 [trough + general]; tempting a0-c1+ e0-d0, f1-f0+ e0-f0, f9-e8 e0-d0 | `i06.m1`, `i06.m3` | Contrast. `d7-e8 f0-e1 a0-c1#`: the Advisor leaves the d-file, so the black General covers d0. All 17 replies allow the mate: say so. The checks fail (`i06.m1`): `a0-c1+ e0-d0`; `f1-f0+ e0-f0` also loses the Chariot. `f9-e8` is quiet too (`i06.m3`): the other Advisor goes to the same point, but the one on d7 still closes the d-file, so the General gets away with `f9-e8 e0-d0`. |
| i06l1-08 | combination · G0 | Black | `14992:tr:black` | 12p 0; f3-g1+ e0-f0 b2-f2#, 2 replies, also e0-e1 b2-b1#; Rf2 checks, needs Hg1 [trough]; tempting f3-d2+ e0-f0 | – | The Horse checks first, the Chariot mates: `f3-g1+ e0-f0 b2-f2#`, but `f3-g1+ e0-e1 b2-b1#`. Write "after …", not "whatever". Feedback family `team` (`trough.key` describes a Horse that mates). Tempting `f3-d2+ e0-f0`. |

### i06l2 Two Chariots

| Id | Type · assist | Side | Source | Engine facts | Misconception | Notes for the texts |
| --- | --- | --- | --- | --- | --- | --- |
| i06l2-01 | learn | Red | `u8l2#0` | 7p −13; Rc9 checks, needs Rg8 [chariots] | – | Pattern card. One Chariot checks along the back rank and covers both sides, the other covers e8. Do not write "trapped between them". |
| i06l2-02 | combination · G2 | Red | `u8l2#2` | 6p +9.5; g5-g8+ e8-e9 c7-c9#, the only reply; Rc9 checks, needs Rg8 [chariots] | – | Shows the pattern. `g5-g8+ e8-e9 c7-c9#`: the Chariot on c7 already covers e7, so the General must go back. |
| i06l2-03 | combination · G2 | Red | `u8l2#1` | 6p +12; i7-i8+ e8-e9 h6-h9#, 2 replies, also e8-e7 h6-e6#; Rh9 checks, needs Ri8 [chariots] | – | Shows the pattern in the stored line `i7-i8+ e8-e9 h6-h9#`. The other reply ends differently: `i7-i8+ e8-e7 h6-e6#` needs the red General on d1, not the second Chariot. Write "after the General steps back". |
| i06l2-04 | combination · G1 | Red | `u8l2#4` | 7p +12; i7-i8 (quiet) c2-c1 i9-g9#, the same mate after all 8 replies; Rg9 checks, needs Ri8 [chariots]; tempting i9-g9+ e9-e8 (a slower mate) | – | Shows the pattern; quiet. `i7-i8 c2-c1 i9-g9#`. Tempting `i9-g9+ e9-e8`: it wins the Horse and may still win the game, but there is no mate on the next move. Do not write that the attack is over. |
| i06l2-05 | combination · G1 | Red | `u8l2#3` | 9p +10; a8-f8 (quiet) a5-a4 c3-e3#, the same mate after all 4 replies; Re3 checks, needs Kd0 Rf8 [chariots + general]; tempting a8-a7+ c9-a7 (a slower mate) | – | Shows it **in part** (§4): the Chariots work at right angles, and the red General is needed too (d7). `a8-f8 a5-a4 c3-e3#`. The text must name all three pieces. Tempting `a8-a7+ c9-a7`: the Elephant takes the Chariot. |
| i06l2-06 | choice · G0 | Black | `9301:rr:back=i1-i9:black` | 13p +1; i8-i0 (quiet) d0-e0 i0-f0#, the same mate after all 27 replies; Rf0 checks, needs Rf1 [chariots]; tempting i8-d8+ c7-d7, f1-d1+ d0-d1, f1-f2 d0-d1 | `i06.m1`, `i06.m3` | Contrast. `i8-i0 d0-e0 i0-f0#`: one Chariot goes to the back rank, the other already covers rank 1. All 27 replies allow the mate: say so. The checks fail (`i06.m1`): after `i8-d8+ c7-d7` the red Chariot stands in between (name this reply: after `i8-d8+ d0-e0` a mate still follows, only later); `f1-d1+ d0-d1` also loses the Chariot. `f1-f2` is quiet too (`i06.m3`), but it gives up rank 1, and the General gets out: `f1-f2 d0-d1`. `i8-i1` is no option: it is a forced mate in four, so it would be right and only slower. |
| i06l2-07 | combination · G0 | Black | `4174:rr:black` | 14p +1; f3-e3+ e1-f1 h5-f5#, 2 replies, also e1-d1 h5-d5#; Rf5 checks, needs Re3 [chariots]; tempting h5-h1+ e1-e2 (a slower mate) | – | `f3-e3+ e1-f1 h5-f5#`, but `f3-e3+ e1-d1 h5-d5#`: write "after …". Tempting `h5-h1+ e1-e2`. |

### i06l3 Chariot and Horse

| Id | Type · assist | Side | Source | Engine facts | Misconception | Notes for the texts |
| --- | --- | --- | --- | --- | --- | --- |
| i06l3-01 | learn | Red | `u8l3#0` | 6p −10; Rf6 checks, needs Hc7 [chariot-horse] | – | Pattern card. The Chariot checks on the f-file and covers f7 and f9; the Horse covers the only side exit e8. Write "here": the two pieces can change roles. |
| i06l3-02 | move, checkmate · G2 | Red | `u8l1#3` | 9p +8; i8-g7#; Hg7 checks, needs Re8 [chariot-horse] | – | From the old Trough Horse lesson; a true Chariot and Horse mate (§4). `i8-g7#`: the Horse checks the General in the corner f9, the Chariot covers f8 and e9. |
| i06l3-03 | combination · G2 | Red | `u8l3#2` | 8p +3.5; a4-c5 (quiet) h4-h3 c5-e6#, the same mate after all 10 replies; He6 checks, needs Re9 [chariot-horse] | – | Shows the pattern; quiet. `a4-c5 h4-h3 c5-e6#`: here the Horse mates and the Chariot covers e8 and f9. After four of the ten replies a second Horse move mates too (`a4-c5 h7-h8 c5-d7#`), so do not call the finish the only one. |
| i06l3-04 | combination · G1 | Red | `u8l3#1` | 8p −2; g9-h7+ f8-e8 d9-d8#, the only reply; Rd8 checks, needs Kd2 [general]; tempting d9-d8+ f7-e8 | – | Shows it **in part** (§4): `g9-h7+ f8-e8 d9-d8#`. The Horse drives the General to e8; in the final position the red General protects the Chariot, and the Horse is no longer needed. The text must name the General. Tempting `d9-d8+ f7-e8`. |
| i06l3-05 | combination · G1 | Red | `15088:rh` | 14p −1; f5-g7+ f9-e9 i6-i9#, 2 replies, also f9-f8 i6-f6#; Ri9 checks, needs Hg7 [chariot-horse]; tempting i6-i9+ f9-f8 | – | `f5-g7+ f9-e9 i6-i9#`, but `f5-g7+ f9-f8 i6-f6#`: write "after …". Tempting `i6-i9+ f9-f8`: the Chariot checks too early. |
| i06l3-06 | combination · G0 | Black | `558427:rh:back=g5-f7:black` | 9p +2; g4-f2 (quiet) c0-e2 c4-d4#, 10 replies, also f0-e1 c4-c0#; Rd4 checks, needs Hf2 [chariot-horse]; tempting c4-d4+ d0-e0 | – | Quiet. `g4-f2 c0-e2 c4-d4#`, but `g4-f2 f0-e1 c4-c0#`; after six of the ten replies both moves mate. Tempting `c4-d4+ d0-e0`: the same check one move too early (the idea of `i06.m1`; a combination cannot carry the tag). |
| i06l3-07 | combination · G0 | Black | `10341:rh:black` | 12p −0.5; f4-g2+ e1-d1 c4-d4#, 3 replies, also e1-e2 c4-c2#, e1-e0 c4-c0#; Rd4 checks, needs Hg2 [chariot-horse]; tempting c4-e4+ e1-f1 | – | `f4-g2+ e1-d1 c4-d4#`, `f4-g2+ e1-e2 c4-c2#`, `f4-g2+ e1-e0 c4-c0#`: write "after …". Tempting `c4-e4+ e1-f1`: it wins a Cannon but does not mate in time. |

### i06l4 The General joins the attack

| Id | Type · assist | Side | Source | Engine facts | Misconception | Notes for the texts |
| --- | --- | --- | --- | --- | --- | --- |
| i06l4-01 | learn | Red | `u8l4#0` | 6p −4; Rf5 checks, needs Ke0 [general] | – | Pattern card. The Chariot checks on the f-file; on e8 the General would face the red General. Avoid "controls its whole file". |
| i06l4-02 | move, checkmate · G2 | Red | `u8l4#3` | 5p +3; i5-d5#; Rd5 checks, needs Ke2 [general] | – | Shows the pattern. `i5-d5#`: on e8 the Generals would face; the black Advisor stands on d9. |
| i06l4-03 | move, checkmate · G2 | Red | `u8l4#2` | 6p +7; c3-f3#; Rf3 checks, needs Ke0 [general] | – | Shows the pattern. `c3-f3#`: on e7 the Generals would face. The Horse plays no part. |
| i06l4-04 | move, checkmate · G1 | Red | `u8l4#1` | 5p +12; a6-e6#; Re6 checks, needs Kd1 Hh9 [chariot-horse + general]; tempting a6-a8+ e8-e7 (a slower mate) | – | Shows the pattern, and the Horse is needed too (it covers f8). `a6-e6#`. The text must name both helpers. Tempting `a6-a8+ e8-e7`. |
| i06l4-05 | combination · G1 | Red | `u8l4#4` | 6p +15.5; e7-d7 (capture) f8-f9 d7-f7#, the only reply; Rf7 checks, needs Ke0 [general]; tempting e7-f7+ f8-f7 | – | Shows the pattern. `e7-d7 f8-f9 d7-f7#`: the Chariot takes the Advisor and opens the e-file for the red General. The first move is a capture, so it is no example of `i06.m1`. `e7-d7 f8-f9 d7-d8` wins too, because Black has no legal move. Tempting `e7-f7+ f8-f7` loses the Chariot. |
| i06l4-06 | combination · G1 | Red | `u8l4#5` | 7p +13; d1-e1 (quiet) f8-f9 b4-f4#, the same mate after all 3 replies; Rf4 checks, needs Ke1 [general]; tempting b4-f4+ f8-e8 (a slower mate) | – | Shows the pattern; the red General itself makes the quiet move. `d1-e1 f8-f9 b4-f4#`. Tempting `b4-f4+ f8-e8`. |
| i06l4-07 | combination · G0 | Black | `68811:tr:back=e0-f0:black` | 11p +2; e9-f9 (quiet) c0-d2 h3-g1#, the same mate after all 7 replies; Hg1 checks, needs Rd1 Kf9 [trough + general]; tempting h3-g1+ e0-f0 | – | Quiet General move by Black. `e9-f9 c0-d2 h3-g1#`: the black General now covers f0. The finish is a Trough Horse, so it reviews lesson 1 unannounced. Tempting `h3-g1+ e0-f0`. |
| i06l4-08 | combination · TR | Red | `8273:kgfull` | 18p +1; h4-e4+ e7-g5 d5-e5#, the same mate after all 3 replies; Ce4 checks, needs Kf2 Ce5 [general + i05 double]; tempting d5-e5+ h5-e5 | – | Mixed with i05: `h4-e4+ e7-g5 d5-e5#` is a Double Cannon, and the red General covers f9. The Elephant may take the Chariot on g5; the mate comes anyway. Tempting `d5-e5+ h5-e5`: a black Cannon takes this Cannon. |

### i06l5 Stop it one move early

| Id | Type · assist | Side | Source | Engine facts | Misconception | Notes for the texts |
| --- | --- | --- | --- | --- | --- | --- |
| i06l5-01 | learn | Black | `100101:tr:def` | 12p +1.5; threat i9-g8#, Hg8 checks, needs Kf1 [trough + general]; holds g9-h9 (leg), g9-f9 (back); loses material e8-f9 e8-f7 e8-d7; 28 legal | – | Card. Threat `i9-g8#`. `g9-h9` stands on the Horse's leg; `g9-f9 i9-g8+ f9-f8` blocks the leg one move later. An Advisor move stops the mate too but loses material. Highlight i9, g8, h9. |
| i06l5-02 | learn | Black | `57679:rh:def` | 13p −1; threat a7-a9#, Ra9 checks, needs Hc6 [chariot-horse]; holds a9-c9 (line), a9-a7 (exchange); General mated at once d9-e9; dubious a9-b9; 12 legal | `i06.m2` | Card for `i06.m2`. Threat `a7-a9#`. Moving the General fails: `d9-e9 a7-a9#`. Putting a piece between holds: `a9-c9 a7-a9 c9-a9`. So does the even exchange `a9-a7 c6-a7`. Leave out the dubious `a9-b9`. Highlight a7, a9, c9. |
| i06l5-03 | move, defend · G2 | Black | `105236:tr:def` | 11p +2; threat a7-c8#, Hc8 checks, needs Kd0 [trough + general]; holds e8-f7 (exit), e8-d9 (exit), e8-d7 (file); 9 legal | – | Threat `a7-c8#`. The Advisor leaves e8 and gives the General a way out: `e8-f7 a7-c8+ e9-e8`, `e8-d9 a7-c8+ e9-e8`, `e8-d7 a7-c8+ e9-d9` (the Advisor on d7 stands between the Generals). |
| i06l5-04 | move, defend 2 · G2 | Black | `2224:rr:def` | 15p +1; threat f5-d5#, Rd5 checks, needs Rf8 [chariots]; holds c8-c7 (back), d8-d9 (step); General mated at once d8-d7; 17 legal | – | Threat `f5-d5#`. `c8-c7 f5-d5+ c7-d7` and `d8-d9 f5-d5+ d9-e9` hold; `d8-d7 f5-d5#`. `c8-c6` stops the mate in one but allows a mate in two, so the goal needs `depth: 2`. A General step is right here. |
| i06l5-05 | choice, in check · G1 | Black | `994:rh:after=b6-d7` | 12p −2; in check from Hd7; holds i8-d8 (leg); wrong e9-e8 (then b7-b8#), e9-f9 (loses material), e9-d9 (loses material); 4 legal | `i06.m2` | All three wrong options `i06.m2`. `i8-d8` blocks the Horse's leg. `e9-e8 b7-b8#`; the other two steps lose the Chariot: `e9-f9 b7-b9+ f9-f8 b9-b8+ f8-f9 b8-i8`, `e9-d9 b7-b9+ d9-d8 b9-b8+ d8-d7 b8-i8`. |
| i06l5-06 | move, defend · G1 | Black | `6063:rh:def` | 11p −1; threat i3-d3#, Rd3 checks, needs Hc7 [chariot-horse]; holds f7-e8 (back); General mated at once d8-d7; 13 legal; tempting d8-d7 (then i3-d3#) | – | Threat `i3-d3#`. `f7-e8 i3-d3+ e8-d7`: the Advisor can now step in between. Tempting `d8-d7 i3-d3#`. |
| i06l5-07 | decision · G1 | Black | `115:kg:def` | 10p +1; threat h5-d5#, Rd5 checks, needs Ke0 [general]; holds f1-d1 (guard), c9-e7 (file), f9-e8 (file), g9-e7 (file); General mated at once d9-d8; loses material f1-e1 f1-f0; 20 legal; tempting d9-d8 (then h5-d5#) | `i06.m2` | Threat `h5-d5#`: on e9 the General would face the red General. The Advisor or an Elephant closes the e-file: `f9-e8 h5-d5+ d9-e9`, `c9-e7 h5-d5+ d9-e9`, `g9-e7 h5-d5+ d9-e9`. `f1-d1 h5-d5+ d1-d5`: the Chariot guards the d-file. `f1-f4 h5-d5#` wins a Horse and loses the game. `f1-e1+ e0-e1` and `f1-f0+ e0-f0` lose the Chariot. `d9-d8` is tagged `i06.m2`. The hint shows `f9-e8`. |
| i06l5-08 | decision · G0 | Black | `103177:rr:def` | 14p 0; threat a5-a9#, Ra9 checks, needs Rf8 [chariots]; holds a9-a5 (capture); General mated at once e9-d9; loses material f4-f8 f4-f0 d7-e8 a9-b9 a9-c9 a9-d9 a9-a8 a9-a7 a9-a6; 26 legal; tempting e9-d9 (then a5-a9#) | `i06.m2` | Threat `a5-a9#`. `a9-a5 f8-f4` is an even trade of Chariots: the row needs its own reason (§10). `f4-f8 a5-a9+ e9-e8 a9-a8+ e8-e9 a8-f8` loses a Chariot. `e9-d9` is tagged `i06.m2`. |
| i06l5-09 | decision · G0 | Black | `i05:21923:hc:def` | 11p −1; threat f4-e6#, Ce4 checks, needs He6 [i05 horse]; holds e8-d8 (step), e8-e9 (step); General mated at once e8-f8; loses material g1-g5 a7-c9 a7-c5 e8-e7; 26 legal; tempting e8-f8 (then f4-e6#) | – | An i05 threat (Horse behind Cannon): `f4-e6#`. Here a General step is right, `e8-d8` or `e8-e9`, so `i06.m2` is not learned as "never move the General": when the check comes, the General can still step away (`e8-d8 f4-e6+ d8-d9`, `e8-e9 f4-e6+ e9-d9`). No tag. `e8-f8 f4-e6#`; `e8-e7` loses two points. |
| i06l5-10 | decision · TR | Black | `2964:rrfull:def` | 18p 0; threat d7-d9+ and mate in two [chariots]; holds d9-e8 (guard), f9-e8 (guard); General mated in two e9-e8; loses material b2-d2 b2-b8 b2-b9 e7-g9 e7-g5 e7-c5 a8-d8 a8-f8 a8-g8 a8-i8 i9-h9 i9-g9 i9-i8; 42 legal; tempting i9-i0 (mate in two) | `i06.m2` | Threat `d7-d9+ e9-e8 h6-h8#`. `d9-e8 d7-d9+ e8-d9` and `f9-e8 d7-d9+ e8-d9`: the Advisor on e8 takes the Chariot. `i9-i0 d7-d9+ e9-e8 h6-h8#` wins a Cannon and loses the game. `e9-e8 h6-h8+ e8-e9 d7-d9#` is tagged `i06.m2`. After e7-g9, e7-g5, e7-c5 and i9-g9 a mate in three follows too. |

### Unit pool

| Id | Type · assist | Side | Source | Engine facts | Misconception | Notes for the texts |
| --- | --- | --- | --- | --- | --- | --- |
| i06-p01 | combination · G1 | Red | `u8l3#3` | 8p −2.5; b6-i6 (capture) a0-b0 i6-f6#, the same mate after all 10 replies; Rf6 checks, needs Ke1 [general]; tempting b6-f6+ i6-f6 | – | Does **not** show Chariot and Horse (§4): the mate is forced without the Horse. `b6-i6 a0-b0 i6-f6#`. Prompt `i06.p.chariot.mate2`, feedback `general`. Tempting `b6-f6+ i6-f6` loses the Chariot. |
| i06-p02 | combination · G1 | Red | `u8l3#4` | 7p −1.5; b6-d6+ h7-d7 d6-d7#, the only reply; Rd7 checks, needs Ke1 [general]; tempting b6-b9+ d9-d8 | – | Does **not** show Chariot and Horse (§4): the Horse on a3 plays no part. `b6-d6+ h7-d7 d6-d7#`. Prompt and feedback as i06-p01. Tempting `b6-b9+ d9-d8`. |

### How the misconceptions are taught

| Id | Card | Tagged wrong answers | Same idea without a tag |
| --- | --- | --- | --- |
| `i06.m1` the attack needs a check every move | i06l1-02 | the two wrong checks of i06l1-07, i06l2-06, i06-c01 | the tempting moves of i06l1-06, i06l2-04, i06l2-05, i06l3-06, i06l4-06, i06l4-07 (their right first move is quiet) |
| `i06.m2` defending means moving the General | i06l5-02 | all wrong options of i06l5-05 and i06-c12, one of i06-c06; the wrong General steps in the tables of i06l5-07, -08, -10 and i06-c03, -c05, -c11, -c13 to -c16 | i06l5-06 |
| `i06.m3` any quiet preparing move is enough | i06l1-02 | the wrong quiet move of i06l1-07, i06l2-06, i06-c01 | – |

In every `i06.m1` item the right first move is quiet (no check, no capture), and after it every reply is mated: the mate cannot be stopped any
more. The texts say this. The other quiet move leaves the opponent an answer (`i06.m3`), so "take the option without a check" does not find the right one.
A combination cannot carry a tag (tags live on choice options and table rows).
`i06.m2` is tagged only where no General step is accepted. In i06l5-04 and i06l5-09 a General step is right, on purpose: the lesson is "look
for all defences", not "never move the General".

## 4. The old lessons u8l1–u8l4

The classifier reads the finished mate from the board: which pieces check, and which pieces the mate cannot do without. T2 keeps
every position. Where a position does not show the pattern, its text must say what happens instead.

### Result for each position

| Old row | Task | Shows the named pattern? | What the engine shows | What the text must say | New id |
| --- | --- | --- | --- | --- | --- |
| `u8l1#0` | card | yes, with the General | Horse c8 checks; Soldier f8 covers e8 and f9; General d1 covers d9 | "beside the palace", never "palace corner"; name the Soldier and the General | i06l1-01 |
| `u8l1#1` | mate in 1 | **no** | `b9-c7#`: the Horse checks from c7, not c8; the General stands in the corner d9; the Soldier alone covers d8 and e9 | the Horse checks from beside the palace, one Soldier covers both exits; not a "Trough Horse" | i06l1-05 |
| `u8l1#2` | mate in 1 | yes, with the General | `f6-g8#`: Chariot d8 covers e8 and d9; General f1 covers f9 | who covers which exit | i06l1-03 |
| `u8l1#3` | mate in 1 | **no**, it is Chariot and Horse | `i8-g7#`: Horse on g7, General in the corner f9; Chariot e8 covers f8 and e9 | Chariot and Horse work together; not "Trough Horse" | i06l3-02 |
| `u8l1#4` | mate in 1 | yes, with the General | `d8-f8#`: the Chariot moves, the Horse on c8 checks (discovered check); Chariot f8 covers e8 and f9, General d0 covers d9 | which piece moves, which piece checks, and that the Horse's leg was blocked | i06l1-04 |
| `u8l1#5` | mate in 2 | yes, with the General | `f8-d8 h0-g0 i9-g8#`, the same mate after all 3 replies; quiet first move | the Chariot clears f8, the Horse's leg, and opens the f-file | i06l1-06 |
| `u8l2#0` | card | yes | Chariot c9 checks and covers d9 and f9; Chariot g8 covers e8 | each Chariot's job; not "trapped between them" | i06l2-01 |
| `u8l2#1` | mate in 2 | yes after one reply, **no** after the other | `i7-i8+ e8-e9 h6-h9#` needs both Chariots; `i7-i8+ e8-e7 h6-e6#` needs one Chariot and General d1 | tie the finish to the reply that is shown | i06l2-03 |
| `u8l2#2` | mate in 2 | yes | `g5-g8+ e8-e9 c7-c9#`, the only reply | the Chariot on c7 already covers e7 | i06l2-02 |
| `u8l2#3` | mate in 2 | **in part** | `a8-f8 a5-a4 c3-e3#`: both Chariots are needed, but one works on f8 and the other on the e-file, and General d0 is needed for d7 | a variation at right angles; name the General | i06l2-05 |
| `u8l2#4` | mate in 2 | yes | `i7-i8 c2-c1 i9-g9#`, the same mate after all 8 replies; quiet first move | the rear Chariot covers the rank in front of the General | i06l2-04 |
| `u8l3#0` | card | yes | Chariot f6 checks and covers f7 and f9; Horse c7 covers e8 | "here": the roles can change | i06l3-01 |
| `u8l3#1` | mate in 2 | **in part** | `g9-h7+ f8-e8 d9-d8#`: the forced line needs the Horse; the final mate needs only the Chariot and General d2 | the Horse drives the General to e8; the red General protects the Chariot | i06l3-04 |
| `u8l3#2` | mate in 2 | yes | `a4-c5 h4-h3 c5-e6#`: the Horse mates, Chariot e9 covers e8 and f9; quiet first move | the Horse needs two moves; not the only finish | i06l3-03 |
| `u8l3#3` | mate in 2 | **no** | `b6-i6 a0-b0 i6-f6#` needs the Chariot and General e1; the same first move forces mate without the Horse too | the Chariot mates with the General's help; no praise for the Horse | i06-p01 |
| `u8l3#4` | mate in 2 | **no** | `b6-d6+ h7-d7 d6-d7#`, the only reply; needs the Chariot and General e1; the Horse on a3 is idle | the same | i06-p02 |
| `u8l4#0` | card | yes | Chariot f5 checks and covers f7 and f9; General e0 covers e8 | the step to e8 would leave the Generals face to face; not "controls its whole file" | i06l4-01 |
| `u8l4#1` | mate in 1 | yes, with the Horse | `a6-e6#`: General d1 covers d8, Horse h9 covers f8 | name both helpers | i06l4-04 |
| `u8l4#2` | mate in 1 | yes | `c3-f3#`: General e0 covers e7 | the General's job; the Horse is idle | i06l4-03 |
| `u8l4#3` | mate in 1 | yes | `i5-d5#`: General e2 covers e8; the Advisor blocks d9 | the General's job; the blocked point | i06l4-02 |
| `u8l4#4` | mate in 2 | yes | `e7-d7 f8-f9 d7-f7#`, the only reply; the first move is a capture | taking the Advisor opens the e-file | i06l4-05 |
| `u8l4#5` | mate in 2 | yes | `d1-e1 f8-f9 b4-f4#`, the same mate after all 3 replies; quiet first move by the General | the General moves first and closes the side exit | i06l4-06 |

`src/content/i06-patterns.test.ts` pins this result.

### The two claims of the copy draft

1. **`u8l3#3` and `u8l3#4` still force mate without the red Horse: confirmed.** With the Horse removed, the same first move is still a mate in
   two in both positions. In the final position the mate needs only the Chariot and the General.
2. **`u8l1#1` and `u8l1#3` as variants of the Trough Horse: the classifier says no.** It calls a mate a Trough Horse only when the needed Horse stands on c8
   or g8 (c1 or g1 beside Red's palace). In both positions the Horse stands one rank lower and checks a General in the corner. `u8l1#3` is a complete
   Chariot and Horse mate. `u8l1#1` is a Horse and a Soldier.
   As far as I know, Chinese books have separate names for these points: 卧槽马 for c8 / g8, 钓鱼马 ("fishing Horse") for c7 / g7, and 挂角马 for the
   palace corners d7 / f7, so the old English title "Palcorner Horse" named a third pattern. This comes from general knowledge and not from a repository
   source. The unit uses only "Trough Horse", for c8 / g8 (D19). The neutral prompt `i06.p.side.mate1` of the copy draft is right for `u8l1#1`.

### Where the old rows go

05 §4 puts `u8l1#1`–`#5` in i06l1 and `u8l3#1`–`#4` in i06l3. Three rows go elsewhere (D19):

- `u8l1#3` moves to i06l3 as a G2 item, because it is a Chariot and Horse mate.
- `u8l3#3` and `u8l3#4` move to the unit pool (More practice), because a lesson called "Chariot and Horse" should not train mates where the
  Horse is idle.

**Rules of 05.** T2 holds: every new lesson i06l1–i06l4 keeps core items of its old lesson, so the planned targets of `LEGACY_MAP`
(`u8l1`–`u8l4` → `i06l1`–`i06l4`) need no change. NAME: the title and the card of i06l1. FB: each row gets its own explanation, and G1 rows the four
feedback parts. LEAK: old rows stand only at G2 and G1, never at G0, TR or in the check pool. BLK: met by new Black items, not by colour twins (as in i05).

## 5. Check pool i06-check

### Blueprint

| Objective | Attack (TC) | Defence (DE) | Items |
| --- | ---: | ---: | --- |
| i06l1 | 2 | 1 | c01–c03 |
| i06l2 | 1 | 2 | c04–c06 |
| i06l3 | 2 | 1 | c07–c09 |
| i06l4 | 1 | 2 | c10–c12 |
| i06l5 | – | 4 | c13–c16 |
| **Total** | **6** | **10** | 9 Black, 7 Red |

All ten defending items are `critical` (D19). A form has 8 items: 6 own ones and 2 from earlier units. The 6 own items must cover five objectives, so only one objective can come twice.
`DEFENDER_UNITS` asks for at least 3 own defending items. So i06l5 alone cannot supply them, and the attack lessons need defending items too: "the
Trough Horse threatens; stop it" belongs to i06l1. I compared six blueprints over all possible first forms and with 200 seeds of the real form builder:

| Blueprint (attack + defence) | Total | First forms that leave a fresh second form | Fresh second form in the builder |
| --- | --- | ---: | ---: |
| four times 3 + 0, then 0 + 4 | 12 + 4 | no valid form | 0 of 200 |
| four times 2 + 1, then 0 + 4 | 8 + 8 | 96.6 % | 194 of 200 |
| three times 2 + 1, once 2 + 0, then 0 + 5 | 8 + 8 | 84.6 % | 182 of 200 |
| three times 2 + 1, once 1 + 2, then 0 + 4 | 7 + 9 | 99.7 % | 199 of 200 |
| **two times 2 + 1, two times 1 + 2, then 0 + 4** | **6 + 10** | **100 %** | **200 of 200** |
| four times 1 + 2, then 0 + 4 | 4 + 12 | 100 % | 200 of 200 |

The chosen one has the most attack items among those that never fail. With the real 16 items the form builder gave a first form, a fresh second form and a
third form for all 200 seeds. Each form had 6 own items, at least 3 own defending items, at least 3 Black items and at least 1 critical item.

### Items

All are G0, without hints or highlights. No position comes from `u8`.

| Id | Type · assist | Side | Source | Engine facts | Misconception | Notes for the texts |
| --- | --- | --- | --- | --- | --- | --- |
| i06-c01 | choice · G0 | Red | `49681:tr:back=g8-f8` | 15p −0.5; g8-f8 (quiet) g5-g4 b6-c8#, the same mate after all 22 replies; Hc8 checks, needs Rf8 [trough]; tempting b6-c8+ e9-f9, g8-e8+ d9-e8, e1-f1 h7-f7 | `i06.m1`, `i06.m3` | Contrast. `g8-f8 g5-g4 b6-c8#`: all 22 replies allow the mate: say so; after three of them a second Horse move mates too (`g8-f8 e7-c9 b6-d7#`). The checks fail (`i06.m1`): `b6-c8+ e9-f9`; `g8-e8+ d9-e8` loses the Chariot. `e1-f1` is quiet too (`i06.m3`). It threatens the same mate on c8, because the red General would cover f9, but three replies close the f-file: `e1-f1 h7-f7`, `e1-f1 e8-f7`, `e1-f1 h9-f9+`. |
| i06-c02 | combination · G0 | Black | `11277:tr:black` | 12p −0.5; h3-g1+ e0-f0 a2-f2#, 3 replies, also e0-d0 a2-d2#, e0-e1 a2-a1#; Rf2 checks, needs Hg1 [trough]; tempting h3-f2+ e0-f0 | – | `h3-g1+ e0-f0 a2-f2#`, `h3-g1+ e0-d0 a2-d2#`, `h3-g1+ e0-e1 a2-a1#`: write "after …". Feedback family `team`. Tempting `h3-f2+ e0-f0`. |
| i06-c03 | decision · G0 critical | Black | `105187:tr:def` | 16p −2; threat f6-g8#, Hg8 checks, needs Rf3 [trough]; holds e8-f9 (guard), e8-f7 (leg), e8-d7 (guard); loses material d8-d1 e9-f9; 20 legal; tempting d8-d0 (then f6-g8#) | `i06.m2` | Threat `f6-g8#`. `e8-f7` stands on the Horse's leg; `e8-f9 f6-g8+ d8-g8` and `e8-d7 f6-g8+ d8-g8` open the rank for the Chariot. Tempting `d8-d0 f6-g8#` wins an Advisor and loses the game. `e9-f9` (tagged `i06.m2`) loses two points. |
| i06-c04 | combination · G0 | Red | `5131:rr` | 13p +1; g7-g8+ e8-e9 c5-c9#, 2 replies, also e8-e7 c5-c7#; Rc9 checks, needs Rg8 [chariots]; tempting c5-c8+ a8-c8 | – | `g7-g8+ e8-e9 c5-c9#`, `g7-g8+ e8-e7 c5-c7#`: write "after …". Tempting `c5-c8+ a8-c8`: the other Chariot checks first, and the black Chariot takes it along the rank. Red wins the Chariot back (`c5-c8+ a8-c8 g7-g8+ e8-e9 g8-c8`), but the mate in two is gone. `g7-e7+ e8-e7` loses a Chariot. |
| i06-c05 | decision · G0 critical | Black | `6463:rr:def` | 15p +1; threat h8-h9#, Rh9 checks, needs Rf8 [chariots]; holds f1-f8 (exchange); General mated at once e9-d9; loses material f1-h1 f1-e1 f1-f0; 30 legal; tempting e9-d9 (then h8-h9#) | `i06.m2` | Threat `h8-h9#`. Only the even exchange `f1-f8 h8-f8` holds. `f1-h1`, `f1-e1+` and `f1-f0+` lose the Chariot and run into a mate in three. `e9-d9` is tagged `i06.m2`. |
| i06-c06 | choice, in check · G0 critical | Red | `1140:rr:after=a4-a8:black` | 11p +1; in check from Ra1; holds d0-e1 (line); wrong f1-f0 (then c0-d0#), b6-b1 (loses material); 3 legal | `i06.m2`, `b08.m1` | `d0-e1 a1-e1+ f1-e1`: the Advisor steps in between and is protected. `f1-f0 c0-d0#` (`i06.m2`); `b6-b1 a1-b1+` loses the Chariot (`b08.m1`). Only three legal moves, so three options. |
| i06-c07 | combination · G0 | Black | `15622:rh:black` | 15p +1.5; f5-g3+ f1-e1 a5-e5#, 2 replies, also f1-f2 a5-f5#; Re5 checks, needs Hg3 [chariot-horse]; tempting f5-e3+ f1-e1 | – | `f5-g3+ f1-e1 a5-e5#`, `f5-g3+ f1-f2 a5-f5#`: write "after …". Tempting `f5-e3+ f1-e1`. |
| i06-c08 | move, checkmate · G0 | Red | `11024:rh` | 14p 0; h8-f7#; Ri8 checks, needs Hf7 [chariot-horse]; tempting h8-g6+ e8-e9 | – | Discovered check: `h8-f7#`. The Horse opens the rank for the Chariot and covers e9. Tempting `h8-g6+ e8-e9`: the same check, but the Horse goes to the wrong point. |
| i06-c09 | decision · G0 critical | Black | `733562:rh:def` | 13p −1; threat e5-f7#, Hf7 checks, needs Rg8 [chariot-horse]; holds d4-f4 (guard), c5-e6 (leg), d9-e8 (guard), f9-e8 (guard); loses material d4-d8 d4-d0; 27 legal; tempting d4-e4 (then e5-f7#) | – | Threat `e5-f7#`, the Horse on the palace corner. `c5-e6` stands on the Horse's leg. The others take the Horse when it arrives: `d4-f4 e5-f7+ f4-f7`, `d9-e8 e5-f7+ e8-f7`, `f9-e8 e5-f7+ e8-f7`. Tempting `d4-e4 e5-f7#`: the Chariot attacks the Horse, but the Horse leaves with mate. `d4-d8 g8-d8` and `d4-d0+ e0-d0` lose the Chariot. The General has no legal step, so no tag. |
| i06-c10 | combination · G0 | Black | `11373:kg:black` | 10p −2; e4-f4+ i2-f2 f4-f2#, the only reply; Rf2 checks, needs Ke7 [general]; tempting e4-e0+ f0-f1 | – | `e4-f4+ i2-f2 f4-f2#`: the black General covers the e-file. Tempting `e4-e0+ f0-f1`. |
| i06-c11 | decision · G0 critical | Red | `24238:kg:def:black` | 11p +2; threat e3-f3#, Rf3 checks, needs Ke7 [general]; holds c0-e2 (file), g0-e2 (file), d2-e1 (file); General mated at once f0-f1; loses material d5-e5 d5-f5 d5-d7 d5-d3; 21 legal; tempting d5-b5 (then e3-f3#) | `i06.m2` | Threat `e3-f3#`. An Elephant or the Advisor closes the e-file: `c0-e2 e3-f3+ f0-e0`, `g0-e2 e3-f3+ f0-e0`, `d2-e1 e3-f3+ f0-e0`. Tempting `d5-b5 e3-f3#` wins a Horse and loses the game. `f0-f1` is tagged `i06.m2`. |
| i06-c12 | choice, in check · G0 critical | Black | `105:kg:after=i6-g7` | 11p +1; in check from Hg7; holds f6-f7 (leg); wrong e8-f8 (then d6-f6#), e8-d8 (then d6-d7#), e8-e9 (loses material); 4 legal | `i06.m2` | All three wrong options `i06.m2`. `f6-f7` blocks the Horse's leg. `e8-f8 d6-f6#`, `e8-d8 d6-d7#`; `e8-e9 d6-f6` loses the Chariot. |
| i06-c13 | decision · G0 critical | Black | `5756:tr:def` | 11p −1; threat b6-c8+ and mate in two [trough]; holds a7-b7 (leg), a7-c7 (guard); General mated in two e9-e8; loses material a7-d7 a7-a8 f9-e8; 19 legal; tempting e9-e8 (mate in two) | `i06.m2` | Threat `b6-c8+ e9-e8 h1-h8#`. `a7-b7` stands on the Horse's leg, `a7-c7` guards c8. `e9-e8 h1-h8+ e8-e9 b6-c8#` is tagged `i06.m2`. `f9-e8` loses the Chariot and runs into a mate in three. |
| i06-c14 | decision · G0 critical | Red | `104574:rr:def:black` | 14p −0.5; threat c4-f4+ and mate in two [chariots]; holds e2-c4 (capture), c3-c4 (capture); General mated in two f1-f2; loses material a0-e0 a0-a3 a0-a4 f0-e1 c3-f3; 26 legal; tempting f1-f2 (mate in two) | `i06.m2` | Threat `c4-f4+ c3-f3 f4-f3#`. `e2-c4 e0-a0` and `c3-c4 e0-a0` are even trades of Chariots: these rows need their own reasons (§10). `f1-f2 c4-f4+ c3-f3 f4-f3#` is tagged `i06.m2`. |
| i06-c15 | decision · G0 critical | Black | `56089:kg:def` | 11p +1; threat f0-d0#, Rd0 checks, needs Ke2 Hf5 [chariot-horse + general]; holds f4-e4 (file), i5-i8 (back), f9-e8 (file); General mated at once d9-d8; loses material i5-i0 c9-e7; 22 legal; tempting i5-f5 (mate in two) | `i06.m2` | Threat `f0-d0#`. `f4-e4 f0-d0+ d9-e9` and `f9-e8 f0-d0+ d9-e9` close the e-file. `i5-i8 f0-d0+ i8-d8`: the same Chariot drops back to step in between, so the reason is `i06.r.back`. Tempting `i5-f5 f0-d0+ f5-d5 d0-d5#` wins a Horse and loses the game. `d9-d8` is tagged `i06.m2`. |
| i06-c16 | decision · G0 critical | Red | `28435:rh:def:black` | 13p −1; threat h0-g2+ and mate in two [chariot-horse]; holds d1-h1 (leg); General mated in two f0-e0; loses material d0-e1 d1-g1 d1-d9 e2-g0; 23 legal; tempting f0-e0 (mate in two) | `i06.m2` | Threat `h0-g2+` and mate in two. Only `d1-h1`, on the Horse's leg, holds. `f0-e0 h0-g2+ e2-g0 i0-g0#` is tagged `i06.m2`. |

**No slower mate.** The check pool and the transfer items ask for "the best move" and state no number of moves. A first move that also mates by force, only
later, would be marked wrong there without a reason. `npx tsx scripts/generate-i06.ts slower` searches all 172 other legal first moves of i06l4-08, i06-c02, -c04, -c07, -c08
and -c10: none of them forces mate within four more moves. The first position of i06-c04, `17171:rr:back=d5-d8`, failed this check (its tempting check `c9-d9+` is a forced mate in four),
so a spare took its place. The wrong options of the three choices pass the same check (`holds`). The first quiet option of i06l2-06, `i8-i1`, did not. In a lesson the
prompt of every other mating item states the number of moves.

## 6. Decision rule

Gains are counted from the position **before** the learner's move, with the best play for both sides (`src/content/proof-search.ts`). The first rule that fits decides:

1. The opponent can force mate within two moves → `error`.
2. At least 1 point is lost at 6 plies → `error`, "you lose material".
3. The guard `{ h: 3 }` fails (2 points lost at 4 plies) although less than 1 point is lost at 6 plies → **the position is not used**, because no row could be
   both valid and true.
4. Half a point is lost at 4 or 6 plies, or 2 points at 5 plies → `dubious`.
5. Everything else → `target`.

**The longer look.** The finished table is searched again at 8 plies. The position is used only when every accepted move is less than 2 points down there (a
Soldier at most), and every refused move without a mate is still worse: an `error` loses at least 1 point, a `dubious` move at least half a point, and both at least 2 when an accepted move is down as well. So no refused move is as
good as an accepted one. The independent review found two positions that a rule of six plies let through, and both were replaced: `21018:kg:def` (i06l5-07) accepted
`g9-e7`, which loses an Elephant at ply 8, and `4404:rh:def` (i06-c09) refused `f7-g9` and `f7-h8`, which are level again there. Deeper searches, done once
and not part of the tests (9 or 10 plies, as far as 3 million nodes reach), show the same order in every table. One accepted move is 2 points down at 10 plies: i06l5-06
`f7-e8`, the only move that stops the mate.

Items with a threat (before the check) need more: the learner has no mate within two and no move that wins 2 points within four plies, at most a third of the
legal moves are accepted, and the material is within 2 points. Items in check have one right answer and 3 to 5 legal moves. A table with one accepted move gets
`alternatives: false`. A `defend` item is used only when every move that stops the mate is also sound, because its judge looks only for the mate. That is why
i06l5-04 uses `depth: 2`.

**Difference from i04 and i05.** They counted from the position after the move, so every even exchange became `dubious`. Here an exchange that is recaptured counts as no loss.
`i06.m2` needs this: the exchange is one of the two answers it teaches.

All rows that say "you lose material" were checked again with exact search: each one loses at least 1 point. After eight of them the opponent can also mate in
three: i06l5-10 e7-g9, e7-g5, e7-c5 and i9-g9; i06-c05 f1-h1, f1-e1 and f1-f0; i06-c13 f9-e8. Their texts may say "you lose material" but not "you are safe from mate".

## 7. Classifiers and candidates

`src/content/i06-patterns.ts` names a pattern only from pieces the mate **needs**, so an idle piece never counts:

| Tag | Rule |
| --- | --- |
| `trough` | a needed Horse stands on c8 or g8 (c1 or g1 beside Red's palace) |
| `chariots` | both Chariots are needed |
| `chariot-horse` | a Chariot and a Horse that is not on the trough point are needed |
| `general` | the attacker's General is needed |

A mate can show two patterns, for example a Trough Horse with the General. Defences are named by how they work (`methodOf`): check first, step, capture,
exchange, Horse's leg, block, stop, guard, close the file, open an exit, step in between later with the same piece (`back`), later answer by another piece.

A position is a pure function of its seed, `"<n>:<profile>[:back=<move>][:def|:after=<move>][:black]"`: profiles `tr`, `rr`, `rh`, `kg` build one pattern, `…full`
adds pieces, `…lean` has few defenders; `back` takes a quiet first move back, `def` gives the move to the defender, `after` plays a check first, `black` swaps the colours.

**Vetting.** Attack: exactly one first move mates in the stated number of moves, every reply is mated, the pattern appears after every best defence, and every tempting move has a
refutation. Defence: the opponent has exactly one mating move (or one first move of a mate in two), and the whole table follows §6. All: legal placement, no duplicate and no
near duplicate among the 970 stored positions or each other.

| Pattern of the mate | Attack | Defence | In check | Total |
| --- | ---: | ---: | ---: | ---: |
| Trough Horse | 16 | 15 | 1 | 32 |
| Two Chariots | 11 | 13 | 2 | 26 |
| Chariot and Horse | 11 | 13 | 4 | 28 |
| Chariot with the General only | 6 | 5 | – | 11 |
| i05 Cannon pattern (for mixing) | – | 3 | – | 3 |
| **Total** | **44** | **49** | **7** | **100** |

Each seed is counted once. The General is needed in 27 of them: the 11 above, 13 Trough Horse mates and 3 Chariot and Horse mates.

What the search showed: quiet first moves with near-equal material (within 2 points) are rare. Only 12 vetted positions have one: five are used (i06l1-07, i06l2-06, i06l3-06,
i06l4-07, i06-c01) and seven are spares (`9097`, `1243`, `40437`, `17171`, `59964`, `542187`, `62997`).
So the card i06l1-02 uses a position with a clear material lead. Self-play games gave no usable defence, so the transfer items use fuller sampled boards (18 pieces).

## 8. Proofs

Measured on one machine, all four files in one run: about one minute. Nearly all of it goes into the 8-ply searches of the defence file.

| Test file | What it proves |
| --- | --- |
| `i06-patterns.test.ts` | the result of §4 for all 22 old rows, the two claims, a few seeds with their exact positions, every defence method, the exchange rule, and a fingerprint of the sampler (15 profiles, 60 seeds each) |
| `pilot-i06.test.ts` | structure, ladder, prompts, sources re-created from seeds, T2 positions and lines, near duplicates, two check forms for 10 seeds; cards; every attack item: one first move, every reply mated, the finish shows what its texts talk about, the tempting move spoils the attack; no wrong contrast option or tempting move in an attack without a stated move count forces mate within four more moves (§5) |
| `pilot-i06-defence.test.ts` | one test per item, so `-t "i06l5-08:"` runs one: the threat, the class of every legal move from the rule of §6, every reason shown for an accepted move as a fact of the board, the `i06.m2` steps, and the longer look at 8 plies |
| `pilot-i06-texts.test.ts` | every text exists in both languages and is used; each names the moves it relies on in the learner's notation; no text before a retry gives away a right move; neutral prompts and shared texts stay neutral |

What keeps it cheap:

- **Null windows.** A table row needs only answers such as "is at least 1 point lost at 6 plies?". `searchAtLeast` answers that without the exact score. When the rule was
  written, it gave the same classes as exact search on 58 vetted defence and in-check positions and on the 9 decision tables of i05.
- **`proof-search.ts`** (PR #24): the same answers as the engine and the analysis layer, remembered per position.
- **Limits.** `ROW_NODES`, `TABLE_NODES` and `LATE_NODES` throw out positions that are expensive to prove.
- **No mate searches of depth 3.** Every mate here has one or two moves. The 8-ply searches of §6 run only for the finished table of a used item, and only for moves that are not
  mated.

The rule of the tables is written twice, in `rowOf` (search for candidates) and in `pilot-i06-defence.test.ts` (proof), so the proof does not repeat the code that made the tables.

## 9. Deviations from the design

1. **Old rows** (05 §4): `u8l1#3` in i06l3; `u8l3#3` and `#4` in the unit pool (§4, D19).
2. **Highlights** (02 "Guided: … with highlights"): `move` and `combination` items have no highlight field. The cards show the pattern, G2 prompts name it, G1
   combinations have a text hint. Same as i05.
3. **Independent items** (02 "reused items without highlights"): the G0 items are new positions, mostly Black. The old rows stay at G2 and G1.
4. **Lesson size:** 6 to 8 practice items instead of 5 to 6, because 05 makes nearly all old rows core items. Same as i05.
5. **Contrast items:** i06l1 and i06l2 have a choice, with two wrong checks (`i06.m1`) and a wrong quiet move (`i06.m3`, a third misconception for 02). In i06l3 and i06l4 the contrast is a combination whose tempting check is the same idea one move too early (i06l3-06, i06l4-07).
   The positions found for a choice there had wrong checks that win more than 2 points, which makes "which move is best?" unclear.
6. **Defending items in the pool** carry the objective of the pattern they stop (§5).
7. **Decision rule:** even exchanges are accepted (§6, D19).
8. **Transfer:** i06l4-08 (Red, attack, mixed with the Double Cannon of i05) and i06l5-10 (Black, defence). i06l5-09 is an extra i05 defence at G0. That covers "both colours, mixed with i05".

## 10. For the text writer

Corrections and gaps in the copy draft, found with the engine:

- **New reasons:** `i06.r.step` for an accepted General step (i06l5-09: `e8-d8`, `e8-e9`). `i06.r.trade` for i06l5-08 `a9-a5` and i06-c14 `e2-c4`, `c3-c4`: the learner takes a
  Chariot, but the opponent then takes one elsewhere. `i06.r.back` for i06-c15 `i5-i8`: the piece that moved drops back to block; `i05.r.block` speaks of another piece. `i06.r.loses` for every row that loses material, because `i05.r.loses` ("you stop the immediate mate") does not fit a mate in two.
- **`i06l2-05`:** after `a8-a7+` the Elephant takes the Chariot (`c9-a7`). The draft says that the General escapes. That is legal too, but not the refutation to show.
- **`i06.fb.trough.key` speaks of a mating Horse.** In i06l1-08 and i06-c02 the Chariot mates, so they use the family `team`.
- **Finishes that depend on the reply:** i06l1-08, i06l2-03, i06l2-07, i06l3-05, i06l3-06, i06l3-07, i06-c02, i06-c04, i06-c07. Write "after …". In all other mates in two one move mates after every reply.
- **Finishes that are not the only one:** after some replies a second move wins too, in i06l3-03, i06l3-06, i06l4-05 and i06-c01 (see the notes). Do not write "the only mate" about the last move there.
- **`i06.r.dubious` is not needed:** no decision table of this plan has a dubious row (only the card i06l5-02 has one, and its text leaves it out).
- **Loss of a piece and a mate in three:** see the end of §6.

The unit has 145 text keys of its own. `plan --keys` lists the ones that `messages.ts` does not have.

## 11. After the build

- `npx tsx scripts/build-i06.ts` writes `lessons/i06-horse-and-chariot-mates.json` and `assessment/i06-check.json` from `ITEMS` with status `verified`. Running it after the review
  resets the approved statuses.
- When the old Intermediate lessons retire (REL-2), `scripts/i06-items.ts` and the tests must read `u8` from its frozen copy.

## 12. Decisions

The owner asked the implementer to decide the six open questions of the preparation. DECISIONS D19 has the reasons.

1. **Old rows:** the three moves of §4 are accepted.
2. **Names:** "Trough Horse" for a Horse on c8 / g8 (c1 / g1). A Horse on c7 / g7 gets no name.
3. **Critical items:** all ten defending items of the check pool.
4. **Prompts:** the pool, the transfer items and all G0 decisions do not say that there is a mate or a threat.
5. **Remediation:** the default. A failed defending item brings the practice of its objective's lesson and the card of its misconception tag.
6. **Exchange rule:** even exchanges are right answers.

The independent review added three more: the longer look at 8 plies (§6), `i06.m3` with a wrong quiet move in every contrast choice (§3), and the four-move limit for checking alternative attacks in prompts without a move count (§5).

## Appendix: spare candidates

64 vetted positions, for replacements. The commands `plan --spares` and `show <seed>` prove and draw them. Lean positions (large material lead) suit cards only.
In the check pool an attack also needs the check of §5, "No slower mate": `17171`, `10100`, `6337` and `12215` fail it, the other attack spares were not checked.

**Attack · Trough Horse** (8)

| Seed | Side | Engine facts |
| --- | --- | --- |
| `13993:tr:black` | Black | 15p 0; a2-c1+ e0-d0 h2-d2#; [trough] |
| `16605:tr` | Red | 11p −1; b6-c8+ e9-f9 g2-f2#; [trough] |
| `13755:tr` | Red | 14p 0; h6-g8#; [trough + general] |
| `9097:tr:back=d2-e1` | Red | 9p 0; d2-e1 (quiet) f9-e8 d8-d9#; [trough + general] |
| `57223:trlean:back=a8-d8:black` | Black | 13p +9; a1-d1 (quiet) e2-g0 h3-g1#; [trough] |
| `6672:trfull` | Red | 17p −1; i9-g8+ e9-f9 f5-f7#; [trough] |
| `1243:trfull` | Red | 20p +2; c8-d8 (quiet) i1-g2 f8-f2#; [trough] |
| `5028:trfull` | Red | 18p −1.5; i7-g8+ e9-f9 h6-f6#; [trough] |

**Attack · Two Chariots** (8)

| Seed | Side | Engine facts |
| --- | --- | --- |
| `40437:rr:back=e1-f0:black` | Black | 12p +2; e8-f9 (quiet) e0-d0 c3-c0#; [chariots] |
| `10100:rr:black` | Black | 13p 0; g8-g1+ e1-e2 c7-c2#; [chariots] |
| `6337:rr:black` | Black | 10p +1; b3-b1+ d0-e1 h4-f4#; [chariots] |
| `17171:rr:back=d5-d8` | Red | 11p 0; d5-d8 (quiet) i4-h4 c9-d9#; [chariots] |
| `12215:rr` | Red | 15p +2; g6-f6#; [chariots] |
| `11984:rrlean:back=c8-f8` | Red | 11p +19; c8-f8 (quiet) e5-e4 g7-g9#; [chariots] |
| `41941:rrlean:back=f1-f8` | Red | 11p +21; f1-f8 (quiet) e4-f6 b0-b9#; [chariots] |
| `57307:rrlean:back=e3-a3` | Red | 9p +20; e3-a3 (quiet) d4-d3 a3-a9#; [chariots] |

**Attack · Chariot and Horse** (6)

| Seed | Side | Engine facts |
| --- | --- | --- |
| `13284:rh` | Red | 12p +1.5; e8-c7+ d9-e9 g3-g9#; [chariot-horse] |
| `6946:rh:black` | Black | 10p +2; c4-d2+ e0-f0 i2-f2#; [chariot-horse] |
| `11430:rh` | Red | 13p +1; b8-d7#; [chariot-horse] |
| `59964:rh:back=d8-b7:black` | Black | 13p −1; d1-b2 (quiet) e0-f0 c3-c0#; [chariot-horse] |
| `542187:rh:back=e5-d7:black` | Black | 12p +2; e4-d2 (quiet) a0-a1 g3-g0#; [chariot-horse] |
| `137214:rhlean:back=c5-d7:black` | Black | 13p +15; c4-d2 (quiet) d0-e1 i2-i0#; [chariot-horse] |

**Attack · General** (6)

| Seed | Side | Engine facts |
| --- | --- | --- |
| `14738:kg:black` | Black | 13p 0; a3-c2+ e1-f1 d0-d1#; [general] |
| `14596:kg` | Red | 11p −1; e3-d3+ h5-d5 d3-d5#; [general] |
| `5822:kg` | Red | 10p +2; c2-d2+ a4-d4 d2-d4#; [general] |
| `122141:kglean:back=e1-f1:black` | Black | 13p +5; e8-f8 (quiet) b0-c2 h3-g1#; [trough + general] |
| `62997:tr:back=e0-f0:black` | Black | 11p +1; e9-f9 (quiet) c3-c4 h3-g1#; [trough + general] |
| `78856:kglean:back=d2-e2:black` | Black | 12p +8; d7-e7 (quiet) f1-f2 i3-f3#; [general] |

**Defence · Trough Horse** (9)

| Seed | Side | Engine facts |
| --- | --- | --- |
| `1380:tr:def` | Black | 13p −1; threat i7-g8# [trough + general]; holds b3-f3 (check), b3-g3 (guard), b3-b1 (check), e8-f9 (exit), e8-f7 (file), e8-d7 (exit); 24 legal |
| `100273:tr:def` | Black | 12p −1; threat h6-g8# [trough + general]; holds e8-f9 (guard), e8-f7 (guard), e8-d7 (guard); 18 legal |
| `13521:tr:def` | Black | 12p −2; threat e8-e9# [trough]; holds f9-e8 (exchange); 15 legal |
| `1025:tr:def` | Black | 13p +2; threat d8-f8 and mate in two [trough]; holds d9-e8 (stop), f9-e8 (stop); 8 legal |
| `104082:tr:def` | Black | 14p −1; threat i9-g8# [trough]; holds a6-f6 (back), a6-g6 (guard); 18 legal |
| `6101:tr:def` | Black | 14p 0; threat e6-d6 and mate in two [trough]; holds b7-d7, d9-d8 (step); 32 legal |
| `1185:tr:def` | Black | 14p −1; threat i7-g8 and mate in two [trough]; holds b3-f3, b3-g3 (guard); 24 legal |
| `109569:tr:def` | Black | 13p 0; threat f6-g8# [trough + general]; holds e8-f9 (guard), e8-f7 (leg), e8-d7 (guard), e9-f9 (step); 18 legal |
| `201209:trfull:def` | Black | 17p −2; threat a9-c8# [trough]; holds f9-e7 (guard); 35 legal |

**Defence · Two Chariots** (8)

| Seed | Side | Engine facts |
| --- | --- | --- |
| `7049:rr:def` | Black | 14p +1; threat d6-f6# [chariots]; holds f8-f9 (step); 11 legal |
| `6367:rr:def` | Black | 13p −1; threat b5-f5# [chariots]; holds a8-b8 (answer); 20 legal |
| `4426:rr:def` | Black | 13p −1; threat c7-c9# [chariots]; holds g6-g8 (capture); 26 legal |
| `9251:rr:def` | Black | 14p −0.5; threat a9-c9 and mate in two [chariots]; holds e5-e9 (guard); 26 legal |
| `6899:rr:def` | Black | 13p −1; threat b9-d9 and mate in two [chariots]; holds b3-b9 (exchange), e7-g9 (guard); 32 legal |
| `171:rr:def` | Black | 13p +2; threat g6-g9# [chariots]; holds d3-g3 (guard), c9-e7 (guard), g9-i7 (guard), g9-e7 (guard); 32 legal |
| `105529:rr:def` | Black | 13p +2; threat f2-f4# [chariots]; holds f4-f7 (line), f4-f2 (exchange), e5-e4 (guard), h9-h4 (guard); 19 legal |
| `35918:rrfull:def` | Black | 19p +2; threat f6-f8# [chariots]; holds d9-f9 (exchange), i9-f9 (exchange); 25 legal |

**Defence · Chariot and Horse** (8)

| Seed | Side | Engine facts |
| --- | --- | --- |
| `12119:rh:def` | Black | 14p +1; threat h2-h8# [chariot-horse]; holds f9-e8 (exit); 13 legal |
| `56653:rh:def` | Black | 13p −2; threat f8-d7# [chariot-horse]; holds d9-e8 (leg), f9-e8 (leg); 16 legal |
| `63545:rh:def` | Black | 13p −0.5; threat c9-b7 and mate in two [chariot-horse]; holds e7-c9 (exchange), f7-f9 (guard); 27 legal |
| `7121:rh:def` | Black | 16p −2; threat d8-d9# [chariot-horse]; holds d9-e8 (guard), f9-e8 (guard); 17 legal |
| `23533:rh:def` | Black | 13p −0.5; threat i9-g9# [chariot-horse]; holds d1-d9 (guard), c9-e7 (guard); 35 legal |
| `721539:rh:def` | Black | 13p −2; threat e5-f7# [chariot-horse]; holds c3-c7 (guard), d9-e8 (guard), f9-e8 (guard); 20 legal |
| `723593:rh:def` | Black | 15p +1; threat d6-f7# [chariot-horse]; holds c5-e6 (leg); 31 legal |
| `739129:rh:def` | Black | 13p −2; threat b7-b8# [chariot-horse]; holds e5-d7 (exchange), e5-c6 (guard); 24 legal |

**Defence · General** (5)

| Seed | Side | Engine facts |
| --- | --- | --- |
| `61429:kg:def` | Black | 12p −1; threat b5-d5# [general]; holds a3-d3 (guard), a3-e3 (check), c9-e7 (file), g9-e7 (file); 19 legal |
| `32888:kg:def` | Black | 14p +1; threat h6-g8# [trough + general]; holds e8-f9 (guard), e8-f7 (guard), e8-d7 (guard); 13 legal |
| `34800:kg:def` | Black | 10p +2; threat g1-d1# [general]; holds f7-e8 (answer), g9-e7 (file); 11 legal |
| `7076:kg:def` | Black | 11p −1; threat f5-d5# [general]; holds a1-d1 (guard), a1-a8 (back), f7-e8 (file), i9-i8 (back); 25 legal |
| `208903:kgfull:def` | Black | 17p 0; threat f9-f8# [trough + general]; holds e8-d8 (step); 30 legal |

**Defence · i05 pattern** (2)

| Seed | Side | Engine facts |
| --- | --- | --- |
| `i05:25239:hc:def` | Black | 9p −0.5; threat b6-d7# [i05 horse]; holds c5-b7 (back), d9-e9 (step), d9-d8 (step); 10 legal |
| `i05:14777:dcfull:def` | Black | 18p −1; threat i6-i9# [i05 double]; holds g6-i7 (stop), e9-f9 (step); 25 legal |

**In check** (4)

| Seed | Side | Engine facts |
| --- | --- | --- |
| `28:tr:after=e7-g8` | Black | 15p +1; in check from Hg8; holds a8-g8 (capture); General mated e9-e8 (a5-a8#); 4 legal |
| `770:rr:after=e5-e7` | Black | 14p 0; in check from Re7; holds c5-e7 (capture); General mated e9-f9 (a6-f6#); 3 legal |
| `516:rh:after=d7-e7` | Black | 14p −1; in check from Re7; holds c5-e7 (capture), f7-e8 (line); General mated e9-f9 (h9-g7#); 5 legal |
| `961:kg:after=h5-g7` | Black | 14p 0; in check from Hg7; holds f5-g7 (capture); General mated e8-e9 (a9-d9#); 3 legal |
