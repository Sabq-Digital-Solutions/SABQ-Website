import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { howWeWorkStages } from "@/content/site";
import { ROUTES } from "@/routes";
import { Button } from "@/shared/ui/button";
import { cn } from "@/shared/lib/utils";
import { Reveal } from "@/shared/components/reveal";

const comparisonRows = [
  { criterion: "سرعة البدء", ready: "تفعيل فوري خلال أيام", custom: "إطلاق مرحلي وفق حجم المشروع" },
  { criterion: "التخصيص والعمليات", ready: "خصائص قياسية تناسب الأغلبية", custom: "مبني ١٠٠% حول إجراءاتك الخاصة" },
  { criterion: "التكلفة والملكية", ready: "اشتراك شهري أو سنوي مرن", custom: "استثمار رأسمالي مع ملكية كاملة للكود" },
] as const;

export function ServicesComparison() {
  return (
    <>
      <section id="solution-comparison" className="scroll-mt-20 border-y border-border bg-(--surface-white) py-16 md:py-24">
        <div className="container-sabq space-y-10">
          <Reveal variant="fade-up">
            <p className="text-xs font-medium tracking-[0.4px] text-muted-foreground dark:text-sage">٣ / اختيار الحل الأنسب</p>
            <h2 className="type-headline-lg mt-2 text-foreground">مش كل احتياج ليه نفس الحل.</h2>
          </Reveal>

          <Reveal variant="fade-up" delay={80} className="overflow-hidden rounded-xl border border-border bg-background dark:bg-card">
            <div className="grid grid-cols-1 gap-4 border-b border-border bg-(--surface-white) p-6 dark:bg-surface-elevated md:grid-cols-12">
              <p className="text-lg font-medium text-muted-foreground dark:text-sage md:col-span-4">معيار الاختيار</p>
              <p className="text-lg font-medium text-foreground md:col-span-4">النظام الجاهز بالاشتراك</p>
              <p className="text-lg font-medium text-sabq dark:text-lime md:col-span-4">التطوير البرمجي المخصص</p>
            </div>
            {comparisonRows.map((row, idx) => (
              <div key={row.criterion} className={cn("grid grid-cols-1 gap-4 p-6 md:grid-cols-12", idx > 0 && "border-t border-border")}>
                <p className="text-sm font-medium text-foreground md:col-span-4">{row.criterion}</p>
                <p className="text-sm text-muted-foreground md:col-span-4">{row.ready}</p>
                <p className="text-sm text-foreground md:col-span-4">{row.custom}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="bg-background py-16 md:py-24">
        <div className="container-sabq space-y-8">
          <Reveal variant="fade-up">
            <p className="text-xs font-medium tracking-[0.4px] text-muted-foreground dark:text-sage">٤ / طريقة عملنا</p>
            <h2 className="type-headline-lg mt-2 text-foreground">رحلتنا في ٧ مراحل واضحة</h2>
          </Reveal>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-7">
            {howWeWorkStages.map((stage, idx) => {
              const isLast = idx === howWeWorkStages.length - 1;
              return (
                <Reveal key={stage.num} variant="fade-scale" delay={idx * 130} duration={700}>
                  <div className={cn("flex flex-col gap-1 rounded-[10px] border p-4 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:shadow-card", isLast ? "border-lime bg-lime text-deep" : "border-border bg-card text-foreground")}>
                    <span className={cn("text-xs font-medium tracking-[0.4px]", isLast ? "text-deep/80" : "text-muted-foreground dark:text-sage")}>{stage.num}</span>
                    <span className="text-lg font-medium leading-7">{stage.label}</span>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-background pb-20">
        <div className="container-sabq">
          <Reveal variant="fade-up" className="bg-sabq-about-cta flex flex-col justify-between gap-8 rounded-xl border border-forest/40 p-8 text-cream shadow-soft md:flex-row md:items-center md:p-12">
            <div className="space-y-2">
              <p className="text-xs font-medium tracking-[0.4px] text-lime">٥ / استشارة مجانية</p>
              <h2 className="type-display-lg text-cream">مش متأكد أنهي حل مناسب لعملك؟</h2>
              <p className="text-lg leading-7.5 text-cream/85">احكِ لنا عن احتياجك ونساعدك تحدد نقطة البداية.</p>
            </div>
            <Button asChild variant="lime" size="xl" className="shrink-0">
              <Link href={ROUTES.contact}>
                <span>احجز استشارة مجانية</span>
                <ArrowLeft className="size-4" aria-hidden />
              </Link>
            </Button>
          </Reveal>
        </div>
      </section>
    </>
  );
}
