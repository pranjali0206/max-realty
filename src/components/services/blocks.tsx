/**
 * Building blocks for the service pages. Server components; interactive bits are imported
 * client components (buttons, accordion, forms).
 */
import Image from "next/image";
import Link from "next/link";
import { Suspense, type CSSProperties } from "react";
import { ArrowRight, BadgeCheck, CalendarClock, Check, Download, Info, Mail, Phone, UserRound } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Breadcrumb, type Crumb } from "@/components/layout/PageHeader";
import { Backdrop } from "@/components/layout/Backdrop";
import { EnquireButton } from "@/components/layout/Enquiry";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { AccentWord } from "@/components/ui/AccentWord";
import { Button } from "@/components/ui/Button";
import { Accordion } from "@/components/ui/Accordion";
import { Reveal, RevealItem, RevealLi, Stagger } from "@/components/ui/Reveal";
import { WhatsAppIcon } from "@/components/ui/icons";
import { ProjectCard } from "@/components/project/ProjectCard";
import { getProject, type Project } from "@/data/projects";
import { site, telLink, waService } from "@/data/site";
import { serviceConfig } from "@/config/services";
import type { Faq, IconCard, ServiceContent, Step } from "@/content/services/types";
import { cn } from "@/lib/cn";
import { faqLd, JsonLd } from "./schema";
import { ServiceEnquiryForm } from "./ServiceEnquiryForm";

/** Splits "Title with {accent}." and puts the animated red word in. */
export function AccentTitle({ title, accent, dark }: { title: string; accent: string; dark?: boolean }) {
  const [before, after = ""] = title.split("{accent}");
  return (
    <>
      {before}
      <AccentWord dark={dark}>{accent}</AccentWord>
      {after}
    </>
  );
}

/* ───────────── 1–2. Breadcrumb + split hero ───────────── */

export function ServiceHero({
  crumbs,
  eyebrow = "How we help",
  title,
  accent,
  lead,
  intro,
  ticks,
  hindi,
  service,
  image,
  imageAlt,
  imageSizes = "(min-width: 1024px) 560px, 100vw",
  chip,
}: {
  crumbs: Crumb[];
  eyebrow?: string;
  title: string;
  accent: string;
  lead?: string;
  intro: string;
  ticks?: string[];
  hindi?: string;
  /** Service name pre-selected in the enquiry modal + WhatsApp message */
  service: string;
  image: string;
  imageAlt: string;
  imageSizes?: string;
  chip?: { icon: LucideIcon; label: string; value: string };
}) {
  return (
    <section className="relative isolate overflow-hidden pt-28 pb-16 lg:pt-40 lg:pb-24">
      <Backdrop glows="right" />
      <div className="container-site">
        <Breadcrumb items={crumbs} />
        <div className="mt-8 grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-6">
            <div className="hero-in" style={{ "--d": "0ms" } as CSSProperties}>
              <p className="t-eyebrow text-muted">
                <span className="mr-2 inline-block h-1.5 w-1.5 -translate-y-px rounded-full bg-red-500 align-middle" />
                {eyebrow}
              </p>
            </div>
            <div className="hero-rise" style={{ "--d": "70ms" } as CSSProperties}>
              <h1 className="t-h1 mt-4 max-w-[18ch]">
                <AccentTitle title={title} accent={accent} />
              </h1>
            </div>
            {lead && (
              <div className="hero-rise" style={{ "--d": "140ms" } as CSSProperties}>
                <p className="mt-5 text-[20px] font-bold tracking-[-0.01em] text-ink">{lead}</p>
              </div>
            )}
            <div className="hero-rise" style={{ "--d": "210ms" } as CSSProperties}>
              <p className="t-body-l mt-3 max-w-[560px] text-muted">{intro}</p>
            </div>
            {ticks && (
              <div className="hero-in" style={{ "--d": "280ms" } as CSSProperties}>
                <ul className="mt-6 space-y-2.5">
                  {ticks.map((t) => (
                    <li key={t} className="flex items-start gap-3 text-[16px] font-medium text-n-800">
                      <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-red-50 text-red-600">
                        <Check className="h-3.5 w-3.5" strokeWidth={2.6} aria-hidden="true" />
                      </span>
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            )}
            <div className="hero-in mt-8 flex flex-col gap-3 sm:flex-row sm:items-center" style={{ "--d": "350ms" } as CSSProperties}>
              <EnquireButton service={service} mode="enquire" size="lg" magnetic>
                Talk to an expert
              </EnquireButton>
              <Button href={waService(service)} variant="whatsapp" size="lg" icon={<WhatsAppIcon />}>
                WhatsApp us
              </Button>
            </div>
            {hindi && (
              <div className="hero-in" style={{ "--d": "420ms" } as CSSProperties}>
                <p lang="hi" className="hindi mt-6">
                  {hindi}
                </p>
              </div>
            )}
          </div>

          <div className="hero-in relative lg:col-span-6" style={{ "--d": "150ms" } as CSSProperties}>
            <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-n-100 shadow-card">
              <Image src={image} alt={imageAlt} fill sizes={imageSizes} loading="eager" fetchPriority="high" className="object-cover" />
            </div>
            {chip && (
              <div className="absolute -bottom-6 left-4 flex items-center gap-3 rounded-md border border-n-150 bg-white/95 py-3 pl-3 pr-5 shadow-card-hover backdrop-blur sm:left-6">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-sm bg-red-500 text-white">
                  <chip.icon className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />
                </span>
                <span className="flex flex-col">
                  <span className="text-[12px] font-semibold uppercase tracking-[0.08em] text-muted">{chip.label}</span>
                  <span className="text-[15px] font-bold leading-snug text-ink">{chip.value}</span>
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────────── 3. Icon cards ───────────── */

export function IconCards({ items, className }: { items: IconCard[]; className?: string }) {
  return (
    <Stagger className={cn("grid gap-4 sm:grid-cols-2 lg:grid-cols-3", className)}>
      {items.map((w) => (
        <RevealItem
          key={w.title}
          className="group h-full rounded-lg border border-n-150 bg-white p-6 shadow-soft transition-[transform,box-shadow] duration-300 ease-out-premium hover:-translate-y-1 hover:shadow-card-hover md:p-8"
        >
          <span className="grid h-12 w-12 place-items-center rounded-md bg-red-500 text-white shadow-red transition-transform duration-300 ease-out-premium group-hover:scale-105">
            <w.icon className="h-6 w-6" strokeWidth={1.8} aria-hidden="true" />
          </span>
          <h3 className="mt-6 text-[19px] font-bold tracking-[-0.01em]">{w.title}</h3>
          <p className="mt-2 text-[15px] text-muted">{w.desc}</p>
        </RevealItem>
      ))}
    </Stagger>
  );
}

/* ───────────── 4. Numbered timeline (horizontal ≥ lg, vertical below) ───────────── */

export function StepsTimeline({ steps, className }: { steps: Step[]; className?: string }) {
  const cols = steps.length >= 6 ? "lg:grid-cols-6" : steps.length === 5 ? "lg:grid-cols-5" : steps.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3";
  return (
    <Stagger className={cn("relative", className)} step={0.1}>
      <div className="absolute left-0 right-0 top-6 hidden border-t-2 border-dashed border-red-200 lg:block" aria-hidden="true" />
      <ol className={cn("relative grid gap-0 lg:gap-6", cols)}>
        {steps.map((s, i) => (
          <RevealLi key={s.title} className="relative flex gap-5 pb-8 last:pb-0 lg:block lg:pb-0">
            {i < steps.length - 1 && <span className="absolute bottom-0 left-6 top-12 border-l-2 border-dashed border-red-200 lg:hidden" aria-hidden="true" />}
            <span className="t-num relative grid h-12 w-12 shrink-0 place-items-center rounded-full bg-red-500 text-[18px] text-white shadow-red ring-8 ring-white">
              {i + 1}
            </span>
            <div className="pt-2 lg:pt-0">
              <h3 className="text-[19px] font-bold tracking-[-0.01em] lg:mt-6">{s.title}</h3>
              <p className="mt-1.5 max-w-[34ch] text-[15px] text-muted">{s.desc}</p>
            </div>
          </RevealLi>
        ))}
      </ol>
    </Stagger>
  );
}

/* ───────────── 6. Documents checklist ───────────── */

export function DocumentsChecklist({ slug, documents }: { slug: string; documents: NonNullable<ServiceContent["documents"]> }) {
  return (
    <section className="bg-n-75 section-y">
      <div className="container-site">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeader eyebrow="Checklist" title="Documents you'll {accent}." accent="need" intro={documents.intro} />
          <Reveal>
            <a
              href={`/checklists/${slug}`}
              target="_blank"
              rel="noopener"
              className="inline-flex min-h-12 items-center gap-2 rounded-full border-[1.5px] border-red-500 bg-white px-6 text-[15px] font-semibold text-red-600 transition-colors hover:bg-red-50"
            >
              <Download className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
              Download checklist (PDF)
            </a>
          </Reveal>
        </div>
        <Stagger className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {documents.groups.map((g) => (
            <RevealItem key={g.title} className="h-full rounded-lg border border-n-150 bg-white p-6 shadow-soft md:p-8">
              <h3 className="t-eyebrow text-red-700">{g.title}</h3>
              <ul className="mt-4 space-y-3">
                {g.items.map((it) => (
                  <li key={it} className="flex items-start gap-3 text-[15px] text-n-800">
                    <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-[5px] border-[1.5px] border-red-300 bg-red-50 text-red-600">
                      <Check className="h-3 w-3" strokeWidth={3} aria-hidden="true" />
                    </span>
                    {it}
                  </li>
                ))}
              </ul>
            </RevealItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

/* ───────────── 7. Why Max Realty ───────────── */

const trust = [
  { icon: BadgeCheck, title: "RERA-registered agent", desc: "Registered with MP RERA as a real estate agent, so you know who you're dealing with." },
  { icon: CalendarClock, title: `In Indore since ${site.founded}`, desc: "Years of deals across the city's growth corridors, and the local knowledge that comes with it." },
  { icon: UserRound, title: "One advisor till registry", desc: "The same person from your first call to registry day, and after." },
];

export function WhyMaxRealty() {
  return (
    <section className="section-y">
      <div className="container-site grid gap-12 lg:grid-cols-12 lg:gap-6">
        <div className="lg:col-span-5">
          <SectionHeader eyebrow="Why Max Realty" title="Advice you can {accent}." accent="trust" intro="We'd rather lose a deal than sell you the wrong property." />
          <Reveal>
            <p className="mt-6 inline-flex items-center gap-2 rounded-full border border-n-150 bg-n-50 px-4 py-2 text-[14px] font-semibold text-n-800">
              <BadgeCheck className="h-4 w-4 text-success" strokeWidth={2} aria-hidden="true" />
              MP RERA Agent No. <span className="t-num">{serviceConfig.reraAgentNo}</span>
            </p>
          </Reveal>
        </div>
        <Stagger className="grid gap-4 lg:col-span-6 lg:col-start-7">
          {trust.map((p) => (
            <RevealItem key={p.title} className="flex gap-4 rounded-md border border-n-150 bg-white p-6 shadow-soft">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-sm bg-red-500 text-white">
                <p.icon className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />
              </span>
              <div>
                <h3 className="text-[18px] font-bold">{p.title}</h3>
                <p className="mt-1 text-muted">{p.desc}</p>
              </div>
            </RevealItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

/* ───────────── 8. FAQ (+ FAQPage JSON-LD) ───────────── */

export function ServiceFaq({ faqs, title = "Good {accent}.", accent = "questions", intro = "Can't find your answer? Call or WhatsApp us." }: { faqs: Faq[]; title?: string; accent?: string; intro?: string }) {
  const ld = faqLd(faqs);
  return (
    <section className="bg-n-50 section-y">
      {ld && <JsonLd data={ld} />}
      <div className="container-site grid gap-12 lg:grid-cols-12 lg:gap-6">
        <div className="lg:col-span-4">
          <SectionHeader eyebrow="FAQ" title={title} accent={accent} intro={intro} />
        </div>
        <div className="lg:col-span-8">
          <Accordion items={faqs} />
        </div>
      </div>
    </section>
  );
}

/* ───────────── 9. Related services + projects ───────────── */

export function ServiceCard({ s, large, priority }: { s: ServiceContent; large?: boolean; priority?: boolean }) {
  return (
    <Link
      href={`/services/${s.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-lg border border-n-150 bg-white shadow-card transition-[transform,box-shadow] duration-300 ease-out-premium hover:-translate-y-1 hover:shadow-card-hover active:scale-[0.98]"
    >
      <div className={cn("relative overflow-hidden bg-n-100", large ? "aspect-[16/10]" : "aspect-[4/3]")}>
        <Image
          src={s.image.card}
          alt={s.image.cardAlt}
          fill
          sizes={large ? "(min-width: 1024px) 600px, (min-width: 640px) 50vw, 100vw" : "(min-width: 1024px) 290px, (min-width: 640px) 50vw, 100vw"}
          loading={priority ? "eager" : "lazy"}
          className="object-cover transition-transform duration-700 ease-out-premium group-hover:scale-[1.04]"
        />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className={cn("font-bold tracking-[-0.01em]", large ? "text-[24px]" : "text-[19px]")}>{s.title}</h3>
        <p className="mt-1 text-[15px] text-muted">{s.oneLiner}</p>
        {large && (
          <ul className="mt-4 space-y-2 text-[15px] text-n-800">
            {s.cardBullets.map((b) => (
              <li key={b} className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-red-500" aria-hidden="true" />
                {b}
              </li>
            ))}
          </ul>
        )}
        <span className="mt-auto inline-flex items-center gap-2 pt-6 text-[15px] font-semibold text-ink group-hover:text-red-700">
          Explore <ArrowRight className="h-4 w-4 text-red-500 transition-transform duration-300 ease-out-premium group-hover:translate-x-1" aria-hidden="true" />
        </span>
      </div>
    </Link>
  );
}

export function RelatedBlock({ services, projectSlugs }: { services: ServiceContent[]; projectSlugs: string[] }) {
  const projects = projectSlugs.map(getProject).filter(Boolean) as Project[];
  return (
    <section className="section-y">
      <div className="container-site">
        <SectionHeader eyebrow="Related services" title="More ways we {accent}." accent="help" />
        <Stagger className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s) => (
            <RevealItem key={s.slug}>
              <ServiceCard s={s} />
            </RevealItem>
          ))}
        </Stagger>

        {projects.length > 0 && (
          <div className="mt-24">
            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <SectionHeader eyebrow="Verified projects" title="Projects buyers are {accent}." accent="exploring" />
              <Reveal>
                <Button href="/projects" variant="secondary">
                  See all projects
                </Button>
              </Reveal>
            </div>
            <Stagger className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {projects.map((p) => (
                <RevealItem key={p.slug}>
                  <ProjectCard project={p} />
                </RevealItem>
              ))}
            </Stagger>
          </div>
        )}
      </div>
    </section>
  );
}

/* ───────────── 10. CTA band (solid ink) ───────────── */

export function ServiceCtaBand({ title, sub, hindi, service }: { title: string; sub: string; hindi?: string; service: string }) {
  return (
    <section className="px-4 py-16 md:px-6 lg:py-24">
      <div className="relative isolate mx-auto max-w-[1200px] overflow-hidden rounded-lg bg-ink px-6 py-16 text-center md:px-12 lg:py-20">
        <Image src="/images/services/cta-band-bg.webp" alt="" fill sizes="(min-width: 1248px) 1200px, 100vw" className="-z-10 object-cover opacity-15" />
        <div className="animate-drift absolute left-1/2 top-1/2 -z-10 h-[420px] w-[620px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-red-500/20 blur-[120px]" aria-hidden="true" />
        <Stagger className="flex flex-col items-center">
          <RevealItem>
            <p className="t-eyebrow text-white/70">
              <span className="mr-2 inline-block h-1.5 w-1.5 -translate-y-px rounded-full bg-dark-accent align-middle" />
              Free consultation
            </p>
          </RevealItem>
          <RevealItem>
            <h2 className="t-h2 mt-4 max-w-[20ch] text-white">{title}</h2>
          </RevealItem>
          <RevealItem>
            <p className="t-body-l mt-4 text-white/75">{sub}</p>
            {hindi && (
              <p lang="hi" className="hindi mt-1 !text-dark-accent">
                {hindi}
              </p>
            )}
          </RevealItem>
          <RevealItem className="mt-10 flex flex-col items-center gap-3 sm:flex-row">
            <EnquireButton service={service} mode="enquire" size="lg" magnetic>
              Book a free consultation
            </EnquireButton>
            <Button href={telLink} variant="light" size="lg" icon={<Phone className="text-red-500" strokeWidth={1.8} />} arrow={false}>
              <span className="t-num">{site.phoneDisplay}</span>
            </Button>
          </RevealItem>
        </Stagger>
      </div>
    </section>
  );
}

/* ───────────── 11. Inline enquiry form ───────────── */

export function ServiceEnquirySection({ service, title, intro, source }: { service: string; title: string; intro: string; source: string }) {
  const topic = service === "EMI Calculator" ? "your loan" : service.toLowerCase().replace("& documents", "and document checks");
  return (
    <section id="enquire" className="relative isolate scroll-mt-24 overflow-hidden bg-n-75 section-y">
      <Backdrop glows="left" />
      <div className="container-site grid gap-12 lg:grid-cols-12 lg:gap-6">
        <div className="lg:col-span-5">
          <SectionHeader eyebrow="Enquire" title="Let's talk about {accent}." accent={topic} intro="Leave your number, or reach us directly. Same advisor either way." />
          <Stagger className="mt-8 space-y-3">
            <RevealItem>
              <a href={telLink} className="inline-flex min-h-11 items-center gap-3 font-semibold text-ink hover:text-red-700">
                <Phone className="h-5 w-5 text-red-500" strokeWidth={1.8} aria-hidden="true" />
                <span className="t-num">{site.phoneDisplay}</span>
              </a>
            </RevealItem>
            <RevealItem>
              <a href={waService(service)} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-3 font-semibold text-ink hover:text-success">
                <WhatsAppIcon className="text-success" /> WhatsApp us
              </a>
            </RevealItem>
            <RevealItem>
              <a href={`mailto:${site.email}`} className="inline-flex min-h-11 items-center gap-3 font-semibold text-ink hover:text-red-700">
                <Mail className="h-5 w-5 text-red-500" strokeWidth={1.8} aria-hidden="true" />
                {site.email}
              </a>
            </RevealItem>
          </Stagger>
        </div>
        <div className="lg:col-span-6 lg:col-start-7">
          <Reveal className="rounded-lg border border-n-150 bg-white p-6 shadow-card md:p-8">
            <h3 className="text-[24px] font-extrabold leading-tight tracking-[-0.02em]">{title}</h3>
            <p className="mt-2 text-muted">{intro}</p>
            <Suspense fallback={<ServiceEnquiryForm service={service} source={source} prefill={false} />}>
              <ServiceEnquiryForm service={service} source={source} />
            </Suspense>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ───────────── misc ───────────── */

export function Disclaimer({ children, className, dark }: { children: React.ReactNode; className?: string; dark?: boolean }) {
  return (
    <p className={cn("t-small flex items-start gap-2", dark ? "text-white/70" : "text-muted", className)}>
      <Info className={cn("mt-0.5 h-4 w-4 shrink-0", dark ? "text-dark-accent" : "text-red-500")} strokeWidth={1.8} aria-hidden="true" />
      <span>{children}</span>
    </p>
  );
}
