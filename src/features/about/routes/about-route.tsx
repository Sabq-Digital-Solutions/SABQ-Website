import { GeographicReachSection } from "@/shared/components/geographic-reach-section";
import { AboutHero } from "@/features/about/components/about-hero";
import { BrandMeaningSection } from "@/features/about/components/brand-meaning-section";
import { PhilosophySection } from "@/features/about/components/philosophy-section";
import { CapabilitiesSection } from "@/features/about/components/capabilities-section";
import { WhyDifferentlySection } from "@/features/about/components/why-differently-section";
import { HowWeThinkSection } from "@/features/about/components/how-we-think-section";
import { AboutClosingCta } from "@/features/about/components/about-closing-cta";

export function AboutRoute() {
  return (
    <>
      <AboutHero />
      <BrandMeaningSection />
      <PhilosophySection />
      <CapabilitiesSection />
      <WhyDifferentlySection />
      <HowWeThinkSection />
      <GeographicReachSection
        title="حضورنا في مصر والخليج"
        lead="نعمل عن قرب مع الشركات والمؤسسات في مصر ودول مجلس التعاون الخليجي لبناء حلول رقمية تلائم كل سوق."
      />
      <AboutClosingCta />
    </>
  );
}
