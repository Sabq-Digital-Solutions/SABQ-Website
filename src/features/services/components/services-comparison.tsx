import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { howWeWorkStages } from "@/content/site";
import { ROUTES } from "@/routes";
import { Button } from "@/shared/ui/button";
import { cn } from "@/shared/lib/utils";
import { Reveal } from "@/shared/components/reveal";

export function ServicesComparison() {
  return (
    <>
      <section className="border-t border-border bg-background py-16 md:py-24">
        <div className="container-sabq space-y-8">
          <Reveal variant="fade-up">
            <p className="text-xs font-medium tracking-[0.4px] text-muted-foreground dark:text-sage">٣ / طريقة عملنا</p>
            <h2 className="type-headline-lg mt-2 text-foreground">رحلتنا في ٧ مراحل واضحة</h2>
          </Reveal>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-7">
            {howWeWorkStages.map((stage, idx) => {
              const isLast = idx === howWeWorkStages.length - 1;
              return (
                <Reveal key={stage.num} variant="fade-scale" delay={idx * 130} duration={700}>
                  <div className={cn("sabq-specular-card flex flex-col gap-1 rounded-[10px] border p-4 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:shadow-card", isLast ? "border-lime bg-lime text-deep" : "border-border bg-card text-foreground")}>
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
          <Reveal variant="fade-up" className="sabq-specular-card bg-sabq-about-cta flex flex-col justify-between gap-8 rounded-xl border border-forest/40 p-8 text-cream shadow-soft md:flex-row md:items-center md:p-12">
            <div className="space-y-2">
              <p className="text-xs font-medium tracking-[0.4px] text-lime">٤ / استشارة مجانية</p>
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
