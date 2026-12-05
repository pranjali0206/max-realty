import Link from "next/link";
import { Clock, Mail, MapPin, Navigation, Phone } from "lucide-react";
import { site, telLink } from "@/data/site";
import { Logo } from "@/components/ui/Logo";
import { FacebookIcon, InstagramIcon, YouTubeIcon } from "@/components/ui/icons";

const company = [
  { label: "Home", href: "/" },
  { label: "Our Story", href: "/about" },
  { label: "Developer Connect", href: "/developers" },
  { label: "Partner Network", href: "/partners" },
  { label: "Property Guide", href: "/guide" },
  { label: "Get in Touch", href: "/contact" },
];
const help = [
  { label: "Home Loans", href: "/services/home-loans" },
  { label: "Legal & Documents", href: "/services/legal-documents" },
  { label: "EMI Calculator", href: "/services/emi-calculator" },
  { label: "Valuation", href: "/services/property-valuation" },
  { label: "Resale", href: "/services/resale-assistance" },
];
const top = [
  { label: "Satvik Green", href: "/projects/satvik-green" },
  { label: "Madhuvan by Micro Mitti", href: "/projects/madhuvan" },
  { label: "Ruchi Lifescapes", href: "/projects/ruchi-lifescapes" },
  { label: "Oscar Sanctuary", href: "/projects/oscar-sanctuary" },
  { label: "Spring Valley", href: "/projects/spring-valley" },
  { label: "NRK FutureX", href: "/projects/nrk-futurex" },
];

function Col({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return (
    <div>
      <h3 className="t-eyebrow text-white/60">{title}</h3>
      <ul className="mt-4 space-y-1">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="inline-flex min-h-9 items-center text-[15px] text-white/85 transition-colors hover:text-dark-accent">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-n-900 pb-28 text-white lg:pb-0">
      <div className="pointer-events-none absolute -left-40 top-0 h-[420px] w-[420px] rounded-full bg-red-500/15 blur-[120px]" aria-hidden="true" />
      <div className="container-site relative grid gap-12 pt-20 pb-12 md:grid-cols-2 lg:grid-cols-12 lg:gap-6">
        <div className="lg:col-span-3">
          <Logo dark />
          <p className="mt-6 max-w-[280px] text-[15px] text-white/70">
            Verified new projects in Indore since 2014. One advisor from first visit to registry.
          </p>
          <p lang="hi" className="hindi mt-3 !text-dark-accent">
            {site.hindiLine}
          </p>
          <div className="mt-6 flex gap-2">
            {[
              { href: site.social.facebook, label: "Facebook", Icon: FacebookIcon },
              { href: site.social.instagram, label: "Instagram", Icon: InstagramIcon },
              { href: site.social.youtube, label: "YouTube", Icon: YouTubeIcon },
            ].map(({ href, label, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Max Realty on ${label}`}
                className="grid h-11 w-11 place-items-center rounded-full border border-white/15 text-white/80 transition-colors hover:border-dark-accent hover:text-dark-accent"
              >
                <Icon />
              </a>
            ))}
          </div>
        </div>
        <div className="lg:col-span-2">
          <Col title="Company" links={company} />
        </div>
        <div className="lg:col-span-2">
          <Col title="How We Help" links={help} />
        </div>
        <div className="lg:col-span-2">
          <Col title="Top Projects" links={top} />
        </div>
        <div className="lg:col-span-3">
          <h3 className="t-eyebrow text-white/60">Visit us</h3>
          <ul className="mt-4 space-y-3 text-[15px] text-white/85">
            <li className="flex gap-3">
              <MapPin className="mt-1 h-5 w-5 shrink-0 text-dark-accent" strokeWidth={1.8} />
              <address className="not-italic">
                {site.address.line1}, {site.address.line2}, {site.address.city}
              </address>
            </li>
            <li>
              <a href={telLink} className="flex min-h-9 items-center gap-3 hover:text-dark-accent">
                <Phone className="h-5 w-5 text-dark-accent" strokeWidth={1.8} />
                <span className="t-num font-semibold">{site.phoneDisplay}</span>
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className="flex min-h-9 items-center gap-3 hover:text-dark-accent">
                <Mail className="h-5 w-5 text-dark-accent" strokeWidth={1.8} />
                {site.email}
              </a>
            </li>
            <li className="flex items-center gap-3">
              <Clock className="h-5 w-5 text-dark-accent" strokeWidth={1.8} />
              {site.hours}
            </li>
            <li>
              <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 font-semibold text-white link-u decoration-white/30 hover:decoration-dark-accent">
                <Navigation className="h-4 w-4" strokeWidth={1.8} /> Get directions
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-site flex flex-col gap-3 py-6 text-[13px] text-white/60 md:flex-row md:items-center md:justify-between">
          <p>© 2026 Max Realty</p>
          <p>MP RERA Agent Reg. No. {site.reraAgentNo}</p>
          <div className="flex gap-6">
            <Link href="/privacy" className="hover:text-white">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-white">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
