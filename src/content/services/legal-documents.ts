import { ClipboardCheck, FileSearch, Landmark, ScrollText, ShieldCheck, Stamp } from "lucide-react";
import type { ServiceContent } from "./types";

export const legalDocuments: ServiceContent = {
  slug: "legal-documents",
  title: "Legal & Documents",
  serviceType: "Property legal and documentation support",
  h1: "Every paper checked {accent}.",
  accent: "before you pay",
  oneLiner: "Title, RERA and approvals checked",
  intro:
    "Before you pay a token, we check the title, RERA registration and approvals, explain what each paper means, and stay with you through agreement and registry.",
  hindi: "कागज़ पहले, पैसा बाद में।",
  ticks: ["Title, RERA and approvals checked", "Plain-language answers, no jargon", "With you on registry day"],
  heroChip: { icon: ShieldCheck, label: "Before booking", value: "8-point paper check" },
  image: {
    hero: "/images/services/legal-documents-hero.webp",
    heroAlt: "Illustration: a lawyer reviewing property papers with a magnifying glass at a wooden desk",
    card: "/images/services/legal-documents-card.webp",
    cardAlt: "Illustration: neatly organised property file folders tied with red tape",
  },
  cardBullets: ["Title and RERA checked", "Approvals and diversion verified", "Registry and mutation support"],
  whatWeDo: {
    title: "Clear papers, {accent}.",
    accent: "clear mind",
    intro: "What we do so you don't have to guess what a document means.",
    items: [
      { icon: FileSearch, title: "Title search", desc: "Ownership traced back through the chain of sale deeds and land records." },
      { icon: ShieldCheck, title: "RERA verification", desc: "Registration checked on the MP RERA portal, and we show you how to check it too." },
      { icon: Landmark, title: "Approvals and land use", desc: "Layout approval, diversion order and permissions matched to what's being sold." },
      { icon: ScrollText, title: "Agreement review", desc: "We walk you through the agreement and flag anything unclear before you sign." },
      { icon: Stamp, title: "Registry support", desc: "Stamp duty, appointment, documents and a person with you on the day." },
      { icon: ClipboardCheck, title: "After registry", desc: "Mutation (naamantaran), tax records and utility connections in your name." },
    ],
  },
  steps: {
    title: "Four steps to a {accent}.",
    accent: "safe purchase",
    items: [
      { title: "Share the property", desc: "Project name, or the papers you already have." },
      { title: "We review", desc: "Documents checked with our legal partner." },
      { title: "You get answers", desc: "What's clear, what's missing, what to ask." },
      { title: "Book and register", desc: "Agreement, registry and mutation, step by step." },
    ],
  },
  documents: {
    intro: "Ask the seller or developer for copies of these before you pay a token. We'll help you read them.",
    groups: [
      { title: "Ownership", items: ["Sale deed of the current owner", "Chain documents (previous sale deeds)", "Khasra and B1 (land records)"] },
      { title: "Approvals", items: ["Diversion (land-use) order", "Approved layout / map", "Building permission (for built homes)", "RERA registration certificate (for projects)"] },
      { title: "Clearances", items: ["NOC from the developer or society, where applicable", "Latest property tax receipts", "Encumbrance details: no loan or case on the property"] },
    ],
  },
  faqs: [
    {
      q: "Which documents should I see before booking?",
      a: "At minimum: the seller's title deed and chain documents, land records (khasra/B1), diversion order, approved layout or map, and the project's RERA registration. See the checklist on this page.",
    },
    {
      q: "How do I check a project on MP RERA?",
      a: "Open the MP RERA portal (rera.mp.gov.in), search registered projects by name or registration number, and check that the promoter, land and layout match what you're being sold.",
    },
    {
      q: "What is a diversion order?",
      a: "It's the order that changes land use from agricultural to residential or commercial. Without it, the land usually can't be used for a home or a colony.",
    },
    {
      q: "What is mutation (naamantaran)?",
      a: "After registry, the property is recorded in your name in the local body or revenue records. This is mutation. It's needed for tax, utilities and any future sale.",
    },
    {
      q: "Do you provide a lawyer?",
      a: "Documents are reviewed by our legal partner. [CONFIRM: partner name and whether there is a separate fee.]",
    },
    {
      q: "What happens on registry day?",
      a: "Buyer, seller and two witnesses attend the sub-registrar's office (or the online process) with ID and the documents. Stamp duty and registration fee are paid, the deed is signed and registered. Your advisor will be with you.",
    },
    {
      q: "How much is stamp duty and registration fee?",
      a: "It's a percentage of the property's value, set by the state government, and it changes from time to time. Confirm the current rates with your advisor before you plan your budget.",
    },
  ],
  relatedProjects: ["satvik-green", "oscar-sanctuary", "madhuvan"],
  cta: { title: "Buy with every paper checked.", sub: "Papers explained, questions answered, registry handled.", hindi: "कागज़ पहले, पैसा बाद में।" },
  form: { title: "Get your documents checked", intro: "Tell us which property you're considering. We'll call and tell you what to collect." },
  disclaimer: "This is general guidance, not legal advice. Documents are reviewed by our legal partner.",
  seo: {
    title: "Property Legal Check & Registry Help in Indore | Max Realty",
    description:
      "Title search, MP RERA check, diversion and layout approvals verified before you pay. Agreement review, registry and mutation support in Indore.",
  },
};
