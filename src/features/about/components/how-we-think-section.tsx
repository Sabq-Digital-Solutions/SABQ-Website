import {
  Blocks,
  ClipboardList,
  Headphones,
  PackageCheck,
  PenTool,
  Settings,
  Wrench,
} from "lucide-react";
import { aboutThinkingSteps } from "@/content/site";
import { cn } from "@/shared/lib/utils";
import { Reveal } from "@/shared/components/reveal";

const stepIcons = [
  Settings,
  ClipboardList,
  PenTool,
  Blocks,
  PackageCheck,
  Headphones,
  Wrench,
] as const;

export function HowWeThinkSection() {
  return (
    <section className="border-y border-border bg-(--surface-white) py-16 md:py-24">
      <div className="container-sabq">
        <Reveal variant="fade-up">
          <p className="text-xs font-medium tracking-[0.4px] text-muted-foreground dark:text-sage">
            ٦ / كيف نفكر
          </p>
          <h2 className="type-headline-lg mt-2 text-foreground">من الفكرة إلى التطور المستمر</h2>
        </Reveal>

        <ol className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-7">
          {aboutThinkingSteps.map((step, idx) => {
            const Icon = stepIcons[idx % stepIcons.length] ?? Settings;
            return (
              <Reveal
                key={step.en}
                variant="fade-up"
                delay={idx * 60}
                as="li"
                className={cn(
                  "flex flex-col justify-between gap-2 rounded-[10px] border p-4",
                  step.highlight
                    ? "border-lime-deep bg-lime text-deep"
                    : "border-border bg-surface-secondary text-foreground dark:bg-card",
                )}
              >
                <Icon
                  className={cn("size-7", step.highlight ? "text-deep" : "text-forest dark:text-lime")}
                  aria-hidden
                />
                <span className="text-lg font-medium leading-7">{step.ar}</span>
              </Reveal>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
