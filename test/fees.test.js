import { test } from "node:test";
import assert from "node:assert/strict";
import { calcFee, netAmount } from "../src/fees.js";

test("fee tier 1 — small amount", () => {
  assert.equal(calcFee(100), 0.05);
});

test("fee tier 2 — medium amount", () => {
  assert.equal(calcFee(1000), 0.3);
});

test("netAmount subtracts fee", () => {
  const fee = calcFee(500);
  assert.equal(netAmount(500), +(500 - fee).toFixed(7));
});
