import { ArrowLeftRight, Briefcase, Building2, Construction, House, LandPlot, UserRound } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal, RevealItem, Stagger } from "@/components/ui/Reveal";
import { serviceConfig } from "@/config/services";
import { IconCards } from "../blocks";
import { EligibilityEstimator } from "./EligibilityEstimator";

const loanTypes = [
  { icon: House, title: "Home loan", desc: "For a ready or under-construction flat, villa or independent house." },
  { icon: LandPlot, title: "Plot loan", desc: "For a residential plot in an approved layout, if you plan to build later." },
  { icon: Construction, title: "Plot + construction loan", desc: "One loan for the plot and the house you build on it, released in stages." },
  { icon: Building2, title: "Loan against property", desc: "Borrow against a property you already own, for business or personal needs." },
  { icon: ArrowLeftRight, title: "Balance transfer", desc: "Move an existing home loan to a lender with better terms, after fees." },
];

const eligibility = [
  {
    icon: UserRound,
    who: "Salaried",
    rows: [
      ["Age", "Lenders set a minimum age to apply and a maximum age by which the loan must be repaid."],
      ["Income proof", "Recent salary slips, Form 16 and bank statements showing salary credits."],
      ["Credit score (CIBIL)", "A healthy score and clean repayment history help you get better terms."],
      ["Job stability", "Lenders look at how long you've been working and with your current employer."],
    ],
  },
  {
    icon: Briefcase,
    who: "Self-employed",
    rows: [
      ["Age", "Similar limits apply. Some lenders allow a slightly higher age at the end of the loan."],
      ["Income proof", "Income tax returns, financial statements and business bank statements."],
      ["Credit score (CIBIL)", "Personal and business repayment history are both considered."],
      ["Business vintage", "Lenders prefer a business with a steady track record over a few years."],
    ],
  },
];

export function HomeLoansDeep() {
  const banks = serviceConfig.homeLoans.partnerBanks;
  return (
    <>
      <section className="section-y">
        <div className="container-site">
          <SectionHeader eyebrow="Loan types" title="Loans we help {accent}." accent="you with" intro="Not sure which one you need? Tell us what you're buying and we'll explain." />
          <IconCards className="mt-12" items={loanTypes} />
        </div>
      </section>

      <section className="bg-n-50 section-y">
        <div className="container-site">
          <SectionHeader eyebrow="Eligibility at a glance" title="What lenders {accent}." accent="look at" intro="General guidance. Each lender sets its own limits." />
          <Stagger className="mt-12 grid gap-6 md:grid-cols-2">
            {eligibility.map((e) => (
              <RevealItem key={e.who} className="rounded-lg border border-n-150 bg-white p-6 shadow-soft md:p-8">
                <div className="flex items-center gap-3">
                  <span className="grid h-11 w-11 place-items-center rounded-sm bg-red-500 text-white">
                    <e.icon className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />
                  </span>
                  <h3 className="t-h3">{e.who}</h3>
                </div>
                <dl className="mt-6 divide-y divide-n-150">
                  {e.rows.map(([k, v]) => (
                    <div key={k} className="grid gap-1 py-4 sm:grid-cols-[150px_1fr] sm:gap-4">
                      <dt className="font-semibold text-ink">{k}</dt>
                      <dd className="text-[15px] text-muted">{v}</dd>
                    </div>
                  ))}
                </dl>
              </RevealItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="section-y" id="eligibility">
        <div className="container-site">
          <SectionHeader eyebrow="Quick eligibility estimate" title="How much could you {accent}?" accent="borrow" intro="A rough, indicative figure in seconds. Your advisor will confirm with lenders." />
          <Reveal className="mt-12">
            <EligibilityEstimator />
          </Reveal>
          <Reveal className="mt-12 rounded-lg border border-n-150 bg-n-50 p-6 text-center md:p-8">
            <p className="t-eyebrow text-muted">Partner lenders</p>
            {banks.length > 0 ? (
              <ul className="mt-4 flex flex-wrap justify-center gap-3">
                {banks.map((b) => (
                  <li key={b} className="rounded-full border border-n-200 bg-white px-4 py-2 text-[15px] font-semibold text-ink">
                    {b}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-2 text-[18px] font-semibold text-ink">We work with leading banks and housing finance companies.</p>
            )}
          </Reveal>
        </div>
      </section>
    </>
  );
}
