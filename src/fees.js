// src/fees.js — tiered fee calculator
const TIERS = [
  { max: 100,      bps: 50  }, // 0.50%
  { max: 1_000,    bps: 30  }, // 0.30%
  { max: 10_000,   bps: 20  }, // 0.20%
  { max: Infinity, bps: 10  }, // 0.10%
];

export function calcFee(amount) {
  const tier = TIERS.find(t => amount <= t.max);
  return +(amount * tier.bps / 10_000).toFixed(7);
}

export function netAmount(amount) {
  return +(amount - calcFee(amount)).toFixed(7);
}
