// Whole cents from an amount that may have a fraction.
// Rounds half away from zero, so 7.5 -> 8 and -7.5 -> -8.
export function roundCents(amount) {
  const magnitude = Math.round(Math.abs(amount));
  return amount < 0 ? -magnitude : magnitude;
}
