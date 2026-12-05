import { ServicePageLayout, serviceMetadata } from "@/components/services/ServicePageLayout";
import { ValuationDeep } from "@/components/services/deep/ValuationDeep";
import { propertyValuation } from "@/content/services";

export const metadata = serviceMetadata(propertyValuation);

export default function Page() {
  return (
    <ServicePageLayout content={propertyValuation}>
      <ValuationDeep />
    </ServicePageLayout>
  );
}
