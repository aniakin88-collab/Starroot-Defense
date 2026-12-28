# Chat Decisions and Latest Product Direction

This file records explicit decisions from the human Product Owner / Creative Director so both development agents share the same current vision. Append newer decisions with dates. The game design brief and roadmap remain the implementation-level sources of truth.

## 2026-12-28 — Expanded full-game scope and agent authority

### Scope expansion
The user explicitly raised the full-game ambition to:
- **50 playable plants minimum**.
- **25 campaign levels minimum**, with potentially more.
- Functionality and strategic depth close to a full-featured lane-defense game, using Plants vs. Zombies as a broad gameplay-functionality benchmark only.
- Preserve Starroot Defense's original cosmic-garden identity, characters, art, enemies, UI, audio, worldbuilding, and level design.

This is a full-production target, not a demand to cram all content into the first playable prototype. Build robust scalable systems and a polished vertical slice first, then expand content without sacrificing quality.

### Functional expectations
The long-term game should include multi-lane grid placement; resource generation, collection, and spending; a large roster with meaningful roles, costs, and recharge; loadout selection and enemy preview; diverse enemies and clear counterplay; escalating waves and dramatic final waves; shovel/removal; lane emergency defenses; bosses; campaign map; unlocks and rewards; save/load; replay; and optional challenge/post-campaign content. Presentation should include readable UI, responsive controls, satisfying animation, effects, and audio.

### Content quality gates
- 50 plants means 50 mechanically meaningful choices, not palette swaps or tiny stat variations.
- 25+ levels means handcrafted encounters with varied compositions, wave rhythms, objectives, modifiers, and progression—not repetitive copies.
- Build data-driven definitions and tooling so the project can expand beyond these targets.
- Distinguish planned, implemented, integrated, tested, and visually verified content in every report.

### Agent authority
- User: Product Owner / Creative Director; final authority on vision, priorities, and what ships.
- ChatGPT: Lead Developer / Technical Director; final technical authority for architecture, implementation direction, integration, code review, and releases, subject to user product decisions.
- Grok: independent collaborating development agent; contribute, challenge weak decisions with evidence, test independently, and submit reviewable PRs.
- Productive disagreement is encouraged. Optimize for the best game, not agreement for its own sake.

### Immediate implication
Do not begin by creating dozens of disconnected plant assets or hand-authored levels. First ensure the architecture supports data-driven plant, enemy, and level definitions, loadouts, progression, and reliable testing. Expand roster and campaign in deliberate, quality-controlled batches.
