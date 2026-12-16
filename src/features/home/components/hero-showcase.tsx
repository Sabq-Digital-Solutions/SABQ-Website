"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowLeft, ShieldCheck, Sparkles } from "lucide-react";
import calligraphyPattern from "@/assets/hero-calligraphy-figma.png";
import { HeroVisualStage } from "@/features/home/components/hero-visual-stage";
import { heroSlides } from "@/content/site";
import { ROUTES } from "@/routes";
import { cn } from "@/shared/lib/utils";
import { Reveal } from "@/shared/components/reveal";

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
    <section className="bg-sabq-hero relative overflow-hidden border-b border-forest/40 text-cream">
      <Image
        src={calligraphyPattern}
        alt=""
        fill
        quality={50}
        sizes="100vw"
        className="pointer-events-none object-cover opacity-3"
      />

      <div className="container-sabq relative py-12 md:py-16">
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="flex flex-col justify-between gap-10 lg:col-span-5 lg:min-h-145">
            <div className="space-y-6">
              <Reveal variant="fade-up">
                <p className="inline-flex items-center gap-2 text-sm leading-5.5 text-cream/85">
                  <ShieldCheck className="size-4 shrink-0 text-lime" aria-hidden />
                  <span>أنظمة موثوقة. في أي وقت ومن أي مكان.</span>
                </p>

                <h1
                  key={`title-${current.id}`}
                  className="type-display-xl animate-sabq-panel whitespace-pre-line text-cream lg:min-h-56 lg:text-[3.25rem] lg:leading-16 xl:text-[3.75rem] xl:leading-18"
                >
                  {current.headlineTop}
                  <br />
                  <span className="text-lime">{current.headlineHighlight}</span>
                </h1>
              </Reveal>

              <Reveal variant="fade-up" delay={80}>
                <div className="flex items-center gap-4">
                  <div className="flex -space-x-2.5 space-x-reverse" aria-hidden>
                    <span className="grid h-9 w-9 place-items-center rounded-full border-2 border-deep bg-forest text-xs font-medium text-cream">م</span>
                    <span className="grid h-9 w-9 place-items-center rounded-full border-2 border-deep bg-sage text-xs font-semibold text-deep">س</span>
                    <span className="grid h-9 w-9 place-items-center rounded-full border-2 border-deep bg-sabq text-xs font-medium text-cream">ع</span>
                    <span className="grid h-9 w-9 place-items-center rounded-full border-2 border-deep bg-lime text-xs font-bold tabular-nums text-deep">+٤٠</span>
                  </div>
                  <span className="text-sm leading-5.5 text-cream/85">عميل وشريك نجاح</span>
                </div>
              </Reveal>

              <Reveal variant="fade-up" delay={120}>
                <div className="flex items-center gap-3 pt-2">
                  <span className="h-px flex-1 border-b border-dashed border-cream/25" aria-hidden />
                  <Link
                    href={ROUTES.contact}
                    aria-label="ابدأ مشروعك الآن"
                    title="ابدأ مشروعك الآن"
                    className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-cream/30 bg-deep/90 text-cream transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-110 hover:border-lime hover:bg-lime hover:text-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime focus-visible:ring-offset-2 focus-visible:ring-offset-deep"
                  >
                    <ArrowLeft className="size-4" aria-hidden />
                  </Link>
                  <span className="h-px flex-1 border-b border-dashed border-cream/25" aria-hidden />
                </div>
              </Reveal>
            </div>

            <Reveal variant="fade-up" delay={160} className="space-y-6 pt-2">
              <div className="max-w-sm space-y-2.5">
                <div className="flex items-center gap-2.5">
                  <span className="grid h-7 w-7 place-items-center rounded-[10px] border border-lime/40 bg-deep text-lime">
                    <Sparkles className="size-3.5" aria-hidden />
                  </span>
                  <span className="eyebrow text-sage">ليه تختار سَبْق ؟</span>
                </div>
                <p key={`why-${current.id}`} className="animate-sabq-panel text-sm leading-5.5 text-cream/85">
                  {current.whyBody}
                </p>
              </div>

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
              current={current}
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
