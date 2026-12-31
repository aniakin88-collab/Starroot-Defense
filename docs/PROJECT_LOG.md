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


## 2026-12-28 — GitHub QA baseline and structural regression coverage

### Repository state inspected
- Repository: `aniakin88-collab/Starroot-Defense`.
- Default/stable branch: `main`; integration branch: `develop`.
- QA branch: `qa/structural-regression-tests`.
- Main and develop are not equivalent: main currently has only the project README, while develop contains the playable `index.html` prototype and expanded project documentation.
- Repository metadata currently reports visibility as **public**, despite the task describing it as private. No visibility/settings changes were made.

### Changes in this QA branch
- `tests/prototype-structure.test.mjs` — four dependency-free Node.js structural regression tests:
  1. Every JavaScript UI ID lookup maps to an existing HTML element.
  2. Plant card IDs remain unique and costs remain positive.
  3. Wave count matches the spawn schedule, with positive spawn counts.
  4. Canvas dimensions contain the declared battlefield geometry.

### Verification performed
- Created the QA branch from `develop`; added the structural test file.
- Re-read the develop prototype and design/roadmap/agent-handoff documents through GitHub.
- Inspected the two visible commits on main and their diffs; the expanded prototype/handoff exists on develop, not main.
- Inspected the latest main commit's combined commit status: no status contexts were reported.
- **Not run:** `node --test tests/prototype-structure.test.mjs`, package-manager test scripts, typecheck, production build, browser interaction, or visual QA. The GitHub connector provides repository file/commit operations but no shell/runtime execution in this pass. Test definitions are not evidence of passing tests.
- No package manifest was found at the repository root. No CI workflow was found at `.github/workflows/ci.yml`; this is not an exhaustive workflow inventory.

### Known issues and release readiness
- The develop prototype is a single-file canvas game with procedural placeholder shapes, not a versioned release candidate.
- No root package manifest or established package-manager test/typecheck/build commands were found.
- No automated gameplay suite or browser automation evidence was available in the inspected files.
- Enemy lane/phase selection uses `Math.random()`, so runs are not deterministic yet.
- Campaign and roster targets remain aspirational; the docs correctly distinguish goals from implemented content.
- No release package was prepared; the project is not complete or sufficiently verified for release.
- No gameplay code was changed in this pass; the branch adds structural regression coverage without changing runtime behavior.

### Next concrete task
Run the Node test suite in a Node-enabled environment, fix failures, then add deterministic simulation seams and behavior-level tests for placement, resource spending, enemy movement, lane emergency pulses, and wave completion. Add minimal CI once the runtime/test command is established. Reconcile branch visibility expectations with the repository owner before changing settings.

### Safety
No force-push, history rewrite, deletion, merge, release, deployment, paid service, or repository-setting change was performed.


## 2026-12-31 — Establish a reproducible Node test command and CI

### Architecture and roadmap review
- Re-read `docs/ROADMAP.md`, `docs/GAME_DESIGN.md`, `docs/GROK_AGENT_HANDOFF.md`, the current `develop` prototype, and the existing QA structural test.
- The roadmap explicitly calls for automated checks and a reproducible local workflow. The QA branch already contains a dependency-free `node:test` suite, but the repository had no root package manifest or workflow at `.github/workflows/ci.yml`.
- Existing gameplay increments remain on their own draft PR branches; this change does not duplicate lane or placement implementation.

### Changes committed
- `package.json` — adds a single `npm test` script using Node's built-in test runner; no third-party dependencies added.
- `.github/workflows/node-tests.yml` — runs the test script on pushes to develop/main/feature/qa branches and on pull requests targeting develop/main. Uses Node.js 22 and read-only repository permissions.
- `docs/PROJECT_LOG.md` — records this workflow increment and its limitations.

### Branch / commits
- Branch: `feature/node-test-ci`, created from `qa/structural-regression-tests` to include the existing structural test suite.
- Package script commit: `bfa47784962e23892b7aabf7c014343d39c1ef13`.
- CI workflow commit: `1e5c78c799ae50af88b95cf7e955d5203c923909`.
- Project log commit: recorded in the final commit linked from this PR.
- No merge, deployment, publication, paid service, destructive operation, or history rewrite performed.

### Verification performed
- Confirmed the QA branch's existing `tests/prototype-structure.test.mjs` imports only Node built-ins and reads the root `index.html`.
- Confirmed no root `package.json` and no `.github/workflows/ci.yml` were present on the inspected QA branch.
- GitHub accepted both new files; reread confirmed the exact package script and workflow content.
- Compared with `develop`: 5 commits ahead, 0 behind; 4 changed paths (including the existing QA structural test inherited from the base branch).
- Queried workflow runs for the final log commit: GitHub returned an empty run list. The workflow has **not run**, and no test result is claimed.
- Node test execution, browser playtest, and production build were not available through the GitHub connector.

### Limitations
- This branch is based on the QA test branch, not develop directly, so its pull request will include the existing structural test addition as well as the package/CI setup.
- The workflow uses maintained major-version tags for the first-party GitHub checkout and setup-node actions; no third-party actions or dependencies were added.
- Node tests currently validate prototype structure, not full gameplay simulation or rendering behavior.

### Next concrete task
- Run the newly configured workflow on this branch and fix any actual test failures.
- After the deterministic-lane and placement/economy PRs are integrated, add their behavior tests to the same `npm test` suite and use CI results as merge evidence.
- Continue extracting enemy movement, targeting, blocking, projectile collision, and lane-breach rules into deterministic testable modules.
