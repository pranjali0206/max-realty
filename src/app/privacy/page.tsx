import type { Metadata } from "next";
import { LegalPage } from "@/components/about/LegalPage";

export const metadata: Metadata = { title: "Privacy Policy" };

const R = "[CLIENT TO REVIEW]";

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      updated="[DATE]"
      sections={[
        { h: "Who we are", p: [`Max Realty is a real estate brokerage based in Indore, Madhya Pradesh. This policy explains how we handle information you share with us through this website, WhatsApp and phone. ${R}`] },
        { h: "What we collect", p: ["When you send an enquiry we collect your name, phone number and, if you choose, your email, the project you're interested in, when you plan to buy and any message you write.", `We may also collect basic technical data such as device type and pages visited, through cookies or analytics tools. ${R}`] },
        { h: "How we use it", p: ["To call or message you about your enquiry, arrange site visits, share brochures and help with loans or documentation you ask for.", `We do not sell your personal information. ${R}`] },
        { h: "Who we share it with", p: [`With the developer of a project you're interested in, partner banks when you ask for loan help, and service providers who help us run this website. ${R}`] },
        { h: "How long we keep it", p: [`${R}: retention period and how enquiries are deleted.`] },
        { h: "Your choices", p: [`You can ask us to stop contacting you, or to correct or delete your information, by writing to us. ${R}`] },
        { h: "Cookies", p: [`${R}: list of cookies and analytics tools in use and how to opt out.`] },
        { h: "Changes to this policy", p: ["We may update this page from time to time. The date at the top shows when it last changed."] },
      ]}
    />
  );
}
