import Link from "next/link";
import { ArrowLeft, CheckCircle2, Layers, Sparkles } from "lucide-react";
import { ROUTES } from "@/routes";
import { Reveal } from "@/shared/components/reveal";

export function DecisionModel() {
  return (
    <section className="bg-(--surface-white) py-16 md:py-24">
      <div className="container-sabq">
        <Reveal variant="fade-up">
          <p className="text-xs font-medium tracking-[0.4px] text-muted-foreground dark:text-sage">
            ٣ / مقارنة الحلول
          </p>
          <h2 className="type-headline-lg mt-2 text-foreground">حلول قطاعية أم تطوير مخصص؟</h2>
        </Reveal>

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          <Reveal variant="slide-start" delay={100} as="article" className="sabq-specular-card flex flex-col justify-between gap-8 rounded-xl border border-border bg-surface-secondary p-8 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:shadow-card dark:bg-card lg:col-span-5">
            <div>
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center rounded-md bg-mist px-2.5 py-1 text-xs font-medium text-deep dark:bg-surface-elevated dark:text-lime">
                  أنظمة قطاعية
                </span>
                <Layers className="size-5 text-forest dark:text-sage" aria-hidden />
              </div>
              <h3 className="type-headline-sm mt-4 text-foreground">الأنظمة القطاعية المتكاملة</h3>
              <p className="mt-3 text-base leading-6.5 text-muted-foreground">
                أنظمة مجربة للعيادات والمراكز التعليمية ومنصات الأعمال، نهيئها بهويتك ونربطها باحتياجاتك الأساسية.
              </p>

              <ul className="mt-6 space-y-3 border-t border-border pt-6 text-sm leading-5.5 text-foreground">
                {[
                  "بنية مجربة تقلص وقت التنفيذ",
                  "تخصيص الواجهات والصلاحيات لهويتك",
                  "مثالي للعيادات والأكاديميات ومنصات الأعمال",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2.5">
                    <CheckCircle2 className="size-4 shrink-0 text-forest dark:text-lime" aria-hidden />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <Link
                href={`${ROUTES.services}#service-categories`}
                className="inline-flex items-center gap-2 text-sm font-medium text-sabq transition-colors duration-150 hover:text-forest focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring dark:text-lime"
              >
                <span>استكشف الأنظمة القطاعية</span>
                <ArrowLeft className="size-4" aria-hidden />
              </Link>
            </div>
          </Reveal>

          <Reveal variant="slide-end" delay={200} as="article" className="sabq-specular-card bg-sabq-decision flex flex-col justify-between gap-8 rounded-xl border border-forest/50 p-8 text-cream shadow-soft transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 dark:border-border lg:col-span-7">
            <div>
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center rounded-md border border-sage/30 bg-deep/70 px-2.5 py-1 text-xs font-medium text-sage">
                  حلول مخصصة
                </span>
                <Sparkles className="size-5 text-lime" aria-hidden />
              </div>
              <h3 className="type-headline-sm mt-4 text-cream">التطوير البرمجي المخصص</h3>
              <p className="mt-3 text-base leading-6.5 text-cream/85">
                عندما تكون عملياتك ميزة تنافسية لا يغطيها أي نظام جاهز، نبني لك منتجك الرقمي بملكية
                كاملة وتكامل عميق.
              </p>

              <div className="mt-8 grid gap-4 border-t border-sage/20 pt-6 sm:grid-cols-2">
                <div className="rounded-md border border-sage/20 bg-deep/50 p-4">
                  <h4 className="text-lg font-medium leading-7 text-sage">أصل رقمي مملوك لك</h4>
                  <p className="mt-1.5 text-sm leading-5.5 text-cream/85">
                    ملكية كاملة للنظام والكود لشركتك وقابلية توسع غير محدودة.
                  </p>
                </div>
                <div className="rounded-md border border-sage/20 bg-deep/50 p-4">
                  <h4 className="text-lg font-medium leading-7 text-sage">مرونة مطلقة</h4>
                  <p className="mt-1.5 text-sm leading-5.5 text-cream/85">
                    كل شاشة وصلاحية وتقرير يُبنى وفق طريقة شغلك الفعلية.
                  </p>
                </div>
              </div>
            </div>

            <div>
              <Link
                href={ROUTES.contact}
                className="inline-flex items-center gap-2 text-sm font-medium text-lime transition-opacity duration-150 hover:opacity-85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime"
              >
                <span>ناقش متطلبات التطوير المخصص</span>
                <ArrowLeft className="size-4" aria-hidden />
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
