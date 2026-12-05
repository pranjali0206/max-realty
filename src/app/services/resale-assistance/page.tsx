import { ServicePageLayout, serviceMetadata } from "@/components/services/ServicePageLayout";
import { ResaleDeep } from "@/components/services/deep/ResaleDeep";
import { resaleAssistance } from "@/content/services";

export const metadata = serviceMetadata(resaleAssistance);

export default function Page() {
  return (
    <ServicePageLayout content={resaleAssistance}>
      <ResaleDeep />
    </ServicePageLayout>
  );
}
