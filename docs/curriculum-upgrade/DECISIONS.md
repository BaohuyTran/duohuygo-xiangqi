# Curriculum upgrade — decisions

Newest last. Each entry: date, decision, reason, alternatives considered. Proposals that are not yet decided
live in the design documents, marked "unresolved".

## D1 — 2026-10-22 — Work on the phase branch, not `main`

- **Decision:** All work of this phase goes to `claude/pensive-albattani-i4h0ji`; nothing is merged into `main`
  or deployed during the phase.
- **Reason:** `PLAN.md` "Delivery boundary" forbids merging into the default branch, publishing or deploying
  without separate authorization, and every push to `main` deploys to GitHub Pages. The first phase's
  "work directly on main" rule (`docs/DRIVER.md`) is therefore suspended for this phase only.
- **Alternatives:** per-item feature branches (more merge overhead, no benefit with one integrator).

## D2 — 2026-10-22 — Driver procedure cloned and adapted

- **Decision:** `docs/curriculum-upgrade/DRIVER.md` is the procedure for this phase: backlog items instead of
  PLAN tasks, continuous execution across steps, state in STATUS/DECISIONS/BACKLOG, an extra independent
  `content-reviewer` agent. The agent role files accept a `Base:` ref (`HEAD` in this phase) instead of `main`.
- **Reason:** the phase PLAN.md requires autonomous progression, persistent state and independent chess and
  pedagogy review, which the first-phase driver did not provide.

## D3 — 2026-10-23 — Step 1 design adopted (PD-01 … PD-44)

- **Decision:** The proposed decisions in [design/06-backlog.md §7](./design/06-backlog.md) are adopted as the
  working design, **except** the five that need the owner (below). The table there is the single record of their
  wording and source; this entry adopts them without copying them.
- **Highlights:** three separate progress states with provenance (PD-01); jump-ahead ≥ 90/100 exact with per-strand
  minimums and first attempt only (PD-02); in-repo search in a Web Worker, no engine binary shipped (PD-10); strategic
  acceptance by reviewed move tables + objective predicates + safety guard, never by equality with an engine's first
  choice (PD-14); legacy completion derived at read time, never mastery or applied (PD-20); new evidence in a
  separate key and `data_v2` column (PD-21); release one level at a time, REL-1 … REL-5 (PD-24); `safe-sparring(2)`
  used beyond 04's "early Basic practice only" — 03 overrides 04 (PD-17); a level entry gate for new levels that
  reverses the phase-1 "every track open" rule (PD-35, flagged to the owner in S4.6).
- **Reason:** independent reviewer and content-reviewer approval of the full design set (STATUS.md, 2026-10-23).
- **Pending owner decisions (not blocking implementation):** PD-12 GPL engine in the app (only if the pilot shows the
  in-repo search is insufficient); PD-18 licence of code and content; PD-30 historical annotated games (course games
  only until then); PD-42 any scope reduction beyond 06 §5.1; PD-44 human review sample before any deploy.
  Owner **action** before any deploy that writes `data_v2`: test T15 on a real Supabase project (PD-21).

## D4 — 2026-10-23 — Backlog lives in the design document

- **Decision:** Step 2–4 item definitions stay in `design/06-backlog.md` §4–§6; `BACKLOG.md` tracks their status only.
- **Reason:** PLAN.md asks to avoid competing sources of truth; copying ~500 lines would create two.

## D5 — 2026-10-23 — Small schema choices from S2.1

- Extra-practice pool item ids are `<unitId>-pNN`; the tactic/quiet field is named `nature`.
- New-course `learn` cards need only id, version, status, source and side; strand, nature, critical and
  misconceptions are required on practice items (07 §5.1 read as "answered items").
- Black `win-material` combinations are refused by the validator until S2.3 makes the material judge colour-neutral.
- `u8l4` is a retired id too (07 §8's "u1l1–u15l3" shorthand missed it).
- **Add the placement rule "at most one own Soldier per file before it crosses the river"** (content-reviewer, S2.1):
  it catches `u13l2#4` (two unpromoted Black Soldiers on file a), making 13 legacy POS positions. Owner: S2.3
  (next item touching `legality.ts`/`validate.ts` placement) — update 05 §9 command 3, 07 §6 and the POS list.

## D6 — 2026-10-23 — Interpretations of 03 §5.3 in the analysis layer (S2.4)

- i01 keeps Basic's missed-gain rule (free captures only, with the S conditions); forks and pins start in i02.
- A forced-mate loss that every move allows is not penalised as an allowed loss ("an unavoidable loss is not
  penalised"); a mate loss with a non-mating alternative is a serious allowed loss (`mate: true`).
- "Threat at the end" (R5) counts a learner who is in check as facing a threat; a move that gives check is still not a
  quiet threat (02 a06).
- A piece en prise is reported but does not decide `safe`; the guard is defined by (h, k, T) only.
- "Open file" means no pieces in front (Xiangqi usage); the soldier-based notion is `soldierFileStatus`, not used as
  "open file".
- Evaluation weights (`DEFAULT_WEIGHTS`) and `palacePressure` (counts piece–point pairs, unlike the 04 Appendix A.4
  prototype) are unvalidated until S2.18; the prototype's "undefended" check never saw defenders, so `pressing`
  choices may differ from 04's measurements.

## D7 — 2026-10-23 — Owner: stop after step 2 and push it to `main`

- **Decision (owner, in chat):** "Stop when finish step 2 and push all in to main." This overrides D1 and PLAN.md's
  delivery boundary for the step 2 result only: when S2.gate passes, the phase branch is merged into `main` and pushed
  (which deploys to GitHub Pages), and the run stops there; steps 3–4 are not started in this run.
- **Pre-condition to confirm with the owner before the push:** the deployed build syncs `data_v2` when the Supabase
  variables are set (they are, on the `github-pages` environment). Without migration `20261023000000_progress_data_v2.sql`
  on the real project, signed-in learners see a sync error (v1 progress still syncs). CLAUDE.md's T15 rule says not
  to deploy a build that writes `data_v2` before the migration and T15 steps 3–5.
- **Owner answer (2026-10-23):** "Ignore those error, no real user in app for now. Just make sure everything in step 2
  is ready in main branch." The push to `main` at S2.gate does not wait for the `data_v2` migration / T15; until the
  migration runs, signed-in testers may see a sync error (v1 data still syncs). T15 stays an owner action before real
  users.

## D8 — 2026-10-24 — Training-ruleset interpretations in `src/play` (S2.9)

- The repetition cycle is the moves between the **last two** occurrences of the position key; a quiet move before the
  repeated sequence does not excuse a perpetual check.
- The learner may create a third occurrence when the opponent checked perpetually in that cycle
  (`opponent-perpetual-check`), so the victim of perpetual check can claim the win; this widens 03 §5.5 in line with
  its rule (1) and AXF (now written into 03 §8.3). Otherwise the refusal stays, also when an alternative could not be
  checked.
- Partners avoid any third occurrence unless every alternative loses ≥ 2 (measured against the best repeating move by
  the partner's own scores); they also avoid one that would make them win by the learner's perpetual check (favours the
  learner; a learner's perpetual check is punished only through the learner's own third occurrence).
- Any not-checked partner request except a cancel (incl. node-limit) triggers the flagged d = 1 move and voids the run.
- Material rule with the leader to move: the leader wins only if some leader move avoids a forced mate in 2.
- Best-defence ranks a game-ending move first, then an escape from mate within k, then the longest resistance.
- Learner-facing term for perpetual check: "chiếu mãi" (add to the glossary when the `play.*` texts are added, S2.12).

## D9 — 2026-10-24 — Runtime budgets from the S2.6 bench (proxy, phones unmeasured)

Source: `docs/curriculum-upgrade/measurements.md` §3 (headless Chromium throttled 1×/4×/6×; not a phone).
- Node caps stay 20,000 per search / 50,000 per request / `SYNC_BUDGET` 1,500; safety net stays 5 s (worst pressing(2)
  move 2.07 s at 6×).
- Post-game signals stay at h = 2 (mean 247 ms per learner move at 6×); h = 3 not adopted for the pilot (≈ 4× cost and
  1/15 moves not checked at default caps) — revisit at S2.20 with phone data.
- Compute does not limit task lengths; compute each move's signals during the game in the Worker.
- Resist mode k = d = 2 everywhere, k = 3 nowhere; forcing-attack(3) only at ≤ 12 pieces (timed on legacy endgames;
  S2.12 records per-task cost on pilot positions); no depth-3 partners on a full board.
- Owner action: real-device runs (≥ 1 Android, ≥ 1 iOS) per measurements.md §5; until then "phones unmeasured" (04 R6).

## D10 — 2026-10-24 — Owner: weekly token budget checkpoint (option 1)

- Context: ~65% of the owner's weekly token allowance used; the rest of step 2 was estimated at ~9–11M tokens.
- **Decision (owner):** finish S2.12 and S2.13 this week, then pause; continue S2.14–S2.20 and S2.gate next week without
  trimming scope. The merge to `main` (D7) happens only when step 2 is complete. From now on no separate tester agent
  (the driver runs lint, build, tests and ui:check), one code reviewer, and a content-reviewer only for chess content,
  chess logic or assessment correctness; review fixes are rechecked, not re-reviewed in full.

## D11 — 2026-10-30 — Practical-task interpretations (S2.12)

- Material for R0, the R4 lead and the R5 deficit is the static count of the final board; only the full-game stop
  rule uses the quiescence-resolved count (03 §5.5). Alternative (quiescence everywhere) left open for S2.18.
- R5 holding predicate: `when: 'end'` or `'any-move'` (after any single learner move, for counterplay).
- F5 keeps R1, R2, R3 and R6, rescaled to 100; opening tasks must keep R6 under F5 and no task may score R1 alone.
- `forcing-attack` stays at k = 2 in convert tasks (03 allows 3 at ≤ 12 pieces, does not require it).
- The pass is decided on the unrounded score; shown and stored scores are rounded down to one decimal.
- A line-share fact that cannot be checked before the window fills voids the run (`fact-not-checked`).
- 03 §5.7 failure rates are measured over runs that were not voided; voided runs are reported separately.
- A review mark that is not a turning point scores 0 for the better move; the reflection is not scored. Reviews
  must list every move among the top 3 by deduction, ties at the cut-off included.
- Reset progress also clears practical games in progress (`play.inProgress.v1`).

## D12 — 2026-10-30 — Assessment-engine interpretations (S2.13)

- Placement applied grants are stored under the unit task (`applied['b10-g1']`, `equivalentOf: 'pb-g1'`, 03 §7.4).
- Check / warm-up / placement summaries are `form: true` entries of the local attempt log (retake rules are local).
- A J1/J2 attempt counts toward the daily limit at Start; "could not be assessed" releases it.
- Voids: a voided critical item, a strand losing more than floor(n/4) items (any in a strand < 4), or a check whose
  scorable items break 03 §4.1 coverage → "could not be assessed" / `incomplete`, never a pass (no replacement items).
- A check quit after a non-voided wrong answer counts as failed for the retake rule.
- Retakes of checks, placement and exams allow at most half exposed items (placement/exam: extension of 03 §7.4).
- Defaults: new-course tracks use J2 only when pools can build a form (else today's jump test); the unit check is
  offered whenever a form can be built; exams show when the level has an exam pool and all lessons are completed.
- Not modelled: the F2b unscored `xb` game path (every play task must reach 75 — stricter than 03).
- `xb` needs one game per colour under both regimes. The uniqueness corpus exempts `task: game` play items.
- MU4 counts stored grants only; a placement-completed lesson replayed gets replay XP. Warm-up items are marked exposed.
- Remediation practice runs without hearts (cost 0, available at 0 hearts).

## D13 — 2026-11-01 — Pilot P1 rulings (S2.14, content-reviewer)

- The pilot runs in **REL-P** from S2.14 on (06 §3 "Migration"); the deployed default path stays legacy-only.
- **03 §5.7 item 3 for R6-gated tasks:** narrow positions are not required when the task scores line share, every
  counted tree node is selective (0 < credited ≤ 1/3), N2 fails ≥ 80 %, the partner searches beyond h and the reference
  run reaches L counted moves; `verify-practical` then reports item 3 "N/A (R6 gate)" (`src/assessment/narrow-ruling.ts`).
  Reason: an opening from the start position has no narrow positions; 03 §5.2 remedy (2) says the gate guarantees the
  N2 failure rate. Alternative (require narrow positions) would make every opening task practice-only.
- **`b09-g1` is Red only** (deviation from 06 §3.1 seeded colour, for S2.20): the play format has a fixed `side`, and
  remedy (2) makes the task tree-specific; "either colour" is b09l4's outcome.
- **`b09-g1` remedy order** (03 §5.2): R2 + R1 and R2 + R0 + R1 failed §5.7 (see STATUS 2026-11-01); remedy (2) passes.
- Lesson items may carry the unit task id `<unit>-g<k>` on `play` / `review` items only (02 §3.3).

## D14 — 2026-11-02 — §5.7 item 3 ruling D and i08 rulings (S2.15, content-reviewer)

- **Ruling D (amends D13):** for an R6-gated task under F5 or F2b, the condition "the partner searches beyond h" is
  dropped when the level's h ≥ the partner depth, provided every other D13 condition holds, N2's voided runs are ≤ 1/5
  of N2 runs (else the failure rate is not evidence and item 3 stays required), every scored tree node is selective,
  and the task text discloses that the continuation partner adds no pressure beyond the guard (`i08-g1.p`).
  Implemented as `'n/a-D'` in `src/assessment/narrow-ruling.ts`. Scope: i08-g1, i09-g1, i11-g*, e08-g*, m06-g1 and the
  F5 tasks of `xi` / `xe` / `xm` / `pi-g*`. Reason: 03 §5.2 F5 itself prescribes safe-sparring(2) above Basic; the
  scripted line and the gated line share carry the opening evidence. Alternative (deeper partner) rejected: depth 3
  does not fit the 04 budget on full boards and `pressing` is unvalidated (S2.18).
- **Ruling E:** Pháo đầu / Central Cannon (C2=5), Bình phong mã / Screen Horses, Thuận pháo / Same-direction (C8=5),
  Nghịch pháo / Opposite-direction (C2=5 for Black) and their main lines are correct as taught.
- Standard plans (C8=7 Five-Seven Cannons, R2+6 river-crossing Chariot) are accepted `sound` wherever they lose < 1.

## D15 — 2026-11-10 — S2.16 rulings (content-reviewer) and placement records

- **Ruling F (§5.7 item 3 for R3/R4 tasks):** narrow positions are not required when the objective predicate is necessary
  to pass (maximum score without it below the pass mark, R3 counted at 20 and R4 at 70 when unmet), the reference path
  has ≥ 3 learner tree nodes, every tree node credits ≤ 1/3 of the guard-passing moves, and items 4 and 6 hold (a
  genuinely different second plan passes). `narrowRulingF` in `src/assessment/narrow-ruling.ts`.
- **Ruling G (realism):** positions must come from plausible play where the poor piece arose naturally; relocating a piece
  onto a legal but unnatural point does not meet 03-curriculum-production "realistic". Feedback names the piece, route and
  the opponent's key reply. Every move gaining ≥ T at d2 or d4 is accepted (pilot test).
- Placement review records live in `reviews/<pool>.json` (`pb`, `pi`, `pa`, `pe`; ids `<pool>-NN`, `<pool>-gN`).
- Pool `decision` / `line` items carry no predicate objective (the field is the lesson id); pool lines may not hand over.
- New-course units are validated per unit in parallel shards with a per-run memo of computed move classes (no check
  dropped; cross-unit id uniqueness and track order are tested separately).

## D16 — 2026-11-11 — `pressing` not validated; partner regime stays `fallback` (S2.18)

- **Decision:** `PARTNER_REGIME` stays `fallback`; fallback F of 03 §5.2 applies to every practical task and exam; the
  reachability table holds (`levelReachable`, all pilot tasks pass §5.7 in their F form). Evidence: measurements.md §6,
  docs/curriculum-upgrade/pressing-sample.md (content-reviewer: 48 / 10 / 2 of 60 plausible / dubious / implausible).
- **Reasons (each sufficient):** 3 of 4 pilot tasks fail §5.7 in the main form; `pressing` loses by its own perpetual
  check (`repetitionFilter` only checks third occurrences its own move creates), so a learner could hold for free;
  node-limit safety nets would void runs; worst-case time per move exceeds the 5 s safety net at the 6× proxy.
- **Re-validation checklist (future item):** fix the partner's perpetual-check handling (policy logic, not weights);
  give `b09-g1` `safe-sparring` in both regimes (03 §5.2; its `task: 'opening'` maps to `pressing` in `main`); make
  a03-g1's reference lines and objective survive the main form's 4th move; re-run i08-g1 item 3 and a07-g1 item 2;
  measure phone cost; de-duplicate the sample and include positions where palace pressure decides the move.

## D17 — 2026-11-11 — Pilot review decisions (S2.20) and owner decisions O1, O2

- Decisions with evidence in `docs/curriculum-upgrade/pilot/review.md` §2: UA1 (no "needs review" badge; a failed
  warm-up only suggests lessons), UA2 (one J2 attempt per target per day), UA6 (§5.7 rates and narrow-position count
  unchanged; rulings A/D/F written into 03 §5.7), UA7 (80 learner moves / 30 without a capture; games resume across
  sessions), U3 (linear unlock), U5 (no ICCS setting for learners), U6 (task lengths per fallback form), U8 reduction (1)
  adopted (5 non-learn items per lesson Basic–Advanced, 4 Expert/Master) and (2) not adopted (check pools stay 16),
  MU1 ("More practice" on the unit panel). Tightenings: release §5.7 records use ≥ 20 seeds; N1 and N2 voids ≤ 1/5.
- **O1 (owner, 2026-11-11):** placement pools ≥ 6 items per unit (pb 60, pi 66, pa 60, pe 54 = 240); J2 is assembled
  from unexposed placement items first, then an unexposed check-pool top-up only as needed; exposed fill-ins only from
  placement items; otherwise J2 is unavailable (a published level never falls back to the old jump test).
  Consequences accepted: a failed J2 leaves 2 (then 1) unit-check attempts instead of 3; placement mastery partly rests
  on check items (departure from 03 §12 decision 3). Code: new item S3.3a before REL-1. The owner was shown the
  consequences; the "no old jump test fallback" last-resort rule follows from the independence requirement.
- **O2 (owner, 2026-11-11):** sustained play above Basic stays short under fallback F (tree-bounded tasks of 4–8 learner
  moves); accepted and disclosed (task disclosures, grant provenance, 03 §11, Step 4 S4.6/S4.7). No `pressing`
  re-validation item in step 3.

## D18 — 2026-12-11 — The Basic exam pool `xb` is fixed (S3.4.b)

- Each slot of `xb` holds exactly its `count` (2 games, 2 hold tasks, 1 review), so every attempt, retakes included, replays the
  same 5 tasks, all of them exposed after the first attempt. This departs from "retakes allow at most half exposed items"
  (03 §6): the half-exposed rule does not hold for `xb`.
- Reason: every spare task needs its own §5.7 run (20 seeds) and a content review, and the games are seeded and vary
  anyway (the partner and the learner's own moves change every run). Spare tasks per slot are a follow-up item.

## D19 — 2026-12-23 — Unit i06: old rows, name, critical items, prompts, exchanges (S3.6.b)

The owner asked the implementer to decide the six open questions of `i06-plan.md` §12. The independent content review checks the result.

1. **Old rows (05 §4).** `u8l1#3` moves to `i06l3` (it is a Chariot and Horse mate). `u8l3#3` and `#4` move to the unit pool (`i06-p01`, `i06-p02`), because
   the Horse plays no part in them. Positions and lines stay (T2). The planned `LEGACY_MAP` targets `u8l1`–`u8l4` → `i06l1`–`i06l4` still hold.
2. **Name.** "Trough Horse" / "Ngọa tào mã" (glossary proposal of S2.3) replaces the "Ngọa tào Horse" of design 02. It names a needed Horse on the point beside
   the palace, one rank in front of the back rank (c8 / g8, c1 / g1). A mate by a Horse one rank lower gets no name: its text says what the pieces do.
3. **Critical items.** All ten defending items of `i06-check` are `critical`, not only the four of `i06l5`. 03 §4.1 counts "escaping mate in one" as safety-critical, and
   `i02`, `i03` and `i05` do the same. Consequence: one wrong defence means "not mastered yet", also at 80 points or more. Lesson items stay non-critical.
4. **Prompts.** In the check pool, the transfer items and all G0 decisions the prompt does not say that there is a mate or a threat (03 §4.2): `a03.n.<side>` and
   `i01.n.c.<side>`. This is stricter than `i05`. A G0 mate inside a lesson states its goal, as in `i03`–`i05`.
5. **Remediation.** The default of 03 §4.4, no code change. A failed defending item brings the G1 / G0 items of its objective's lesson, and the tag `i06.m2` adds the
   card `i06l5-02`.
6. **Even exchanges** are right answers when they stop the mate, because 02 teaches "the interposition or exchange that holds". Gains are counted from the position before the
   move. `i04` and `i05` counted from the position after it, so there an even exchange is `dubious`. Their approved tables stay as they are.

The independent chess review agreed with the six decisions and led to three more:

7. **A longer look at the defences.** The verdicts of a defence table must still hold at 8 plies: every accepted move is less than 2 points down there, and every refused move
   without a mate is still worse (an `error` loses at least 1 point, a `dubious` move at least half a point, and both at least 2 when an accepted move is down as well). The rule of 6 plies let two positions through: in one an accepted move lost
   an Elephant at ply 8, in the other two refused moves were level again. Both were replaced. A slow loss of 1 point stays possible, so the shared feedback says only that no
   material is lost right away.
8. **`i06.m3`, "any quiet preparing move is enough"**, is an addition to the two misconceptions of design 02, as `i05.m3` was in i05. In the three contrast choices the right move was the only one without a check, so it could be
   found without looking at the board. One wrong option is now a quiet move that the opponent can answer, and the texts say that no reply helps after the right one.
9. **No slower mate as a wrong answer.** The check pool and the transfer items ask for "the best move" and state no number of moves. There, and in the contrast choices, a wrong first move
   must fail: some reply leaves no forced mate within four more moves. The first quiet option of `i06l2-06` was a forced mate in four, and so was the tempting check of the first
   `i06-c04`; both were replaced. Where the prompt states "mate in two", a slower mate stays wrong, and `combination.wrong.mate` says why. The older units were not checked for this.

A reservation of the review on no. 5 is kept as a note: a failed defence in the objectives `i06l1`–`i06l4` brings mostly attacking practice, and the card `i06l5-02` only when the
wrong move moved the General. A finer rule would change the remediation of every unit.

Two consequences for texts and cards:

- **`combination.wrong.mate`** and its `.neutral` twin told every learner to "look for checks first". That contradicts `i06.m1` and was wrong for 42 stored mates of older units,
  whose right first move gives no check. It also told a learner who had won by stalemate that the General escapes. The new wording is true for checks, captures, quiet moves and
  other wins.
- The four pattern cards mark the pieces the finished mate needs (02 i06, "with highlights"). `move` and `combination` items have no highlight field.

## D20 — 2026-12-23 — Unit i07: old rows, threat arrow, `i07.m3`, critical items, settling checks (S3.6.c)

The implementer decided these points while building the unit. The independent content review checks the result. The item tables are in `i07-plan.md`.

1. **Old rows (05 §4).** `u9l3` and `u11l3` ask only whether the mate is stopped. Under the rule of the course (a defence also keeps the material) every stored answer loses, and no other
   move of these positions is better. `i07l1` keeps both cards at their positions and one exercise of each lesson with a repair: `u9l3#5` (a Red Soldier added on d5) and `u11l3#1` (a Chariot
   in place of the Horse on f3, an Elephant moved). `u9l3#1`–`#4` and `u11l3#2` are not used. T2 holds, and the planned `LEGACY_MAP` targets do not change. For a07: `u11l3#3` and `#4` run into a mate in three, so
   its pool cannot take them as they are.
2. **Threat arrow.** 02 asks for "`move` (`defend`) with the threat shown as an arrow". The new optional field `threat` (`ExerciseMeta`) is a move of the opponent. The board draws it as an arrow and a line under the prompt
   names it in the learner's notation, also for screen readers. Both show until the learner moves, and again for a retry. The validator allows it on cards and on `move`, `decision` and `combination` items at G2 only. From G1 on the learner has to
   find the threat, because that is the first step of every defence.
3. **`i07.m3`, "any trade helps the defender"**, is an addition to the two misconceptions of 02. `i07l2` teaches the exchange of the attacker, so it also needs exchanges that lose.
4. **Critical items.** Only the 12 check items with a threatened mate in one are `critical` (03 §4.1: "escaping mate in one"). In `i06` all ten defending items are critical, also those against a mate in two. There they are
   part of a mixed unit. Here 15 of 16 items defend, and with all of them critical the 80-point rule would mean nothing.
5. **An accepted check has to settle the matter.** A check postpones every threat, so the rule of `i06` can accept a check although only further checks hold the position, and perpetual check loses. After every reply the learner
   must have a move without check that keeps what the check kept, or a forced mate within two. The older units were scanned with this rule (44 decisions and 6 `defend` items of `i02`–`i06`, 18 accepted checks). Only the check of
   `i02l3-06` (`e0-d2`) is outside it, and nothing needs to change there: in one line Black gives back one point of a lead of ten, and every other move is worse.
6. **Explanations of decisions.** The decisions of the lessons and of the unit pool have an `explanation` with the moves of their position (16 items). In `i05` and `i06` they had only the reason of the played row. The decisions of the check pool have
   none, because assessments show no authored feedback.
7. **No slower mate.** The three faster attacks (`combination`, mate in two while the opponent threatens mate in one) have no other first move that forces mate within five moves, also where the prompt states the number of moves (stricter than D19 no. 9).
8. **The last position of the task.** `i07-g1` ends with a counter-threat, as `a07-g1` does. Its last tree node uses the holding predicate as objective. A sound move without a threat is `dubious` there, and `R5` alone cannot reach the pass mark without
   the threat.
9. **Shared code.** The defence rule, the longer look and the reasons moved from `pilot-i06-defence.test.ts` to `i06-test-lib.ts`, so both units are proven with the same functions. The assertions of `i06` did not change.
10. **Ten plies.** The rule of `i06` looks six plies ahead and checks the verdicts at eight. The content review found accepted defences of `i07` that lose material at nine or ten plies, although their feedback says that nothing is lost.
   So the 90 accepted moves listed in i07-plan.md §7 are also searched ten plies deep: a move may lose one Soldier at most, and nothing where a text says so. (The three faster attacks are proved to the mate, and two cards show old positions that are lost.) Four positions were replaced. The check is a command (`scripts/generate-i07.ts deep`), not a test,
   because it takes about 18 minutes of CPU.

## D21 — 2026-12-24 — Unit i08: graded prompts, plan moves, 8 plies, the pilot task (S3.7.a)

The implementer decided these points while building the unit. The independent content review checks the result. The item tables are in `i08-plan.md`.

1. **The prompt says what is graded.** Most opening positions have many safe moves. A prompt such as "play a good move" would mark safe Elephant or Cannon moves wrong without a reason. So the G0 and check prompts name the kind of move
   (bring out a Horse or a Chariot; give a Horse more room; give the Chariot of the second rank more room). They name no danger and no single move. This departs from 03 §4.2 rule 1 (a neutral check prompt), and the lines of the check pool use the same prompt. The test `missing` proves the other side: every safe move that does
   what the prompt asks, and every known plan (no. 2) that holds, is accepted. Only a Horse on the edge is not, and its reason says why. At most a third of the moves that are no errors are accepted (in `i08l4-08`, where any safe move is right, a third of the legal moves).
2. **Known plans.** D14 accepts C8=7 and R2+6 as `sound`. i08 adds R2+4 and the Soldier steps P7+1 and P3+1 where the prompt allows other plans and they keep the balance.
3. **"C5+4" is right in four items.** 02 asks when the early capture is *not* worth it. A learner who only ever sees it refused would learn a rule, not the reason. So `i08l1-06`, `i08l1-08`, `i08-c03` and `i08-c04` show the
   position in which no Horse can take back.
4. **Only a loss that lasts makes a move wrong.** The tables look at 4 and 6 plies first. A wanted move or a known plan that is a Soldier down there, but has it back by the eighth ply, is accepted; the tests list these moves (`BACK`). A move that is
   still a Soldier down after 8 plies is refused; if nothing is taken at once, its reason is `later`, and the test proves it with Black's reply (`LATE`). Every accepted move is searched 8 plies deep (`scripts/generate-i08.ts deep`).
5. **Near duplicates.** Opening positions differ by a move or two. As in b09, the strict rule ("one piece moved") applies inside the check pool, and the exact rule applies against all other items.
6. **The pilot task is unchanged.** A scan with the 6-ply rule found five accepted moves of `i08-g1` that lose a Soldier within 6 plies (they were approved with the shorter rule of S2.15): after `h7-e7` `g3-g4`; after `b7-e7` `c3-c4`; after `h7-e7 b0-c2 h9-g7`
   `a0-a1` and `a0-a2`; after `h7-e7 b0-c2 h9-g7 h0-g2 b9-c7 a0-a1 i9-h9` `c3-c4`. Changing them alters an approved and measured task (new version, §5.7 again, new review), so this is a follow-up before S3.8, together with the older tables listed in STATUS.

## D22 — 2026-12-24 — Unit i09: the wanted kind of move, the standard second Horse, the task limit (S3.7.b)

The implementer decided these points while building the unit. The independent content review checks the result. The item tables are in `i09-plan.md`.

1. **One job per prompt.** As in D21 no. 1, the prompt says what is graded, here even more narrowly: "bring out your second Horse", "bring an Elephant to the centre", "advance a Horse". Every safe move that does this job is accepted (the test `missing` proves it), other safe moves
   are `dubious`. Only `i09-c04` (a capture that wins), `i09-c11` and `i09-c15` (any safe move) have a neutral prompt. No prompt names a danger.
2. **The standard second Horse is accepted in the task.** The rule of D21 no. 4 (a loss that lasts 8 plies makes a move wrong) would refuse H2+3 at three nodes of `i09-g1`, because Red can play C8=7 and take the Soldier in front of that Horse with C7+4. H2+3 is the normal move order of
   the Screen Horses, the lessons show the resulting position, and Red spends three Cannon moves on one Soldier. So the task accepts it (`STANDARD` in `i09-proofs.ts`). In `i09l4-04` the Cannon already stands on file 7 and takes the Soldier at once: there the item
   asks for the edge Horse.
3. **A third misconception.** 02 i09 lists `i09.m1` and `i09.m2`. Most wrong moves of this unit show neither of them: they are normal moves (R1=2, H7+6, H2+3) that this set-up of Red punishes. They are tagged `i09.m3`: "a move that is normal in one line is good against every set-up of Red". Its card is `i09l4-01`.
4. **The task has 10 moves, not 8.** The line share counts 6 moves at which the choice is selective. With a limit of 8, 6 of 20 runs of the naive learner N2 ended with fewer than 6 counted moves and were void; ruling D allows a fifth. With 10 moves the learner has
   four moves to spare. The §5.7 result is in `i09-plan.md` §4.
5. **An even exchange that the guard refuses.** In `i09-c10` the capture C9+4 fails the guard at 2 plies, so its class must be `error`, but Black wins the piece back. Its reason therefore says that it is an exchange that does not do the job, not that it loses.
6. **Shared start positions.** Three items start from common opening positions that an older item also uses (`i09-plan.md` §1). Their tasks differ, and no position of a check pool is repeated.
7. **Accepted means safe for 8 plies.** The first version accepted a move that held at 4 and 6 plies. A longer search found 15 accepted moves that lose a Soldier by the eighth ply. The rule now asks for 8 plies (`rowOf` in `scripts/i09-items.ts`), such moves are errors with the reason `later`, and
   some items got a new position in which the natural answers hold. The three standard moves of no. 2 are the only exception.

## D23 — 2026-12-25 — Unit i10: exact endgame tables, wins without check, marked points (S3.7.c)

The implementer decided these points while building the unit. The independent content review checks the result. The item tables are in `i10-plan.md`.

1. **Exact results instead of a search depth.** 02 i10 wants every win verified by the forced-win search for that exact position. Such a search can prove a win. It cannot prove that a move gives the win away, because a deeper search might still find one. The endgames of this unit have at most
   five pieces, so `endgame-table.ts` lists every position that can arise (12 sets of pieces, 1,208,558 positions) and gives the exact result of every move. `generate-i10.ts prove` checks each of these results against the results after its moves. The validator still runs the engine's
   forced-win search on every combination. The texts say "the win can no longer be forced", never "draw", and none states general theory (02 i10 allows it only with a cited source).
2. **What is right and what costs a heart.** Right is the fastest win or, where the prompt limits the points of the enemy General, every winning move that does so. For the side that holds, every move after which nobody can force a win is right. In a lesson table a slower win is `dubious` (no
   heart, try again). The tables of the check pool have no such move: there every other move gives the win away or loses. 02 i10 plans to grade the independent decisions by a predicate ("the enemy General's legal moves fall") and the guard. As built,
   three decisions use the predicate together with the exact result: the guided `i10l4-03` and `i10l4-04` and the independent `i10l4-07`. A right move there leaves the General at most the number of points the prompt names and keeps the win. The others are graded by the exact result alone, which is stricter
   than the guard.
3. **A win without check.** Most games of this unit end because the opponent has no legal move and is not in check. That wins in Xiangqi, but `combination` knew only checkmate. The new optional field `ending: "stalemate"` says that the stored line ends this way, and the validator then requires
   exactly this end. Items without the field keep the old rule. Such an item answers a wrong move with "win" instead of "checkmate" (`combination.wrong.win`).
4. **Marked points.** 02 i10 asks for guided combinations "with the General's flight points marked". The new optional field `flightPoints: true` marks them on every position the item shows. A line under the prompt gives their number or says that there is none. It is help, so the validator allows it
   only on G2 items of the types `combination` and `decision`. The colour of the last move never covers a marked point.
5. **A third misconception.** 02 i10 lists `i10.m1` and `i10.m2`. Some wrong moves show neither: the Soldier steps forward too early. They are tagged `i10.m3`, "the Soldier should always go forward". Its card is `i10l2-02`.
6. **The number of moves in the prompt.** 12 of the 18 combinations have first moves that also win, but later. They are wrong answers, so the prompt has to give the number of moves. Every combination of the lessons does, also at G0. For checks 03 §4.2 rule 1 wants a neutral prompt. The pools of i06 and
   i07 follow it, those of i02 to i05 give the number. In `i10-c03` and `i10-c07` no slower win exists before the last move, so their prompt is neutral ("Play the best move"). `i10-c10`, `i10-c11` and `i10-c16` give the number. This is an exception to the rule, recorded here: without the number a learner
   could play a move that wins, be told that it is wrong and not know why. The number names no piece and no idea. The player shows "moves left" above every combination, in checks too, so the neutral prompts of i06, i07 and i10 do not hide the number. That line is older than this unit and is not changed here (STATUS, follow-up 9). The tempting move always gives the win away, except in `i10-c11`, where it takes one move longer.
7. **`i10l3-06` compares four winning moves.** The prompt says that all four win and asks which one wins in two moves. The wrong options are a check (`i10.m2`) and two captures (`b07.m1`) that take longer.
8. **Checks that are right.** In `i10l4-08` and `i10-c14` a check is the only winning move, so that the unit does not teach "never give check" instead of `i10.m2`.
9. **The first F1c task.** `i10-g1` is the first task of this form. Its limit is 12 moves for a win in five. 03 §5.2 asks for a second plan: the two reference lines part at the second move and mate on different files. The §5.7 numbers are in 03 §5.7 and `i10-plan.md` §5.
10. **Feedback of pool options.** The options of a pool choice use the shared reason of their move as feedback. A check never shows it (S2.19 W3).
11. **Holding.** In four items the learner has the weaker side and nothing to win. The card `i10l1-10` explains the job and shows a move that holds and one that loses at once. The decisions `i10l1-09` and `i10l2-07` (G0), `i10-c02` and `i10-c06` ask for it without naming it.
12. **Choices that piece safety alone would solve.** In the first version of `i10-c15` every wrong option lost the Chariot at once. It was replaced after the chess review: now no option loses a piece, and only the points left to the General decide. One of its wrong options is a quiet move that looks like a
   preparation and leaves a way out (`i06.m3`). `i10-c09` and `i10-c12` keep options that lose the Chariot on purpose. They are critical items: the Chariot is attacked, and the learner has to see it before looking for the win.

## D24 — 2026-12-25 — Unit i11: the checklist, targets without a name, one move and the end position, two plans per game (S3.7.d)

The implementer decided these points while building the unit. The independent content review checks the result. The item tables are in `i11-plan.md`.

1. **The checklist is exact.** 02 i11 names three points: Chariots active, Horses out, General safe. A table needs a rule that a test can check, so the unit uses this one: both Chariots have left their corners, both Horses have left the back rank, and the General is covered (an Advisor
   in the middle of the palace or an Elephant in the centre). The card `i11l1-01` teaches exactly these words. They are a rule of thumb for this level, and the texts do not call them a law of the opening.
2. **The learner chooses the target.** 02 i11 asks for decisions with a "target predicate". `attacks` had to name one piece, which would give the target away. It may now leave the piece out and ask for a number of attackers: `{ kind: 'attacks', min: 2, increaseBy: 1 }` means that some enemy piece other than
   the General is attacked by at least two own pieces, one more than before the move. Without a named piece, `min` is required. Predicates with a named piece mean the same as before.
3. **One move and the end of the game.** The practice games score line share (R6) and the plan (R3). R6 judges single moves with `objective`: the move brings out a Chariot or Horse from home, or joins the attack on a target. R3 asks something about the last position: do two own pieces attack one target? One
   predicate cannot say both. The new optional field `plan` holds the predicate for R3. The validator allows it only in a task that scores R3 and R6. Tasks without the field are judged as before.
4. **Marked pieces in a choice.** 02 i11 wants the guided `choice` "with features marked". The new optional field `highlight` marks pieces on the board of a choice. It is help, so only G2 items may have it. A mark has no text, so the prompt or the options name the pieces too (tested).
5. **A third misconception.** 02 i11 lists `i11.m1` and `i11.m2`. Some wrong answers show neither: they go for the most valuable piece, which simply moves away. They are tagged `i11.m3`, "the most valuable piece is the best target". Its card is `i11l2-02`; options of `i11l2-03` and `i11-c05` show it.
6. **What a good target is.** The texts give three signs: few guards or none, it cannot easily get away, and at least two own pieces can aim at it. They do not say that more attackers than guards win the piece. That is often wrong, because the first capture can cost a Cannon for a Soldier. The card `i11l3-01` tells the learner to
   count the guards again when one of them leaves.
7. **The rule of a table** is that of i09 (D22 no. 7): a move is wrong when it is a Soldier or more down after 8 plies, and right when it does what the prompt asks and is not. The prompt names the job ("bring up one more piece, so that two of yours attack the same target") and never a danger. Every safe move that does the job is
   accepted. Accepted moves that are a Soldier down for a few plies and win it back are listed as `BACK` in `i11-proofs.ts`. No lesson item depends on such a move beyond the sixth ply, and in the check pool each of them stands beside another right move that is never down.
8. **Two plans per game.** 03 §5.2 asks for a second plan that also passes. In each game the two reference lines choose different targets with different pieces: in `i11-g1` the central Soldier (left Chariot and both Cannons) or Black's Soldier on file 7 (Red's own Soldier and a Cannon), in `i11-g2` the central Soldier or Red's
   Soldier on file 7. The plans part at the first or second move. Every plan has two different replies of the opponent, so the plan has to survive another move (`i11.m2`).
9. **Weights and limit.** R6 40, R3 35, R1 25, a limit of 8 moves and 6 counted moves (03 §5.7). With these weights a game without two attackers on one target at the end (R3 at most 20 of 100) reaches at most 72 points and fails. The prompt says so: at the end two pieces must attack one enemy piece, and a learner
   who wins the target earlier needs a new one. The plans are complete after six moves. A first version had 10 moves, as in D22 no. 4. In 3 of 80 good runs the target was then gone at the end, so the limit is 8 again. That leaves enough counted moves, because both games start with one Chariot still at home.
   The simulated good player of 03 §5.7 follows the prompt too: after its stored moves it prefers, among the safe moves, those that keep two attackers on a target (`referenceCandidates`). Only tasks with a `plan` are affected. The careless players N1 and N2 are unchanged.
10. **No new material for older units.** The unit reuses no legacy row (02 i11). No position is equal to one of another unit, and no check item is near to any item of the course. Three starts are one piece away from an item of i08 or i09 (`i11-g1`, `i11-g2`, `i11l4-03`); there the other side is to move, or the older item is a card.
11. **Guided and independent lines.** 02 i11 plans `line` items as independent work. The two lines of the lessons are guided (G2), because each is the first place where the learner follows a plan over two moves. The independent lines are `i11-c10` and `i11-c14` in the check pool, and the two games.
