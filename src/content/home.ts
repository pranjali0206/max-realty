import type { ProjectType } from "@/data/projects";

/**
 * Home-page copy for the projects, About and services sections.
 * (Hero copy lives in src/content/hero.ts.)
 */

/** One line per project type, in the same style as the hero quote: Hindi line + English translation. */
export const typeQuotes: Record<ProjectType, { hindi: string; english: string }> = {
  plots: { hindi: "अपनी ज़मीन, अपने सपनों की नींव", english: "Your own land, the foundation of your dreams." },
  villas: { hindi: "अपना आँगन, अपना आसमान", english: "Your own courtyard, your own sky." },
  apartments: { hindi: "शहर की रौनक, घर का सुकून", english: "The buzz of the city, the calm of home." },
  commercial: { hindi: "सही पता, बढ़ता कारोबार", english: "The right address, a growing business." },
};

/** Based on the Our Story page (from maxrealty.in): who we are, what we check, vision and mission. */
export const aboutHome = {
  title: "About Max Realty",
  paragraphs: [
    "Max Realty is an Indore real estate advisory that helps families and investors buy new projects from established developers: plots, villas, apartments and commercial spaces. Since 2014, we have listed a project only after checking its RERA registration, title and approvals.",
    "Our vision is to be Indore's most trusted real estate partner, known for transparency, integrity and value-driven property solutions. We simplify buying through verified listings, honest guidance and smooth paperwork, with one advisor beside you from the first visit to the registry.",
  ],
  link: { label: "Read our story", href: "/about" },
  /** Illustrative image (supplied by the client), not a real customer. Pre-cropped to 4:3 around the house frame. */
  image: { src: "/images/about/about-family.jpg", alt: "Illustration: a smiling family standing inside a large house-shaped frame on a lawn" },
};

/**
 * Quote banner after "About Max Realty". The photos' white band (desktop 18.7–49.4% of the height, mobile
 * 26.0–49.3%) is made TRANSPARENT in the WebP files, so it is the page itself: the wall above and the café below
 * read as two separate photos joined by the arm. The quote sits in that band, left of the hand.
 */
export const quoteBanner = {
  quote: "Your dream home, handed to you with care.",
  by: "Max Realty",
  desktop: { src: "/images/about/quote-banner-desktop.webp", width: 1448, height: 1086 },
  mobile: { src: "/images/about/quote-banner-mobile.webp", width: 941, height: 1671 },
  alt: "Illustration: a hand reaches down over a white wall to pass a small model house to a smiling couple at a café table",
};

/** Services bento: one card per service with its own page (src/content/services/meta.ts), plus an "All services" card. */
export const servicesBento = {
  title: "How we help.",
  intro: "From the first shortlist to the registry and after, one team handles it with you.",
  cards: {
    "home-loans": { headline: "Loans, from offer to sanction", image: "/images/services/home-loans-card.webp", cta: "Learn more" },
    "legal-documents": { headline: "Every paper checked first", image: "/images/services/legal-documents-card.webp", cta: "Learn more" },
    "emi-calculator": { headline: "Plan your monthly EMI", image: "/images/services/emi-calculator-card.webp", cta: "Try the calculator" },
    "property-valuation": { headline: "Know the fair price", image: "/images/services/property-valuation-card.webp", cta: "Learn more" },
    "resale-assistance": { headline: "Sell at the right price", image: "/images/services/resale-assistance-card.webp", cta: "Learn more" },
  } as Record<string, { headline: string; image: string; cta: string }>,
  /** last card: the services overview page */
  all: { title: "All services", headline: "Everything, from shortlist to registry", image: "/images/services/services-hub-hero.webp", cta: "See all services", href: "/services" },
};

/** Closing section form (the pendulum above it is in src/content/pendulum.ts). */
export const letsMeet = {
  form: {
    eyebrow: "Whatever the question",
    title: "Whatever you're planning, let's talk.",
    intro: "Buying, investing or selling, tell us a little. An advisor will call you back to plan a meeting or a free site visit.",
    lookingFor: ["A home or villa", "A plot", "An apartment", "Shop or office", "Investment", "Selling my property", "Not sure yet"],
    submit: "Request a call back",
  },
};
