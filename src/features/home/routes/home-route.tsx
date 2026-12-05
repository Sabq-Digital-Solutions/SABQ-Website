import { CtaBand } from "@/shared/components/cta-band";
import { GeographicReachSection } from "@/shared/components/geographic-reach-section";
import { AboutPreview } from "@/features/home/components/about-preview";
import { DecisionModel } from "@/features/home/components/decision-model";
import { HeroShowcase } from "@/features/home/components/hero-showcase";
import { HowWeWorkJourney } from "@/features/home/components/how-we-work-journey";
import { PortfolioShowcase } from "@/features/home/components/portfolio-showcase";
import { ServicesDiscovery } from "@/features/home/components/services-discovery";
import { WhySabqSection } from "@/features/home/components/why-sabq-section";

export function HomeRoute() {
  return (
    <>
      <HeroShowcase />
      <AboutPreview />
      <ServicesDiscovery />
      <DecisionModel />
      <WhySabqSection />
      <HowWeWorkJourney />
      <PortfolioShowcase />
      <GeographicReachSection />
      <CtaBand />
    </>
  );
}
