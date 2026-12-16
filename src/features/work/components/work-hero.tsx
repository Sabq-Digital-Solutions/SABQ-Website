import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpLeft } from "lucide-react";
import calligraphyPattern from "@/assets/hero-calligraphy-figma.png";
import workOpsHeroImg from "@/assets/work/work-ops-hero.png";
import workLmsHeroImg from "@/assets/work/work-lms-hero.png";
import workClinicHeroImg from "@/assets/work/work-clinic-hero.png";
import { cn } from "@/shared/lib/utils";
import { Reveal } from "@/shared/components/reveal";

const heroCards = [
  { tag: "منصة مخصصة", title: "منصة إدارة العمليات والتدفقات", href: "/services/business-platforms", image: workOpsHeroImg, featured: false },
  { tag: "التعليم · نظام تعلم", title: "بيئة التعلم المحمية", href: "/services/education-systems", image: workLmsHeroImg, featured: true },
  { tag: "العيادات · ملف طبي", title: "نظام إدارة العيادات", href: "/services/clinic-management", image: workClinicHeroImg, featured: false },
] as const;

export function WorkHero() {
  return (
    <section className="bg-sabq-hero relative overflow-hidden border-b border-forest/40 text-cream">
      <Image src={calligraphyPattern} alt="" fill quality={50} sizes="100vw" className="pointer-events-none object-cover opacity-3" />

      <div className="container-sabq relative space-y-7 py-10 md:py-12">
        <Reveal immediate variant="fade-up" className="mx-auto flex max-w-3xl flex-col items-center space-y-3.5 text-center">
          <span className="inline-flex items-center rounded-full border border-cream/20 bg-charcoal/40 px-4 py-1 text-xs font-medium tracking-[0.4px] text-cream/85">
            معرض الحلول الرقمية
          </span>
          <h1 className="type-display-xl text-cream">
            أفكار تتحول إلى <span className="text-lime">حلول رقمية.</span>
          </h1>
          <p className="text-lg leading-7.5 text-cream/85">
            استكشف مجالات الحلول والمنصات التي نعمل على تطويرها لتسهيل الأعمال وتحسين التجارب الرقمية.
          </p>
          <a href="#work-gallery" className="sabq-specular inline-flex items-center gap-2 rounded-[10px] bg-lime px-7 py-3.5 text-sm font-medium text-deep shadow-soft transition-colors hover:bg-lime-bright focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime">
            <span>استكشف نماذج الحلول</span>
            <ArrowLeft className="size-4" aria-hidden />
          </a>
        </Reveal>

        <div className="grid gap-4 md:grid-cols-3">
          {heroCards.map((card, i) => (
            <Reveal immediate key={card.title} variant="fade-up" delay={i * 80}>
              <Link
                href={card.href}
                className={cn(
                  "sabq-specular-card group block overflow-hidden rounded-2xl border transition-colors",
                  card.featured ? "border-lime/35 bg-deep/85" : "border-cream/15 bg-charcoal/70 hover:border-lime/40",
                )}
              >
                <div className="relative h-36 w-full overflow-hidden">
                  <Image
                    src={card.image}
                    alt={card.title}
                    fill
                    placeholder="blur"
                    quality={75}
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                  />
                </div>
                <div className="flex items-center justify-between gap-3 p-4">
                  <div>
                    <p className="text-xs font-medium tracking-[0.4px] text-lime">{card.tag}</p>
                    <p className="mt-0.5 text-lg font-medium text-cream">{card.title}</p>
                  </div>
                  <ArrowUpLeft className="size-5 shrink-0 text-lime" aria-hidden />
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
