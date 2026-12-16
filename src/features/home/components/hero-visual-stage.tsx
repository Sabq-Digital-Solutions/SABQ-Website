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
} from "lucide-react";
import heroMainImg from "@/assets/home/hero-main.png";
import heroTabCustomImg from "@/assets/home/hero-tab-custom.png";
import heroTabIdentityImg from "@/assets/home/hero-tab-identity.png";
import heroTabOpsImg from "@/assets/home/hero-tab-ops.png";
import { heroFeaturePills, heroSlides } from "@/content/site";
import { cn } from "@/shared/lib/utils";

const pillIcons = [MessageSquare, Headphones, CheckCircle2, TrendingUp] as const;
const slideThumbs = [heroTabCustomImg, heroTabIdentityImg, heroTabOpsImg] as const;
const slideIcons = [Layers, PenTool, Settings2] as const;

export function HeroVisualStage({
  activeIndex,
  onSelect,
  onPrev,
  onNext,
}: {
  activeIndex: number;
  onSelect: (index: number) => void;
  onPrev: () => void;
  onNext: () => void;
}) {
  return (
    <div className="relative lg:col-span-7">
      <div className="sabq-specular-card relative overflow-hidden rounded-xl border border-lime/30 bg-deep shadow-card sm:min-h-112 lg:min-h-116">
        <Image
          src={heroMainImg}
          alt="استوديو سَبْق لتطوير البرمجيات والهوية الرقمية"
          fill
          priority
          fetchPriority="high"
          quality={60}
          placeholder="blur"
          sizes="(min-width: 1024px) 58vw, calc(100vw - 2rem)"
          className="object-cover"
        />
        <div className="bg-sabq-hero-vignette pointer-events-none absolute inset-0" aria-hidden />

        <div className="relative flex min-h-96 flex-col justify-end gap-8 p-6 sm:min-h-112 lg:min-h-116">
          {/* Bottom-left (end in RTL) 2x2 dark feature pills */}
          <div className="flex flex-col items-end justify-end pb-14 sm:pb-6">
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
      <div className="relative z-10 -mt-12 ms-0 me-auto w-full max-w-92 rounded-2xl border border-lime/25 bg-deep/95 px-6 py-2.5 shadow-soft sm:-mt-16">
        <button
          type="button"
          onClick={onPrev}
          aria-label="الشريحة السابقة"
          className="sabq-specular absolute -inset-s-4 top-1/2 z-20 grid size-8 -translate-y-1/2 cursor-pointer place-items-center rounded-full border border-lime/40 bg-deep text-cream shadow-card transition-all duration-200 hover:scale-110 hover:border-lime hover:bg-lime hover:text-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime"
        >
          <ChevronRight className="size-4" aria-hidden />
        </button>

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
                  "sabq-specular group flex cursor-pointer flex-col overflow-hidden rounded-md border bg-charcoal-card text-center transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime",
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
                    quality={60}
                    sizes="110px"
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

        <button
          type="button"
          onClick={onNext}
          aria-label="الشريحة التالية"
          className="sabq-specular absolute -inset-e-4 top-1/2 z-20 grid size-8 -translate-y-1/2 cursor-pointer place-items-center rounded-full border border-lime/40 bg-deep text-cream shadow-card transition-all duration-200 hover:scale-110 hover:border-lime hover:bg-lime hover:text-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime"
        >
          <ChevronLeft className="size-4" aria-hidden />
        </button>
      </div>
    </div>
  );
}
