import fs from "node:fs";

const rates = JSON.parse(
  fs.readFileSync(new URL("./data/rates.json", import.meta.url), "utf8"),
);

export { rates };

/**
 * Calculate progressive tax across bands where `limit: null` means Infinity.
 * @param {number} price - Property price in GBP.
 * @param {Array<{ limit: number | null, ratePercent: number }>} bands
 * @param {number} [surchargePercent=0]
 */
export function progressiveTax(price, bands, surchargePercent = 0) {
  if (!Number.isFinite(price) || price < 0 || price > 1e10) {
    throw new RangeError("Price must be between 0 and 10 billion GBP");
  }
  const rows = [];
  let from = 0;
  for (const band of bands) {
    const limit = band.limit === null ? Infinity : band.limit;
    const to = Math.min(price, limit);
    if (to > from) {
      const ratePercent = band.ratePercent + surchargePercent;
      rows.push({
        from,
        to,
        ratePercent,
        tax: Math.round((to - from) * ratePercent) / 100,
      });
    }
    from = limit;
    if (price <= limit) break;
  }
  const total = Math.round(rows.reduce((sum, r) => sum + r.tax, 0) * 100) / 100;
  return { total, rows };
}

/**
 * Estimate England & Northern Ireland residential SDLT (rules from 1 April 2025).
 * @param {number} price - Purchase price in GBP.
 * @param {"firstHome" | "globalFirstInvestment" | "additionalInvestment"} buyer
 * @param {"ukResident" | "nonResident"} residency
 */
export function residentialSdlt(price, buyer, residency) {
  const rule = rates.sdltResidentialEnglandNI;
  const ftb = rule.firstTimeBuyer;
  const relief = buyer === "firstHome" && price <= ftb.maxPrice;
  const surchargePercent =
    (buyer === "additionalInvestment" ? rule.additionalPropertySurchargePercent : 0) +
    (residency === "nonResident" ? rule.nonResidentSurchargePercent : 0);

  const bands = relief
    ? [
        { limit: ftb.nilRateLimit, ratePercent: 0 },
        { limit: ftb.maxPrice, ratePercent: ftb.reducedRate },
      ]
    : rule.bands;

  return {
    ...progressiveTax(price, bands, surchargePercent),
    firstTimeBuyerReliefApplied: relief,
    surchargePercent,
    ruleId: rule.id,
  };
}

/**
 * Estimate England & Northern Ireland non-residential / mixed-use SDLT.
 * @param {number} price - Purchase price in GBP.
 */
export function commercialSdlt(price) {
  const rule = rates.sdltCommercialEnglandNI;
  return {
    ...progressiveTax(price, rule.bands, 0),
    ruleId: rule.id,
  };
}
