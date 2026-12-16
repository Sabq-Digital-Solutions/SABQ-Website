"use client";

import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { useId, useState, type KeyboardEvent } from "react";
import { ArrowLeft } from "lucide-react";
import customSoftwareImg from "@/assets/services/custom-software.png";
import pharmacyEcommerceImg from "@/assets/services/saas-products.png";
import educationSystemsImg from "@/assets/services/education-systems.png";
import clinicManagementImg from "@/assets/services/clinic-management.png";
import businessPlatformsImg from "@/assets/services/business-platforms.png";
import brandingCreativeImg from "@/assets/services/branding-creative.png";
import { services } from "@/content/site";
import { cn } from "@/shared/lib/utils";
import { Reveal } from "@/shared/components/reveal";

const serviceImages: Record<string, StaticImageData> = {
  "custom-software": customSoftwareImg,
  "pharmacy-ecommerce": pharmacyEcommerceImg,
  "education-systems": educationSystemsImg,
  "clinic-management": clinicManagementImg,
  "business-platforms": businessPlatformsImg,
  "branding-creative": brandingCreativeImg,
};

const serviceTags: Record<string, string> = {
  "custom-software": "١ / برمجيات مخصصة",
  "pharmacy-ecommerce": "٢ / متاجر الصيدليات",
  "education-systems": "٣ / الأنظمة التعليمية",
  "clinic-management": "٤ / إدارة العيادات",
  "business-platforms": "٥ / منصات المحتوى والأعمال",
  "branding-creative": "٦ / الهوية والخدمات الإبداعية",
};

const arabicNums = ["١", "٢", "٣", "٤", "٥", "٦"] as const;

export function ServicesExplorer() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const baseId = useId();
  const active = services[selectedIndex] ?? services[0];

  if (!active) return null;

  const activeImage = serviceImages[active.slug] ?? customSoftwareImg;
  const activeTag = serviceTags[active.slug] ?? active.title;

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
    <section className="border-b border-border bg-linear-to-b from-background via-(--surface-white) to-mist/40 py-16 dark:to-background md:py-24">
      <div className="container-sabq">
        <Reveal variant="fade-up">
          <p className="text-xs font-medium tracking-[0.4px] text-muted-foreground dark:text-sage">
            ١ / استكشاف تفاعلي
          </p>
          <h2 className="type-headline-lg mt-2 text-foreground">استكشف الخدمة المناسبة لعملك</h2>
        </Reveal>

        <Reveal variant="fade-up" delay={80} className="mt-10 grid items-start gap-8 lg:grid-cols-12">
          <div
            role="tablist"
            aria-label="مستكشف الخدمات"
            aria-orientation="vertical"
            onKeyDown={handleKeyDown}
            className="flex flex-col gap-2 lg:col-span-5"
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
                    "sabq-specular flex cursor-pointer items-center justify-between gap-4 rounded-[10px] border p-4 text-start transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-x-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                    isSelected
                      ? "border-sabq bg-sabq text-white shadow-card dark:border-primary dark:bg-primary dark:text-primary-foreground"
                      : "border-border bg-background text-foreground hover:border-outline dark:bg-card",
                  )}
                >
                  <span className="text-lg font-medium leading-7">{service.title}</span>
                  <span
                    className={cn(
                      "text-xs font-medium tracking-[0.4px]",
                      isSelected ? "text-white/80 dark:text-primary-foreground/80" : "text-muted-foreground",
                    )}
                  >
                    {arabicNums[i] ?? i + 1}
                  </span>
                </button>
              );
            })}
          </div>

          <div
            key={active.slug}
            id={`${baseId}-panel-${selectedIndex}`}
            role="tabpanel"
            aria-labelledby={`${baseId}-tab-${selectedIndex}`}
            tabIndex={0}
            className="sabq-specular-card animate-sabq-panel overflow-hidden rounded-xl border border-border bg-background shadow-card dark:bg-card lg:col-span-7"
          >
            <div className="relative aspect-video w-full overflow-hidden">
              <Image
                src={activeImage}
                alt={active.title}
                fill
                sizes="(min-width: 1024px) 58vw, 100vw"
                className="object-cover"
              />
            </div>

            <div className="space-y-4 p-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-xs font-medium tracking-[0.4px] text-muted-foreground dark:text-sage">
                  {activeTag}
                </p>
                <Link
                  href={`/services/${active.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-sabq transition-colors hover:text-forest focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring dark:text-lime"
                >
                  <span>تفاصيل الخدمة</span>
                  <ArrowLeft className="size-3.5" aria-hidden />
                </Link>
              </div>
              <h3 className="type-headline-md text-foreground">{active.title}</h3>
              <p className="text-lg leading-7.5 text-muted-foreground">{active.short}</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
