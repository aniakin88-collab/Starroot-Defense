# Development Log

## 2026-12-28 — Repository bootstrap and first playable slice

### Repository
- Private repository: `aniakin88-collab/Starroot-Defense`
- Stable branch: `main`
- Integration branch: `develop`
- Workflow: scoped commits on `develop`; promote only verified milestones to `main`.

### Changes committed
- `README.md` — product vision, gameplay requirements, quality bar, repository rules, and staged implementation sequence.
- `docs/GAME_DESIGN.md` — core loop, unit roles, campaign target, readability principles, and vertical-slice acceptance criteria.
- `docs/ART_DIRECTION.md` — original cosmic garden art direction and asset-state tracking rules.
- `docs/ROADMAP.md` — staged production roadmap.
- `index.html` — first browser-playable canvas prototype.
- `docs/PROJECT_LOG.md` — this log.

### Prototype contents
- 5 lanes × 9 columns.
- Stardust resource and timed Starbloom resource producer.
- Thornpod shooter, Bulwark Bulb blocker, and Nova Pear burst unit.
- Unit costs, selection, placement, and removal tool.
- Astronaut survey-creature enemies, escalating waves, enemy health, and lane breaches.
- One-use emergency pulse per lane.
- Win, loss, and retry states.
- Responsive browser shell and canvas battlefield.

### Verification status
- GitHub connector confirmed repository metadata and push permission.
- Files were committed to `develop`; the source was not executed in a browser in this pass.
- No automated test suite, typecheck, or production build exists yet. Do not describe this prototype as fully QA-verified or release-ready.
- Visual appearance is drawn with original procedural canvas shapes; it is prototype art, not final production artwork.
- No binary art assets were transferred or visually verified.

### Known limitations / next tasks
1. Run the prototype in a browser and fix runtime issues.
2. Add deterministic simulation tests and separate game state from rendering.
3. Improve combat feedback, enemy variety, and the lane-defense emergency pulse presentation.
4. Implement loadout/preview and a campaign shell before scaling content.
5. Replace procedural prototype shapes with a cohesive original asset pipeline and animated sprites.
6. Add persistent progression and save-schema tests.

### Quality assessment
This is a playable-scope starting point, not a commercial-grade release. Its value is establishing an executable game loop in the new repository without importing the previous Replit implementation. Production quality still requires significant engineering, art, animation, audio, balance, accessibility, and device testing.


## 2026-12-28 — Full-game scope expanded

### Product-owner decisions
- Expanded full-game target to at least 50 distinct playable plants.
- Expanded campaign target to at least 25 handcrafted levels, with additional content welcome when quality supports it.
- Clarified that the game should approach the functionality and strategic depth of a full-featured lane-defense title while preserving original Starroot IP.
- Confirmed authority: user is Product Owner / Creative Director; ChatGPT is Lead Developer / Technical Director with final technical integration authority; Grok is the independent collaborating agent.

### Repository updates
- Updated README.md, docs/GAME_DESIGN.md, docs/ROADMAP.md, and docs/GROK_AGENT_HANDOFF.md.
- Added docs/CHAT_DECISIONS.md as the shared record of latest user direction for both agents.
- These are production targets, not claims that the current prototype already contains 50 plants or 25 levels.

### Immediate engineering implication
Prioritize scalable data-driven plant, enemy, level, loadout, and progression systems. Expand content in quality-controlled batches; do not use reskins or repetitive levels to hit counts.


## 2027-01-01 — First Light inline-script syntax guard

### Architecture and roadmap review
- Reviewed README.md, docs/GAME_DESIGN.md, docs/ROADMAP.md, docs/CHAT_DECISIONS.md, docs/GROK_AGENT_HANDOFF.md, the current develop prototype, and the newer First Light v0.3 pull request.
- The v0.3 branch adds five plant roles, six waves, enemy variants, resource motes, recharge timers, defender attacks, and a Node test/CI workflow.
- A source inspection found a literal escaped newline between the cooldown object and the following top-level `let` declaration in `index.html`. That sequence is invalid JavaScript and would prevent the browser game from starting.

### Changes committed
- `index.html` — replaced the literal backslash-n sequence with a real statement boundary so the inline game script can parse.
- `tests/first-light.test.mjs` — added a Node built-in `vm.Script` parse check for the inline browser script. This guards against syntax errors that structural string-presence tests miss.
- `docs/PROJECT_LOG.md` — recorded this defect, the fix, verification limits, and next task.

### Branch and commits
- Branch: `feature/first-light-script-parse-guard`.
- Base: `dev/visual-gameplay-pass` (preserves the newer First Light v0.3 work; no existing branch was rewritten).
- Source fix: `ec9e5772b6457239f4c9e69bc90709778f017a8a`.
- Syntax regression test: `f1b49f0825c648142a2d2c6a6e9d207c5c138a30`.
- Project-log commit: see latest branch head / pull request comparison.

### Verification performed
- Confirmed the exact escaped-newline defect existed in the fetched source before editing.
- Confirmed the source replacement removed that exact sequence.
- GitHub accepted both source and test commits.
- Re-read the changed source and test files after writing.
- The feature branch is configured to trigger the existing First Light workflow on feature-branch pushes; workflow result must be checked separately before claiming tests passed.

### Not run / limitations
- The Node test runner was not executed inside this connector session.
- No browser runtime, visual QA, gameplay balancing, or production packaging was performed here.
- The new parse test is authored but not yet reported as passing.
- This branch does not resolve broader simulation issues such as random lane assignment, defender target ordering, or campaign/save architecture.

### Next concrete task
- Confirm the GitHub Actions run for this branch and inspect its exact job result.
- Then extract enemy lane movement, defender collision/attack, projectile hit resolution, and lane-breach handling into deterministic pure functions with behavior-level tests. Keep rendering and animation separate from simulation state.


## 2027-01-01 — CI failure reproduced and test harness corrected

### Reproduced issue
- Inspected GitHub Actions run 13 for commit `0f72445b647faf48a847dbb6b7aa3ac0cd98f761` on `feature/first-light-script-parse-guard`.
- Exact command: `npm test` (Node v22.24.0; npm 10.9.9).
- The run failed before executing any subtests: `tests/first-light.test.mjs:45` raised `SyntaxError: Invalid regular expression flags`.
- Root cause: the newly added inline-script extraction regex was over-escaped in the committed JavaScript source (`[\\\\s\\\\S]` and `<\\\\/script>`), so the test file itself could not be parsed. This was a real regression in the QA test harness, not a game runtime failure.

### Scoped correction
- Branch: `qa/fix-first-light-test-harness-20270101`, created from the exact PR #6 head commit `0f72445b647faf48a847dbb6b7aa3ac0cd98f761`.
- `tests/first-light.test.mjs`: replaced the fragile, over-escaped regular expression with explicit opening/closing script-tag index checks and `String.slice`, then passed the extracted source to Node's `vm.Script`.
- This retains the syntax-regression intent while removing regex delimiter/escape ambiguity.
- Test correction commit: `7a26bd7693b73e29e6c12ffb3e26dac91187678d`.
- `docs/PROJECT_LOG.md`: this entry records the reproduced failure, exact CI evidence, fix, and pending verification.

### Verification and limitations
- Retrieved the failing Actions job log and confirmed the failure line, exception, Node version, and command.
- Re-read the corrected test source after the write.
- GitHub accepted the test correction commit.
- A new Actions run is expected from the branch push; its result has not yet been queried/observed in this pass. Do not call the corrected test passing until that run completes successfully.
- No local `npm test`, typecheck, build, or browser playtest was run in this connector session. The repository's current root package manifest exposes `npm test` only; no typecheck or build scripts were found on the inspected First Light base.
- The existing First Light workflow is present (run name: `Starroot Defense v0.3 build validation`); the guessed path `.github/workflows/test.yml` was not found, so no claim is made about that exact workflow filename.
- Repository metadata currently reports visibility `public`, despite the task's description as private. No visibility setting was changed.

### Next concrete task
- Inspect the Actions run triggered by commit `7a26bd7693b73e29e6c12ffb3e26dac91187678d`; if it passes, record exact test count and artifact result.
- Then add behavior-level tests for enemy blocking/attack, projectile hits, and lane breaches, keeping simulation rules independent of rendering. Browser interaction and full release readiness remain outstanding.


## 2027-01-02 — Deterministic enemy blocking and movement rules

### Architecture and roadmap review
- Reviewed the First Light v0.3 source, README, game design, production roadmap, Node test command, and GitHub Actions workflow.
- Confirmed the current browser prototype keeps simulation and rendering in one inline script. This increment deliberately extracts small pure combat decisions inside that script so the existing no-build browser delivery remains intact.
- Reviewed PR #6 and the follow-up QA PR #7. The latter corrects the test-harness regex failure, but no workflow run was returned for its commit during this pass; its test result remains unverified.

### Changes committed
- `index.html` — added `defenderAtEnemyColumn` to make the lane/column blocking lookup explicit and reusable; added `enemyAdvanceDistance` to centralize normal versus slowed movement and clamp negative frame deltas to zero; integrated both helpers into the live enemy update path.
- `tests/combat-rules.test.mjs` — added behavior tests for same-lane/same-column blocking, non-matching defenders, normal movement, slowed movement, and nonnegative time-step handling. Tests extract the actual helper declarations from the inline game script and execute them with Node's VM.
- `docs/PROJECT_LOG.md` — recorded this pass and its verification limits.

### Branch and commits
- Branch: `feature/deterministic-combat-step`.
- Base: `qa/fix-first-light-test-harness-20270101` (preserves the corrected inline-script test harness without changing shared history).
- Gameplay integration commit: `714e77a8d1a2bb3ce72658c575be0b4c055a8c5d`.
- Nonnegative delta correction: `1d3b85da7f08e6f681129bb2e0608dae4049b015`.
- Behavior tests: `6c9400e3f2626c80ef53421062b613e168c887c7`, refined in `d51936304d145e42a68b120e649800aed97c23c0`.
- Project log commit: recorded in the final branch head / PR comparison.

### Verification performed
- Re-read the modified `index.html`, new behavior test, and this log from GitHub after writing.
- Confirmed the game update loop calls both extracted helpers.
- Confirmed the new tests exercise the exact helper declarations used by the game, rather than a separately copied implementation.
- Compared the feature branch with its base; exact ahead/behind and changed-file counts are recorded in the pull request.
- Queried Actions for the prior QA harness correction; no run was returned for that commit. A new PR-targeted workflow run must be checked after opening this PR.

### Not run / limitations
- Node test execution was not available in this connector session.
- No browser runtime, manual gameplay test, performance profiling, or visual QA was performed.
- The inline single-file architecture remains; this is a contained combat-rule extraction, not a full simulation/rendering separation.
- No claim is made that the new tests pass until GitHub Actions reports a successful run.

### Next concrete task
- Confirm the PR-triggered Node test workflow and record the exact test count.
- Next, extract and test projectile collision/damage resolution and lane-breach/emergency-defense outcomes as pure rules, then move the broader simulation out of the rendering loop in a controlled follow-up.
