import { test, expect } from "bun:test";
import { seedRound, toGbp } from "./financial-reference";

test("US$650,000 buys 15% at about US$3.68m pre-money", () => {
  expect(seedRound.raise).toBe(650000);
  expect(seedRound.postMoney - seedRound.preMoney).toBe(650000);
  expect(Math.round((seedRound.raise / seedRound.postMoney) * 1000) / 10).toBe(15);
});
test("two tranches add up to the raise", () => {
  expect(seedRound.tranches.map((t) => t.amount)).toEqual([570000, 80000]);
  expect(seedRound.tranches.reduce((s, t) => s + t.amount, 0)).toBe(seedRound.raise);
});
test("18-month costs less revenue earned leave US$511k net", () => {
  const gross = seedRound.funds.reduce((s, f) => s + f.amount, 0);
  expect(gross - seedRound.revenueMonths1to18).toBe(511000);
});
test("raise covers the 18-month need including the cash buffer", () => {
  expect(seedRound.raise).toBeGreaterThanOrEqual(seedRound.runwayNeeded18m);
});
test("equity only: no tokens offered", () => {
  expect(seedRound.tokens).toBe(0);
});
test("USD memo conversion still uses the dated rate", () => {
  expect(toGbp(92_100_000_000)).toBe(68725020000);
});
