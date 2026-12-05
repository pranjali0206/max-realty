/**
 * Light, icon-free service list. Safe to import from client components (enquiry modal, nav).
 * Full page copy lives in the per-service files next to this one.
 */
export const serviceMeta = [
  { slug: "home-loans", title: "Home Loans", oneLiner: "Compare banks, get sanctioned" },
  { slug: "legal-documents", title: "Legal & Documents", oneLiner: "Title, RERA and approvals checked" },
  { slug: "emi-calculator", title: "EMI Calculator", oneLiner: "Plan your monthly payment" },
  { slug: "property-valuation", title: "Property Valuation", oneLiner: "Know the fair price" },
  { slug: "resale-assistance", title: "Resale Assistance", oneLiner: "Sell through our network" },
] as const;

export type ServiceSlug = (typeof serviceMeta)[number]["slug"];

export const serviceHref = (slug: ServiceSlug) => `/services/${slug}`;

/** Options for the "Service" field in enquiry forms. */
export const serviceOptions = [...serviceMeta.map((s) => s.title), "Buying a property", "Something else"];
