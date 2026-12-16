import { Code2, Layers } from "lucide-react";
import { aboutCapabilities } from "@/content/site";
import { cn } from "@/shared/lib/utils";
import { Reveal } from "@/shared/components/reveal";

export function CapabilitiesSection() {
  const top = aboutCapabilities.slice(0, 2);
  const bottom = aboutCapabilities.slice(2);

  return (
    <section
      id="what-we-do"
      className="scroll-mt-20 border-y border-border bg-(--surface-white) py-16 md:py-24"
    >
      <div className="container-sabq">
        <Reveal variant="fade-up">
          <p className="text-xs font-medium tracking-[0.4px] text-muted-foreground dark:text-sage">
            ٤ / قدراتنا
          </p>
          <h2 className="type-headline-lg mt-2 text-foreground">ماذا نبني في سَبْق</h2>
        </Reveal>

        <div className="mt-12 space-y-6">
          <div className="grid gap-6 lg:grid-cols-12">
            {top.map((item, i) => {
              const isAccent = item.layout === "accent";
              const Icon = isAccent ? Layers : Code2;
              return (
                <Reveal
                  key={item.code}
                  variant="fade-up"
                  delay={i * 100}
                  as="article"
                  className={cn(
                    "sabq-specular-card flex flex-col justify-between gap-4 rounded-xl border p-7 sm:p-8",
                    item.layout === "wide" ? "lg:col-span-7" : "lg:col-span-5",
                    isAccent
                      ? "border-sabq bg-sabq text-white"
                      : "border-border bg-surface-secondary text-foreground dark:bg-card",
                  )}
                >
                  <div className="flex items-center justify-between gap-3">
                    <p
                      className={cn(
                        "text-xs font-medium tracking-[0.4px]",
                        isAccent ? "text-sage" : "text-muted-foreground dark:text-sage",
                      )}
                    >
                      {item.code}
                    </p>
                    <Icon
                      className={cn("size-5", isAccent ? "text-lime" : "text-forest dark:text-lime")}
                      aria-hidden
                    />
                  </div>
                  <div>
                    <h3 className={cn("type-headline-sm", isAccent ? "text-white" : "text-foreground")}>
                      {item.title}
                    </h3>
                    <p
                      className={cn(
                        "mt-3 text-base leading-6.5",
                        isAccent ? "text-cream/90" : "text-muted-foreground",
                      )}
                    >
                      {item.body}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {bottom.map((item, i) => (
              <Reveal
                key={item.code}
                variant="fade-up"
                delay={i * 80}
                as="article"
                className="sabq-specular-card flex flex-col justify-between gap-4 rounded-xl border border-border bg-surface-secondary p-7 dark:bg-card"
              >
                <p className="text-xs font-medium tracking-[0.4px] text-muted-foreground dark:text-sage">
                  {item.code}
                </p>
                <div>
                  <h3 className="text-xl font-semibold leading-7.5 text-foreground">{item.title}</h3>
                  <p className="mt-2.5 text-sm leading-5.5 text-muted-foreground">{item.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
