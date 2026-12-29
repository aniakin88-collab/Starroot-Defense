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


## 2026-12-29 — Extract deterministic lane rules for automated tests

### Task and rationale
Replaced random enemy lane assignment with a deterministic five-lane sequence and moved that rule into a small ES module shared by browser runtime and Node's built-in test runner. This makes encounter reproduction and lane coverage directly testable.

### Changed files
- `index.html` — load the game script as an ES module, import the shared lane rule, and replace random lane/animation selection with deterministic values.
- `src/lane-rules.mjs` — validated lane assignment; five-lane waves use a stride coprime to five and a wave-dependent opening offset.
- `tests/lane-rules.test.mjs` — cover lane coverage, wave offsets, repeatability, bounds, and invalid inputs using `node:test`.
- `docs/PROJECT_LOG.md` — this record.

### Branch / commit
- Branch: `feature/testable-lane-rules`, based on `develop`.
- Commit: see latest branch head after the sequential file commits below.

### Verification performed
- GitHub writes completed; final source, module, test, and log will be reread from this branch.
- Static inspection is intended to confirm the game imports the exact helper covered by tests and no `Math.random()` remains in enemy spawning.

### Checks not performed / limitations
- Node test runner and browser execution are not available through this GitHub-only connector session; tests are authored but not claimed as passing.
- No production build, visual playtest, or CI result is claimed.
- Existing enemy counts, health, speed, and heavy-enemy cadence are preserved; lane distribution becomes predictable rather than random.

### Next concrete task
Extract and test placement/resource rules next: occupied-cell rejection, insufficient-resource rejection, and exact-cost spending. Then run `node --test tests/*.test.mjs` and complete a browser playtest when a permitted runtime is available.
