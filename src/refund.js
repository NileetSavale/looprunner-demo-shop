import { roundCents } from "./money.js";

// The tax given back on a refund, as a negative number of cents
export function refundTax(amountCents, rate) {
  return roundCents(-amountCents * rate);
}
