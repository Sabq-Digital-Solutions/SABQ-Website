"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowLeft } from "lucide-react";
import workFeaturedDashboardImg from "@/assets/work/work-featured-dashboard.png";
import { cn } from "@/shared/lib/utils";
import { Reveal } from "@/shared/components/reveal";

const modules = [
  { code: "الوحدة ١", title: "إدارة الطلبات" },
  { code: "الوحدة ٢", title: "التقويم التحريري" },
  { code: "الوحدة ٣", title: "تقارير الأداء" },
] as const;

export function WorkFeaturedShowcase() {
  const [activeIndex, setActiveIndex] = useState(2);

  return (
    <section className="border-b border-border bg-(--surface-white) py-16 md:py-24">
      <div className="container-sabq space-y-8">
        <Reveal variant="fade-up" className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-medium tracking-[0.4px] text-muted-foreground dark:text-sage">١ / نموذج منتج مميز</p>
            <h2 className="type-headline-lg mt-2 text-foreground">نموذج بارز: منصة إدارة العمليات الموحدة</h2>
          </div>
          <span className="rounded-full bg-lime-soft px-4 py-1.5 text-sm font-medium text-deep dark:border dark:border-lime/25 dark:bg-surface-elevated dark:text-lime">
            نموذج تفاعلي للمنتج
          </span>
        </Reveal>

        <div className="grid items-center gap-8 lg:grid-cols-12">
          <Reveal variant="fade-up" className="space-y-4 lg:col-span-5">
            <p className="text-xs font-medium tracking-[0.4px] text-muted-foreground dark:text-sage">منصات إدارة الأعمال</p>
            <h3 className="type-headline-md text-foreground">نظام مركزي لإدارة المحتوى والعملاء والفريق</h3>
            <p className="text-lg leading-7.5 text-muted-foreground">
              نموذج تفاعلي يوضح كيف تجمع منصات سَبْق بين دورة النشر، متابعة طلبات العملاء، وصلاحيات
              الفريق في واجهة عربية واحدة واضحة.
            </p>
            <div className="pt-2">
              <Link
                href="/services/business-platforms"
                className="inline-flex items-center gap-2 rounded-[10px] bg-sabq px-7 py-3.5 text-sm font-medium text-white transition-colors hover:bg-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring dark:bg-primary dark:text-primary-foreground"
              >
                <span>استكشف المشروع</span>
                <ArrowLeft className="size-4" aria-hidden />
              </Link>
            </div>
          </Reveal>

          <Reveal variant="fade-scale" delay={120} className="space-y-4 rounded-xl border border-border bg-background p-4 dark:bg-card lg:col-span-7">
            <div key={activeIndex} className="sabq-specular-card animate-sabq-panel group relative aspect-video w-full overflow-hidden rounded-[10px] border border-border">
              <Image
                src={workFeaturedDashboardImg}
                alt="نموذج لوحة تحكم منصة إدارة الأعمال والمحتوى"
                fill
                placeholder="blur"
                quality={75}
                sizes="(min-width: 1024px) 58vw, 100vw"
                className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
              />
            </div>

            <div className="grid grid-cols-3 gap-2">
              {modules.map((mod, idx) => {
                const selected = idx === activeIndex;
                return (
                  <button
                    key={mod.code}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className={cn(
                      "cursor-pointer rounded-[10px] border p-3 text-start transition-colors",
                      selected
                        ? "border-forest bg-deep text-cream dark:border-primary dark:bg-primary dark:text-primary-foreground"
                        : "border-border bg-(--surface-white) text-foreground hover:border-outline dark:bg-surface-elevated",
                    )}
                  >
                    <span className={cn("block text-xs font-medium", selected ? "text-lime dark:text-primary-foreground/80" : "text-muted-foreground dark:text-sage")}>{mod.code}</span>
                    <span className="mt-0.5 block text-sm font-medium">{mod.title}</span>
                  </button>
                );
              })}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
