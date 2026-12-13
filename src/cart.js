// Checkout math for a small online shop. Money is in cents (integers) everywhere.

import { roundCents } from "./money.js";

export const FREE_SHIPPING_FROM = 5000;  // orders of $50.00 or more ship free
export const SHIPPING = 599;

export function subtotal(items) {
  return items.reduce((sum, item) => sum + item.price * (item.quantity ?? 1), 0);
}

// A percentage coupon, e.g. { percent: 10 } for 10% off the subtotal
export function discount(subtotalCents, coupon) {
  if (!coupon) return 0;
  return roundCents((subtotalCents * coupon.percent) / 100);
}

export function shipping(afterDiscountCents) {
  return afterDiscountCents >= FREE_SHIPPING_FROM ? 0 : SHIPPING;
}

// Sales tax applies to the discounted goods, not to shipping
export function tax(afterDiscountCents, rate) {
  return roundCents(afterDiscountCents * rate);
}

export function total(items, { coupon, taxRate = 0 } = {}) {
  const sub = subtotal(items);
  const afterDiscount = sub - discount(sub, coupon);
  return afterDiscount + tax(afterDiscount, taxRate) + shipping(afterDiscount);
}
