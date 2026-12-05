import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import educationSystemsImg from "@/assets/services/education-systems.png";
import clinicManagementImg from "@/assets/services/clinic-management.png";
import businessPlatformsImg from "@/assets/services/business-platforms.png";
import customSoftwareImg from "@/assets/services/custom-software.png";
import { ROUTES } from "@/routes";
import { Button } from "@/shared/ui/button";
import { cn } from "@/shared/lib/utils";

const buildSteps = [
  {
    code: "١ · فهم العمل",
    title: "فهم العمل",
    body: "تحليل الإجراءات وتحديد أولويات المرحلة الأولى بوضوح.",
    highlight: false,
  },
  {
    code: "٢ · التصميم",
    title: "تصميم التجربة",
    body: "بناء واجهات عربية سهلة ومجربة قبل كتابة الكود.",
    highlight: false,
  },
  {
    code: "٣ · التطوير",
    title: "التطوير المرحلي",
    body: "بناء الوحدات واختبارها مع مراجعة أسبوعية مستمرة.",
    highlight: false,
  },
  {
    code: "٤ · التطوير المستمر",
    title: "الإطلاق والتطوير",
    body: "تشغيل فعلي ودعم تقني متواصل مع نمو أعمالك.",
    highlight: true,
  },
] as const;

export function WorkGalleryAndProcess() {
  return (
    <>
      <section id="work-gallery" className="scroll-mt-20 bg-background py-16 md:py-24">
        <div className="container-sabq space-y-12">
          <div>
            <p className="text-xs font-medium tracking-[0.4px] text-muted-foreground dark:text-sage">
              ٢ / استكشاف النماذج
            </p>
            <h2 className="type-headline-lg mt-2 text-foreground">معرض الحلول الرقمية</h2>
          </div>

          <div className="space-y-8">
            {/* 12-col Featured LMS */}
            <article className="grid items-center overflow-hidden rounded-xl border border-border bg-card lg:grid-cols-12">
              <div className="space-y-4 p-8 lg:col-span-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-medium tracking-[0.4px] text-muted-foreground dark:text-sage">
                    منصات تعليمية · نموذج
                  </span>
                  <span className="rounded-[10px] bg-lime-soft px-2.5 py-1 text-xs font-medium text-deep dark:bg-surface-elevated dark:text-lime">
                    نموذج منتج
                  </span>
                </div>
                <h3 className="type-headline-sm text-foreground">منصة إدارة الأكاديميات والتعلم</h3>
                <p className="text-base leading-6.5 text-muted-foreground">
                  تصميم تفاعلي لبيئة تعلم تحمي المحتوى المرئي وتنظّم بنوك الأسئلة والاختبارات وتتابع
                  تقدم الطلاب.
                </p>
                <Link
                  href="/services/education-systems"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-sabq hover:text-forest dark:text-lime"
                >
                  <span>استكشف المشروع</span>
                  <ArrowLeft className="size-3.5" aria-hidden />
                </Link>
              </div>
              <div className="relative aspect-video h-full w-full lg:col-span-7">
                <Image
                  src={educationSystemsImg}
                  alt="منصة إدارة الأكاديميات والتعلم"
                  fill
                  placeholder="blur"
                  sizes="(min-width: 1024px) 58vw, 100vw"
                  className="object-cover"
                />
              </div>
            </article>

            {/* 7/5 Pair: Clinics (Dark) + Business Ops (Light) */}
            <div className="grid gap-8 lg:grid-cols-12">
              <article className="flex flex-col overflow-hidden rounded-xl border border-forest bg-deep text-cream dark:border-border dark:bg-card lg:col-span-7">
                <div className="relative aspect-video w-full">
                  <Image
                    src={clinicManagementImg}
                    alt="نظام إدارة العيادات والمرضى"
                    fill
                    placeholder="blur"
                    sizes="(min-width: 1024px) 58vw, 100vw"
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between gap-3 p-8">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-medium text-lime">حلول طبية · نموذج</span>
                      <span className="text-cream/75">ملف طبي + حجز</span>
                    </div>
                    <h3 className="type-headline-sm text-cream">نظام إدارة العيادات والمرضى</h3>
                    <p className="text-base leading-6.5 text-cream/85">
                      واجهة متكاملة لجدولة المواعيد، الملفات الطبية الإلكترونية، والوصفات الطبية اليومية.
                    </p>
                  </div>
                  <Link
                    href="/services/clinic-management"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-lime hover:opacity-85"
                  >
                    <span>استكشف المشروع</span>
                    <ArrowLeft className="size-3.5" aria-hidden />
                  </Link>
                </div>
              </article>

              <article className="flex flex-col overflow-hidden rounded-xl border border-border bg-card lg:col-span-5">
                <div className="relative aspect-4/3 w-full">
                  <Image
                    src={businessPlatformsImg}
                    alt="لوحة إدارة العمليات والعملاء"
                    fill
                    placeholder="blur"
                    sizes="(min-width: 1024px) 42vw, 100vw"
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between gap-3 p-8">
                  <div className="space-y-2">
                    <p className="text-xs font-medium tracking-[0.4px] text-muted-foreground dark:text-sage">
                      منصات إدارة الأعمال · نموذج
                    </p>
                    <h3 className="type-headline-sm text-foreground">لوحة إدارة العمليات والعملاء</h3>
                    <p className="text-base leading-6.5 text-muted-foreground">
                      توحيد الطلبات، الفرق، والمحتوى في لوحة تحكم واحدة قابلة للتخصيص.
                    </p>
                  </div>
                  <Link
                    href="/services/business-platforms"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-sabq hover:text-forest dark:text-lime"
                  >
                    <span>استكشف المشروع</span>
                    <ArrowLeft className="size-3.5" aria-hidden />
                  </Link>
                </div>
              </article>
            </div>

            {/* 12-col Custom Software */}
            <article className="grid items-center overflow-hidden rounded-xl border border-border bg-card lg:grid-cols-12">
              <div className="space-y-4 p-8 lg:col-span-5">
                <p className="text-xs font-medium tracking-[0.4px] text-muted-foreground dark:text-sage">
                  تطوير مخصص · نموذج
                </p>
                <h3 className="type-headline-sm text-foreground">نظام تشغيلي مبني حسب الطلب</h3>
                <p className="text-base leading-6.5 text-muted-foreground">
                  بنية مرنة تتكيف مع إجراءات العمل الخاصة وتتكامل مع بوابات الدفع والمحاسبة.
                </p>
                <Link
                  href="/services/custom-software"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-sabq hover:text-forest dark:text-lime"
                >
                  <span>استكشف المشروع</span>
                  <ArrowLeft className="size-3.5" aria-hidden />
                </Link>
              </div>
              <div className="relative aspect-video h-full w-full lg:col-span-7">
                <Image
                  src={customSoftwareImg}
                  alt="نظام تشغيلي مبني حسب الطلب"
                  fill
                  placeholder="blur"
                  sizes="(min-width: 1024px) 58vw, 100vw"
                  className="object-cover"
                />
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* How We Build */}
      <section className="border-y border-border bg-(--surface-white) py-16 md:py-24">
        <div className="container-sabq space-y-8">
          <div>
            <p className="text-xs font-medium tracking-[0.4px] text-muted-foreground dark:text-sage">
              ٣ / كيف نبني الحل
            </p>
            <h2 className="type-headline-lg mt-2 text-foreground">
              كيف نحوّل الفكرة إلى منتج رقمي مستقر
            </h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {buildSteps.map((step) => (
              <div
                key={step.code}
                className={cn(
                  "rounded-[10px] border p-6",
                  step.highlight
                    ? "border-lime bg-lime text-deep"
                    : "border-border bg-background text-foreground dark:bg-card",
                )}
              >
                <p
                  className={cn(
                    "text-xs font-medium",
                    step.highlight ? "text-deep/80" : "text-muted-foreground dark:text-sage",
                  )}
                >
                  {step.code}
                </p>
                <h3 className="mt-1.5 text-lg font-medium">{step.title}</h3>
                <p
                  className={cn(
                    "mt-1 text-sm leading-5.5",
                    step.highlight ? "text-deep/90" : "text-muted-foreground",
                  )}
                >
                  {step.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-background py-16 md:py-20">
        <div className="container-sabq">
          <div className="bg-sabq-about-cta flex flex-col justify-between gap-8 rounded-xl border border-forest/40 p-8 text-cream shadow-soft md:flex-row md:items-center md:p-12">
            <div className="space-y-2">
              <p className="text-xs font-medium tracking-[0.4px] text-lime">٤ / مشروعك القادم</p>
              <h2 className="type-display-lg text-cream">عندك فكرة لمشروعك القادم؟</h2>
              <p className="text-lg leading-7.5 text-cream/90">
                احكِ لنا عن تحديات عملك أو المنصة التي تطمح لإطلاقها لنبدأ معًا بالخطوة العملية الأولى.
              </p>
            </div>
            <Button asChild variant="lime" size="xl" className="shrink-0">
              <Link href={ROUTES.contact}>
                <span>خلّينا نبدأ</span>
                <ArrowLeft className="size-4" aria-hidden />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
