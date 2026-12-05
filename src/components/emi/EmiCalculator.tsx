"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Check, ChevronDown, Download, Home, Info, Link2 } from "lucide-react";
import { useMemo, useState } from "react";
import { serviceConfig } from "@/config/services";
import { amortisation, amortisationCsv, emiSummary, loanFromPrice } from "@/lib/emi";
import { groupIN, rupeesCompact } from "@/lib/format";
import { cn } from "@/lib/cn";
import { EASE } from "@/lib/motion";
import { AnimatedNumber } from "./AnimatedNumber";
import { Donut } from "./Donut";
import { RangeField } from "./RangeField";

const C = serviceConfig.emi;
const L = 1_00_000;
const parseRupees = (s: string) => Number(s.replace(/\D/g, ""));
const rupees = (n: number) => `₹${groupIN(n)}`;
const clamp = (n: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, n));

type Init = { amount: number; rate: number; years: number };

/** Reads ?amount=&rate=&years= (shared links). Invalid or missing values fall back to defaults. */
function readParams(p: URLSearchParams | null): Init {
  const num = (k: string) => {
    const v = Number(p?.get(k));
    return Number.isFinite(v) && v > 0 ? v : null;
  };
  return {
    amount: clamp(num("amount") ?? C.defaultAmount, C.minAmount, C.maxAmount),
    rate: clamp(num("rate") ?? C.defaultRate, C.minRate, C.maxRate),
    years: clamp(Math.round(num("years") ?? C.defaultYears), 1, 30),
  };
}

export const emiDefaults: Init = { amount: C.defaultAmount, rate: C.defaultRate, years: C.defaultYears };

/** Calculator initialised from the URL. Must be rendered inside <Suspense>. */
export function EmiCalculatorFromUrl() {
  const params = useSearchParams();
  return <EmiCalculator initial={readParams(params)} />;
}

export function EmiCalculator({ initial = emiDefaults }: { initial?: Init }) {
  const [amount, setAmount] = useState(initial.amount);
  const [rate, setRate] = useState(initial.rate);
  const [years, setYears] = useState(initial.years);

  // Down payment helper
  const [helper, setHelper] = useState(false);
  const [price, setPrice] = useState(50 * L);
  const [dp, setDp] = useState(20);
  const applyHelper = (p: number, d: number) => setAmount(clamp(Math.round(loanFromPrice(p, d) / 10_000) * 10_000, C.minAmount, C.maxAmount));

  const [tableOpen, setTableOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const s = useMemo(() => emiSummary(amount, rate, years), [amount, rate, years]);
  const rows = useMemo(() => (tableOpen ? amortisation(amount, rate, years) : []), [tableOpen, amount, rate, years]);
  const query = `amount=${amount}&rate=${rate}&years=${years}`;

  const share = async () => {
    const url = `${location.origin}/services/emi-calculator?${query}`;
    try {
      await navigator.clipboard.writeText(url);
    } catch {
      window.prompt("Copy this link", url);
    }
    history.replaceState(null, "", `?${query}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const downloadCsv = () => {
    const blob = new Blob([amortisationCsv(amortisation(amount, rate, years))], { type: "text/csv;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `emi-schedule-${Math.round(amount / L)}L-${rate}pc-${years}y.csv`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  };

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      {/* Inputs */}
      <div className="rounded-lg border border-n-150 bg-white p-6 shadow-card md:p-8 lg:col-span-7">
        <h2 className="t-h3">Your loan</h2>
        <p className="mt-1 text-muted">Drag the sliders or type a value.</p>

        <div className="mt-6 rounded-md border border-n-150 bg-n-50">
          <button
            type="button"
            aria-expanded={helper}
            aria-controls="dp-helper"
            onClick={() => {
              if (!helper) applyHelper(price, dp);
              setHelper(!helper);
            }}
            className="flex min-h-12 w-full items-center justify-between gap-3 px-4 text-left text-[15px] font-semibold text-ink hover:text-red-700"
          >
            <span className="flex items-center gap-2">
              <Home className="h-5 w-5 text-red-500" strokeWidth={1.8} aria-hidden="true" />
              Start from property price &amp; down payment
            </span>
            <ChevronDown className={cn("h-5 w-5 text-muted transition-transform duration-300", helper && "rotate-180")} aria-hidden="true" />
          </button>
          <AnimatePresence initial={false}>
            {helper && (
              <motion.div id="dp-helper" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.35, ease: EASE }} className="overflow-hidden">
                <div className="space-y-6 px-4 pb-5 pt-2">
                  <RangeField
                    label="Property price"
                    value={price}
                    min={5 * L}
                    max={1000 * L}
                    step={50_000}
                    onChange={(n) => {
                      setPrice(n);
                      applyHelper(n, dp);
                    }}
                    prefix="₹"
                    display={groupIN}
                    parse={parseRupees}
                    minLabel="₹5 L"
                    maxLabel="₹10 Cr"
                    note={rupeesCompact(price)}
                    boxWidth="w-48"
                  />
                  <RangeField
                    label="Down payment"
                    value={dp}
                    min={0}
                    max={90}
                    step={1}
                    onChange={(n) => {
                      setDp(n);
                      applyHelper(price, n);
                    }}
                    suffix="%"
                    minLabel="0%"
                    maxLabel="90%"
                    note={`${rupeesCompact((price * dp) / 100)} paid by you`}
                    boxWidth="w-28"
                  />
                  <p className="t-small text-muted">Loan amount below is set to price minus down payment. Budget stamp duty and registry costs separately.</p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="mt-8 space-y-8">
          <RangeField
            label="Loan amount"
            value={amount}
            min={C.minAmount}
            max={C.maxAmount}
            step={10_000}
            onChange={setAmount}
            prefix="₹"
            display={groupIN}
            parse={parseRupees}
            minLabel="₹1 L"
            maxLabel="₹5 Cr"
            note={rupeesCompact(amount)}
            boxWidth="w-48"
          />
          <RangeField
            label="Interest rate"
            note="Indicative. Use the rate your lender offers."
            value={rate}
            min={C.minRate}
            max={C.maxRate}
            step={0.05}
            onChange={(n) => setRate(Math.round(n * 100) / 100)}
            suffix="% p.a."
            display={(n) => n.toFixed(2).replace(/\.?0+$/, "")}
            minLabel={`${C.minRate}%`}
            maxLabel={`${C.maxRate}%`}
            boxWidth="w-40"
            inputMode="decimal"
          />
          <RangeField
            label="Loan tenure"
            value={years}
            min={1}
            max={30}
            step={1}
            onChange={setYears}
            suffix={years === 1 ? "year" : "years"}
            minLabel="1 year"
            maxLabel="30 years"
            note={`${years * 12} monthly payments`}
            boxWidth="w-36"
          />
        </div>
      </div>

      {/* Results */}
      <div className="relative isolate flex flex-col overflow-hidden rounded-lg border border-n-150 bg-white p-6 shadow-card md:p-8 lg:col-span-5">
        <div className="pointer-events-none absolute -right-20 -top-20 -z-10 h-56 w-56 rounded-full bg-red-500/10 blur-3xl" aria-hidden="true" />
        <div aria-live="polite">
          <p className="t-eyebrow text-muted">Monthly EMI</p>
          <p className="mt-2 flex flex-wrap items-baseline gap-2">
            <span className="text-[44px] leading-none tracking-[-0.03em] text-red-600 md:text-[56px]">
              <AnimatedNumber value={s.monthly} format={rupees} />
            </span>
            <span className="font-semibold text-muted">/month</span>
          </p>
          <dl className="mt-8 grid grid-cols-2 gap-4">
            <div className="rounded-md bg-n-50 p-4">
              <dt className="t-small text-muted">Total interest</dt>
              <dd className="mt-1 text-[19px] text-ink">
                <AnimatedNumber value={s.totalInterest} format={rupees} />
              </dd>
              <dd className="t-small text-muted">{rupeesCompact(s.totalInterest)}</dd>
            </div>
            <div className="rounded-md bg-n-50 p-4">
              <dt className="t-small text-muted">Total payable</dt>
              <dd className="mt-1 text-[19px] text-ink">
                <AnimatedNumber value={s.totalPayable} format={rupees} />
              </dd>
              <dd className="t-small text-muted">{rupeesCompact(s.totalPayable)}</dd>
            </div>
          </dl>
        </div>

        <div className="mt-8">
          <Donut principal={amount} interest={s.totalInterest} />
        </div>

        <div className="mt-auto flex flex-col gap-3 pt-8">
          <Link
            href={`/services/home-loans?${query}#enquire`}
            className="btn-shine group relative inline-flex min-h-14 w-full items-center justify-center gap-3 overflow-hidden rounded-full bg-red-600 px-7 font-semibold text-white shadow-red transition-colors hover:bg-red-700"
          >
            Get this loan sanctioned
            <ArrowRight className="h-4 w-4 transition-transform duration-300 ease-out-premium group-hover:translate-x-1" aria-hidden="true" />
          </Link>
          <button
            type="button"
            onClick={share}
            className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full border border-n-200 font-semibold text-ink transition-colors hover:border-n-400"
          >
            {copied ? <Check className="h-4 w-4 text-success" aria-hidden="true" /> : <Link2 className="h-4 w-4 text-red-500" aria-hidden="true" />}
            <span aria-live="polite">{copied ? "Link copied" : "Share result"}</span>
          </button>
          <p className="t-small flex items-start gap-2 text-muted">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-red-500" strokeWidth={1.8} aria-hidden="true" />
            Figures are indicative. Actual EMI depends on the lender&apos;s rate, fees and terms.
          </p>
        </div>
      </div>

      {/* Amortisation */}
      <div className="rounded-lg border border-n-150 bg-white shadow-card lg:col-span-12">
        <div className="flex flex-col gap-3 p-6 sm:flex-row sm:items-center sm:justify-between md:px-8">
          <button
            type="button"
            aria-expanded={tableOpen}
            aria-controls="amort-table"
            onClick={() => setTableOpen(!tableOpen)}
            className="group flex min-h-12 items-center gap-3 text-left"
          >
            <span className={cn("grid h-9 w-9 place-items-center rounded-full border transition-colors", tableOpen ? "border-red-500 bg-red-500 text-white" : "border-n-200 group-hover:border-red-500")}>
              <ChevronDown className={cn("h-4 w-4 transition-transform duration-300", tableOpen && "rotate-180")} aria-hidden="true" />
            </span>
            <span>
              <span className="block text-[18px] font-bold text-ink">Year-wise breakup</span>
              <span className="block text-[14px] text-muted">Principal, interest and balance for each year of the loan</span>
            </span>
          </button>
          <button type="button" onClick={downloadCsv} className="inline-flex min-h-11 items-center gap-2 self-start rounded-full border-[1.5px] border-red-500 px-5 text-[14px] font-semibold text-red-600 transition-colors hover:bg-red-50 sm:self-auto">
            <Download className="h-4 w-4" aria-hidden="true" /> Download CSV
          </button>
        </div>
        <AnimatePresence initial={false}>
          {tableOpen && (
            <motion.div id="amort-table" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.4, ease: EASE }} className="overflow-hidden">
              <div className="max-h-[480px] overflow-auto border-t border-n-150" tabIndex={0} role="region" aria-label="Year-wise amortisation table">
                <table className="w-full min-w-[560px] text-right text-[14px]">
                  <caption className="sr-only">
                    Year-wise amortisation for a {rupeesCompact(amount)} loan at {rate}% for {years} years
                  </caption>
                  <thead className="sticky top-0 bg-n-50 text-[12px] font-bold uppercase tracking-[0.08em] text-muted">
                    <tr>
                      <th scope="col" className="px-6 py-3 text-left md:px-8">Year</th>
                      <th scope="col" className="px-4 py-3">Principal</th>
                      <th scope="col" className="px-4 py-3">Interest</th>
                      <th scope="col" className="px-4 py-3">Total paid</th>
                      <th scope="col" className="px-6 py-3 md:px-8">Balance</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-n-150 tabular-nums">
                    {rows.map((r) => (
                      <tr key={r.year} className="hover:bg-n-50">
                        <th scope="row" className="px-6 py-2.5 text-left font-semibold md:px-8">{r.year}</th>
                        <td className="px-4 py-2.5">{rupees(r.principalPaid)}</td>
                        <td className="px-4 py-2.5 text-muted">{rupees(r.interestPaid)}</td>
                        <td className="px-4 py-2.5">{rupees(r.totalPaid)}</td>
                        <td className="px-6 py-2.5 font-semibold md:px-8">{rupees(r.balance)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
