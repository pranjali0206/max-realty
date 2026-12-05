"use client";

import { useMemo, useState } from "react";
import { Info } from "lucide-react";
import { RangeField } from "@/components/emi/RangeField";
import { AnimatedNumber } from "@/components/emi/AnimatedNumber";
import { useEnquiry } from "@/components/layout/Enquiry";
import { Button } from "@/components/ui/Button";
import { serviceConfig } from "@/config/services";
import { eligibleLoan } from "@/lib/emi";
import { groupIN, rupeesCompact } from "@/lib/format";

const { foirPercent } = serviceConfig.homeLoans;
const { defaultRate, minRate, maxRate } = serviceConfig.emi;
const parseRupees = (s: string) => Number(s.replace(/\D/g, ""));

/** "Quick eligibility estimate": income × FOIR − existing EMIs → loan that EMI can service. */
export function EligibilityEstimator() {
  const { open } = useEnquiry();
  const [income, setIncome] = useState(1_00_000);
  const [existing, setExisting] = useState(0);
  const [years, setYears] = useState(20);
  const [rate, setRate] = useState<number>(defaultRate);

  const { affordableEmi, loan } = useMemo(() => eligibleLoan(income, existing, foirPercent, rate, years), [income, existing, rate, years]);

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      <div className="rounded-lg border border-n-150 bg-white p-6 shadow-card md:p-8 lg:col-span-7">
        <h3 className="t-h3">Your numbers</h3>
        <p className="mt-1 text-muted">Monthly figures, after tax.</p>
        <div className="mt-8 space-y-8">
          <RangeField label="Monthly income" value={income} min={10_000} max={10_00_000} step={1_000} onChange={setIncome} prefix="₹" display={groupIN} parse={parseRupees} minLabel="₹10,000" maxLabel="₹10 L" boxWidth="w-44" note="Take-home pay, incl. co-applicant" />
          <RangeField label="Existing EMIs" value={existing} min={0} max={5_00_000} step={500} onChange={setExisting} prefix="₹" display={groupIN} parse={parseRupees} minLabel="₹0" maxLabel="₹5 L" boxWidth="w-44" note="Car, personal or other loans" />
          <RangeField label="Loan tenure" value={years} min={5} max={30} step={1} onChange={setYears} suffix={years === 1 ? "year" : "years"} minLabel="5 years" maxLabel="30 years" boxWidth="w-36" />
          <RangeField
            label="Interest rate"
            note="Indicative. Use the rate a lender offers you."
            value={rate}
            min={minRate}
            max={maxRate}
            step={0.05}
            onChange={(n) => setRate(Math.round(n * 100) / 100)}
            suffix="% p.a."
            display={(n) => n.toFixed(2).replace(/\.?0+$/, "")}
            minLabel={`${minRate}%`}
            maxLabel={`${maxRate}%`}
            boxWidth="w-40"
            inputMode="decimal"
          />
        </div>
      </div>

      <div className="relative isolate flex flex-col overflow-hidden rounded-lg border border-n-150 bg-white p-6 shadow-card md:p-8 lg:col-span-5" aria-live="polite">
        <div className="pointer-events-none absolute -right-20 -top-20 -z-10 h-56 w-56 rounded-full bg-red-500/10 blur-3xl" aria-hidden="true" />
        <p className="t-eyebrow text-muted">Indicative loan amount</p>
        <p className="mt-2 text-[44px] leading-none tracking-[-0.03em] text-red-600 md:text-[52px]">
          {loan > 0 ? <AnimatedNumber value={loan} format={rupeesCompact} /> : <span className="t-num">₹0</span>}
        </p>
        <dl className="mt-8 grid grid-cols-2 gap-4">
          <div className="rounded-md bg-n-50 p-4">
            <dt className="t-small text-muted">EMI you can afford</dt>
            <dd className="mt-1 text-[20px] text-ink">
              <AnimatedNumber value={affordableEmi} format={(n) => `₹${groupIN(n)}`} />
            </dd>
          </div>
          <div className="rounded-md bg-n-50 p-4">
            <dt className="t-small text-muted">FOIR assumed</dt>
            <dd className="t-num mt-1 text-[20px] text-ink">{foirPercent}%</dd>
          </div>
        </dl>
        {loan <= 0 && <p className="mt-4 text-[15px] font-medium text-red-700">Existing EMIs already use the assumed share of your income. Talk to us about options.</p>}
        <div className="mt-6 rounded-md border border-n-150 p-4">
          <p className="text-[13px] font-semibold uppercase tracking-[0.08em] text-muted">How we worked it out</p>
          <dl className="mt-3 space-y-2 text-[14px]">
            {[
              [`${foirPercent}% of ₹${groupIN(income)} income`, `₹${groupIN((income * foirPercent) / 100)}`],
              ["Minus existing EMIs", `− ₹${groupIN(existing)}`],
              ["EMI available for the new loan", `₹${groupIN(affordableEmi)}`],
              [`Loan that EMI repays in ${years} years at ${rate}%`, rupeesCompact(loan)],
            ].map(([k, val], i) => (
              <div key={k} className={i === 3 ? "flex justify-between gap-4 border-t border-n-150 pt-2 font-semibold text-ink" : "flex justify-between gap-4 text-muted"}>
                <dt>{k}</dt>
                <dd className="t-num shrink-0 text-ink">{val}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="mt-auto flex flex-col gap-3 pt-8">
          <Button
            size="lg"
            fullWidth
            onClick={() =>
              open({
                service: "Home Loans",
                mode: "enquire",
                message: `Eligibility estimate: income ₹${groupIN(income)}/month, existing EMIs ₹${groupIN(existing)}, ${years} years at ${rate}%. Indicative loan ${rupeesCompact(loan)}.`,
              })
            }
          >
            Check my eligibility properly
          </Button>
          <p className="t-small flex items-start gap-2 text-muted">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-red-500" strokeWidth={1.8} aria-hidden="true" />
            Indicative only. Assumes up to {foirPercent}% of monthly income can go to EMIs (FOIR). Lenders use their own rules, credit score, age and the property value.
          </p>
        </div>
      </div>
    </div>
  );
}
