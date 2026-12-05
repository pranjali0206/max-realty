import { serviceMeta } from "@/content/services/meta";

/**
 * Site-wide content. Anything in [SQUARE BRACKETS] is a placeholder the client
 * must fill in before launch. Do not replace them with guessed values.
 */
export const site = {
  name: "Max Realty",
  /** [CONFIRM DOMAIN] Used for canonical URLs, sitemap and JSON-LD. */
  url: "https://maxrealty.in",
  founded: 2014,
  founder: "Prashant Goyal",
  phoneDisplay: "+91 86022 24494",
  phoneTel: "+918602224494",
  whatsapp: "918602224494",
  email: "maxrealty14@gmail.com",
  address: {
    line1: "114, Manbhavan Nagar",
    line2: "near Punjab National Bank, Bengali Square",
    city: "Indore, Madhya Pradesh",
  },
  hours: "[OFFICE HOURS]",
  reraAgentNo: "[RERA AGENT NO.]",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent("114 Manbhavan Nagar, Bengali Square, Indore"),
  mapsEmbed:
    "https://www.google.com/maps?q=" +
    encodeURIComponent("Manbhavan Nagar, Bengali Square, Indore") +
    "&output=embed",
  social: {
    facebook: "https://www.facebook.com/profile.php?id=61565897502695",
    instagram: "https://www.instagram.com/maxrealty_",
    youtube: "https://www.youtube.com/@MaxRealty-m4q",
  },
  tagline: "Verified projects, honest advice, one advisor from first visit to registry.",
  hindiLine: "सही प्रॉपर्टी, सही दाम, सही सलाह",
} as const;

export function waLink(project?: string) {
  const text = project
    ? `Hi Max Realty, I'm interested in ${project}`
    : "Hi Max Realty, I'm looking for a property in Indore";
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
}

/** WhatsApp link with any pre-filled message. */
export function waText(text: string) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
}

/** "Hi Max Realty, I need help with Home Loans." */
export const waService = (service: string) => waText(`Hi Max Realty, I need help with ${service}.`);

export const telLink = `tel:${site.phoneTel}`;

export type NavItem = { label: string; href: string; children?: { label: string; href: string; desc: string }[] };

export const services = [
  {
    slug: "property-advisory",
    title: "Property Advisory",
    icon: "compass",
    desc: "Tell us your budget and plans. We shortlist only what fits, and tell you what doesn't.",
    hasPage: false,
  },
  {
    slug: "site-visits",
    title: "Free Site Visits",
    icon: "car",
    desc: "We plan the route, pick you up if needed and walk every project with you.",
    hasPage: false,
  },
  {
    slug: "home-loans",
    title: "Home Loan Assistance",
    icon: "landmark",
    desc: "Compare offers from partner banks and get help with paperwork, start to sanction.",
    hasPage: true,
  },
  {
    slug: "legal-documents",
    title: "Legal & Documentation",
    icon: "file-check",
    desc: "Title, RERA and approvals checked before you pay. Clear answers in plain words.",
    hasPage: true,
  },
  {
    slug: "property-valuation",
    title: "Property Valuation",
    icon: "scale",
    desc: "Know a fair price before you buy or sell, based on real deals in the area.",
    hasPage: true,
  },
  {
    slug: "resale-assistance",
    title: "Resale Assistance",
    icon: "repeat",
    desc: "Selling later? We list, show and close your property through our buyer network.",
    hasPage: true,
  },
] as const;

export const nav: NavItem[] = [
  { label: "Projects", href: "/projects" },
  {
    label: "How We Help",
    href: "/services",
    children: serviceMeta.map((m) => ({ label: m.title, href: `/services/${m.slug}`, desc: m.oneLiner })),
  },
  { label: "Our Story", href: "/about" },
  { label: "Property Guide", href: "/guide" },
  { label: "Get in Touch", href: "/contact" },
];

export const corridors = [
  {
    id: "ujjain-road",
    no: "01",
    name: "Ujjain Road · Super Corridor",
    why: "Wide new roads, airport access and fast-growing plotted townships.",
    projects: ["spring-valley", "satvik-green", "micromitti-cybercity"],
    pin: { x: 196, y: 142 },
  },
  {
    id: "mr10",
    no: "02",
    name: "MR10 · Ring Road",
    why: "Indore's busiest commercial stretch for shops, offices and showrooms.",
    projects: ["nrk-futurex", "aditya-gateway", "emerald-world-park"],
    pin: { x: 372, y: 168 },
  },
  {
    id: "kanadia",
    no: "03",
    name: "Kanadia · Bicholi",
    why: "Quiet, green residential pockets a short drive from the Bypass.",
    projects: ["kanadia-top-colony", "shubh-labh-homes", "aravali-parisar", "nrk-palmfield"],
    pin: { x: 404, y: 318 },
  },
  {
    id: "bypass",
    no: "04",
    name: "Jhalariya · RE3 · Bypass",
    why: "Villas and plots near schools, hospitals and the AB Road bypass.",
    projects: ["ruchi-lifescapes", "madhuvan", "oscar-palace", "oscar-sanctuary"],
    pin: { x: 470, y: 236 },
  },
] as const;

export type CorridorId = (typeof corridors)[number]["id"];

export const developers = [
  { name: "Ruchi Realty", short: "RUCHI", sub: "REALTY" },
  { name: "Micro Mitti", short: "MICRO", sub: "MITTI" },
  { name: "NRK Group", short: "NRK", sub: "GROUP" },
  { name: "[DEVELOPER 4]", short: "LOGO", sub: "PLACEHOLDER" },
  { name: "[DEVELOPER 5]", short: "LOGO", sub: "PLACEHOLDER" },
  { name: "[DEVELOPER 6]", short: "LOGO", sub: "PLACEHOLDER" },
];

export const stats = [
  { value: 12, suffix: "+", label: "Experience in Indore Real Estate" },
  { value: 100, suffix: "+", label: "Deals Successfully Closed" },
  { value: 100, suffix: "+", label: "Across Prime Locations" },
  /** a word instead of a number (no count-up) */
  { text: "Next", label: "Could be you" },
] as const satisfies readonly ({ value: number; suffix: string; label: string } | { text: string; label: string })[];

export const homeFaqs = [
  { q: "Are these projects RERA-registered?", a: "[ANSWER: explain that every listed project is registered with MP RERA, where the RERA number is shown and how buyers can verify it on the MP RERA portal.]" },
  { q: "Can I get a home loan for a plot?", a: "[ANSWER: explain plot loans vs plot + construction loans, which partner banks offer them and typical eligibility.]" },
  { q: "Which documents will I see before booking?", a: "[ANSWER: list documents shown before booking, e.g. RERA certificate, title documents, layout approval, diversion order.]" },
  { q: "How does the registry work?", a: "[ANSWER: step-by-step registry process, stamp duty and who accompanies the buyer.]" },
  { q: "Can NRIs buy here?", a: "[ANSWER: NRI eligibility, payment through NRE/NRO accounts, power of attorney and video site visits.]" },
  { q: "How do site visits work?", a: "[ANSWER: how to book, pickup options, how many projects in one visit, typical duration.]" },
  { q: "Do you charge buyers a fee?", a: "[ANSWER: Max Realty's fee policy for buyers.]" },
];

export const processSteps = [
  { title: "Understand your need", desc: "Budget, location, timeline. A 10-minute call." },
  { title: "Shortlist verified projects", desc: "Only RERA-registered projects with clear papers." },
  { title: "Free site visit", desc: "We plan the route and walk each site with you." },
  { title: "Negotiation & paperwork", desc: "Best price, then documents checked line by line." },
  { title: "Support till registry & after", desc: "Same advisor till registry, loan and possession." },
];

/** Project reels, in the order of the old site's "Project Reels" page. Files in /public/videos. */
const v = (base: string) => ({ src: `/videos/${base}.mp4`, poster: `/videos/${base}.jpg` });
export const reels = [
  { id: "r1", title: "Kanadia Top Colony", slug: "kanadia-top-colony", tag: "Duplex villas", ...v("kanadia-top-colony-1") },
  { id: "r2", title: "Shubh Labh Homes", slug: "shubh-labh-homes", tag: "Bungalows & plots", ...v("shubh-labh-homes-1") },
  { id: "r3", title: "Ruchi Lifescapes", slug: "ruchi-lifescapes", tag: "Villas & row houses", ...v("ruchi-lifescapes-1") },
  { id: "r4", title: "Madhuvan by Micro Mitti", slug: "madhuvan", tag: "Forest township", ...v("madhuvan-1") },
  { id: "r5", title: "Aravali Parisar", slug: "aravali-parisar", tag: "2 & 3 BHK homes", ...v("aravali-parisar-1") },
  { id: "r6", title: "Oscar Sanctuary", slug: "oscar-sanctuary", tag: "Residential plots", ...v("oscar-sanctuary-1") },
  { id: "r7", title: "Satvik Green", slug: "satvik-green", tag: "Site walkthrough", ...v("satvik-green-1") },
  { id: "r8", title: "Satvik Green", slug: "satvik-green", tag: "Plot layout", ...v("satvik-green-2") },
  { id: "r9", title: "Max Realty", slug: "", tag: "From our team", ...v("max-realty-1") },
];

/** Client testimonial videos from the old site. Names/projects were not listed there. */
export const clientVideos = [
  { id: "c1", name: "[CLIENT NAME]", project: "[PROJECT]", ...v("clients-1") },
  { id: "c2", name: "[CLIENT NAME]", project: "[PROJECT]", ...v("clients-2") },
  { id: "c3", name: "[CLIENT NAME]", project: "[PROJECT]", ...v("clients-3") },
  { id: "c4", name: "[CLIENT NAME]", project: "[PROJECT]", ...v("clients-4") },
];

export const testimonials = Array.from({ length: 5 }, (_, i) => ({
  id: `t${i + 1}`,
  name: "[CLIENT NAME]",
  project: "[PROJECT NAME]",
  quote: "[CLIENT QUOTE: 2–3 lines in the client's own words, with written permission to publish.]",
}));

export const buyTimelines = ["0–3 months", "3–6 months", "6+ months", "Just exploring"] as const;
