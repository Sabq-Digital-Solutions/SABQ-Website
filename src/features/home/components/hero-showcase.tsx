"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowLeft, Code2, Globe, Rocket } from "lucide-react";
import calligraphyPattern from "@/assets/hero-calligraphy-figma.png";
import { HeroVisualStage } from "@/features/home/components/hero-visual-stage";
import { heroSlides } from "@/content/site";
import { ROUTES } from "@/routes";
import { cn } from "@/shared/lib/utils";
import { Reveal } from "@/shared/components/reveal";

const heroHighlights = [
  { icon: Globe, value: "RTL أصيل", label: "واجهات عربية" },
  { icon: Rocket, value: "إطلاق سريع", label: "جاهز أو مخصص" },
  { icon: Code2, value: "ملكية كاملة", label: "للنظام والكود" },
] as const;

export function HeroShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = heroSlides[activeIndex] ?? heroSlides[0];

  if (!current) return null;

  function handlePrev() {
    setActiveIndex((i) => (i - 1 + heroSlides.length) % heroSlides.length);
  }

  function handleNext() {
    setActiveIndex((i) => (i + 1) % heroSlides.length);
  }

  return (
    <section className="bg-sabq-hero relative flex min-h-[calc(100dvh-5rem)] items-center overflow-hidden border-b border-forest/40 text-cream">
      <Image
        src={calligraphyPattern}
        alt=""
        fill
        quality={50}
        loading="lazy"
        sizes="100vw"
        className="pointer-events-none object-cover opacity-3"
      />

      <div className="container-sabq relative py-8 md:py-10">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-8">
          <div className="flex flex-col justify-center gap-6 lg:col-span-5">
            <div className="space-y-6">
              <Reveal immediate variant="fade-up">
                <h1
                  key={`title-${current.id}`}
                  className="type-display-xl animate-sabq-hero-rise whitespace-pre-line text-cream lg:min-h-52 lg:text-[3.25rem] lg:leading-16 xl:text-[3.75rem] xl:leading-18"
                >
                  {current.headlineTop}
                  <br />
                  <span className="text-lime">{current.headlineHighlight}</span>
                </h1>
              </Reveal>

              <Reveal immediate variant="fade-up" delay={120}>
                <div className="flex items-center gap-3">
                  <span className="h-px flex-1 border-b border-dashed border-cream/25" aria-hidden />
                  <Link
                    href={ROUTES.contact}
                    aria-label="ابدأ مشروعك الآن"
                    title="ابدأ مشروعك الآن"
                    className="sabq-specular grid h-11 w-11 shrink-0 place-items-center rounded-full border border-cream/30 bg-deep/90 text-cream transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-110 hover:border-lime hover:bg-lime hover:text-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime focus-visible:ring-offset-2 focus-visible:ring-offset-deep"
                  >
                    <ArrowLeft className="size-4" aria-hidden />
                  </Link>
                  <span className="h-px flex-1 border-b border-dashed border-cream/25" aria-hidden />
                </div>
              </Reveal>

              <Reveal immediate variant="fade-up" delay={180}>
                <div className="grid grid-cols-3 gap-2.5">
                  {heroHighlights.map((item) => (
                    <div
                      key={item.value}
                      className="sabq-specular-card group rounded-xl border border-cream/15 bg-deep/60 p-3 text-center transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:border-lime/45"
                    >
                      <item.icon className="mx-auto size-4 text-lime transition-transform duration-300 group-hover:scale-110" aria-hidden />
                      <p className="mt-1.5 text-xs font-semibold text-cream">{item.value}</p>
                      <p className="mt-0.5 text-[11px] text-sage">{item.label}</p>
                    </div>
                  ))}
                </div>
              </Reveal>
            </div>

            <Reveal variant="fade-up" delay={160} className="pt-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1" role="tablist" aria-label="شرائح العرض">
                  {heroSlides.map((slide, idx) => (
                    <button
                      key={slide.id}
                      type="button"
                      role="tab"
                      aria-selected={idx === activeIndex}
                      aria-label={slide.fullLabel}
                      onClick={() => setActiveIndex(idx)}
                      className="inline-flex min-h-6 min-w-6 cursor-pointer items-center justify-center p-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime"
                    >
                      <span
                        className={cn(
                          "block h-2 rounded-full transition-all duration-240 ease-[cubic-bezier(0.22,1,0.36,1)]",
                          idx === activeIndex ? "w-5 bg-lime" : "w-2 bg-cream/35 hover:bg-cream/65",
                        )}
                      />
                    </button>
                  ))}
                </div>
                <p className="text-xs font-medium text-sage">
                  <span className="text-lg font-semibold text-cream">
                    {["١", "٢", "٣"][activeIndex] ?? activeIndex + 1}
                  </span>{" "}
                  / {["١", "٢", "٣"][heroSlides.length - 1] ?? heroSlides.length}
                </p>
              </div>
            </Reveal>
          </div>

          <Reveal variant="fade-scale" delay={100} className="lg:col-span-7">
            <HeroVisualStage
              activeIndex={activeIndex}
              onSelect={setActiveIndex}
              onPrev={handlePrev}
              onNext={handleNext}
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
