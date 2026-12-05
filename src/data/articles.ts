/**
 * Property Guide articles. Content is deliberately general; anything specific
 * (rates, fees, stamp duty %, timelines) is a [PLACEHOLDER] to be confirmed.
 */
export type ArticleCategory = "area-guides" | "buying-tips" | "rera-legal" | "investment";

export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "ul"; items: string[] };

export type Article = {
  slug: string;
  title: string;
  excerpt: string;
  category: ArticleCategory;
  icon: "shield" | "scale" | "map" | "file" | "landmark" | "globe";
  /** cover photo (decorative: the title says what the article is); position = CSS object-position */
  image?: { src: string; position?: string };
  publishedOn: string; // ISO date
  featured?: boolean;
  relatedProjects: string[];
  body: Block[];
};

export const categoryLabels: Record<ArticleCategory, string> = {
  "area-guides": "Area guides",
  "buying-tips": "Buying tips",
  "rera-legal": "RERA & legal",
  investment: "Investment",
};

export const articles: Article[] = [
  {
    slug: "indore-growth-corridors-explained",
    title: "Indore's four growth corridors, explained simply",
    excerpt: "Ujjain Road, MR10, Kanadia and the Bypass each suit a different kind of buyer. Here's how to choose.",
    category: "area-guides",
    icon: "map",
    image: { src: "/images/services/cta-band-bg.webp", position: "center 60%" },
    publishedOn: "2026-11-18",
    featured: true,
    relatedProjects: ["satvik-green", "nrk-futurex"],
    body: [
      { type: "p", text: "Most new projects in Indore sit along four corridors. Each one has a different character, and the right choice depends on whether you want a home to live in, a plot to build on later, or a commercial space." },
      { type: "h2", text: "Ujjain Road and Super Corridor" },
      { type: "p", text: "Wide new roads, airport access and large plotted townships. A good fit if you want a plot today and plan to build in a few years, or if you value open, planned layouts." },
      { type: "ul", items: ["Suits: plot buyers, long-term investors", "Check: road connectivity to the city centre at peak hours", "Ask: which civic amenities are already working and which are planned"] },
      { type: "h2", text: "MR10 and Ring Road" },
      { type: "p", text: "Indore's busiest commercial stretch, with showrooms, offices and retail. If you're looking at shops or office space, footfall and visibility from the main road matter more than anything else." },
      { type: "h2", text: "Kanadia and Bicholi" },
      { type: "p", text: "Quieter, greener residential pockets a short drive from the Bypass. Families often prefer this area for its calm and its mix of villas and plotted colonies." },
      { type: "h2", text: "Jhalariya, RE3 and the Bypass" },
      { type: "p", text: "Close to schools, hospitals and the AB Road bypass. A practical choice for families who want daily convenience with newer construction." },
      { type: "h2", text: "How to choose" },
      { type: "ul", items: ["Start with where you (or your tenants) will travel every day", "Visit at the time of day you'll actually be commuting", "Compare two projects in two corridors before deciding"] },
      { type: "p", text: "Not sure which corridor fits? An advisor can plan one site visit that covers two corridors in a single morning." },
    ],
  },
  {
    slug: "how-to-verify-project-on-mp-rera",
    title: "How to verify a project on MP RERA",
    excerpt: "A five-minute check that every buyer should do before paying a booking amount.",
    category: "rera-legal",
    icon: "shield",
    image: { src: "/images/services/property-valuation-hero.webp", position: "center 35%" },
    publishedOn: "2026-11-02",
    relatedProjects: ["satvik-green", "madhuvan"],
    body: [
      { type: "p", text: "RERA (the Real Estate Regulatory Authority) was set up so that buyers can see a project's key details before they pay. In Madhya Pradesh, projects are registered with MP RERA, and the details are public." },
      { type: "h2", text: "Why it matters" },
      { type: "p", text: "A registered project has disclosed its approvals, layout and timelines to the regulator. If something goes wrong, you have a clear place to raise a complaint." },
      { type: "h2", text: "Step by step" },
      { type: "ul", items: ["Ask the seller for the project's RERA registration number", "Open the official MP RERA website and go to the registered projects search", "Search by registration number or project name", "Check that the promoter (developer) name and project address match what you were told", "Open the project page and look at the approvals, layout and completion date"] },
      { type: "h2", text: "What to look for" },
      { type: "ul", items: ["The registration is current and not expired", "The plot or unit you're buying is part of the registered layout", "Quarterly progress updates, if the project is under construction"] },
      { type: "h2", text: "Agents are registered too" },
      { type: "p", text: "Real estate agents must also register with MP RERA. Max Realty's agent registration number is [RERA AGENT NO.]." },
    ],
  },
  {
    slug: "documents-to-see-before-booking-a-plot",
    title: "Documents to see before booking a plot",
    excerpt: "A simple checklist so you know what to ask for, and why each paper matters.",
    category: "rera-legal",
    icon: "file",
    image: { src: "/images/services/legal-documents-card.webp", position: "center 55%" },
    publishedOn: "2026-10-21",
    relatedProjects: ["kanadia-top-colony", "aravali-parisar"],
    body: [
      { type: "p", text: "Before you pay a booking amount, ask to see the key documents. A genuine developer will be happy to show them. Here's what to ask for and what each one tells you." },
      { type: "h2", text: "The essentials" },
      { type: "ul", items: ["RERA registration certificate: confirms the project is registered", "Title documents: show who owns the land and how they got it", "Layout approval: shows the approved plan, roads and open spaces", "Land use / diversion order: confirms the land can be used for housing", "Encumbrance details: shows whether the land has any loan or legal claim on it"] },
      { type: "h2", text: "For your specific plot" },
      { type: "ul", items: ["Plot number, size and dimensions as per the approved layout", "Facing and road width in front of the plot", "Payment plan and what's included in the price"] },
      { type: "h2", text: "Before you sign" },
      { type: "p", text: "Read the agreement carefully, especially the clauses on possession, cancellation and refunds. If anything is unclear, ask for it in writing." },
      { type: "p", text: "[CONFIRM: any additional documents specific to Indore / MP that Max Realty always shows buyers.]" },
    ],
  },
  {
    slug: "plot-vs-flat-what-to-check",
    title: "Plot vs flat: what to check before you buy",
    excerpt: "Freedom to build or ready convenience? The questions that help you decide.",
    category: "buying-tips",
    icon: "scale",
    image: { src: "/images/services/property-valuation-card.webp", position: "center 55%" },
    publishedOn: "2026-10-05",
    relatedProjects: ["spring-valley", "oscar-sanctuary"],
    body: [
      { type: "p", text: "Both plots and flats can be great buys. They just solve different problems. Start with how you plan to use the property in the next five to ten years." },
      { type: "h2", text: "When a plot makes sense" },
      { type: "ul", items: ["You want to design and build your own home", "You're happy to wait before moving in", "You want flexibility on when and how much to spend on construction"] },
      { type: "h2", text: "When a flat makes sense" },
      { type: "ul", items: ["You want to move in soon", "You prefer shared amenities and security", "You'd rather not manage construction yourself"] },
      { type: "h2", text: "What to check for a plot" },
      { type: "ul", items: ["Approved layout and road width", "Water, drainage and electricity: available now or planned", "Building rules for the plot, such as setbacks and allowed floors"] },
      { type: "h2", text: "What to check for a flat" },
      { type: "ul", items: ["Carpet area (not just super built-up area)", "Maintenance charges and what they cover", "Construction progress and possession date on RERA"] },
    ],
  },
  {
    slug: "home-loan-for-a-plot",
    title: "Home loan for a plot: how it works",
    excerpt: "Plot loans work a little differently from regular home loans. Here's what to expect.",
    category: "investment",
    icon: "landmark",
    image: { src: "/images/services/home-loans-hero.webp", position: "center 40%" },
    publishedOn: "2026-09-16",
    relatedProjects: ["satvik-green", "ruchi-lifescapes"],
    body: [
      { type: "p", text: "Many buyers are surprised to learn that a plot loan and a home loan are not the same product. Knowing the difference early helps you plan your down payment." },
      { type: "h2", text: "Plot loan vs plot + construction loan" },
      { type: "p", text: "A plot loan funds only the land. A plot + construction loan funds the land and the house you build on it, usually released in stages as construction progresses." },
      { type: "h2", text: "What banks usually look at" },
      { type: "ul", items: ["The plot is in an approved residential layout", "Clear title and the required approvals", "Your income, existing loans and repayment capacity", "[CONFIRM: any conditions on when construction must start]"] },
      { type: "h2", text: "How much can you borrow?" },
      { type: "p", text: "Banks fund a share of the property value and you pay the rest as down payment. The exact share, rate and fees depend on the bank and your profile: [CONFIRM WITH PARTNER BANKS]." },
      { type: "h2", text: "Plan your EMI first" },
      { type: "p", text: "Use our EMI calculator to see what a comfortable monthly payment looks like before you shortlist plots." },
    ],
  },
  {
    slug: "nri-guide-to-buying-in-indore",
    title: "An NRI's guide to buying property in Indore",
    excerpt: "Buying from abroad is simpler than it sounds. Here's how the process usually works.",
    category: "buying-tips",
    icon: "globe",
    image: { src: "/images/services/emi-calculator-hero.webp", position: "center 35%" },
    publishedOn: "2026-08-28",
    relatedProjects: ["nrk-palmfield", "madhuvan"],
    body: [
      { type: "p", text: "Many of our buyers live outside India and want a home or plot back in Indore. With the right support, you can do most of the process remotely." },
      { type: "h2", text: "Can NRIs buy residential property?" },
      { type: "p", text: "NRIs can generally buy residential and commercial property in India. Agricultural land and farmhouses have separate rules. [CONFIRM: current rules with a legal advisor before publishing.]" },
      { type: "h2", text: "How the process usually works" },
      { type: "ul", items: ["Shortlist projects over a video call", "Live video site visit, or a family member visits with your advisor", "Documents shared and reviewed over email or WhatsApp", "Payments through your NRE/NRO account [CONFIRM]", "Registry in person, or through a power of attorney"] },
      { type: "h2", text: "Tips for buying from abroad" },
      { type: "ul", items: ["Verify the project on MP RERA yourself", "Keep all payments through banking channels with receipts", "Choose one point of contact who can update you regularly"] },
    ],
  },
];

export function getArticle(slug: string) {
  return articles.find((a) => a.slug === slug);
}

export function readTime(a: Article) {
  const words = a.body.reduce((n, b) => n + (b.type === "ul" ? b.items.join(" ") : b.text).split(/\s+/).length, 0);
  return Math.max(2, Math.round(words / 200));
}

export function slugify(s: string) {
  return s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
}
