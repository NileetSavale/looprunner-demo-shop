import assert from "node:assert/strict";
import { test } from "node:test";
import { refundTax } from "../src/refund.js";

test("a refund gives back the tax that was charged, half cents included", () => {
  assert.equal(refundTax(750, 0.01), -8);      // the charge was 8 cents
  assert.equal(refundTax(1000, 0.0725), -73);  // the charge was 73 cents
});
