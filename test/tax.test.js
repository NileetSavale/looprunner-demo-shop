import assert from "node:assert/strict";
import { test } from "node:test";
import { tax } from "../src/cart.js";

test("half a cent of tax rounds up", () => {
  assert.equal(tax(750, 0.01), 8);      // 7.5 cents
  assert.equal(tax(1000, 0.0725), 73);  // 72.5 cents
});

test("less than half a cent rounds down", () => {
  assert.equal(tax(1000, 0.0724), 72);  // 72.4 cents
});
