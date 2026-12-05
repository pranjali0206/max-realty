import type { Metadata } from "next";
import { site } from "@/data/site";
import { LegalPage } from "@/components/about/LegalPage";

export const metadata: Metadata = { title: "Terms of Use" };

const R = "[CLIENT TO REVIEW]";

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of Use"
      updated="[DATE]"
      sections={[
        { h: "About this website", p: [`This website is run by Max Realty, a real estate brokerage in Indore, to share information about new projects from developers we work with. ${R}`] },
        { h: "Project information", p: ["Project details, images, sizes and amenities come from developers and may change. Images may be artist's impressions.", `Always confirm details with your advisor and with the approved documents before booking. ${R}`] },
        { h: "Prices", p: ["Prices shown are indicative and may not include taxes, registry, stamp duty, maintenance or other charges. Confirm the final price with your advisor in writing."] },
        { h: "RERA", p: [`RERA registration numbers are shown for each project where available. Please verify them on the MP RERA portal. Max Realty's agent registration: MP RERA Agent Reg. No. ${site.reraAgentNo}. ${R}`] },
        { h: "Our role", p: [`Max Realty acts as a broker between buyers and developers. The sale agreement is between the buyer and the developer. ${R}`] },
        { h: "Fees", p: [`${R}: brokerage fees for buyers, if any, and when they are payable.`] },
        { h: "Limitation of liability", p: [`${R}`] },
        { h: "Governing law", p: [`These terms are governed by the laws of India, with courts at Indore having jurisdiction. ${R}`] },
      ]}
    />
  );
}
