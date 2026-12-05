"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import { hasType, projects, typeLabels, type ProjectType } from "@/data/projects";
import { site } from "@/data/site";
import { offeringIcons } from "@/components/ui/icons";
import { useEnquiry } from "@/components/layout/Enquiry";
import { EASE, inView } from "@/lib/motion";

const TYPES = Object.keys(typeLabels) as ProjectType[];
const TILE_H = 72;
const TILE_GAP = 24;
/** Vertical span of the connector's bus line: from the first tile's centre to the last. */
const BUS_H = (TYPES.length - 1) * (TILE_H + TILE_GAP);

const ticks = ["RERA-verified projects only", "Free site visit", "One advisor till registry"];

export function AboutAdvisor() {
  const { open } = useEnquiry();
  const offerings = TYPES.map((type) => ({
    type,
    label: typeLabels[type],
    count: projects.filter((p) => hasType(p, type)).length,
    Icon: offeringIcons[type],
  }));

  return (
    <section aria-labelledby="about-advisor-h2" className="section-y relative bg-white">
      <div className="container-site">
        <div className="flex flex-col gap-4">
          <p className="t-eyebrow text-muted">
            <span className="mr-2 inline-block h-1.5 w-1.5 -translate-y-px rounded-full bg-red-500 align-middle" />
            About Max Realty
          </p>
          <h2
            id="about-advisor-h2"
            className="max-w-[18ch] text-[32px] font-extrabold leading-[1.15] tracking-[-0.025em] text-ink md:text-[44px]"
          >
            Your{" "}
            <span className="rounded-[8px] bg-red-500 px-3 text-white [box-decoration-break:clone] [-webkit-box-decoration-break:clone]">
              property advisor
            </span>{" "}
            in Indore.
          </h2>
        </div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={inView}
          className="relative mt-12 flex flex-col items-stretch gap-10 md:mt-16 md:flex-row md:items-center md:gap-0"
        >
          {/* Advisor card */}
          <motion.div
            variants={{ hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE } } }}
            className="flex w-full shrink-0 flex-col rounded-[20px] bg-red-500 p-[34px] text-white shadow-[6px_6px_0_#16161D] md:w-[300px] min-[1200px]:h-[380px] min-[1200px]:w-[460px] min-[1200px]:shadow-[8px_8px_0_#16161D]"
          >
            <Image src="/brand/max-realty-logo-white.png" alt="Max Realty" width={1159} height={451} className="h-9 w-auto" />
            <p className="mt-6 text-[13px] font-extrabold tracking-[0.2em]">PROPERTY ADVISOR</p>
            <p className="mt-3 text-[26px] font-extrabold leading-[1.25] md:text-[28px]">
              We find, check and stand by your property.
            </p>
            <ul className="mt-6 flex flex-col gap-3">
              {ticks.map((t) => (
                <li key={t} className="flex items-center gap-2 text-[15px] font-semibold">
                  <Check className="h-[18px] w-[18px] shrink-0" strokeWidth={2.4} aria-hidden="true" />
                  {t}
                </li>
              ))}
            </ul>
            <button
              type="button"
              onClick={() => open({ mode: "enquire" })}
              className="mt-auto inline-flex min-h-11 w-fit items-center gap-2 self-start rounded-full bg-white px-6 py-3 text-[15px] font-extrabold text-red-600 transition-colors duration-200 ease-out-premium hover:bg-n-50"
            >
              Talk to an advisor <span aria-hidden="true">→</span>
            </button>
          </motion.div>

          {/* Connector: pure CSS, percentage-positioned so it scales with the column width at any breakpoint. */}
          <div
            aria-hidden="true"
            className="relative mx-auto hidden w-[110px] shrink-0 md:block min-[1200px]:w-[170px]"
            style={{ height: `${BUS_H}px` }}
          >
            <motion.span
              variants={{ hidden: { scaleX: 0 }, show: { scaleX: 1, transition: { duration: 0.4, ease: EASE, delay: 0.35 } } }}
              style={{ transformOrigin: "left center" }}
              className="absolute left-0 top-1/2 h-[3px] w-[76%] -translate-y-1/2 bg-ink"
            />
            <motion.span
              variants={{ hidden: { scaleY: 0 }, show: { scaleY: 1, transition: { duration: 0.4, ease: EASE, delay: 0.45 } } }}
              className="absolute left-[76%] top-0 h-full w-[3px] -translate-x-1/2 bg-ink"
            />
            {offerings.map((o, i) => (
              <motion.span
                key={o.type}
                variants={{ hidden: { scaleX: 0 }, show: { scaleX: 1, transition: { duration: 0.3, ease: EASE, delay: 0.55 + i * 0.05 } } }}
                style={{ top: `${(i / (offerings.length - 1)) * 100}%`, transformOrigin: "left center" }}
                className="absolute left-[76%] h-[3px] w-[24%] -translate-y-1/2 bg-ink"
              />
            ))}
            <motion.span
              variants={{ hidden: { opacity: 0, scale: 0.4 }, show: { opacity: 1, scale: 1, transition: { duration: 0.25, ease: EASE, delay: 0.5 } } }}
              className="absolute left-[76%] top-1/2 h-[17px] w-[17px] -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] border-ink bg-red-500"
            />
          </div>

          {/* What we offer */}
          <div className="flex w-full flex-col gap-6 md:w-[300px] min-[1200px]:w-[460px]">
            <p className="t-eyebrow text-muted">
              <span className="mr-2 inline-block h-1.5 w-1.5 -translate-y-px rounded-full bg-red-500 align-middle" />
              What we offer
            </p>
            <ul className="flex flex-col gap-6">
              {offerings.map((o, i) => {
                const count = `${o.count} project${o.count === 1 ? "" : "s"}`;
                return (
                  <motion.li
                    key={o.type}
                    variants={{
                      hidden: { opacity: 0, x: 24 },
                      show: { opacity: 1, x: 0, transition: { duration: 0.4, ease: EASE, delay: 0.6 + i * 0.08 } },
                    }}
                  >
                    <Link
                      href={`/projects?type=${o.type}`}
                      aria-label={`${o.label} — ${count}`}
                      className="group flex h-[72px] items-center gap-3 rounded-[14px] border-2 border-ink bg-white pl-[14px] pr-[18px] text-ink transition-colors duration-200 ease-out-premium hover:bg-red-500 hover:text-white focus-visible:outline-[3px] focus-visible:outline-ink focus-visible:outline-offset-[3px] active:scale-[0.98]"
                    >
                      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-[10px] bg-red-500 text-white transition-colors duration-200 ease-out-premium group-hover:bg-ink">
                        <o.Icon className="h-[18px] w-[18px]" strokeWidth={1.8} aria-hidden="true" />
                      </span>
                      <span className="flex-1 text-[18px] font-extrabold">{o.label}</span>
                      <span className="text-[14px] font-semibold text-muted group-hover:text-white/85">{count}</span>
                      <ArrowRight className="h-4 w-4 shrink-0 transition-transform duration-200 ease-out-premium group-hover:translate-x-1" aria-hidden="true" />
                    </Link>
                  </motion.li>
                );
              })}
            </ul>
          </div>
        </motion.div>

        {/* Who we are */}
        <div className="mt-14 flex flex-col gap-3 border-t border-n-200 pt-[18px] md:flex-row md:items-center md:justify-between lg:mt-16">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-[13px] text-muted">
            <span className="text-[11px] font-bold tracking-[0.14em] text-ink">WHO WE ARE</span>
            <Sep />
            <span>
              Est. <strong className="font-bold text-ink">{site.founded}</strong>
            </span>
            <Sep />
            <span>
              Founder <strong className="font-bold text-ink">{site.founder}</strong>
            </span>
            <Sep />
            <span>
              Office <strong className="font-bold text-ink">Bengali Square, Indore</strong>
            </span>
            <Sep />
            <span>
              MP RERA Agent No. <strong className="font-bold text-ink">{site.reraAgentNo}</strong>
            </span>
          </div>
          <Link href="/about" className="text-[13px] font-semibold text-red-600 transition-colors hover:text-red-700">
            Our story →
          </Link>
        </div>
      </div>
    </section>
  );
}

function Sep() {
  return (
    <>
      <span aria-hidden="true" className="hidden h-[14px] w-px bg-n-200 md:inline-block" />
      <span aria-hidden="true" className="md:hidden">
        ·
      </span>
    </>
  );
}
