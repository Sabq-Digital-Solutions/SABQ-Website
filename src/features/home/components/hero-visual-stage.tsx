import Image from "next/image";
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Headphones,
  Layers,
  MessageSquare,
  PenTool,
  Settings2,
  TrendingUp,
  Zap,
} from "lucide-react";
import heroMainImg from "@/assets/home/hero-main.png";
import heroTabCustomImg from "@/assets/home/hero-tab-custom.png";
import heroTabIdentityImg from "@/assets/home/hero-tab-identity.png";
import heroTabOpsImg from "@/assets/home/hero-tab-ops.png";
import { heroFeaturePills, heroSlides, type HeroSlide } from "@/content/site";
import { cn } from "@/shared/lib/utils";

const pillIcons = [MessageSquare, Headphones, CheckCircle2, TrendingUp] as const;
const slideThumbs = [heroTabCustomImg, heroTabIdentityImg, heroTabOpsImg] as const;
const slideIcons = [Layers, PenTool, Settings2] as const;

export function HeroVisualStage({
  activeIndex,
  current,
  onSelect,
  onPrev,
  onNext,
}: {
  activeIndex: number;
  current: HeroSlide;
  onSelect: (index: number) => void;
  onPrev: () => void;
  onNext: () => void;
}) {
  return (
    <div className="relative lg:col-span-7">
      <div className="relative overflow-hidden rounded-xl border border-lime/30 bg-deep shadow-card sm:min-h-135">
        <Image
          src={heroMainImg}
          alt="استوديو سَبْق لتطوير البرمجيات والهوية الرقمية"
          fill
          priority
          fetchPriority="high"
          placeholder="blur"
          sizes="(min-width: 1024px) 58vw, 100vw"
          className="object-cover"
        />
        <div className="bg-sabq-hero-vignette pointer-events-none absolute inset-0" aria-hidden />

        <div className="relative flex min-h-105 flex-col justify-between gap-10 p-6 sm:min-h-135">
          {/* Top-right (start in RTL) floating white spec pill */}
          <div className="flex items-center justify-start">
            <div
              key={current.id}
              className="animate-sabq-float inline-flex items-center gap-2 rounded-full border border-mist bg-surface-elevated px-4 py-2 text-sm font-medium text-deep shadow-card dark:bg-cream"
            >
              <Zap className="size-4 text-sabq" aria-hidden />
              <span className="animate-sabq-panel">{current.specBadge}</span>
            </div>
          </div>

          {/* Bottom-left (end in RTL) 2x2 dark feature pills */}
          <div className="flex flex-col items-end justify-end pb-16 sm:pb-6">
            <div className="grid w-full max-w-72 grid-cols-1 gap-1.5 sm:grid-cols-2">
              {heroFeaturePills.map((label, idx) => {
                const Icon = pillIcons[idx % pillIcons.length] ?? CheckCircle2;
                return (
                  <div
                    key={label}
                    className="flex min-w-0 items-center gap-1.5 rounded-full border border-cream/20 bg-charcoal/85 px-2.5 py-1.5 text-xs font-medium leading-4.5 text-cream transition-all duration-300 hover:-translate-y-0.5 hover:border-lime/50"
                  >
                    <Icon className="size-3.5 shrink-0 text-lime" aria-hidden />
                    <span className="truncate">{label}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Overlapping 3-card strip aligned to the inner edge (start in RTL) */}
      <div className="relative z-10 -mt-14 ms-0 me-auto w-full max-w-85 rounded-2xl border border-lime/25 bg-deep/95 p-2.5 shadow-soft sm:-mt-20">
        <div className="grid grid-cols-3 gap-2">
          {heroSlides.map((slide, idx) => {
            const selected = idx === activeIndex;
            const thumb = slideThumbs[idx % slideThumbs.length] ?? heroTabCustomImg;
            const SlideIcon = slideIcons[idx % slideIcons.length] ?? Layers;
            return (
              <button
                key={slide.id}
                type="button"
                onClick={() => onSelect(idx)}
                className={cn(
                  "group flex cursor-pointer flex-col overflow-hidden rounded-md border bg-charcoal-card text-center transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime",
                  selected
                    ? "border-lime bg-charcoal text-lime shadow-card"
                    : "border-cream/15 text-cream hover:border-cream/35",
                )}
              >
                <div className="relative h-14 w-full overflow-hidden">
                  <Image
                    src={thumb}
                    alt=""
                    fill
                    sizes="120px"
                    className="object-cover transition-transform duration-240 group-hover:scale-105"
                  />
                </div>
                <span className="flex items-center justify-center gap-1 px-1.5 py-2 text-xs font-medium">
                  <SlideIcon
                    className={cn("size-3 shrink-0", selected ? "text-lime" : "text-sage")}
                    aria-hidden
                  />
                  <span className="truncate">{slide.shortLabel}</span>
                </span>
              </button>
            );
          })}
        </div>

        <div className="mt-2.5 flex items-center justify-end gap-1.5 px-1">
          <button
            type="button"
            onClick={onPrev}
            aria-label="الشريحة السابقة"
            className="grid h-7 w-7 cursor-pointer place-items-center rounded-full border border-cream/20 bg-charcoal-card text-cream transition-colors duration-150 hover:border-lime hover:text-lime focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime"
          >
            <ChevronRight className="size-3.5" aria-hidden />
          </button>
          <button
            type="button"
            onClick={onNext}
            aria-label="الشريحة التالية"
            className="grid h-7 w-7 cursor-pointer place-items-center rounded-full border border-cream/20 bg-charcoal-card text-cream transition-colors duration-150 hover:border-lime hover:text-lime focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime"
          >
            <ChevronLeft className="size-3.5" aria-hidden />
          </button>
        </div>
      </div>
    </div>
  );
}
