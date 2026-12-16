import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import calligraphyPattern from "@/assets/hero-calligraphy-figma.png";
import { services } from "@/content/site";
import { cn } from "@/shared/lib/utils";

const heroCards = [
  { slug: "custom-software", tag: "١ · مخصص", label: "تطوير البرمجيات المخصصة", column: "inner", highlight: false },
  { slug: "education-systems", tag: "٣ · تعليمي", label: "الأنظمة التعليمية", column: "inner", highlight: false },
  { slug: "business-platforms", tag: "٥ · عمليات", label: "منصات المحتوى والأعمال", column: "inner", highlight: false },
  { slug: "pharmacy-ecommerce", tag: "٢ · صيدليات", label: "متاجر إلكترونية للصيدليات", column: "outer", highlight: false },
  { slug: "clinic-management", tag: "٤ · طبي", label: "إدارة العيادات والمراكز", column: "outer", highlight: false },
  { slug: "branding-creative", tag: "٦ · هوية", label: "الهوية والخدمات الإبداعية", column: "outer", highlight: true },
] as const;

export function ServicesHero() {
  const innerCards = heroCards.filter((c) => c.column === "inner");
  const outerCards = heroCards.filter((c) => c.column === "outer");

  return (
    <section className="bg-sabq-hero relative overflow-hidden border-b border-forest/40 text-cream">
      <Image
        src={calligraphyPattern}
        alt=""
        fill
        quality={50}
        sizes="100vw"
        className="pointer-events-none object-cover opacity-3"
      />

      <div className="container-sabq relative py-16 md:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-6">
            <span className="inline-flex items-center rounded-full border border-cream/20 bg-charcoal/40 px-4 py-1 text-sm text-cream/85">
              من التطوير المخصص إلى الحلول القطاعية
            </span>

            <h1 className="type-display-xl text-cream">
              حلول رقمية
              <br />
              مصممة لتناسب
              <br />
              <span className="text-lime">احتياجاتك.</span>
            </h1>

            <p className="max-w-xl text-lg leading-7.5 text-cream/85">
              نساعدك تختار الأنسب لعملك وتبدأ بثقة: أنظمة مخصصة، متاجر إلكترونية للصيدليات،
              منصات تعليمية، إدارة عيادات، وهوية متماسكة.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#service-categories"
                className="sabq-specular inline-flex items-center gap-2 rounded-[10px] bg-lime px-7 py-3.5 text-sm font-medium text-deep shadow-soft transition-colors duration-150 hover:bg-lime-bright focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime"
              >
                <span>استكشف الحلول الستة</span>
                <ArrowLeft className="size-4" aria-hidden />
              </a>
              <a
                href="#service-explorer"
                className="sabq-specular inline-flex items-center justify-center rounded-[10px] border border-cream/25 bg-charcoal/40 px-6 py-3.5 text-sm font-medium text-cream transition-colors duration-150 hover:border-lime/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime"
              >
                استعرض تفاصيل كل خدمة
              </a>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-6">
            <div className="space-y-4">
              {innerCards.map((card) => {
                const service = services.find((s) => s.slug === card.slug);
                const Icon = service?.icon;
                return (
                  <Link
                    key={card.slug}
                    href={`/services/${card.slug}`}
                    className="sabq-specular-card group flex min-h-37 flex-col justify-between rounded-2xl border border-cream/15 bg-charcoal/75 p-6 shadow-card transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-lime/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-medium tracking-[0.4px] text-lime">{card.tag}</span>
                      {Icon && <Icon className="size-4.5 text-lime" aria-hidden />}
                    </div>
                    <p className="text-center text-lg font-medium leading-7 text-cream">{card.label}</p>
                    <span className="mx-auto block h-1 w-10 rounded-full bg-sage/40 transition-colors group-hover:bg-lime" />
                  </Link>
                );
              })}
            </div>

            <div className="space-y-4 sm:pt-8">
              {outerCards.map((card) => {
                const service = services.find((s) => s.slug === card.slug);
                const Icon = service?.icon;
                return (
                  <Link
                    key={card.slug}
                    href={`/services/${card.slug}`}
                    className={cn(
                      "sabq-specular-card group flex min-h-37 flex-col justify-between rounded-2xl border p-6 shadow-card transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-lime/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime",
                      card.highlight
                        ? "border-lime/30 bg-deep/90"
                        : "border-cream/15 bg-charcoal/75",
                    )}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-medium tracking-[0.4px] text-lime">{card.tag}</span>
                      {Icon && <Icon className="size-4.5 text-lime" aria-hidden />}
                    </div>
                    <p className="text-center text-lg font-medium leading-7 text-cream">{card.label}</p>
                    <span
                      className={cn(
                        "mx-auto block h-1 w-10 rounded-full transition-colors",
                        card.highlight ? "bg-lime" : "bg-sage/40 group-hover:bg-lime",
                      )}
                    />
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
