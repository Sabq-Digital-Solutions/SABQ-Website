import { ServicesHero } from "@/features/services/components/services-hero";
import { ServicesExplorer } from "@/features/services/components/services-explorer";
import { ServicesEditorialGrid } from "@/features/services/components/services-editorial-grid";
import { ServicesComparison } from "@/features/services/components/services-comparison";

export function ServicesRoute() {
  return (
    <>
      <ServicesHero />
      <ServicesExplorer />
      <ServicesEditorialGrid />
      <ServicesComparison />
    </>
  );
}
