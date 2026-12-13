// Rounds an amount of cents (which may have a fraction) to whole cents, with halves rounded away from zero.
// Charges and refunds both go through here, so a refund mirrors the charge it reverses:
// tax(750, 0.01) is 8 and refundTax(750, 0.01) is -8.
// The small epsilon absorbs binary floating-point error, so an exact half such as 72.49999999999999 still rounds up.
const EPSILON = 1e-9;

export function roundCents(amount) {
  const sign = amount < 0 ? -1 : 1;
  return sign * Math.floor(Math.abs(amount) + 0.5 + EPSILON);
}
