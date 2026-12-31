# Starroot Defense — Asset Manifest

**Manifest revision:** 1
**Last reviewed:** 2026-12-31
**Art direction:** docs/ART_DIRECTION.md

This manifest tracks source assets for the fresh GitHub project. A row is not evidence that an image exists. Paths are reserved until files are actually generated and committed.

## State definitions

| State | Meaning |
|---|---|
| Designed | A written visual brief and acceptance criteria exist. |
| Generated | The actual source image/vector file exists at the listed source path. |
| Committed | The actual file is committed to this repository. |
| Integrated | Runtime code loads and renders the asset. |
| Visually verified | The rendered asset has been inspected in the running game at gameplay scale. |

States are independent evidence checkpoints; never infer a later state from an earlier one.

## Initial vertical-slice character set

| Asset ID | Display name | Role | Source path (reserved) | Designed | Generated | Committed | Integrated | Visually verified |
|---|---|---|---|---:|---:|---:|---:|---:|
| plant-sunbud | Sunbud | Resource producer | assets/characters/plants/sunbud.svg | No | No | No | No | No |
| plant-starshot | Starshot | Direct-fire shooter | assets/characters/plants/starshot.svg | No | No | No | No | No |
| plant-barkwall | Barkwall | Defensive blocker | assets/characters/plants/barkwall.svg | No | No | No | No | No |
| plant-nova-bloom | Nova Bloom | Area explosive | assets/characters/plants/nova-bloom.svg | No | No | No | No | No |
| enemy-drifter | Drifter | Basic advancing enemy | assets/characters/enemies/drifter.svg | No | No | No | No | No |
| enemy-brute | Brute | Heavy pressure enemy | assets/characters/enemies/brute.svg | No | No | No | No | No |
| enemy-skitter | Skitter | Fast/light enemy | assets/characters/enemies/skitter.svg | No | No | No | No | No |

## Runtime integration contract

- Keep source art under assets/; export/runtime-ready assets under public/assets/ only when a build system exists and the project's chosen public path is confirmed.
- Use stable IDs in gameplay data; do not couple save data to filenames.
- Preserve procedural or placeholder fallback until the actual asset is integrated and verified.
- Avoid runtime network dependencies for core character art.
- Record dimensions, visible bounds, anchor/pivot, facing, animation frame layout, and license/origin in each asset's metadata or adjacent brief.
- Do not add third-party game screenshots, ripped sprites, traced compositions, or unlicensed assets.

## Current verified state

As of 2026-12-31, no character image/vector files have been verified in the repository. The seven rows above are planned slots only. There is no confirmed art export, transfer, runtime loader, or visual verification.