/** Deterministic lane assignment shared by the game and Node tests. */
export function laneForSpawn(waveNumber, spawnIndex, laneCount = 5) {
  if (!Number.isInteger(waveNumber) || waveNumber < 1) throw new RangeError("waveNumber must be a positive integer");
  if (!Number.isInteger(spawnIndex) || spawnIndex < 0) throw new RangeError("spawnIndex must be a non-negative integer");
  if (!Number.isInteger(laneCount) || laneCount < 1) throw new RangeError("laneCount must be a positive integer");
  // Stride two is coprime to five, so a five-lane wave covers every lane before repeating.
  // For other lane counts, use a safe sequential stride rather than risk skipped lanes.
  const stride = laneCount === 5 ? 2 : 1;
  const offset = ((waveNumber - 1) * 3) % laneCount;
  return (spawnIndex * stride + offset) % laneCount;
}
