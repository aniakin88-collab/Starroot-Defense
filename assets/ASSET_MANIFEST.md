# Starroot Defense — Runtime Art Manifest

This is the source-of-truth register for original runtime artwork. A listed concept is not an image file. Status fields must only advance when the corresponding evidence exists.

## Current repository state

- Runtime art directory: `assets/`
- Existing binary/source art at this commit: **none**
- Current battlefield characters: procedural Canvas prototype geometry in `index.html`; explicitly temporary, not production sprites.
- Protected-game screenshots or extracted assets: **not permitted**.
- Original concept art from the owner's separate archive: not transferred into this repository in this pass.

## First character batch — design specifications

All characters belong to Starroot's original orbital horticulture setting. Shared rules: transparent background; no text, watermark, card frame, or ground tile; consistent upper-left key light; deep blue-green ambient shadows; warm brass/ceramic accents; confident dimensional painted-cartoon finish; clean silhouette at 64×64 display size. Deliver editable vector source as SVG and a 2× PNG preview only when the art is genuinely created.

| Asset ID | Subject / role | Facing | Required silhouette cue | Intended export | State |
|---|---|---|---|---|---|
| `plant-starbloom` | Starbloom, stardust producer | Friendly 3/4 right | Layered petal crown around a glowing seed core | SVG + 128px PNG | Designed only |
| `plant-thornpod` | Thornpod, lane shooter | Right | Compact bulb body, thorn barrel, two expressive leaf fins | SVG + 128px PNG | Designed only |
| `plant-bulwark-bulb` | Bulwark Bulb, blocker | Right | Broad shield-like leaf shell and stout rooted stance | SVG + 128px PNG | Designed only |
| `plant-nova-pear` | Nova Pear, burst unit | Right | Pear-shaped volatile fruit with a luminous star calyx | SVG + 128px PNG | Designed only |
| `enemy-drifter` | Drifter, basic scout | Left | Light EVA suit, oversized domed helmet, nimble legs | SVG + 128px PNG | Designed only |
| `enemy-brute` | Brute, heavy unit | Left | Wide reinforced suit, oversized shoulder tanks | SVG + 128px PNG | Designed only |
| `enemy-skitter` | Skitter, fast unit | Left | Low profile, long articulated boots, compact visor | SVG + 128px PNG | Designed only |

## Integration checklist

For each asset, record separate evidence for:
1. **Designed** — approved brief and silhouette.
2. **Generated** — source artwork exists and has been inspected for originality.
3. **Committed** — exact repository path and commit SHA.
4. **Integrated** — runtime references the exact file and fallback behavior is known.
5. **Visually verified** — inspected in the running game at native and reduced gameplay scale.

Do not use a generated placeholder SVG or an empty file to advance a status. Prefer a deterministic, documented import step and preserve vector sources.
