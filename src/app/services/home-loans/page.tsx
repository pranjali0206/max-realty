import { ServicePageLayout, serviceMetadata } from "@/components/services/ServicePageLayout";
import { HomeLoansDeep } from "@/components/services/deep/HomeLoansDeep";
import { homeLoans } from "@/content/services";

export const metadata = serviceMetadata(homeLoans);

export default function Page() {
  return (
    <ServicePageLayout content={homeLoans}>
      <HomeLoansDeep />
    </ServicePageLayout>
  );
}
