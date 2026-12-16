"use client";

import { useState } from "react";
import { GeographicReachMap } from "@/shared/components/geographic-reach-map";
import { geographicRegions } from "@/content/site";
import { cn } from "@/shared/lib/utils";
import { Reveal } from "@/shared/components/reveal";

export function GeographicReachSection({
  title = "خبرتنا تتجاوز الحدود",
  lead = "نخدم الشركات والمؤسسات في مصر ودول مجلس التعاون الخليجي بأنظمة متوافقة مع طبيعة الأسواق المحلية.",
}: {
  title?: string;
  lead?: string;
}) {
  const [selectedId, setSelectedId] = useState(geographicRegions[0]?.id ?? "egypt");
  const active = geographicRegions.find((r) => r.id === selectedId) ?? geographicRegions[0];

  if (!active) return null;

  return (
    <section className="bg-(--surface-white) py-16 md:py-24">
      <div className="container-sabq">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <Reveal variant="fade-up" className="space-y-6 lg:col-span-5">
            <div>
              <p className="text-xs font-medium tracking-[0.4px] text-muted-foreground dark:text-sage">٧ / نطاق خدماتنا</p>
              <h2 className="type-headline-lg mt-2 text-foreground">{title}</h2>
              <p className="mt-4 text-base leading-6.5 text-muted-foreground">{lead}</p>
            </div>

            <div className="flex flex-wrap gap-2" role="group" aria-label="اختر الدولة">
              {geographicRegions.map((region) => {
                const isSelected = region.id === active.id;
                return (
                  <button
                    key={region.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setSelectedId(region.id)}
                    className={cn(
                      "cursor-pointer rounded-full border px-4 py-1.5 text-sm font-medium transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                      isSelected
                        ? "border-primary bg-primary text-primary-foreground shadow-xs"
                        : "border-border bg-card text-foreground hover:border-outline",
                    )}
                  >
                    {region.name}
                  </button>
                );
              })}
            </div>
          </Reveal>

          <Reveal variant="fade-scale" delay={140} className="lg:col-span-7">
            <div className="rounded-xl border border-border bg-deep p-6 text-cream shadow-soft dark:bg-card sm:p-8">
              <div key={active.id} className="animate-sabq-panel flex flex-wrap items-center justify-between gap-2">
                <p className="text-lg font-medium leading-7 text-cream">{active.fullName}</p>
                <p className="text-xs font-medium tracking-[0.4px] text-lime">شبكة خدماتنا الإقليمية</p>
              </div>
              <GeographicReachMap active={active} />
              <p key={`summary-${active.id}`} className="animate-sabq-panel mt-4 text-sm leading-5.5 text-cream/80">
                {active.summary}
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
