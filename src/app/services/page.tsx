import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";
import { CtaBand } from "@/components/site/CtaBand";
import { services } from "@/content/site";
import { canonicalMetadata, openGraphImages } from "@/lib/seo";

export const metadata: Metadata = {
  ...canonicalMetadata("/services"),
  title: "الخدمات والحلول",
  description:
    "تطوير برمجيات مخصصة، منتجات SaaS، أنظمة تعليمية، إدارة العيادات، منصات الأعمال، وخدمات Branding.",
  openGraph: {
    title: "الخدمات والحلول | سَبْق SABQ",
    description: "حلول رقمية مخصصة أو جاهزة تناسب طريقة عملك، مع تنفيذ موثوق ودعم مستمر.",
    images: openGraphImages,
  },
  twitter: {
    card: "summary_large_image",
    title: "الخدمات والحلول | سَبْق SABQ",
    description:
      "تطوير برمجيات مخصصة، منتجات SaaS، أنظمة تعليمية، إدارة العيادات، منصات الأعمال، وخدمات Branding.",
    images: openGraphImages,
  },
};

export default function ServicesPage() {
  const tech = services.slice(0, 5);
  const branding = services[5]!;
  return (
    <>
      <PageHero
        eyebrow="الخدمات · Services"
        title={
          <>
            حلول رقمية <span className="text-sage">تفهم عملك</span>
          </>
        }
        lead="نساعدك على تنظيم أعمالك وتحسين تجربة عملائك من خلال أنظمة جاهزة وحلول برمجية مخصصة، مع تنفيذ احترافي ودعم مستمر."
      >
        <div className="flex flex-wrap gap-3">
          {services.map((s) => (
            <a
              key={s.title}
              href={`#s-${s.en.replace(/\W+/g, "-").toLowerCase()}`}
              className="border border-cream/20 px-4 py-2 text-sm text-cream hover:border-sage hover:text-sage"
            >
              {s.title}
            </a>
          ))}
        </div>
      </PageHero>

      <section className="py-24 md:py-32">
        <div className="container-sabq space-y-5">
          {tech.map((s, i) => (
            <Reveal key={s.title}>
              <article
                id={`s-${s.en.replace(/\W+/g, "-").toLowerCase()}`}
                className="grid scroll-mt-32 gap-10 rounded-lg bg-card p-8 md:grid-cols-12 md:p-12"
              >
                <div className="md:col-span-1">
                  <span className="heading-display text-5xl text-sage">0{i + 1}</span>
                </div>
                <div className="md:col-span-6">
                  <div className="flex items-center gap-4">
                    <span className="grid h-14 w-14 shrink-0 place-items-center rounded-md bg-sabq text-cream">
                      <s.icon className="size-6" />
                    </span>
                    <p className="eyebrow text-xs text-forest">{s.en}</p>
                  </div>
                  <h2 className="heading-display mt-6 text-3xl text-sabq md:text-4xl">{s.title}</h2>
                  <p className="mt-4 text-lg leading-loose text-muted-foreground">{s.short}</p>
                </div>
                <ul className="space-y-4 self-center md:col-span-5">
                  {s.points.map((p) => (
                    <li key={p} className="flex items-center gap-3 border-b border-border pb-4 text-sabq last:border-0">
                      <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-mist">
                        <Check className="size-4 text-forest" />
                      </span>
                      {p}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section
        id={`s-${branding.en.replace(/\W+/g, "-").toLowerCase()}`}
        className="relative scroll-mt-24 overflow-hidden bg-sabq py-24 text-on-dark md:py-32"
      >
        <div className="pattern-calligraphy pointer-events-none absolute inset-0 text-cream/8" aria-hidden />
        <div className="container-sabq relative grid gap-16 lg:grid-cols-2">
          <SectionHeading
            tone="dark"
            eyebrow="SABQ Branding"
            title={
              <>
                التقنية والإبداع معًا <span className="text-sage">لبناء أعمال أقوى.</span>
              </>
            }
            lead="تساعدك خدماتنا التقنية على تشغيل أعمالك وتطويرها، بينما يساعدك Branding على بناء صورة واضحة ومتماسكة لها؛ تحت مظلة واحدة."
          />
          <ul className="grid gap-4 sm:grid-cols-2">
            {branding.points.map((p, i) => (
              <Reveal as="li" key={p} delay={i * 80}>
                <div className="h-full rounded-lg bg-deep p-8">
                  <span className="eyebrow text-xs text-sage">0{i + 1}</span>
                  <p className="mt-5 text-xl font-bold text-cream">{p}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-24 md:py-32">
        <div className="container-sabq grid items-center gap-10 rounded-lg border border-border p-10 md:grid-cols-[minmax(0,1fr)_auto] md:p-14">
          <div>
            <SectionHeading
              eyebrow="مش متأكد؟"
              title="نساعدك تختار الحل الأنسب"
              lead="بعض الاحتياجات يكفيها منتج جاهز، وأخرى تحتاج تطويرًا مستقلًا. احكِ لنا عن عملك ونقترح عليك الطريق الأوضح."
            />
          </div>
          <Button asChild size="xl">
            <Link href="/contact">
              اطلب استشارة أولية
              <ArrowLeft />
            </Link>
          </Button>
        </div>
      </section>

      <CtaBand title="اكتشف الحل المناسب لعملك" />
    </>
  );
}
