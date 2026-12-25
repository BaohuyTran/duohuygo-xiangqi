# Coverage matrix (step 3 content)

Created by S3.1 (06-backlog.md §5.2 B5) and updated by every step-3 batch: items per unit by type, strand, colour,
quiet share and ladder step (02-curriculum.md §5.2), plus the unit's check pool. Counts are taken from the unit files
(`src/content/lessons/<unit>-*.json`) and the check pools (`src/content/assessment/<unit>-check.json`); "practice" means
every non-`learn` item of the lessons (unit pools, MU1, are listed separately when a unit has one). Status column: the
lowest item status in the unit (`verified` = authored and engine-verified, not yet independently reviewed).

Level rules checked at the release item (S3.4 for Basic): ≥ 1/3 Black of practice and assessment items, ≥ 1/4 quiet in
PA/OD/DE units, every strand of 02 §9.2 present.

## Basic (`basics`)

### Practice items per unit

| Unit | Status | Lessons | Learn cards | Practice | select-squares | choice | move | capture | decision | line | play / review | Black | Quiet | G2 | G1 | G0 | TR | Strands |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| b01 | reviewed | 4 | 12 | 21 | 8 | 7 | 2 | 0 | 4 | 0 | 0 | 9 (43 %) | 17 (81 %) | 8 | 8 | 4 | 1 | RS 21 |
| b02 | reviewed | 3 | 9 | 16 | 8 | 4 | 1 | 1 | 2 | 0 | 0 | 7 (44 %) | 15 (94 %) | 6 | 6 | 3 | 1 | RS 15, DE 1 |
| b03 | reviewed | 3 | 6 | 16 | 10 | 2 | 0 | 4 | 0 | 0 | 0 | 6 (38 %) | 12 (75 %) | 6 | 6 | 3 | 1 | RS 16 |
| b04 | reviewed | 3 | 7 | 16 | 9 | 2 | 0 | 5 | 0 | 0 | 0 | 7 (44 %) | 11 (69 %) | 6 | 6 | 3 | 1 | RS 16 |
| b05 | reviewed | 3 | 8 | 18 | 0 | 3 | 12 | 1 | 2 | 0 | 0 | 6 (33 %) | 5 (28 %) | 7 | 7 | 3 | 1 | RS 13, DE 5 |
| b06 | reviewed | 3 | 8 | 16 | 6 | 4 | 5 | 1 | 0 | 0 | 0 | 8 (50 %) | 14 (88 %) | 6 | 6 | 3 | 1 | RS 16 |
| b07 | reviewed | 3 | 7 | 16 | 0 | 6 | 0 | 7 | 3 | 0 | 0 | 9 (56 %) | 9 (56 %) | 6 | 6 | 3 | 1 | TC 10, RS 3, PA 3 |
| b08 | reviewed | 3 | 6 | 16 | 2 | 8 | 0 | 0 | 5 | 0 | 1 | 7 (44 %) | 16 (100 %) | 6 | 6 | 3 | 0 (task `b08-g1`) | RS 10, DE 5, PP 1 |
| b09 | reviewed (S2.14 pilot + S3.3.b) | 4 | 8 | 22 | 0 | 8 | 0 | 0 | 8 | 4 | 1 | 13 (59 %) | 22 (100 %) | 8 | 8 | 5 | 0 (task `b09-g1`) | OD 22 |
| b10 | reviewed (S3.3.c) | 4 | 5 | 24 | 0 | 3 | 0 | 0 | 15 | 2 | 4 | 10 (42 %) | 18 (75 %) | 8 | 8 | 4 | 0 (tasks `b10-g1`–`b10-g4`) | RS 13, DE 6, PP 5 |

### Per lesson

| Lesson | Learn | Practice | Types | Ladder (non-learn, in order) | Black | Quiet | Reuse (05 §4) |
| --- | ---: | ---: | --- | --- | ---: | ---: | --- |
| b01l1 | 3 | 5 | select-squares 4, choice 1 | G2 G2 G1 G1 G0 | 2 | 5 | `u1l1#1` (learn, revise: TXT), `u1l1#2` (learn, revise: new text), `u1l1#3` (core, revise: FB) + its BLK twin `b01l1-05` (derived) |
| b01l2 | 3 | 5 | select-squares 4, choice 1 | G2 G2 G1 G1 G0 | 2 | 5 | `u1l1#0` (learn, revise: TXT) |
| b01l3 | 3 | 5 | choice 5 | G2 G2 G1 G1 G0 | 2 | 1 | — |
| b01l4 | 3 | 6 | move 2, decision 4 | G2 G2 G1 G1 G0 TR | 3 | 6 | — |
| b02l1 | 3 | 5 | select-squares 2, move 1, capture 1, choice 1 | G2 G2 G1 G1 G0 | 2 | 4 | `u1l2#0`, `#2`, `#4` (learn, revise: new text), `u1l2#1`, `#5`, `#3` (core, revise: FB) |
| b02l2 | 3 | 5 | select-squares 2, choice 1, decision 2 | G2 G2 G1 G1 G0 | 2 | 5 | `u4l1#0`, `#1` (learn, move: new text, 05 DV4) |
| b02l3 | 3 | 6 | select-squares 4, choice 2 | G2 G2 G1 G1 G0 TR | 3 | 6 | `u1l3#0`, `#2` (learn, revise: new text), `u1l3#4` (learn, POS: Soldier on d3 → Horse, derived), `u1l3#1`, `#3`, `#5` (core, revise: FB) + BLK twin `b02l3-07` (derived from `#5`) |
| b03l1 | 2 | 5 | select-squares 2, capture 2, choice 1 | G2 G2 G1 G1 G0 | 2 | 3 | `u2l1#0` (learn, keep: new text key), `u2l1#1`, `#2` (core, revise: FB) + BLK twin `b03l1-04` (derived from `#1`) |
| b03l2 | 3 | 5 | select-squares 4, choice 1 | G2 G2 G1 G1 G0 | 2 | 5 | `u2l2#0`, `#2` (learn, keep: new text key), `u2l2#1`, `#3` (core, revise: FB) + BLK twin `b03l2-05` (derived from `#1`) |
| b03l3 | 1 | 6 | capture 2, select-squares 4 | G2 G2 G1 G1 G0 TR | 2 | 4 | `u2l2#4` (core, revise: FB) |
| b04l1 | 3 | 5 | capture 3, select-squares 1, choice 1 | G2 G2 G1 G1 G0 | 2 | 2 | `u3l1#0`, `#1` (learn, keep: new text key), `u3l1#2` (learn, POS: Black Soldier on b6 → Horse, derived), `u3l1#3`, `#4` (core, revise: FB) + BLK twin `b04l1-05` (derived from `#3`) |
| b04l2 | 3 | 5 | select-squares 3, capture 1, choice 1 | G2 G2 G1 G1 G0 | 2 | 4 | `u3l2#0`, `#1` (learn, keep: new text key), `u3l2#2` (core, revise: FB) + BLK twin `b04l2-05`, `u3l2#3` (core, POS: Black Soldier on d6 → Horse, derived) |
| b04l3 | 1 | 6 | select-squares 5, capture 1 | G2 G2 G1 G1 G0 TR | 3 | 5 | — |
| b05l1 | 3 | 6 | move 4, capture 1, choice 1 | G2 G2 G1 G1 G0 TR | 2 | 3 | `u4l1#2` (learn, keep: new text key), `u4l1#3`, `#4`, `#5` (core, revise: FB) |
| b05l2 | 2 | 7 | move 7 | G2 G2 G2 G1 G1 G1 G0 | 1 | 0 | `u4l2#0` (learn, keep), `u4l2#1`, `#2`, `#3`, `#5`, `u3l1#5`, `u3l2#4` (core, revise: FB; LEAK prompts kept only at G2, neutral at G1) + BLK twin `b05l2-09` (derived from `u4l2#3`) |
| b05l3 | 3 | 5 | choice 2, decision 2, move 1 | G2 G2 G1 G1 G0 | 3 | 2 | `u4l2#4` (learn, revise: TXT, stalemate wording) |
| b06l1 | 3 | 5 | select-squares 4, choice 1 | G2 G2 G1 G1 G0 | 3 | 5 | — |
| b06l2 | 3 | 5 | select-squares 2, choice 2, capture 1 | G2 G2 G1 G1 G0 | 2 | 3 | `u2l1#3` (core, revise: FB; the defended-piece contrast, 05 DV2) |
| b06l3 | 2 | 6 | move 5, choice 1 | G2 G2 G1 G1 G0 TR | 3 | 6 | — |
| b07l1 | 3 | 5 | capture 4, choice 1 | G2 G2 G1 G1 G0 | 3 | 1 | — (new, 05 DV3) |
| b07l2 | 2 | 5 | capture 3, decision 1, choice 1 | G2 G2 G1 G1 G0 | 2 | 2 | — |
| b07l3 | 2 | 6 | choice 4, decision 2 | G2 G2 G1 G1 G0 TR | 4 | 6 | — |
| b08l1 | 2 | 5 | select-squares 2, choice 3 | G2 G2 G1 G1 G0 | 2 | 5 | — (new) |
| b08l2 | 2 | 5 | choice 4, decision 1 | G2 G2 G1 G1 G0 | 2 | 5 | — |
| b08l3 | 2 | 6 | decision 4, choice 1, play 1 | G2 G2 G1 G1 G0 + `b08-g1` | 3 | 6 | — |
| b09l1 | 3 | 5 | choice 2, decision 3 | G2 G2 G1 G1 G0 | 3 | 5 | — (new) |
| b09l2 | 2 | 5 | choice 2, decision 3 | G2 G2 G1 G1 G0 | 2 | 5 | — |
| b09l3 | 2 | 7 | choice 2, decision 3, line 1, play 1 | G2 G2 G1 G1 G0 G0 + `b09-g1` | 6 | 7 | — (pilot S2.14, unchanged) |
| b09l4 | 1 | 5 | choice 2, line 3 | G2 G2 G1 G1 G0 | 2 | 5 | — |
| b10l1 | 2 | 6 | decision 4, line 1, play 1 | G2 G2 G1 G1 G0 + `b10-g1` | 0 | 6 | — (new) |
| b10l2 | 1 | 6 | decision 4, line 1, play 1 | G2 G2 G1 G1 G0 + `b10-g2` | 6 | 6 | — |
| b10l3 | 1 | 6 | decision 5, play 1 | G2 G2 G1 G1 G0 + `b10-g3` | 2 | 0 | — |
| b10l4 | 1 | 6 | decision 2, choice 3, review 1 | G2 G2 G1 G1 G0 + `b10-g4` | 2 | 6 | — |

BLK tags (05 §4) of `u1l2#1`, `#3`, `#5` and `u1l3#1`, `#3` are resolved by authored Black items with the same skill
(b02l1-07/-08 for the General, b02l2-05/-08 for facing, b02l3-08/-09 for the Advisor and Elephant) instead of
colour-swapped twins; `u1l3#5` has its twin (b02l3-07).

BLK tags of `u2l1#2` and `u2l2#3` have no derived twins: their skills are practised as Black by authored items
(b03l1-06 and b03l3-04 for the Chariot's line and captures, b03l2-07 for blocked legs); `u2l1#1` and `u2l2#1` have twins
(b03l1-04, b03l2-05).

BLK tag of `u3l1#4` (own piece as screen) has no derived twin: it is practised as Black by the authored b04l1-07 and
b04l3-03 (Black Cannon over a Red screen); `u3l1#3` and `u3l2#2` have twins (b04l1-05, b04l2-05). The mate items
`u3l1#5` and `u3l2#4` go to b05 (05 §4).

TR b04l3-07 reverses 02 b04's wording ("tap every Red piece that can capture your Horse"): Black to move just after Red's
Horse took the central Soldier, the learner taps every Black piece that can capture that Horse (all seven Black piece types
on the board; answer two Horses and a Cannon). Accepted by the S3.1.d content review: a Black-to-move position in which
Black has just captured would have Red ignoring a free piece.

b05l2 has 7 practice items: 05 §3–§4 keeps all six legacy mates in b05l2 (u4l2#1, #2, #3, #5, u3l1#5, u3l2#4; DV5), and
the Black G0 twin follows them. BLK tags of `u4l1#3`–`#5` and `u4l2#1`, `#2` have no derived twins: escaping check and
mating as Black are practised by authored items (b05l1-07, b05l1-09 TR, b05l3-07); `u4l2#3` has its twin (b05l2-09).
b05 is RS-primary (DE secondary), so the 1/4 quiet share does not apply.

b06 (S3.2.b) uses only the LEGAL capture facts (`attacked-pieces`, `hanging`, `can-capture`): a Cannon attacks over its
screen, a hobbled Horse and a piece pinned to its General neither attack nor defend (b06.m2–m4). The `choice` items with a
"none" option have it right in b06l2-08 and b06-c10 and wrong in b06-c09 (the only defender is pinned). Every `move`
goal `safe` item (and every correct option of the save-it choices b06l3-06, b06-c15) is pinned in pilot-b06.test.ts: it
passes the item's guard and the opponent's best 3-ply reply wins no material; after the content review every move such an
item accepts keeps the material at depth 4 (b06-c12 and b06-c13 use `goal.guard { h: 2 }`; b06l3-03 and b06-c16 were rebuilt). TR b06l3-08 is the full board as Black right
after Red's Cannon move to the edge file (the app has no move animation; the prompt names the move); exactly three
blocks are safe.

b07 (S3.2.c) counts with the engine's beginner values (`PIECE_VALUES`, solver.ts) and discloses that the engine keeps a
crossed Soldier at 1 (b07l1-02, b07-c04). `capture` items are judged by the 1-ply exchange estimate (`captureGain`), so
every b07 capture is built where that estimate and the 4-ply search agree; pilot-b07.test.ts checks that every accepted
capture wins at least the stated count at depth 4. The `decision` items are "keep all your material" tables: target =
passes the Basic guard and ≥ 0 at depth 4, every other row is an `error` that loses at depth 4 (rows the guard misses are
authored errors beyond its horizon); in six of them every capture loses (the best move is not a capture), three by a
capture that looks free (+1 at once) and loses 3 when it uncovers a file. TR b07l3-08 is a full-board `choice` as Black:
the Cannon's free-looking Soldier capture is lost back two moves later (Red's Cannon takes the Horse, and the Red Horse
whose leg point that Cannon blocked recaptures); it is a `choice` because a full-board decision table would need a 4-ply
search of every legal move. The trade advice (trade when ahead, avoid trades when behind, trade off an attacker) is the
conventional heuristic of 02 b07, for the content reviewer to confirm.

b08 (S3.3.a) states the routine of 02 b08 in b08l1-01 (wording for the content reviewer). Its decisions are
"safe" tables (b08l2-07, b08-c11, b08-c12: target = passes the Basic guard and ≥ 0 at depth 4) and "safe and useful"
tables (b08l3, b08-c13/c14/c16: target = also `development {increaseBy: 1}`); every refused authored row loses at depth 4
and no move of any b08 table gains ≥ 2 (quiet positions, pilot-a03's rule for b08-check). Their positions are self-play
positions (`safe-sparring(1, 1.0)` for both sides from the start; the seed is the item's `source.seed`). pilot-b08.test.ts
checks every accepted move and every authored refusal at depth 4, the m1 / m3 / m4 answers by what the best reply does
(takes / checks / nothing developed), and the "what does that move threaten" items by the side-not-to-move's 3-ply gain.
b08-check keeps the S2.16 items b08-c01, c02 unchanged (ids, content, review records) and adds c03–c16; the
pattern-mirror check covers only its composed positions (≤ 20 pieces), the self-play boards are kept apart by the
near-duplicate test. The a03 check's interleaving and pilot-a03.test.ts keep working (its a03-only rules now apply to
b08-c01, c02 only).

b09 (S3.3.b) completes the S2.14 pilot (b09l3 + `b09-g1` unchanged, still `reviewed`) with b09l1, b09l2, b09l4 and the
pool b09-check. The principles of 02 b09 are worded in the learn cards and reasons (for the content reviewer). Every
position is an opening position reached by a legal move sequence from the start (pinned in pilot-b09.test.ts). Tables:
target = passes the Basic guard, meets the item's predicate ("develops a back-rank piece": a Horse or a Chariot out, nothing
hanging; b09l2: a Chariot out) and keeps the material against the best 4-ply line; an edge Horse move is an authored
`dubious` (toward the centre is better). Fix round 1 (content review): an authored `error` only when the move fails
the guard or loses ≥ 1 at depth 6; a move that only allows a Cannon-for-Horse trade (−½ at depth 6) is an authored
`dubious` with that reason; other refusals follow the pilot b09l3 pattern (General / Advisor moves authored `dubious`
b09.m3, everything else a computed `dubious`). b09-c11, b09-c12 and b09-c14 were rebuilt so that both protecting
Horse moves are accepted (b09-c11) and no standard move is refused for a horizon artefact. b09l4 has three short `line`s (Red, Black, Red; root, two
authored deviations after each accepted root move, a second learner node, leaves `end`); `npx tsx scripts/verify-lines.ts
b09` passes. The guided "compare development" choices cannot mark the undeveloped pieces (a `choice` has no highlight);
the options name the counts instead. Check-pool items carry no predicate (pool rule); the four central-Cannon items
(objective b09l3) are `critical`. Pattern mirrors are not checked in b09-check (all 16 positions have the full 32 pieces), and the one-piece
near-duplicate rule is applied inside the pool only (between items of the same side): an opening position is one moved piece from many lesson positions
of b01, b04, i08 and b09 itself, so against lessons and other pools the rule is the exact normal form (pool validator
corpus; earlier b09 candidates that repeated b01-check, b04l3-02 or i08l3-07 positions were replaced).
b09 is `reviewed` (S3.3.b, record `reviews/b09.json`) and back in the course preview.

b10 (S3.3.c, `reviewed`, record `reviews/b10.json`) follows 02 b10 with three deviations for the content reviewer. (1) The guided games (b10l1-04
Red, b10l2-03 Black) are G2 `line`s, not `play` tasks: `play` shows no coach prompts, while a `line` shows each authored
reply's text; the coach's two safety questions ride on the first two replies, then accepted moves without `next` hand over
to safe-sparring(2, 1.0) for 8 learner moves with no prompts (`handOver`), which is the fading. The validator needs one
accepted move per learner node to continue on the tree, so at the third coached node one accepted move ends on a leaf
("the coach's part ends here") while every other accepted move hands over; the guided games do not reach a result (8
moves after the tree). The Red guided game starts after `h2-e2 g6-g5` (from the start position every developing move is
−½ at depth 4, a horizon artefact of the Cannon-for-Horse capture, so the b09 table rule accepts nothing there).
(2) 02's check item "one `review` item on an authored game" is replaced by `choice` items at a game's turning point ("which
of these moves keeps all your pieces safe?": one safe move, the game's losing move and two other losing moves), because a
check pool cannot hold `play` / `review` tasks. (3) The tables follow the b09 rule: safety decisions (self-play middlegames
where the opponent threatens a gain, ≤ 40 % of the moves accepted; five Black ones colour-swapped from Red self-play
positions and one Red one from a Black position) and the turning-point decisions (any safe move is better than the game's, so 30+ moves are accepted there; G2
and G0 lesson items only) accept guard + `no-hanging` + ≥ 0 at depth 4; conversion decisions accept exactly the moves that
keep the forced mate against every defence. Fix round 1 (content review): an accepted move must also be > −1 at depth 6
(6 plies counting the move, as `searchMove`; a −½ trade is tolerated), an authored `error` that passes the guard loses
≥ 1 there and a −½ move is an authored `dubious` (`b10.r.trade`); the pilot test's depth-6 check had counted 7 plies.
b10l1-05 now accepts only e2-c4 (`alternatives: false`), b10-c06 accepts e5-d5 and e5-b5 (−½), b10l1-07's b4-b9 is a
trade. The review games are safe-sparring(1) self-play games with one inserted
allowed loss; their other learner moves carry no Basic signal (the validator's top-turning-point rule).
§5.7 (`npx tsx scripts/verify-practical.ts b10 --runs 20`): see "Practical tasks" below.

b01l4, b02l3, b03l3, b04l3, b05l1, b06l3, b07l3 and b08l3 have 6 practice items (the low end of 02 §5.2 is 5): the unit's TR item sits there, after the ladder
minimums G2 2 · G1 2 · G0 1.

### Misconceptions

| Id | Misconception | Learn card | Tagged wrong answers |
| --- | --- | --- | --- |
| b01.m1 | Pieces stand inside the squares | b01l1-01 | b01l1-06 |
| b01.m2 | The river blocks every piece | b01l1-02 | b01l1-06, b01-c03 |
| b01.m3 | The goal is to capture the General (a check, or taking pieces, wins) | b01l3-01 | b01l3-04/05/07/08, b01-c09, b01-c11, b01-c12 |
| b01.m4 | Stalemate is a draw (no legal move is not a loss) | b01l3-03 | b01l3-06, b01-c10, b01-c12 |
| b01.m5 | Black's files are numbered like Red's | b01l4-01, b01l4-02 | b01l4-07, b01l4-09, b01-c14, b01-c16 |
| b01.m6 | Who moves first / turns alternate (Black may start, a side may move twice) — added in S3.1.a, not in 02 b01 | b01l2-01 | b01l2-07, b01-c07 |

| b02.m1 | The General moves diagonally | b02l1-01 | b02l1-07, b02-c03, b02l3-09 |
| b02.m2 | Elephants cross the river | b02l3-02 | b02l3-08, b02-c15 |
| b02.m3 | An Elephant jumps a blocked eye | b02l3-03 | b02l3-09, b02-c16 |
| b02.m4 | Facing only matters for the side to move | b02l2-01 | b02l2-06, b02-c08 |
| b03.m1 | The Horse jumps like a chess knight | b03l2-02 | b03l2-07, b03-c09 |
| b03.m2 | The block is on the landing point | b03l2-03 | b03l2-07, b03-c09 |
| b03.m3 | The Chariot jumps a piece | b03l1-02 | b03l1-06, b03-c05 |
| b04.m1 | The Cannon captures with no screen or with two | b04l1-02 | b04l1-08, b04-c05 |
| b04.m2 | The Cannon may jump to an empty point | b04l1-03 | b04l1-08, b04-c05 |
| b04.m3 | Soldiers move sideways before the river or retreat | b04l2-01 | b04l2-07, b04-c09 |
| b04.m4 | Soldiers promote | b04l2-03 | b04l2-07, b04-c09 |
| b05.m1 | A Horse check cannot be blocked | b05l1-02 | b05l3-04, b05-c09 |
| b05.m2 | Ignore check to capture something big | b05l1-01 | b05l1-07, b05l3-04, b05-c04, b05-c05, b05-c09, b05-c15 |
| b05.m3 | Stalemate is a draw | b05l3-01 | b05l3-04, b05l3-06, b05-c13, b05-c15, b05-c16 |
| b05.m4 | Every check is good | b05l2-02 | b05l3-05, b05l3-06, b05l3-08, b05-c10, b05-c11, b05-c12, b05-c14, b05-c16 |
| b06.m1 | A defended piece is always safe | b06l2-02, b06l3-02 | b06l2-07, b06l3-06, b06-c15 (items tagged: b06l2-06, b06-c08, b06-c11) |
| b06.m2 | A Cannon behind a piece does not attack | b06l1-02 | b06l1-07, b06l2-07, b06l2-08, b06-c09, b06-c10 (items tagged: b06l3-05, b06l3-08) |
| b06.m3 | A hobbled Horse still defends (or attacks) | b06l1-03 | b06l1-07, b06-c04, b06-c10 |
| b06.m4 | A piece pinned to its General still defends (or attacks) | b06l2-03 | b06l2-08, b06-c04, b06-c09 |
| b07.m1 | Every capture is good | b07l2-01 | b07l2-06, b07l3-08, b07-c10, decision rows of b07l2-05, b07l3-05, b07l3-07, b07-c08, b07-c09, b07-c13, b07-c14, b07-c16 (items tagged: b07l1-08, b07l2-07, b07-c01) |
| b07.m2 | Equal trades never matter | b07l3-02 | b07l3-03, b07l3-04, b07l3-06, b07-c11, b07-c12, b07-c15 |
| b07.m3 | Values are fixed | b07l1-02, b07l1-03 | b07l1-07, b07l3-03, b07l3-06, b07-c03, b07-c04, b07-c11, b07-c12, b07-c15 |
| b08.m1 | Only my plan matters | b08l1-01 | b08l1-05, b08l2-03, b08l2-04, b08l2-05, b08l2-06, b08l3-05, b08-c05, b08-c08, b08-c09, b08-c10, b08-c15; tempting rows of b08l3-03, b08l3-07, b08-c12, b08-c13, b08-c14, b08-c16 |
| b08.m2 | The opponent's move was random | b08l1-02 | b08l1-05, b08l1-06, b08-c05, b08-c06 |
| b08.m3 | Checking captures but not checks | b08l2-01 | b08l1-06, b08l2-03, b08l2-04, b08-c06, b08-c08, b08-c09, b08-c10; tempting rows of b08l2-07, b08l3-04, b08l3-06, b08-c11 |
| b08.m4 | "Safe" means "do nothing" | b08l3-01 | b08l3-05, b08-c15 (and every computed `dubious` row of the b08l3 tables: safe, develops nothing) |
| b09.m1 | Openings are memorised sequences | b09l4-01 | b09l1-05, b09l2-04, b09-c04, b09-c12; tempting rows of b09l1-07, b09l2-05, b09l2-06, b09l2-07, b09-c02, b09-c05, b09-c08, b09-c10 (and b09l3, S2.14) |
| b09.m2 | Move one piece repeatedly / count moves, not pieces | b09l1-02 | b09l1-04, b09l1-05, b09l2-03, b09-c03, b09-c04 |
| b09.m3 | The General should step out early | b09l2-02 | b09l1-04, b09l2-03, b09l2-04, b09l4-02, b09l4-03, b09-c03, b09-c12, b09-c16; General / Advisor rows of every new table (and b09l3) |
| b09.m4 | Grabbing a Soldier is always good | b09l1-03 | b09-g1 (S2.14; no new wrong answer: a free Soldier grab is never refused by these tables) |
| b10.m1 | Once ahead, the game wins itself | b10l3-01 | tempting rows of b10l3-02–06, b10-c07–c09 and the `b10-g3` tree (a move that does not keep the forced mate) |
| b10.m2 | Attacking means ignoring threats | b10l1-02 | tempting rows of b10l1-03/05/06/07, b10l2-02/04/05/06, b10-c01–c06; wrong options of b10l4-03, b10l4-04, b10l4-05, b10-c10–c12 |
| b10.m3 | A lost piece means the game is lost | b10l4-01 | b10l4-03 b |

### Check pools

| Pool | Status | Items | Form | By objective | select-squares | choice | capture | decision | move | Black | Quiet | Critical |
| --- | --- | ---: | --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| b01-check | reviewed | 16 | short, 6 | b01l1 4 · b01l2 4 · b01l3 4 · b01l4 4 | 6 | 6 | 0 | 4 | 0 | 7 | 14 | 0 |
| b02-check | reviewed | 16 | 8 (2 disjoint forms) | b02l1 5 · b02l2 5 · b02l3 6 | 10 | 3 | 1 | 2 | 0 | 8 | 15 | 0 |
| b03-check | reviewed | 16 | 6 own + 2 interleaved (3 attempts) | b03l1 5 · b03l2 5 · b03l3 6 | 10 | 2 | 4 | 0 | 0 | 7 | 12 | 0 |
| b04-check | reviewed | 16 | 6 own + 2 interleaved (3 attempts) | b04l1 5 · b04l2 5 · b04l3 6 | 10 | 2 | 4 | 0 | 0 | 7 | 12 | 0 |
| b05-check | reviewed | 16 | 6 own + 2 interleaved (3 attempts) | b05l1 5 · b05l2 5 · b05l3 6 | 0 | 7 | 1 | 3 | 5 | 7 | 9 | 0 |
| b06-check | reviewed | 16 | 6 own + 2 interleaved (3 attempts) | b06l1 5 · b06l2 5 · b06l3 6 | 6 | 4 | 1 | 0 | 5 | 8 | 14 | 0 |
| b07-check | reviewed | 16 | 6 own + 2 interleaved (3 attempts) | b07l1 5 · b07l2 5 · b07l3 6 | 0 | 6 | 5 | 5 | 0 | 8 | 11 | 0 |
| b08-check | reviewed | 16 | 6 own + 2 interleaved (3 attempts) | b08l1 5 · b08l2 5 · b08l3 6 | 2 | 7 | 0 | 7 | 0 | 8 | 16 | 5 |
| b09-check | reviewed | 16 | 6 own + 2 interleaved (3 attempts) | b09l1 4 · b09l2 4 · b09l3 4 · b09l4 4 | 0 | 4 | 0 | 12 | 0 | 9 | 16 | 4 |
| b10-check | reviewed | 12 | short: 4 own + 2 interleaved (3 attempts) | b10l1 3 · b10l2 3 · b10l3 3 · b10l4 3 | 0 | 3 | 0 | 9 | 0 | 6 | 9 | 6 |

b02-check to b08-check are also checked against near duplicates (`src/content/near-duplicate.ts`, test-only: file mirror, colour swap, a shift of
the whole pattern and one non-General piece added, removed or moved, against every loaded lesson item and the other pool
items). The S3.1.b review replaced b02-c03, c08, c12, c15 and, after the check, c05 (one extra piece over b02l2-03),
c13 and c14; no allowed-reuse exception is left in the pool. From b05 on, pilot tests also check that no two items of the pool share the same task and the same learner-relative material (a colour-swapped pattern mirror that the near-duplicate test misses, as found in the b04 review).

Before b03 a check has no interleaved items, so an 8-item form takes 8 own items and a 16-item pool builds two
attempts (b01's 6-item short form builds three); a third b02 attempt waits for new items (03 §4.3). From b03 on a form
is 6 own + 2 interleaved items, so b03's 16 items build three attempts (checked with the real assembler and the b01 /
b02 pools in pilot-b03.test.ts).

### Practical tasks

None in b01–b07 (02: "Practical task —").

`b08-g1` (S3.3.a): `play`, task `drill` (safe-sparring(2, 1.0) in both regimes), Black, cap 11, R1 70 + R0 30, pass mark 75,
from a self-play middlegame of 28 pieces (seed 22180; 14 a side, each a Horse or a Cannon and some Soldiers down — less
"simplified" than 02 b08 suggests; the screened self-play positions where the safe shuffler N2 fails ≥ 80 % were all
middlegames like this one; the S3.3.a content review accepted this deviation from 02: a full board is the realistic
setting for the safety routine and §5.7 passes). §5.7 at 20 seeds (`npx tsx scripts/verify-practical.ts b08 --runs 20`,
2026-11-19): reference run 20/20 (scores 82.5–100), N1 fails 20/20, N2 fails 20/20, voided 0, 3 narrow positions in the
reference run: all checks passed. Caps 6, 8, 9, 10 and 12 were measured too (reference 13, 16, 18, 18 and 19 of 20; N2 ≥ 95 % failing at
every cap); 11 is the only measured cap in 02's 6–12 range where every check passes.

`b10-g1` (Red, from the start position) and `b10-g2` (Black, after `h2-e2 h9-g7 h0-g2`) (S3.3.c): `play`, task `game`
(full-game rules, 80 learner moves), R1 60 + R2 20 + R0 20 (= the `xb` per-game score under fallback F2; the result is
played out but not scored), `development { n: 8, target: 4 }`, F2 (safe-sparring(2, 1.0), no tree). §5.7 at 20 seeds
(`npx tsx scripts/verify-practical.ts b10 --runs 20`, 2026-11-26): N1 fails 20/20 and 19/19, N2 fails 18/19 and 17/19
(voids 1–2). Item 1 failed at first: the reference run passed 13/20 (`b10-g1`) and 16/20 (`b10-g2`). The reference player
lost by perpetual check (it kept checking and the partner's reply made the third occurrence, which the learner's refusal
rule does not see), was mated once, and failed the Basic guard three times (R1 50). The sim tooling was fixed (S3.3.c
follow-up; the app's partners and learner path are unchanged): `referenceLearner` now plays like a competent learner who
applies the safety routine (`referenceCandidates`, practical.ts). It leaves out moves that hand the opponent a repetition
win (`handsOverRepetitionWin`), then moves that fail the task's level guard, then moves that allow a forced mate within
`REFERENCE_MATE_GUARD` = 2 (the level guard alone missed the seed-1 Chariot mate). Each filter applies only when some move
survives it, and with nothing filtered the seed and choice are as before. Re-run (2026-11-27): reference 20/20 for both
games, N1 20/20 and 19/19, N2 18/19 and 17/19: all checks pass. F2b was not needed.
`b10-g3` (Red, convert, 7 pieces, `measured`): cap 6, R4 90 + R1 10 (the objective is necessary: without the mate the
best score is 73), a counterplay tree with the forced mate in 3 (claims proven by the validator; every node accepts
≤ 1/3 of its guard-passing moves), Black threatens a gain at the start (the validator's threat check); two reference lines (the second mates
with the General's move instead of the Chariot's). §5.7: reference 20/20, N1 20/20, N2 20/20, item 3 n/a by ruling F,
second plan 20/20: all checks pass. `b10-g4` (`review`, Red): a safe-sparring(1) self-play game with one inserted allowed
loss (Red's sixth move, the Cannon b4-b7, taken by Black's Cannon); the turning-point table accepts every safe move.

### Placement pools (S3.4.a)

`pb` (`src/content/assessment/pb.json`, 60 items, `published` in REL-1) and `pb-g`
(`pb-g.json`, 2 tasks). Owner decision O1 (D17): ≥ 6 items per unit, so exactly 6 per unit here. Positions are original:
seeded random sparse positions (b02–b07, b05 mates), seeded plausible openings (b01 notation, b08 "safe and useful",
b09, b10 development) and positions from the seeded self-play games already used for b10 (b08 threats, b08 / b10
safety), each kept only when the engine proves the item (`src/content/pilot-pb.test.ts`) and the position is unique
against every lesson and pool (pool validator corpus). Texts reuse the reviewed shared keys of b01 / b05 / b07–b10
where they fit (`b09.p.back`, `b10.p.safe`, `b10.fb.*`, `b09.r.*`, …); the new shared keys are `pb.*` (prompts,
feedback parts, tempting texts, reasons) plus `pb-04`–`pb-06.prompt` (the written notation moves).

| Unit | Items | Types | Strands | Black | Quiet | Critical |
| --- | ---: | --- | --- | ---: | ---: | ---: |
| b01 | 6 | select-squares 3 (missing piece's starting point), decision 3 (notation) | RS 6 | 3 | 6 | 0 |
| b02 | 6 | select-squares 6 (General / Advisor / Elephant moves; General in check) | RS 4, DE 2 | 3 | 6 | 0 |
| b03 | 6 | select-squares 4 (Chariot / Horse moves, pieces you can capture), capture 2 | RS 4, TC 2 | 3 | 4 | 0 |
| b04 | 6 | select-squares 4 (Cannon / Soldier moves, pieces you can capture), capture 2 | RS 4, TC 2 | 3 | 4 | 0 |
| b05 | 6 | move 5 (3 escapes, goal `safe`; 2 mates in one), decision 1 (win in one) | DE 3, RS 3 | 3 | 3 | 0 |
| b06 | 6 | select-squares 2 (hanging), capture 2 (free piece), move 2 (save it, goal `safe`) | RS 2, TC 2, DE 2 | 3 | 4 | 0 |
| b07 | 6 | capture 2 (count the recapture), decision 4 (trade when ahead / not when behind) | TC 2, PA 4 | 3 | 4 | 0 |
| b08 | 6 | select-squares 2 (what the last move attacks), decision 4 (full board, `fullBoard`) | DE 2, RS 4 | 3 | 6 | 4 |
| b09 | 6 | decision 6 (`b09.p.back` / `b09.p.char`) | OD 6 | 3 | 6 | 0 |
| b10 | 6 | decision 6 (safety, mate in 1 / 2, development) | RS 2, DE 2, OD 2 | 3 | 4 | 2 |
| **pb** | **60** | select-squares 21, decision 24, capture 8, move 7 | RS 29, TC 8, OD 8, PA 4, DE 11 | 30 (50 %) | 47 (78 %) | 6 |

Strands follow 02 §9.2 (TC from b03/b04/b06/b07, OD from b09/b10, PA from b07, DE from b02/b05/b06/b08/b10). PA has 4 items,
the J1 minimum: with exactly 6 items per unit and PA only in b07 / b09 (02 §9.2), 8 PA would leave b07 without TC or b09
without enough OD; a J1 retake then reuses the 4 exposed PA items (at most half the form may be exposed). The release
criterion "4 strands × ≥ 8" is met for RS, TC, OD and DE. PA = 4 is the J1 minimum: every J1 form uses all four PA items (and a
retake reuses them). The strand tags of pb are deliberately not always those of the lessons (02 §9.2 secondary strands): the
b03 / b04 / b06 captures are tagged TC (the lessons tag them RS) and the b06 saves DE (the lessons tag them RS), so the
J1 strand needs are met with exactly 6 items per unit.

Chess rules (as b09 / b10): decision targets are authored, pass the guard, meet the family predicate (none stored: pool
items carry the lesson id), keep the material at depth 4 and lose < 1 at 6 plies; a guard-passing authored `error` loses ≥ 1
at 6 plies; a −½ trade is an authored `dubious` (`b10.r.trade` / `b09.r.trade`); captures are the only best capture and
win ≥ 1 at depth 4, kept at 6 plies; escapes / saves pass the guard and every guard-passing escape keeps the material at
6 plies; mates in one have exactly one mating move and no stalemating move.

J1 into Intermediate (20 items, 4 per strand, + a `pb-g` game) and a J2 over every Basic unit (6 `pb` items + 4 check
items for a single unit, `pb` only from two units on) build from these pools (pilot-pb.test.ts; assessmentRuns.test.ts
with `pb` / `pb-g` served as if reviewed).

`pb-g1` (Red, from the start) ≡ `b10-g1` and `pb-g2` (Black, after Red's central Cannon `h2-e2`; `b10-g2` starts after
`h2-e2 h9-g7 h0-g2`) ≡ `b10-g2`: full games (F2, safe-sparring(2, 1.0)), R1 60 + R2 20 + R0 20, development 8 / 4. §5.7 at
20 seeds (2026-12-06, `npx tsx scripts/verify-practical.ts <wrapper unit of the two tasks> --runs 20`): reference 20/20
for both (scores 90–100), N1 fails 20/20 and 19/19, N2 fails 18/19 and 20/20 (voids 1 each): all checks passed.

### Level exam xb (S3.4.b)

`xb` (`src/content/assessment/xb.json`, exam pool, 5 tasks, `published` in REL-1). The
active regime is `fallback` (`PARTNER_REGIME`, D16), so the slots are those of 03 §5.2 F3 (`EXAM_SLOTS_UNDER_F.basics`);
each slot holds exactly its `count` tasks, so every attempt plays the same five (a retake sees the same tasks: the pool has
no spare and all are exposed after the first attempt; DECISIONS D18). `src/content/pilot-xb.test.ts` pins the slots, colours, rubrics,
hold trees, the §5.2 reachability and that `examRun` builds once the items are `reviewed`.

| Slot | Item | Colour | Kind | Unit / lesson | Notes |
| --- | --- | --- | --- | --- | --- |
| `xb-games` (F2) | `xb-g1` | Red | game | b10 / b10l1 | from the start; rubric of `b10-g1` (R1 60 + R2 20 + R0 20, development 8 / 4, cap 80) |
| `xb-games` (F2) | `xb-g2` | Black | game | b10 / b10l2 | after Red's `h0-g2`; rubric of `b10-g2`; its position is not `pb-g2`'s (Red opened with a Horse, not the central Cannon) |
| `xb-F3-hold` (F1) | `xb-g3` | Black | hold | b08 / b08l1 | `3a1k3/9/9/2c6/2Pn3R1/9/1cN6/9/9/3K5 b`; 4 learner nodes, 2 reference lines |
| `xb-F3-hold` (F1) | `xb-g4` | Black | hold | b08 / b08l2 | `9/4k4/9/8r/R2c5/n8/9/4C4/3N5/5K3 b`; 7 learner nodes, 2 reference lines |
| `xb-review` | `xb-r1` | Black | review (R7) | b10 / b10l4 | a seeded Basic self-play game (Black), one allowed-loss turning point at Black's 5th move; starts after Red's first move (a Black review needs Black to move at its start) |

Hold tasks (built like `a07-g1`, scaled to the Basic guard h = 1, k = 1, T = 2): R5 90 + R1 10, holding predicate "the move
creates a threat" (`threat {h 1, k 1, T 1, created}`, any move; T = 1 because a Basic counter-threat is a win of a Soldier
or more), cap 4, `resistance`. Positions are small random positions (≤ 9 pieces) generated and filtered by the engine
(opponent threat at the start, ≤ 3 or ≤ 20 % guard-passing moves, no move winning ≥ 2), then a tree built by search: every
learner node has 1–2 accepted moves (guard + keeps the material at depth 4 and loses < 1 at 6 plies), every authored reply
is sound for its side (depth 4), prefers a threat or check and never undoes the last move, a leaf only at a selective
counterplay node (≤ 1/3 of the guard-passing moves credited) after ≥ 3 narrow positions on every line. The two hold tasks are
both Black: the Red candidates of the same search either failed the §5.7 N2 rate or item 5 (no partner threat on the reference line).

§5.7 at 20 seeds (2026-12-11, `npx tsx scripts/verify-practical.ts <wrapper unit of the tasks> --runs 20`): `xb-g1`
reference 20/20 (90–100), N1 fails 20/20, N2 fails 18/19 (1 void); `xb-g2` reference 20/20 (90–100), N1 20/20, N2 20/20;
`xb-g3` reference 20/20 (100), N1 20/20, N2 20/20, 3 narrow positions, partner threat, second plan 20/20; `xb-g4`
reference 20/20 (100), N1 20/20, N2 20/20, 4 narrow positions, partner threat, second plan 20/20. All checks passed; void
rate 0 except the one void of `xb-g1`'s N2.

03 §5.2 reachability (`levelReachable('basics', …)`): each slot has its tasks passing §5.7 in the F form; without a hold task
or without the Black game the exam is not reachable (pilot-xb.test.ts). `xb-r1`'s turning point table follows the b10 rule
(accepted rows pass the guard, keep the material at depth 4, lose < 1 at 6 plies).

## Intermediate (`intermediate`)

Updated through S3.7.d (`i11`, the last unit of the level). Counts come from `i01-piece-activity.json`, `i02-forks-and-pins.json`, `i03-discovered-attacks.json`,
`i04-removing-defenders.json`, `i05-cannon-mates.json`, `i06-horse-and-chariot-mates.json`, `i07-tactical-defence.json`, `i08-central-cannon.json`, `i09-screen-horses.json`, `i10-elementary-endgames.json` and `i11-into-the-middlegame.json` in `src/content/lessons` and the matching
check pools `i01-check.json` to `i11-check.json` in `src/content/assessment`.

### Practice items per unit

| Unit | Status | Lessons | Learn cards | Practice | select-squares | choice | move | capture | combination | decision | line | play / review | Black | Quiet | G2 | G1 | G0 | TR | Strands |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| i01 | reviewed (S3.5.a) | 3 | 3 | 16 | 2 | 4 | 0 | 0 | 0 | 9 | 0 | 1 | 10 (63 %) | 16 (100 %) | 6 | 6 | 3 | 1 (task `i01-g1`) | PA 11, OD 5 |
| i02 | reviewed (S3.5.b) | 3 | 4 | 21 | 2 | 5 | 0 | 0 | 10 | 4 | 0 | 0 | 11 (52 %) | 0 (0 %) | 7 | 9 | 4 | 1 (`i02l3-07`) | TC 15, DE 6 |
| i03 | reviewed (S3.5.c) | 3 | 6 | 22 | 1 | 4 | 0 | 0 | 11 | 6 | 0 | 0 | 11 (50 %) | 0 (0 %) | 7 | 9 | 5 | 1 (`i03l3-08`) | TC 12, DE 10 |
| i04 | reviewed (S3.5.d) | 4 | 7 | 24 | 1 | 3 | 0 | 0 | 16 | 4 | 0 | 0 | 11 (46 %) | 5 (21 %) | 8 | 8 | 7 | 1 (`i04l4-07`) | TC 24 |
| i05 | reviewed (S3.6.a) | 4 | 6 | 29 | 0 | 2 | 14 | 0 | 10 | 3 | 0 | 0 | 13 (45 %) | 2 (7 %) | 8 | 12 | 8 | 1 (`i05l4-09`) | TC 22, DE 7 |
| i06 | reviewed (S3.6.b) | 5 | 7 | 33 | 0 | 3 | 10 | 0 | 16 | 4 | 0 | 0 | 15 (45 %) | 6 (18 %) | 10 | 12 | 9 | 2 (`i06l4-08`, `i06l5-10`) | TC 25, DE 8 |
| i07 | reviewed (S3.6.c) | 4 | 7 | 26 | 0 | 3 | 6 | 0 | 2 | 13 | 1 | 1 | 15 (58 %) | 9 (35 %) | 8 | 9 | 8 | 1 (task `i07-g1`) | DE 24, TC 2 |
| i08 | reviewed (S2.15 + S3.7.a) | 4 | 9 | 22 | 1 | 4 | 0 | 0 | 0 | 8 | 8 | 1 | 0 (Red only, 02 i08) | 19 (86 %) | 8 | 9 | 4 | 1 (task `i08-g1`) | OD 16, PA 6 |
| i09 | reviewed (S3.7.b) | 4 | 8 | 21 | 1 | 3 | 0 | 0 | 0 | 11 | 5 | 1 | 21 (100 %, Black only, 02 i09) | 21 (100 %) | 8 | 8 | 4 | 1 (task `i09-g1`) | OD 16, DE 5 |
| i10 | reviewed (S3.7.c) | 4 | 9 | 26 | 1 | 2 | 0 | 0 | 13 | 8 | 1 | 1 | 13 (50 %) | 11 (42 %) | 9 | 8 | 8 | 1 (task `i10-g1`) | DE 21, PA 5 |
| i11 | reviewed (S3.7.d) | 4 | 8 | 22 | 1 | 5 | 0 | 0 | 0 | 12 | 2 | 2 | 11 (50 %) | 22 (100 %) | 8 | 8 | 4 | 2 (tasks `i11-g1`, `i11-g2`) | PA 17, OD 5 |

### Per lesson

| Lesson | Learn | Practice | Types | Ladder (non-learn, in order) | Black | Quiet | Reuse (05 §4) |
| --- | ---: | ---: | --- | --- | ---: | ---: | --- |
| i01l1 | 1 | 5 | select-squares 2, decision 3 | G2 G2 G1 G1 G0 | 3 | 5 | — (new; 05 §7) |
| i01l2 | 1 | 5 | choice 2, decision 3 | G2 G2 G1 G1 G0 | 4 | 5 | — (new) |
| i01l3 | 1 | 6 | choice 2, decision 3, play 1 | G2 G2 G1 G1 G0 TR | 3 | 6 | — (new) |

i01 has no reuse row in 05-migration.md §3/§4 (the cannon forks of `u9l1` go to i02l1 in S3.5.b), so there is no change tag to
resolve and T2 has nothing to check for it. Both colours throughout; every item is `nature: quiet`. Positions are safe-sparring(1)
self-play positions (generator `i01-selfplay`, seed = the game's seed; the move sequence of every position is pinned in
`pilot-i01.test.ts`), kept only when quiet (no legal move gains ≥ 2 at depth 2 or 4; for pool decisions also no guard-passing, non-accepted move gains ≥ 1 over the best accepted move at 6 plies, so a free capture never beats the credited answer) and when the engine finds a selective set of
accepted moves. i01l1 and i01l3 use the activity predicate `mobility {piece, increaseBy}` (the least active Chariot / Horse / Cannon,
named by its square; i01.m1: "active = advanced as far as possible", its tempting row is a forward move that loses material);
i01l2 uses `all [mobility {piece, increaseBy}, mobility {long-line piece, min}]` (i01.m2: "more attackers is better", its tempting
row steps onto the long line of the Chariot / Cannon and takes ≥ 2 moves from it). Guard: `guardForUnit('i01')` (h 2, k 2, T 2,
missed gain = free captures like Basic, missed mate 1). Table rule (the b09 / b10 rule): accepted = guard + predicate + ≥ 0 at depth 4 +
keeps the material at 6 plies (the move + 5, as `searchMove`; > −1), 1/3 or less of the guard-passing moves, 8 at most; an authored `error` fails the guard or loses ≥ 1 at
6 plies (the same count); a −½ trade is an authored `dubious` (`i01.r.trade`); a predicate-meeting move losing at depth 4 is `i01.r.risky`.

### Per lesson (i02)

| Lesson | Learn | Practice | Types | Ladder (non-learn, in order) | Black | Quiet | Reuse (05 §4) |
| --- | ---: | ---: | --- | --- | ---: | ---: | --- |
| i02l1 | 1 | 8 | combination 7, choice 1 | G2 G2 G2 G1 G1 G1 G0 G0 | 3 | 0 | `u9l1#0`–`#4` (core); `#3` POS-fixed, `#4` Black twin |
| i02l2 | 2 | 6 | select-squares 2, choice 2, combination 2 | G2 G2 G1 G1 G1 G0 | 3 | 0 | — (new) |
| i02l3 | 1 | 7 | choice 2, decision 4, combination 1 | G2 G2 G1 G1 G1 G0 TR | 5 | 0 | — (new) |

i02 follows 02 i02 ("Forks and pins", TC + DE, both colours, making and avoiding). It has **no practical task** ("Practical task —"), so there is no §5.7
check; transfer is the TR item `i02l3-07` (a Black fork in a full-board self-play position, neutral prompt) and the unannounced fork / pin items of the check pool.
Every item is `nature: tactic`. Lesson sizes: 8 / 6 / 7 practice items (the ladder minimums of 02 §5.2: G2 7, G1 8, G0 4, TR 1). i02l3 teaches and assesses defending against a pin as well as a fork (02 i02: "avoid forks and break pins when defending"): `i02l3-01` ends on the pin sentence and `i02l3-08` (G1, `decision`) is a pinned piece that is attacked.

**Reuse (05-migration.md §3/§4, T2).** The only rows that map to i02 are those of `u9l1` (`u9l2` / `u11l1` go to i03, `u11l2` / `u10l1` to i04; `u9l3` to i07).
`u9l1#0` (learn card) and `#1`, `#2`, `#4` keep their positions (T2 checks the normal form); `#3` and `#5` are the Cannon forks with an unreachable Red Soldier
(POS: d1 → c3 in `i02l1-05`, h3 → i3 in the unit-pool item `i02-p01`; `derived` + `edit-pieces`), and their explanations are rewritten (MOTIF: the Cannon checks, and
every defence supplies the screen for the capture behind; `pilot-i02.test.ts` proves that after EVERY defence the Cannon can take). FB: every item has its own
explanation and four feedback parts; LEAK: the prompts that name the idea are G2 / G1 only, the G0 / TR / pool prompts are neutral; HINT: one hint text on the
ladder (`i02.h.fork` / `i02.h.pin`), none of the stored legacy hint keys. BLK: one colour-swapped twin (`i02l1-07` of `#4`, one Advisor moved so that it is not a
duplicate) and the new Black items (Soldier fork, neutral forks, pin items). The puzzles `wm-07` and `wm-10` stay puzzles. `u9l1#5` goes to the unit pool (MU1).

**Sources.** Pattern positions are pure functions of a seed (`src/content/i02-patterns.ts`, generator `i02-patterns`, source seed `"<n>:<profile>[:<piece>][:flip][:black]"`):
`build-horse` / `build-chariot` / `build-soldier` (a constructed fork: origin, fork point, two Black targets, seeded filler), `trap` (a constructed contrast: a real Horse fork, plus a Chariot fork that a Black Horse captures WITH check), `fork` / `fakefork` / `pinwin` (a seeded
sparse position), `pin-chariot` / `pin-general` / `pin-cannon` (a constructed pin on a file), `pinthreat` (a constructed pin defence: Red's piece is pinned on a file by a Black Chariot, which attacks it); `flip` = the defender to move, `black` = colour swap. A seed is kept by
`scripts/generate-i02.ts` only when the engine proves the pattern (a crisp fork: quiet first move, two things attacked, the forker cannot be captured, every best defence leaves
a capture that wins ≥ 2, nothing simpler: no capture wins 2 at depth 2; review S3.5.b adds: the mover has no forced mate within 2, at most 3 first moves win, and the first move still wins ≥ 2 at 6 and 8 plies, without a mate in the line for a generated pattern; `patternChecks` in the generator). `i02l3-07` is a recorded self-play game (generator `i02-selfplay`; the move sequence is pinned in the test).
The defence positions are fork positions with the defender to move, kept when the defender has nothing simple of its own and some move parries; the pin defences (`i02l3-08`, `i02-c16`) are `pinthreat` positions with exactly one pinned piece besides the General.

**Rules checked by `pilot-i02.test.ts`.** Fork items: the first move attacks two things (two pieces, or a check and a piece), the forker cannot be captured at once, the
combination wins ≥ 2 against every defence, and every best defence leaves a winning capture; the mover has no forced mate within 2 and at most 3 first moves are accepted, the solution wins ≥ 2 at 6 and 8 plies; the tempting alternative is rejected, gains nothing (≤ 0 at 4 and at 6 plies), its text claims "lose material" or "win nothing" as the 6-ply search says and names the opponent's
real best reply in traditional notation (en + vi). Contrast choices: the forks offered as wrong answers attack two things but a capture of the forker leaves the mover a point or more down (also at 6 plies); the right fork wins ≥ 2 at 6 and 8 plies and no legal move gains ≥ 1 more at 6 plies.
Pin items: the select-squares answer is the pinned piece's legal points along its line (the Chariot may capture the pinner), the kind is the one the text says (Chariot, facing Generals, two pieces in front of a
Cannon, where moving either leaves one screen), and a pin win is a check-block win (no enemy piece is pinned before the first move): the first move gives check, every best reply is an interposition by a piece other than the General, and that blocker is then pinned by a Chariot or a Cannon and captured; a General step aside still loses ≥ 2 (the texts name both answers). Defence decisions: guard `{h: 3}`; accepted rows = all
parries (guard + ≥ 0 at depth 4 + ≥ 0 at 6 plies, and afterwards the opponent has no move winning ≥ 2 within 4 plies); a single parry is `alternatives: false`, otherwise ≤ 1/3 of the guard-passing moves;
an authored `error` fails the guard or loses ≥ 1 at 6 plies; pool items add that no guard-passing non-accepted move gains ≥ 1 at 6 plies; the defender has no winning move of its own. The pin defences add that exactly one piece of the learner is pinned (enemy pieces may be pinned by other geometry, e.g. a hobbled Horse leg, and are not counted), the opponent has a winning move that takes or attacks it, a pinning Chariot or Cannon is behind it, and every accepted move is one of the methods the hint and learn card name (guard it, block the line, attack the pinning piece, move the General off the line, or a check; `i02l3-08`: only the counter-check b6-f6, its tempting row says the General step leaves the Cannon unguarded); choices add that no guard-passing move gains ≥ 1 more than the correct option at 6 plies.
Prompts state every criterion the grading uses ("without losing material" in the defence prompts).

### Per lesson (i03)

| Lesson | Learn | Practice | Types | Ladder (non-learn, in order) | Black | Quiet | Reuse (05 §4) |
| --- | ---: | ---: | --- | --- | ---: | ---: | --- |
| i03l1 | 2 | 8 | combination 7, choice 1 | G2 G2 G2 G1 G1 G1 G0 G0 | 4 | 0 | `u11l1#0`–`#2` and a Black twin of `#2` |
| i03l2 | 3 | 7 | combination 4, choice 1, select-squares 1, decision 1 | G2 G2 G1 G1 G1 G0 G0 | 3 | 0 | `u9l2#0`–`#3` |
| i03l3 | 1 | 7 | choice 2, decision 5 | G2 G2 G1 G1 G1 G0 TR | 4 | 0 | — (new) |

All 22 practice items are tactics. Giving check and winning material are TC. Answering double check and defusing a battery are DE.
The 3 additional MU1 items are Red G1 combinations. There is no practical task in 02 i03.
**Deviation from 02 i03.** Combinations have no highlight field, so the learn cards draw the full line and G2 combinations use text hints naming the pieces to look for.

**Reuse (05 §4, T2).** The ten legacy positions supply two learn cards and eight mates in two. FB, LEAK and HINT are addressed with
new explanations and prompts, guided hints and neutral independent items. No legacy text keys remain. BLK adds `i03l1-08` by swapping
the colours of `u11l1#2` and moving the Soldier from c6 to a6 on the swapped board. MU1 uses `u11l1#3`, `#5`, `#4` in that order.
POS moves the unreachable Soldier on f3 in `#4` one point to e3. The solution still works.

**Double-check exception.** The General usually has to move. In `i03l2-07` (`u9l2#3`), after e5-d5 the Chariot checks and screens
the Cannon. The only answer e8-d7 both blocks the Chariot and supplies a second screen. Then d5-d7 mates. Card `i03l2-03`
shows a different legal block before this exercise. Neither check-pool answer choices nor decisions rely on this exception.

**Sources.** `src/content/i03-patterns.ts` builds sparse positions from `<seed>:<profile>[:def][:swap]` (batteries: `<n>:bat:<ch|ci|co>[+][:swap]`, the defender to move).
`def` passes the turn to the defender and `swap` flips ranks and exchanges colours. `scripts/generate-i03.ts` searches bounded ranges (`defset` in `scripts/i03-defset.ts` computes the
complete accepted set of a battery). The one transfer position, `i03l3-08`, is position 67 of the `i03-selfplay` game of seed 2600007 (Black to move, 29 pieces); `pilot-i03-defence.test.ts` replays it from the start. Red threatens to move the Cannon c7 (c7-a7 takes a Horse) and so open the Chariot b7 onto the Horse i7; Black defuses it by the block R4-2 (d5-d7).

**Proofs in `pilot-i03.test.ts`.** Each combination has a unique first move. The mate tests exclude a shorter win and check every
reply. A quiet material discovery makes two threats, needs the rear piece, wins at least two points at 4, 6 and 8 plies and leaves
a winning capture against every best defence. The contrast choices compare every legal move at six plies. The tests verify the
named tempting moves and best replies in both languages, both checks and all legal General moves, including the failed captures and blocks.

In each of the 13 battery defences (`i03l3-02` to `-08`, `i03-c11` to `-16`), passing allows only discoveries by the same two pieces to win at four plies. The defender has
no two-point win at two or four plies. The accepted set is COMPLETE: every move that passes the guard at h = 3, holds at 4, 6 and 8 plies and leaves no one-point reply within
4 plies (a choice item has one right option and wrong options that fail the guard and lose at least two points at four plies). With several accepted moves, the amended selectivity rule applies: the accepted
moves are at most 1/3 of the LEGAL moves (the a07 precedent); one accepted move needs `alternatives: false`. An error fails the guard or loses at least one point at six plies; every other
guard-passing move is authored `dubious` with `i03.r.trade` (a small trade, never better than an accepted move by one point). Each accepted row carries the reason of its method.

**The 13 defences by method** (`methodOf` in `i03-patterns.ts`; legal / guard-passing move counts; gains of the accepted moves at 4, 6 and 8 plies):

| Item | Side | Seed | Battery (rear / front / target) | Legal | Guard | Accepted moves (method) |
| --- | --- | --- | --- | ---: | ---: | --- |
| i03l3-02 (G2 choice) | Red | `8000398:bat:ch:swap` | Chariot: Chariot / Horse / General | 33 | 3 | C5=6 (block) |
| i03l3-03 (G2 choice) | Black | `589:bat:co` | Cannon steps out: Cannon / Horse / General | 37 | 2 | C4=6 (add a screen) |
| i03l3-04 (G1) | Black | `3000643:bat:ci` | Cannon steps out: Cannon / Cannon / Chariot | 28 | 2 | +C=5 (counter-check), -C+2 (take the front piece) |
| i03l3-05 (G1) | Red | `6000060:bat:ch:swap` | Chariot: Chariot / Horse / General | 35 | 4 | R9+9, R9=5 (counter-checks), C4=6 (attack the front piece), H4+6 (block) |
| i03l3-06 (G1) | Black | `7000009:bat:ch` | Chariot: Chariot / Horse / General | 28 | 7 | K5=4 (move the target), C6=5 (block) |
| i03l3-07 (G0) | Red | `6001203:bat:ch:swap` | Chariot: Chariot / Horse / General | 30 | 3 | K6=5 (move the target), R5=4 (counter-check), C5=6 (block) |
| i03l3-08 (TR) | Black | `2600007` (self-play, 29 pieces) | Chariot: Chariot / Cannon / Horse | 47 | 4 | R4-2 (block) |
| i03-c11 | Black | `2000539:bat:ch` | Chariot: Chariot / Horse / General | 27 | 5 | R2+7 (counter-check), R2=5, E3-5 (blocks), K5=4, K5=6 (move the target) |
| i03-c12 | Red | `2000327:bat:co:swap` | Cannon steps out: Cannon / Chariot / Chariot | 61 | 2 | R2+2 (take the front piece), R1+6 (counter-check) |
| i03-c13 | Black | `15000767:bat:co` | Cannon steps out: Cannon / Horse / General | 23 | 3 | R1=6 (counter-check), K4=5 (move the target), H5+4 (add a screen) |
| i03-c14 (choice) | Red | `12003766:bat:ci:swap` | Cannon steps in: Cannon / Horse / Horse | 13 | 4 | H7+8 (move the target), 0 / 0 / 0 |
| i03-c15 (choice) | Black | `10004157:bat:ci` | Cannon steps in: Cannon / Horse / Cannon | 21 | 4 | R6=8 (add a screen) |
| i03-c16 (choice) | Red | `19:bat:ch:swap` | Chariot: Chariot / Horse / Horse | 27 | 12 | C8=6 (block) |

The gains of the accepted moves at 4 / 6 / 8 plies are 0 / 0 / 0, except i03l3-03 0 / 0 / 1, i03l3-04 (+C=5 0.5 / 0.5 / 4.5, -C+2 0.5 / 4.5 / 5), i03l3-08 0 / 0.5 / 0.5 and i03-c12 (R2+2 0 / 13.5 / 13.5, R1+6 0 / 9.5 / 13.5); the numbers
come from `search` (round 2 script run). Variety targets, all tested in `pilot-i03-defence.test.ts`: 7 items accept two or more moves (4 lesson, 3 pool), and every one of them mixes methods;
block in 7 items, take the front piece in 2 (nobody can safely take a rear piece, so there is no text for it), add a screen in 3, move the target in 5, attack the front piece in 1, no item accepts only a General step, the three
kinds (Chariot, Cannon steps out, Cannon steps in) occur in the lesson and the pool, no two items share rear, front, target, file and answer up to mirror and colour swap, and no item has one guard-passing move only.
The card `i03l3-01` and the hint `i03.h.battery` name exactly the methods some lesson item accepts (move the target, block, add a screen, take the front piece, attack the front piece, give check; the card says "attack the front piece", never "attack the Chariot or Cannon", because every accepted attack hits the front piece and the moves that attack the rear piece are errors: `methodOf` calls them `attack rear` and no item accepts one, tested). The Cannon steps out / steps in
kinds are named by what the Cannon's screens do; the sampler profile in a seed (`ch`, `ci`, `co`) is only a starting shape.

**Win-material rule A7/D.** Every win-material combination and contrast of i03 (`i03l1-05` to `-07`, `-09`, `-10`, `i03-c02` to `-05`) must, after EVERY best reply, have an accepted second move after which the learner is
at least two points up on the board compared with the start and still two points up after the opponent's best recapture (`netWinFailure`, checked by the generator and by `pilot-i03.test.ts`).

**Single-discovery rule (round 3).** After a pass, every winning enemy move newly opens exactly ONE rear piece (`discoveries(...)` has length 1): the unit teaches one front piece and one rear piece. `battery()` (generator filter) and
`pilot-i03-defence.test.ts` (all 13 items) enforce it. The first `i03-c14` was a double discovery (Cannon and Chariot opened by the same Horse) and was replaced by `12003766:bat:ci:swap`.

**Addition to 02 i03.** `i03.m3` records the belief that a battery is harmless until the front piece moves. The learner sees the
threat before it happens on `i03l3-01`. Missed Cannon lines use the more specific screen misconception `i03.m2`. A Chariot battery never carries `i03.m2` and a Cannon battery never carries `i03.m3` (tested).

### Per lesson (i04)

| Lesson | Learn | Practice | Types | Ladder (non-learn, in order) | Black | Quiet | Reuse (05 §4) |
| --- | ---: | ---: | --- | --- | ---: | ---: | --- |
| i04l1 | 2 | 6 | combination 4, select-squares 1, choice 1 | G2 G2 G1 G1 G0 G0 | 3 | 0 | — (new) |
| i04l2 | 3 | 6 | combination 6 | G2 G2 G1 G1 G0 G0 | 2 | 0 | `u10l1#0` (card), `u10l1#1`, `#2`, `u11l2#0` (card), `u11l2#1` |
| i04l3 | 1 | 6 | combination 5, choice 1 | G2 G2 G1 G1 G0 G0 | 3 | 0 | — (new) |
| i04l4 | 1 | 6 | choice 1, decision 4, combination 1 | G2 G2 G1 G1 G0 TR | 3 | 5 | — (new) |

i04 follows 02 i04 (removing defenders, deflection, decoys and overload; strand TC only, both colours). It has no practical task. Transfer is
the TR item `i04l4-07` (Black, 32 pieces: a check that offers a Chariot fails while the Chariot is attacked) and the unannounced items of the
check pool, where some positions hold a working sacrifice and others do not (02 i04: "mixed set ... where only some positions contain a working
sacrifice"). Lesson sizes 6 / 6 / 6 / 6 (the ladder minimums of 02 §5.2 with one G0 more per lesson; i04l2 needs three cards for decoy and
deflection). The two unit-pool items (MU1) are `u11l2#2` and `#3`, decoy mates in three.
**Deviations from 02 i04.** Combinations have no highlight field (as in i03), so the defender is drawn on the cards (`highlight`) and the G2
combinations name the idea in the prompt and the hint instead of marking the defender. The "mixed set" transfer is met by the check pool
mixing working sacrifices (the mates `i04-c03`, `-c06`, `-c07` start with a sacrifice that gives check) with the four i04l4 items where no
sacrifice works; inside the choices of i04l1–i04l3 the check option is always a losing offer (content review attempt 1, non-blocking), so a
choice whose right answer is a check sacrifice is a candidate for a later pool extension.

**Reuse (05 §4, T2).** `u10l1#0` and `u11l2#0` are kept as the cards `i04l2-01` / `i04l2-02` (new text keys; both are decoys of the General:
a sacrifice pulls the General onto a worse point). `u11l2#0` shows the same position as `u11l2#1` (`i04l2-07`, later in the lesson): the card
explains the idea without the moves, and the pair is the one intended duplicate (normalize.test.ts, pilot-i04.test.ts). `u10l1#1` / `#2` are the G2 mates
`i04l2-04` / `-05` and `u11l2#1` the G1 mate in three `i04l2-07`: FB (own explanation, four feedback parts at G1), LEAK (G2 / G1 prompts
name the idea, G0 prompts are the neutral `i02.n.*` / `i03.n.*` keys), HINT (`i04.h.decoy` instead of the legacy `hint.sacrifice`). No
legacy text key remains (tested). Positions and stored lines are unchanged (T2). `u10l1#3` / `#4` stay for e02l1 (05 DV7).

**Sources.** Generated positions are pure functions of a seed (`src/content/i04-patterns.ts`, generator `i04-patterns`, seed
`"<n>:<profile>[:black]"`, `black` = colour swap of the Red position). Profiles: `rd` / `ov` / `df` build a "defended target" first (a Black
Horse or Cannon, a Red piece attacking it, a Black piece defending it; `rd` adds a Red piece attacking the defender, which is itself
defended, `ov` a second target of the same defender), then seeded filler; `mate` is a sparse position with Black's palace under attack.
`classify` names the motif from the engine's main line (first accepted move, the best reply of the combination judge, a second move that
wins ≥ 2 on the board): `remove` (the first move captures the only defender of the final target), `overload` (the first move captures one
target, the defender recaptures and leaves the other), `deflect` (a check, an attack on the defender or an offered piece drives the defender
away; for a mate the defender guarded the mating point), `decoy` (the General captures the offered piece and is mated there). The transfer
item is position 35 of the `i04-selfplay` game of seed 4100081 (i03's seeded random game generator). `scripts/generate-i04.ts` searches
seeds (`tactic`, `unsound`, `selfplay`); `scripts/i04-table.ts` computes the complete table of a decision; `scripts/i04-vet.ts` and
`scripts/i04-nearest.ts` vet candidates (6 / 8-ply gains, tempting moves, a nearer piece that does not defend).

**Rules checked by `pilot-i04.test.ts`.** Every combination has a unique first move and the stored line is the engine's (best reply,
winning answer); a generated item re-creates its motif with `classify` (a Black item through its Red original). Removing, overloading and
decoying start with a capture on the first move's point. Win-material items: no mate within 2 for the mover, the first move wins ≥ 2 at 6
and at 8 plies without a mate in the line, every best reply leaves a second move ≥ 2 up on the board (A7/D), no other legal move wins ≥ 2
at 6 plies, and the direct capture of the final target gains < 2 (it is defended). Mates: no quicker mate, mate after every reply; a
`remove` mate shows that the final move played at once is answered by the piece the first move captures. Tempting alternatives are
rejected, gain ≤ 0 at 4 and 6 plies, and their text names the move, a best reply and what the 6-ply search finds ("get checkmated",
"lose material" for −1 or worse, "slightly behind" for a half-point trade, "win nothing"). The cards `i04l1-01`, `-02`, `i04l2-03`, `i04l3-01` re-create their motif and name both moves;
`i04l1-02` (i04.m2) and the select-squares item `i04l1-04` show a nearer piece of the defending side that does not defend the target.
Choices: one right answer (the only accepted first move, ≥ 2 at 6 plies, no move gains a point more), distractors gain < 2 at 4 plies and
≤ 0 at 6: a capture of the defended target (b07.m1, "every capture is good"; feedback `i04.o.recapture` for a loss of 1 or more,
`i04.o.recapture.half` for a half-point trade) or a check that offers the checking piece and loses ≥ 2 at 4 and 6 plies (i04.m1,
`i04.o.check`). Hints name the item's idea (`i04.h.remove.mate` for a remove-the-defender mate, whose defender guards a point). No i04
text contains an ICCS square name (learners read traditional notation only).

**"When the sacrifice fails" (`pilot-i04-sac.test.ts`, slow).** The decisions and choices of i04l4 and `i04-c13` to `-c16`: the mover is not
in check, has no mate in 2 and no move winning ≥ 2 at 4 plies (no working sacrifice); the opponent, given the move, could mate or win ≥ 2;
a check that offers the moved piece loses ≥ 2 at 4 and 6 plies. Guard `{h: 3}`. Table rule (as the i02 defence decisions): accepted =
guard + ≥ 0 at 4 and 6 plies + afterwards no reply wins ≥ 2 within 4 plies; at most 1/3 of the legal moves, `alternatives: false` for a
single one; `error` = fails the guard or loses ≥ 1 at 6 plies, a losing check that offers a piece carries `i04.m1` and `i04.r.sac`, other
errors `i02.r.fails`; anything else is an authored `dubious` (`i04.r.trade`; none occurs). `nature: quiet` when every accepted move is quiet
(all four lesson decisions, the three check decisions and the two choices). Choices: the right option is accepted by the same rule, the
`i04.m1` option is a losing check that offers a piece, the `b08.m1` option is a quiet move that fails the guard and loses ≥ 2 at 4 plies.
The TR item is replayed from the start of its self-play game.

| Item | Side | Seed | Legal | Accepted (traditional notation in the texts) | Tempting check |
| --- | --- | --- | ---: | --- | --- |
| i04l4-03 (G2) | Black | `14810:mate:black` | 29 | 1 (a General step) | a Cannon check |
| i04l4-04 (G1) | Red | `3097:mate` | 16 | 2 (Horse retreats) | a Horse check |
| i04l4-06 (G0) | Red | `2203:mate` | 15 | 4 (Chariot moves along the rank) | a Chariot check |
| i04l4-07 (TR) | Black | `4100081` (self-play, 32 pieces) | 47 | 3 (the Chariot moves along its rank) | a Chariot check |
| i04-c13 | Red | `5802:mate` | 21 | 1 | a Chariot capture with check |
| i04-c14 | Black | `12043:mate:black` | 20 | 2 | a Chariot check |
| i04-c15 | Black | `17503:mate:black` | 29 | 1 | a Chariot check |

### Per lesson (i05)

| Lesson | Learn | Practice | Types | Ladder (non-learn, in order) | Black | Quiet | Reuse (05 §4) |
| --- | ---: | ---: | --- | --- | ---: | ---: | --- |
| i05l1 | 2 | 7 | move 3, combination 3, choice 1 | G2 G2 G1 G1 G1 G0 G0 | 2 | 0 | `u7l1#0` (card), `u7l1#1`–`#5` |
| i05l2 | 1 | 7 | move 4, combination 3 | G2 G2 G1 G1 G1 G0 G0 | 2 | 0 | `u7l2#0` (card), `u7l2#1`–`#5` |
| i05l3 | 1 | 7 | move 4, combination 3 | G2 G2 G1 G1 G1 G0 G0 | 2 | 0 | `u7l3#0` (card), `u7l3#1`–`#5` |
| i05l4 | 2 | 8 | move 3 (`defend`), choice 1, decision 3, combination 1 | G2 G2 G1 G1 G1 G0 TR G0 | 7 | 2 | — (new) |

i05 follows 02 i05 (Double Cannon / Trùng pháo, Smothered General / Muộn cung, Horse behind Cannon / Mã hậu pháo, and their defence;
strands TC and DE, both colours). It has no practical task and no unit pool. Transfer is two unannounced items in fuller
positions: `i05l4-09` (TR, Black, 16 pieces, defend) and `i05l4-10` (Red, 21 pieces, attack; tagged G0, since the ladder allows one TR item per lesson).
**Deviations from 02 i05.** (1) `move` and `combination` items have no highlight field (as in i03 / i04): the pattern pieces are drawn on the
cards and the G2 items name the pattern in the prompt; the G1 combinations have a text hint. (2) Lessons have 7–8 practice items instead of 5–6, because 05 §4
makes all five practice items of each `u7` lesson core and G0 items in the other colour are added. (3) The BLK tag of 05 §4 is met by new
Black pattern items (two per attack lesson), not by colour twins of the Red ones, so nobody meets a position twice. (4) `i05.m3` is added to
the two misconceptions of 02: the "when it fails" items need a name for the check that leaves an escape. (5) "≥ 1/3 as defender"
is a rule of the form builder: `DEFENDER_UNITS` (i05, i06) in `src/assessment/checks.ts` asks for own items worth at least a third of the whole form, rounded up (3 of 8) in
strand DE (03 §4.1). (6) `i05l3-04` (`u7l3#3`, kept by T2) is not the classic Horse behind Cannon: the Horse is only the screen, with two empty
points between it and the General, and the facing Generals close the side exit. Its prompt and explanation say so instead of naming the pattern.

**Reuse (05 §4, T2).** All 18 rows of `u7l1`–`u7l3` keep their positions and stored lines. FB: each has its own explanation, and the G1 items
the four feedback parts. LEAK: only G2 / G1 prompts name the pattern; G0 and TR prompts are neutral. No legacy text key remains (tested).

**Sources.** Generated positions are pure functions of a seed (`src/content/i05-patterns.ts`, generator `i05-patterns`, seed
`"<n>:<profile>[:def|:after=<move>][:black]"`; profiles `dc` / `sm` / `hc` build one pattern, `mix` any of them, `…full` adds pieces; `def`
gives the move to the defender, `after=` plays the attacker's check first, `black` swaps the colours). `patternOf` names the pattern of a
mated position from the board: which piece is the screen, and whether the General's own pieces close its exits. `scripts/generate-i05.ts`
searches seeds, `scripts/i05-table.ts` computes complete tables and `scripts/build-i05.ts` writes both content files.

**Rules checked by `pilot-i05.test.ts`.** Every attacking item mates after every reply with the least number of moves, and in the pattern its
lesson teaches after every best defence; a tempting move is rejected and its text is true. "When it fails" choices: exactly one option mates; one option
checks and leaves an escape (`i05.m3`), one names a Cannon with no screen (`i05.m1`). The notation in every text is computed from the
position. Structure, sources, reuse, tags, near duplicates and two unexposed check forms are pinned as in i04.

**Rules checked by `pilot-i05-defence.test.ts`.** The opponent, given the move, mates with one of the three patterns. `defend` items accept
exactly the moves that remove the mate. Decision tables are complete, with guard `{h: 3}`: accepted = the opponent has no forced mate
within 2, the guard passes, ≥ 0 at 4 and 6 plies and no reply wins ≥ 2 within 4 plies; `error` = a forced mate within 2 or
a loss of ≥ 1 at 6 plies; the rest is `dubious`. A position where a move fails the guard but loses nothing at 6 plies (a poisoned capture) is not used. Reasons name the method (check first, step away, open an exit, guard the mating
point, stop the move, make a later block possible). In-check choices: one answer is safe, the `i05.m2` option blocks and is mated because the blocker
becomes a screen, and the third loses material (`b08.m1`).

### Per lesson (i06)

| Lesson | Learn | Practice | Types | Ladder (non-learn, in order) | Black | Quiet | Reuse (05 §4) |
| --- | ---: | ---: | --- | --- | ---: | ---: | --- |
| i06l1 | 2 | 6 | move 3, combination 2, choice 1 | G2 G2 G1 G1 G0 G0 | 2 | 0 | `u8l1#0` (card), `u8l1#1`, `#2`, `#4`, `#5` |
| i06l2 | 1 | 6 | combination 5, choice 1 | G2 G2 G1 G1 G0 G0 | 2 | 0 | `u8l2#0` (card), `u8l2#1`–`#4` |
| i06l3 | 1 | 6 | move 1, combination 5 | G2 G2 G1 G1 G0 G0 | 2 | 0 | `u8l3#0` (card), `u8l3#1`, `#2`, `u8l1#3` |
| i06l4 | 1 | 7 | move 3, combination 4 | G2 G2 G1 G1 G1 G0 TR | 1 | 0 | `u8l4#0` (card), `u8l4#1`–`#5` |
| i06l5 | 2 | 8 | move 3 (`defend`), choice 1, decision 4 | G2 G2 G1 G1 G1 G0 G0 TR | 8 | 6 | — (new) |

i06 follows 02 i06 (Trough Horse / Ngọa tào mã, Two Chariots / Song xa, Chariot and Horse / Xe Mã phối hợp, the General joins the attack / Tướng trợ
chiến, and their defence; strands TC and DE, both colours). It has no practical task. Transfer is `i06l4-08` (Red, 18 pieces, attack, a Double Cannon of
i05 with the General's help) and `i06l5-10` (Black, 18 pieces, defend). Every item with its source and engine facts is in
[i06-plan.md](./i06-plan.md) §3 and §5; the decisions are in DECISIONS D19.

**Deviations from 02 i06 and 05 §4.** (1) `u8l1#3` is in i06l3, and `u8l3#3`, `u8l3#4` are the unit pool `i06-p01`, `i06-p02`: the finished mates do not show the
pattern of their old lesson. (2) `move` and `combination` items have no highlight field (as in i05): the pattern pieces are marked on the cards. (3) Lessons
have 6–8 practice items instead of 5–6, because 05 §4 makes nearly all rows of `u8` core and G0 items are added. (4) The BLK tag is met by new Black items,
not by colour twins (as in i05). (5) An even exchange that stops the mate is a right answer, because 02 teaches "the interposition or exchange that
holds"; in i04 and i05 it is `dubious`. (6) The attack lessons have defending items in the check pool, because a form must cover five objectives and hold at
least 3 own `DE` items. (7) `i06.m3` ("any quiet preparing move is enough") is new.

**Reuse (05 §4, T2).** All 22 rows of `u8l1`–`u8l4` keep their positions and stored lines. The classifier reads the finished mates: 16 show the pattern of
their old lesson, `u8l2#3` and `u8l3#1` show it in part, `u8l1#1`, `u8l1#3`, `u8l3#3` and `u8l3#4` do not; their texts say what happens instead. LEAK: old rows stand
only at G2 and G1.

**Sources.** Generated positions are pure functions of a seed (`src/content/i06-patterns.ts`, generator `i06-patterns`, seed
`"<n>:<profile>[:back=<move>][:def|:after=<move>][:black]"`; `i06l5-09` uses `i05-patterns`). A pattern is named only from pieces the finished mate needs.
`scripts/generate-i06.ts` searches seeds and proves the plan again, `scripts/i06-items.ts` holds the items, `scripts/build-i06.ts` writes both content files.

**Rules checked by `pilot-i06.test.ts`.** Every attacking item has one first move, mates after every reply with the least number of moves and finishes in the
pattern its texts name; the tempting move spoils the mate. In the contrast choices the right first move is quiet,
two wrong options are checks (`i06.m1`) and one is a quiet move that the opponent can answer (`i06.m3`). No wrong contrast option or tempting move in an
attack without a stated move count forces mate within four more moves.
Structure, prompts, reuse, near duplicates and two unexposed check forms are pinned as in i05.

**Rules checked by `pilot-i06-defence.test.ts`.** The opponent, given the move, mates within two moves. Gains count from before the learner's move. `error` = a forced mate
within 2, or a loss of ≥ 1 at 6 plies; accepted = the guard `{h: 3}` passes and nothing is lost at 4 and 6 plies (and less than 2 at 5 plies); no table has a `dubious` row. The verdicts must
still hold at 8 plies: accepted moves are less than 2 down, and no refused move is as good as an accepted one. At most a third of the legal moves are accepted. Every reason of an accepted row is checked on the board (a later block by the piece that moved, a guarded point, the Horse's leg, the Generals' file, a General step, an even exchange, an even trade). `i06.m2` is tagged only
where no General step is right; in `i06l5-04` and `i06l5-09` one is.

**Texts (`pilot-i06-texts.test.ts`).** Every text names the moves it relies on in the learner's notation, the `i06.m1` card and the three
right contrast options say that every reply allows the mate, no text before a retry gives away a right move, and the prompts of the
check pool, the transfer items and the G0 decisions do not say that there is a mate or a threat.

### Per lesson (i11)

| Lesson | Learn | Practice | Types | Ladder (non-learn, in order) | Black | Quiet | Reuse (05 §4) |
| --- | ---: | ---: | --- | --- | ---: | ---: | --- |
| i11l1 | 2 | 5 | choice 2, decision 3 | G2 G2 G1 G1 G0 | 3 | 5 | — (new) |
| i11l2 | 2 | 5 | choice 1, select-squares 1, decision 3 | G2 G2 G1 G1 G0 | 2 | 5 | — (new) |
| i11l3 | 2 | 6 | line 1, choice 1, decision 3, play 1 | G2 G2 G1 G1 G0 TR | 0 | 6 | — (new) |
| i11l4 | 2 | 6 | line 1, choice 1, decision 3, play 1 | G2 G2 G1 G1 G0 TR | 6 | 6 | — (new) |

i11 follows 02 i11: a checklist that ends the opening, the signs of a good target, then the first plan of the middlegame as Red and as Black. Every item with its moves and answers is in [i11-plan.md](./i11-plan.md); the decisions are in DECISIONS D24.

**Sources and proofs.** All positions are new, each a sequence of moves from the start position. Every accepted move is less than a Soldier down after 8 plies: the generator searches all of them, the tests repeat 4 and 6 plies for all and 8 for those that are down in between. Every refusal is proven by search; where the loss comes late, the refuting reply is stored in `src/content/i11-proofs.ts`. The five G2 choices mark the pieces that the question is about (`highlight`).

### Per lesson (i10)

| Lesson | Learn | Practice | Types | Ladder (non-learn, in order) | Black | Quiet | Reuse (05 §4) |
| --- | ---: | ---: | --- | --- | ---: | ---: | --- |
| i10l1 | 3 | 7 | select-squares 1, combination 3, decision 3 | G2 G2 G2 G1 G1 G0 G0 | 4 | 3 | — (new) |
| i10l2 | 2 | 6 | combination 3, line 1, decision 2 | G2 G2 G1 G1 G0 G0 | 3 | 3 | — (new) |
| i10l3 | 2 | 6 | combination 5, choice 1 | G2 G2 G1 G1 G0 G0 | 3 | 1 | — (new) |
| i10l4 | 2 | 7 | decision 3, choice 1, combination 2, play 1 | G2 G2 G1 G1 G0 G0 TR | 3 | 4 | — (new) |

i10 follows 02 i10: the General as a fighter, Soldiers against the bare General, the Chariot with its General, and quiet moves that restrict the enemy General. Both colours, winning and holding: the card `i10l1-10` explains how to hold, `i10l1-09` and `i10l2-07` ask for it. Every item with its moves and answers is in [i10-plan.md](./i10-plan.md); the decisions are in DECISIONS D23.

**Sources and proofs.** All positions are new, with at most five pieces. Complete endgame tables (`src/content/endgame-table.ts`) give the exact result of every move of every item. Seven G2 items mark the points where the enemy General can go (`flightPoints`).

### Per lesson (i09)

| Lesson | Learn | Practice | Types | Ladder (non-learn, in order) | Black | Quiet | Reuse (05 §4) |
| --- | ---: | ---: | --- | --- | ---: | ---: | --- |
| i09l1 | 2 | 5 | select-squares 1, choice 2, decision 2 | G2 G2 G1 G1 G0 | 5 | 5 | — (new) |
| i09l2 | 2 | 5 | line 2, decision 3 | G2 G2 G1 G1 G0 | 5 | 5 | — (new) |
| i09l3 | 2 | 5 | choice 1, line 1, decision 3 | G2 G2 G1 G1 G0 | 5 | 5 | — (new) |
| i09l4 | 2 | 6 | line 2, decision 3, play 1 | G2 G2 G1 G1 G0 TR | 6 | 6 | — (new) |

i09 follows 02 i09: why both Horses guard the centre, the other pieces, counterplay, and the plan when Red deviates. Black only, the counterpart of i08. Every item with its moves and answers is in [i09-plan.md](./i09-plan.md); the decisions are in DECISIONS D22.

### Per lesson (i08)

| Lesson | Learn | Practice | Types | Ladder (non-learn, in order) | Black | Quiet | Reuse (05 §4) |
| --- | ---: | ---: | --- | --- | ---: | ---: | --- |
| i08l1 | 3 | 5 | select-squares 1, choice 2, decision 2 | G2 G2 G1 G1 G0 | 0 | 3 | — (new) |
| i08l2 | 2 | 5 | line 3, decision 2 | G2 G2 G1 G1 G0 | 0 | 5 | — (new) |
| i08l3 | 2 | 6 | line 4, decision 1, play 1 | G2 G2 G1 G1 G0 TR | 0 | 6 | — (pilot, S2.15) |
| i08l4 | 2 | 6 | choice 2, decision 3, line 1 | G2 G2 G1 G1 G1 G0 | 0 | 5 | — (new) |

i08 follows 02 i08: what the Central Cannon threatens and costs, development against the Screen Horses, other replies, and aims after the opening. The transfer item `i08-g1` is in i08l3, where the pilot put it. Every new item with
its moves and answers is in [i08-plan.md](./i08-plan.md); the decisions are in DECISIONS D21.

### Per lesson (i07)

| Lesson | Learn | Practice | Types | Ladder (non-learn, in order) | Black | Quiet | Reuse (05 §4) |
| --- | ---: | ---: | --- | --- | ---: | ---: | --- |
| i07l1 | 2 | 7 | move 4 (`defend`), decision 3 | G2 G2 G1 G1 G1 G0 G0 | 4 | 2 | `u9l3#0`, `u11l3#0` (cards), `u9l3#5`, `u11l3#1` (repaired) |
| i07l2 | 2 | 6 | move 2 (`defend`), decision 3, choice 1 | G2 G2 G1 G1 G0 G0 | 3 | 1 | — (new) |
| i07l3 | 2 | 6 | combination 2, decision 3, choice 1 | G2 G2 G1 G1 G0 G0 | 4 | 1 | — (new) |
| i07l4 | 1 | 7 | decision 4, line 1, choice 1, play 1 | G2 G2 G1 G1 G0 G0 TR | 4 | 5 | — (new) |

i07 follows 02 i07: stop threats of one and two moves, defend by exchanging the attacker, answer with a bigger threat, and choose the defence that also stands later (strands DE and TC, both
colours). Transfer is the hold task `i07-g1`. Three more decisions are the unit pool `i07-p01`–`-p03`. Every item with its source and engine facts is in [i07-plan.md](./i07-plan.md) §3 and §5; the decisions are in DECISIONS D20.

**Deviations from 02 i07 and 05 §4.** (1) Only two of the seven planned old exercises are used, both repaired: under the course's rule all stored answers of `u9l3` and `u11l3` lose. (2) Lessons have 6 or 7 practice items instead of 5 or 6.
(3) `i07.m3` ("any trade helps the defender") is new. (4) i07l3 also has two faster mates by checks, the strongest kind of counter-attack.

**Threat arrow.** The cards and the eight G2 items show the opponent's threat (field `threat`): an arrow on the board and a line under the prompt that names the move, both until the learner moves. The tests prove that it is the threat the engine finds.

**Sources.** 38 positions come from seeds of `src/content/i06-patterns.ts` (generator `i06-patterns`), 10 from `src/content/i07-patterns.ts` (`arena`: two attacking armies of nearly equal material; `fork`: a piece of the
opponent attacks two strong pieces), 4 from the old lessons. `scripts/generate-i07.ts` searches seeds and proves the plan again, `scripts/i07-items.ts` holds the items, `scripts/build-i07.ts` writes both content files.

**Rules checked by `pilot-i07-defence.test.ts`.** The opponent has exactly one clear threat (mate in one, mate in two, or a fork that wins at least 2 points), and the learner has no win of its own. The class of every legal move follows the
rule of i06: gains count from before the move, `error` = a forced mate within 2 or a loss of ≥ 1 at 6 plies, accepted = nothing lost at 4 and 6 plies, and the verdicts still hold at 8 plies. At most a third of the legal moves
are accepted. A script searches the 90 accepted moves listed in i07-plan.md §7 ten plies deep (`generate-i07.ts deep`, D20 no. 10). After each reply to an accepted check, the learner must have a non-checking move that preserves the result or a forced win within two moves. Every reason of an accepted row is checked on the board, and the misconception of every wrong move follows from what the move does.

**Rules checked by the other files.** `pilot-i07.test.ts`: structure, prompts, arrows, reuse, near duplicates, two unexposed check forms, every claim of the cards, and the three faster attacks (every reply is mated, no
other first move mates within five moves). `pilot-i07-task.test.ts`: every table of the line `i07l4-04` and of the task, and sound replies of the opponent. `pilot-i07-texts.test.ts`: every text names the moves it relies on in the learner's
notation, no text for a wrong answer names a right move, and neutral prompts do not say that there is a threat. `i07-patterns.test.ts`: the old rows, the classifiers and the samplers.

### Misconceptions

| Id | Misconception | Learn card | Tagged wrong answers |
| --- | --- | --- | --- |
| i01.m1 | Active = advanced as far as possible | i01l3-01 | tempting rows of i01l1-04–06, i01l3-04–06, i01-c03/c04/c06, c12–c14; wrong options of i01l3-02/03, i01-c15/c16 (and the second wrong option of i01l2-02/03) |
| i01.m2 | More attackers is always better (two pieces blocking each other's lines) | i01l2-01 | tempting + `blocks` rows of i01l2-04–06, i01-c07–c09; the blocking options of i01l2-02/03, i01-c10/c11 |
| i02.m1 | Every fork wins (the forker may simply be captured; a fork can be stopped before it happens) | i02l3-01 | the fake forks of the contrast choices i02l1-09, i02-c04 / c05; the wrong options and tempting rows of the fork defence items i02l3-02–06, i02-c11–c15 (a move that leaves the fork standing); the pin defence decisions i02l3-08 and i02-c16 carry no tag (their rows are not about forks) |
| i02.m2 | A pinned piece cannot capture at all (it cannot move) | i02l2-01 | the wrong options of i02l2-06 |
| i02.m3 | A Cannon cannot pin | i02l2-02 | the wrong options of i02l2-05 |
| i03.m1 | One capture or block answers any double check | i03l2-02 | wrong statements in i03l2-06 and i03-c07 (the rejected rows of the answer decisions i03l2-09 and i03-c09 are General steps that fail for other reasons and carry no tag, tested) |
| i03.m2 | Only Chariots make discoveries | i03l1-02 | contrast distractors in i03l1-09 and i03-c04/c05; missed Cannon batteries in i03l3-03, i03l3-04, i03-c12, i03-c13, i03-c14 and i03-c15 |
| i03.m3 | The battery is harmless until the front piece moves | i03l3-01 | missed Chariot batteries in i03l3-02, i03l3-05 to i03l3-08, i03-c11 and i03-c16 |
| i04.m1 | A sacrifice with check must be good | i04l4-01 | the losing check rows of the decisions i04l4-03, -04, -06, -07, i04-c13 to -c15; the check options of the choices i04l1-07, i04l3-05, i04l4-02, i04-c04, i04-c12, i04-c16 |
| i04.m2 | The defender is the nearest piece | i04l1-02 | the select-squares item i04l1-04 (the nearest piece of the defending side does not defend) |
| i05.m1 | A Cannon checks with no screen | i05l1-02 | the options of the choices i05l1-08, i05-c03 and i05-c06 where a Cannon stands on the General's open line |
| i05.m2 | Any block stops a Cannon check | i05l4-02 | the options of i05l4-06 and i05-c15 where the blocking piece becomes a screen for mate |
| i05.m3 | A check from the pattern is already mate | i05l1-02 | the options of i05l1-08, i05-c03 and i05-c06 that check but leave an escape |
| i06.m1 | The attack needs a check every move | i06l1-02 | the two wrong checks in each of the choices i06l1-07, i06l2-06 and i06-c01 (the opponent escapes, blocks the check or takes the checking piece) |
| i06.m2 | Defending means moving the General | i06l5-02 | all wrong options of i06l5-05 and i06-c12, one of i06-c06; the wrong General steps in the tables of i06l5-07, -08, -10 and i06-c03, -c05, -c11, -c13 to -c16 |
| i06.m3 | Any quiet preparing move is enough | i06l1-02 | the wrong quiet move in each of the choices i06l1-07, i06l2-06 and i06-c01 (at least one reply saves the General); option of i10-c15 (the General still has a way out) |
| i07.m1 | Any move that stops the threat is fine | i07l1-01, i07l4-01 | 155 table rows and options in 31 items: the move stops the threat without a check, and the opponent still mates or wins material |
| i07.m2 | A counter-attack always beats defence | i07l3-04 | 93 table rows and options in 25 items: the move makes a threat of its own, but the opponent's threat comes first |
| i07.m3 | Any trade helps the defender | i07l2-04 | a capture that still loses: i07l2-06, i07l2-07 (two options), i07l4-05, i07-c04, i07-c05 and i07-c16 (there the second Chariot mates after the first is taken) |
| i08.m1 | The opening is a fixed sequence | i08l2-02 | 25 table rows and options in 19 new items: a natural move that loses a piece in this position, or a rule used instead of the board |
| i08.m2 | Always take the central Soldier at once | i08l1-03 | 39 table rows and options in 23 new items: C5+4 although a Horse can take back |
| i08.m3 | The Cannon alone makes an attack | i08l4-01 | one option in each of 8 choices |
| i09.m1 | Black only defends | i09l3-01 | 92 table rows and options in 12 items: a safe move that only defends or goes back where the item asks for active play, or a passive move that leaves a piece |
| i09.m2 | The Horses must never move again | i09l3-02 | one option each in i09l1-04 and i09-c01; the right moves of i09l3-04, i09l3-06 and i09-c09 answer it |
| i09.m3 | A move that is normal in one line is good against every set-up of Red (added, D22 no. 3) | i09l4-01 | 53 table rows and options in 33 items: a natural move that this set-up punishes |
| i10.m1 | The General must hide in an endgame | i10l1-01, i10l1-10 | 10 table rows and options in 8 items: a quiet move of another piece where only the General wins, or a General that steps back to its home rank and loses |
| i10.m2 | A check is the fastest way to win | i10l4-01 | 22 table rows and options in 14 items: a check that gives the win away, or (`i10l3-06`) wins later; the right checks of i10l4-08 and i10-c14 show the other side |
| i10.m3 | The Soldier should always go forward (added, D23 no. 5) | i10l2-02 | 7 table rows and options in 6 items: a step forward that gives the win away |
| i11.m1 | Attack as soon as possible | i11l1-02, i11l4-02 | 27 table rows and options in 27 items: a capture, check or Soldier push that loses more than it wins |
| i11.m2 | A plan is a fixed list of moves | i11l3-02 | 15 table rows and options in 15 items: the usual developing or attacking move where the opponent's last move makes it lose something; the lines and both tasks have different replies of the opponent |
| i11.m3 | The most valuable piece is the best target (added, D24 no. 5) | i11l2-02 | options of i11l2-03 and i11-c05: a Chariot that simply moves away |

### Check pool

| Pool | Status | Items | Form | By objective | select-squares | choice | capture | combination | decision | move | Black | Quiet | Critical |
| --- | --- | ---: | --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| i01-check | `reviewed` (2 pilot + 14 new) | 16 | 6 own + 2 interleaved Basic items (two attempts, a third waits for new items) | i01l1 5 · i01l2 5 · i01l3 6 | 1 | 4 | 0 | 0 | 11 | 0 | 6 | 16 | 5 |
| i02-check | `reviewed` (16 new) | 16 | 6 own + 2 interleaved items of earlier units (two attempts, a third waits for new items) | i02l1 5 · i02l2 5 · i02l3 6 | 4 | 6 | 0 | 4 | 2 | 0 | 9 | 0 | 6 |
| i03-check | `reviewed` (16 new) | 16 | 6 own + 2 earlier items per form, two attempts | i03l1 5 · i03l2 5 · i03l3 6 | 2 | 6 | 0 | 4 | 4 | 0 | 9 | 0 | 6 |
| i04-check | `reviewed` (16 new) | 16 | 6 own + 2 earlier items per form, two attempts | i04l1 4 · i04l2 4 · i04l3 4 · i04l4 4 | 0 | 3 | 0 | 10 | 3 | 0 | 8 | 4 | 4 |
| i05-check | `reviewed` (16 new) | 16 | 6 own + 2 earlier items per form, two attempts; at least 3 own defending items per form | i05l1 3 · i05l2 3 · i05l3 3 · i05l4 7 | 0 | 3 | 0 | 5 | 6 | 2 | 9 | 2 | 7 |
| i06-check | `reviewed` (16 new) | 16 | 6 own + 2 earlier items per form, two attempts; at least 3 own defending items per form | i06l1 3 · i06l2 3 · i06l3 3 · i06l4 3 · i06l5 4 | 0 | 3 | 0 | 4 | 8 | 1 | 9 | 6 | 10 |
| i07-check | `reviewed` (16 new) | 16 | 6 own + 2 earlier items per form, two attempts | i07l1 4 · i07l2 4 · i07l3 4 · i07l4 4 | 0 | 3 | 0 | 1 | 12 | 0 | 9 | 8 | 12 |
| i08-check | `reviewed` (16 new) | 16 | 6 own + 2 earlier items per form, two attempts | i08l1 4 · i08l2 4 · i08l3 4 · i08l4 4 | 0 | 4 | 0 | 0 | 8 | 0 | 0 | 14 | 3 |
| i09-check | `reviewed` (16 new) | 16 | 6 own + 2 earlier items per form, two attempts | i09l1 4 · i09l2 4 · i09l3 4 · i09l4 4 | 1 | 3 | 0 | 0 | 9 | 0 | 16 | 15 | 3 |
| i10-check | `reviewed` (16 new) | 16 | 6 own + 2 earlier items per form, two attempts | i10l1 4 · i10l2 4 · i10l3 4 · i10l4 4 | 0 | 4 | 0 | 5 | 7 | 0 | 7 | 9 | 3 |
| i11-check | `reviewed` (16 new) | 16 | 6 own + 2 earlier items per form, two attempts | i11l1 4 · i11l2 4 · i11l3 4 · i11l4 4 | 0 | 4 | 0 | 0 | 10 | 0 | 8 | 16 | 3 |

`i11-check` also has 2 `line` items (`c10`, `c14`), each with two replies of the opponent. Critical are `c02`, `c03` and `c11` (a natural move loses a piece). G0 prompts without hints or marked pieces; no prompt names the target or a danger.

`i10-check`: two holds (`c02`, `c06`), the others wins with an exact answer; no table has a move between right and wrong. Critical are `c06` (the natural block is mate in one) and `c09`, `c12` (the Chariot is attacked). G0 prompts without hints or marked points. They are neutral, but `c10`, `c11` and `c16` give the number of moves (D23 no. 6). The form builder gave a first form and a fresh second form for all 20 seeds of the test.

`i09-check` also has 3 `line` items (`c05`, `c09`, `c14`), each with two replies of Red. Black only.

`i08-check` also has 4 `line` items (`c05`, `c06`, `c09`, `c10`), each with two Black replies. Red only. The form builder gave a first form and a fresh second form for all 20 seeds of the test.

`i07-check`: 15 defences (12 decisions, 3 choices) and one faster attack. 12 items threaten mate in one and are critical; two threaten mate in two (`c02`, `c03`) and two a fork (`c07`, `c12`). Neutral G0 prompts, no hints or
arrows, 9 Black items. The form builder gave a first form and a fresh second form for all 200 seeds tried, each with at least 3 Black, 2 quiet and 2 critical items.

`i06-check`: six attacking items (i06l1 2, i06l2 1, i06l3 2, i06l4 1) and ten defending items (1, 2, 1, 2 and the four of i06l5), all ten critical: eight
decisions before the mate and two choices in check. Neutral G0 prompts, no hints or highlights, 9 Black items. The form builder gave a first form and a fresh second
form for all 200 seeds tried.

`i05-check`: three attacking items for each pattern (mate in one or two, two "which move is checkmate?" choices) and seven defending items for i05l4,
all critical: six decisions one move before the mate and one choice in check. Neutral G0 prompts, no hints or highlights, 9 Black items (two of
the defending items are Red). Every form holds at least three own defending items (a third of the 8-item form).

`i04-check`: i04l1 three remove-the-defender combinations (two material, one mate) and a choice; i04l2 two deflections (material), a decoy
mate and a deflection mate; i04l3 three overload combinations and a choice; i04l4 three decisions and a choice where no sacrifice works, all
four critical (02 i04: "≥ 1 item where no sacrifice works"). Neutral G0 prompts, no hints or highlights, 8 Black items; forms interleave
the Basic, i01, i02 and i03 pools (pilot test).

`i03-check` uses 3 discoveries and 2 contrasts, 2 General selections, 1 statement choice, 1 escape decision and 1 double-check
mate, then 3 decisions and 3 choices on batteries. All 6 battery items are critical. All 16 items use neutral G0 prompts and
have no hints or highlights. The pilot checks near duplicates and builds two unexposed forms with earlier Basic, i01 and i02 pools.

The two S2.16 pilot items `i01-c01` (i01l1, Black) and `i01-c02` (i01l3, Red) are kept unchanged (`reviewed`, their records in
`reviews/i01.json`); i01-c03 to i01-c16 are new. The critical items are the contrast items of i01l3 (c12–c16: activation that loses
material); the pilot c02 is not critical. Pool decisions carry no predicate (their `objective` is the lesson id, every accepted row is
authored); prompts are the neutral `a03.n.*` / `i01.n.c.*` ones; no hints, no highlights.

`i02-check` (S3.5.b, `reviewed`, records `reviews/i02.json`; no pilot items): 16 items = 4 `combination` (forks 3, pin win 1) + 6 `choice` (contrast forks 2, defence 4) + 4 `select-squares`
(pinned piece) + 2 `decision` (defence: `i02-c11` a fork, `i02-c16` a pinned piece that is attacked); by objective i02l1 5 (3 neutral fork combinations, 2 contrast choices) · i02l2 5 (4 select-squares,
1 pin win) · i02l3 6 (2 decisions, 4 choices). 9 of 16 are Black (6 own + 2 interleaved per form, ≥ 3 Black). The six defence items of i02l3 are `critical` (03 §4.1: not losing material to a threatened fork
or to the loss of a pinned piece); no
`quiet` item (the unit is a tactic unit with primary strand TC, so the 1/4 quiet rule of PA / OD / DE units does not apply; DE items are the defence ones). Prompts are the neutral
`i02.n.*` ones, and each states what the grading uses: "Win material within two moves" (`i02.n.mat.*`), "Find a move without losing material" (`i02.n.def.*`, decisions), "Which of these moves
does not lose material?" (`i02.n.defc.*`, choices); none names a fork or a pin; no hints, no highlights. Interleaving takes items of earlier units (Basic, `i01-check`). A pool defence `decision` carries no predicate (its
`objective` is the lesson id, every accepted row is authored) and no guard-passing non-accepted move gains ≥ 1 over the best accepted move at 6 plies; for a pool defence or contrast `choice` no
guard-passing (defence) or legal (contrast) move gains ≥ 1 more than the correct option at 6 plies.

### Practical tasks

`i01-g1` (S3.5.a): `play`, task `plan` (F1 under fallback, `pressing` not validated, D16), Black, cap 4, R3 70 + R1 30, objective
`all [mobility a9 ≥ 6, mobility i9 ≥ 5]` (the two corner Chariots: necessary, the best score without it stays below the pass mark). A
three-node tree: the first Chariot out, the second one free, then a third accepted move of either kind (the last passive piece, or
a further improvement), so every node is selective (≤ 1/3 of the guard-passing moves credited) and there are two reference lines
that differ at the third move. §5.7 at 20 seeds (`npx tsx scripts/verify-practical.ts i01 --runs 20`, 2026-12-13): reference 20/20
(score 100), N1 fails 20/20, N2 fails 20/20, voided 0, item 3 n/a by ruling F (objective necessary, ≥ 3 selective tree nodes,
second plan passes 20/20): all checks passed.

`i03` has no practical task. Its transfer item is the full-board defence `i03l3-08`.

`i04`, `i05` and `i06` have no practical task either; their transfer items are `i04l4-07`, `i05l4-09`, and `i06l4-08` with `i06l5-10`.

`i07-g1` (S3.6.c): `play`, task `hold` (F1 under fallback), Black, cap 4, R5 90 + R1 10, holding predicate `threat {created, h 2, k 2, T 2}` at the end (necessary: without it R5 gives at most 70). A tree of five positions: exchange
an attacking Chariot, step aside, block the check with either Advisor, then meet a discovered check with a counter-threat. Before the last move only one or two moves hold. §5.7 at 20 seeds (`npx tsx scripts/verify-practical.ts i07 --runs 20`,
2026-12-23): reference 20/20, N1 fails 20/20, N2 fails 16/20 (exactly the limit; over 120 seeds N2 passes 7.5 %), 3 narrow positions, second plan 20/20, voided 0: all checks passed.

The tasks `i08-g1` and `i09-g1` are described in [i08-plan.md](./i08-plan.md) and [i09-plan.md](./i09-plan.md).

`i10-g1` (S3.7.c): `play`, task `convert` (F1c under fallback, the first task of this form), Red, cap 12, R4 90 + R1 10, `measured` (five pieces, the partner resists at depth 3). A Chariot wins against two Elephants in five moves, while one of them attacks it. Two reference lines, both won in five; they part at the second move and mate on different files. §5.7 at 20 seeds
(`npx tsx scripts/verify-practical.ts i10 --runs 20`, 2026-12-25): reference 20/20 (score 100), N1 fails 20/20, N2 fails 20/20, voided 0, item 3 n/a by ruling F, second plan 20/20: all checks passed.

`i11-g1` (Red) and `i11-g2` (Black) (S3.7.d): `play`, task `opening` (F5 under fallback), cap 8, R6 40 + R3 35 + R1 25, line share over 6 counted moves. R3 asks for two own pieces that attack one target at the end (`plan`). Each task has two reference lines with different targets.
§5.7 at 20 seeds (`npx tsx scripts/verify-practical.ts i11 --runs 20`, 2026-12-25): `i11-g1` reference 20/20 (96 points), N1 fails 17/17 (3 void), N2 fails 16/16 (4 void), second plan 20/20; `i11-g2` reference 20/20 (100 points, one run 96.2), N1 fails 11/11 (9 void), N2 fails 17/17 (3 void), second plan 20/20. Item 3 n/a by ruling D: all checks passed.
