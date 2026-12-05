import type { LucideIcon } from "lucide-react";
import type { ServiceSlug } from "./meta";

export type IconCard = { icon: LucideIcon; title: string; desc: string };
export type Step = { title: string; desc: string };
export type Faq = { q: string; a: string };

export type ServiceContent = {
  slug: ServiceSlug;
  /** Short label, same as the menu: "Home Loans" */
  title: string;
  /** schema.org Service name */
  serviceType: string;
  /** H1 with {accent} where the red word(s) go */
  h1: string;
  accent: string;
  /** The one-line promise from the dropdown */
  oneLiner: string;
  intro: string;
  hindi: string;
  ticks: string[];
  /** Small floating chip on the hero image. Never a statistic that isn't confirmed. */
  heroChip: { icon: LucideIcon; label: string; value: string };
  image: { hero: string; heroAlt: string; card: string; cardAlt: string };
  /** Three bullets on the /services hub card */
  cardBullets: [string, string, string];
  whatWeDo: { title: string; accent: string; intro?: string; items: IconCard[] };
  steps: { title: string; accent: string; items: Step[] };
  documents?: { intro: string; groups: { title: string; items: string[] }[] };
  faqs: Faq[];
  /** Project slugs for the related-projects strip */
  relatedProjects: string[];
  cta: { title: string; sub: string; hindi?: string };
  form: { title: string; intro: string };
  /** Shown under the page-specific section, and near forms/tools */
  disclaimer?: string;
  seo: { title: string; description: string };
};
