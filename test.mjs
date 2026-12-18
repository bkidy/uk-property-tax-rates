import assert from "node:assert/strict";
import test from "node:test";
import { commercialSdlt, rates, residentialSdlt } from "./sdlt.mjs";

test("£500,000 England residential SDLT profiles match 1 April 2025 bands", () => {
  assert.equal(residentialSdlt(500_000, "additionalInvestment", "nonResident").total, 50_000);
  assert.equal(residentialSdlt(500_000, "additionalInvestment", "ukResident").total, 40_000);
  assert.equal(residentialSdlt(500_000, "globalFirstInvestment", "nonResident").total, 25_000);
  assert.equal(residentialSdlt(500_000, "firstHome", "nonResident").total, 20_000);
  assert.equal(residentialSdlt(500_000, "globalFirstInvestment", "ukResident").total, 15_000);
  assert.equal(residentialSdlt(500_000, "firstHome", "ukResident").total, 10_000);
});

test("£500,001 forfeits First-Time Buyer Relief (+£5,000 cliff)", () => {
  const uk500k = residentialSdlt(500_000, "firstHome", "ukResident");
  const uk500k1 = residentialSdlt(500_001, "firstHome", "ukResident");
  assert.equal(uk500k.firstTimeBuyerReliefApplied, true);
  assert.equal(uk500k1.firstTimeBuyerReliefApplied, false);
  assert.equal(Math.floor(uk500k1.total), 15_000);
});

test("£320,000 and £550,000 residential SDLT examples", () => {
  assert.equal(residentialSdlt(320_000, "additionalInvestment", "nonResident").total, 28_400);
  assert.equal(residentialSdlt(320_000, "firstHome", "nonResident").total, 7_400);
  assert.equal(residentialSdlt(320_000, "firstHome", "ukResident").total, 1_000);
  assert.equal(residentialSdlt(550_000, "additionalInvestment", "nonResident").total, 56_000);
  assert.equal(residentialSdlt(550_000, "firstHome", "nonResident").total, 28_500);
  assert.equal(residentialSdlt(550_000, "firstHome", "ukResident").total, 17_500);
});

test("Commercial / mixed-use SDLT bands", () => {
  assert.equal(commercialSdlt(150_000).total, 0);
  assert.equal(commercialSdlt(250_000).total, 2_000);
  assert.equal(commercialSdlt(500_000).total, 14_500);
});

test("Dataset metadata and key constants are present", () => {
  assert.equal(rates.capitalGainsTaxResidential.annualExemptAmount, 3_000);
  assert.equal(rates.capitalGainsTaxResidential.residentialBasicRate, 18);
  assert.equal(rates.capitalGainsTaxResidential.residentialHigherRate, 24);
  assert.equal(rates.inheritanceTax.nilRateBand, 325_000);
  assert.equal(rates.inheritanceTax.residenceNilRateBand, 175_000);
  assert.ok(rates.bankOfEnglandBankRate.history.length >= 20);
});
