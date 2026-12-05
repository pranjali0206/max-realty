import { ServicePageLayout, serviceMetadata } from "@/components/services/ServicePageLayout";
import { EmiDeep } from "@/components/services/deep/EmiDeep";
import { emiCalculator } from "@/content/services";

export const metadata = serviceMetadata(emiCalculator);

export default function Page() {
  return (
    <ServicePageLayout content={emiCalculator} deepFirst>
      <EmiDeep />
    </ServicePageLayout>
  );
}
