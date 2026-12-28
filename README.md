# STARROOT DEFENSE

An original, premium-quality space garden lane-defense game.

## Vision
Living space flora defend an orbital garden from invading astronaut and machine-creatures. Build a complete, content-rich lane-defense experience with the strategic depth players expect from the genre, while establishing original characters, art, worldbuilding, UI, effects, audio, and progression. Plants vs. Zombies is a broad gameplay-functionality benchmark only. Do not copy protected characters, art, names, audio, layouts, or branding.

## Full-game ambition
- **50+ distinct playable plants** with meaningful mechanical differences.
- **25+ handcrafted campaign levels**, with room to expand further.
- At least **3 distinct worlds**, each with unique environments, enemy families, mechanics, and a memorable boss.
- Diverse enemies with readable abilities and clear counterplay.
- Enemy previews, loadouts, resource economy, cooldowns, shovel/removal, waves, lane emergency defenses, unlocks, rewards, save/load, replay, and challenge content.

These are production targets, not claims about the current prototype. Build a polished vertical slice and scalable systems first, then expand.

## Quality bar
Commercial-quality game feel: strong silhouettes, consistent original art direction, readable combat, satisfying animation and feedback, clear hierarchy, stable performance, responsive controls, strategic balance, and reliable progression. Temporary geometry is acceptable only as a tracked prototype stage.

## Authority and collaboration
- **User — Product Owner / Creative Director:** final authority on vision, priorities, and what ships.
- **ChatGPT — Lead Developer / Technical Director:** final technical authority on architecture, implementation direction, code review, integration, and releases, subject to the user's product decisions.
- **Grok — collaborating development agent:** contributes independent ideas, engineering, reviews, and QA; should challenge weak decisions with evidence. ChatGPT owns technical integration decisions.
- Productive disagreement is encouraged. Optimize for the best game, not easy consensus.

## Workflow
- main is stable; develop is integration branch.
- Use focused feature branches and small descriptive commits.
- Preserve working features; never force-push, rewrite shared history, or delete user data.
- Do not publish/deploy or incur paid charges without explicit authorization.
- Record actual tests, build results, known issues, and next steps.
- Track assets separately as designed, generated, transferred, integrated, and visually verified.

## Development sequence
1. Playable vertical slice: board, economy, cards/cooldowns, placement, combat, enemy AI, waves, emergency defense.
2. Campaign foundation: preview, loadout, map, unlocks, save/load, bosses.
3. Scale content toward 50+ plants and 25+ levels with data-driven definitions and quality gates.
4. Production art, animation, VFX, sound, UI, responsive layouts.
5. Automated tests, balancing, accessibility, performance, packaging, release notes.

## Latest product decisions
See [docs/CHAT_DECISIONS.md](docs/CHAT_DECISIONS.md). See docs/GAME_DESIGN.md and docs/ROADMAP.md for implementation-level scope and milestones.

## Current status
Fresh GitHub baseline with an initial browser-playable prototype. The latest documented pass did not execute it in a browser; it is not a commercial release. See docs/PROJECT_LOG.md and docs/ROADMAP.md for verified status.
