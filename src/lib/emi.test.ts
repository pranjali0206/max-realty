// Run with: npm test   (Node's built-in test runner; Node ≥ 22.18 strips TypeScript types natively)
import { test } from "node:test";
import assert from "node:assert/strict";
import { amortisation, amortisationCsv, eligibleLoan, emi, emiSummary, loanFromPrice, principalForEmi } from "./emi.ts";

const close = (a: number, b: number, eps = 0.01) => assert.ok(Math.abs(a - b) <= eps, `${a} ≉ ${b}`);

test("known EMI values", () => {
  // ₹10,00,000 at 10% for 10 years → ₹13,215.07 (standard reference value)
  close(emi(10_00_000, 10, 10), 13215.07);
  // ₹1,00,000 at 12% for 1 year → ₹8,884.88
  close(emi(1_00_000, 12, 1), 8884.88);
  // ₹40,00,000 at 8.5% for 20 years → ₹34,712.93
  close(emi(40_00_000, 8.5, 20), 34712.93);
  assert.equal(Math.round(emi(40_00_000, 8.5, 20)), 34713);
});

test("zero interest rate divides principal evenly", () => {
  assert.equal(emi(12_00_000, 0, 10), 10_000);
  const s = emiSummary(12_00_000, 0, 10);
  assert.equal(s.totalInterest, 0);
  assert.equal(s.totalPayable, 12_00_000);
});

test("rounding: displayed EMI rounds to nearest rupee, totals use unrounded EMI", () => {
  const s = emiSummary(10_00_000, 10, 10);
  assert.equal(Math.round(s.monthly), 13215);
  close(s.totalPayable, 13215.0737 * 120, 0.1);
  close(s.totalInterest, s.totalPayable - 10_00_000, 1e-6);
});

test("invalid inputs return 0 instead of NaN/Infinity", () => {
  assert.equal(emi(0, 8.5, 20), 0);
  assert.equal(emi(10_00_000, 8.5, 0), 0);
  assert.equal(emi(-5, 8.5, 20), 0);
});

test("amortisation sums to principal and ends at zero", () => {
  for (const [p, r, y] of [[40_00_000, 8.5, 20], [5_00_000, 0, 3], [1_00_000, 12, 1]] as const) {
    const rows = amortisation(p, r, y);
    assert.equal(rows.length, y);
    close(rows.reduce((a, x) => a + x.principalPaid, 0), p, 0.5);
    close(rows[rows.length - 1].balance, 0, 1e-6);
    close(rows.reduce((a, x) => a + x.totalPaid, 0), emiSummary(p, r, y).totalPayable, 0.5);
  }
});

test("principalForEmi is the inverse of emi", () => {
  close(principalForEmi(emi(25_00_000, 9, 15), 9, 15), 25_00_000, 0.01);
  assert.equal(principalForEmi(10_000, 0, 10), 12_00_000);
});

test("eligibility uses FOIR minus existing EMIs, never negative", () => {
  const e = eligibleLoan(1_00_000, 10_000, 50, 0, 10);
  assert.equal(e.affordableEmi, 40_000);
  assert.equal(e.loan, 40_000 * 120);
  assert.equal(eligibleLoan(20_000, 50_000, 50, 8.5, 20).loan, 0);
});

test("loanFromPrice and CSV", () => {
  assert.equal(loanFromPrice(50_00_000, 20), 40_00_000);
  const csv = amortisationCsv(amortisation(1_00_000, 12, 1)).split("\n");
  assert.equal(csv.length, 2);
  assert.match(csv[1], /^1,100000,\d+,\d+,0$/);
});
