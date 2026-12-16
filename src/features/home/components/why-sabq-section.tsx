import { whySabqCards } from "@/content/site";
import { cn } from "@/shared/lib/utils";
import { Reveal } from "@/shared/components/reveal";

export function WhySabqSection() {
  return (
    <section className="bg-background py-16 md:py-24">
      <div className="container-sabq grid items-start gap-12 lg:grid-cols-12">
        <Reveal variant="slide-start" className="lg:sticky lg:top-28 lg:col-span-5">
          <p className="text-xs font-medium tracking-[0.4px] text-muted-foreground dark:text-sage">
            ٤ / لماذا سَبْق
          </p>
          <h2 className="type-headline-lg mt-3 text-foreground">
            حلول تفهم عملك، تسهّل إدارته، وتساعدك على التقدّم.
          </h2>
          <p className="mt-5 text-base leading-6.5 text-muted-foreground">
            نجمع بين الرؤية التحليلية للأعمال وجودة التنفيذ الهندسي لنمنحك منتجًا يخدم فريقك وعملاءك
            بثبات.
          </p>
        </Reveal>

        <div className="grid gap-6 sm:grid-cols-2 lg:col-span-7">
          {whySabqCards.map((card, i) => {
            const isFeatured = card.variant === "featured";
            const isBorderedTop = card.variant === "bordered-top";
            return (
              <Reveal
                key={card.num}
                variant="fade-up"
                delay={i * 120}
                as="article"
                className={cn(
                  "sabq-specular-card rounded-lg p-7 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:shadow-card",
                  i % 2 === 1 && "sm:translate-y-4 sm:hover:translate-y-2.5",
                  isFeatured && "border border-lime/30 bg-deep text-cream shadow-card dark:bg-card",
                  isBorderedTop && "border-t-2 border-t-lime-deep bg-transparent text-foreground",
                  !isFeatured && !isBorderedTop && "border border-border bg-card text-foreground",
                )}
              >
                <span
                  className={cn(
                    "inline-grid h-12 min-w-12 place-items-center rounded-[10px] px-3 text-[32px] font-medium leading-10.5",
                    isFeatured
                      ? "text-lime"
                      : "bg-lime-soft text-deep dark:border dark:border-lime/25 dark:bg-surface-elevated dark:text-lime",
                  )}
                >
                  {card.num}
                </span>
                <h3 className={cn("mt-5 text-lg font-medium leading-7", isFeatured ? "text-cream" : "text-foreground")}>
                  {card.title}
                </h3>
                <p className={cn("mt-2 text-base leading-6.5", isFeatured ? "text-cream/85" : "text-muted-foreground")}>
                  {card.body}
                </p>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
