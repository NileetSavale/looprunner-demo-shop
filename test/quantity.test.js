import assert from "node:assert/strict";
import { test } from "node:test";
import { subtotal } from "../src/cart.js";

test("subtotal counts each item's quantity", () => {
  assert.equal(subtotal([{ price: 300, quantity: 3 }, { price: 1000 }]), 1900);
});
