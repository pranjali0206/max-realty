import { site } from "@/data/site";
import type { Faq } from "@/content/services/types";

const abs = (path: string) => new URL(path, site.url).toString();

/** Renders a JSON-LD <script>. `<` is escaped as recommended by the Next.js JSON-LD guide. */
export function JsonLd({ data }: { data: object | object[] }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\u003c") }} />;
}

const provider = {
  "@type": "RealEstateAgent",
  name: site.name,
  url: site.url,
  telephone: site.phoneTel,
  email: site.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: `${site.address.line1}, ${site.address.line2}`,
    addressLocality: "Indore",
    addressRegion: "Madhya Pradesh",
    addressCountry: "IN",
  },
};

export function serviceLd(o: { name: string; serviceType: string; description: string; path: string; image: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: o.name,
    serviceType: o.serviceType,
    description: o.description,
    url: abs(o.path),
    image: abs(o.image),
    areaServed: { "@type": "City", name: "Indore" },
    provider,
  };
}

/** FAQs that still contain "[PLACEHOLDER]" text are left out of structured data. */
export function faqLd(faqs: Faq[]) {
  const ready = faqs.filter((f) => !f.a.includes("[") && !f.q.includes("["));
  if (!ready.length) return null;
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: ready.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
}

export function breadcrumbLd(items: { label: string; href: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.label, item: abs(c.href) })),
  };
}
