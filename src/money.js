// Whole cents from an amount that may have a fraction.
// Halves round away from zero, so 7.5 -> 8 and -7.5 -> -8.
export function roundCents(amount) {
  return Math.sign(amount) * Math.round(Math.abs(amount));
}
