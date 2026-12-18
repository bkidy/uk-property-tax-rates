# UK Property Tax Rates (2025/26 – 2026/27)

Versioned, machine-readable JSON dataset and zero-dependency SDLT helper covering core UK residential and commercial property tax rules, compiled from official GOV.UK, HMRC and Bank of England primary sources by [AssetCasa](https://www.assetcasa.com/).

> **Jurisdiction & disclaimer:** Stamp Duty Land Tax (SDLT) applies to **England and Northern Ireland only** (Scotland uses LBTT; Wales uses LTT). This repository is an informational reference for planning and software engineering—it does not constitute regulated UK legal, tax, or mortgage advice. Always confirm exact filings with a licensed UK conveyancer, accountant, or HMRC guidance.

## What's included (`data/rates.json`)

- **Residential SDLT (England & NI)** — effective `2025-04-01` (standard bands, First-Time Buyer Relief up to £500,000, `+5%` additional dwelling surcharge, `+2%` non-UK resident surcharge)
- **Commercial / Non-Residential & Mixed-Use SDLT (England & NI)** — `0% / 2% / 5%` bands
- **Buy-to-Let & SPV Limited Company Tax** — `2026/27` & `2027/28` personal property tax rates (Section 24), Corporation Tax (`19%`–`25%` with `3/200` marginal relief), dividend tax rates (`2026/27`), ATED threshold (`£500,000`), corporate flat SDLT rate (`17%`)
- **Residential Capital Gains Tax (CGT)** — `2025/26` & `2026/27` (`18%` / `24%`, `£3,000` annual exempt amount, 9-month final period exemption, 60-day reporting deadline, `2015-04-06` non-resident rebasing date)
- **Inheritance Tax (IHT)** — `2026/27` (`£325,000` NRB, `£175,000` RNRB, `£2,000,000` taper threshold, 7-year gift taper rates, `40%` standard / `36%` reduced charity rate, instalment interest rate)
- **Bank of England Bank Rate History** — official change points from March 2020 through November 2026 (`4.00%`)

---

## Quick Reference: England & NI SDLT (from 1 April 2025)

### Standard residential bands

| Portion of price (GBP) | Standard rate | Additional property (`+5%`) | Non-UK resident (`+2%`) | Additional + non-resident (`+7%`) |
| --- | ---: | ---: | ---: | ---: |
| Up to £125,000 | 0% | 5% | 2% | 7% |
| £125,001 to £250,000 | 2% | 7% | 4% | 9% |
| £250,001 to £925,000 | 5% | 10% | 7% | 12% |
| £925,001 to £1,500,000 | 10% | 15% | 12% | 17% |
| Over £1,500,000 | 12% | 17% | 14% | 19% |

- **First-Time Buyer Relief** (eligible global first-time buyers occupying as their only/main residence, purchase price **≤ £500,000**): `0%` up to `£300,000`, `5%` on `£300,001–£500,000` (add `+2%` if non-UK resident). Above `£500,000`, standard bands apply across the entire price.
- **Commercial / mixed-use** (and qualifying purchases of 6+ dwellings in a single transaction): `0%` up to `£150,000`, `2%` on `£150,001–£250,000`, `5%` over `£250,000`.

### Quick Reference: CGT, IHT & BTL (2026/27)

- **Residential CGT (`2025/26` & `2026/27`)**: `18%` basic / `24%` higher, `£3,000` annual exempt amount, 9-month PRR final period, 60-day UK property reporting window.
- **IHT (`2026/27`)**: `£325,000` nil-rate band + `£175,000` residence nil-rate band (tapered above `£2,000,000`), `40%` standard rate (`36%` if ≥10% left to charity).
- **BTL Corporation Tax**: `19%` small profits (≤ £50,000), `25%` main rate (> £250,000), marginal relief fraction `3/200`.
- **Personal property tax rates**: `20% / 40% / 45%` (`2026/27`), `24% / 44% / 49%` (`2027/28`).

---

## Usage (Node.js ESM, zero dependencies)

```js
import { residentialSdlt, commercialSdlt, rates } from "./sdlt.mjs";

// £500,000 England flat, non-UK resident buying an additional property (+7%)
console.log(residentialSdlt(500_000, "additionalInvestment", "nonResident"));
// -> { total: 50000, firstTimeBuyerReliefApplied: false, surchargePercent: 7, ... }

// £500,000 commercial / mixed-use purchase
console.log(commercialSdlt(500_000).total);
// -> 14500

// Latest Bank of England Bank Rate in dataset
console.log(rates.bankOfEnglandBankRate.history[0]);
```

Run tests (Node 18+):

```bash
node --test test.mjs
```

---

## Free Interactive Calculators (English & Chinese)

If you prefer a browser interface with worked breakdowns and full citations, the same rate tables power the 9 free bilingual calculators at [assetcasa.com](https://www.assetcasa.com/tools):

- [UK Residential Stamp Duty (SDLT) Calculator](https://www.assetcasa.com/tools/stamp-duty-calculator)
- [Commercial & Mixed-Use Stamp Duty Calculator](https://www.assetcasa.com/tools/commercial-stamp-duty-calculator)
- [UK Property Purchase Cost Calculator](https://www.assetcasa.com/tools/uk-purchase-cost-calculator)
- [UK Mortgage Repayment Calculator](https://www.assetcasa.com/tools/mortgage-calculator)
- [UK Buy-to-Let Mortgage & ICR Stress Test Calculator](https://www.assetcasa.com/tools/buy-to-let-mortgage-calculator)
- [Limited Company (SPV) vs Personal BTL Tax Calculator](https://www.assetcasa.com/tools/btl-spv-tax-calculator)
- [UK Rental Yield Calculator (Gross, Net & Cash-on-Cash)](https://www.assetcasa.com/tools/rental-yield-calculator)
- [UK Property Capital Gains Tax (CGT & PRR) Calculator](https://www.assetcasa.com/tools/capital-gains-tax-calculator)
- [UK Property Inheritance Tax (IHT) Calculator](https://www.assetcasa.com/tools/inheritance-tax-calculator)

## Primary Sources

All links and `checkedAt` dates are embedded inside [`data/rates.json`](./data/rates.json):

- [GOV.UK — Stamp Duty Land Tax: residential property rates](https://www.gov.uk/stamp-duty-land-tax/residential-property-rates)
- [GOV.UK — Rates of SDLT for non-UK residents](https://www.gov.uk/guidance/rates-of-stamp-duty-land-tax-for-non-uk-residents)
- [GOV.UK — SDLT: non-residential and mixed rates](https://www.gov.uk/stamp-duty-land-tax/nonresidential-and-mixed-rates)
- [GOV.UK — Capital Gains Tax rates](https://www.gov.uk/capital-gains-tax/rates) & [allowances](https://www.gov.uk/capital-gains-tax/allowances)
- [GOV.UK — Inheritance Tax thresholds & rules](https://www.gov.uk/inheritance-tax)
- [GOV.UK — Corporation Tax rates](https://www.gov.uk/corporation-tax-rates) & [dividend tax](https://www.gov.uk/tax-on-dividends)
- [Bank of England — Official Bank Rate history](https://www.bankofengland.co.uk/boeapps/database/Bank-Rate.asp)

## License

MIT © 2026 AssetCasa
