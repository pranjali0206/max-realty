import type { Faq } from "./types";

/** Copy for the /services hub page. */
export const servicesHub = {
  h1: "How we help you buy, finance and {accent} property in Indore.",
  accent: "sell",
  intro: "Buying property is more than picking a project. We help with the loan, the papers, the price and, later, the resale. One advisor, start to finish.",
  hindi: "सही प्रॉपर्टी, सही दाम, सही सलाह",
  image: {
    src: "/images/services/services-hub-hero.webp",
    alt: "Illustration: a property advisor explaining options to a young couple at an office desk",
  },
  faqs: [
    {
      q: "Do I have to buy through Max Realty to use these services?",
      a: "No. The EMI calculator is open to everyone, and you can ask us about valuation or resale for any property. [CONFIRM: whether loan and legal help are offered to non-buyers.]",
    },
    { q: "Are these services free for buyers?", a: "[ANSWER: fee policy for each service.]" },
    {
      q: "Who will I be dealing with?",
      a: "One advisor handles your case, from the first call to registry and after. You won't be passed from person to person.",
    },
    {
      q: "Can I use these services from outside Indore?",
      a: "Yes, most of the work happens over phone, WhatsApp and video. Site visits and registry need someone present in Indore. [CONFIRM: NRI support details.]",
    },
    {
      q: "Do you only work with RERA-registered projects?",
      a: "We recommend new projects only after checking their MP RERA registration, and we show you how to verify it yourself on the MP RERA portal.",
    },
    {
      q: "How quickly will someone call me back?",
      a: "Usually within working hours on the same or next working day. For anything urgent, WhatsApp or call us directly.",
    },
  ] satisfies Faq[],
  cta: { title: "Not sure where to start? Talk to us.", sub: "One call, and we'll guide the rest.", hindi: "एक कॉल, बाकी हम संभालेंगे।" },
};
