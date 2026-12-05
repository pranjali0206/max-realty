import { Calculator, Download, Home, PieChart, Share2, Table2, Wallet } from "lucide-react";
import type { ServiceContent } from "./types";

export const emiCalculator: ServiceContent = {
  slug: "emi-calculator",
  title: "EMI Calculator",
  serviceType: "Home loan EMI calculator",
  h1: "Plan your {accent} before you visit.",
  accent: "monthly EMI",
  oneLiner: "Plan your monthly payment",
  intro:
    "Move the sliders to see your monthly EMI, total interest and a year-by-year breakup. When the numbers feel right, we'll help you get the loan sanctioned.",
  hindi: "पहले हिसाब, फिर फ़ैसला।",
  ticks: ["Monthly EMI, total interest and total cost", "Year-wise breakup you can download", "Share the result with family"],
  heroChip: { icon: Calculator, label: "Free tool", value: "No sign-up, works on phone" },
  image: {
    hero: "/images/services/emi-calculator-hero.webp",
    heroAlt: "Illustration: a young professional planning finances at home with a calculator, laptop and notebook",
    card: "/images/services/emi-calculator-card.webp",
    cardAlt: "Illustration: a calculator, coins, a small house model and a notebook on a light table",
  },
  cardBullets: ["EMI, interest and total cost", "Down payment helper", "Year-wise table as CSV"],
  whatWeDo: {
    title: "What the calculator {accent}.",
    accent: "shows you",
    intro: "Everything you need to talk to a bank with confidence.",
    items: [
      { icon: Wallet, title: "Monthly EMI", desc: "The fixed amount you'd pay every month for the loan you choose." },
      { icon: PieChart, title: "Principal vs interest", desc: "How much of your total payment goes to interest." },
      { icon: Home, title: "Down payment helper", desc: "Start from the property price and your down payment instead." },
      { icon: Table2, title: "Year-wise breakup", desc: "Principal paid, interest paid and balance at the end of each year." },
      { icon: Download, title: "Download as CSV", desc: "Open the schedule in Excel or Google Sheets." },
      { icon: Share2, title: "Share your result", desc: "Copy a link that opens the same numbers on another phone." },
    ],
  },
  steps: {
    title: "Four steps to a {accent}.",
    accent: "clear plan",
    items: [
      { title: "Set the loan amount", desc: "Or start from the property price and down payment." },
      { title: "Pick a rate and tenure", desc: "Try a few combinations to see the trade-off." },
      { title: "Review the breakup", desc: "Total interest and the year-wise schedule." },
      { title: "Get it sanctioned", desc: "Send the numbers to a loan advisor in one tap." },
    ],
  },
  faqs: [
    {
      q: "How is EMI calculated?",
      a: "EMI = P × r × (1 + r)^n ÷ ((1 + r)^n − 1), where P is the loan amount, r is the monthly interest rate (annual rate ÷ 12 ÷ 100) and n is the number of monthly payments.",
    },
    {
      q: "Which interest rate should I use?",
      a: "The default rate here is only indicative. Rates differ by lender, loan type and your credit profile, so use the rate a lender has offered you, or ask an advisor for current offers.",
    },
    {
      q: "Does the EMI include processing fees or insurance?",
      a: "No. The calculator shows principal and interest only. Processing fees, insurance and other charges vary by lender.",
    },
    {
      q: "Should I choose a longer or shorter tenure?",
      a: "A longer tenure lowers the EMI but increases the total interest you pay. A shorter tenure does the opposite. Pick an EMI you can pay comfortably even in a tight month.",
    },
    {
      q: "Will my EMI change if interest rates change?",
      a: "On a floating-rate loan, the lender may change your EMI or your tenure when rates move. On a fixed-rate loan, the rate stays the same for the fixed period.",
    },
    {
      q: "Can prepayment reduce my interest?",
      a: "Yes. Paying part of the loan early reduces the outstanding principal, so you pay less interest. Check your lender's prepayment terms first.",
    },
  ],
  relatedProjects: ["spring-valley", "aravali-parisar", "kanadia-top-colony"],
  cta: { title: "Like the numbers? Let's get the loan sanctioned.", sub: "A loan advisor will compare offers for your EMI plan.", hindi: "लोन की भागदौड़ हम संभालेंगे।" },
  form: { title: "Talk to a loan advisor", intro: "Share your number. We'll call back with options that match your EMI plan." },
  seo: {
    title: "Home Loan EMI Calculator for Indore Property | Max Realty",
    description:
      "Free EMI calculator: monthly EMI, total interest, down payment helper and a year-wise amortisation table you can download. Plan your property loan in Indore.",
  },
};
