import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import aboutVisualImg from "@/assets/home/about-visual.png";
import { aboutApproachPillars } from "@/content/site";
import { ROUTES } from "@/routes";
import { Reveal } from "@/shared/components/reveal";

export function AboutPreview() {
  return (
    <section className="border-b border-border bg-(--surface-white) py-16 md:py-24">
      <div className="container-sabq grid items-center gap-12 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-7">
          <Reveal variant="fade-up">
            <div className="inline-flex items-center rounded-full border border-forest/20 bg-lime-soft px-4 py-1 text-xs font-medium tracking-[0.4px] text-deep dark:border-lime/25 dark:bg-surface-elevated dark:text-lime">
              ١ / عن سَبْق
            </div>

            <h2 className="type-display-lg text-foreground">لا نبدأ بالبرمجة؛ نبدأ بفهم عملك.</h2>

            <p className="max-w-2xl text-lg leading-7.5 text-muted-foreground">
              سَبْق شركة للحلول الرقمية وتطوير البرمجيات. نصمم ونطوّر حلولًا مخصصة ومنتجات برمجية جاهزة
              تساعد الشركات والمشروعات على تنظيم عملياتها، وتسهيل إدارة أعمالها، وتقديم تجربة أفضل
              لعملائها.
            </p>
          </Reveal>

          <div className="grid gap-3 pt-2 sm:grid-cols-3">
            {aboutApproachPillars.map((pillar, i) => (
              <Reveal key={pillar.step} variant="fade-up" delay={i * 80}>
                <div className="rounded-md border border-border bg-surface-secondary p-4 h-full">
                  <p className="text-xs font-medium tracking-[0.4px] text-muted-foreground">
                    {pillar.step}
                  </p>
                  <h3 className="mt-1.5 text-lg font-medium leading-7 text-foreground">{pillar.title}</h3>
                  <p className="mt-1 text-sm leading-5.5 text-muted-foreground">{pillar.body}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal variant="fade-up" delay={240} className="pt-2">
            <Link
              href={ROUTES.about}
              className="inline-flex items-center gap-2 rounded-[10px] border border-border bg-card px-5 py-2.5 text-sm font-medium text-foreground transition-colors duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-outline hover:bg-surface-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <span>اكتشف قصة سَبْق وفلسفتنا</span>
              <ArrowLeft className="size-4" aria-hidden />
            </Link>
          </Reveal>
        </div>

        <Reveal variant="fade-scale" delay={100} className="lg:col-span-5">
          <div className="relative overflow-hidden rounded-xl border border-border bg-deep shadow-card">
            <div className="relative aspect-4/3 w-full overflow-hidden">
              <Image
                src={aboutVisualImg}
                alt="تخطيط معماري قبل كتابة الكود — استوديو سَبْق"
                fill
                placeholder="blur"
                quality={75}
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-105"
              />
              <div
                className="pointer-events-none absolute inset-0 bg-linear-to-t from-charcoal/90 via-deep/30 to-transparent"
                aria-hidden
              />
              <div className="absolute inset-x-0 bottom-0 flex items-center justify-between px-6 py-4">
                <span className="text-sm font-medium leading-5.5 text-cream">
                  تخطيط معماري قبل كتابة الكود
                </span>
                <span className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.4px] text-lime">
                  <span className="h-2 w-2 rounded-full bg-lime" aria-hidden />
                  استوديو سَبْق
                </span>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
