"use client";

import Link from "next/link";
import { useId, useState, type KeyboardEvent } from "react";
import { ArrowLeft } from "lucide-react";
import { services } from "@/content/site";
import { ROUTES } from "@/routes";
import { cn } from "@/shared/lib/utils";
import { Reveal } from "@/shared/components/reveal";

export function ServicesDiscovery() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const baseId = useId();
  const activeService = services[selectedIndex] ?? services[0];

  if (!activeService) return null;

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (!["ArrowUp", "ArrowDown", "ArrowRight", "ArrowLeft", "Home", "End"].includes(event.key)) {
      return;
    }
    event.preventDefault();
    let next = selectedIndex;
    if (event.key === "Home") next = 0;
    else if (event.key === "End") next = services.length - 1;
    else if (event.key === "ArrowDown" || event.key === "ArrowLeft") {
      next = (selectedIndex + 1) % services.length;
    } else if (event.key === "ArrowUp" || event.key === "ArrowRight") {
      next = (selectedIndex - 1 + services.length) % services.length;
    }
    setSelectedIndex(next);
    document.getElementById(`${baseId}-tab-${next}`)?.focus();
  }

  return (
    <section className="bg-background py-16 md:py-24">
      <div className="container-sabq">
        <Reveal
          variant="fade-up"
          className="flex flex-col justify-between gap-4 md:flex-row md:items-end"
        >
          <div>
            <p className="text-xs font-medium tracking-[0.4px] text-muted-foreground dark:text-sage">
              ٢ / استكشاف الخدمات
            </p>
            <h2 className="type-headline-lg mt-2 text-foreground">استكشف حلول سَبْق</h2>
          </div>
          <p className="max-w-md text-base leading-6.5 text-muted-foreground">
            اختر خدمة لاستعراض تفاصيلها ومعاينة شكل النظام المصاحب لها.
          </p>
        </Reveal>

        <Reveal
          variant="fade-up"
          delay={80}
          className="mt-12 grid items-stretch gap-8 lg:grid-cols-12"
        >
          <div
            role="tablist"
            aria-label="قائمة خدمات سَبْق"
            aria-orientation="vertical"
            onKeyDown={handleKeyDown}
            className="flex flex-col gap-2.5 lg:col-span-5"
          >
            {services.map((service, i) => {
              const isSelected = i === selectedIndex;
              return (
                <button
                  key={service.slug}
                  id={`${baseId}-tab-${i}`}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls={`${baseId}-panel-${i}`}
                  tabIndex={isSelected ? 0 : -1}
                  onClick={() => setSelectedIndex(i)}
                  className={cn(
                    "sabq-specular flex min-h-15.5 cursor-pointer items-center justify-between gap-4 rounded-[10px] border px-5 py-3.5 text-start transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-x-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                    isSelected
                      ? "border-deep bg-deep text-white shadow-card dark:border-primary dark:bg-primary dark:text-primary-foreground"
                      : "border-border bg-card text-foreground hover:border-outline",
                  )}
                >
                  <span className="flex items-center gap-3 text-lg font-medium leading-7">
                    <service.icon
                      className={cn(
                        "size-4 shrink-0",
                        isSelected
                          ? "text-lime dark:text-primary-foreground"
                          : "text-forest dark:text-lime",
                      )}
                      aria-hidden
                    />
                    <span>{service.title}</span>
                  </span>
                  <span
                    className={cn(
                      "text-xs font-medium tracking-[0.4px]",
                      isSelected
                        ? "text-lime dark:text-primary-foreground"
                        : "text-muted-foreground",
                    )}
                  >
                    {["١", "٢", "٣", "٤", "٥", "٦"][i] ?? i + 1}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-7">
            <div
              key={activeService.slug}
              id={`${baseId}-panel-${selectedIndex}`}
              role="tabpanel"
              aria-labelledby={`${baseId}-tab-${selectedIndex}`}
              tabIndex={0}
              className="sabq-specular-card bg-sabq-stage animate-sabq-panel flex h-full flex-col justify-between gap-6 rounded-lg border border-forest/40 p-7 text-cream shadow-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime sm:p-8"
            >
              <div>
                <div className="flex items-center justify-between border-b border-sage/20 pb-4">
                  <span className="inline-flex items-center rounded-full border border-sage/30 bg-deep px-4 py-1 text-xs font-medium tracking-[0.4px] text-sage">
                    {activeService.stageBadge}
                  </span>
                  <Link
                    href={`${ROUTES.services}#s-${activeService.slug}`}
                    aria-label={`عرض تفاصيل ${activeService.title}`}
                    className="grid h-8 w-8 place-items-center rounded-full border border-lime/40 text-lime transition-colors duration-150 hover:bg-lime hover:text-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime"
                  >
                    <ArrowLeft className="size-4" aria-hidden />
                  </Link>
                </div>

                <h3 className="type-headline-md mt-5 text-cream">{activeService.title}</h3>
                <p className="mt-3 text-lg leading-7.5 text-cream/85">{activeService.short}</p>
              </div>

              <div className="rounded-md border border-border bg-card p-5 text-foreground shadow-card sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-sm font-medium text-foreground">{activeService.stageTitle}</p>
                  <span className="text-xs font-medium tracking-[0.4px] text-muted-foreground dark:text-sage">
                    {activeService.stageBadge}
                  </span>
                </div>

                <div className="mt-4 grid gap-3 sm:grid-cols-3">
                  {activeService.deliverables.map((item) => (
                    <div
                      key={item}
                      className="flex items-center justify-center rounded-[10px] border border-border bg-background p-4 text-center text-sm leading-5.5 text-foreground"
                    >
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
