import type { Metadata } from "next";
import Image from "next/image";
import { BadgeCheck, Eye, HeartHandshake, ScanSearch, ShieldCheck, Target, User } from "lucide-react";
import { site } from "@/data/site";
import { AboutHero } from "@/components/about/AboutHero";
import { Backdrop } from "@/components/layout/Backdrop";
import { CtaStrip } from "@/components/layout/CtaStrip";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal, RevealItem, Stagger } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { StoryTimeline } from "@/components/about/StoryTimeline";

export const metadata: Metadata = {
  title: "Our Story",
  description: "Since 2014, Max Realty has helped Indore families and investors buy verified projects with honest advice.",
};

const values = [
  { icon: ShieldCheck, title: "Verified", text: "We list a project only after checking RERA registration, title and approvals. If papers aren't clear, we don't show it." },
  { icon: ScanSearch, title: "Transparent", text: "Prices with their units, charges in writing, and straight answers, including when a project isn't right for you." },
  { icon: HeartHandshake, title: "Customer-first", text: "One advisor stays with you from the first call to registry and after. Your timeline sets the pace, not ours." },
];

export default function AboutPage() {
  return (
    <>
      <AboutHero />

      {/* Story timeline */}
      <section className="section-y bg-[linear-gradient(160deg,#f5f9fd_0%,#e9f1fb_100%)]">
        <div className="container-site">
          <SectionHeader eyebrow="Timeline" title="Twelve years, one {accent}." accent="promise" intro="How a one-room office near Bengali Square became the advisor many Indore families call first." />
          <div className="mt-6 lg:mt-8">
            <StoryTimeline />
          </div>
        </div>
      </section>

      {/* Founder */}
      <section className="section-y relative isolate overflow-hidden">
        <Backdrop glows="left" />
        <div className="container-site grid items-center gap-12 lg:grid-cols-12 lg:gap-6">
          <Reveal className="lg:col-span-5">
            <figure className="relative overflow-hidden rounded-lg border border-n-150 bg-white p-2 shadow-card">
              <div role="img" aria-label="Photo of Prashant Goyal (placeholder)" className="grid aspect-[4/5] place-items-center rounded-md bg-gradient-to-b from-n-75 to-red-50">
                <span className="flex flex-col items-center gap-3 text-muted">
                  <span className="grid h-20 w-20 place-items-center rounded-full bg-white shadow-soft">
                    <User className="h-8 w-8 text-red-500" strokeWidth={1.8} />
                  </span>
                  <span className="t-small">[FOUNDER PHOTO]</span>
                </span>
              </div>
              <figcaption className="flex items-center justify-between px-4 py-4">
                <span>
                  <span className="block font-bold">Prashant Goyal</span>
                  <span className="t-small text-muted">Founder, Max Realty</span>
                </span>
                <BadgeCheck className="h-6 w-6 text-red-500" strokeWidth={1.8} />
              </figcaption>
            </figure>
          </Reveal>
          <div className="lg:col-span-6 lg:col-start-7">
            <SectionHeader eyebrow="From the founder" title="Buy like it's your {accent}." accent="family's money" />
            <Reveal delay={0.2}>
              <blockquote className="mt-8 border-l-2 border-red-500 pl-6 text-[22px] font-semibold leading-[1.5] tracking-[-0.01em] text-ink">
                “[FOUNDER MESSAGE: 3–4 lines in Prashant Goyal&apos;s own words about why he started Max Realty and what buyers can expect.]”
              </blockquote>
              <p className="mt-6 font-script text-[28px] text-red-700">Prashant Goyal</p>
              <p className="t-small text-muted">Founder, since 2014</p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Vision & mission */}
      <section className="section-y bg-n-75">
        <div className="container-site">
          <SectionHeader eyebrow="Vision & mission" title="Where we're {accent}." accent="headed" />
          <Stagger className="mt-12 grid gap-6 md:grid-cols-2">
            {[
              {
                icon: Eye,
                label: "Vision",
                text: "Become Indore's most trusted real estate partner, known for transparency, integrity and value-driven property solutions.",
                img: { src: "/images/services/property-valuation-card.webp", alt: "Aerial view of a planned plotted township with tree-lined roads at sunset", pos: "object-center" },
              },
              {
                icon: Target,
                label: "Mission",
                text: "Simplify real estate through verified listings, honest guidance and smooth transactions, so clients decide with confidence.",
                img: { src: "/images/services/home-loans-card.webp", alt: "A hand holding a small model house and a set of house keys", pos: "object-[50%_40%]" },
              },
            ].map((c) => (
              <RevealItem key={c.label} className="group relative flex h-full flex-col overflow-hidden rounded-lg border border-n-150 bg-white shadow-card">
                <div className="relative aspect-[16/9] overflow-hidden bg-n-100">
                  <Image src={c.img.src} alt={c.img.alt} fill sizes="(min-width: 768px) 50vw, 100vw" className={`object-cover ${c.img.pos} transition-transform duration-700 ease-out-premium group-hover:scale-[1.04]`} />
                  <span className="absolute left-6 top-6 grid h-12 w-12 place-items-center rounded-md bg-white/95 text-red-500 shadow-soft md:left-8 md:top-8">
                    <c.icon className="h-6 w-6" strokeWidth={1.8} />
                  </span>
                </div>
                <div className="p-8 md:p-10">
                  <p className="t-eyebrow text-red-700">{c.label}</p>
                  <p className="mt-4 text-[22px] font-semibold leading-[1.45] tracking-[-0.01em]">{c.text}</p>
                </div>
              </RevealItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Values */}
      <section className="section-y">
        <div className="container-site">
          <SectionHeader eyebrow="What we stand for" title="Three values. {accent}." accent="No exceptions" intro="They decide which projects we list and how we talk to you about them." />
          <Stagger className="mt-12 grid gap-6 md:grid-cols-3">
            {values.map((v, i) => (
              <RevealItem key={v.title} className="h-full rounded-lg border border-n-150 bg-white p-8 shadow-card transition-[transform,box-shadow] duration-300 ease-out-premium hover:-translate-y-1 hover:shadow-card-hover">
                <div className="flex items-center justify-between">
                  <v.icon className="h-6 w-6 text-red-500" strokeWidth={1.8} />
                  <span className="t-num text-[14px] text-n-400">0{i + 1}</span>
                </div>
                <h3 className="t-h3 mt-8">{v.title}</h3>
                <p className="mt-2 text-muted">{v.text}</p>
              </RevealItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* RERA trust block */}
      <section className="py-16 lg:py-24">
        <div className="container-site">
          <Reveal className="flex flex-col items-start gap-6 rounded-lg border border-pinkline bg-red-50 p-8 md:flex-row md:items-center md:justify-between md:p-12">
            <div className="flex items-start gap-4">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-white text-red-500 shadow-soft">
                <BadgeCheck className="h-6 w-6" strokeWidth={1.8} />
              </span>
              <div>
                <p className="t-eyebrow text-red-700">Registered agent</p>
                <p className="mt-2 text-[22px] font-bold tracking-[-0.01em]">
                  MP RERA Agent Reg. No. <span className="t-num">{site.reraAgentNo}</span>
                </p>
                <p className="mt-1 text-muted">You can verify our registration on the MP RERA portal.</p>
              </div>
            </div>
            <Button href="https://www.rera.mp.gov.in/" variant="outline" external>
              Verify on MP RERA
            </Button>
          </Reveal>
        </div>
      </section>

      <CtaStrip title="Meet us, then decide. " accent="No pressure." sub="Visit the office or a site with an advisor. Free, and on your schedule." />
    </>
  );
}
