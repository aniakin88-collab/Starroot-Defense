# Vertical Slice Playtest Checklist

Run from a modern desktop browser by opening `index.html`. This checklist is a test plan, not evidence that tests have passed.

## Start and HUD
- [ ] Start screen appears and Begin defense starts wave 1.
- [ ] Stardust, integrity, wave count, and progress indicator remain readable.
- [ ] Canvas scales without misaligning pointer placement.

## Economy and placement
- [ ] Select each unit card and place it on an empty tile.
- [ ] Placement on occupied tiles is rejected.
- [ ] Insufficient stardust prevents placement without changing resources.
- [ ] Starbloom generates stardust after its production interval.
- [ ] Shovel removes a planted unit and does nothing on an empty tile.

## Combat
- [ ] Thornpod fires only at enemies in its own lane and ahead of its column.
- [ ] Projectiles visibly collide with enemies and reduce health.
- [ ] Bulwark Bulb blocks enemies in its tile and loses health while attacked.
- [ ] Nova Pear damages nearby enemies and removes itself after detonation.

## Waves and defenses
- [ ] Enemies spawn over time in all lanes.
- [ ] Clearing a wave allows the next wave to start.
- [ ] First breach in a lane consumes that lane's emergency pulse and clears that lane.
- [ ] A later breach in the same lane reduces core integrity.
- [ ] Zero integrity produces the defeat screen.
- [ ] Clearing all five waves produces the victory screen.

## Retry and resilience
- [ ] Retry resets resources, units, enemies, lane defenses, and wave state.
- [ ] No duplicate animation loops occur after retry.
- [ ] No console errors occur during a full trial.
- [ ] Check at narrow mobile viewport and test touch placement.
