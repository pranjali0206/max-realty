import { ServicePageLayout, serviceMetadata } from "@/components/services/ServicePageLayout";
import { LegalDeep } from "@/components/services/deep/LegalDeep";
import { legalDocuments } from "@/content/services";

export const metadata = serviceMetadata(legalDocuments);

export default function Page() {
  return (
    <ServicePageLayout content={legalDocuments}>
      <LegalDeep />
    </ServicePageLayout>
  );
}
