# Curriculum upgrade — status

Procedure: [DRIVER.md](./DRIVER.md) · Work items: [BACKLOG.md](./BACKLOG.md) · Decisions: [DECISIONS.md](./DECISIONS.md)

## Current position

- **Step:** 3 — Curriculum production (step 2 gate passed 2026-11-12; merged into `main`)
- **Active items:** S3.7 Intermediate C (i08–i11), one unit per PR. REL-1 is live. S3.5 is complete: `i01` (#19), `i02` (#20), `i03` (#21) and
  `i04` (#22, `7f3b93c`, deployed 2026-12-22). S3.6 is complete: `i05` (#23, `fe1cd46`), `i06` (#25, `36c5eca`) and `i07` (#26, `1001a75`, deployed 2026-12-24).
  S3.7.a `i08` is delivered (#27, `2b09044`, deployed 2026-12-24). S3.7.b `i09` is delivered (#28, `f0e09aa`, deployed 2026-12-25). S3.7.c `i10` is delivered (#29, `d1c6c62`, deployed
  2026-12-25). S3.7.d `i11`, the last unit of the level, is delivered by its own PR. The next item is the level release S3.8, after its follow-ups (3) and (7) below.
- **Open follow-ups:** (1) i03, non-blocking (any change alters approved hashes and needs an i03 re-review): the card / hint wording "take the
  front piece, attack the front piece" is repetitive; the accepted moves of `i03-c12` are deep wins from 5 plies; the contrast items `i03l1-09`,
  `i03-c04` and `i03-c05` share one idea. (2) The local UI checks (`ui:check`, the preview walkthrough, `offline:check`) do not run on the owner's
  Windows machine (they spawn `npx` without a shell and use `process.kill(-pid)`); CI `build-e2e` runs them. Owner to decide on a small
  separate PR. (3) Found while proving `i06`, not changed there: some approved defence tables of older units do not last at 8 plies (their rule looks 6 plies ahead).
  `i05l4-08` accepts `b6-c8` and `i05-c14` accepts `f0-f1`, although the opponent then mates by force in four (confirmed with the engine's solver); `i05l4-08` also accepts
  `b6-a8` and `b6-d7`, which lose a Horse, and `i04l4-03` accepts only `f7-f8`, which is 2 points down. Refused moves that are level again there: `i02l3-05` `b7-c5`, `i04l4-04`
  `a7-b9`, `i04-c15` `f7-e7`, `i05-c10` `e8-d9`. These units are only in the preview; fix them with a new version and a new review before S3.8. `i01` was not scanned, and no older
  unit was checked for a rejected first move that is only a slower mate (DECISIONS D19 no. 9). (4) Found while building `i07`: the boards of `combination` items show no file numbers, although
  their texts use the traditional notation (decision, choice and the boards of new-course `move` items have them). (5) The a07 pool cannot take `u11l3#3` and `#4` as 05 §4 plans, because both run into a
  mate in three (D20 no. 1). (6) On narrow screens the browser may break a move at its hyphen ("H3-" / "5"), in the texts of every unit. (7) Five accepted moves of the approved
  task `i08-g1` lose a Soldier within 6 plies (listed in DECISIONS D21 no. 6). A fix needs a new version, the §5.7 checks and a new review; do it before S3.8 together with (3). (8) Minor remarks on `i09`: see its entry below.
  (9) The player shows "moves left: n" above every `combination`, in checks too. Pool items with a neutral prompt (i06, i07, i10; 03 §4.2 rule 1) therefore still tell the learner that a win in n moves exists (DECISIONS D23 no. 6).
  Decide whether checks hide this line; it is a change of the player for all units.

## Agent ownership

| Item | Agent | Owned files |
| --- | --- | --- |
| S1.1–S1.4 (done) | implementer; reviewed by tester, reviewer, content-reviewer | `design/*.md` |
| S2.1 | implementer (architecture engineer) | per 06 §4 S2.1 |
| S2.4 | implementer (architecture engineer) | per 06 §4 S2.4 |
| S2.10 | implementer (architecture engineer + QA) | per 06 §4 S2.10 |
| state docs, git | driver | `STATUS.md`, `DECISIONS.md`, `BACKLOG.md`, `DRIVER.md` |

## Completed work and evidence

- 2026-12-25 — **S3.7.d** `i11` (from opening to middlegame): `reviewed`, records `reviews/i11.json` (46). Four lessons (8 cards, 22 practice items with the tasks `i11-g1` as Red and `i11-g2` as Black) and the check pool `i11-check` (16 items, 3
  critical). The last unit of the Intermediate level. Both colours. New: a predicate about a target that the learner chooses (`attacks` without a named piece), a plan that is judged at the end of a game (`plan`, 03 R3), marked pieces in a guided
  choice (`highlight`). Plan with every table: `i11-plan.md`. Decisions: D24. Proofs: `pilot-i11-unit.test.ts`, `pilot-i11-lessons.test.ts`, `pilot-i11-pool.test.ts`, `pilot-i11-task.test.ts`, `pilot-i11-texts.test.ts`. Texts by Codex. Reviews
  (author not the reviewer): wording by an independent Codex reviewer, approved at attempt 3 (attempt 1: too strong or unproven claims in four cards, a Vietnamese prompt with less than the English one; attempt 2: two prompts did not name the marked
  Advisor and Elephant). Chess and teaching approved at attempt 2 (attempt 1: after two of the three right first moves the guided line `i11l3-03` closed with a text about another move, so the line now goes on after each of them; two choices marked
  pieces that no text named). Code approved at attempt 2 (attempt 1: no test read which option of five statement choices is the right one). Both tasks pass §5.7 at 20 seeds (item 3 n/a by ruling D).
- 2026-12-25 — **S3.7.c** `i10` (elementary endgames): `reviewed`, records `reviews/i10.json` (51). Four lessons (9 cards, 26 practice items with the task `i10-g1`) and the check pool `i10-check` (16 items, 3 critical).
  Both colours, winning and holding (02 i10). New: complete endgame tables give the exact result of every move of every item (`src/content/endgame-table.ts`, test-only; `generate-i10.ts prove` checks all 1,208,558 positions), a combination may end
  without a legal move and without check (`ending: "stalemate"`), and guided items mark the points where the enemy General can go (`flightPoints`). Plan with every table: `i10-plan.md`. Decisions: D23. Proofs: `endgame-table.test.ts`,
  `pilot-i10-unit.test.ts`, `pilot-i10-lessons.test.ts`, `pilot-i10-pool.test.ts`, `pilot-i10-texts.test.ts`. Texts by Codex. Reviews (author not the reviewer): wording by an independent Codex reviewer, approved at attempt 2; one card
  text was shortened for phones afterwards and confirmed. Content approved at attempt 2 (attempt 1: no real second plan in the task, holding graded but never taught, two replies shown as forced, a check choice that piece safety alone
  solved, restriction practised only with help). Code approved at attempt 2 (attempt 1: marked points were not tested for a Black learner). `i10-g1` is the first F1c task and passes §5.7 at 20 seeds (item 3 n/a by ruling F).
- 2026-12-24 — **S3.7.b** `i09` (Screen Horses plans as Black): `reviewed`, records `reviews/i09.json`. Four lessons (8 cards, 21 practice items with the task `i09-g1`) and the check pool `i09-check` (16 items, 3 critical). Black only (02 i09).
  Plan with every table: `i09-plan.md`. Decisions: D22. Proofs: `pilot-i09-unit.test.ts`, `pilot-i09-lessons.test.ts`, `pilot-i09-pool.test.ts`, `pilot-i09-task.test.ts`, `pilot-i09-texts.test.ts`; `scripts/generate-i09.ts deep` searches 289 accepted moves
  8 plies deep and none loses a Soldier (three standard Horse moves of the task are a declared exception). Texts by Codex. Reviews (author not the reviewer): wording by an independent Codex reviewer, approved after two rounds of changes; content approved at attempt 2 (attempt 1: a false
  prompt, a wrong reason, texts about a Horse that is not there, a check item too close to a lesson). The full test run then asked for one more item in `i09l4` and another position of `i09l1-05`; at attempt 3 the reviewer refused only the new item `i09l4-07`
  (both possible moves were right). The owner approved one limited fourth round for it, which ended with approve; code approved at attempt 2. `i09-g1` passes §5.7 at 20 seeds (item 3 n/a by ruling D).
  Follow-up (8), minor, for a later version: the boards of `i09-c02` / `i09-c09` and of `i09-c15` / `i09-c16` show each other's move; the continuation in `i09-c10.key` depends on Red; in `i09l4-07` the key reply R1-1 teaches little and `.purpose` is loosely worded (Red's Soldier still stands on that file).
- 2026-12-24 — **S3.7.a** `i08` (Central Cannon plans as Red): `reviewed`, records `reviews/i08.json`. The pilot lesson `i08l3` with `i08-g1` is joined by `i08l1`, `i08l2` and
  `i08l4` (7 cards, 16 practice items) and the check pool `i08-check` (16 items, 3 critical). Red only (02 i08). Plan with every table: `i08-plan.md`. Decisions: D21. Proofs: `pilot-i08-unit.test.ts`,
  `pilot-i08-lessons.test.ts`, `pilot-i08-pool.test.ts`, `pilot-i08-texts.test.ts`; `scripts/generate-i08.ts deep` searches the 169 accepted moves 8 plies deep. Texts by Codex.
  Reviews (author not the reviewer): wording by an independent Codex reviewer, approved after two rounds of changes; content approved at attempt 2 (attempt 1: false refusals at 4 and 6 plies, line endings, prompts of the check
  lines, five check positions too close to lessons); code approved at attempt 2. The pilot task `i08-g1` passes §5.7 at 20 seeds (unchanged).
- 2026-12-24 — **S3.6.c** `i07` (tactical defence, exchanges and counter-threats): `reviewed`, records `reviews/i07.json` (52). Four lessons (7 learn
  cards, 26 practice items: stop the threat, defend by exchange, counter-threats, choose the defence), a unit pool of 3, the check pool `i07-check` (16 items, 12
  critical) and the hold task `i07-g1` (Black, F1; passes §5.7 at 20 seeds). New: the opponent's threat shown as an arrow in guided items (field `threat`). Only two of the
  nine old exercises could be repaired, because every stored answer of `u9l3` and `u11l3` loses. Plan with every item: `i07-plan.md`. Decisions: D20. Proofs:
  `pilot-i07.test.ts`, `pilot-i07-defence.test.ts`, `pilot-i07-task.test.ts`, `pilot-i07-texts.test.ts` and `i07-patterns.test.ts`;
  `scripts/generate-i07.ts deep` searches the accepted defences ten plies deep. Texts by Codex. Reviews: wording (Codex, independent of the copywriter) attempt 1 CHANGES_REQUESTED (an "only" that was not true, a wrong option that pointed at the right one, document points), attempt 2
  CHANGES_REQUESTED (five texts, among them two shared ones that did not fit replaced positions, and the scope of the ten-ply check in the documents), attempt 3 APPROVE;
  content-reviewer attempt 1 CHANGES_REQUESTED (`i07l3-01` and `i07l4-05` lost material at nine or ten plies, the prompt of `i07-g1` did not say what passes the task), attempt 2
  APPROVE after four positions were replaced; code reviewer attempt 1 CHANGES_REQUESTED (the proofs used the classifiers that had written the items, "no slower mate" was claimed
  and not proven, the threat caption stayed after the learner's move), attempt 2 CHANGES_REQUESTED (claims of a card without a test, an outdated sentence in 05), attempt 3 APPROVE.
  Proving every sentence of the cards showed one more false statement (`i07l1-05`) and a hint that fitted a wrong check; both texts were corrected and confirmed.

- 2026-12-23 — **S3.6.b** `i06` (Horse and Chariot mating patterns and their defence): `reviewed`, records `reviews/i06.json` (58). Five lessons (7 learn
  cards, 33 practice items: Trough Horse, Two Chariots, Chariot and Horse, the General joins the attack with all 22 rows of `u8l1`–`u8l4`, and stopping the mate
  one move early), a unit pool of 2 and the check pool `i06-check` (16 items, ten critical defending items). Plan with every item: `i06-plan.md`. Decisions: D19. Positions
  from seeds of `src/content/i06-patterns.ts`. Proofs: `pilot-i06.test.ts`, `pilot-i06-defence.test.ts`, `pilot-i06-texts.test.ts` and `i06-patterns.test.ts` (about one minute
  in one run). Texts by Codex. Reviews: wording (Codex, independent of the copywriter) attempt 1 CHANGES_REQUESTED (Trough Horse defined too narrowly, a
  piece said to stand between the Generals one move too early, a capture called a check), attempt 2 CHANGES_REQUESTED (an escape shown one move too late, old
  test times, a coverage sentence), attempt 3 CHANGES_REQUESTED (documents only: `i06-c04` missing from a list, the four-move search described without its limit),
  attempt 4 APPROVE; content-reviewer attempt 1 CHANGES_REQUESTED (`i06l5-07` accepted a move that loses an Elephant later, a false reason in `i06-c15`, Red's
  recapture shown as the learner's move in the card `i06l5-02`, no text said that every reply allows the mate), attempt 2 CHANGES_REQUESTED (a wrong option of
  `i06l2-06` was itself a forced mate, only slower), attempt 3 APPROVE; code reviewer attempt 1 CHANGES_REQUESTED (the coverage list of proven reasons), attempt 2
  CHANGES_REQUESTED (that list again, a component test that expected the old shared text, test times that disagreed), attempt 3 APPROVE.

- 2026-12-23 — **Test run time** (owner: before `i06`): the first deploy of #23 was cancelled at the 45-minute job limit while the tests ran; the
  retry passed. Causes: the analysis search tested every pseudo-legal move of every node for check (most of its time), and the `i01`–`i05` proofs
  took their scores from the engine's slower full-window solver, `i03`–`i05` even for every reply to a move. Now `src/analysis/search.ts` tests
  legality when a move is played (same scores, lines and node counts; the counts are pinned in `search.test.ts`) and these proofs use
  `src/content/proof-search.ts` (the engine's answers, remembered; `someMoveGains` asks for a winning reply in one search). `src/engine`, the
  workflows, every assertion and every time limit are unchanged. Full suite on one machine, 6 workers: 9,670 → 1,852 s of test time, 39:48 → 5:37
  minutes. Both runs were recorded assertion by assertion: every content proof makes the same checks on the same values; of all 2,154 earlier tests
  only 16 recorded other values (random session seeds, clocks, scans of the source files). 10 tests are new. Splitting `pilot-b10` and
  `pilot-i03-defence` was evaluated and is not needed: the CI workers share the total work, and the longest file is 15 % of it.

- 2026-12-22 — **S3.6.a** `i05` (Cannon mating patterns and their defence): `reviewed`, records `reviews/i05.json` (51). Four lessons (6 learn
  cards, 29 practice items: Double Cannon, Smothered General, Horse behind Cannon with all 18 rows of `u7l1`–`u7l3`, and defending one move
  early) and the check pool `i05-check` (16 items, seven critical defending items; every form holds at least 3 own `DE` items, `DEFENDER_UNITS`).
  Positions from seeds of `src/content/i05-patterns.ts`. Proofs: `pilot-i05.test.ts`, `pilot-i05-defence.test.ts`. Reviews: wording (Codex,
  independent of the copywriter) attempts 1 and 2 CHANGES_REQUESTED (one Horse text, two coverage sentences), attempt 3 APPROVE;
  content-reviewer attempt 1 CHANGES_REQUESTED (`i05l4-09` rejected a sound move, `i05l3-04` is not the classic pattern), attempt 2 APPROVE;
  code reviewer attempt 1 CHANGES_REQUESTED (docs gave the wrong number of defending items), attempt 2 APPROVE.

- 2026-12-22 — **S3.5.d** `i04` (removing defenders, deflection, decoys and overload): `reviewed`, records `reviews/i04.json` (49). Four lessons
  (7 learn cards, 24 practice items: remove the defender, deflection and decoy with the reuse of `u10l1#0`–`#2` and `u11l2#0`–`#1`, overload,
  when the sacrifice fails), unit pool `u11l2#2`, `#3`, check pool `i04-check` (16 items, four critical "no sacrifice works" items). Positions
  from seeded generators (`src/content/i04-patterns.ts`: constructed defended targets, sparse mates; `classify` names the motif from the
  engine line) and one self-play game (TR). Proofs: `pilot-i04.test.ts`, `pilot-i04-sac.test.ts`. Reviews: wording (Codex, independent of the
  copywriter) attempt 1 CHANGES_REQUESTED (check options that offered nothing, "the threat remains", a remove-mate hint, a coverage
  sentence, a square name in a prompt), attempt 2 CHANGES_REQUESTED (i04-c07 needed its own feedback), attempt 3 APPROVE; content-reviewer
  attempt 1 APPROVE with suggestions (taken: i04l1-05 even-trade removal, a new decoy for i04-c06, the i04-c07 reason, deviation note),
  attempt 2 APPROVE, attempt 3 APPROVE (i04-c07 feedback).

- 2026-12-21 — **S3.5.c** `i03` (discovered attacks and double check), content review attempt 3 APPROVE; `reviewed`, records `reviews/i03.json` (47). Three lessons with 6 learn cards and 22 practice items, 3 unit-pool mates and the check pool `i03-check` (16 items, 6 critical battery defences). Attempt 1 (2026-12-20): the 13 battery defences accepted one move each, wrong tags and horizons. Attempt 2: defences rebuilt with complete accepted sets and varied methods, net-win rule A7/D; changes requested (card and hint advised attacking the rear piece; `i03-c14` was a double discovery). Attempt 3: "attack the front piece" wording, single-discovery rule, new `i03-c14`. i03 joined the preview-path tests and the walkthrough.

- 2026-10-22 — Phase set-up: driver procedure, state documents, `content-reviewer` agent, `Base:` ref note in the
  agent files. Baseline on `f20ea5b`: `npm ci`, lint, build and `npm test` all pass.

- 2026-10-22 — S1.1 and S1.2 attempt 1 written; drafts committed as WIP (`701b212`) so they survive a container
  reset (not yet approved).
  - S1.1: reviewer APPROVE; tester FAIL (1 factual error: u15l3 exercise numbering and solver timing);
    content-reviewer CHANGES_REQUESTED (that error, unmeasured sparring-opponent cost, no opponent that puts a
    defending learner under pressure). Counts re-run independently by two agents: 13 units, 36 lessons, 49 learn
    cards, 146 practice exercises, 60 puzzles. Lint, build, 471 tests pass.
  - S1.2: reviewer and content-reviewer CHANGES_REQUESTED (missing unit fields for Master and some others; mastery
    unreachable for b10/e09/m09; "complete game" silently narrowed; holding rubric open to weak-opponent false
    success; R1 penalises tactics not yet taught). Opening lines checked legal and correctly named.

- 2026-10-22 — **S1.1 done** (attempt 2, `d4d66c1`): reviewer APPROVE, content-reviewer APPROVE (re-ran the policy
  cost script A.4: distinct-score counts identical, timings within ±20 %; u15l3#3 forced-win proof ≈ 4.4 s).

- 2026-10-23 — **S1.2 out of attempts** (attempt 3, `0125749`): reviewer and content-reviewer confirm every
  earlier finding fixed (49/49 units complete, mastery reachable, partners match 04, notation and glossary checked;
  Mã hậu pháo mate verified in the engine). One blocker left (no fallback for opening tasks / `xi` while `pressing`
  is unvalidated) — carried into S1.4, which owns cross-document reconciliation, and re-reviewed there.
- Process: an API usage limit interrupted the S1.2 content review and S1.3 on 2026-10-22; both resumed.

- 2026-10-23 — **S1.3 done** (attempt 2, `5041558`): tester PASS (completeness script re-run: 36 lessons, 195
  exercises, 60 puzzles mapped exactly once; 12 unreachable-Soldier positions, the 2026-10-21 lesson-id reuse and
  the sync fingerprint gap confirmed), reviewer APPROVE, content-reviewer APPROVE (u9l1 Cannon forks and u13l2
  successor fixed after engine checks).

- 2026-10-23 — **S1.4 done** (attempt 3, `a60adfa`): reviewer and content-reviewer APPROVE. It also closed S1.2's
  remaining finding (opening fallback F5, `xi` in F4, conversion fallback F1c with resist-mode `best-defence` at
  k = d = 2, line-share rule with fixed L ≥ 6, 0 < credited fraction ≤ 1/3, gate ≥ 2/3; N2 pass bound 73/729 at
  L = 6, recomputed by both reviewers).
- 2026-10-23 — **Step 1 gate passed.** All seven deliverables in `design/` (index: `design/README.md`); reviewer and
  content-reviewer APPROVE the set; lint, build and 471 tests pass on `a60adfa`; no application code changed since
  the phase began. Decisions adopted as D3; backlog for steps 2–4 in BACKLOG.md (definitions in 06 §4–§6).

- 2026-10-23 — **S2.10 done** (attempt 1): `createLearningRepository` (`learning.records.v1`, attempt log capped at
  2,000), `LEGACY_MAP` v1 (9 orphans) + `completedView` derived at read time, lazy backup of corrupt records on the
  first write, Reset clears v1 + records + attempts. Tester PASS (lint, build, 577 tests incl. parallel items,
  ui-check 360, Chromium: nothing written on load, lesson completion writes v1 only, Reset clears exactly the three
  keys); reviewer APPROVE. CLAUDE.md text applied with S2.1 (owner of CLAUDE.md this round). Follow-ups for S2.11/
  S2.13: merge duplicated `Strand` type; align local completion rule with the §8.6 merge; repeat App-level T6 once
  Home reads `completedView`; deep-freeze `LEGACY_MAP` arrays when targets are added.

- 2026-10-23 — **S2.1 done** (attempt 1): exercise metadata (`ExerciseMeta`), new-course id rules +
  `retired-ids.json` (u1–u15, all old lesson ids incl. `u8l4`), side-aware validation (Black fixtures validate),
  shared `legality.ts` (puzzle verifier unchanged on all 60 puzzles; 12 legacy POS positions reported as notices — 13 since D5/S2.3),
  `normalize.ts` (7 duplicate groups reproduced), unit `pool`. Tester PASS (577 tests, old vs new verifier identical);
  reviewer APPROVE; content-reviewer APPROVE (reachable points checked on 1,260 point×piece×colour cases; 169
  colour-swapped twins of shipped exercises validate as Black). Open: content-reviewer found a 13th impossible
  placement not covered by 07 §4.1 — two unpromoted Black Soldiers on file a in `u13l2#4` — rule
  "one own Soldier per file before the river" proposed (decision D5).

- 2026-12-17 — **S3.5.b**: unit `i02` (forks and pins; 3 lessons, 21 practice items, the unit pool item `i02-p01`, no practical task) + check
  pool `i02-check` (16 items, two 8-item forms; the 6 defence items are `critical`); `reviewed`, records `reviews/i02.json` (content
  review attempt 4 APPROVE; pin defence `i02l3-08` / `i02-c16` added in review; pin wins are check-block wins). Reuse of `u9l1` per 05 §4 (the Cannon forks `#3` / `#5` with their POS Soldier moved and the MOTIF text rewritten; a Black twin of `#4`).
  Pattern positions come from seeds of `src/content/i02-patterns.ts` (`scripts/generate-i02.ts`), the defence TR item from a recorded self-play game.
- 2026-12-13 — **S3.5.a**: unit `i01` (piece activity; 3 lessons, 16 practice items, plan task `i01-g1`) + check pool
  `i01-check` (16 items, two 8-item forms); `reviewed`, records `reviews/i01.json` (content review attempt 3 APPROVE).
  `i01-g1` passes §5.7 at 20 seeds. Pool rule: no guard-passing non-accepted move gains ≥ 1 over the best accepted one at 6 plies.
- 2026-12-11 — **S3.4.b**: Basic level exam pool `xb` (`src/content/assessment/xb.json`, 5 tasks: one full game per
  colour, two Black hold tasks, one Black R7 review; `reviewed`, records `reviews/xb.json`; content review attempt 2
  APPROVE). All four play tasks pass §5.7 at 20 seeds. Fixed pool recorded as DECISIONS D18; review-record ids of exam
  pools (`xb-gN` / `xb-rN`) accepted by `reviews/gate.ts`.
- 2026-12-12 — **S3.4.c implemented (REL-1, not yet merged)**: `CURRENT_RELEASE` = REL-1; every Basic item `published`; legacy files `01`–`04` deleted; LEGACY_MAP version 2; MU5 notice shown once (dismissal local in settings). Default build now loads the Basic chunks lazily.
- 2026-12-11 — **S3.4.a merged and deployed**: Basic placement pools `pb` (60 items) / `pb-g` (2 games), `reviewed`.
- 2026-12-09 — **Basic units b01–b10 merged to `main`** (fast-forward to 2919ad3, owner request) and deployed; the
  default build still serves the legacy path (REL-P). **Project work paused by the owner** before S3.4 (REL-1): the
  unfinished, unreviewed S3.4.a placement-pool draft was removed from the tree (not committed). **Autonomous delivery
  pipeline** added (docs/AUTONOMY.md): CI gates, AI review status, auto-merge, autofix, deploy smoke + rollback.
- 2026-12-06 — **S3.3b done**: new-course units and pools are lazy chunks per level (`src/content/served.ts`,
  `pool-select.ts`); default main chunk 1,684 → 953 KB (289 → 236 KB gzip); App loading / failed / retry gate (second
  failure reloads the page); offline-check asserts no new-course ids in the entry chunk and every content chunk precached.
  Code review APPROVE. Follow-ups: App tests will go through the loading gate once REL-1 publishes a level; `messages.ts`
  (all en/vi text) is most of the remaining main chunk; precache includes unpublished chunks (phones unmeasured).
- 2026-12-06 — **S3.3a done**: `assembleJ2` + `j2TopUp` (fresh placement, exposed placement ≤ half, then the fewest
  unexposed check items of the skipped units; ≥ 1 placement item per skipped unit); published levels without a form show
  `placement.unavailable` (no old jump test). Code review APPROVE; 03 §7.2 and pilot/review.md §6 reworded to the
  implemented order. Preview walkthrough updated for b01–b10 in the preview (all flows, 5 viewports green; b09-g1 no
  longer played by it). Basic/Intermediate/Expert need placement pools (≥ 6 items per unit) in S3.4 before publishing.
- 2026-12-06 — **S3.3.c done** (unit `b10`, fix round 1): b10l1–b10l4 (guided games as G2 `line`s with fading coach
  replies + handOver, conversion, first `review`), tasks `b10-g1`/`b10-g2` (full games, F2), `b10-g3` (convert, measured),
  `b10-g4` (review), `assessment/b10-check.json` (12 items, 6 critical). §5.7: all four pass at 20 seeds after the
  reference-player fix (`referenceCandidates`: no repetition-win hand-over, level guard, no mate in 2; sim only; code
  review APPROVE). Content review attempt 1 CHANGES_REQUESTED (accepted rows −1 at 6 plies in b10l1-05, c06; b10l1-07
  half-point error; pilot depth-6 check searched 7 plies); fix round 1 APPROVE; records `reviews/b10.json` (41). S3.3 done.
  Follow-ups: re-run `ui:check -- --preview` (answer key uses `referenceLearner`); two weak reference-player tests.
- 2026-11-26 — **S3.3.b done** (unit `b09`, fix round 1): b09l1, b09l2, b09l4 (3 short `line`s) around the reviewed
  pilot b09l3 + `b09-g1`, and `assessment/b09-check.json` (16 items, 4 critical central-Cannon items). Attempt 1:
  content-reviewer CHANGES_REQUESTED (error rows on half-point Cannon-for-Horse losses; c11 refused b9-c7). Fix: `error`
  only when the move fails the guard or loses ≥ 1 at depth 6; ½ losses are authored `dubious` (`b09.r.trade`); c11, c12,
  c14 rebuilt. Fix round 1 APPROVE; records `reviews/b09.json` (37 new). Non-blocking: accepted rows tested at depth 4
  only; `b09l4-05` h9-g7 is −½ at 6 plies after i9-i8/i9-i7 h0-g2 (follow-up: depth-6 check on accepted rows).
- 2026-11-23 — **S3.3.a done** (unit `b08`, attempt 1): `src/content/lessons/b08-pre-move-safety.json` (6 learn cards,
  16 practice items) + task `b08-g1` (Black drill vs safe-sparring(2, 1.0), cap 11, R1 70 + R0 30; §5.7 at 20 seeds all
  pass) + `assessment/b08-check.json` (S2.16 c01/c02 kept, c03–c16 added; three attempts); record `reviews/b08.json`
  (38 records). Content-reviewer APPROVE first time (28-piece task start accepted as a deviation from 02). Open
  non-blocking notes: b08-c01/c02 accept −0.5 trades (pre-rule items; pin the exemption), b08l3-03 error c3-c4 is 0 at
  depth 6 (consider dubious), b08-c10 option b feedback could mention the mating attack. Driver: lint, build, tests PASS.

- 2026-11-19 — **S3.2.c done, S3.2 batch done** (unit `b07`, attempt 2): `src/content/lessons/b07-exchanges-and-values.json`
  (7 learn cards, 16 practice items; all new, 05 DV3) + `assessment/b07-check.json` (16; three attempts); record
  `reviews/b07.json` (39 items `reviewed`). Values = engine PIECE_VALUES, crossed-Soldier limitation disclosed; every
  accepted move / capture claim pinned at depth 4. Content-reviewer CHANGES_REQUESTED (learn card b07l3-01 showed a free
  Chariot, not a trade) → APPROVE. assessmentRuns.test now accepts any earlier unit for the a03 check's interleaving (the
  reviewed b01–b07 pools are eligible). Driver: lint, build, 1,514 tests, ui:check PASS.

- 2026-11-18 — **S3.2.b done** (unit `b06`, attempt 2): `src/content/lessons/b06-threatened-and-defended.json` (8 learn
  cards, 16 practice items; reuse u2l1#3 as DV2 contrast) + `assessment/b06-check.json` (16; three attempts); record
  `reviews/b06.json` (40 items `reviewed`). Rule: every accepted move of a "save it without losing anything" item is ≥ 0
  at depth 4 (pilot-b06 test; `goal.guard {h: 2}` on c12, c13). Content-reviewer CHANGES_REQUESTED (c12, c13, c16
  accepted losing saves) → APPROVE. Driver: lint, build, 1,484 tests PASS.

- 2026-11-18 — **S3.2.a done** (unit `b05`, attempt 2): `src/content/lessons/b05-check-and-results.json` (8 learn
  cards, 18 practice items; reuse u4l1, u4l2, mate items u3l1#5, u3l2#4) + `assessment/b05-check.json` (16; three
  attempts); record `reviews/b05.json` (42 items `reviewed`). First goal `safe` items (content.test.ts now judges them
  with `syncSafety()`); win-in-one items are decisions accepting mate + stalemate; new pattern-mirror test for check items.
  Content-reviewer CHANGES_REQUESTED (c01 lost a Soldier, c06 text, b05l1-05 prompt) → APPROVE. Driver: lint, build,
  1,453 tests PASS.

- 2026-11-16 — **S3.1.d done, S3.1 batch done** (unit `b04`, attempt 2): `src/content/lessons/b04-cannon-and-soldier.json`
  (7 learn cards, 16 practice items; reuse u3l1, u3l2 with two POS fixes; mate items u3l1#5, u3l2#4 left for b05) +
  `assessment/b04-check.json` (16; three attempts); record `reviews/b04.json` (39 items `reviewed`). TR b04l3-07 reverses
  02's wording (Black taps own pieces that can capture Red's Horse; accepted). Content-reviewer CHANGES_REQUESTED
  (b04-c14 mirrored c13 with colours swapped) → new c14 → APPROVE. Driver: lint, build, 1,421 tests, ui:check PASS.

- 2026-11-16 — **S3.1.c done** (unit `b03`, attempt 2): `src/content/lessons/b03-chariot-and-horse.json` (6 learn
  cards, 16 practice items; reuse u2l1, u2l2) + `assessment/b03-check.json` (16; 6 own + 2 interleaved b01/b02 per form,
  three attempts); record `reviews/b03.json` (38 items `reviewed`). Near-duplicate check moved to the TEST-ONLY
  `src/content/near-duplicate.ts`. Content-reviewer CHANGES_REQUESTED (two full-board attack items needed the Cannon
  capture rule, taught in b04) → Horse-only positions; pilot-b03 now asserts Chariot/Horse-only attackers → APPROVE.
  Driver: lint, build, 1,392 tests PASS.

- 2026-11-13 — **S3.1.b done** (unit `b02`, attempt 2): `src/content/lessons/b02-general-advisors-elephants.json` (9
  learn cards, 16 practice items; reuse u1l2, u1l3 incl. the u1l3#4 POS fix, u4l1 learn cards) + `assessment/b02-check.json`
  (16; two attempts, since interleaving starts at b03 per checks.ts and 03 §4.1); record `reviews/b02.json` (41 items
  `reviewed`). New near-duplicate check in pilot-b02.test.ts (mirror, colour swap, shift, ±1 piece) — use it for every
  later unit. Content-reviewer CHANGES_REQUESTED (three check items repeated lesson positions) → APPROVE. Driver: lint,
  build, 1,364 tests, ui:check PASS.

- 2026-11-13 — **S3.1.a done** (unit `b01`, attempt 2): `src/content/lessons/b01-board-and-notation.json` (4 lessons, 12
  learn cards, 21 practice items, 9 Black) + `assessment/b01-check.json` (16 items, short form 6, three attempts); record
  `reviews/b01.json` (49 items `reviewed`); preview now shows b01. LessonPlayer shows file numbers on new-course
  learn/select/move/capture boards. New misconception b01.m6 (who moves first / turns alternate), documented in
  coverage.md (created, B5). Runtime: `npx vitest run src/content` ~1 m 45 s – 2 m 15 s, `npm test` ~2 m 15 s – 3 m (well
  under the split threshold). Reviewer APPROVE; content-reviewer CHANGES_REQUESTED (three text errors) → APPROVE.
  Driver: lint, build, 1,336 tests, ui:check, preview walkthrough PASS.

- 2026-11-12 — **S2.gate passed.** Driver: `src/engine` unchanged since f20ea5b; lint; plain and Supabase builds; 1,301
  tests (84 files); ui:check at 360, 320, 414 and 740×360; preview walkthrough (20 flows, 1,555 steps, 0 failures);
  offline:check; `content:deep` (191 tests, ~6 min). Reviewer APPROVE (after pointing to the D7 owner decision on T15;
  bundle-size follow-up S3.3b). Content-reviewer APPROVE (06 §3.3 criteria 1–7 met; 72 pilot items reviewed;
  limitations documented). Step 2 merged into `main` (deploy) per D7; the default build shows only the legacy path.

- 2026-11-11 — **S2.20 done** (part A attempt 1 + part B attempt 2): part A closed W10 (39 `.error` texts rewritten,
  `pilot-feedback.test.ts`, records renewed after an approving content review; commit 67c13e5). Part B:
  `docs/curriculum-upgrade/pilot/review.md` + design 02/03/04/05/06 §5/07 updated to what was built; decisions UA1, UA2,
  UA6, UA7, U3, U5, U6, U8 (1 adopted, 2 not), MU1 (D17); §5.7 re-run on all four pilot tasks at 20 seeds (all pass), R6
  void rates at 50 seeds (b09 3/200, i08 15/200, only N1/N2 runs); thresholds unchanged, two tightenings (≥ 20 seeds;
  N1 and N2 voids ≤ 1/5). Owner decisions O1 and O2 (D17). New item S3.3a. Reviewer APPROVE; content-reviewer
  CHANGES_REQUESTED (O1 consequences incomplete) → APPROVE.

- 2026-11-11 — **S2.19 done** (attempt 2): preview walkthrough `npm run ui:check -- --preview` (scripts/ui-walkthrough/,
  test-only fixture page `scripts/ui-fixtures/preview-fixture.*`) plays all four pilots at 320/360/414, landscape and
  desktop keyboard, both colours: lessons, a03 check fail → remediation → retake → mastered in the real preview, tasks
  incl. a voided run (fault injection), J2 test-out of a03, J1 on a fixture pool. Final run: 20 flow runs, 1,555 steps,
  0 failures, no console errors. Routed fixes: W1 (`unitBefore` interleaving from earlier units outside the path), W2
  (Board roving-tabIndex keyboard), W3 (assessment mode hides answer-revealing feedback incl. choice options), W4/W5/W7
  wording. Default build: legacy path unchanged (new assertion), ui:check, offline:check, Supabase build pass. Report and
  findings: docs/curriculum-upgrade/pilot/walkthrough.md. **Open: W10 (major)** — practice `.error` texts of a03 / a03-check
  / pa / i01-c / b08-c items list the accepted moves (02 §7.3); owner S2.20, fix + fresh content review before S2.gate.
  Driver: lint, build, 1,300 tests, ui:check PASS. Reviewer APPROVE; content-reviewer CHANGES_REQUESTED (W10 filed as
  fixed; report described the first run) → APPROVE.

- 2026-11-11 — **S2.18 done** (attempt 1), verdict **not validated** (D16): `scripts/self-play.ts` (seeded, deterministic per
  seed independent of `--jobs`) played 135 games from 15 pilot positions (pressing vs safe-sparring both colours, pressing
  vs itself); results in measurements.md §6. pressing: 1.3–2.1 % drops vs safe-sparring 8.4–8.5 %, 18 games lost by its own
  perpetual check, 6 node-limit safety nets in 4,792 moves, p95 ~0.5 s (Node) / ~3 s and max ~16 s at the 6× proxy.
  `verify-practical --regime main`: b09 pass, i08 fails item 3, a03 fails items 1/3/6, a07 fails item 2; `--regime
  fallback`: all four pass. Weights unchanged. Content-reviewer APPROVE (sample 60 moves: 48 plausible, 10 dubious,
  2 implausible beyond d = 2) and concurs with "not validated"; reviewer APPROVE. Driver: lint, build, 1,280 tests.

- 2026-11-10 — **S2.17 done** (attempt 3): `a07l4` (Black, positions from seeded Central Cannon games: learn, decision
  G1 ×2, decision G0, `defend` depth 2 ×2 with a real mate in 2 and no mate in 1) and `a07-g1` (hold, F1, R5 90 + R1 10,
  holding predicate `threat {created: true}`; verified starting threat H3+2; replies each create a new threat; counterplay
  nodes ≤ 1/3) in `src/content/lessons/a07-positional-defence.json`; record `reviews/a07.json`; preview shows b09, i08, a03,
  a07. §5.7 (--runs 20, no ruling needed): reference 20/20, N1 fail 100 %, N2 fail 95 %, 3 narrow positions, resistance
  PASS, second plan 20/20, void 0. Driver: lint, both builds, 1,280 tests (~185–215 s), ui:check 360 px PASS, engine
  untouched. Reviewer APPROVE. Content-reviewer CHANGES_REQUESTED (attempt 1: defend items were mate in 1; attempt 2: vi
  notation T5.1 → B5.1) → APPROVE (attempt 3; driver applied the vi text fix and "Tốt" naming). Note: -02 and the hold
  nodes' tempting moves are passive retreats (fit a07.m1).

- 2026-11-10 — **S2.16 done** (attempt 3): unit `a03` (3 lessons, 15 practice items, 7 Black, all quiet; lines with
  2–3 learner nodes) + `a03-g1` (F1 plan task, Black: route the hemmed-in a9 Cannon, then free the c7 Horse; 3 selective
  learner nodes per path, replies react to the plan, two different routes) in `src/content/lessons/a03-improving-pieces.json`;
  first pools `assessment/a03-check.json` (16), `pa.json` (10), `i01-check.json` (2), `b08-check.json` (2). All 48 items
  `reviewed`, records `reviews/a03.json`, `pa.json`, `i01.json`, `b08.json`; preview shows b09, i08, a03. Infrastructure:
  per-run memo of computed move classes in validate.ts; new-course units validated in parallel shards
  (`validate-shard-{0..3}.test.ts`, `content:deep` covers them); `reviews/gate.ts` placement record files `pb/pi/pa/pe`;
  pool decisions carry no predicate, pool lines may not hand over. §5.7 a03-g1 (--runs 20): reference 20/20, N1/N2 fail
  100 %, item 3 N/A (ruling F, D15), second plan 20/20, void 0. Driver: lint, both builds, 1,265 tests (~190–230 s),
  ui:check 360 px PASS, engine untouched. Reviewer APPROVE (attempts 1–2). Content-reviewer CHANGES_REQUESTED ×2
  (attempt 1: relocated-piece positions not realistic, generic feedback, rejected win, 2-move g1; attempt 2: two wins
  rejected beyond d2, g1 shuffling replies / rejected routes) → APPROVE (attempt 3). Notes: a03-g1's last step is a small
  gain; worst-piece margins are often thin (1 vs 2 moves); an i08 `verify-practical --runs 3` sample showed 1/3 voided
  (20-run figure 4/80) — watch in S2.20.

- 2026-11-02 — **S2.15 done** (attempt 3): pilot `i08l3` (Red: learn + contrast, lines for Same-direction /
  Opposite-direction / E3+5 / Screen Horses (G0), decision G1) and `i08-g1` (Red, start position, F5 opening task:
  C2=5 then three taught replies × two plan orders, 28 selective learner nodes, R6 50 + R1 50, L = 6) in
  `src/content/lessons/i08-central-cannon.json`; items `reviewed`, record `src/content/reviews/i08.json`; preview shows
  `b09`, `i08`. §5.7 (`verify-practical i08 --runs 20`): reference 20/20 at 100, N1/N2 fail 100 % (2 voided each),
  second plan 20/20, item 3 N/A (ruling D, D14), void 4/80. Driver: lint, both builds, 1,232 tests, ui:check 360 px
  PASS, engine untouched. Reviewer APPROVE (attempt 1 after measured runtime; attempt 2 ruling-D code). Content-reviewer
  CHANGES_REQUESTED ×2 (false feedback texts, -04 table vs prompt, second plan voiding, item 3, standard plans C8=7 /
  R2+6 rejected; then one text) → APPROVE (attempt 3; driver applied the final en/vi text fix). **Runtime watch:**
  `npx vitest run src/content` ~121–183 s, `npm test` 222 s (2 workers) – 346 s on a 4-core container (CI time an
  estimate; confirm on the first real run). Before S2.16/S2.17 add more Intermediate/Advanced trees, cache guard verdicts
  within a validation run or split the validator test per unit (do it before `npm test` with 2 workers passes ~5 min).

- 2026-11-01 — **S2.14 done** (attempt 2): pilot `b09l3` (8 items, all Black: 2 learn, G2 choice ×2, G1 decision ×2,
  G0 decision + line) and `b09-g1` (Red, start position, F5 opening task, remedy (2): scripted Central Cannon /
  Horse-opening tree + line share L = 6, R6 50 + R1 50) in `src/content/lessons/b09-opening-development.json`;
  content now in **REL-P** (default path legacy-only; preview shows `b09`). Items `reviewed` with an approving record
  in `src/content/reviews/b09.json`. §5.7 (`verify-practical b09 --runs 20`): reference 20/20 at 100, N1 fails 100 %,
  N2 fails 100 %, second plan 20/20, item 3 N/A (R6 gate, D13), void 1/80. Remedy order evidence: R2 + R1 drill N1
  40–55 % / N2 20–30 % fail; + R0 N1 50 % / N2 15–40 % fail (implementer and content-reviewer runs). Driver: lint,
  both builds, 1,218 tests, ui:check 360 px PASS, engine untouched. Reviewer APPROVE (attempts 1 + 2 recheck);
  content-reviewer CHANGES_REQUESTED (attempt 1: missing Elephant in -06, tree dropping Soldiers, G0 line not
  independent) → APPROVE (attempt 2). Notes for S2.18/S2.20: in the main regime `partnerPlan` gives opening tasks
  `pressing(2)`, while 03 §5.2 keeps `b09-g1` on `safe-sparring(2)`; b09l3-08 credited second moves allow C2=3 winning
  the g6 Soldier at d4 (beyond Basic h = 1); R2+6 is uncredited in `b09-g1` (watch pilot data).

- 2026-10-30 — **S2.13 done** (attempt 2): `src/assessment` credit / form solver / unit checks / J1-J2 placement /
  level exams / level-course states / portfolio; pool loader + validator (`src/content/pools.ts`,
  `validate-pools.ts`), pools in the release test; `AssessmentPlayer` (LessonPlayer `assessment` mode, no XP or
  hearts, works at 0 hearts); PD-35 level gate (empty in REL-0); Home completed / mastered (how) / applied, "not
  assessed yet" for migrated completion, "More practice", warm-up suggestions only; App persists attempt records and
  applied grants. No pool files exist yet, so the app behaves as before. Driver: lint clean, build OK, 1,201 tests
  (73 files), ui:check 360 + 320 px PASS, engine untouched. Reviewer APPROVE (attempt 1); content-reviewer APPROVE
  (attempt 2 recheck: voids → "could not be assessed" / check incomplete, quit after a wrong answer = failed, `xb`
  one game per colour; §7.3 table rerun). Known limits: the remediation gate lives in the local attempt log (cap
  2,000, reset, one device; closing the tab mid-check is not logged as a quit); the J2 daily limit is per target
  lesson (UA2). **Carry-over to S2.16:** `reviews/gate.ts` record ids do not accept placement ids (`pb-NN`); decide
  where placement review records live.

- 2026-10-30 — **S2.12 done** (attempt 2): `play` / `review` exercise types (types + validator), `src/assessment`
  (rubrics R0–R7, line share, fallback F weights, pass rules on the unrounded score, partner plans per regime with
  `PARTNER_REGIME = 'fallback'`, task state resumable via `play.inProgress.v1`, grants recording the fallback,
  simulated N1/N2 learners through `checkLearnerMove`), `PlayView` / `ReviewView` (new game with a new seed after a
  failed or voided run; credit = score/100, review R7/100), `scripts/verify-practical.ts` (03 §5.7 checks; fixture
  tasks stay practice only). Driver: lint clean, build OK, 1,096 tests (63 files), ui:check 360 px PASS, engine
  untouched. Reviewer APPROVE (attempt 2 recheck of 3 findings); content-reviewer APPROVE (recheck of 6 findings:
  rounding, unchecked line-share facts void, F1 leaves after a reply validated, repetition exceptions, review
  top-3 with ties, continuous credit). Follow-ups for S2.13: persist `applied` grants and attempt records (run
  counts reset on reload), failed play task and test lives in jump tests, exam-level F3/F4 provenance. No pilot
  content uses `play` / `review` yet (S2.14+), so ui:check does not reach the new screens.

- 2026-10-23 — **S2.11 done** (attempt 1): records sync in a new `progress.data_v2` column (migration
  `20261023000000`), merge per 05 §8.6 item 4 (`src/sync/merge-records.ts`, canonical `betterCompletion` also used
  locally), records in both fingerprint uses, missing-column fallbacks on pull and push. Tester: code PASS (lint, both
  builds — plain build has no `data_v2`/Supabase code, 692 tests, T8–T11 + remote T12, mutation checks caught every
  injected regression, 10,000 seeded merge-property pairs with 0 failures); its one FAIL was the CLAUDE.md T15 text,
  which was the driver's to apply and is now in CLAUDE.md. Reviewer APPROVE. **Owner action T15** recorded below.

- 2026-10-23 — **S2.2 done** (attempt 2): units ordered by track rank then file name; release-state table
  REL-0/REL-P/REL-1–5 with T1 (today = REL-0 only; per-level status rule separates REL-4 from REL-5); review records
  bound to id + version + contentHash, latest content-reviewer verdict decides, author ≠ reviewer; drafts never
  loaded; course preview `VITE_COURSE_PREVIEW=1` (never in the deployed build); new-course completion goes to the
  learning records (lesson / placement), never the v1 list; slow content-verifier tests given explicit 120 s
  timeouts (they took 36–75 s under load; no assertion changed). Tester PASS (two full runs 776/776, Home identical to
  HEAD in en/vi, no review code in dist); reviewer APPROVE.
- 2026-10-23 — **S2.3 done** (attempt 2): Board `orientation` (Black at the bottom) and opt-in per-side file numbers;
  `src/notation/formatMove` (en + vi traditional notation; Advisors/Elephants never marked front/rear);
  `docs/curriculum-upgrade/glossary.md` (letters, operators, markers confirmed by the content-reviewer; "Trough Horse"
  proposed); combination material judge colour-neutral; Black twins of legacy exercises get mirrored verdicts;
  Black win-material guard removed; one-Soldier-per-file placement rule (13 POS). Tester PASS (ui:check incl. a Black
  fixture at 320/360/414/landscape); reviewer APPROVE; content-reviewer APPROVE (21,124 notation comparisons against
  an independent implementation, 0 differences). Follow-ups: players must pass `orientation`/`fileNumbers` and use
  the `.neutral` keys when Black exercises appear (S2.13/S2.14); `.board-fit` aspect with file numbers; colour-neutral
  validator messages; rename `u8l1` "Palcorner Horse" → "Trough Horse" at migration.

- 2026-10-23 — **S2.4 done** (attempt 2): `src/analysis` (search equal to the engine's material search, features,
  evaluation, 03 §5.3 safety signals, a06 threat, winning capture, declarative predicates). Tester PASS (233
  independent equality checks, 0 mismatches; deterministic; node limit/abort; MID depth 3 = 3,411 nodes; all 37 MID
  moves 'checked' under the cap); reviewer APPROVE; content-reviewer APPROVE after 5 chess-logic fixes (Basic missed
  gain, cannon control, check at the end, Xiangqi open file, cannon-screen general file) — brute-force 03 §5.3
  reference on 150 positions × both colours: 0 differences. Timing per move (~114 ms claimed, ~340 ms on a loaded
  machine) to be re-measured idle in S2.6. Interpretations recorded as D6.

- 2026-10-23 — **S2.5 done** (attempt 1): `src/analysis/{requests,worker,client}.ts` — typed request union, Worker
  with a wall-clock safety net (terminate + restart → 'not-checked'), per-search and per-request node budgets,
  synchronous small-budget fallback without a Worker; identical Worker/sync verdicts (tested, mutation-checked).
  Tester PASS (796 tests; offline:check: worker chunk precached, 82 moves judged offline, main-thread max 0.5 ms per
  request, 0 long tasks, restart offline; main chunk without analysis code); reviewer APPROVE. Temporary side-effect
  import in `src/main.tsx` keeps the worker chunk built until a screen imports the client. CLAUDE.md text applied
  with S2.7 (owner of CLAUDE.md this round). Carried to S2.6: clamp non-finite `timeoutMs`; do not run unbounded mate
  searches on the main thread after a Worker crash; exercise the real client in a browser bench.

- 2026-10-24 — **S2.9 done** (attempt 2): `src/play` — seeded training partners (scripted, best-defence incl. resist
  mode, forcing-attack, safe-sparring, pressing, restricted, greedy, chains) running their searches as analysis
  requests; game record with safety-net flag (voids the run); adjudicator of 03 §5.5 (perpetual check loses, both/
  neither → draw, chase not adjudicated, learner's third-repetition refusal with exceptions, task caps, 80-move /
  30-no-capture stops with one material rule). Tester PASS (determinism over 20 positions × 9 policies × 2 seeds, Worker
  vs direct identical, real-board repetition cases); reviewer APPROVE; content-reviewer APPROVE after two rule fixes
  (victim may claim perpetual check; cycle = last two occurrences). Disclosure/outcome/warning texts (en+vi, reviewed)
  go into messages.ts with S2.12. Interpretations: D8. CLAUDE.md `src/play` entry added with S2.7.

- 2026-10-24 — **S2.7 done** (attempt 3): `decision` (complete move tables target/sound/dubious/error; computed rows
  recomputed by the validator, accepted/capture/check rows must be authored; refutation claims only for real losses),
  `choice` (seeded shuffle, multi-select, per-option feedback, misconceptions), legal `select-squares` queries (pins and
  screens counted), goal `safe`, four-part feedback on move/capture/combination/decision items, idea→piece→move hint
  ladder, attempt events (first-answer credit, hints, `voided`), no free retries or hints for new-course items in jump
  tests; legacy lessons unchanged. Analysis client loaded lazily (main chunk +30 kB raw / +9 kB gzip vs before S2.5).
  Tester PASS (989 tests, offline:check, ui:check 320/360, a 360×740 harness of every new flow in en/vi); reviewer
  APPROVE; content-reviewer APPROVE (5 constructed positions + colour twins for queries; fixture tables reproduced).
  S2.7 alone verified in a clean worktree (lint, build, 982 tests). Follow-ups: board rows under the feedback footer on
  decision/choice screens at 360×740 (scroll needed) → S2.19; choice radiogroup arrow keys; placement scoring by
  first-answer credit (S2.13).

- 2026-10-24 — **S2.6 done** (attempt 2): dev-only bench (`npm run bench`, real Worker client + src/play partners,
  throttled headless Chromium as a proxy), `measurements.md`, budgets D9; client: timeout clamp, sync fallback only
  while no Worker has answered, no depth ≥ 2 mate search on the main thread after a Worker failure. Reviewer APPROVE
  (figures checked against raw outputs). Owner action: phone runs (measurements.md §5).

- 2026-10-24 — **S2.8 done** (attempt 2): `line` exercises (authored trees: learner nodes with complete tables,
  weighted opponent replies chosen by coverage then seed, leaves with goals; off-tree moves classed in the Worker,
  hand-over to a partner chain or F1 end); validator proves claims over all defences and requires every move that
  keeps a claim to be accepted; varied defence for combinations (opt-in, longest-resistance replies only, not on
  4-move combinations until measured). Reviewer APPROVE; content-reviewer APPROVE (no mixed mate distances left in
  93 legacy steps). For S2.13: wire `attempts`/`logAttempt` so coverage works in the app.

## Blockers and failed gates

- **Owner decision on record (D7, 2026-10-23):** the step-2 merge to `main` does not wait for T15; signed-in testers
  may see a sync error until the migration runs. T15 stays an owner action before real users.
- **Phones unmeasured (D9):** budgets come from a throttled-browser proxy (measurements.md); real-device runs are an
  owner action (`npm run bench -- --serve`).
- **Bundle size (gate measurement, 2026-11-12):** the default build's main chunk is 976 KB (193 KB gzip); about
  631 KB of it is the four pilots' and pools' JSON (complete move tables), bundled although the default path does not
  show it. Step 3 multiplies new-course content, so lazy loading of new-course units / pools per level must land before
  REL-1 (follow-up for S3.3a / S3.4 owners).
- **REL-1 unlocking (S3.4.c):** REL-1 keeps 05 §3 "Unlocking does not jump". A migrated learner keeps every mapped
  Basic lesson completed, but a lesson that was open before (e.g. `u2l1` → `b03l1`) can sit behind new Basic lessons
  (`b01l2`–`b01l4`, `b02l2`) until they are completed or the J2 test-out is passed; the MU5 notice says so. This is the
  documented exception to the backlog's "nothing locks that was open" (tested in `src/App.rel1.test.tsx`).
- **T15 run on a local Supabase (2026-12-12):** `supabase start` (CLI 2.122.1, Docker, both migrations applied) in a
  scratch project; the app's `createSupabaseBackend` as the new build, the pre-S2.11 `select('data')` /
  `upsert({ user_id, data }, { onConflict: 'user_id' })` calls as the old build. Step 1 PASS (`data_v2` nullable, no
  default); 2 PASS; 3 PASS (old-build update leaves `data_v2` byte-identical, `data` changes); 4 PASS (old-build insert
  → `data_v2` null, new build fills it); 5 PASS (B cannot select, update, upsert, insert or delete A's row: 0 rows or
  403 `42501`; anon key → 401, no rows, as the migration revokes `anon`); 6 PASS (column dropped: select `42703`
  "column progress.data_v2 does not exist", upsert `PGRST204` "Could not find the 'data_v2' column of 'progress' in
  the schema cache", both recognised by `isMissingColumnError`; pull/push fall back, `data` still updates).
- **Migration on the real project (2026-12-12):** the owner ran `20261023000000_progress_data_v2.sql` in the SQL editor
  of the live project. With T15 steps 1–6 passed on the local stack above, the `data_v2` owner action is closed.
- **Owner action (before any deploy that writes `data_v2`):** apply migration `20261023000000_progress_data_v2.sql`
  on the real Supabase project and pass T15 steps 3–5 (procedure in CLAUDE.md, "Account login and sync").
- None blocking. Owner decisions needed before release (not before implementation): licence of code and content
  (07 S07-U2), historical annotated games allowed? (S07-U1), human review sample before release? (S07-U4), and a
  real-Supabase check that old builds leave `data_v2` untouched (05 MU2 / 04 R5, test T15) before any deploy that
  writes it. Open for S1.4 reconciliation: perpetual-chase adjudication (03 vs 04), opponent profile names,
  mastery merge rule, notation ownership, content volume (reviewer estimate ~160 lessons, 1,000–1,600 practice
  items) vs batch sizing.

## Next actions

1. S3.1–S2.17 (pilot), S2.18, S2.19, S2.20, S2.gate; then merge the phase branch into `main` and push (D7).
