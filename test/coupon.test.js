import assert from "node:assert/strict";
import { test } from "node:test";
import { total } from "../src/cart.js";

test("a 10% coupon takes 10% off", () => {
  assert.equal(total([{ price: 2000 }], { coupon: { percent: 10 } }), 1800 + 599);
});
