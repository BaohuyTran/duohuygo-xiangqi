# duohuygo-xiangqi

Duolingo-style web app for learning Chinese chess (Xiangqi): lessons and puzzles. Static site only: no backend in this phase.
Must work in desktop and phone browsers and as an installable, offline-capable PWA.

## Planning and automated workflow

- **[docs/PLAN.md](docs/PLAN.md)** lists the tasks (goal, acceptance criteria, status, notes). Tasks 1–3 are done.
- **Autonomous delivery ([docs/AUTONOMY.md](docs/AUTONOMY.md), owner amendment 2026-12-09)**: work on a branch,
  open a PR to `main`; required checks (`protected-paths`, `lint-typecheck`, `unit-tests`, `build-e2e`, commit status
  `ai-review`) gate GitHub auto-merge (squash); the autofix workflow repairs failures (≤ 3 attempts); every merge deploys
  to GitHub Pages and is smoke-tested (rollback on failure). No human PR approval. Never push to `main` directly, never
  bypass a required check, never edit `.github/` or `.claude/` in a routine PR (owner-authorized infra changes only).
  A task is DONE only after merge + deploy + smoke pass, with a delivery report (AUTONOMY.md "Task completion").
- **[docs/DRIVER.md](docs/DRIVER.md)** is the exact procedure for "do the next task": `implementer` →
  `tester` → `reviewer` → fix loop (max 3 attempts) → update PLAN.md → commit, push the branch, open the PR → wait for
  auto-merge, deploy and smoke → delivery report.
- Subagents live in `.claude/agents/` (`implementer`, `tester`, `reviewer`). CI (`.github/workflows/ci.yml`)
  runs the quality gates on pull requests; `ai-review.yml` (policy `.github/review/POLICY.md`), `automerge.yml` and
  `autofix.yml` drive review, merge and repair; on `main`, `deploy.yml` tests, publishes, smoke-tests and rolls back.
- Never change `src/engine` behavior. If you find an engine bug, stop and report it.

## Commands

| Task | Command |
| --- | --- |
| Install deps | `npm install` |
| Dev server (http://localhost:5173) | `npm run dev` |
| Production build (type-check + bundle to `dist/`) | `npm run build` |
| Preview the production build (service worker active) | `npm run preview` |
| Run all tests once | `npm test` |
| Tests in watch mode | `npm run test:watch` |
| Run one test file | `npx vitest run src/engine/pieces.test.ts` |
| Validate lesson + puzzle content only (new-course units in parallel shards `validate-shard-*.test.ts`) | `npx vitest run src/content` |
| Deep lesson proof (slow, ~6 min): every mate-in-4 `firstMoves` list wins and is complete | `npm run content:deep` |
| Regenerate puzzles (dev-time, ~10 min, deterministic) | `npm run puzzles:generate` |
| Lint (oxlint) | `npm run lint` |
| Type-check only | `npm run typecheck` |
| Regenerate placeholder PWA icons | `npm run icons` |
| Phone-width UI smoke check (after `npm run build`; needs Playwright installed globally; also builds + checks the Black fixture page, `-- --no-black` skips it) | `npm run ui:check [-- --width 320 --height 740]` |
| S2.19 preview walkthrough (~6 min; builds the course preview + fixture page, plays every flow at 5 viewports, desktop by keyboard; ports 4199/4198; results in `ui-check-output/preview/results.json`) | `npm run ui:check -- --preview [--viewports …] [--flows course,check,j2,j1] [--parallel 3]` |
| Review-record hashes of a unit (id, version, contentHash) | `npx tsx scripts/review-hash.ts <unitId or unit.json>` |
| Offline PWA + installability check (builds first; `-- --no-build` to skip; Playwright global); also checks the analysis Worker chunk is precached, answers offline, restarts after terminate, main-thread ≤ 50 ms per request | `npm run offline:check` |
| Phone-cost bench (proxy: throttled headless Chromium 1×/4×/6×, real Worker client + src/play partners; type-checks scripts/bench first; Playwright global; `-- --quick`, `-- --rates 1,4`, `-- --serve` for a real phone) | `npm run bench` |
| Verify `line` trees + varied-defence combinations (validator, node selectivity, depth, replies at h + 1, best replies) | `npx tsx scripts/verify-lines.ts [unitId or unit.json …]` (default: all units) or `npx tsx scripts/verify-lines.ts --fixtures` |
| §5.7 checks of practical tasks (reference run, N1/N2 failure rates, narrow positions, resistance, second plan, void rate, resist-mode cost) | `npx tsx scripts/verify-practical.ts [unitId or unit.json …] [--fixtures] [--runs N] [--regime main\|fallback] [--strict]` |
| `pressing` self-play from pilot task positions (dev-time, ~4 min; results in ui-check-output/self-play/, sample in docs/curriculum-upgrade/pressing-sample.md) | `npx tsx scripts/self-play.ts [--seeds N] [--jobs N] [--tasks …] [--weights k=v] [--no-sample]` |
| Propose the complete move table of a `decision` item (dev-time; keeps `authored` rows) | `npx tsx scripts/move-table.ts <unitId or unit.json> <itemId>` or `npx tsx scripts/move-table.ts --fen "<fen>" [--unit b09] [--objective '<json>'] [--guard '{"h":2}']` |

`npm run build`, `npm test` and `npm run lint` must pass before committing.

## Stack

Vite + React + TypeScript, Tailwind CSS v4 (via `@tailwindcss/vite`, no config file), Vitest,
vite-plugin-pwa (manifest + Workbox service worker, `registerType: 'autoUpdate'`), oxlint.
`base: './'` in `vite.config.ts` so the build can be served from any sub-path on static hosting.

## Folder structure

```
.
├── CLAUDE.md
├── docs/
│   ├── PLAN.md             # Task list with acceptance criteria and status
│   └── DRIVER.md           # "Do the next task" procedure for the main session
├── .claude/agents/         # implementer, tester, reviewer subagents
├── .github/workflows/      # ci.yml: npm ci + build + test on PRs · deploy.yml: GitHub Pages on push to main
├── .env.example            # Placeholder Supabase variables (copy to .env.local; never commit real keys)
├── supabase/
│   └── migrations/         # SQL: `progress` table (one JSON row per user) + Row Level Security; 20261023000000 adds `data_v2`
├── index.html              # HTML shell, PWA meta tags
├── vite.config.ts          # Vite, Tailwind, PWA manifest, Vitest config
├── public/                 # Static assets copied as-is (favicon, PWA icons)
│   └── icons/              # Placeholder PNG icons (generated by scripts/generate-icons.mjs)
├── scripts/
│   ├── generate-icons.mjs  # Dependency-free placeholder icon generator
│   ├── generate-i02.ts     # Dev-time seed search of the i02 fork / pin / defence patterns (S3.5.b; uses src/content/i02-patterns.ts)
│   ├── generate-i03.ts     # Dev-time search for discoveries, double checks and battery defences (S3.5.c); `defences` prints the stored battery defences
│   ├── i03-defset.ts       # Dev-time helpers of the battery search: complete accepted set of a defence (used by generate-i03.ts)
│   ├── generate-i04.ts     # Dev-time seed search of i04 (S3.5.d): `tactic <profile> <goal>` (remove / overload / deflect / decoy), `unsound` ("the sacrifice fails" decisions), `selfplay`, `table <fen>`
│   ├── i04-table.ts        # Dev-time complete move table of an i04 "the sacrifice fails" decision (guard {h: 3}, 4 / 6-ply classes; used by generate-i04.ts)
│   ├── i04-vet.ts          # Dev-time vetting of i04 combination candidates (6 / 8-ply gains, tempting moves; stdin = generate-i04 lines)
│   ├── i04-nearest.ts      # Dev-time: candidates whose defender is not the nearest piece of its side (i04.m2)
│   ├── generate-i05.ts     # Dev-time seed search of i05 (S3.6.a): `mate`, `defend`, `incheck`, `selfplay`
│   ├── i05-table.ts        # Dev-time complete move table of an i05 defence decision
│   ├── build-i05.ts        # Dev-time writer of the i05 lesson and check-pool JSON (status `verified`; stops on any broken rule)
│   ├── generate-i06.ts     # Dev-time i06 (S3.6.b): seed search (`attack`, `quiet`, `defend`, `incheck`, `selfplay`), `legacy` audit of u8, `plan` re-proves docs/curriculum-upgrade/i06-plan.md, `slower` (checks rejected first moves in six attacks for forced mate within four more moves), `show <seed>`
│   ├── i06-items.ts        # The i06 items as data with their engine facts (used by generate-i06.ts and build-i06.ts)
│   ├── build-i06.ts        # Dev-time writer of the i06 lesson and check-pool JSON (status `verified`; stops when an engine fact of an item no longer holds)
│   ├── generate-i07.ts     # Dev-time i07 (S3.6.c): seed search (`defend`, `faster`), `plan` re-proves docs/curriculum-upgrade/i07-plan.md and replays its move lines (`--part K/N` for parallel runs), `deep` searches the 90 accepted moves of the plan's §7 ten plies deep (~18 min of CPU: run `--part 0/8` … `7/8` together), `show <seed>`
│   ├── i07-items.ts        # The i07 items as data with their engine facts (used by generate-i07.ts and build-i07.ts)
│   ├── build-i07.ts        # Dev-time writer of the i07 lesson and check-pool JSON (status `verified`; with item ids it rebuilds only those)
│   ├── generate-i08.ts     # Dev-time i08 (S3.7.a): `plan [ids] [--fresh]` shows and proves every table (~1 min with `--fresh`; without it, answers are reused as long as the item and the rule are the same: use `--fresh` after a change in the engine or the analysis layer), `deep [ids]` searches every accepted move 8 plies deep (~7 min)
│   ├── i08-items.ts        # The new i08 items as move sequences and trees, the rule of their tables (`rowOf`) and their drafts (used by generate-i08.ts and build-i08.ts)
│   ├── i08-queue.ts        # Runs the i08 searches in child processes and remembers the answers in ui-check-output/i08/cache (keyed by item + rule source, not by the engine)
│   ├── build-i08.ts        # Dev-time writer of i08l1, i08l2, i08l4 and the check pool (status `verified`; keeps the pilot i08l3 + i08-g1; stops on any problem)
│   ├── generate-i09.ts     # Dev-time i09 (S3.7.b): `plan [ids] [--fresh]` shows and proves every table (a few minutes with `--fresh`), `deep [ids]` searches every accepted move 8 plies deep
│   ├── i09-items.ts        # The i09 items as move sequences, trees and task lines, the rule of their tables (`rowOf`) and their drafts (used by generate-i09.ts and build-i09.ts)
│   ├── i09-queue.ts        # Runs the i09 searches in child processes and remembers the answers in ui-check-output/i09/cache (keyed by item + rule source, not by the engine)
│   ├── build-i09.ts        # Dev-time writer of the i09 lessons and check pool (status `verified`; stops on any problem)
│   ├── generate-i10.ts     # Dev-time i10 (S3.7.c): `plan [ids]` proves every item from complete endgame tables (~15 s), `prove [k/N]` checks every table position (~2 min; 4 parts together 35 s), `show "<pieces>"` = the exact result of every move, `list "<pieces>" [n]` = positions with one fastest win
│   ├── i10-items.ts        # The i10 items as data, the rule of their tables and their drafts (used by generate-i10.ts and build-i10.ts)
│   ├── build-i10.ts        # Dev-time writer of the i10 lessons and check pool (status `verified`; stops on any problem)
│   ├── generate-i11.ts     # Dev-time i11 (S3.7.d): `plan [ids] [--fresh]` shows and proves every table (minutes with `--fresh`), `try <goal> "<moves>"` = what the rule says about any position
│   ├── i11-items.ts        # The i11 items as move sequences and trees, the rule of their tables (`predicateOf`, `rowOf`) and their drafts (used by generate-i11.ts and build-i11.ts)
│   ├── i11-queue.ts        # Runs the i11 searches in child processes and remembers the answers in ui-check-output/i11/cache (keyed by position, move and rule source, not by the engine)
│   ├── build-i11.ts        # Dev-time writer of the i11 lessons and check pool (status `verified`; stops on any problem)
│   ├── review-hash.ts      # Prints id / version / contentHash of a unit's items for review records
│   ├── ui-check.mjs        # Phone-size Playwright smoke check of the built app (used by the tester)
│   ├── ui-fixtures/        # Test-only Black-orientation page for ui:check + the S2.19 preview fixture page (own vite configs; never in the app build)
│   ├── ui-walkthrough/     # S2.19 preview walkthrough (`ui:check -- --preview`): flows, content answer key, page hooks (seeded Math.random, Worker fault injection)
│   ├── bench.mjs           # Phone-cost bench driver
│   ├── bench/              # Dev-only bench page (own vite.config.mjs + tsconfig → ui-check-output/bench-dist; never in the app build)
│   ├── verify-lines.ts     # Authoring-time check of `line` trees and varied-defence combinations
│   ├── verify-practical.ts # §5.7 checks of `play` tasks (runs src/assessment/practical.ts with simulated learners)
│   ├── self-play.ts    # Dev-time seeded self-play of `pressing` vs `safe-sparring` / itself from pilot task positions (S2.18; writes ui-check-output/self-play/ and the plausibility sample)
│   ├── offline-check.mjs   # Build, load once, go offline, reload, open a lesson + puzzle; manifest/icons
│   └── generate-puzzles.ts # Dev-time puzzle generator (run with tsx; not part of the app)
└── src/
    ├── main.tsx            # React entry; creates the account service only when the Supabase env vars are set
    ├── vite-env.d.ts       # Typing for VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY / VITE_COURSE_PREVIEW
    ├── App.tsx             # Tabs (Lessons / Puzzles) and screen switching, wires storage + i18n
    ├── index.css           # Tailwind import + base styles
    ├── components/
    │   ├── Board.tsx       # Responsive SVG 9x10 board (dots, marks, selection; `orientation`, `fileNumbers`, `threat` arrow; keyboard: roving tab stop)
    │   ├── Home.tsx        # Duolingo-style unit/lesson path
    │   ├── LessonPlayer.tsx# One exercise at a time, feedback, retry, completion screen; attempt/hint events (`onEvent`), `judge`
    │   ├── DecisionView.tsx# `decision` items: table verdict, refutation, hint ladder, keyboard `MovePicker`
    │   ├── ChoiceView.tsx  # `choice` items: seeded order, radio / checkbox options, digit keys, per-option feedback
    │   ├── LineView.tsx    # `line` items: tree play, authored replies by coverage + seed, hand-over to a partner off the tree
    │   ├── PlayView.tsx    # `play` tasks: game vs a training partner, disclosures, refusal/warning, saved mid-game, rubric result
    │   ├── ReviewView.tsx  # `review` tasks: mark the turning point, play a better move, choose the reason (R7)
    │   ├── ThreatLine.tsx  # Names the opponent's threat (`threat`), which the board draws as an arrow; both show until the learner moves
    │   ├── FlightLine.tsx  # Says how many points the enemy General can go to (`flightPoints`), which the board marks
    │   ├── FeedbackPanel.tsx# Shared fixed feedback footer + PrimaryButton (decision / choice / line)
    │   ├── PuzzleList.tsx  # Puzzles grouped by difficulty or theme, solved state
    │   ├── PuzzlePlayer.tsx# Puzzle play: hints, auto reply, show solution, next puzzle
    │   ├── BottomNav.tsx   # Lessons / Puzzles tab bar
    │   ├── StatsBar.tsx    # Streak, today's XP / daily goal (goal picker on Home), hearts + next refill
    │   ├── SoundToggle.tsx # Mute / unmute button (Home, Puzzles and both player headers)
    │   ├── Celebration.tsx # Confetti burst on lesson / puzzle completion
    │   ├── Account.tsx     # Account button (Home header) + panel: magic link, link sent, signed in / sync status / log out
    │   ├── useElementHeight.ts # Measures the fixed footers so the page reserves room below the board
    │   ├── AssessmentPlayer.tsx# Unit check / placement / exam / warm-up: neutral intro, LessonPlayer `assessment` mode, result screen
    │   ├── assessmentRuns.ts   # Builds those runs from the served pools + records and persists their outcomes (no React, no gamification)
    │   └── LanguageToggle.tsx
    ├── content/
    │   ├── lessons/*.json  # One file per unit, loaded in track-rank, then file-name order
    │   ├── puzzles/*.json  # mate-in-1 / mate-in-2 / win-material, each ordered by difficulty
    │   ├── assessment/*.json # Assessment pools (check / placement / placement-practical / exam): a03-check, pa (slice), i01-check, b08-check (S2.16)
    │   ├── pools.ts        # EAGER pool loader (`allPools`; tests/scripts only) + re-exports of pool-select.ts
    │   ├── pool-select.ts  # `servablePools` (published, reviewed in the preview; drafts never), `poolsOf`, `poolLevel` (no JSON)
    │   ├── served.ts       # What the APP loads (S3.3b): legacy units bundled, new-course units + pools per level by dynamic import
    │   ├── validate-pools.ts # Pool validator (ids per kind, 03 §4.2 rule 9 metadata, uniqueness corpus). Tests/scripts ONLY
    │   ├── types.ts        # Lesson/exercise JSON format (documented there)
    │   ├── puzzle-types.ts # Puzzle JSON format (documented there)
    │   ├── validate.ts     # Lesson validator (shape, i18n keys, metadata, side, legal + solvable exercises, pools)
    │   ├── validate-shard.ts # TEST-ONLY: new-course units k mod 4 → validate-shard-k.test.ts (parallel validation)
    │   ├── validate-puzzles.ts # Puzzle verifier (legal FEN, goal reached, UNIQUE first move)
    │   ├── legality.ts     # Piece-count + reachable-point rules (shared by both validators)
    │   ├── normalize.ts    # Normal form up to file mirror + colour swap (duplicate / uniqueness checks)
    │   ├── retired-ids.json# Ids never to be reused (u1–u15, old lesson ids, orphans, retired new ids)
    │   ├── release.ts      # Release states REL-0/REL-P/REL-1–5, unit order (track rank, then file name), course path, T1 checks
    │   ├── reviews/        # <unitId>.json review records + hash.ts (contentHash), gate.ts (release test), index.ts (TEST-ONLY loader; never import from app code)
    │   ├── drafts/         # Unreviewed material; never loaded by any glob
    │   ├── proof-search.ts # TEST-ONLY searches of the content proofs (see "Content proofs"): the engine's and the analysis layer's answers, remembered per position; `someMoveGains`
    │   ├── i02-patterns.ts # TEST-ONLY seeded samplers of the i02 pattern positions (`samplePosition`, `sampleFork`, `sampleTrap`, `samplePin`); pure functions of a seed, pinned in pilot-i02.test.ts
    │   ├── i03-patterns.ts # TEST-ONLY seeded i03 patterns (`sample`, batteries `battery` / `methodOf`, `discoveries`, `netWinFailure`, self-play `game`)
    │   ├── i03-test-lib.ts # TEST-ONLY helpers shared by the two i03 pilot tests (loaders, gains, guard, tempting-text check)
    │   ├── pilot-i03.test.ts # Proofs for lessons/i03-discovered-attacks.json and assessment/i03-check.json (combinations, mates, contrasts, answer decisions)
    │   ├── pilot-i03-defence.test.ts # The 13 battery defences of i03 (complete accepted sets, methods, variety targets)
    │   ├── i04-patterns.ts # TEST-ONLY seeded i04 positions (`sample`, constructed defended targets `sampleCore`) and motif classifiers (`classify`, `unsound`, `defendersOfTarget`, `boardWin`)
    │   ├── i04-test-lib.ts # TEST-ONLY helpers shared by the two i04 pilot tests (loaders, gains, guard, `tacticOf`, self-play replay)
    │   ├── pilot-i04.test.ts # Proofs for lessons/i04-removing-defenders.json and assessment/i04-check.json (structure, sources, combinations, motifs, cards, choices)
    │   ├── pilot-i04-sac.test.ts # The "sacrifice fails" decisions and choices of i04 (complete tables at guard {h: 3})
    │   ├── i05-patterns.ts # TEST-ONLY seeded i05 positions (`sample`), mate patterns (`patternOf`) and defence methods (`methodOf`)
    │   ├── i05-test-lib.ts # TEST-ONLY helpers shared by the two i05 pilot tests
    │   ├── pilot-i05.test.ts # Proofs for lessons/i05-cannon-mates.json and assessment/i05-check.json (structure, sources, patterns, choices, texts)
    │   ├── pilot-i05-defence.test.ts # The i05 defences (`defend` items, complete decision tables, in-check choices)
    │   ├── i06-patterns.ts # TEST-ONLY seeded i06 positions (`sample`), patterns named from the pieces a mate needs (`patternsOf`), defence methods and the table rule (`rowOf`)
    │   ├── i06-test-lib.ts # TEST-ONLY helpers shared by the three i06 pilot tests: texts, reasons (`CLAIM`), the decision rule of a table; the shared part is also used by i07
    │   ├── i06-patterns.test.ts # What the old rows u8l1–u8l4 show, defence methods, a fingerprint of the sampler
    │   ├── pilot-i06.test.ts # Proofs for lessons/i06-horse-and-chariot-mates.json and assessment/i06-check.json (structure, sources, cards, every attack item)
    │   ├── pilot-i06-defence.test.ts # The i06 defences: the class of every legal move and the reason of every accepted one, one test per item
    │   ├── pilot-i06-texts.test.ts # The i06 texts: the moves each must name, no leaked answer, neutral prompts, no unused key
    │   ├── i07-patterns.ts # TEST-ONLY seeded i07 positions (`sample`: `arena`, `fork`, `i06` seeds), what the opponent threatens (`threatOf`), what each move does about it (`factsOf`, `wayOf`), `settles`, `fasterOf`
    │   ├── i07-test-lib.ts # TEST-ONLY helpers shared by the four i07 pilot tests (threat, reasons, misconception of a wrong move)
    │   ├── i07-patterns.test.ts # What the old rows u9l3 and u11l3 are worth, threats, defence methods, a fingerprint of the samplers
    │   ├── pilot-i07.test.ts # Proofs for lessons/i07-tactical-defence.json and assessment/i07-check.json (structure, sources, forms, arrows, cards, faster attacks)
    │   ├── pilot-i07-defence.test.ts # The i07 defences: the threat, the class of every legal move, reasons and misconceptions, one test per item
    │   ├── pilot-i07-task.test.ts # The line i07l4-04 and the hold task i07-g1: every table and every reply
    │   ├── pilot-i07-texts.test.ts # The i07 texts: the moves each must name, no leaked answer, neutral prompts, no unused key
    │   ├── i08-test-lib.ts # TEST-ONLY helpers shared by the four i08 unit tests: `spots` (every position the learner has to move in), `checkSpot` (the table rule and the truth of every reason)
    │   ├── pilot-i08-unit.test.ts # Proofs for the new i08 lessons and assessment/i08-check.json (structure, forms, positions, lines, cards, choices); the pilot i08l3 stays in pilot-i08.test.ts
    │   ├── pilot-i08-lessons.test.ts # The table rule in every position of i08l1, i08l2, i08l4, one test each
    │   ├── pilot-i08-pool.test.ts # The table rule in every position of the i08 check pool
    │   ├── pilot-i08-texts.test.ts # The i08 texts: every named move is a line on the board (`LINES`), the lines hold, no leaked answer, no unused key
    │   ├── i09-test-lib.ts # TEST-ONLY helpers shared by the five i09 unit tests: `checkSpot` (the table rule and the truth of every reason), `missing` (board helpers come from i08-test-lib.ts)
    │   ├── i09-proofs.ts   # TEST-ONLY lines found by search: `BACK` (accepted, a Soldier down until the eighth ply), `STANDARD` (the second Horse of the task), `LATE` (Red's reply that refutes a refused move)
    │   ├── pilot-i09-unit.test.ts # Proofs for lessons/i09-screen-horses.json and assessment/i09-check.json (structure, forms, positions, lines, cards, choices, the task)
    │   ├── pilot-i09-lessons.test.ts # The table rule in every position of the i09 lessons, one test each
    │   ├── pilot-i09-pool.test.ts # The table rule in every position of the i09 check pool
    │   ├── pilot-i09-task.test.ts # The table rule in every node of the tree of i09-g1
    │   ├── pilot-i09-texts.test.ts # The i09 texts: every named move is a line on the board (`LINES`), the lines hold, no leaked answer, no unused key
    │   ├── endgame-table.ts # TEST-ONLY complete tables of small endgames (≤ 7 pieces): `solveEndgame(roots)` lists every reachable position with its exact result, `contradictions` proves a table; test in endgame-table.test.ts
    │   ├── i10-endgames.ts # TEST-ONLY i10 positions as short strings (`Kf1 Pc7 kd8`) and `resultsFrom`: the exact result of every move
    │   ├── i10-test-lib.ts # TEST-ONLY helpers shared by the four i10 unit tests: `checkSpot` (the table rule and the truth of every reason)
    │   ├── pilot-i10-unit.test.ts # Proofs for lessons/i10-elementary-endgames.json and assessment/i10-check.json (structure, forms, positions, combinations, choices, the task, cards)
    │   ├── pilot-i10-lessons.test.ts # The table rule in every position of the i10 lessons and the task, one test each
    │   ├── pilot-i10-pool.test.ts # The table rule in every position of the i10 check pool
    │   ├── pilot-i10-texts.test.ts # The i10 texts: every named move is a line on the board with its claims (`LINES`), claims without a move (`SAYS`), no leaked answer, no unused key
    │   ├── i11-test-lib.ts # TEST-ONLY helpers shared by the five i11 unit tests: `openPoints` (the checklist), `attackers`, `guards`, `ASK` (what a prompt asks for), `checkSpot` (the table rule and the truth of every reason)
    │   ├── i11-proofs.ts   # TEST-ONLY lines found by search: `BACK` (accepted, a Soldier down for some plies and level again by the eighth), `LATE` (the reply that refutes a refused move)
    │   ├── pilot-i11-unit.test.ts # Proofs for lessons/i11-into-the-middlegame.json and assessment/i11-check.json (structure, forms, positions, lines, cards, choices, the two tasks and their plans)
    │   ├── pilot-i11-lessons.test.ts # The table rule in every position of the i11 lessons, one test each
    │   ├── pilot-i11-pool.test.ts # The table rule in every position of the i11 check pool
    │   ├── pilot-i11-task.test.ts # The table rule in every node of the trees of i11-g1 and i11-g2
    │   ├── pilot-i11-texts.test.ts # The i11 texts: every named move is a line on the board (`LINES`), claims without a move (`SAYS`), the lines hold, no leaked answer, no unused key
    │   ├── retired-legacy/ # TEST-ONLY frozen copies of the retired legacy units u1–u4 (u1.json …); `retired-legacy.ts` loads them (+ `preRel1Units`, the pre-REL-1 course injected by App tests). Never imported by app code
    │   └── index.ts        # EAGER loader (tests/scripts only): `allUnits`, `units` (path Home shows), `COURSE_PREVIEW`, `allLessons`, `findLesson`
    ├── lessons/
    │   ├── answers.ts      # Answer checking for every exercise type, via the engine; select-squares queries; attempt records
    │   ├── flight.ts       # flightPoints(position, color): the points a General could legally go to (`flightPoints` items)
    │   ├── decision.ts     # `decision` runtime: table lookup, credit, `MoveJudge` over the (lazily loaded) analysis client
    │   ├── decision-table.ts # Move tables at authoring time (computed-row rule, proposer, sync judge). Validator/scripts/tests ONLY
    │   ├── guard.ts        # guardFor(itemId, override): the item's safety guard (loaded lazily by screens)
    │   ├── choice.ts       # `choice`: seeded shuffle (fixed options stay), exact-set judging, misconception of a wrong pick
    │   ├── test-fixtures.ts# TEST-ONLY decision / choice / safe fixtures (synthetic; independent of the pilot units)
    │   ├── line.ts         # `line` runtime: node lookup, coverage (`coverageCounts`, `chooseByCoverage`), credit, `LineJudge` (lazy Worker), S2.12 helpers
    │   ├── line-fixtures.ts# TEST-ONLY line trees + varied-defence combination (also `verify-lines.ts --fixtures`)
    │   ├── combination.ts  # Combination exercises: accepted moves, engine best-defence replies, `variedCombinationReply`
    │   └── progress.ts     # Locked / available / completed lesson states (per track), level entry gate (PD-35), legacy jump test
    ├── progress/           # Three-level learning records. Pure: NO React/DOM/storage/gamification (enforced by a test)
    │   ├── records.ts      # LearningRecords format (completed / mastered / applied / exposed), lenient field-level parser, attempt log (cap 2,000)
    │   └── legacy.ts       # LEGACY_MAP (versioned; v1 = the 9 orphan ids, no targets) + completedView: legacy completion DERIVED from the v1 list, never stored
    ├── assessment/         # Practical tasks (S2.12) + assessment engine (S2.13). Pure: NO React/DOM/storage/gamification (purity.test.ts)
    │   ├── credit.ts       # 03 §3.2 credit per item type, first answer only, voided answers, "independent: n of m"
    │   ├── form.ts         # Seeded form solver (needs / caps, need-directed search, node budget), seeded shuffle, spread by unit
    │   ├── checks.ts       # Unit checks: blueprint, exposure / half-exposed fallback, mastery ≥ 80 + critical, remediation, retake, warm-up
    │   ├── placement.ts    # J1 / J2 forms, exact integer scoring (§7.3), strand minimums, early stop, outcome, one attempt per target per day
    │   ├── exams.ts        # Level exams (slots per regime, F3/F4 provenance), unit / level / course states, portfolio (03 §6.1)
    │   ├── index.ts        # Public API of the pure engine (NOT practical.ts)
    │   ├── test-fixtures.ts# TEST-ONLY check-pool / choice-item fixtures
    │   ├── rubrics.ts      # R0–R7, line share, scoring weights by fallback, pass rules. Pure, no runtime analysis import
    │   ├── practical.ts    # Regimes + partner chains, F3/F4 exam slots + reachability, TaskState turns, facts, grants, simulated learners (LAZY: never in the main chunk)
    │   ├── regime.ts       # `PARTNER_REGIME` ('fallback': `pressing` not validated in S2.18, DECISIONS D16)
    │   ├── narrow-ruling.ts# §5.7 item 3 rulings A + D + F: n/a for R6 line-share-gate tasks (selective nodes, N2 fails, L reached; partner deeper than h, or F5/F2b with N2 voids ≤ 1/5); F: R3/R4 objective necessary + ≥ 3 selective tree nodes
    │   └── play-fixtures.ts# TEST-ONLY play / review fixtures (also `verify-practical.ts --fixtures`)
    ├── play/               # Training partners (policies.ts), game record (record.ts), training-ruleset adjudicator (adjudicate.ts), seeded RNG (rng.ts), index.ts. Pure: NO React/DOM/storage/gamification/clock/Math.random (enforced by purity.test.ts)
    ├── analysis/           # Pure analysis layer (no React/DOM, no gamification; imports only '../engine'; enforced by purity.test.ts)
    │   ├── search.ts       # Iterative-deepening alpha-beta + Zobrist TT, node limit, abort flag → { score, pv, depth, nodes, complete }; legality is tested when a move is played
    │   ├── eval.ts         # materialEval (= engine material) and featureEvaluator (terms reported separately; weights not validated: S2.18 kept `pressing` out of use, D16)
    │   ├── features.ts     # Control maps (cannons by capture squares), hanging/en-prise, mobility, horse legs, cannon screens, pieces ahead, general-file exposure, soldiers, palace, development
    │   ├── judge.ts        # 03 §5.3 safety horizons + signals, a06 threat, forcing-attack winning capture, declarative predicates
    │   ├── requests.ts     # Request union (move-signals, safety-guard, predicate, …); executeRequest never throws; outcome checked / not-checked with a reason; per-search maxNodes + per-request budget
    │   ├── worker.ts       # Web Worker entry (its own precached chunk) running executeRequest
    │   ├── client.ts       # createAnalysisClient / getAnalysisClient: Promise API, one request at a time, timeout terminates + restarts the Worker, sync fallback capped at SYNC_BUDGET (1,500 nodes); createWorker injectable
    │   └── index.ts        # Public API: import from './analysis'
    ├── notation/
    │   └── format.ts       # formatMove: traditional notation en/vi (C2=5 · P2-5), per-side file numbers; pure
    ├── puzzles/
    │   ├── logic.ts        # Puzzle move checking, defender replies (shared by UI + verifier)
    │   └── catalog.ts      # Loads puzzle JSON in play order, next-puzzle selection
    ├── i18n/
    │   ├── messages.ts     # THE single file of all UI + lesson text, English and Vietnamese
    │   └── I18nProvider.tsx# React context: useI18n() -> { t, lang, setLang }
    ├── gamification/       # Pure XP / hearts / daily goal / streak rules. NO React/DOM (enforced by a test)
    │   ├── rules.ts        # Pure functions taking `now: Date`; parseState validates stored data
    │   ├── service.ts      # createGamification(repo, now = () => new Date()): load -> rule -> save
    │   └── index.ts        # Public API
    ├── sound/              # Web Audio sound effects synthesized in code (no audio files)
    │   ├── player.ts       # Effects + createSoundPlayer (backend injected; NO React/DOM)
    │   ├── SoundProvider.tsx # useSound(): play / muted / setMuted; unlocks audio on the first gesture
    │   └── fake-audio.ts   # Test helper: fake AudioContext that records scheduled notes
    ├── storage/
    │   └── index.ts        # KeyValueStore (localStorage w/ memory fallback); lesson, puzzle, settings (language, muted), gamification, learning (`createLearningRepository`) and practical games in progress (`createPlayRepository`) repos; readSnapshot/writeSnapshot for sync
    ├── sync/               # Optional account login + sync. UI never imports Supabase (enforced by a test)
    │   ├── merge.ts        # THE merge rule (documented there), RemoteData JSON format, parseRemote. Pure
    │   ├── service.ts      # createAccountService: auth state, offline-first sync, debounced; backend injected. No React
    │   ├── config.ts       # readSyncConfig (env vars), appUrl (magic-link redirect = origin + base path)
    │   ├── supabase.ts     # The ONLY Supabase import; loaded via dynamic import() from main.tsx
    │   ├── merge-records.ts# data_v2 merge of the learning records (documented there), records fingerprint. Pure
    │   └── fake-backend.ts # Test helper: in-memory SyncBackend (data + data_v2 columns, optional missing column; no network)
    └── engine/             # Pure TypeScript rules engine. NO React/DOM imports (enforced by a test)
        ├── types.ts        # Color, PieceType, Piece, Square, Position, Move, GameStatus
        ├── board.ts        # Coordinates, palace/river helpers, square names
        ├── fen.ts          # FEN parse/serialize, START_FEN, positionFromPieces
        ├── movegen.ts      # Pseudo-legal + legal move generation, check detection, makeMove
        ├── status.ts       # isInCheck, gameStatus (check / checkmate / stalemate)
        ├── perft.ts        # Node counting for move-generator validation
        ├── solver.ts       # Search on top of the rules: forced wins (mate-in-N), material search
        └── index.ts        # Public API: import from './engine', not individual files
```

Tests live next to the code as `*.test.ts(x)`. Component tests start with
`// @vitest-environment jsdom` and use Testing Library; everything else runs in Node.

## Lesson content

- Add or edit lessons in `src/content/lessons/NN-name.json`; every string field is an i18n key
  that must exist in `src/i18n/messages.ts` with both `en` and `vi` text.
- Exercise types: `learn`, `select-squares`, `move` (goals: `reach`, `any`, `check`, `checkmate`,
  `defend`, `safe`), `capture`, `combination`, `decision`, `choice`, `line`, `play`, `review`. Answers are computed by the engine; `solution`
  fields are only verified, never trusted.
- `select-squares` takes exactly one of `square` (legal moves), `region` or `query` (computed, never stored):
  `attacked-by` (points where a side could legally capture an enemy piece, its own pieces excluded),
  `attacked-pieces`, `hanging` (a legal capture with no legal recapture; Generals excluded), `can-capture` (opponent
  pieces that can legally take the piece on `target`), `point` (one authored point). All facts are LEGAL
  (`captureFacts`): pinned pieces and pieces between the Generals neither attack nor defend; cannon screens count
  as they are before and after the capture (b06.m4).
- Goal `safe`: the move passes the item's safety guard (level from the item id via `guardFor`, Basic without one;
  `goal.guard` overrides h 0–3 / k 0–2 / T). Verdicts `allows-mate`, `loses-material`, or `not-checked` (neutral, no
  heart). The player judges it through the analysis client after "Checking your move…"; `checkMove` needs an injected
  `SafetyCheck` (the validator passes `syncSafety()`), else it answers 'not-checked'.
- `decision` (02 §5.1/§5.3, 04 §5.3–§5.4): a COMPLETE `table` (every legal move once) of rows `{ move: "h2-e2", class:
  target | sound | dubious | error, source: computed | authored, reason?, misconception? }`. Computed rule
  (`computeMoveClass`, src/lessons/decision-table.ts): fails the guard → error, meets `objective` (a `Predicate`) →
  target, else dubious; `sound` is always authored. Authored rows need a `reason` key; every accepted (target/sound)
  row and every capture or check row MUST be `authored` (04 §5.3: the author decides accepted and tempting moves);
  target/sound/dubious rows must pass the guard (an authored `error` may be a refutation beyond the horizon). The
  validator recomputes computed rows (fails on drift, node limit `TABLE_MAX_NODES`), needs ≥ 2 accepted moves unless
  `alternatives: false` (then exactly one), and at least one non-accepted move. `dubious`: `retry` (default, no heart)
  or `accept`; in a jump test a dubious move always ends the item (no free retry); `partial` = 0.5 credit. Run
  `scripts/move-table.ts` to (re)propose a table; author every REVIEW row. At runtime the verdict is a lookup; an
  `error` costs a heart. The refutation (forced mate within k, else the best reply line) is shown on the board only
  when the guard fails; otherwise (authored error beyond the horizon) only the row's reason, never an engine claim.
- `choice`: 3–4 `options` `{ id, text?, move?, correct, feedback, misconception?, fixed? }`; single-select has
  exactly one correct option, `multi` at least one correct and one wrong; every distractor needs a misconception
  listed in the item's `misconceptions`. Order = `shuffleOptions(options, itemSeed(sessionSeed, itemId))`.
  Optional `highlight` (S3.7.d, D24): pieces marked on the board. It is help, so only G2 items may have it; the prompt or the options must name the pieces too.
- `line` (02 §5.1, 04 §5.2; `LineExercise` in types.ts): a move tree from `root`. Learner nodes `{ kind: 'learner',
  table, objective?, alternatives?, claim?, hints?, next: { "h2-e2": opponent node | leaf } }` use the `decision` table
  rules unchanged (validated per node); opponent nodes `{ kind: 'opponent', replies: [{ move, weight?, text?, next }] }`
  (main reply first); leaves `{ kind: 'leaf', goal: checkmate | material {gain} | predicate | end, text? }`. Validator:
  legal nodes of the right side, every branch reaches a leaf (each learner node has an accepted move that continues;
  every reply has `next`), `error` rows never continue, leaf goals hold, `claim` (mate 1–3 / material gain within
  depth) proven for EVERY defence, and the table accepts exactly the moves that keep it (`alternatives: false` only when
  one move does); under a mate claim the main reply (`replies[0]`, played in tests) has the longest mate distance;
  authored replies pass the item guard from the
  opponent's side, no repeated position (board + side) on a stored path, ≤ 200 nodes. Practice picks a reply by
  coverage (least met first, from the attempt log's `path`, `coverageCounts`) then the seed (weighted); jump tests play
  the main reply, no hints, dubious moves do not retry. An accepted move without `next` leaves the tree: without
  `handOver` the item ends (F1); with `handOver { partner: [src/play partners], moves, goal? }` the partner chain moves
  and the learner's moves get the default class (guard → error, item `objective` → target, else dubious, accepted with
  a comment) in the Worker (`LineJudge`); if the partner leaves the learner without a legal move the item ends with
  "The game is over" (no purpose text); `not-checked` = neutral, no heart, record `voided`. Credit (03 §3.2): 1 if every
  on-tree first answer is target/sound, 0 after any error, per-node mean with `partial`. Attempt records of lines add
  `path` and `steps` (class + `table` | `default` per learner move; F5 line share input), `LessonPlayer` takes
  `attempts` (the local attempt log, for coverage) and `lineJudge`. S2.12: `lineScript` (scripted partner),
  `learnerNodeStats` (selectivity ≤ 1/3), `lineDepth`.
- Varied defence: `combination.variedDefence: true` (opt-in, 2–3 learner moves; the validator needs ≥ 2 such replies at
  some stored step) makes the practice opponent pick among `variedDefenceReplies` (mate: the longest mate distance
  only, never a reply allowing a quicker mate; win-material: best search score), unseen first, then by seed; the
  record gets `path`. Without the flag, and in jump tests, the stored line is played as before.
- `threat` (`{ from, to }`, optional; S3.6.c, D20): the move the opponent would play if the learner passed. The board draws it as an arrow and `ThreatLine` names it under the
  prompt, both until the learner moves. It is help, so only `learn` cards and G2 `move` / `decision` / `combination` items may have it; the validator proves that it forces mate within 2 or wins ≥ 2 points.
- `flightPoints` (`true`, optional; S3.7.c, D23): the board marks the points where the enemy General could go, on every position the item shows (tone `flight`, never covered by the last move), and `FlightLine` gives
  their number under the prompt. It is help, so only G2 `combination` / `decision` items may have it.
- `assist` (G3 G2 G1 G0 TR) is required on decision/choice/line. Move items (move, capture, combination, decision, line) at
  G1/G0/TR need `feedback { purpose, keyReply, commonError, temptingAlternative: { move, text } }`; the tempting move
  must be a legal move the item rejects. Hint ladder (decision `hints { idea, move }`, a target): 1 idea text, 2 the
  piece marked, 3 the move marked + named; none in jump tests (nor the combination hint of a NEW-COURSE item, i.e.
  one with id + version; legacy combinations keep theirs). Every player shows the parts: correct → purpose + key reply
  (decision: also the row's reason); wrong → the tempting text when exactly that move was played (combinations: first
  move), else the common error. For new-course items the completion screen's "right on the first try" counts only
  answers with no hint before them and not voided; legacy items count as before.
- Attempt events: `LessonPlayer` `onEvent` emits `{ type: 'hint', itemId, step }` per hint step and `{ type:
  'attempt', record }` (`AttemptRecord`: first-answer credit, hints, hintStep, hintBeforeFirstAnswer, attempts before
  success, choice seed, first wrong answer's misconception; mode `practice`, `placement` in jump tests) per finished
  item with an id and version. A first answer the analysis could not check (`not-checked`) is `voided: true` (typed on
  `AttemptRecord`): no
  credit, no heart, no test life; scoring must skip it. App persists the events through `createLearningRepository` (attempt log; `applied` grants).
- `defend` (`goal.depth` 1–3, default 1): Black threatens mate in `depth`; any move that leaves Black
  without a forced mate in `depth` is correct. Depth 3 is judged after a short "Checking your move…" pause.
- `combination` (`src/lessons/combination.ts`): 2–4 moves of the learner's side (Red in all legacy content) against the engine's best defence,
  goal `checkmate` (exactly N moves, not fewer) or `win-material` (2–3 moves; ≥ 2 points by the same search
  as win-material puzzles, horizon = 2 plies per Red move). `solution` is the main line (Red, Black, …, Red);
  any Red move the engine confirms is accepted. Optional `hints` (one i18n key per Red move).
  Only the played move is searched (`isWinningMove`). Black's reply: fewest winning answers when 1–2 Red
  moves remain, "longest resistance" (no shorter mate) when 3+ remain. Mates in 4 must list every winning
  first move in `firstMoves` (computed at authoring time: a full list takes the engine seconds to minutes);
  the quick validator plays the main line, `npm run content:deep` proves the list wins and is complete.
  Run it after changing any mate-in-4 exercise. Moves in a mate in 4 are judged after a short pause.
  `ending: "stalemate"` (S3.7.c, D23) with goal `checkmate`: the stored line ends without a legal move and without check, which also wins; the validator requires exactly that end. Without the field the line must end in checkmate.
- Positions use `pieces` maps (`{ "e0": "K", "d9": "k" }`) or `fen`. Exercises are played by their `side`
  (default `red`): the side to move must equal `side`, and `square`/`from` must hold a piece of that side.
  The judges (`src/lessons/answers.ts`, `combination.ts`) take the mover from the position (`start.turn`), so a
  Black exercise is judged exactly like its colour-swapped Red twin (`src/lessons/mirror.test.ts`).
- Schema v2 (`src/content/types.ts`, curriculum-upgrade design 02 §3.3, 07 §2.1/§5.1). **Legacy units** (ids
  `u1`–`u15`) keep every new field optional. **New-course units** (id = level prefix `b i a e m` + 2 digits, e.g.
  `b05`; `track` required and matching the prefix; lessons `b05l2`) need on every exercise `id` (`b05l2-04`;
  pool items `b05-p03`), `version` (≥ 1), `status` (`draft` · `verified` · `reviewed` · `published` · `retired`),
  `source` (`kind`: `generated` + `generator`/`seed`, `authored`, `derived` + `derivedFrom`/`transform`,
  `course-game` + `gameId`/`moveNumber`, `legacy` + `legacyRef` like `u7l1#2` or `m2-07`; optional `refs`
  citations) and an explicit `side`; practice items (not `learn` cards) also need `strand` (`RS TC OD PA DE PP`),
  `nature` (`tactic` | `quiet`), `critical` and `misconceptions` (ids like `b06.m2`, may be empty). Ids are unique
  and new-course ids must not be in `src/content/retired-ids.json` (append ids there when they retire).
- Legality (`src/content/legality.ts`, also used by the puzzle verifier): at most the starting number of each
  piece, and only reachable points (General/Advisor in the palace, Elephant on its 7 points, a Soldier before its
  river only on files a, c, e, g, i, and at most one own Soldier per file before it crosses). Errors for new-course
  positions; for legacy positions they are only reported (`validateContent(...).notices`, `legacyPlacementNotices`):
  today the 10 `POS` positions of the live legacy lessons (9 unreachable Soldiers + `u13l2#4`, two unpromoted Black Soldiers on file a; REL-1 retired u1l3#4, u3l1#2, u3l2#3).
- A unit may have an extra-practice `pool` (array of practice exercises, no `learn` cards), validated exactly
  like lesson items. `src/content/normalize.ts` (`normalKey`, `duplicateGroups`) compares positions up to file
  mirror and colour swap; today the only duplicates are 7 learn cards showing the next item's position.
- Release path (curriculum-upgrade 07 §6, 05 §8.4.1): units load in track-rank order, then file name, so each track
  is one block. `CURRENT_RELEASE` in `src/content/release.ts` names the release state; `src/content/release.test.ts`
  proves the content and `LEGACY_MAP` match it and no other state (T1). A release item changes the state, the content
  and the map together. New-course items are served only when `published` (`reviewed` in the course preview) with an
  approving record in `src/content/reviews/<unitId>.json` bound to id + version + contentHash (normalised item JSON
  without `status` + en/vi texts; `npx tsx scripts/review-hash.ts <unit>`); the reviewer must differ from the author,
  no e-mail addresses. Legacy lessons are exempt only while live in the state. Unreviewed material goes in
  `src/content/drafts/` (never loaded). The loader does not filter by status; the release test fails the build instead.
  Items in a published level must be `published`; items of a level not yet published are at most `reviewed` (this is
  how T1 tells REL-4 from REL-5). A record approves only if its latest `content-reviewer` verdict is `approve`; record
  ids must belong to the file's unit (`<unit>l…`, `<unit>-p…`, `-c…`, `-g…`). Slow content-verifier tests carry an
  explicit 120 s timeout (they take 20–45 s on a loaded machine).
- **Current release: REL-1 (S3.4.c).** Basic (b01–b10, check pools, `pb`, `pb-g`, `xb`) is `published`; the legacy Basic units
  `01`–`04` (u1–u4) are deleted and `LEGACY_MAP` (version 2) maps their 9 lessons to b01l1, b02l1, b02l3, b03l1, b03l2, b04l1,
  b04l2, b05l1, b05l2 (completed, never mastered). The default path = Basic new-course units + legacy intermediate…master.
  The legacy test fixtures keep a few `u1…u4` i18n keys as generic sample text. MU5: Home shows a one-time dismissible notice
  (`migration.notice`) when the v1 list holds a retired lesson with targets; the dismissal is
  `settings.migrationNoticeDismissed.v1` (local only, not synced, not cleared by Reset).
- Course preview: `VITE_COURSE_PREVIEW=1 npm run build` (or `npm run dev`) shows the new-course path instead of the
  legacy path: published levels plus the fully reviewed units of unpublished levels, by level, first lesson of each
  level open. Never set it for the deployed build (a test checks the workflows). New-course completion is stored in
  the learning records (`via: lesson`, or `placement` for a passed jump test; `contentVersion` = highest item
  `version` in the lesson), never in the v1 list.
- Lazy content (S3.3b): the app imports `src/content/served.ts`, never `content/index.ts` or `content/pools.ts` (their
  eager globs would bundle every unit and pool). Legacy unit files (`NN-…`) are bundled; each new-course unit file
  (`b01-…`) and pool file is its own chunk, loaded per level (`loadLevel`) for the served levels: every level in the
  preview, else the published levels (REL-1: Basic; none in REL-0 / REL-P). The default build therefore loads the Basic chunks and shows the loading gate first. App shows
  `app.loading` (retry on `app.loadFailed`) until they arrive; injected `course` / `pools` (tests) skip loading.
  `src/content/served.test.ts` proves lazy = eager for every release state and walks the app's static imports;
  `npm run offline:check` fails when the entry chunk contains a new-course item id or a content chunk is not precached.
- `npx vitest run src/content` validates all content and plays every exercise through the engine.
- **Content proofs** (`pilot-*.test.ts` and their `*-patterns.ts` / `*-test-lib.ts`): new ones take `moveScore`, `searchScore`, `search`,
  `searchMove`, `searchAtLeast` and `syncSafety` from `src/content/proof-search.ts`, not from the engine or the analysis layer: the same answers
  (`proof-search.test.ts`), several times faster than the engine's solver and remembered per position. Ask "has the opponent a reply that gains ≥ g?"
  with `someMoveGains(after, depth, g)` (one search), never by scoring every reply. The deploy job runs the whole suite within its 45-minute limit on a
  4-core runner (3 test workers), so measure the proofs of a new unit before its PR; splitting a slow file does not shorten the run, less work does.
- Units have a `track`, in order: `basics` (the legacy files 01–04 were retired in REL-1; Basic is now the new-course units b01–b10),
  `intermediate` (files 07–10, ids u7–u10: cannon mates, horse/chariot mates, tactics, combinations),
  `advanced` (11–12: discovered check, decoys, stopping mate in 2, mate in 3), `expert` (13–14: only-move
  defence, quiet moves on a full board, discovered attack in 3, mate in 4) and `master` (15: quiet mates in
  4, full-board mates in 4, and a challenge mixing a mate-in-3 defence with mates in 4). Each track unlocks
  in order on its own, and the first lesson of every track is open from the start
  (`src/lessons/progress.ts`). Home shows a header per track and a "jump to <level>" banner
  (`jumpBannerTrack`): it points to the lowest higher level not started yet and disappears once the learner
  completes a lesson there or in a higher level. A new track needs `track.<id>.jumpTitle`/`jumpBody` text. Progress
  is stored via `src/storage` (localStorage today). Text keys follow the lesson id (`u2l1.e3`, `u2l1.x3`).
- Jump ahead (Duolingo-style): tapping a locked lesson, or "Jump here" on a locked unit, opens a dialog
  and then a test (`jumpTest` in `src/lessons/progress.ts`): the last two practice exercises of every
  skipped lesson, at most `JUMP_TEST_MAX` (8), played in `LessonPlayer` with `test` = `JUMP_TEST_LIVES` (3)
  lives of its own (real hearts untouched, works at 0 hearts). Passing marks the skipped lessons complete
  with no XP; running out of lives ends the test and changes nothing.
- Home scroll position (`focusLessonId` on `Home`, centred, once per appearance, not on tab switches): when
  the app opens, the furthest lesson reached (`furthestLesson`: in the highest track with a completed lesson,
  the first one not completed, or its last lesson; derived from progress, so the same on every device, and
  none for a new learner); after a lesson or jump test is finished or quit, that lesson.
- Intermediate positions are original: random positions kept only when the solver proves the pattern
  (unique forced mate, best defence, clean fork). Do not copy positions from books or websites.
- After adding a new lesson JSON file, clear Vitest's cache (`rm -rf node_modules/.vitest-cache`) if the
  tests do not see it: the cached transform of `import.meta.glob` can be stale.

## Puzzles

- Every puzzle is original: random plausible positions from `scripts/generate-puzzles.ts` (seeded,
  deterministic), kept only when the solver proves a unique solution. Do not copy puzzles from
  books, websites or databases.
- `src/content/validate-puzzles.ts` is the verifier: legal position (piece counts, reachable points,
  opponent not in check), stored line legal, goal reached, and the first move is the ONLY winning
  move (plus any listed `alternatives`). For mate-in-2 every defence is searched; the stored
  reply must be a best defence (fewest mating answers). `npx vitest run src/content` runs it.
- Win-material uses `searchScore`/`moveScore` (4 plies + capture quiescence, beginner piece values);
  "winning" means gaining at least 2 points (`WIN_MATERIAL_THRESHOLD` in `src/puzzles/logic.ts`).
- In the player, later moves are accepted whenever the engine confirms they still win, not only the
  stored move. Solved puzzle ids are stored through `src/storage` (`createPuzzleProgressRepository`).
- All puzzles are currently Red to move (drawn with Red at the bottom).

## Playing Black and notation (curriculum upgrade)

- `Board` takes `orientation` (`'red'` default | `'black'`: turned 180°, a point is drawn at x = 8 − file,
  y = rank; river labels swapped; board name "…, Black at the bottom") and `fileNumbers` (opt-in: each side's
  numbers 1–9 along its own edge, counted from that side's right). Taps and accessible names stay on ICCS squares.
  Keyboard (S2.19 W2): with `onSquareClick` the board is ONE tab stop (roving `tabIndex`: the selected point, else the
  mover's General, then the last focused point); arrow keys move the focus in the SCREEN direction (turned for Black),
  Enter / Space tap the point; the focus ring (`.board-focus-ring`, src/index.css) shows only for `:focus-visible`.
  The lesson player passes `orientation` from the exercise `side` (legacy content is Red, so unchanged); decision and
  choice boards also show `fileNumbers`, and so do the learn / select-squares / move / capture boards of new-course items
  (id + version; b01 teaches the numbers there), never legacy ones. A Black combination uses the `.neutral` keys.
- Learners read traditional notation; ICCS stays internal. `formatMove(move, positionBefore, 'traditional' |
  'iccs', lang)` in `src/notation/format.ts`; names, letters, symbols and front/rear markers are in
  `docs/curriculum-upgrade/glossary.md` (the source; change both together).
- Generic feedback text is colour-neutral ("your opponent" / "đối phương") or uses `{side}` (`side.toMove`).
  Legacy keys that still say "Black" have `.neutral` twins for players showing a Black exercise.
- `npm run ui:check` also builds `scripts/ui-fixtures/black.html` (Black at the bottom, file numbers, a move shown
  in notation) into `ui-check-output/fixture-dist/` and checks it at the same viewport, served on port 4198.

## Analysis layer (curriculum upgrade, `src/analysis`)

- With `materialEval`, a complete `search`/`searchMove` equals the engine's `searchScore`/`moveScore` exactly (tested).
  Keep it that way: the transposition table only cuts off at the same remaining depth. Node counts are behaviour too
  (they decide 'not-checked'): `search.test.ts` pins them, so a faster search must visit the same nodes.
- Verdicts depend on node limits, never on time (default 20,000 nodes per search). A stopped search means
  'not-checked': no penalty and no credit. `hasForcedWin` calls (k ≤ 2) ignore `abort`; only the Worker (S2.5) can stop
  them.
- Safety horizons per level are `SAFETY_GUARDS` / `guardForUnit`; `moveSignals` gives one penalty per move. Basic (and
  i01) missed gain counts only free captures that also satisfy the 03 §5.3 S conditions. A forced-mate loss that every
  move allows is not penalised. `threatAtEnd` counts a check against the learner as a threat.
- Objective predicates are a fixed JSON list (`Predicate`, `predicateErrors`); a piece is named by its square in the
  `before` position. `open-file` means no pieces in front (the Xiangqi notion, not chess pawns); use
  `general-file {against: 'both'}` for palace safety (`'cannon'` alone is "closed" when nothing stands in front);
  `threat {created: true}` compares with `before`, so callers judging "at some move" pass the position before that
  move; set `h`/`k` on `threat` explicitly below Advanced. Add new kinds in `judge.ts` only, never per-item code.
  `attacks` without `target` (then `min` is required) means any enemy piece but the General: at least `min` own pieces attack it, `increaseBy` more than before the move (S3.7.d).
- Run analysis from UI code via `getAnalysisClient().run({ kind, … })` (the lesson player loads it lazily through
  `loadAppAnalysisClient` / `clientJudge` so judge + search stay out of the main chunk), never synchronously in a
  handler. Verdicts depend only on node limits; the wall-clock safety net (default 5 s) gives 'not-checked'.
  `hasForcedWin` is not node-limited: only terminating the Worker stops it. Tests needing full verdicts create a
  client with `createWorker: null, syncBudget: DEFAULT_REQUEST_BUDGET, syncTimeoutMs: Infinity`. Add request kinds
  only in `requests.ts` (union + result type + one `run` case); requests and results are plain data.
- Timeouts are clamped (MAX_TIMEOUT_MS 60 s). A Worker failure before any Worker has answered switches to the sync
  fallback ('worker-failed'; no mate searches of depth ≥ 2 on the main thread); later failures only fail the running
  request. Budgets: docs/curriculum-upgrade/measurements.md, DECISIONS D9 (phones unmeasured).

## Practical play (curriculum upgrade, `src/play`)

- Partners compute every search as an analysis request through an injected `Analyzer` (`getAnalysisClient()` in the
  app, `directAnalyzer()` in tests and scripts). Choices, the repetition rule and tie-breaks live in `src/play`, with
  `deriveSeed(record.seed, ply)`: deterministic per seed.
- A not-checked request (anything except a cancel) makes the policy play its d = 1 move (k = 1 for mate guards),
  flagged `safetyNet`; `isVoided(record)` then voids the run (03 §5.6).
- Repetition = the moves between the last two occurrences of the position. Partners never play a move that loses by
  perpetual check unless forced, and avoid a third occurrence unless every alternative loses ≥ 2.
- `adjudicate(record, ruleset)` implements 03 §5.5: perpetual check loses, both / neither → draw, chasing is not
  adjudicated, task caps; full games stop at 80 learner moves or 30 without a capture, with one material rule.
  `checkLearnerMove` refuses the learner's third occurrence except for an only move, when every alternative fails the
  guard, or against the opponent's perpetual check.
- Request kind `mate-distances` (exhaustive, k ≤ 3) is the best-defence mate guard; depth 3 / `forcing-attack(3)` only
  in positions of ≤ ~12 pieces (authoring + S2.12 validation). Interpretations: DECISIONS.md D8.

## Practical tasks (curriculum upgrade, `src/assessment`, S2.12)

- `play` (`PlayExercise`, 03 §5.1): `task` (drill · opening · plan · hold · convert · game), `cap` (learner moves; games
  use the full-game rules), optional scripted `tree` (line node format, validated like a line), `rubrics` (R0–R6,
  weights sum to 100), `objective` (R3; also the default class off the tree),
  `plan` (S3.7.d: R3's predicate about the last position in a task whose `objective` grades single moves for R6; only with R3 and R6), `holding { predicate, when: end |
  any-move }` (R5), `development { n, target }` (R2/R6/games), `lineShare` (L ≥ 6, R6/F2b), `safetyGate`, `passMark`,
  `measured` (convert only, ≤ 12 pieces: resist mode at 3), `f2b` (games), `resistance`, `reference` (authored learner
  lines for §5.7). Validator: hold/convert start from a verified opponent threat; plan/hold (F1) need a continuation or
  a scoring leaf for every accepted tree move, leaves only at selective nodes, and each leaf's rubric score ≥ pass mark;
  F5 R3 objectives may not use `threat`. A unit's task sits in a lesson with its unit-level id `<unit>-g<k>` (only
  `play` / `review` items may; `unitTasks`).
- Unit `b01` (S3.1.a, first Basic production unit; `reviewed`, record `reviews/b01.json`) is `src/content/lessons/b01-board-and-notation.json`
  with its check pool `assessment/b01-check.json` (16 items, short form 6); `src/content/pilot-b01.test.ts` pins the ladder,
  colours, misconception cards, T2 reuse of `u1l1#0`–`#3`, the game-end claims and the notation tables. Coverage counts per
  unit: `docs/curriculum-upgrade/coverage.md`.
- Unit `b02` (S3.1.b; `reviewed`, record `reviews/b02.json`) is `src/content/lessons/b02-general-advisors-elephants.json` + `assessment/b02-check.json`
  (16 items, 8-item forms: two attempts before b03 adds interleaving); `src/content/pilot-b02.test.ts` (reuse of `u1l2`,
  `u1l3`, `u4l1#0`/`#1`; legality keys checked by the engine; restrict tables = General moves that take a point).
- Unit `b03` (S3.1.c; `reviewed`, record `reviews/b03.json`) is `src/content/lessons/b03-chariot-and-horse.json` + `assessment/b03-check.json`
  (16 items; 6 own + 2 interleaved b01/b02 items per form, three attempts); `src/content/pilot-b03.test.ts`. Check items of
  b02/b03 are tested against near duplicates with the TEST-ONLY `src/content/near-duplicate.ts` (mirror, colour swap,
  shift, one non-General piece added / removed / moved).
- Unit `b04` (S3.1.d; `reviewed`, record `reviews/b04.json`) is `src/content/lessons/b04-cannon-and-soldier.json` + `assessment/b04-check.json`
  (16 items, 6 own + 2 interleaved per form, three attempts); `src/content/pilot-b04.test.ts` (also pins that no b04 item
  depends on check or pins: nobody in check, legal attackers = plain movement rule).
- Unit `b05` (S3.2.a; `reviewed`, record `reviews/b05.json`) is `src/content/lessons/b05-check-and-results.json` + `assessment/b05-check.json`
  (16 items, three attempts); `src/content/pilot-b05.test.ts` (mate items allow no stalemate instead, since goal
  `checkmate` rejects stalemate; win-in-one `decision` tables accept every mating and stalemating move; escape items use
  goal `safe`; check items differ in task + learner-relative material, not only in position).
- Unit `b06` (S3.2.b; `reviewed`, record `reviews/b06.json`) is `src/content/lessons/b06-threatened-and-defended.json` + `assessment/b06-check.json`
  (16 items, three attempts); `src/content/pilot-b06.test.ts` (attacked / hanging / can-capture answers are the legal facts:
  Cannon screens count, hobbled Horses and pinned pieces neither attack nor defend; every `safe` solution and save-it option
  keeps everything against the best 3-ply reply; TR = full board as Black after Red's Cannon move, exactly three blocks safe).
- Unit `b07` (S3.2.c; `reviewed`, record `reviews/b07.json`) is `src/content/lessons/b07-exchanges-and-values.json` + `assessment/b07-check.json`
  (16 items, three attempts); `src/content/pilot-b07.test.ts` (engine values incl. the crossed-Soldier limitation; every
  accepted capture wins at least its stated count and every "keep your material" decision row is ≥ 0 / < 0 at depth 4;
  TR = full-board choice as Black, a free-looking capture lost back two moves later).
- Unit `b08` (S3.3.a; `reviewed`, record `reviews/b08.json`) is `src/content/lessons/b08-pre-move-safety.json` + `assessment/b08-check.json`
  (the S2.16 items b08-c01/c02 kept, c03–c16 added; 16 items, three attempts) + the drill `b08-g1` (Black, cap 11, R1 70 +
  R0 30; passes §5.7 at 20 seeds); `src/content/pilot-b08.test.ts` (every accepted move of the "safe" / "safe and useful"
  tables passes the guard and is ≥ 0 at depth 4, refused authored rows lose; m1 / m3 / m4 answers checked by the best reply).
- Pilot `b09` (S2.14: `b09l3` + `b09-g1`) is `src/content/lessons/b09-opening-development.json`; with it the content is in
  REL-P (the pilot state, before S3.4.c): the default path was legacy-only (items `verified` until the independent review). `src/content/pilot-b09.test.ts`.
  Unit `b09` (S3.3.b; `reviewed`, record `reviews/b09.json`) adds `b09l1`, `b09l2`, `b09l4` (three short `line`s, both colours)
  around the reviewed pilot and the pool `assessment/b09-check.json` (16 items, four critical central-Cannon items, three
  attempts); pilot-b09.test.ts pins the move sequences of every position, accepted moves = guard + predicate + ≥ 0 at depth
  4, authored errors lose ≥ 1 at depth 6 (Cannon-for-Horse trades are `dubious`). b09 is back in the preview.
- Unit `b10` (S3.3.c; `reviewed`, record `reviews/b10.json`, in the preview) is `src/content/lessons/b10-first-complete-games.json` +
  `assessment/b10-check.json` (12 items, 3 per objective, 6-item short form: 4 own + 2 interleaved, three attempts). Guided
  games b10l1-04 / b10l2-03 are G2 `line`s (coach questions as reply texts, then `handOver` to safe-sparring(2, 1.0) for 8
  moves); tasks `b10-g1` / `b10-g2` (full games, F2), `b10-g3` (convert, mate-in-3 tree, `measured`), `b10-g4` (`review`).
  `src/content/pilot-b10.test.ts` (table rule of b09; mate tables accept exactly the moves that keep the forced mate).
  §5.7: all four tasks pass at 20 seeds (`b10-g3` item 3 n/a by ruling F). The reference player (`referenceLearner`) is a
  competent learner (`referenceCandidates`): no move that hands the opponent a perpetual-check win, fails the level guard
  or allows a forced mate in 2, unless every move does (sim only; partners and the learner path are unchanged). In a task
  with a `plan` it also keeps to the safe moves that fulfil the plan, when there are any (S3.7.d).
- Unit `i01` (S3.5.a, first Intermediate production unit; `reviewed`, record `reviews/i01.json`, in the preview until the level release S3.8) is
  `src/content/lessons/i01-piece-activity.json` + `assessment/i01-check.json` (the two S2.16 items kept `reviewed`, 14 items
  added = 16: i01l1 5 · i01l2 5 · i01l3 6, 6 own + 2 interleaved Basic items per form, two attempts) + the plan task `i01-g1` (Black,
  F1, R3 70 + R1 30, a 3-node tree with two reference lines, §5.7 passes at 20 seeds; item 3 n/a by ruling F). Positions are
  safe-sparring(1) self-play positions (`generator: i01-selfplay`; move sequences pinned in the test), quiet, with selective tables.
  Objectives are mobility predicates (`mobility {piece, increaseBy}`: the least active Chariot / Horse / Cannon; kind B adds
  `mobility {long-line piece, min}`); guard `guardForUnit('i01')` (Basic's free-capture missed-gain rule, h 2, k 2). Table rule
  (b09 / b10): accepted = guard + predicate + ≥ 0 at depth 4 + ≥ 0 at 6 plies (the move + 5), ≤ 1/3 of the guard-passing moves; authored errors
  fail the guard or lose ≥ 1 at 6 plies; −½ trades are `dubious` (`i01.r.trade`). No mate claims (quiet unit). The pool items from
  i01-c03 on follow `src/content/pilot-i01.test.ts`; `pilot-a03.test.ts` applies its pool rules to i01-c01 / c02 only. Counts:
  `docs/curriculum-upgrade/coverage.md` ("Intermediate").
- Unit `i02` (S3.5.b; `reviewed`, record `reviews/i02.json`, in the preview until the level release S3.8) is
  `src/content/lessons/i02-forks-and-pins.json` + `assessment/i02-check.json` (16 items: i02l1 5 · i02l2 5 · i02l3 6, 6 own + 2 interleaved items
  per form, two attempts; the 6 defence items are `critical`; prompts `i02.n.*` state what they grade) + the unit pool item `i02-p01` (MU1: the second Cannon fork of `u9l1`). No practical task
  (02 i02). Lessons: forks (8 practice: `u9l1#1`–`#4` reused as `combination` items, a Black twin of `#4`, a Black Soldier fork, a neutral Chariot fork, a
  contrast `choice` where the fork loses the forker, `i02.m1`), pins (2 learn cards, 6 practice: `select-squares` of the pinned piece, `choice` items
  `i02.m2` / `i02.m3`, two pin wins), defence (7 practice: two `choice`, four `decision` with the item guard `{h: 3}` (three fork defences and `i02l3-08`, a pinned piece
  that is attacked: guard it, block, attack the pinner or move the General off the line), a TR fork as Black in a self-play position). Reuse of `u9l1` (T2): `#0`–`#2`, `#4` keep their positions, `#3` / `#5` are Cannon forks whose POS Soldier moved (derived,
  `edit-pieces`; the MOTIF text says the Cannon checks and every defence supplies the screen), `#4` has a derived Black twin. Pattern positions are
  pure functions of a seed: `src/content/i02-patterns.ts` (TEST-ONLY: `samplePosition`, `sampleFork`, `sampleTrap`, `samplePin`, `samplePinThreat`; source seed `"<n>:<profile>[:<piece>][:flip][:black]"`,
  `flip` = the defender to move, `black` = colour-swapped); `npx tsx scripts/generate-i02.ts <fork|build-horse|build-chariot|build-soldier|trap|defence|pinthreat|fakefork|pinwin|pin-chariot|pin-general|pin-cannon>`
  searches seeds (dev-time). Tactic rules (`pilot-i02.test.ts`): a fork item's first move attacks two things (two pieces, or a check and a piece), the forker
  cannot be captured at once and the combination wins ≥ 2 against every defence; every fork / pin combination has no mover mate within 2, ≤ 3 accepted first moves and wins ≥ 2 at 6 and 8 plies (a generated pattern also without a mate in the line), and its tempting text is true at 6 plies; contrast choices: the right fork wins at 6 and 8 plies and no legal move gains ≥ 1 more at 6 plies; a contrast fork loses to the capture of the forker; a pin win is a check-block win (the
  first move gives check, every best reply interposes, the blocker is pinned by a Chariot or a Cannon and captured, a General step still loses ≥ 2 and the texts name both answers; nothing is pinned before the first move); a pin defence (`pinthreat`: `i02l3-08`, pool `i02-c16`) has exactly one pinned piece of the learner (Chariot / Cannon line pin), which the opponent can take or attack, and every accepted move is one of the methods its hint names; a defence decision follows the i01 / b10 table rule with the guard at h = 3 (accepted = all parries; one parry = `alternatives: false`,
  else ≤ 1/3 of the guard-passing moves) and pool items add that no guard-passing non-accepted move gains ≥ 1 at 6 plies. Counts: `docs/curriculum-upgrade/coverage.md` ("Intermediate").
- Unit `i03` (S3.5.c; `reviewed`, record `reviews/i03.json`, in the preview until the level release S3.8) is `src/content/lessons/i03-discovered-attacks.json` + `assessment/i03-check.json`.
  The lessons cover discoveries (8 practice), double check (7) and battery defence (7). The unit pool has 3 further discovered mates.
  Reuse follows 05 §4 for `u11l1` and `u9l2`. The Advisor block in `i03l2-07` answers both checks because the Chariot is the Cannon’s screen.
  No practical task. The transfer item `i03l3-08` is Black to move at ply 67 (29 pieces) of the seeded self-play game 2600007. The 16 check items split 5 / 5 / 6 by objective,
  the last 6 critical (the battery defences). Two forms each use 6 own and 2 earlier items. Tests: `pilot-i03.test.ts` (combinations, mates, contrasts, answer decisions, texts) and `pilot-i03-defence.test.ts`
  (the 13 battery defences: one battery, COMPLETE accepted set at guard `{h: 3}`, >= 0 at 4, 6 and 8 plies, no one-point reply within 4 plies; the variety targets; one item
  alone: `-t "i03l3-04 "`), sharing `src/content/i03-test-lib.ts`. Rules beyond i02: win-material combinations and contrasts keep the learner >= 2 points up ON THE BOARD after every best reply and the
  recapture (A7/D, `netWinFailure`); with several accepted moves the accepted ones are at most 1/3 of the LEGAL moves; every battery method on the card and hint is accepted in some lesson item;
  a Chariot battery is tagged `i03.m3`, a Cannon battery `i03.m2` (never crossed). `npx tsx scripts/generate-i03.ts bat:ch --from N --count M` searches batteries (`scripts/i03-defset.ts` computes the complete
  accepted set); `screen:def` and the other profiles search the combinations. See `docs/curriculum-upgrade/coverage.md` (Intermediate) for the tables and counts.
- Unit `i04` (S3.5.d; `reviewed`, record `reviews/i04.json`, in the preview until the level release S3.8) is
  `src/content/lessons/i04-removing-defenders.json` + `assessment/i04-check.json` (16 items, 4 per objective, the four i04l4 items critical; two forms of
  6 own + 2 earlier items). Four lessons: remove the defender (6 practice), deflection and decoy (6; reuse of `u10l1#0`–`#2`, `u11l2#0`, `#1`; the card
  `i04l2-02` = `u11l2#0` shows the position of `i04l2-07` = `u11l2#1`, the one intended duplicate), overload (6), when the sacrifice fails (6; TR `i04l4-07`
  = ply 35 of the `i04-selfplay` game 4100081, i03's seeded game generator). Unit pool: `u11l2#2`, `#3`. No practical task. Positions: `src/content/i04-patterns.ts`
  (seed `"<n>:<profile>[:black]"`, profiles `rd` / `ov` / `df` / `mate`); `classify` names the motif from the engine's main line, and a Black item is
  classified through its Red original. Rules (`pilot-i04.test.ts`): unique first move, win-material ≥ 2 at 6 and 8 plies with A7/D after every best reply,
  no other move wins ≥ 2 at 6 plies, the direct capture of the target fails, remove-mates answered by the captured piece, tempting texts as i03; choices:
  b07.m1 = a capture of the defended target, i04.m1 = a check; i04.m2 = a nearer piece that does not defend. `pilot-i04-sac.test.ts`: no working sacrifice,
  an opponent threat, the losing check that offers a piece (`i04.m1`, `i04.r.sac`), accepted = guard {h: 3} + ≥ 0 at 4 and 6 plies + no reply ≥ 2 within 4 plies,
  ≤ 1/3 of the legal moves; quiet when every accepted move is quiet. Counts: `docs/curriculum-upgrade/coverage.md` ("Intermediate").
- Unit `i05` (S3.6.a; `reviewed`, record `reviews/i05.json`, in the preview until the level release S3.8) is
  `src/content/lessons/i05-cannon-mates.json` + `assessment/i05-check.json` (16 items: 3 · 3 · 3 · 7, the seven i05l4 items critical; two forms of 6 own +
  2 earlier items, at least 3 own `DE` items per form: `DEFENDER_UNITS` in `src/assessment/checks.ts`). Four lessons: Double Cannon (7 practice), Smothered
  General (7), Horse behind Cannon (7), defence (8); all 18 rows of `u7l1`–`u7l3` reused (T2), two new Black items per attack lesson; TR `i05l4-09` (Black,
  defend), and the fuller G0 attack `i05l4-10` (Red). No unit pool, no practical task. Positions: `src/content/i05-patterns.ts` (seed
  `"<n>:<profile>[:def|:after=<move>][:black]"`); `patternOf` names the pattern of a mate, `methodOf` the way a defence works. Both JSON files are written by
  `npx tsx scripts/build-i05.ts` with status `verified` (it resets approved statuses: edit JSON through it only before review). Decision rule
  (`pilot-i05-defence.test.ts`): accepted = no opponent mate within 2 + guard `{h: 3}` + ≥ 0 at 4 and 6 plies + no reply ≥ 2 within 4 plies.
  `i05.m3` (a check from the pattern is already mate) is an addition to 02 i05. Counts: `docs/curriculum-upgrade/coverage.md` ("Intermediate").
- Unit `i06` (S3.6.b; `reviewed`, record `reviews/i06.json`, in the preview until the level release S3.8) is
  `src/content/lessons/i06-horse-and-chariot-mates.json` + `assessment/i06-check.json` (16 items: 3 · 3 · 3 · 3 · 4, six attack and ten defence, all ten
  defending items critical; two forms of 6 own + 2 earlier items). Five lessons: Trough Horse (6 practice), Two Chariots (6), Chariot and Horse (6), the General joins
  the attack (7), stop it one move early (8); all 22 rows of `u8` reused (T2; `u8l3#3` / `#4` are the unit pool `i06-p01` / `-p02`); TR `i06l4-08` (Red, attack) and
  `i06l5-10` (Black, defend). No practical task. The item tables with their engine facts are in `docs/curriculum-upgrade/i06-plan.md`; `npx tsx scripts/generate-i06.ts plan`
  proves them again (keep the plan and `scripts/i06-items.ts` in step). `npx tsx scripts/build-i06.ts` writes both JSON files with status `verified` (it resets approved
  statuses). A pattern is named only from pieces the finished mate needs (`patternsOf`). Decision rule (`pilot-i06-defence.test.ts`): gains count from BEFORE the
  move, so an even exchange that stops the mate is a target (i04 / i05 count from after it: `dubious`); error = a forced mate within 2 or ≥ 1 lost at 6 plies; a position
  where the guard `{h: 3}` fails with less than 1 lost is not used, nor one whose verdicts do not last at 8 plies (`lasts`: accepted moves < 2 down, no refused move as good as an
  accepted one). `i06.m3` (any quiet preparing move is enough) is an addition to 02 i06: each contrast choice has two wrong checks (`i06.m1`) and one wrong quiet move.
  For attacks with no move count in the prompt, each rejected first move has a reply that rules out forced mate within four more moves (`holds`): `npx tsx scripts/generate-i06.ts slower`
  checks all alternatives in six board exercises; the tests check the tempting moves and the wrong options in the three contrast choices.
  Prompts of the pool, the transfer items and all G0 decisions do not say that there is a mate or a threat. Decisions: DECISIONS D19. Counts: `docs/curriculum-upgrade/coverage.md` ("Intermediate").
- Unit `i07` (S3.6.c; `reviewed`, record `reviews/i07.json`, in the preview until the level release S3.8) is
  `src/content/lessons/i07-tactical-defence.json` + `assessment/i07-check.json` (16 items, 4 per lesson; the 12 with a threatened mate in one are critical; two forms of 6 own + 2 earlier
  items). Four lessons: stop the threat (7 practice), defend by exchange (6), counter-threats (6), choose the defence (7, with the `line` `i07l4-04` and the hold task `i07-g1`: Black, F1, cap 4,
  R5 90 + R1 10, counter-threat predicate at the end; §5.7 passes at 20 seeds). Unit pool `i07-p01`–`-p03`. Only four old rows are used (cards `u9l3#0`, `u11l3#0`; repaired `u9l3#5`, `u11l3#1`): every stored
  answer of these lessons loses under the course's rule. Items with their engine facts: `docs/curriculum-upgrade/i07-plan.md`; `npx tsx scripts/generate-i07.ts plan` proves them again (keep the plan and
  `scripts/i07-items.ts` in step); `npx tsx scripts/build-i07.ts [ids]` writes both JSON files with status `verified` (it resets approved statuses). Decision rule (`pilot-i07-defence.test.ts`): the rule of i06,
  and an accepted CHECK must settle the matter, because perpetual check loses (`settles`: after each reply to an accepted check, the learner must have a non-checking move that preserves the result or a forced win within two moves). `generate-i07.ts deep` searches the 90 accepted moves listed in the plan's §7 ten plies deep (D20 no. 10): run it after changing a position. A decision has one clear threat (`threatOf`: mate in one,
  mate in two, or a fork that wins ≥ 2 points) and no win for the learner. Misconceptions follow from what a move does: `i07.m1` stops the threat without a check and loses, `i07.m2` threatens something and is too slow, `i07.m3`
  (an addition to 02 i07) loses despite taking a Chariot, Horse or Cannon worth at least the capturing piece's value minus half a point. Every G2 item and card shows the threat (`threat`). Decisions: DECISIONS D20. Counts: `docs/curriculum-upgrade/coverage.md` ("Intermediate").
- Unit `i08` (S3.7.a; `reviewed`, record `reviews/i08.json`, in the preview until the level release S3.8) is
  `src/content/lessons/i08-central-cannon.json` + `assessment/i08-check.json` (16 items, 4 per lesson, three critical; two forms of 6 own + 2 earlier items). Red only (02 i08). Four lessons: why the Central
  Cannon (5 practice), against the Screen Horses (5), other replies (the pilot `i08l3` of S2.15 with the task `i08-g1`, unchanged; `pilot-i08.test.ts`), aims after the opening (6). No unit pool. Items with their
  tables: `docs/curriculum-upgrade/i08-plan.md`; `npx tsx scripts/generate-i08.ts plan --fresh` proves them again; `npx tsx scripts/build-i08.ts` writes the new lessons and the pool with status `verified` (it resets approved
  statuses). Every position is a move sequence from the start and must not repeat a position of another pool (Basic's `b01-check` holds common ones). Table rule (`checkSpot` in `i08-test-lib.ts`): `target` = the graded predicate, `sound` =
  a known plan (C8=7, R2+6, R2+4, P7+1, P3+1) or a won Soldier, both less than a Soldier down at 4 and 6 plies, or again at 8 (the test lists those in `BACK`); at most 1/3 of the moves that are no errors are accepted (`i08l4-08`, any safe move: 1/3 of the legal moves), and every safe move that does what the prompt asks or follows a known plan is accepted (`missing`). `generate-i08.ts deep` searches the accepted moves 8 plies deep; a refused move with reason `later` is proven by Black's reply in `LATE` (test library). C5+4 is right only where no Horse can take back (`i08l1-06`, `i08l1-08`, `i08-c03`, `i08-c04`), else `i08.m2`. A new or changed text that names a
  move needs its line in `LINES`. Decisions: DECISIONS D21 (also the five weak rows of `i08-g1`, a follow-up before S3.8). Counts: `docs/curriculum-upgrade/coverage.md` ("Intermediate").
- Unit `i09` (S3.7.b; `reviewed`, record `reviews/i09.json`, in the preview until the level release S3.8) is
  `src/content/lessons/i09-screen-horses.json` + `assessment/i09-check.json` (16 items, 4 per lesson, three critical; two forms of 6 own + 2 earlier items). Black only (02 i09), the counterpart of i08. Four lessons of 2 cards and
  5 or 6 practice items: why the Screen Horses, developing the rest, counterplay, when Red deviates (with the task `i09-g1`: Black, F5, R6 50 + R1 50, cap 10, L 6, seven scripted lines, three set-ups of Red; §5.7 passes at 20 seeds, item 3 n/a by ruling D). No unit pool.
  Items with their tables: `docs/curriculum-upgrade/i09-plan.md`; `npx tsx scripts/generate-i09.ts plan --fresh` proves them again; `npx tsx scripts/build-i09.ts` writes both JSON files with status `verified` (it resets approved statuses). Table rule
  (`checkSpot` in `i09-test-lib.ts`): the rule of i08 with one job per prompt (`GOAL`), and every accepted move holds at 8 plies; known plans (`sound`) only in the task. The task accepts the standard second Horse although Red can win a Soldier with C8=7 (`STANDARD`). After a change of a position, find `BACK` and `LATE`
  in `i09-proofs.ts` again. `i09.m3` (a move that is normal in one line is good against every set-up of Red) is an addition to 02 i09. A new or changed text that names a move needs its line in `LINES`. Decisions: DECISIONS D22. Counts: `docs/curriculum-upgrade/coverage.md` ("Intermediate").
- Unit `i10` (S3.7.c; `reviewed`, record `reviews/i10.json`, in the preview until the level release S3.8) is
  `src/content/lessons/i10-elementary-endgames.json` + `assessment/i10-check.json` (16 items, 4 per lesson, three critical; two forms of 6 own + 2 earlier items). Both colours, winning and holding. Four lessons of 2 or 3 cards and 6 or 7 practice items: the General
  as a fighter, Soldiers and the bare General, the Chariot finishes, restrict first (with the task `i10-g1`: Red, convert, F1c, cap 12, R4 90 + R1 10, `measured`; §5.7 passes at 20 seeds, item 3 n/a by ruling F). No unit pool, no reuse. Items with their tables: `docs/curriculum-upgrade/i10-plan.md`;
  `npx tsx scripts/generate-i10.ts plan` proves them again; `npx tsx scripts/build-i10.ts` writes both JSON files with status `verified` (it resets approved statuses). Positions have at most five pieces, so every result is exact: complete endgame tables (`endgame-table.ts`), no search depth. Table rule
  (`checkSpot` in `i10-test-lib.ts`): `target` = the fastest win, or every winning move that leaves at most `max` points (`objective` `restricts`), or for the holder every move after which nobody can force a win; `dubious` = a slower win (never in the pool); `error` = the win is gone or the holder loses. Most games end without a
  legal move and without check: texts then say "no legal move, so you win", never "checkmate", and "the win can no longer be forced", never "draw". `i10.m3` (the Soldier should always go forward) is an addition to 02 i10. A new or changed text that names a move or makes a claim needs its line in `LINES` or `SAYS`
  (`pilot-i10-texts.test.ts`, marks explained there). Decisions: DECISIONS D23. Counts: `docs/curriculum-upgrade/coverage.md` ("Intermediate").
- Unit `i11` (S3.7.d; `reviewed`, record `reviews/i11.json`, in the preview until the level release S3.8) is
  `src/content/lessons/i11-into-the-middlegame.json` + `assessment/i11-check.json` (16 items, 4 per lesson, three critical; two forms of 6 own + 2 earlier items). Both colours. Four lessons of 2 cards and 5 or 6 practice items: is development finished
  (an exact checklist: both Chariots off their corners, both Horses off the back rank, an Advisor in the middle of the palace or an Elephant in the centre), choosing a target, into the middlegame as Red (with the task `i11-g1`) and as Black (`i11-g2`). Both tasks: F5, R6 40 + R3 35 + R1 25, cap 8, L 6;
  `objective` grades one move, `plan` (`attacks {min: 2}`) the last position; two reference lines with different targets; §5.7 passes at 20 seeds, item 3 n/a by ruling D. No unit pool, no reuse. Items with their tables: `docs/curriculum-upgrade/i11-plan.md`; `npx tsx scripts/generate-i11.ts plan --fresh` proves them
  again; `npx tsx scripts/build-i11.ts` writes both JSON files with status `verified` (it resets approved statuses). Table rule (`checkSpot` in `i11-test-lib.ts`): the rule of i09 with five jobs (`ASK`: an open point of the checklist, a Soldier without a guard, a second attacker, a third attacker, or a piece
  from home / a second attacker); known plans (`sound`) only in the tasks. After a change of a position, find `BACK` and `LATE` in `i11-proofs.ts` again. `i11.m3` (the most valuable piece is the best target) is an addition to 02 i11. A new or changed text that names a move needs its line in `LINES`, any other
  claim its check in `SAYS` (`pilot-i11-texts.test.ts`). Decisions: DECISIONS D24. Counts: `docs/curriculum-upgrade/coverage.md` ("Intermediate").
- Pilot `a03` (S2.16: `a03l1`–`a03l3` + `a03-g1`, both colours) is `src/content/lessons/a03-improving-pieces.json`, with the
  first assessment pools `assessment/a03-check.json`, `pa.json` (slice), `i01-check.json`, `b08-check.json` (all `verified`);
  `src/content/pilot-a03.test.ts`. A pool `decision` / `line` carries no predicate (its `objective` is the lesson id; every
  accepted row is authored); placement records live in `reviews/<pool>.json` (`pa.json`: `pa-NN`, `pa-gN`).
- Pilot `a07` (S2.17: `a07l4` + `a07-g1`, Black) is `src/content/lessons/a07-positional-defence.json` (`verified` until
  review): positions from seeded Central Cannon games; `decision` tables accept every safe move (guard + depth 2 and 4
  > −1) and every win ≥ T; `a07-g1` is a hold task (R5 90 + R1 10, holding predicate `threat {created}` on any move)
  whose threat tree has narrow hold nodes (every safe move continues) and a selective counterplay node (objective =
  the holding predicate). `src/content/pilot-a07.test.ts`.
- Placement pools `pb` (S3.4.a; 60 items, 6 per Basic unit, owner decision O1) and `pb-g` (`pb-g1` Red ≡ `b10-g1`,
  `pb-g2` Black ≡ `b10-g2`, full games F2) are `src/content/assessment/pb.json` / `pb-g.json` (`published` since REL-1); `src/content/pilot-pb.test.ts` pins the per-unit counts, strands (RS 29, TC 8, OD 8, PA 4, DE 11), the
  b09/b10 table rule on every decision, captures / escapes / mates by the engine, and that J1 / J2 over Basic build.
  A pool `play` task drops its pool metadata (`unit`, lesson `objective`, `equivalentOf`, `slot`) before validation and
  may not use R3 or a line share (its `objective` is the lesson id). Counts: `docs/curriculum-upgrade/coverage.md`.
- Exam pool `xb` (S3.4.b; `src/content/assessment/xb.json`, `published` since REL-1; coverage.md "Level exam xb"):
  the F3 slots of `EXAM_SLOTS_UNDER_F.basics`: `xb-g1` Red / `xb-g2` Black full games (rubric of `b10-g1` / `b10-g2`, F2),
  `xb-g3` / `xb-g4` hold tasks (F1: R5 90 + R1 10, counterplay predicate `threat {h 1, k 1, T 1, created}`, both Black), `xb-r1`
  an R7 review of a Black game. All pass §5.7 at 20 seeds; `src/content/pilot-xb.test.ts`. A pool `review` is not part of the
  position corpus (it starts from a start position like a game). The exam grants `applied[xb]` with fallback `F3`.
  The pool is fixed (each slot holds exactly its count): retakes replay the same 5 tasks, all exposed; the half-exposed
  retake rule does NOT hold for `xb` (DECISIONS D18).
- `verify-practical.ts` reports §5.7 item 3 as `N/A (R6 gate)` instead of FAIL when `narrowPositionsRuling` (ruling A,
  S2.14 content review) holds, or `N/A (ruling D)` for F5 / F2b tasks whose level h ≥ the partner depth (then N2 voids ≤ 1/5
  too; the task text discloses that the continuation partner adds no pressure), or `N/A (ruling F)` (`narrowRulingF`, S2.16)
  for R3/R4 tasks whose maximum score without the objective is below the pass mark, whose reference path has ≥ 3 learner
  tree nodes each crediting ≤ 1/3 of the guard-passing moves, and whose items 4 and 6 pass; otherwise the
  3-narrow-positions rule applies.
- Partner regime: `PARTNER_REGIME` = `fallback` (S2.18: `pressing` not validated, DECISIONS D16; re-validation needs the D16 checklist). Task kind → chain in `partnerPlan` (03 §5.2): F1 (tree →
  forcing-attack(2), the task ends when it hands over), F1c (tree → forcing-attack(2) → resist mode k = d = 2), F2
  (safe-sparring(2, 1.0)), F2b (tree + line share), F5 (tree → safe-sparring(2, τ)), drills safe-sparring(2, τ);
  τ = 1.0 Basic, 0.5 above. F3/F4: `EXAM_SLOTS_UNDER_F` + `levelReachable`. `scoringWeights` applies the F scoring.
- A run is a JSON `TaskState` saved after every move (`createPlayRepository`, key `play.inProgress.v1`, local only;
  reset progress clears it) and resumed by `parseTaskState`. Each learner move's signals (level guard, h = 2 above
  Basic) are computed during the game in the Worker; a not-checked signal or a partner safety-net move voids the run
  (no grant). The material rule and final facts run inside the async turn functions (after "Checking…").
- The learner's third occurrence goes through `checkLearnerMove` (refusal text); an only-move / all-fail-guard move
  that loses by perpetual check asks for confirmation (`play.warn.ownPerpetualCheck`). Greedy/restricted partners show
  only their own disclosure.
- `LessonPlayer` emits `{ type: 'applied', taskId, grant }` for a passed, non-voided practice task (grant records the
  fallback); the attempt record gets `score`, `fallback`, `path`, `runs`, `voidedRuns`. App persists it (S2.13).
  The result panel never shows the fallback code (F1/F5…) to learners, and a voided run neither says "scored now"
  (`play.end.over` instead) nor shows the fallback line (S2.19 W4/W5).
- In any test (`test` or `assessment`) a practical task is ONE run: a failed run offers no new game; only a voided run may
  be replayed, once. In the legacy jump test a failed (not voided) run costs a test life. Run counts live in the screen
  only and reset on reload; no credit or grant depends on them (a reload abandons the whole assessment).
- `review` (`ReviewExercise`): authored game `moves`, 1–3 `turningPoints { ply, category, table }` (validated: learner
  moves, the level's signals detect the category, largest first, the game move not accepted). R7 = 40 + 40 + 20.

## Assessment engine (curriculum upgrade, S2.13; 03 §2–§4, §6, §7, §9)

- Pools: `src/content/assessment/<pool>.json` (`AssessmentPool` in types.ts): `check` (`b09-check`, items `b09-cNN`,
  `unit`, `primaryStrand`), `placement` (`pb`…`pe`, items `pb-NN`; no `pm`), `placement-practical` (`pb-g`, items
  `pb-gN` with `equivalentOf` = the unit task), `exam` (`xb`…, items `xb-gN` / `xb-rN` with a `slot` of exams.ts).
  Every item: all new-course metadata + `unit` + `objective` (lesson id); RS placement items only in `pb` (`fullBoard`
  ones tagged b08). Interleaved check items live in their own unit's check pool; a check interleaves (03 §4.1) from the
  check pools of units earlier in the path AND of units not in the path that come earlier in course order (level rank,
  then unit number: `unitBefore` in assessmentRuns.ts; e.g. b08 / i01 for the pilot a03 check). Served only `published` (`reviewed` in
  the preview) for levels the path shows; the release test needs an approving record per served item (placement ids
  `pa-NN` / `pa-gN` live in `reviews/<pool>.json`, e.g. `reviews/pa.json`; S2.16). `npx vitest run src/content` validates.
- Assessments run in `LessonPlayer`'s `assessment` mode (no hearts/lives, no hints, no retries: a wrong first answer's
  red button is "Continue"; records get that mode). The item's authored feedback parts (purpose, key reply, common
  error, tempting alternative) and each choice option's feedback are NOT shown in assessments (S2.19 W3: they name
  the accepted moves of pool items),
  and a checked selection marks only the learner's picks, never the missed points; right / wrong, the played row's
  reason and the refutation stay. The intro counts practical tasks apart from questions. No XP, no hearts, available at 0 hearts; `src/assessment` never
  imports gamification. Every answer is logged (annotated with `strand`, `unit`, `objective`, `formId`) and its item
  marked exposed. Summaries (`form: true` attempt-log entries: check outcome + failed items, placement `started` /
  end) drive the retake rules locally.
- Unit checks (Home "Unit check" on new-course units with a pool): mastery ≥ 80 exact + every critical item; voided
  answers leave the score; a voided critical item, or voids breaking §4.1 coverage (an objective with no scorable item,
  < 6 scorable own items, short form < 4) = incomplete (retake at once). Failed — or quit after a non-voided wrong
  answer — → Home "Mastery: not mastered yet" + remediation practice (lessons' G1/G0 items not right first time + learn
  cards of the misconception; no hearts, works at 0 hearts) → retake.
- Placement voids: items keep their fixed share of the total (no practical inflation); more than a quarter of a strand
  voided (any in a strand of < 4), a voided critical item or a still-voided practical task = "could not be assessed".
- Jump-ahead: legacy tracks keep the old jump test (05 P5). New-course tracks: J2 when the served pools build a form;
  never inside Master; J1 from the "jump to <level>" banner when a form exists. J2 assembly (O1, D17; `assembleJ2`):
  unexposed placement items of the skipped units (one per unit first), then exposed placement items (≤ half the form),
  then the fewest unexposed check-pool items of the skipped units (`j2TopUp`); check items are never served exposed and
  every skipped unit needs ≥ 1 placement item in the form. Without a form, a published level (`gatedLevels`) shows
  "test-out unavailable" (`JumpInfo` `unavailable`, `placement.unavailable`), never the old jump test; unpublished
  levels (the preview) still fall back to it. Topped-up items are marked exposed like any answer. Pass → skipped
  lessons completed (`placement`), covered units mastered (`placement`), the practical task's `equivalentOf` applied
  (`via: placement`, `equivalentOf` = the placement task). One attempt per target per local day (counted at Start;
  "could not be assessed" releases it).
- Level entry gate (PD-35): `lessonStates(units, completed, gated)` with `gated` = published new-course levels of
  `CURRENT_RELEASE` (REL-1: `basics`; none in REL-0 or REL-P; the course preview is not gated).
- Exams (`xb` games one per colour in both regimes): grants `applied[xb…]` with `fallback: 'F3'` (`xb`) / `'F4'` while `PARTNER_REGIME` is `fallback`; `xm` also
  masters `m09`. Home shows level status + "Level exam" only when an exam pool exists for the level.
- Home (new-course units only): completed / mastered (how) / applied lines, "Mastery: not assessed yet" (also for
  migrated completion, T16), "More practice" for unit pools (MU1, hearts as lessons, no XP). Warm-up after 30 days
  without activity (attempt log) with mastered units: unexposed check items, suggestions only (UA1 default).
- MU4: a new-course lesson earns first-completion XP (10) until it has a STORED completion grant (migrated completion
  does not count); legacy lessons keep the v1 rule.

## Learning records (curriculum upgrade)

- New-course progress is stored through `createLearningRepository` under `learning.records.v1` (completed /
  mastered / applied with provenance, plus the exposed item set; additive changes only, unknown fields and a higher
  `schema` are preserved) and `learning.attempts.v1` (attempt log, local only, newest 2,000). A stored value that is
  not a JSON object reads as empty and is copied to `learning.records.v1.backup` on the next write.
- New-course ids are never written to `progress.completedLessons.v1`. Legacy completion is derived at read time
  (`completedView` in `src/progress/legacy.ts`) and never stored; loading writes nothing. Each release that retires
  legacy lessons adds their `LEGACY_MAP` entries and bumps `LEGACY_MAP_VERSION` (corrections only add targets).
- Reset progress clears the v1 completed list, the records, the attempt log and practical games in progress; puzzles, settings and gamification
  are untouched. Design: `docs/curriculum-upgrade/design/05-migration.md` §8.

## XP, hearts, daily goal and streak

- Rules live in `src/gamification/rules.ts` (documented at the top of the file); the clock is injected
  (`App` takes an optional `now: () => Date`, tests pass a fixed one). Days are the device's local date.
- XP: lesson first completion 10, replay 5, first puzzle solve 5 (no difficulty bonus), reveal/re-solve 0.
- Hearts: max 5, −1 per wrong lesson answer, +1 every 30 min computed from timestamps. At 0 hearts no
  lesson can be started (the current lesson can still be finished); puzzles never cost hearts.
- Daily goal 10/20/30/50 XP (default 20), met when today's XP ≥ goal; the streak counts consecutive met days.
- A clock that goes backwards never grants hearts and never breaks or extends a streak.
- State is stored as one JSON value under `gamification.state.v1` via `createGamificationRepository`.

## Sound, animation and phone layout

- Sound effects (`correct`, `wrong`, `move`, `capture`, `complete`) are synthesized with Web Audio in
  `src/sound/player.ts`: no audio assets, so no licences. Components call `useSound().play(effect)`.
- The AudioContext is created/resumed only in `unlock()`, run from pointerdown/keydown listeners
  (autoplay policy). When muted (`settings.muted.v1` via `createSettingsRepository`), `unlock()` does
  nothing, so a stored mute means no audio at all. Without Web Audio (Node/jsdom) it is a silent no-op.
  `App` takes an optional `audio` factory; tests inject `createFakeAudio()` from `src/sound/fake-audio.ts`.
- Animations are CSS classes in `src/index.css` (`piece-slide`, `piece-captured`, `feedback-in`,
  `feedback-pop`, `feedback-shake`, `celebrate-pop`, `confetti-piece`, `heart-lost`). Every one must be
  switched off in the `prefers-reduced-motion` block, and Tailwind `animate-*` must be `motion-safe:`
  (`src/motion.test.ts` enforces both).
- Fixed footers: the players measure the footer (`useElementHeight`) and render a spacer of that height
  after the board, and `.board-fit` caps the board so it fits above the footer on short screens. Do not
  go back to fixed `pb-*` guesses. Fixed bars add safe-area insets (`.safe-px`, `env(safe-area-inset-*)`).
- `npm run ui:check` uses ports 4199/4198; if another preview holds them, pass `-- --port N --fixture-port M`.
- `npm run ui:check` fails on horizontal scroll, controls under 44px or clipped at the edge, and a fixed
  bar covering the board's last row. Run it at 320, 360, 414 wide and in landscape (`--width 740 --height 360`).

## Account login and sync (optional)

- Off unless BOTH `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` are set at build time. Without them
  there is no account UI and the build contains no Supabase code (the `import.meta.env` check in
  `main.tsx` is folded away). With them, `@supabase/supabase-js` is a separate lazy chunk.
- The app works unchanged when signed out. Local data (src/storage) is always the source of truth for
  the UI: `App` reads/writes through `account.store`, a wrapper that schedules a sync 2 s after a
  meaningful local change. A sync pulls the account row, merges, writes the merge locally (then the UI
  re-reads via `onDataChanged`) and pushes it. It also runs on sign-in / app start with a session and
  when the device comes back online. Errors never reach gameplay; they only show as a sync status.
- Components get an `AccountService` (`App`'s optional `account` prop) and never import Supabase.
  Tests use `createFakeBackend()` from `src/sync/fake-backend.ts` or a fake Supabase client: no network.
- **Merge rule** (`src/sync/merge.ts`): completed lessons / solved puzzles = union; XP = per-day max,
  total = max of the XP older than the per-day history + sum of merged days (never below either total);
  streak = the side with the later `lastGoalDay` (same day: longer streak), best streak = max;
  hearts = refill both by time, then the side with FEWER hearts (sync never grants hearts);
  language, sound and daily goal = this device's value, the account's only fills in missing ones.
  Corrupt or missing remote fields are ignored. Idempotent; commutative except the preferences.
  Union cannot express deletion: "Reset progress" while signed in is undone by the next sync.
- **Learning records (`data_v2`).** The whole `learning.records.v1` value syncs in a separate column,
  `progress.data_v2` (migration `supabase/migrations/20261023000000_progress_data_v2.sql`); the attempt log stays
  local. `data` keeps the v1 `RemoteData` shape for older builds, which read and upsert only `{ user_id, data }` and
  so should leave `data_v2` untouched (confirmed only by T15 below). Pull = `select('data, data_v2')`, push =
  `{ user_id, data, data_v2 }`. Merge (`src/sync/merge-records.ts`): completed = union, same id → earlier `at`, then
  `lesson` before `placement`, then JSON order (`betterCompletion`, also used locally by `grantCompletion`);
  mastered / applied = higher score, then later `at`, then JSON order (never lowered); exposed = union; schema = max;
  unknown top-level fields = local value, else remote; corrupt remote data ignored field by field. Both fingerprint
  uses (scheduled-sync skip and push skip) include the records; a null or corrupt remote `data_v2` is overwritten.
  New enum values in a grant (e.g. a new `via`) are a **breaking** change: older new-format builds drop entries they
  do not recognise and would push them away — use a new key/column instead (05 §8.9 additive-only rule).
- **Missing `data_v2` column** (migration not run): pull falls back to `select('data')`, push to `{ user_id, data }`
  (PostgreSQL `42703` / PostgREST `PGRST204`, remembered until the next app start, so a stale schema cache right
  after the migration shows a sync error until restart). v1 data still syncs, records stay on the device, status
  shows `error`.
- **Owner action before any deploy that writes `data_v2`:** run the new migration on the real project, then pass
  T15 steps 3–5. The automated tests use a fake backend; T15 is the only check against real PostgREST
  (curriculum-upgrade 04 R5 / 05 MU2).

**T15 (manual; real Supabase project or `supabase start`)**

1. Apply `supabase/migrations/*.sql` in order. Check that `select column_name, is_nullable, column_default from
   information_schema.columns where table_name = 'progress'` lists `data_v2`, nullable, no default, and that the
   API sees it (the migration runs `notify pgrst, 'reload schema'`; otherwise wait a minute).
2. Sign in as user A in a build that writes `data_v2` (`.env.local`, `npm run dev`). Create a record (complete
   something that writes `learning.records.v1`, or set `duohuygo:learning.records.v1` by hand in devtools) and let
   it sync. Check in the table editor that A's row has `data_v2`.
3. **Update keeps `data_v2`:** run the previous build (e.g. `git worktree add ../xq-old <commit before S2.11>` and
   `npm run dev` there; it uses supabase-js single-object upsert with `onConflict: 'user_id'`), sign in as A and
   complete a lesson. `select data_v2::text from progress where user_id = '<A>'` before and after must be identical,
   while `data` changed. (Alternatively curl with `Prefer: resolution=merge-duplicates` and `on_conflict=user_id`.)
4. **Insert gives null:** with the previous build, sign in as a new user B and sync once: B's row has `data_v2`
   null. Then sign in as B with the new build: `data_v2` is filled in.
5. **RLS on both columns** with B's access token and the anon key (curl `/rest/v1/progress`): selecting A's row
   (`select=data,data_v2&user_id=eq.<A>`) returns nothing; an update or upsert of A's row (including an insert with
   A's `user_id`) affects 0 rows or is rejected; with the anon key alone, nothing is returned.
6. **Fallback codes:** on a scratch project without the new migration, sync with the new build: status shows the
   sync error, `data` still updates. Record the exact code and message of the select and the upsert errors; if they
   are not `42703` / `PGRST204` and the message check also fails, fix `isMissingColumnError` in `src/sync/supabase.ts`
   before deploying.
7. Record date, project and pass/fail of steps 3–6 in `docs/curriculum-upgrade/STATUS.md`. **Do not deploy a build
   that writes `data_v2` until the migration is applied and steps 3–5 pass.**
- Logging out (`signOut({ scope: 'local' })`) keeps local progress. The auth session is stored through
  `createLocalStore('duohuygo:auth:')`. Magic links use the implicit flow (works when the email opens
  in another browser); the session arriving in the URL is picked up by supabase-js and the URL cleaned.

Setup:

1. Create a free project at supabase.com. In the SQL editor run `supabase/migrations/*.sql` in order (the
   `data_v2` migration must run BEFORE deploying a build that writes it)
   (or `supabase db push` with the Supabase CLI). It creates `public.progress` with RLS: a user can
   select / insert / update only the row where `user_id = auth.uid()`.
2. Authentication → Providers: keep Email enabled (magic link). Authentication → URL Configuration:
   set the Site URL to the deployed app URL and add every app URL to Redirect URLs, including the
   sub-path, e.g. `https://<user>.github.io/<repo>/` and `http://localhost:5173/` (the redirect is the
   app's origin + Vite base path).
3. Locally: copy `.env.example` to `.env.local` and fill in Project URL and the anon public key
   (Project Settings → API). `.env*` files are git-ignored except the example.
4. On the static host (e.g. GitHub Pages via Actions, Netlify, Vercel), set the same two variables in
   the build environment. They are public client values; the data is protected by RLS. Never use the
   service-role key in the app. Verify both builds: `npm run build` and
   `VITE_SUPABASE_URL=https://example.supabase.co VITE_SUPABASE_ANON_KEY=dummy npm run build`.

## Deployment (GitHub Pages)

- `.github/workflows/deploy.yml` runs on every push to `main` (and manually via "Run workflow"): `npm ci`,
  `npm test`, `npm run build`, then publishes `dist/` to **https://baohuytran.github.io/duohuygo-xiangqi/**.
  `base: './'` in `vite.config.ts` makes the build work under that sub-path, including the service worker.
- One-time repo setup:
  1. Settings → Pages → Source: **GitHub Actions**.
  2. `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` as **Variables** (preferred) or **Secrets**, either on the
     `github-pages` environment (Settings → Environments → github-pages; this is where they are set today) or at
     repository level (Settings → Secrets and variables → Actions). The single deploy job runs in that
     environment, so both places work. Without them the site deploys without the account feature and the
     "Check Supabase settings" step shows a warning. After changing them, re-run the workflow
     (Actions → Deploy to GitHub Pages → Run workflow).
- Supabase → Authentication → URL Configuration: Site URL `https://baohuytran.github.io/duohuygo-xiangqi/`,
  Redirect URLs: that URL plus `http://localhost:5173/` for local development.
- Locally, put the same two values in `.env.local` (git-ignored) to run the account feature with `npm run dev`.

## Engine conventions

- Square index = `rank * 9 + file`. Files `a..i` left to right from Red's side; ranks `0..9` with
  rank 0 = Red's back rank. Square names are ICCS style: Red general starts on `e0`, Black on `e9`.
- FEN lists rank 9 first. Uppercase = Red. Letters `k a b n r c p` (`e`/`h` accepted as aliases).
  Side to move `w` (or `r`) = Red, `b` = Black.
- Positions are immutable from the outside: `makeMove` returns a new `Position`.
- The flying-general rule is handled inside `isGeneralAttacked` (the enemy general "attacks" along an open file).
- Stalemate is a loss for the side to move (`gameStatus` returns `{ kind: 'stalemate', winner }`).
- Not implemented yet: perpetual check/chase rules, repetition, move-count draws.
- Perft from the start position must equal 44 / 1,920 / 79,666 / 3,290,240 (depths 1–4).
