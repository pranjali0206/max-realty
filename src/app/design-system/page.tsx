import type { Metadata } from "next";
import { ArrowRight, MapPin, Phone } from "lucide-react";
import { getProject } from "@/data/projects";
import { homeFaqs, site } from "@/data/site";
import { Button } from "@/components/ui/Button";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Accordion } from "@/components/ui/Accordion";
import { Counter } from "@/components/ui/Counter";
import { Logo } from "@/components/ui/Logo";
import { WhatsAppIcon } from "@/components/ui/icons";
import { ProjectCard, ProjectCardSkeleton, ReraBadge, StatusTag } from "@/components/project/ProjectCard";
import { Breadcrumb } from "@/components/layout/PageHeader";
import { FieldsDemo, VideoCardDemo } from "@/components/design-system/Demos";

export const metadata: Metadata = { title: "Design system", robots: { index: false, follow: false } };

const red = [
  ["50", "#FFF4F4"],
  ["100", "#FFE3E4"],
  ["200", "#F9C2C5"],
  ["300", "#F38C91"],
  ["500", "#EC1824", "Brand"],
  ["600", "#CF111C", "Hover"],
  ["700", "#A3151D", "Pressed / Hindi"],
  ["900", "#5E0C11"],
] as const;

const neutral = [
  ["0", "#FFFFFF"],
  ["50", "#FAF8F8"],
  ["100", "#F3F2F4"],
  ["200", "#E4E4EA", "Borders"],
  ["400", "#9A9AA6", "Disabled"],
  ["600", "#5A5A66", "Muted text"],
  ["800", "#2A2A33"],
  ["900", "#16161D", "Ink / dark"],
] as const;

const darkText = new Set(["50", "100", "200", "300", "0", "400"]);

function Swatch({ name, hex, note, prefix }: { name: string; hex: string; note?: string; prefix: string }) {
  return (
    <li className="overflow-hidden rounded-md border border-n-150 bg-white">
      <div className="flex h-20 items-end p-3" style={{ background: hex }}>
        <span className={`t-small ${darkText.has(name) ? "text-ink" : "text-white"}`}>Aa</span>
      </div>
      <div className="p-3">
        <p className="text-[13px] font-bold">
          {prefix}-{name}
        </p>
        <p className="t-num text-[12px] font-semibold text-muted">{hex}</p>
        {note && <p className="text-[12px] text-red-700">{note}</p>}
      </div>
    </li>
  );
}

function Block({ id, title, children, note }: { id: string; title: string; note?: string; children: React.ReactNode }) {
  return (
    <section id={id} className="scroll-mt-24 border-t border-n-150 py-16">
      <div className="mb-8 flex flex-col gap-2 md:flex-row md:items-baseline md:justify-between">
        <h2 className="t-h3">{title}</h2>
        {note && <p className="t-small max-w-[56ch] text-muted">{note}</p>}
      </div>
      {children}
    </section>
  );
}

function State({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col items-start gap-3">
      <span className="t-eyebrow text-n-400">{label}</span>
      {children}
    </div>
  );
}

const toc = ["Colour", "Type", "Spacing", "Radii & shadows", "Buttons", "Chips & tags", "Section header", "Project card", "Form fields", "Accordion", "Stats", "Video card", "Footer"];

export default function DesignSystemPage() {
  const sample = getProject("satvik-green")!;
  const sample2 = getProject("nrk-futurex")!;
  return (
    <div className="pt-28 pb-24 lg:pt-36">
      <div className="container-site">
        <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Design system" }]} />
        <div className="mt-8 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="t-eyebrow text-muted">Component sheet · v1</p>
            <h1 className="t-h1 mt-4">
              Max Realty <span className="text-red-500">design system</span>
            </h1>
            <p className="t-body-l mt-4 max-w-[60ch] text-muted">Tokens and components used across every page. Internal reference, not indexed.</p>
          </div>
          <Logo />
        </div>
        <nav aria-label="Sections" className="mt-12 flex flex-wrap gap-2">
          {toc.map((t) => (
            <a key={t} href={`#${t.toLowerCase().replace(/[^a-z]+/g, "-")}`} className="inline-flex min-h-11 items-center rounded-full border border-n-200 px-4 text-sm font-semibold hover:border-red-500 hover:text-red-700">
              {t}
            </a>
          ))}
        </nav>

        {/* Colour */}
        <Block id="colour" title="Colour" note="60 / 30 / 10: white surfaces, ink and neutrals for structure, red only for actions and accents. Success green is for WhatsApp and confirmations only.">
          <p className="t-eyebrow mb-4 text-muted">Red</p>
          <ul className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-8">
            {red.map(([n, h, note]) => (
              <Swatch key={n} prefix="red" name={n} hex={h} note={note} />
            ))}
          </ul>
          <p className="t-eyebrow mb-4 mt-8 text-muted">Neutral</p>
          <ul className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-8">
            {neutral.map(([n, h, note]) => (
              <Swatch key={n} prefix="n" name={n} hex={h} note={note} />
            ))}
          </ul>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            <div className="rounded-md bg-success p-6 text-white">
              <p className="font-bold">Success #1E8E4E</p>
              <p className="t-small text-white/85">WhatsApp, confirmations</p>
            </div>
            <div className="rounded-md bg-n-900 p-6 text-white">
              <p className="font-bold">Dark section</p>
              <p className="t-small text-white/75">
                #16161D bg · #FFFFFF text · <span className="text-dark-accent">#FF8A90 accent</span>
              </p>
            </div>
            <div className="rounded-md border border-pinkline bg-red-50 p-6">
              <p className="font-bold text-red-700">Pink tint</p>
              <p className="t-small text-red-900">#FFF4F4 with #F1D3D5 border</p>
            </div>
          </div>
          <p className="t-small mt-6 text-muted">
            Contrast (WCAG): ink on white 18.0:1 · muted on white 6.8:1 · red-700 on red-50 7.3:1 · red-600 on white 5.6:1 · #FF8A90 on dark 8.0:1. Red-500 on white is 4.4:1 and white on success green 4.2:1: both pass for large text and icons (3:1) only, so small red text uses red-600/700.
          </p>
        </Block>

        {/* Type */}
        <Block id="type" title="Typography" note="Plus Jakarta Sans for Latin, Noto Sans Devanagari 600 for Hindi. Fluid sizes with clamp(); tabular figures for numbers.">
          <div className="space-y-8">
            {[
              ["Display · 56–72 / 800 / 1.04 / -0.03em", "t-display", "Buy right in Indore"],
              ["H1 · 36–56 / 800", "t-h1", "All projects"],
              ["H2 · 36–48 / 800 / 1.1 / -0.025em", "t-h2", "Projects we trust"],
              ["H3 · 22–26 / 700 / 1.25", "t-h3", "Free site visits"],
              ["Body L · 18 / 400 / 1.65", "t-body-l", "Tell us your budget and plans. We shortlist only what fits, and tell you what doesn't."],
              ["Body · 16 / 400 / 1.6", "", "Title, RERA and approvals checked before you pay. Clear answers in plain words."],
              ["Small · 14 / 500 / 1.5", "t-small", "Raukhedi, Mangliya Junction, Indore"],
              ["Eyebrow · 12 / 700 / +0.14em", "t-eyebrow", "Where to buy"],
            ].map(([label, cls, text]) => (
              <div key={label} className="grid gap-2 md:grid-cols-[240px_1fr] md:gap-8">
                <p className="t-small text-muted">{label}</p>
                <p className={cls}>{text}</p>
              </div>
            ))}
            <div className="grid gap-2 md:grid-cols-[240px_1fr] md:gap-8">
              <p className="t-small text-muted">Numbers · tabular 800</p>
              <p className="t-num text-[32px] tracking-[-0.02em]">₹55 L · ₹1.2 Cr · 1,00,000</p>
            </div>
            <div className="grid gap-2 md:grid-cols-[240px_1fr] md:gap-8">
              <p className="t-small text-muted">Hindi · 600 · red-700 · 0.9×</p>
              <div>
                <p className="t-body-l text-muted">Right property, right price, right advice.</p>
                <p lang="hi" className="hindi text-[16px]">
                  {site.hindiLine}
                </p>
              </div>
            </div>
            <div className="grid gap-2 md:grid-cols-[240px_1fr] md:gap-8">
              <p className="t-small text-muted">Link · 1.5px, offset 5px</p>
              <p>
                <a href="#type" className="link-u font-semibold decoration-n-200 hover:text-red-700 hover:decoration-red-500">
                  View all projects
                </a>
              </p>
            </div>
          </div>
        </Block>

        {/* Spacing */}
        <Block id="spacing" title="Spacing" note="8px system only. Eyebrow→H2 16, H2→intro 16, intro→content 48. Sections 120 desktop / 64 mobile.">
          <ul className="flex flex-wrap items-end gap-6">
            {[8, 16, 24, 32, 48, 64, 96, 120].map((s) => (
              <li key={s} className="flex flex-col items-center gap-2">
                <span className="block rounded-sm bg-red-200" style={{ width: s, height: s }} />
                <span className="t-num text-[13px] text-muted">{s}</span>
              </li>
            ))}
          </ul>
        </Block>

        {/* Radii & shadows */}
        <Block id="radii-shadows" title="Radii & shadows" note="8 inputs/chips · 16 small cards · 24 big cards/media · 999 buttons/pills. Shadows are ink-tinted; red glow only under primary buttons.">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["8px", "rounded-sm"],
              ["16px", "rounded-md"],
              ["24px", "rounded-lg"],
              ["999px", "rounded-full"],
            ].map(([l, c]) => (
              <div key={l} className={`grid h-24 place-items-center border-2 border-red-300 bg-red-50 ${c}`}>
                <span className="t-num text-[14px] text-red-700">{l}</span>
              </div>
            ))}
          </div>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["soft", "shadow-soft"],
              ["card", "shadow-card"],
              ["card hover", "shadow-card-hover"],
              ["red (primary only)", "shadow-red"],
            ].map(([l, c]) => (
              <div key={l} className={`grid h-24 place-items-center rounded-md bg-white ${c}`}>
                <span className="t-small text-muted">{l}</span>
              </div>
            ))}
          </div>
        </Block>

        {/* Buttons */}
        <Block id="buttons" title="Buttons" note="Pill shape. Primary has shine sweep, arrow nudge and magnetic pull on main CTAs (desktop). Press scales to 0.98.">
          <div className="grid gap-8 md:grid-cols-4">
            <State label="Primary">
              <Button href="#buttons" magnetic>
                Book a site visit
              </Button>
            </State>
            <State label="Primary · hover">
              <Button href="#buttons" className="!bg-red-600">
                Book a site visit
              </Button>
            </State>
            <State label="Primary · focus">
              <Button href="#buttons" className="ring-2 ring-red-500 ring-offset-4">
                Book a site visit
              </Button>
            </State>
            <State label="Primary · disabled">
              <Button disabled>Book a site visit</Button>
            </State>
            <State label="Outline">
              <Button href="#buttons" variant="outline">
                View details
              </Button>
            </State>
            <State label="Outline · hover">
              <Button href="#buttons" variant="outline" className="!bg-red-50">
                View details
              </Button>
            </State>
            <State label="Secondary (text link)">
              <Button href="#buttons" variant="secondary">
                View all projects
              </Button>
            </State>
            <State label="Dark">
              <Button href="#buttons" variant="dark">
                Talk to an advisor
              </Button>
            </State>
            <State label="WhatsApp">
              <Button href="#buttons" variant="whatsapp" icon={<WhatsAppIcon />}>
                WhatsApp us
              </Button>
            </State>
            <State label="Light + icon">
              <Button href="#buttons" variant="light" icon={<Phone strokeWidth={1.8} />} arrow={false}>
                Call now
              </Button>
            </State>
            <State label="Sizes">
              <div className="flex flex-wrap items-center gap-3">
                <Button href="#buttons" size="sm" arrow={false}>
                  Small
                </Button>
                <Button href="#buttons" size="lg">
                  Large
                </Button>
              </div>
            </State>
            <State label="Icon buttons">
              <div className="flex gap-3">
                <span className="grid h-12 w-12 place-items-center rounded-full bg-success/10 text-success">
                  <WhatsAppIcon />
                </span>
                <span className="grid h-14 w-14 place-items-center rounded-full bg-red-500 text-white shadow-red">
                  <Phone className="h-6 w-6" strokeWidth={1.8} />
                </span>
              </div>
            </State>
          </div>
        </Block>

        {/* Chips */}
        <Block id="chips-tags" title="Chips & tags">
          <div className="flex flex-wrap items-center gap-3 rounded-md bg-n-100 p-6">
            <StatusTag status="new-launch" />
            <StatusTag status="under-development" />
            <StatusTag status="ready-to-move" />
            <ReraBadge />
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            {["For Sale", "RERA Verified", "Free Site Visit"].map((t) => (
              <span key={t} className="inline-flex items-center rounded-full border border-pinkline bg-red-50 px-3 py-1 text-[13px] font-semibold text-red-700">
                {t}
              </span>
            ))}
            <span className="inline-flex min-h-11 items-center rounded-full bg-ink px-4 text-sm font-semibold text-white">Plots · active</span>
            <span className="inline-flex min-h-11 items-center rounded-full border border-n-200 px-4 text-sm font-semibold">Villas</span>
            <span className="inline-flex min-h-11 items-center rounded-full border border-n-200 px-4 text-sm font-semibold text-n-400">Disabled</span>
            <span className="inline-flex items-center gap-1 rounded-sm border border-n-200 bg-white px-3 py-1 text-[13px] font-semibold">
              <MapPin className="h-3.5 w-3.5 text-red-500" strokeWidth={1.8} /> Kanadia · Bicholi
            </span>
          </div>
        </Block>

        {/* Section header */}
        <Block id="section-header" title="Section header" note="Eyebrow → H2 with one red word (mask wipe + underline draw) → intro (max 600px).">
          <div className="rounded-lg border border-dashed border-n-200 p-8 md:p-12">
            <SectionHeader eyebrow="Projects" title="Projects we trust. {accent}" accent="Plots we stand behind." intro="Every project here is RERA-registered and personally checked by our team." hindi={site.hindiLine} />
          </div>
        </Block>

        {/* Project card */}
        <Block id="project-card" title="Project card" note="Hover: lift 6px, deeper shadow, image zoom 1.04, arrow slides 4px. Skeleton shimmer while loading. Price always with its unit.">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <ProjectCard project={sample} />
            <ProjectCard project={sample2} />
            <ProjectCardSkeleton />
          </div>
        </Block>

        {/* Fields */}
        <Block id="form-fields" title="Form fields" note="Label lifts on focus, red focus ring, errors in red-700 with aria-describedby. Phone has +91 prefix. Submit morphs into a check before the thank-you state.">
          <div className="rounded-lg border border-n-150 bg-white p-6 shadow-card md:p-12">
            <FieldsDemo />
          </div>
        </Block>

        {/* Accordion */}
        <Block id="accordion" title="Accordion">
          <Accordion items={homeFaqs.slice(0, 3)} />
        </Block>

        {/* Stats */}
        <Block id="stats" title="Stats counter" note="Counts up over 1.6s when in view. Unconfirmed numbers stay as [X]+ placeholders.">
          <dl className="grid grid-cols-2 gap-6 md:grid-cols-4">
            <div className="rounded-md border border-n-150 bg-white p-6">
              <dt className="t-small text-muted">Years in Indore</dt>
              <dd className="text-[44px] leading-none tracking-[-0.03em] text-ink">
                <Counter to={12} suffix="+" />
              </dd>
            </div>
            <div className="rounded-md border border-n-150 bg-white p-6">
              <dt className="t-small text-muted">Deals closed</dt>
              <dd className="t-num text-[44px] leading-none tracking-[-0.03em]">[X]+</dd>
            </div>
            <div className="rounded-md border border-n-150 bg-white p-6">
              <dt className="t-small text-muted">Verified projects</dt>
              <dd className="text-[44px] leading-none tracking-[-0.03em]">
                <Counter to={14} />
              </dd>
            </div>
            <div className="rounded-md border border-n-150 bg-n-900 p-6 text-white">
              <dt className="t-small text-white/70">On dark</dt>
              <dd className="text-[44px] leading-none tracking-[-0.03em] text-dark-accent">
                <Counter to={2014} />
              </dd>
            </div>
          </dl>
        </Block>

        {/* Video */}
        <Block id="video-card" title="Video card" note="9:16, 20px radius, poster + play with pulse ring, scales 1.03 on hover. Videos load only when tapped.">
          <div className="grid max-w-[720px] grid-cols-2 gap-4 sm:grid-cols-3">
            <VideoCardDemo title="Satvik Green" tag="Site walkthrough" />
            <VideoCardDemo title="NRK FutureX" tag="Commercial tour" />
            <VideoCardDemo title="[CLIENT NAME]" tag="[PROJECT]" />
          </div>
        </Block>

        {/* Footer */}
        <Block id="footer" title="Footer" note="Dark #16161D, white logo, five columns, RERA agent number in the bottom bar. See the live footer below.">
          <a href="#footer-live" className="link-u inline-flex min-h-11 items-center gap-2 font-semibold decoration-n-200 hover:text-red-700">
            Jump to footer <ArrowRight className="h-4 w-4" />
          </a>
          <span id="footer-live" />
        </Block>
      </div>
    </div>
  );
}
