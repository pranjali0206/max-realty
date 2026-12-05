/**
 * Loan maths shared by the EMI calculator and the eligibility estimate.
 * Pure functions, no imports, so they can be unit-tested with `node --test`.
 */

/**
 * Monthly EMI = P × r × (1+r)^n / ((1+r)^n − 1)
 * r = annual rate / 12 / 100, n = years × 12. With r = 0 the EMI is simply P / n.
 * Returns the exact (unrounded) value; round only for display.
 */
export function emi(principal: number, annualRatePct: number, years: number): number {
  const n = Math.round(years * 12);
  if (!(principal > 0) || n <= 0) return 0;
  const r = annualRatePct / 12 / 100;
  if (r === 0) return principal / n;
  const f = Math.pow(1 + r, n);
  return (principal * r * f) / (f - 1);
}

export type EmiSummary = { monthly: number; totalInterest: number; totalPayable: number; months: number };

/** EMI plus totals. Totals are based on the unrounded EMI. */
export function emiSummary(principal: number, annualRatePct: number, years: number): EmiSummary {
  const months = Math.round(years * 12);
  const monthly = emi(principal, annualRatePct, years);
  const totalPayable = monthly * months;
  return { monthly, totalInterest: Math.max(0, totalPayable - principal), totalPayable, months };
}

export type AmortRow = { year: number; principalPaid: number; interestPaid: number; totalPaid: number; balance: number };

/** Year-wise amortisation schedule (monthly reducing balance, aggregated per loan year). */
export function amortisation(principal: number, annualRatePct: number, years: number): AmortRow[] {
  const months = Math.round(years * 12);
  const m = emi(principal, annualRatePct, years);
  const r = annualRatePct / 12 / 100;
  const rows: AmortRow[] = [];
  let balance = principal;
  let row: AmortRow | null = null;
  for (let i = 1; i <= months; i++) {
    const interest = balance * r;
    // Last instalment clears any floating-point remainder.
    const principalPart = i === months ? balance : m - interest;
    balance = Math.max(0, balance - principalPart);
    if (!row) row = { year: Math.ceil(i / 12), principalPaid: 0, interestPaid: 0, totalPaid: 0, balance: 0 };
    row.principalPaid += principalPart;
    row.interestPaid += interest;
    row.totalPaid += principalPart + interest;
    row.balance = balance;
    if (i % 12 === 0 || i === months) {
      rows.push(row);
      row = null;
    }
  }
  return rows;
}

/**
 * Inverse of EMI: the loan a given monthly instalment can service.
 * P = EMI × ((1+r)^n − 1) / (r × (1+r)^n)
 */
export function principalForEmi(monthlyEmi: number, annualRatePct: number, years: number): number {
  const n = Math.round(years * 12);
  if (!(monthlyEmi > 0) || n <= 0) return 0;
  const r = annualRatePct / 12 / 100;
  if (r === 0) return monthlyEmi * n;
  const f = Math.pow(1 + r, n);
  return (monthlyEmi * (f - 1)) / (r * f);
}

/**
 * Indicative loan eligibility using a FOIR (fixed obligations to income ratio) assumption:
 * the EMI you can afford = income × FOIR − existing EMIs.
 */
export function eligibleLoan(monthlyIncome: number, existingEmis: number, foirPct: number, annualRatePct: number, years: number) {
  const affordableEmi = Math.max(0, monthlyIncome * (foirPct / 100) - Math.max(0, existingEmis));
  return { affordableEmi, loan: principalForEmi(affordableEmi, annualRatePct, years) };
}

/** Loan amount from property price and down payment %. */
export function loanFromPrice(price: number, downPaymentPct: number) {
  return Math.max(0, price * (1 - downPaymentPct / 100));
}

/** CSV for the amortisation table (values rounded to whole rupees). */
export function amortisationCsv(rows: AmortRow[]): string {
  const head = "Year,Principal paid (INR),Interest paid (INR),Total paid (INR),Balance at year end (INR)";
  const body = rows.map((r) => [r.year, r.principalPaid, r.interestPaid, r.totalPaid, r.balance].map((v) => Math.round(v)).join(","));
  return [head, ...body].join("\n");
}
