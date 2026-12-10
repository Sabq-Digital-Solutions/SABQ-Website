import Image from "next/image";
import mapLightImg from "@/assets/home/section-visual-extra.png";
import mapDarkImg from "@/assets/home/section-visual-dark.png";
import type { RegionInfo } from "@/content/site";
import { Reveal } from "@/shared/components/reveal";

export function GeographicReachMap({ active }: { active: RegionInfo }) {
  return (
    <Reveal variant="fade-scale" className="mt-5 overflow-hidden rounded-lg border border-forest/50 bg-deep dark:border-border dark:bg-charcoal">
      <div className="group relative aspect-video w-full overflow-hidden">
        <Image
          src={mapLightImg}
          alt={`خريطة تغطية خدمات سَبْق — ${active.fullName}`}
          fill
          quality={75}
          sizes="(min-width: 1024px) 58vw, 100vw"
          className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.02] dark:hidden"
        />
        <Image
          src={mapDarkImg}
          alt={`خريطة تغطية خدمات سَبْق — ${active.fullName}`}
          fill
          quality={75}
          sizes="(min-width: 1024px) 58vw, 100vw"
          className="hidden object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.02] dark:block"
        />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-forest/40 bg-charcoal-card px-5 py-2.5 text-xs dark:border-border">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-lime" aria-hidden />
          <span className="font-medium tracking-[0.4px] text-lime">{active.badge}</span>
        </div>
        <span className="text-cream/85">{active.focus}</span>
        <span className="tracking-[0.4px] text-cream/75">{active.timezone}</span>
      </div>
    </Reveal>
  );
}
