# Starroot Defense — Art Direction

**Status:** production art direction baseline; no production sprites are included yet.
**Scope:** original visual identity for the fresh GitHub project. This document supersedes informal visual assumptions until explicitly revised.

## Creative north star

Starroot Defense is a warm, whimsical orbital greenhouse under pressure: handmade botanical life, practical space hardware, and strange cosmic weather. The world should feel inviting and tactile rather than sterile or militaristic. Its comedy comes from earnest little plants confronting oversized, awkward space intruders.

The game can use familiar lane-defense readability conventions, but every character, silhouette, prop, interface treatment, animation, effect, environment, name, and sound must be original. Do not trace, recreate, crop, or use another game's screenshots, sprites, UI, or distinctive compositions as source art.

## Visual hierarchy

1. Gameplay state first: lane occupancy, target direction, range, damage, cooldown, and threat must read immediately.
2. Character identity second: each unit needs a recognizable silhouette at its actual board size, not only in a large portrait.
3. World atmosphere third: background detail supports the scene but never competes with units, projectiles, placement previews, or warnings.
4. Decoration last: particles and bloom must not obscure hitboxes, health cues, or tactical information.

Use a stable ground/contact line for all board actors. Keep plant silhouettes distinct from enemy silhouettes. Plants generally orient toward the incoming threat (right); enemies approach from the opposite side (left) in the default left-to-right battlefield composition. Confirm orientation in the renderer before accepting an asset.

## Palette and material language

- Background: ink navy and blue-black, with low-contrast starfield and broad atmospheric gradients.
- Primary botanical identity: leaf green, jade, and fresh spring green.
- Energy/resource identity: warm solar gold; reserve it for collectible energy, producer cues, and high-priority rewards.
- Defensive/utility identity: cool teal and muted cyan.
- Threat identity: warm coral, ember orange, and restrained magenta accents.
- UI text: soft ivory for primary text; desaturated blue-grey for secondary labels.

Materials should be legible and tactile: satin leaves, softly waxed petals, matte ceramic or enamel, brushed alloy, rubberized seals, glass lenses, and selectively glowing energy cores. Avoid rendering every surface as shiny metal or every edge as a neon outline. Keep glow localized to a meaningful energy source.

## Shape language and character construction

- Plants: rounded, organic masses; expressive faces; strong leaf/petal gestures; small, purposeful space-garden hardware. Their center of mass should remain low enough to feel planted.
- Enemies: asymmetrical, readable astronaut silhouettes with clear equipment roles. Armor, tools, and propulsion must communicate behavior rather than serve as arbitrary decoration.
- Producers: upward or outward gesture and a clear, repeatable resource-generation tell.
- Shooters: unmistakable forward-facing muzzle/seed/energy channel; projectile origin must align with the art.
- Blockers: broad, stable footprint and visible impact response.
- Explosives: obvious charge-up, danger radius, and detonation read.
- Control units: distinctive projectile or aura language that communicates slow, freeze, tether, or disruption without relying on color alone.

Avoid tiny details that disappear at board scale. Do not put critical identity only in a small accessory.

## Rendering and asset delivery

Preferred first production format is transparent PNG or SVG where appropriate. Keep source files editable and retain a deterministic export path. SVGs must use explicit viewBox, avoid external linked assets and scripts, and be sanitized before runtime use. Raster exports should have transparent backgrounds, consistent padding, and no baked-in drop shadow unless the asset brief explicitly calls for one.

Each character asset must specify stable asset ID and display name; role and gameplay read; facing direction and contact/ground line; canvas dimensions, visible bounds, and safe padding; palette/material notes; key silhouette landmarks; animation states and pivot/anchor points; source path, export path, and revision; and independent state flags for designed, generated, committed, integrated, and visually verified.

Do not mark a state complete merely because a specification exists. An asset is generated only when the actual image/vector file exists; committed only when that file is present in Git; integrated only when runtime code loads and renders it; visually verified only after inspecting the rendered result in the running game.

## Motion and game feel

Favor clear anticipation, decisive action, and short readable recovery:
- Idle: subtle breathing/sway, varied phase offsets; no constant high-amplitude bobbing.
- Attack: brief anticipation, crisp release, and return to idle. Projectile spawn must visually match the attack frame.
- Hit: short local flash, small directional recoil, and restrained particles. Never hide the enemy for the duration of the hit.
- Defeat: distinct, brief silhouette breakup or dissolve; avoid large opaque flashes that mask adjacent lanes.
- Resource pickup: gentle hover and a clear collection response with a warm sound/visual cue.
- Placement: clear legal/illegal preview and a short settle animation; never delay input.
- UI: use short easing and preserve immediate response. Avoid motion for users who request reduced motion.

Use delta-time-based motion and bounded particle counts. Pause decorative animation when the page is hidden; respect prefers-reduced-motion. Effects must not alter gameplay hitboxes or collision rules.

## UI and accessibility

The battlefield is the visual anchor. Keep card costs, cooldown overlays, selected state, and disabled state distinguishable by shape, icon, text, and contrast—not color alone. Maintain generous touch targets on narrow screens. Do not let ambience or VFX intercept pointer/touch input. Provide reduced-motion behavior and preserve readable text against all background variants.

## Acceptance checklist

- [ ] Original asset or code change exists at the documented path.
- [ ] Asset dimensions, transparency, orientation, anchors, and bounds are checked.
- [ ] Runtime integration path is explicit and loading failures have a fallback.
- [ ] Silhouette and contrast are checked at actual gameplay scale.
- [ ] Animation is delta-time based and does not change gameplay state accidentally.
- [ ] Reduced-motion and hidden-tab behavior are checked.
- [ ] Desktop and narrow-mobile layouts are inspected.
- [ ] Project log records exact checks, limitations, and next work.

## Current repository baseline

At the 2026-12-31 audit, the repository default branch contained a README only. No docs/ART_DIRECTION.md, runtime source, production art, or asset manifest was available to inspect. This document therefore establishes a new baseline rather than claiming to preserve an existing implementation.