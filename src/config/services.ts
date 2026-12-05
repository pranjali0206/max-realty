/**
 * Numbers and facts for the service pages that depend on banks, the government or the client.
 *
 * Every value written as "[LIKE_THIS]" is a PLACEHOLDER. It is shown on the site as-is so it
 * can't be mistaken for real data. Replace it only with a figure the client has confirmed.
 * Never fill these with guessed rates, fees, partner names or statistics.
 */
import { site } from "@/data/site";

/** True while a config value is still an unfilled "[PLACEHOLDER]". */
export function isPlaceholder(v: unknown): boolean {
  return typeof v === "string" && /^\[.*\]$/.test(v.trim());
}

export const serviceConfig = {
  /** TODO(client): MP RERA agent registration number. Single source: src/data/site.ts */
  reraAgentNo: site.reraAgentNo,

  /** Official MP RERA portal (public, verified URL). */
  reraPortalUrl: "https://www.rera.mp.gov.in",

  emi: {
    /**
     * TODO(client): default rate shown in the EMI calculator and the eligibility estimate.
     * Labelled "indicative" everywhere. It is a starting point for the sliders, not an offer:
     * update it to a rate the client is comfortable showing.
     */
    defaultRate: 8.5,
    minRate: 5,
    maxRate: 15,
    defaultAmount: 40_00_000,
    minAmount: 1_00_000,
    maxAmount: 5_00_00_000,
    defaultYears: 20,
  },

  homeLoans: {
    /**
     * FOIR (fixed obligations to income ratio) assumed by the "Quick eligibility estimate".
     * TODO(client): confirm. 50% is the default asked for in the brief, not a bank's figure.
     */
    foirPercent: 50,
    /**
     * TODO(client): partner banks / HFCs, only with written permission to name them.
     * Leave empty to show "We work with leading banks and housing finance companies".
     * Names only: no logos are rendered (trademarks).
     */
    partnerBanks: [] as string[],
  },

  legal: {
    /** TODO(client): current MP stamp duty, e.g. "x%". Rates change, so the page asks buyers to confirm. */
    stampDutyPercent: "[STAMP_DUTY_%]",
    /** TODO(client): current registration fee, e.g. "x%". */
    registrationFeePercent: "[REGISTRATION_FEE_%]",
    /** TODO(client): name of the legal partner / advocate who reviews documents. */
    legalPartner: "[LEGAL_PARTNER]",
  },

  valuation: {
    /** TODO(client): official MP guideline (collector) rate portal URL. Rendered as plain text until filled. */
    guidelineRatePortalUrl: "[GUIDELINE_RATE_PORTAL_URL]",
    /** TODO(client): working days to share a valuation, e.g. "3". */
    turnaroundDays: "[X]",
  },

  resale: {
    /** TODO(client): commission / fee policy for resale. Never invent. */
    feeDetails: "[FEE_DETAILS]",
  },

  /** TODO(client): fee policy for loan help, legal checks and valuation, per service. */
  serviceFees: "[SERVICE_FEE_POLICY]",

  /** Photo uploads on the valuation and resale forms. */
  uploads: { maxFiles: 6, maxMb: 5, accept: "image/jpeg,image/png,image/webp,image/heic" },
} as const;
