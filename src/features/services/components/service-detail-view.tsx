"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowLeft, CheckCircle2, ChevronDown } from "lucide-react";
import calligraphyPattern from "@/assets/hero-calligraphy-figma.png";
import type { ServiceDetailConfig } from "@/features/services/lib/service-details";
import { services } from "@/content/site";
import { ROUTES } from "@/routes";
import { Button } from "@/shared/ui/button";
import { cn } from "@/shared/lib/utils";

export function ServiceDetailView({ detail }: { detail: ServiceDetailConfig }) {
  const [activeCapIndex, setActiveCapIndex] = useState(0);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const activeCap = detail.capabilities[activeCapIndex] ?? detail.capabilities[0];
  const related = services.filter((s) => s.slug !== detail.slug).slice(0, 3);

  return (
    <>
      {/* Hero */}
      <section className="bg-sabq-hero relative overflow-hidden border-b border-forest/40 text-cream">
        <Image
          src={calligraphyPattern}
          alt=""
          fill
          sizes="100vw"
          className="pointer-events-none object-cover opacity-3"
        />

        <div className="container-sabq relative py-8 md:py-10">
          <nav aria-label="مسار التنقل" className="mb-4 flex items-center gap-2 text-xs text-cream/75">
            <Link href={ROUTES.home} className="hover:text-lime">
              الرئيسية
            </Link>
            <span>/</span>
            <Link href={ROUTES.services} className="hover:text-lime">
              الخدمات
            </Link>
            <span>/</span>
            <span className="font-medium text-lime">{detail.badge}</span>
          </nav>

          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-6">
              <span className="inline-flex items-center rounded-full border border-cream/20 bg-charcoal/40 px-4 py-1 text-xs font-medium text-cream/85">
                {detail.badge}
              </span>
              <h1 className="type-display-xl text-cream">{detail.heroTitle}</h1>
              <p className="max-w-xl text-lg leading-7.5 text-cream/85">{detail.heroLead}</p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Button asChild variant="lime" size="xl">
                  <Link href={ROUTES.contact}>
                    <span>ناقش مشروعك معنا</span>
                    <ArrowLeft className="size-4" aria-hidden />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="xl" className="border-cream/25 bg-charcoal/40 text-cream hover:bg-charcoal/70 hover:text-cream">
                  <Link href={ROUTES.services}>استكشف خدماتنا</Link>
                </Button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-xl border border-lime/25 bg-charcoal/80 p-4 shadow-card">
                <div className="sabq-specular-card relative aspect-video w-full overflow-hidden rounded-lg">
                  <Image
                    src={detail.image}
                    alt={detail.badge}
                    fill
                    priority
                    fetchPriority="high"
                    placeholder="blur"
                    sizes="(min-width: 1024px) 48vw, 100vw"
                    className="object-cover"
                  />
                </div>
                <div className="mt-3 flex items-center justify-between border-b border-sage/20 pb-2.5">
                  <span className="text-sm font-medium text-cream">{detail.previewTitle}</span>
                  <span className="text-xs font-medium text-lime">{detail.previewTag}</span>
                </div>
                <ul className="mt-2.5 space-y-1.5">
                  {detail.previewRows.map((row) => (
                    <li
                      key={row.label}
                      className="flex items-center justify-between rounded-md border border-cream/10 bg-deep/60 px-3 py-1.5 text-xs"
                    >
                      <span className="flex items-center gap-2 text-cream/90">
                        <CheckCircle2 className="size-3.5 text-lime" aria-hidden />
                        <span>{row.label}</span>
                      </span>
                      <span className="text-lime">{row.status}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Challenges */}
      <section className="border-b border-border bg-(--surface-white) py-16 md:py-24">
        <div className="container-sabq grid items-center gap-10 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-6">
            <p className="text-xs font-medium tracking-[0.4px] text-muted-foreground dark:text-sage">
              {detail.challengeEyebrow}
            </p>
            <h2 className="type-headline-lg text-foreground">{detail.challengeTitle}</h2>
            <p className="text-lg leading-7.5 text-muted-foreground">{detail.challengeLead}</p>
          </div>

          <div className="rounded-xl border border-border bg-background p-7 dark:bg-card lg:col-span-6">
            <div className="flex items-center justify-between border-b border-border pb-3">
              <p className="text-sm font-medium text-foreground">{detail.painPointsTitle}</p>
              <span className="text-xs font-medium text-destructive">نقاط التعثر</span>
            </div>
            <ul className="mt-4 space-y-3 text-sm leading-6 text-muted-foreground">
              {detail.painPoints.map((point, idx) => (
                <li key={point} className="flex items-start gap-3">
                  <span className="font-medium text-foreground">{["١", "٢", "٣"][idx] ?? idx + 1}.</span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Solution Steps */}
      <section className="bg-background py-16 md:py-24">
        <div className="container-sabq space-y-10">
          <div>
            <p className="text-xs font-medium tracking-[0.4px] text-muted-foreground dark:text-sage">
              ٢ / حل سَبْق
            </p>
            <h2 className="type-headline-lg mt-2 text-foreground">{detail.solutionTitle}</h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {detail.solutionSteps.map((item, idx) => {
              const isDark = idx === detail.solutionSteps.length - 1;
              return (
                <article
                  key={item.step}
                  className={cn(
                    "rounded-xl border p-7",
                    isDark
                      ? "border-lime/25 bg-deep text-cream dark:bg-card"
                      : "border-border bg-card text-foreground",
                  )}
                >
                  <p className={cn("text-xs font-medium", isDark ? "text-lime" : "text-muted-foreground dark:text-sage")}>
                    {item.step}
                  </p>
                  <h3 className={cn("mt-3 text-xl font-medium", isDark ? "text-cream" : "text-foreground")}>
                    {item.title}
                  </h3>
                  <p className={cn("mt-2 text-sm leading-6", isDark ? "text-cream/85" : "text-muted-foreground")}>
                    {item.body}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section className="border-y border-border bg-(--surface-white) py-16 md:py-24">
        <div className="container-sabq space-y-10">
          <div>
            <p className="text-xs font-medium tracking-[0.4px] text-muted-foreground dark:text-sage">
              ٣ / القدرات الرئيسية
            </p>
            <h2 className="type-headline-lg mt-2 text-foreground">{detail.capabilitiesTitle}</h2>
          </div>

          <div className="grid items-start gap-8 lg:grid-cols-12">
            <div className="flex flex-col gap-2.5 lg:col-span-5">
              {detail.capabilities.map((cap, idx) => {
                const selected = idx === activeCapIndex;
                return (
                  <button
                    key={cap.title}
                    type="button"
                    onClick={() => setActiveCapIndex(idx)}
                    className={cn(
                      "cursor-pointer rounded-[10px] border p-4 text-start text-base font-medium transition-colors",
                      selected
                        ? "border-deep bg-deep text-white dark:border-primary dark:bg-primary dark:text-primary-foreground"
                        : "border-border bg-background text-foreground hover:border-outline dark:bg-card",
                    )}
                  >
                    {cap.title}
                  </button>
                );
              })}
            </div>

            {activeCap && (
              <div className="rounded-xl border border-border bg-background p-8 dark:bg-card lg:col-span-7">
                <p className="text-xs font-medium text-muted-foreground dark:text-sage">{detail.badge}</p>
                <h3 className="type-headline-sm mt-2 text-foreground">{activeCap.title}</h3>
                <p className="mt-3 text-base leading-7 text-muted-foreground">{activeCap.body}</p>
                <div className="mt-6 rounded-md border border-border bg-(--surface-white) px-4 py-3 text-sm text-foreground dark:bg-surface-elevated">
                  {activeCap.note}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="bg-background py-16 md:py-24">
        <div className="container-sabq space-y-10">
          <div>
            <p className="text-xs font-medium tracking-[0.4px] text-muted-foreground dark:text-sage">
              ٤ / كيف نعمل
            </p>
            <h2 className="type-headline-lg mt-2 text-foreground">خطوات العمل معك من الفكرة للتشغيل</h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {detail.processSteps.map((step, idx) => {
              const isLast = idx === detail.processSteps.length - 1;
              return (
                <div
                  key={step.num}
                  className={cn(
                    "rounded-xl border p-6",
                    isLast
                      ? "border-lime bg-lime text-deep"
                      : "border-border bg-card text-foreground",
                  )}
                >
                  <span className={cn("text-xs font-medium", isLast ? "text-deep/80" : "text-muted-foreground dark:text-sage")}>
                    {step.num}
                  </span>
                  <h3 className="mt-2 text-lg font-medium">{step.title}</h3>
                  <p className={cn("mt-1.5 text-sm leading-5.5", isLast ? "text-deep/90" : "text-muted-foreground")}>
                    {step.body}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Related Services */}
      <section className="border-t border-border bg-(--surface-white) py-16">
        <div className="container-sabq space-y-8">
          <div className="flex items-center justify-between">
            <h2 className="type-headline-md text-foreground">خدمات ذات صلة</h2>
            <Link href={ROUTES.services} className="text-sm font-medium text-sabq hover:underline dark:text-lime">
              عرض جميع الخدمات
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {related.map((s) => (
              <Link
                key={s.slug}
                href={`/services/${s.slug}`}
                className="rounded-xl border border-border bg-background p-6 transition-colors hover:border-outline dark:bg-card"
              >
                <p className="text-xs font-medium text-muted-foreground dark:text-sage">{s.stageBadge}</p>
                <h3 className="mt-2 text-lg font-medium text-foreground">{s.title}</h3>
                <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">{s.short}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="bg-background py-16 md:py-20">
        <div className="container-sabq max-w-3xl space-y-6">
          <div className="text-center">
            <p className="text-xs font-medium tracking-[0.4px] text-muted-foreground dark:text-sage">
              ٦ / الأسئلة الشائعة
            </p>
            <h2 className="type-headline-lg mt-2 text-foreground">الأسئلة الشائعة</h2>
          </div>

          <div className="space-y-3">
            {detail.faqs.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div key={faq.q} className="rounded-xl border border-border bg-card">
                  <button
                    type="button"
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 p-5 text-start font-medium text-foreground"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      className={cn("size-4 shrink-0 transition-transform", isOpen && "rotate-180")}
                      aria-hidden
                    />
                  </button>
                  {isOpen && <p className="px-5 pb-5 text-sm leading-6 text-muted-foreground">{faq.a}</p>}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="bg-background pb-20">
        <div className="container-sabq">
          <div className="bg-sabq-about-cta flex flex-col justify-between gap-8 rounded-xl border border-forest/40 p-8 text-cream shadow-soft md:flex-row md:items-center md:p-12">
            <div className="space-y-2">
              <p className="text-xs font-medium tracking-[0.4px] text-lime">٧ / جاهز للبدء</p>
              <h2 className="type-display-lg text-cream">جاهز تطوّر طريقة شغلك؟</h2>
              <p className="text-lg leading-7.5 text-cream/85">
                شاركنا احتياجك، ونساعدك تحدد الحل الأنسب.
              </p>
            </div>
            <Button asChild variant="lime" size="xl" className="shrink-0">
              <Link href={ROUTES.contact}>
                <span>ابدأ مشروعك</span>
                <ArrowLeft className="size-4" aria-hidden />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
