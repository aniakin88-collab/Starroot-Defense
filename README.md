# STARROOT DEFENSE

An original, premium-quality space garden lane-defense game.

## Vision

A strategic, highly readable lane-defense game in an original cosmic setting: living space flora defend a starship garden from invading astronaut and machine-creatures. The game may draw on the broad lane-defense genre, but must establish its own identity in characters, silhouettes, worldbuilding, UI, effects, audio, and progression. Do not copy protected characters, art, names, audio, layouts, or branding from other games.

## Core game requirements

- A lawn/grid battlefield with multiple lanes, a visible wave/progress indicator, and a dramatic final wave.
- A sun-style resource economy with resource producers and meaningful spending decisions.
- Defenders spanning producers, direct-fire shooters, blockers, explosives, slowing/control units, and area-damage specialists.
- Plant/unit cards with costs and recharge timers; clear placement feedback and a shovel/removal tool.
- One-use emergency lane defense per lane.
- Enemy preview and selectable loadout before each level.
- Three campaign worlds, five levels per world, and a distinct boss encounter at each world's end.
- Persistent progression, level unlocks, replay, and reliable save data.
- Responsive, accessible presentation suitable for desktop and mobile browsers.

## Quality bar

Prioritize a polished commercial game feel: strong silhouettes, consistent original art direction, readable combat, satisfying animation and feedback, clear hierarchy, stable frame rate, responsive controls, and no broken progression. Temporary geometry is acceptable only as an explicitly tracked prototype stage, never as a claimed final art pass.

## Repository workflow

- `main` is the stable baseline; `develop` is the integration branch.
- Use focused feature branches for substantial work. Keep commits small and descriptive.
- Preserve working features and releases. Never force-push, rewrite shared history, or delete user data.
- Do not publish/deploy or incur paid charges without explicit authorization.
- Every milestone records changed files, actual tests, build results, known issues, and next steps.
- Separate asset states: designed, generated, transferred, integrated, and visually verified. Never conflate them.

## Development sequence

1. Playable vertical slice: board, economy, unit cards/cooldowns, placement, combat, enemy AI, waves, and emergency lane defenses.
2. Campaign layer: briefing, enemy preview, loadout, world map, unlocks, save/load, and bosses.
3. Presentation: original production art, animation, VFX, sound, UI, and responsive layouts.
4. Reliability: automated tests, balancing, accessibility, performance, packaging, and release notes.

## Current status

Fresh GitHub baseline. Existing README was the only file present at bootstrap; no playable build is claimed. See `docs/`.
