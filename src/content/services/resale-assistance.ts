import { BadgeIndianRupee, Camera, FileCheck2, Handshake, ShieldCheck, Users } from "lucide-react";
import type { ServiceContent } from "./types";

export const resaleAssistance: ServiceContent = {
  slug: "resale-assistance",
  title: "Resale Assistance",
  serviceType: "Property resale assistance",
  h1: "Selling? We bring the {accent}.",
  accent: "right buyers",
  oneLiner: "Sell through our network",
  intro:
    "List your plot, villa or flat with us. We price it right, check the papers, show it to verified buyers and handle everything till registry.",
  hindi: "आपकी प्रॉपर्टी, सही खरीदार तक।",
  ticks: ["Realistic pricing advice", "Only screened buyers visit", "Paperwork handled till registry"],
  heroChip: { icon: ShieldCheck, label: "Our promise", value: "No spam calls, ever" },
  image: {
    hero: "/images/services/resale-assistance-hero.webp",
    heroAlt: "Illustration: a family handing over house keys to new buyers in front of a modern duplex villa",
    card: "/images/services/resale-assistance-card.webp",
    cardAlt: "Illustration: a modern duplex villa exterior with a lawn and driveway",
  },
  cardBullets: ["Pricing advice", "Photos, reels and buyer network", "Negotiation and registry"],
  whatWeDo: {
    title: "What you {accent}.",
    accent: "get",
    intro: "Selling a property is a lot of small jobs. We do them for you.",
    items: [
      { icon: BadgeIndianRupee, title: "Pricing advice", desc: "An asking price based on recent deals in your area, not wishful thinking." },
      { icon: Camera, title: "Photos and reels", desc: "Clean photos and short reels for our buyer network and Instagram." },
      { icon: Users, title: "Buyer screening", desc: "Budget and intent checked before anyone visits your property." },
      { icon: FileCheck2, title: "Legal support", desc: "Papers checked early, so the deal doesn't stall at agreement." },
      { icon: ShieldCheck, title: "No-spam promise", desc: "Your number isn't posted publicly. Buyers reach you through us." },
      { icon: Handshake, title: "Negotiation", desc: "We negotiate for a fair price and clear payment terms." },
    ],
  },
  steps: {
    title: "Listed, shown, {accent}.",
    accent: "sold",
    items: [
      { title: "List with us", desc: "Share the property details and photos." },
      { title: "Price and papers", desc: "Valuation and a paperwork check." },
      { title: "Promote", desc: "Shared with buyers and on social media." },
      { title: "Close the deal", desc: "Visits, negotiation and registry." },
    ],
  },
  documents: {
    intro: "Keep these ready. Buyers and their banks will ask for them.",
    groups: [
      { title: "Ownership", items: ["Your registered sale deed", "Chain documents (previous sale deeds)", "Khasra and B1 (for plots)"] },
      { title: "Approvals", items: ["Diversion order", "Approved map / layout", "Building permission (for built homes)"] },
      { title: "Clearances", items: ["Latest property tax and utility bills", "Loan closure letter or bank NOC, if the property had a loan", "Society or developer NOC, where applicable"] },
    ],
  },
  faqs: [
    { q: "Which properties do you help sell?", a: "Plots, villas, independent houses, flats and commercial spaces in Indore. [CONFIRM: any areas or types not covered.]" },
    { q: "What is your commission?", a: "[FEE_DETAILS]" },
    { q: "How long does it take to sell?", a: "It depends mostly on the price, location and paperwork. A realistic price and clean papers are the two biggest things that speed up a sale." },
    { q: "Will my phone number be shared publicly?", a: "No. Buyers contact us first. We share your details only with screened buyers, and only with your okay." },
    { q: "My property still has a home loan. Can I sell it?", a: "Usually yes. The outstanding loan is paid off from the sale amount and the bank releases the original papers. We'll guide you through the steps with your bank." },
    { q: "Do I need to be in Indore to sell?", a: "Not for most of the process. We can share updates on WhatsApp and video. For registry you'll need to be present or give a power of attorney. [CONFIRM: support for NRIs.]" },
    { q: "Can you help me buy my next home too?", a: "Yes. Many sellers buy their next property through us, with the same advisor handling both." },
  ],
  relatedProjects: ["kanadia-top-colony", "ruchi-lifescapes", "aravali-parisar"],
  cta: { title: "Ready to sell? Let's find the right buyer.", sub: "Fair price, real buyers, paperwork handled.", hindi: "आपकी प्रॉपर्टी, सही खरीदार तक।" },
  form: { title: "Have a question first?", intro: "Leave your number and an advisor will call." },
  seo: {
    title: "Sell Your Property in Indore: Resale Assistance | Max Realty",
    description:
      "Sell your plot, villa or flat in Indore with pricing advice, photos and reels, screened buyers, negotiation and paperwork handled till registry.",
  },
};
