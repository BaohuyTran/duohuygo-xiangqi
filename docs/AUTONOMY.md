# Autonomous development and delivery

Owner amendment of 2026-12-09: development runs on its own from requirement to production. The owner gives product
requirements and direction, reviews the deployed product and gives feedback. The owner does not review code, approve
PRs, merge, deploy or watch CI. This file is the design, the one-time setup and the activation record.

```
Requirement → agent implements on a branch → local checks → PR to main
  → CI gates + AI review (required checks) → autofix loop on failure (≤ 3)
  → GitHub auto-merge (squash, branch deleted) → deploy to GitHub Pages
  → post-deploy smoke test (rollback on failure) → delivery report → owner reviews the product
```

## Pieces

| Piece | Where | Runs | Authority |
| --- | --- | --- | --- |
| Quality gates | `.github/workflows/ci.yml` | every PR push (`pull_request`) | read-only `GITHUB_TOKEN` |
| AI review | `.github/workflows/ai-review.yml`, policy `.github/review/POLICY.md`, parser `.github/review/verdict.mjs` | every PR push (`workflow_run` when CI starts: workflow, policy and parser from **main**) | sets the `ai-review` commit status; reads the PR as data; no write tools |
| Auto-merge | `.github/workflows/automerge.yml` | CI starts for a PR (`workflow_run`) | enables GitHub auto-merge with `AUTOMATION_TOKEN` |
| Autofix loop | `.github/workflows/autofix.yml`, instructions `.github/review/AUTOFIX.md` | CI or AI review failed (`workflow_run`, from main) | pushes fixes to the PR branch with `AUTOMATION_TOKEN` |
| Deploy + smoke + rollback | `.github/workflows/deploy.yml`, `.github/scripts/smoke.mjs` | push to main | Pages deploy; `version.json` stamp; smoke; one rollback |
| Merge policy | ruleset `main-autonomy` on `main` (GitHub settings) | always | blocks direct pushes and merges until all required checks pass |

**Required checks** (ruleset): `protected-paths`, `lint-typecheck`, `unit-tests`, `build-e2e` (production builds, phone
UI check, preview walkthrough at 5 viewports, offline PWA check) and the commit status `ai-review`. No human approval.
Squash merge only; merged branches are deleted.

**Everything runs inside GitHub Actions** (no session needed): gates, review, auto-merge, autofix, deploy, smoke and
rollback. **A Claude Code session is needed only to start work**: take a requirement, implement it, open the PR, and
write the delivery report after the deploy. Public repository, so Actions minutes cost nothing; the AI steps use the
owner's Claude subscription (no extra paid service).

## Trust model

- **Separate authority.** The implementer (session or autofix) can push branches and open PRs, but cannot set the
  `ai-review` status (its token has no commit-status permission) and cannot edit workflows (no workflows permission;
  GitHub refuses the push). The reviewer has read-only tools and no token that writes code; only the trusted step after
  it sets the status. Only GitHub merges, and only when the ruleset is satisfied.
- **The reviewer cannot be edited by the PR it reviews.** `workflow_run` (started when CI starts for the PR) runs the
  workflow, the policy and the verdict parser from main. (GitHub blocks `pull_request_target` on public repositories by
  default, so it is not used.) The PR head is checked out into `pr/` as data and never installed or executed.
- **Fail closed.** Missing token, error, timeout, no verdict block, invalid JSON, or a PASS that lists a blocking
  finding → `failure`; a run that dies leaves `pending`. Both block the merge. Each push starts a new review, and a
  status belongs to one commit, so an old verdict never covers a new head.
- **Prompt injection.** PR text, code, comments and logs are data for both agents; the policy says so and treats an
  attempt as a blocking finding. Residual risk: the reviewer reads the repository's `CLAUDE.md` files; the deterministic
  gates still have to pass on their own.
- **Protected infrastructure.** `protected-paths` fails any PR that changes `.github/` or `.claude/`, so such a PR can
  never auto-merge; autofix skips it. Infrastructure changes need the owner's authorization and are merged by hand with
  the admin bypass. Routine work never uses the bypass.
- **Secrets.** Forks never get secrets (same-repository PRs only). No production credential reaches PR code: the deploy
  runs only on main after merge. The Supabase values are public client values.

## Fix loop rules

On a failed CI or AI review run for an open PR's current head, `autofix.yml` records an attempt (a marked PR comment),
gives the agent the failed log and the latest review findings, and lets it fix, run the fast checks, commit (`autofix:`)
and push. The push re-runs CI and review. After **three** attempts the PR gets `autofix-exhausted` and a comment and
stays open with all work kept. The agent must not weaken tests, disable checks, edit `.github/` / `.claude/`, change
`src/engine` behaviour, force-push or merge (`.github/review/AUTOFIX.md`). Labels `no-autofix` and `no-automerge` turn
the loop or auto-merge off for one PR.

## Deployment checks

The deploy writes `version.json` (`{"sha": …}`). `smoke.mjs` waits (≤ 10 min) until the live site reports that commit,
checks `index.html`, the manifest, the service worker and the icons, then loads the app at phone width: no page or
console errors, no failed same-origin requests, Home shows the path, a lesson opens, the Puzzles tab opens. If the smoke
test fails, `rollback` rebuilds and redeploys the latest successful release once and the run stays failed: the task is
not delivered, and the session reports it.

## Task completion (DONE)

Implementation complete, regression tests added, all required checks and the AI review passed, PR auto-merged, deploy
and smoke test passed, docs and task status updated. The delivery report gives: what was built, PR link, merge commit,
test results, AI review result, deployment result, <https://baohuytran.github.io/duohuygo-xiangqi/>, remaining
limitations. "PR ready" or "merged" alone is not done.

## One-time setup (owner)

1. **`CLAUDE_CODE_OAUTH_TOKEN`**: on your computer run `claude setup-token`, then GitHub → repository → Settings →
   Secrets and variables → Actions → New repository secret. Shares your plan's usage limits: when a limit is hit, the
   review fails closed and the PR waits; push again or re-run the job after the reset.
2. **`AUTOMATION_TOKEN`**: GitHub → Settings (your account) → Developer settings → Fine-grained tokens → Generate:
   repository access *only* `duohuygo-xiangqi`; permissions **Contents: read and write, Pull requests: read and write,
   Issues: read and write** (Metadata: read is automatic). Do **not** grant Workflows, Commit statuses or
   Administration. Save it as repository secret `AUTOMATION_TOKEN`. Renew before it expires.

Done by the session (admin API): repository settings `allow_auto_merge`, `delete_branch_on_merge`, squash only; the
ruleset `main-autonomy`. Nothing else external; no new paid service.

## Activation record

- 2026-12-09: owner choices: subscription token for the AI steps, GitHub Actions autofix agent, activate as soon as the
  gates are proven. Pipeline files added.
- Activation steps: (1) infrastructure PR merged by the owner-authorized admin bypass; (2) owner adds the two secrets;
  (3) a test PR proves gates → review → auto-merge → deploy → smoke; (4) the session turns on the settings and the
  ruleset. Status of each step: see `docs/curriculum-upgrade/STATUS.md`.
- 2026-12-09: step 1 done (PR #11 squash-merged; CI gates proven on it: lint-typecheck, unit-tests, build-e2e green,
  protected-paths red by design). Step 2 done (owner). The session's proxy refuses repository-settings and ruleset
  writes, so step 4 is done by the owner in the GitHub UI ("Owner switch-on" below). Step 4 done by the owner
  (settings + ruleset `main-autonomy` active). Test PR #12: CI green, deploy + smoke of main passed, but the AI review
  and auto-merge never started: GitHub restricts `pull_request_target` on public repositories by default. Both now run
  on `workflow_run` (CI requested) instead; no owner setting needed.

## Owner switch-on (GitHub UI, once)

1. Settings → General → Pull Requests: tick **Allow auto-merge** and **Automatically delete head branches**; keep only
   **Allow squash merging**.
2. Settings → Rules → Rulesets → New branch ruleset: name `main-autonomy`, enforcement **Active**, target **Default
   branch**; bypass list: **Repository admin**, mode **For pull requests only**; rules: **Restrict deletions**, **Block
   force pushes**, **Require a pull request before merging** (0 approvals, allowed merge method: Squash), **Require
   status checks to pass** with `protected-paths`, `lint-typecheck`, `unit-tests`, `build-e2e`, `ai-review` (leave
   "require branches to be up to date" off).
- 2026-12-10: PR #12 merged (admin bypass, infra). Test PR #13 (this record, docs only) is the first PR through the full
  chain: CI gates → AI review → auto-merge → deploy → smoke.
- 2026-12-10: PR #13 merged (admin bypass: it also fixed the review workspace, claude-code-action needs a git repository
  at the root). The two secrets had been saved as github-pages environment secrets; the owner moved them to repository
  secrets. Test PR #14 (this record) re-runs the full chain.
