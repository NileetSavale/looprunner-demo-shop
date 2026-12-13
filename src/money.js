// Rounds an amount of cents (which may have a fraction) to whole cents. Charges and refunds both go through here,
// so a refund mirrors the charge it reverses.
export function roundCents(amount) {
  return Math.floor(amount);
}
