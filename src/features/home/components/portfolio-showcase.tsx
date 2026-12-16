"use client";

import { useState } from "react";
import { PortfolioDomainCard } from "@/features/home/components/portfolio-domain-card";
import { PortfolioBusinessBanner } from "@/features/home/components/portfolio-business-banner";
import { portfolioDomains } from "@/content/site";
import { Reveal } from "@/shared/components/reveal";
import { cn } from "@/shared/lib/utils";

const filters = [
  { key: "all", label: "الكل" },
  { key: "education", label: "منصات تعليمية" },
  { key: "healthcare", label: "إدارة العيادات" },
  { key: "business", label: "لوحات إدارة الأعمال" },
] as const;

type FilterKey = (typeof filters)[number]["key"];

export function PortfolioShowcase() {
  const [filter, setFilter] = useState<FilterKey>("all");

  const visibleDomains =
    filter === "all" ? portfolioDomains : portfolioDomains.filter((d) => d.filterKey === filter);

  const regularCards = visibleDomains.filter((d) => !d.featuredDark);
  const darkBanner = visibleDomains.find((d) => d.featuredDark);

  return (
    <section className="bg-background py-16 md:py-24">
      <div className="container-sabq">
        <Reveal variant="fade-up" className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-medium tracking-[0.4px] text-muted-foreground dark:text-sage">
              ٦ / مجالات الحلول
            </p>
            <h2 className="type-headline-lg mt-2 text-foreground">مجالات نبني فيها</h2>
          </div>

          <div
            role="group"
            aria-label="تصفية مجالات الأعمال"
            className="flex flex-wrap items-center gap-1 rounded-md border border-border bg-card p-1"
          >
            {filters.map((f) => {
              const active = f.key === filter;
              return (
                <button
                  key={f.key}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setFilter(f.key)}
                  className={cn(
                    "cursor-pointer rounded-[10px] px-4 py-1.5 text-sm font-medium transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                    active ? "bg-primary text-primary-foreground shadow-xs" : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {f.label}
                </button>
              );
            })}
          </div>
        </Reveal>

        <div key={filter} className="animate-sabq-panel mt-12 space-y-6">
          {regularCards.length > 0 && (
            <div className={cn("grid gap-6", regularCards.length === 2 && "lg:grid-cols-12")}>
              {regularCards.map((domain, index) => (
                <Reveal
                  key={domain.id}
                  variant="fade-up"
                  delay={index * 150}
                  className={cn(
                    regularCards.length === 2
                      ? index === 0
                        ? "lg:col-span-7"
                        : "lg:col-span-5"
                      : undefined,
                  )}
                >
                  <PortfolioDomainCard domain={domain} className="h-full" />
                </Reveal>
              ))}
            </div>
          )}

          {darkBanner && (
            <Reveal variant="fade-scale" delay={180}>
              <PortfolioBusinessBanner domain={darkBanner} />
            </Reveal>
          )}
        </div>
      </div>
    </section>
  );
}
