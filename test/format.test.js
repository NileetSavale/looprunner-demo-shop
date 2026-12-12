import assert from "node:assert/strict";
import { test } from "node:test";
import { formatCents } from "../src/format.js";

test("formats cents as dollars", () => {
  assert.equal(formatCents(1250), "$12.50");
  assert.equal(formatCents(1205), "$12.05");
  assert.equal(formatCents(99), "$0.99");
});
