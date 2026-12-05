import {
  BadgeCheck,
  Building2,
  CalendarClock,
  Compass,
  ExternalLink,
  Home,
  LayoutGrid,
  MapPin,
  Navigation,
  Ruler,
  Activity,
  CheckCircle2,
  Info,
  type LucideIcon,
} from "lucide-react";
import { statusLabels, typeLabels, type Project } from "@/data/projects";
import { priceLabel } from "@/lib/format";
import { googleMapsUrl, mapsQuery } from "@/lib/maps";
import { cn } from "@/lib/cn";
import { featureIcon } from "@/components/ui/icons";
import { Reveal, RevealItem, Stagger } from "@/components/ui/Reveal";
import { EnquireButton } from "@/components/layout/Enquiry";
import { StatusTag } from "@/components/project/ProjectCard";

const TBC = "[TO CONFIRM]";

/** Section wrapper for the detail page's main column: eyebrow → 16px → H2 → 16px → intro → 32px → content. */
export function DetailSection({
  id,
  eyebrow,
  title,
  intro,
  children,
  className,
}: {
  id: string;
  eyebrow: string;
  title: string;
  intro?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-h`} className={cn("scroll-mt-28 border-t border-n-150 py-12 lg:py-16", className)}>
      <Reveal>
        <p className="t-eyebrow text-muted">
          <span className="mr-2 inline-block h-1.5 w-1.5 -translate-y-px rounded-full bg-red-500 align-middle" />
          {eyebrow}
        </p>
        <h2 id={`${id}-h`} className="mt-4 text-[28px] font-extrabold leading-[1.15] tracking-[-0.02em] md:text-[32px]">
          {title}
        </h2>
        {intro && <p className="mt-4 max-w-[600px] text-muted">{intro}</p>}
      </Reveal>
      <div className="mt-8">{children}</div>
    </section>
  );
}

const chip = "inline-flex min-h-8 items-center gap-1.5 rounded-full border border-pinkline bg-red-50 px-3 text-[13px] font-semibold text-red-700";

export function TitleBlock({ project }: { project: Project }) {
  const { main, unit } = priceLabel(project.price);
  return (
    <Stagger className="flex flex-col">
      <RevealItem className="flex flex-wrap gap-2">
        <span className={chip}>For Sale</span>
        <span className={chip}>
          <BadgeCheck className="h-4 w-4" strokeWidth={1.8} /> RERA Verified
        </span>
        <span className={chip}>Free Site Visit</span>
      </RevealItem>
      <RevealItem>
        <p className="mt-6 text-[12px] font-bold uppercase tracking-[0.1em] text-muted">{project.developer}</p>
        <h1 className="t-h1 mt-2">{project.name}</h1>
      </RevealItem>
      <RevealItem>
        <p className="mt-4 flex items-center gap-2 text-[17px] text-muted">
          <MapPin className="h-5 w-5 shrink-0 text-red-500" strokeWidth={1.8} />
          {project.area}, Indore
        </p>
      </RevealItem>
      <RevealItem className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-4">
        <p className="flex items-baseline gap-1">
          <span className="t-num text-[28px] leading-none tracking-[-0.02em]">{main}</span>
          <span className="text-sm font-semibold text-muted">{unit === "total" ? "onwards" : unit}</span>
        </p>
        <span className="hidden h-8 w-px bg-n-200 sm:block" aria-hidden="true" />
        <p className="flex items-center gap-2 text-[15px] font-semibold">
          <Ruler className="h-5 w-5 text-red-500" strokeWidth={1.8} />
          {project.sizeRange}
        </p>
        <StatusTag status={project.status} className="border border-n-200" />
      </RevealItem>
    </Stagger>
  );
}

export function AtAGlance({ project }: { project: Project }) {
  const items: { icon: LucideIcon; label: string; value: React.ReactNode }[] = [
    { icon: Home, label: "Type", value: [project.type, ...(project.alsoTypes ?? [])].map((t) => typeLabels[t]).join(" & ") },
    { icon: LayoutGrid, label: "Configuration", value: project.configuration ?? TBC },
    { icon: Ruler, label: "Area range", value: project.sizeRange },
    { icon: Activity, label: "Status", value: statusLabels[project.status] },
    { icon: CalendarClock, label: "Possession", value: project.possession ?? TBC },
    { icon: Building2, label: "Developer", value: project.developer },
    {
      icon: BadgeCheck,
      label: "RERA No.",
      value: (
        <>
          <span className="break-all">{project.reraNo}</span>
          <a
            href="https://www.rera.mp.gov.in/"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-1 inline-flex min-h-8 items-center gap-1 text-[13px] font-semibold text-red-700 link-u decoration-pinkline hover:decoration-red-500"
          >
            Verify on MP RERA <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </>
      ),
    },
    { icon: Compass, label: "Facing", value: project.facing ?? TBC },
    ...(project.facts ?? []).map((f) => ({ icon: Info, label: f.label, value: f.value })),
  ];
  return (
    <DetailSection id="glance" eyebrow="At a glance" title="The key facts">
      <Stagger step={0.06} className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {items.map(({ icon: Icon, label, value }) => (
          <RevealItem key={label} className="flex flex-col rounded-md border border-n-150 bg-white p-4 md:p-6">
            <span className="grid h-10 w-10 place-items-center rounded-full bg-red-50 text-red-500">
              <Icon className="h-5 w-5" strokeWidth={1.8} />
            </span>
            <span className="mt-4 text-[13px] font-medium text-muted">{label}</span>
            <span className="mt-1 flex flex-col text-[15px] font-bold leading-snug text-ink">{value}</span>
          </RevealItem>
        ))}
      </Stagger>
    </DetailSection>
  );
}

export function About({ project }: { project: Project }) {
  const paras = project.about?.length
    ? project.about
    : [
        `${project.name} is a ${typeLabels[project.type].toLowerCase()} project by ${project.developer} in ${project.area}, Indore.`,
        "[PARAGRAPH: layout highlights, what makes the project stand out, and who it suits best. To be confirmed with the developer.]",
      ];
  return (
    <DetailSection id="about" eyebrow="About" title={`About ${project.name}`}>
      <div className="max-w-[68ch] space-y-4 text-[17px] leading-[1.7] text-n-800">
        {paras.map((p, i) => (
          <p key={i} className={p.startsWith("[") ? "text-muted" : undefined}>
            {p}
          </p>
        ))}
      </div>
    </DetailSection>
  );
}

/** "Why choose" points from the developer. Hidden when there are none. */
export function Highlights({ project }: { project: Project }) {
  if (!project.highlights?.length) return null;
  return (
    <DetailSection id="why" eyebrow="Why choose" title={`Why buyers pick ${project.name}`}>
      <Stagger step={0.05} className="grid gap-3 sm:grid-cols-2">
        {project.highlights.map((h) => (
          <RevealItem key={h} className="flex items-start gap-3 rounded-md border border-n-150 bg-white p-4">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-red-500" strokeWidth={1.8} />
            <span className="text-[15px] font-semibold leading-snug">{h}</span>
          </RevealItem>
        ))}
      </Stagger>
    </DetailSection>
  );
}

/** Amenities as listed by the developer. Hidden entirely when the list is empty. */
export function Amenities({ project }: { project: Project }) {
  if (!project.features.length) return null;
  return (
    <DetailSection id="amenities" eyebrow="Amenities" title="What you get inside">
      <Stagger step={0.05} className="grid grid-cols-2 gap-4 sm:grid-cols-3">
        {project.features.map((a) => {
          const Icon = featureIcon(a);
          return (
            <RevealItem key={a} className="flex items-center gap-3 rounded-md border border-n-150 bg-white p-4">
              <Icon className="h-6 w-6 shrink-0 text-red-500" strokeWidth={1.8} />
              <span className="text-[14px] font-semibold leading-snug">{a}</span>
            </RevealItem>
          );
        })}
      </Stagger>
      <p className="mt-4 text-[13px] text-muted">As listed by the developer. Confirm the final list with your advisor.</p>
    </DetailSection>
  );
}

export function PricingTable({ project }: { project: Project }) {
  const rows = project.units?.length ? project.units : [{ type: "[UNIT TYPE]", size: "[SIZE]", price: project.price }];
  return (
    <DetailSection id="pricing" eyebrow="Pricing" title="Price by unit size">
      {/* Desktop table */}
      <div className="hidden overflow-hidden rounded-lg border border-n-150 bg-white shadow-card md:block">
        <table className="w-full text-left">
          <caption className="sr-only">Indicative prices for {project.name}</caption>
          <thead className="bg-n-50 text-[13px] font-semibold uppercase tracking-[0.08em] text-muted">
            <tr>
              <th scope="col" className="px-6 py-4">Unit type</th>
              <th scope="col" className="px-6 py-4">Size</th>
              <th scope="col" className="px-6 py-4">Price</th>
              <th scope="col" className="px-6 py-4 text-right"><span className="sr-only">Action</span></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-n-150">
            {rows.map((r, i) => {
              const { main, unit } = priceLabel(r.price);
              return (
                <tr key={i} className="transition-colors hover:bg-n-75">
                  <th scope="row" className="px-6 py-4 font-semibold">{r.type}</th>
                  <td className="px-6 py-4 text-muted">{r.size}</td>
                  <td className="px-6 py-4">
                    <span className="t-num">{main}</span>
                    <span className="ml-1 text-[13px] font-semibold text-muted">{unit === "total" ? "onwards" : unit}</span>
                  </td>
                  <td className="px-6 py-3 text-right">
                    <EnquireButton project={project.name} mode="enquire" variant="outline" size="sm" arrow={false}>
                      Enquire
                    </EnquireButton>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      {/* Mobile cards */}
      <ul className="grid gap-3 md:hidden">
        {rows.map((r, i) => {
          const { main, unit } = priceLabel(r.price);
          return (
            <li key={i} className="flex items-center justify-between gap-4 rounded-md border border-n-150 bg-white p-4">
              <div>
                <p className="font-semibold">
                  {r.type} <span className="font-normal text-muted">· {r.size}</span>
                </p>
                <p className="mt-1">
                  <span className="t-num">{main}</span>
                  <span className="ml-1 text-[13px] font-semibold text-muted">{unit === "total" ? "onwards" : unit}</span>
                </p>
              </div>
              <EnquireButton project={project.name} mode="enquire" variant="outline" size="sm" arrow={false}>
                Enquire
              </EnquireButton>
            </li>
          );
        })}
      </ul>
      <p className="mt-4 text-[13px] text-muted">Prices indicative, confirm with advisor.</p>
    </DetailSection>
  );
}

export function Location({ project }: { project: Project }) {
  const q = mapsQuery(project);
  const nearby = project.nearby?.length
    ? project.nearby
    : ["Nearest main road", "Nearest school", "Nearest hospital", "Railway station", "Airport"].map((place) => ({ place, distance: "[X] km" }));
  return (
    <DetailSection id="location" eyebrow="Location" title="Location & connectivity">
      <div className="grid gap-6 md:grid-cols-5">
        <div className="relative overflow-hidden rounded-lg border border-n-150 bg-n-100 md:col-span-3">
          <iframe
            title={`Map showing ${project.name}, ${project.area}, Indore`}
            src={`https://www.google.com/maps?q=${q}&output=embed`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="aspect-[4/3] h-full min-h-[280px] w-full border-0"
          />
        </div>
        <div className="flex flex-col rounded-lg border border-n-150 bg-white p-6 md:col-span-2">
          {project.address && (
            <p className="mb-6 flex gap-2 text-[15px] text-n-800">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-red-500" strokeWidth={1.8} />
              <span>{project.address}</span>
            </p>
          )}
          <h3 className="text-[17px] font-bold">Nearby</h3>
          <ul className="mt-4 divide-y divide-n-150">
            {nearby.map((n) => (
              <li key={n.place} className="flex items-center justify-between gap-4 py-3 text-[15px]">
                <span className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 shrink-0 text-red-500" strokeWidth={1.8} />
                  {n.place}
                </span>
                <span className="t-num shrink-0 text-muted">{n.distance}</span>
              </li>
            ))}
          </ul>
          <a
            href={googleMapsUrl(project)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-auto inline-flex min-h-11 items-center gap-2 pt-4 font-semibold text-ink link-u decoration-n-200 hover:text-red-700"
          >
            <Navigation className="h-4 w-4 text-red-500" strokeWidth={1.8} /> Get directions
          </a>
        </div>
      </div>
    </DetailSection>
  );
}
