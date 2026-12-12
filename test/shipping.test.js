import assert from "node:assert/strict";
import { test } from "node:test";
import { total } from "../src/cart.js";

test("an order of exactly $50 ships free", () => {
  assert.equal(total([{ price: 5000 }]), 5000);
});
