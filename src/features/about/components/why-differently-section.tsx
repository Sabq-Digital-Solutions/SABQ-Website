import { aboutPrinciples } from "@/content/site";
import { Reveal } from "@/shared/components/reveal";

export function WhyDifferentlySection() {
  return (
    <section className="bg-background py-16 md:py-24">
      <div className="container-sabq">
        <Reveal variant="fade-up">
          <p className="text-xs font-medium tracking-[0.4px] text-muted-foreground dark:text-sage">
            ٥ / لماذا نعمل بأسلوب مختلف
          </p>
          <h2 className="type-headline-lg mt-2 text-foreground">لماذا نعمل بطريقة مختلفة</h2>
        </Reveal>

        <div className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {aboutPrinciples.map((item, i) => (
            <Reveal
              key={item.num}
              variant="fade-up"
              delay={i * 80}
              as="article"
              className="border-t border-border pt-6"
            >
              <span className="type-display-lg inline-grid h-17.5 min-w-14 place-items-center rounded-[10px] bg-lime-soft px-3 text-deep dark:border dark:border-lime/25 dark:bg-surface-elevated dark:text-lime">
                {item.num}
              </span>
              <h3 className="type-headline-sm mt-5 text-foreground">{item.title}</h3>
              <p className="mt-2 text-base leading-6.5 text-muted-foreground">{item.body}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
