import { homeLoans } from "./home-loans";
import { legalDocuments } from "./legal-documents";
import { emiCalculator } from "./emi-calculator";
import { propertyValuation } from "./property-valuation";
import { resaleAssistance } from "./resale-assistance";
import type { ServiceSlug } from "./meta";
import type { ServiceContent } from "./types";

export { homeLoans, legalDocuments, emiCalculator, propertyValuation, resaleAssistance };
export type { ServiceContent } from "./types";

/** Menu order */
export const allServices: ServiceContent[] = [homeLoans, legalDocuments, emiCalculator, propertyValuation, resaleAssistance];

export function getService(slug: ServiceSlug) {
  return allServices.find((s) => s.slug === slug)!;
}
