/** Dated USD→GBP reference, kept as a memo only: the December 2026 deck is in USD throughout. */
export const FX_REFERENCE = {
  usdToGbp: 0.7462,
  date: "21 October 2026",
  source: "Financial Times (delayed market quote)",
  url: "https://markets.ft.com/data/currencies/tearsheet/summary?s=gbpusd",
} as const;

export const toGbp = (usd: number) => Math.round(usd * FX_REFERENCE.usdToGbp * 1e8) / 1e8;

/** December 2026 seed round (Bullish V2 model): USD, ordinary shares only. */
export const seedRound = {
  raise: 650_000,
  preMoney: 3_683_333,
  postMoney: 4_333_333,
  equityPercent: 15,
  pricePerShare: 421,
  newShares: 1_544,
  tokens: 0,
  tranches: [
    { label: "Tranche 1", when: "At completion (Month 1)", amount: 570_000 },
    { label: "Tranche 2", when: "After launch, audit and Swiss SRO approval", amount: 80_000 },
  ],
  breakEvenMonth: 11,
  runwayNeeded18m: 640_000,
  cashBuffer: 50_000,
  /** Use of funds, Months 1–18 (gross costs, rounded to US$1,000). */
  funds: [
    { label: "Marketing, community and customer acquisition", amount: 319_000 },
    { label: "Swiss company purchase payments", amount: 253_000 },
    { label: "Regulatory, legal and compliance", amount: 238_000 },
    { label: "Platform completion (CTO and developers)", amount: 118_000 },
    { label: "Token listing (exchange, market maker, vault audit)", amount: 105_000 },
    { label: "Leadership and administration", amount: 103_000 },
    { label: "Contingency, hosting, contract audit, round costs", amount: 170_000 },
  ],
  revenueMonths1to18: 795_000,
};

export const formatUsd = (n: number) => `US$${n.toLocaleString("en-US")}`;

export const currencyNote = "All figures in US dollars. Projections are management estimates from the Bullish V2 financial model (December 2026), not audited and not guaranteed.";
