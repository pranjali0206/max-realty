/**
 * Home-page hero copy. Everything the hero says lives here, so wording can change without touching layout.
 *
 * TAGLINE NOTE: "Turning dreams into reality" is also the published tagline of a large developer (Omaxe).
 * To change it, edit `accent` alone, e.g. accent: "addresses."
 */
export const hero = {
  headline: {
    line1: "Turning dreams",
    line2Lead: "into",
    /** Rendered in the red text gradient: same font, size, weight and baseline as the rest of the H1. */
    accent: "reality.",
  },
  about:
    "Since 2014, Max Realty has helped families and investors find verified plots, homes, apartments and commercial spaces, with one advisor beside you from the first visit to the registry.",
  quote: {
    hindi: "जहाँ हर सपना, एक घर बन जाता है",
    english: "Where every dream becomes a home",
  },
  ctas: {
    primary: { label: "Explore projects", href: "/projects" },
    secondary: { label: "Talk to an advisor" },
  },
  /** "12+ years" = since 2014. */
  trust: ["RERA-verified projects", "Free site visit", "12+ years"],
  /** Circle photo: a family standing inside an orange house-frame on a lawn (supplied by the client) */
  image: {
    src: "/images/hero/hero-family-frame.webp",
    alt: "A smiling family of four standing inside a large orange house-shaped frame on a green lawn under a clear blue sky",
  },
} as const;
