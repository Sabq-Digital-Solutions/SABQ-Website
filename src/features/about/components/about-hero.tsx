import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Sparkles } from "lucide-react";
import aboutHeroBgImg from "@/assets/about/about-hero-bg.png";
import { ROUTES } from "@/routes";
import { Reveal } from "@/shared/components/reveal";

export function AboutHero() {
  return (
    <section className="relative overflow-hidden border-b border-forest/40 bg-charcoal text-cream">
      <Image
        src={aboutHeroBgImg}
        alt=""
        fill
        priority
        fetchPriority="high"
        placeholder="blur"
        sizes="100vw"
        quality={75}
        className="pointer-events-none object-cover opacity-70"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-linear-to-l from-charcoal/90 via-charcoal/15 to-charcoal/70"
        aria-hidden
      />

      <div className="container-sabq relative flex flex-col justify-between gap-10 py-10 md:py-12">
        <div className="grid items-end gap-10 lg:grid-cols-12">
          <Reveal immediate variant="fade-up" className="lg:col-span-7">
            <h1 className="type-display-xl text-cream">
              لا نبدأ بالبرمجة؛
              <br />
              نبدأ بفهم
              <br />
              <span className="text-lime">عملك.</span>
            </h1>
          </Reveal>

          <Reveal immediate variant="fade-up" delay={120} className="space-y-6 lg:col-span-5">
            <p className="max-w-xl text-lg leading-7.5 text-cream/90">
              سَبْق شركة للحلول الرقمية وتطوير البرمجيات. نصمم ونطوّر حلولًا برمجية مخصصة وأنظمة رقمية
              متكاملة تساعد الشركات والمشروعات على تنظيم عملياتها، وتسهيل إدارة أعمالها، وتقديم
              تجربة أفضل لعملائها.
            </p>
            <span className="block h-0.5 w-10 rounded-full bg-lime" aria-hidden />
          </Reveal>
        </div>

        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <Reveal immediate variant="fade-up" delay={80}>
            <span className="inline-flex items-center gap-2 rounded-full border border-cream/25 bg-charcoal/60 px-4 py-1.5 text-xs font-medium tracking-[0.4px] text-cream">
              <span className="h-2 w-2 rounded-full bg-lime" aria-hidden />
              <span>عن سَبْق · من نحن</span>
            </span>
          </Reveal>

          <div className="grid w-full gap-4 sm:grid-cols-2 md:max-w-119">
            <Reveal variant="fade-up" delay={120}>
              <Link
                href="#what-we-do"
                className="sabq-specular-card group flex min-h-34 flex-col justify-between rounded-xl bg-lime p-5 text-deep shadow-soft transition-colors duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-lime-bright focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime focus-visible:ring-offset-2 focus-visible:ring-offset-charcoal"
              >
                <div className="flex items-center justify-between">
                  <span className="text-lg font-medium leading-7">ماذا نبني؟</span>
                  <ArrowLeft
                    className="size-4 transition-transform duration-150 group-hover:-translate-x-1"
                    aria-hidden
                  />
                </div>
                <p className="text-sm leading-5.5 text-deep/90">حلول رقمية تسبق السوق بخطوة.</p>
              </Link>
            </Reveal>

            <Reveal variant="fade-up" delay={180}>
              <div className="sabq-specular-card flex min-h-34 flex-col justify-between rounded-xl border border-mist bg-surface-elevated p-5 text-deep shadow-soft dark:bg-cream">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-medium tracking-[0.4px] text-forest">منهجية البناء</p>
                  <Sparkles className="size-4 text-forest" aria-hidden />
                </div>
                <p className="type-display-lg text-deep">١ → ٣</p>
                <p className="text-sm leading-5.5 text-forest">فهم · هندسة · أسبقية</p>
              </div>
            </Reveal>
          </div>
        </div>

        <Link href={ROUTES.services} className="sr-only">
          استكشف خدمات سَبْق
        </Link>
      </div>
    </section>
  );
}
