import assert from "node:assert/strict";
import { test } from "node:test";
import { subtotal, total } from "../src/cart.js";

test("subtotal adds up the items", () => {
  assert.equal(subtotal([{ price: 1000 }, { price: 250 }]), 1250);
});

test("an order under $50 pays shipping", () => {
  assert.equal(total([{ price: 2000 }]), 2000 + 599);
});
