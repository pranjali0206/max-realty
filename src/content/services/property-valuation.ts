import { BadgeIndianRupee, Building2, FileCheck2, MapPinned, Scale, Sparkles, TrendingUp } from "lucide-react";
import type { ServiceContent } from "./types";

export const propertyValuation: ServiceContent = {
  slug: "property-valuation",
  title: "Property Valuation",
  serviceType: "Property price opinion and valuation",
  h1: "Know the {accent} first.",
  accent: "fair price",
  oneLiner: "Know the fair price",
  intro:
    "Buying or selling, get a realistic price range based on recent deals and current projects in the same area, with the reasons behind it.",
  hindi: "सही दाम, सही फ़ैसला।",
  ticks: ["Based on recent deals nearby", "Size, frontage and approvals considered", "Clear range with reasons, not a guess"],
  heroChip: { icon: MapPinned, label: "Covering", value: "4 growth corridors of Indore" },
  image: {
    hero: "/images/services/property-valuation-hero.webp",
    heroAlt: "Illustration: a surveyor with a tablet on a plotted township road at golden hour",
    card: "/images/services/property-valuation-card.webp",
    cardAlt: "Illustration: aerial view of residential plots with boundary markers and wide roads",
  },
  cardBullets: ["Comparable deals in the area", "Buyer's and seller's view", "Clear price range with reasons"],
  whatWeDo: {
    title: "A price you can {accent}.",
    accent: "explain",
    intro: "We tell you what a property is worth, and why.",
    items: [
      { icon: TrendingUp, title: "Area price check", desc: "Current rates from projects and resale deals in the same locality." },
      { icon: BadgeIndianRupee, title: "Buyer's view", desc: "Is the asking price fair? What to negotiate and what to leave." },
      { icon: Scale, title: "Seller's view", desc: "A price that sells in reasonable time without leaving money behind." },
      { icon: FileCheck2, title: "Papers considered", desc: "Approvals and title affect value. We factor them in." },
      { icon: Building2, title: "Investment outlook", desc: "Upcoming roads and supply in the corridor, explained honestly." },
      { icon: Sparkles, title: "No obligation", desc: "Know the value first. Decide what to do next later." },
    ],
  },
  steps: {
    title: "How a valuation {accent}.",
    accent: "works",
    items: [
      { title: "Share the details", desc: "Type, location, size and photos if you have them." },
      { title: "We research", desc: "Recent deals and comparable projects nearby." },
      { title: "Site check if needed", desc: "Road, frontage and surroundings seen in person." },
      { title: "Get a fair range", desc: "A clear range with the reasons behind it." },
    ],
  },
  documents: {
    intro: "Not all are needed, but these help us give a sharper range.",
    groups: [
      { title: "Property", items: ["Sale deed or allotment letter", "Approved map or layout plan", "Plot or built-up size details"] },
      { title: "Records", items: ["Latest property tax receipt", "Diversion order (for plots)", "Recent photos of the property and the road"] },
    ],
  },
  faqs: [
    {
      q: "Is this a bank or government valuation?",
      a: "No. It's a market price opinion from advisors who track deals in Indore. Banks and courts need a report from a registered valuer. [CONFIRM: wording with client.]",
    },
    {
      q: "What's the difference between the collector guideline rate and the market rate?",
      a: "The guideline (collector) rate is the minimum value set by the government for stamp duty. The market rate is what buyers actually pay. They can be quite different, in either direction.",
    },
    {
      q: "What do you look at to value a property?",
      a: "Recent deals and asking prices nearby, the corridor and road access, plot size and frontage, approvals, amenities and the development stage of the area.",
    },
    {
      q: "How long does it take?",
      a: "Our advisor will share a valuation within [X] working days of getting the details.",
    },
    { q: "Is there a fee?", a: "[ANSWER: fee policy for valuation.]" },
    {
      q: "Do I have to sell or buy through you after the valuation?",
      a: "No. You can use the valuation however you like. If you do want help selling, see our resale assistance.",
    },
  ],
  relatedProjects: ["satvik-green", "nrk-palmfield", "oscar-sanctuary"],
  cta: { title: "Price it right, from the start.", sub: "Talk to an advisor who knows the area.", hindi: "सही दाम, सही फ़ैसला।" },
  form: { title: "Ask a quick question", intro: "Prefer to talk first? Leave your number and we'll call." },
  disclaimer: "Indicative only. A price opinion based on market information, not a registered valuer's report and not financial advice.",
  seo: {
    title: "Property Valuation in Indore: Know the Fair Price | Max Realty",
    description:
      "Get a fair price range for a plot, villa or flat in Indore, based on recent deals, location, size and approvals. For buyers, sellers and investors.",
  },
};
