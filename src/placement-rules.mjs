export function validatePlacement({ row, col, rows, cols, occupied = false }) {
  if (![row, col, rows, cols].every(Number.isInteger) || rows <= 0 || cols <= 0) {
    return { ok: false, reason: "invalid-coordinate" };
  }
  if (row < 0 || row >= rows || col < 0 || col >= cols) {
    return { ok: false, reason: "out-of-bounds" };
  }
  if (occupied) return { ok: false, reason: "occupied" };
  return { ok: true, reason: null };
}

export function purchaseResult(balance, cost) {
  if (!Number.isFinite(balance) || !Number.isFinite(cost) || balance < 0 || cost < 0) {
    return { ok: false, balance, reason: "invalid-amount" };
  }
  if (balance < cost) return { ok: false, balance, reason: "insufficient-resources" };
  return { ok: true, balance: balance - cost, reason: null };
}
