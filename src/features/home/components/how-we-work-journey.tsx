"use client";

import { useId, useState, type KeyboardEvent } from "react";
import { howWeWorkStages } from "@/content/site";
import { cn } from "@/shared/lib/utils";
import { Reveal } from "@/shared/components/reveal";

export function HowWeWorkJourney() {
  const [activeIndex, setActiveIndex] = useState(0);
  const baseId = useId();
  const current = howWeWorkStages[activeIndex] ?? howWeWorkStages[0];

  if (!current) return null;

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (!["ArrowRight", "ArrowLeft", "Home", "End"].includes(event.key)) return;
    event.preventDefault();
    let next = activeIndex;
    if (event.key === "Home") next = 0;
    else if (event.key === "End") next = howWeWorkStages.length - 1;
    else if (event.key === "ArrowLeft") next = (activeIndex + 1) % howWeWorkStages.length;
    else if (event.key === "ArrowRight") {
      next = (activeIndex - 1 + howWeWorkStages.length) % howWeWorkStages.length;
    }
    setActiveIndex(next);
    document.getElementById(`${baseId}-stage-${next}`)?.focus();
  }

  return (
    <section id="how-we-work" className="bg-sabq-journey scroll-mt-20 py-16 text-cream md:py-24">
      <div className="container-sabq">
        <Reveal variant="fade-in">
          <p className="text-xs font-medium tracking-[0.4px] text-lime">٥ / كيف نعمل</p>
          <h2 className="type-headline-lg mt-2 text-cream">رحلة واضحة من أول مكالمة لبعد التسليم</h2>
        </Reveal>

        <div className="relative mt-12">
          <Reveal variant="fade-in" duration={900}>
            <div
              className="animate-sabq-line pointer-events-none absolute inset-x-0 top-1/2 hidden h-px -translate-y-1/2 bg-lime/40 lg:block"
              aria-hidden
            />
          </Reveal>
          <div
            role="tablist"
            aria-label="مراحل العمل في سَبْق"
            onKeyDown={handleKeyDown}
            className="relative grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:grid-cols-7"
          >
            {howWeWorkStages.map((stage, i) => {
              const selected = i === activeIndex;
              return (
                <Reveal key={stage.num} variant="fade-scale" delay={i * 130} duration={700}>
                  <button
                    id={`${baseId}-stage-${i}`}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    aria-controls={`${baseId}-stage-panel`}
                    tabIndex={selected ? 0 : -1}
                    onClick={() => setActiveIndex(i)}
                    className={cn(
                      "sabq-specular flex h-19 w-full cursor-pointer flex-col items-center justify-center rounded-[10px] border px-3 text-center transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime",
                      selected
                        ? "border-lime bg-lime text-deep shadow-card"
                        : "border-sage/30 bg-deep text-cream hover:border-lime/60 hover:shadow-card",
                    )}
                  >
                    <span className={cn("text-xs font-medium", selected ? "text-deep" : "text-lime")}>
                      {stage.num}
                    </span>
                    <span className="mt-1 text-sm font-medium leading-5">{stage.label}</span>
                  </button>
                </Reveal>
              );
            })}
          </div>
        </div>

        <Reveal variant="fade-up" delay={260}>
          <div
            key={current.num}
            id={`${baseId}-stage-panel`}
            role="tabpanel"
            aria-labelledby={`${baseId}-stage-${activeIndex}`}
            tabIndex={0}
            className="animate-sabq-panel mt-8 flex flex-col justify-between gap-6 rounded-lg border border-lime/30 bg-deep p-7 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime sm:flex-row sm:items-center sm:p-8"
          >
            <div className="max-w-xl">
              <p className="text-xs font-medium tracking-[0.4px] text-lime">{current.stageTag}</p>
              <h3 className="type-headline-sm mt-2 text-cream">{current.title}</h3>
              <p className="mt-2 text-base leading-6.5 text-cream/85">{current.body}</p>
            </div>
            <div className="shrink-0 rounded-[10px] border border-lime/40 bg-charcoal px-4 py-2.5 text-xs font-medium tracking-[0.4px] text-lime">
              {current.output}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
