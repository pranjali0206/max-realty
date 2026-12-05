import { BadgeCheck, ClipboardList, FileSearch, Handshake, Landmark, Scale, UserRound } from "lucide-react";
import type { ServiceContent } from "./types";

export const homeLoans: ServiceContent = {
  slug: "home-loans",
  title: "Home Loans",
  serviceType: "Home loan assistance",
  h1: "A home loan without the {accent}.",
  accent: "running around",
  oneLiner: "Compare banks, get sanctioned",
  intro:
    "We look at your income and the property, compare offers from banks and housing finance companies, and stay with your file until the money is disbursed.",
  hindi: "लोन की भागदौड़ हम संभालेंगे।",
  ticks: ["Eligibility checked before you apply", "Offers compared side by side, in plain words", "One advisor follows up till disbursement"],
  heroChip: { icon: UserRound, label: "Your file", value: "One advisor, start to sanction" },
  image: {
    hero: "/images/services/home-loans-hero.webp",
    heroAlt: "Illustration: a young couple signing home loan papers with an advisor, house keys on the desk",
    card: "/images/services/home-loans-card.webp",
    cardAlt: "Illustration: hands holding a small house model and keys over a desk with a calculator",
  },
  cardBullets: ["Eligibility check", "Bank and HFC offers compared", "Paperwork and follow-up"],
  whatWeDo: {
    title: "Everything the bank needs, {accent}.",
    accent: "handled",
    intro: "Here's what your advisor takes care of, from the first call to the day the money reaches the developer or seller.",
    items: [
      { icon: Scale, title: "Eligibility check", desc: "Income, existing EMIs and the property, reviewed before any bank sees your file." },
      { icon: Landmark, title: "Offers compared", desc: "Interest rate, processing fee and terms side by side, so you choose with the full picture." },
      { icon: ClipboardList, title: "One document checklist", desc: "A single list for KYC, income and property papers. We review it before it's submitted." },
      { icon: FileSearch, title: "Property papers ready", desc: "Banks check the property too. We make sure its papers are in order early." },
      { icon: Handshake, title: "Follow-up till sanction", desc: "We stay in touch with the bank and update you at each stage." },
      { icon: BadgeCheck, title: "Disbursement support", desc: "We coordinate with the bank and developer so payments go out on time." },
    ],
  },
  steps: {
    title: "From first call to {accent}.",
    accent: "disbursement",
    items: [
      { title: "Share your details", desc: "Income type, budget and the property you like." },
      { title: "Eligibility review", desc: "We estimate what you can borrow and flag any gaps." },
      { title: "Compare and choose", desc: "Suitable offers explained side by side." },
      { title: "Apply and sanction", desc: "Papers filed and followed up with the lender." },
      { title: "Disbursement", desc: "Payments released as per the agreement." },
    ],
  },
  documents: {
    intro: "Lenders vary a little, but most will ask for these. Keep self-attested copies ready.",
    groups: [
      { title: "KYC", items: ["PAN card", "Aadhaar card or other address proof", "Recent passport-size photographs"] },
      {
        title: "Income proof",
        items: [
          "Salaried: recent salary slips and Form 16",
          "Self-employed: income tax returns with computation of income",
          "Self-employed: business proof and financial statements",
        ],
      },
      { title: "Bank statements", items: ["Recent statements of the account where your salary or business income is credited"] },
      {
        title: "Property papers",
        items: ["Agreement to sale or allotment letter", "Title documents / chain of sale deeds", "Approved map and approvals", "Project RERA registration details"],
      },
    ],
  },
  faqs: [
    {
      q: "Can I get a loan for a residential plot?",
      a: "Yes, many lenders offer plot loans for residential plots in approved layouts. Lenders often fund a smaller share of a plot's value than of a ready home, and some expect construction to start within a set time. A plot + construction (composite) loan covers both. Your advisor will tell you what fits your plan.",
    },
    {
      q: "How much loan can I get?",
      a: "It depends mainly on your income, existing EMIs, age, credit score and the property's value. Use the quick eligibility estimate on this page for a rough idea; the lender decides the final amount.",
    },
    {
      q: "Does my CIBIL score matter?",
      a: "Yes. Lenders use your credit score and repayment history to decide whether to lend and on what terms. Check your credit report before applying and fix any errors first.",
    },
    {
      q: "Which banks do you work with?",
      a: "We work with leading banks and housing finance companies. Your advisor will share the options that suit your profile and property. [CONFIRM: partner list, if the client wants to name them.]",
    },
    {
      q: "Do you charge a fee for loan assistance?",
      a: "[ANSWER: Max Realty's fee policy for loan assistance.]",
    },
    {
      q: "Can I apply jointly with my spouse or a parent?",
      a: "Usually yes. Adding an earning co-applicant can raise the amount you're eligible for. Co-applicants need their own KYC and income documents.",
    },
    {
      q: "Can NRIs take a home loan through you?",
      a: "Many lenders offer home loans to NRIs, with extra documents such as passport, visa and overseas income proof. [CONFIRM: how Max Realty supports NRI buyers remotely.]",
    },
    {
      q: "Can I move my existing loan to another bank?",
      a: "Yes, this is called a balance transfer. It can make sense if another lender offers better terms after you account for fees and charges. We can help you compare.",
    },
  ],
  relatedProjects: ["kanadia-top-colony", "spring-valley", "ruchi-lifescapes"],
  cta: { title: "Found the home? Let's get the loan sorted.", sub: "One advisor for the property and the paperwork.", hindi: "लोन की भागदौड़ हम संभालेंगे।" },
  form: { title: "Get a loan advisor to call you", intro: "Share your number and a line about what you need. We usually call back within working hours." },
  disclaimer: "Indicative only. Not financial advice. Loan approval, amount, rate and fees are decided by the lender.",
  seo: {
    title: "Home Loans for Property in Indore | Max Realty",
    description:
      "Home loan help for plots, villas and flats in Indore: eligibility check, bank and HFC offers compared, paperwork and follow-up till disbursement.",
  },
};
