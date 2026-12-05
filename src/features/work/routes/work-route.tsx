import { WorkHero } from "@/features/work/components/work-hero";
import { WorkFeaturedShowcase } from "@/features/work/components/work-featured-showcase";
import { WorkGalleryAndProcess } from "@/features/work/components/work-gallery-and-process";

export function WorkRoute() {
  return (
    <>
      <WorkHero />
      <WorkFeaturedShowcase />
      <WorkGalleryAndProcess />
    </>
  );
}
