import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/site/Logo";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";
import { CtaBand } from "@/components/site/CtaBand";
import { pillars, process, services } from "@/content/site";
import { canonicalMetadata, openGraphImages } from "@/lib/seo";
import workEducation from "@/assets/work-education.jpg";
import workClinic from "@/assets/work-clinic.jpg";
import workBusiness from "@/assets/work-business.jpg";

export const metadata: Metadata = {
  ...canonicalMetadata("/"),
  title: { absolute: "سَبْق | SABQ — برمجة بتسبق السوق بخطوة" },
  description:
    "سبق بتحوّل فكرتك لمنتج رقمي سريع وجاهز للنمو: مواقع، تطبيقات، وأنظمة مخصصة ومنتجات SaaS للشركات في مصر والخليج.",
  openGraph: {
    title: "سَبْق | SABQ — برمجة بتسبق السوق بخطوة",
    description: "حلول برمجية مخصصة ومنتجات SaaS تفهم عملك، تسهّل إدارته، وتساعدك على التقدّم.",
    images: openGraphImages,
  },
  twitter: {
    card: "summary_large_image",
    title: "سَبْق | SABQ — برمجة بتسبق السوق بخطوة",
    description:
      "سبق بنحوّل فكرتك لمنتج رقمي سريع وجاهز للنمو: مواقع، تطبيقات، وأنظمة مخصصة ومنتجات SaaS للشركات في مصر والخليج.",
    images: openGraphImages,
  },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <Essence />
      <Services />
      <Models />
      <Pillars />
      <Process />
      <WorkPreview />
      <CtaBand />
    </>
  );
}

function Hero() {
  return (
    <section className="relative flex min-h-svh items-center overflow-hidden bg-sabq text-on-dark">
      <div
        className="pattern-calligraphy pointer-events-none absolute inset-0 text-cream/14"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 bg-linear-to-l from-sabq via-sabq/60 to-transparent"
        aria-hidden
      />
      <div className="container-sabq relative pb-24 pt-40 md:pt-44">
        <div className="max-w-3xl">
          <p className="eyebrow text-sage">Software Company</p>
          <h1 className="heading-display mt-6 text-6xl text-cream sm:text-7xl md:text-[88px]">
            برمجة <span className="text-sage">بتسبق</span>
            <br />
            السوق بخطوة
          </h1>
          <p className=" mt-8 max-w-2xl text-lg leading-loose text-on-dark-muted md:text-xl">
            سبق بنحوّل فكرتك لمنتج رقمي سريع وجاهز للنمو: مواقع، تطبيقات، وأنظمة مخصصة.
          </p>
          <div className=" mt-12 flex flex-wrap gap-4">
            <Button asChild variant="cream" size="xl">
              <Link href="/contact">احجز استشارة مجانية</Link>
            </Button>
            <Button asChild variant="outline-light" size="xl">
              <Link href="/work">شوف أعمالنا</Link>
            </Button>
          </div>
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-0 hidden border-t border-cream/10 md:block">
        <div className="container-sabq grid grid-cols-3">
          {["حلول مخصصة", "منتجات SaaS", "دعم مستمر"].map((t, i) => (
            <div
              key={t}
              className="flex items-center gap-4 border-cream/10 py-6 not-first:border-s not-first:ps-8"
            >
              <span className="eyebrow text-xs text-sage">0{i + 1}</span>
              <span className="font-bold text-cream">{t}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Essence() {
  return (
    <section className="py-24 md:py-36">
      <div className="container-sabq grid items-center gap-16 md:grid-cols-12">
        <Reveal className="md:col-span-7">
          <p className="eyebrow text-forest">من نحن · About</p>
          <h2 className="heading-display mt-6 text-4xl text-sabq md:text-6xl">
            لا نبدأ بالبرمجة؛
            <br />
            <span className="text-forest">نبدأ بفهم عملك.</span>
          </h2>
          <p className="mt-8 max-w-2xl text-lg leading-loose text-muted-foreground md:text-xl">
            سَبْق شركة للحلول الرقمية وتطوير البرمجيات. نصمم ونطوّر حلولًا مخصصة ومنتجات SaaS تساعد
            الشركات والمشروعات على تنظيم عملياتها، وتسهيل إدارة أعمالها، وتقديم تجربة أفضل لعملائها.
          </p>
          <Button asChild variant="outline" size="lg" className="mt-10">
            <Link href="/about">
              تعرّف على سبق
              <ArrowLeft />
            </Link>
          </Button>
        </Reveal>
        <Reveal delay={150} className="md:col-span-5">
          <div className="relative overflow-hidden rounded-lg bg-card p-10 shadow-soft md:p-12">
            <div
              className="pattern-calligraphy pointer-events-none absolute inset-0 text-sabq/5"
              aria-hidden
            />
            <div className="relative">
              <div className="inline-grid h-24 w-24 place-items-center rounded-md bg-sabq p-4">
                <Logo tone="cream" className="h-full w-auto" />
              </div>
              <p className="eyebrow mt-10 text-forest">معنى الاسم</p>
              <p className="heading-display mt-4 text-3xl text-sabq">سَبْق</p>
              <p className="mt-4 leading-loose text-muted-foreground">
                التقدّم، والأسبقية، والوصول قبل الآخرين. نساعد الأعمال على التقدّم بالتكنولوجيا، بدلًا
                من الاكتفاء بمواكبة التغيير.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section className="bg-mist/50 py-24 md:py-32">
      <div className="container-sabq">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="الخدمات · Services"
            title="حلول رقمية مصممة لتناسب احتياجاتك"
            lead="من المنتج الجاهز إلى التطوير المخصص، نساعدك تختار الأنسب لعملك."
          />
          <Button asChild variant="default" size="lg" className="self-start md:self-end">
            <Link href="/services">
              كل الخدمات
              <ArrowLeft />
            </Link>
          </Button>
        </div>

        <ul className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <Reveal as="li" key={s.title} delay={i * 80}>
              <Link
                href="/services"
                className="group relative flex h-full flex-col overflow-hidden rounded-lg bg-card p-8 hover:bg-sabq hover:shadow-soft"
              >
                <div className="flex items-start justify-between">
                  <span className="grid h-14 w-14 place-items-center rounded-md bg-mist text-sabq group-hover:bg-forest group-hover:text-cream">
                    <s.icon className="size-6" />
                  </span>
                  <span className="eyebrow text-xs text-muted-foreground group-hover:text-sage">
                    0{i + 1}
                  </span>
                </div>
                <p className="eyebrow mt-10 text-[11px] text-forest group-hover:text-sage">
                  {s.en}
                </p>
                <h3 className="mt-3 text-2xl font-bold text-sabq group-hover:text-cream">
                  {s.title}
                </h3>
                <p className="mt-4 leading-loose text-muted-foreground group-hover:text-on-dark-muted">
                  {s.short}
                </p>
                <ArrowLeft className="mt-8 size-5 text-sabq group-hover:text-sage" />
              </Link>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Models() {
  return (
    <section className="py-24 md:py-32">
      <div className="container-sabq">
        <SectionHeading
          eyebrow="نموذج العمل · Model"
          title="نظام جاهز أم تطوير مخصص؟"
          lead="نبدأ بفهم احتياجك، ثم نحدد معك الحل الأنسب. وأحيانًا يكون الأفضل مزيجًا من الاثنين."
        />
        <div className="mt-16 grid gap-5 lg:grid-cols-2">
          <Reveal>
            <article className="relative h-full overflow-hidden rounded-lg bg-sabq p-10 text-on-dark md:p-14">
              <div
                className="pattern-calligraphy pointer-events-none absolute inset-0 text-cream/[0.07]"
                aria-hidden
              />
              <div className="relative">
                <p className="eyebrow text-sage">Custom</p>
                <h3 className="heading-display mt-5 text-3xl text-cream md:text-4xl">
                  حلول برمجية مخصصة
                </h3>
                <p className="mt-5 leading-loose text-on-dark-muted">
                  تُصمَّم وتُطوَّر وفق طبيعة عملك وإجراءاتك واحتياجات فريقك بالتحديد.
                </p>
                <ul className="mt-10 space-y-4">
                  {[
                    "مبنية على طريقة عملك الفعلية",
                    "تكامل مع أنظمتك وأدواتك",
                    "ملكية كاملة وقابلية توسع",
                  ].map((t) => (
                    <li key={t} className="flex items-center gap-3 text-cream">
                      <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-forest">
                        <Check className="size-4 text-sage" />
                      </span>
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          </Reveal>
          <Reveal delay={120}>
            <article className="h-full rounded-lg bg-card p-10 md:p-14">
              <p className="eyebrow text-forest">SaaS</p>
              <h3 className="heading-display mt-5 text-3xl text-sabq md:text-4xl">
                منتجات جاهزة بالاشتراك
              </h3>
              <p className="mt-5 leading-loose text-muted-foreground">
                أنظمة ومنصات تشترك فيها وتبدأ بها فورًا، دون الحاجة لبناء حل كامل من الصفر.
              </p>
              <ul className="mt-10 space-y-4">
                {["بداية أسرع وتكلفة أوضح", "تحديثات وتحسينات مستمرة", "دعم فني وخدمة عملاء"].map(
                  (t) => (
                    <li key={t} className="flex items-center gap-3 text-sabq">
                      <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-sage">
                        <Check className="size-4 text-deep" />
                      </span>
                      {t}
                    </li>
                  ),
                )}
              </ul>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Pillars() {
  return (
    <section className="relative overflow-hidden bg-deep py-24 text-on-dark md:py-32">
      <div
        className="pattern-calligraphy pointer-events-none absolute inset-0 text-cream/6"
        aria-hidden
      />
      <div className="container-sabq relative">
        <SectionHeading
          tone="dark"
          eyebrow="لماذا سبق · Why SABQ"
          title={
            <>
              حلول تفهم عملك، تسهّل إدارته،
              <br className="hidden md:block" />{" "}
              <span className="text-sage">وتساعدك على التقدّم.</span>
            </>
          }
        />
        <ul className="mt-16 grid gap-px overflow-hidden rounded-lg bg-cream/10 sm:grid-cols-2 lg:grid-cols-3">
          {pillars.map((p, i) => (
            <Reveal as="li" key={p.title} delay={i * 70} className="bg-deep p-10 hover:bg-sabq">
              <span className="eyebrow text-xs text-sage">0{i + 1}</span>
              <h3 className="mt-6 text-3xl font-black text-cream">{p.title}</h3>
              <p className="mt-4 leading-loose text-on-dark-muted">{p.body}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Process() {
  return (
    <section className="py-24 md:py-32">
      <div className="container-sabq">
        <SectionHeading
          eyebrow="طريقة العمل · Process"
          title="رحلة واضحة من أول مكالمة لبعد التسليم"
          lead="جودة التنفيذ لا تنتهي عند التسليم؛ دعمنا جزء من التجربة."
        />
        <ol className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {process.map((step, i) => (
            <Reveal
              as="li"
              key={step.title}
              delay={i * 60}
              className={i === process.length - 1 ? "sm:col-span-2 lg:col-span-1" : ""}
            >
              <div className="group h-full rounded-lg border border-border bg-card p-8 hover:border-sage">
                <div className="flex items-center gap-4">
                  <span className="heading-display text-5xl text-sage group-hover:text-forest">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="h-px flex-1 bg-border" />
                </div>
                <h3 className="mt-6 text-xl font-bold text-sabq">{step.title}</h3>
                <p className="mt-3 leading-loose text-muted-foreground">{step.body}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

function WorkPreview() {
  const items = [
    { img: workEducation, title: "منصات تعليمية", tag: "Education" },
    { img: workClinic, title: "إدارة العيادات", tag: "Healthcare" },
    { img: workBusiness, title: "لوحات إدارة الأعمال", tag: "Business" },
  ];
  return (
    <section className="bg-mist/50 py-24 md:py-32">
      <div className="container-sabq">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionHeading eyebrow="أعمالنا · Work" title="مجالات نبني فيها" />
          <Button asChild variant="outline" size="lg" className="self-start md:self-end">
            <Link href="/work">
              شوف أعمالنا
              <ArrowLeft />
            </Link>
          </Button>
        </div>
        <div className="mt-16 grid gap-5 md:grid-cols-3">
          {items.map((it, i) => (
            <Reveal key={it.title} delay={i * 100}>
              <Link href="/work" className="group block overflow-hidden rounded-lg bg-card">
                <div className="aspect-4/3 overflow-hidden">
                  <Image
                    src={it.img}
                    alt={it.title}
                    sizes="(min-width: 768px) 33vw, 100vw"
                    width={it.img.width}
                    height={it.img.height}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="flex items-center justify-between p-6">
                  <div>
                    <p className="eyebrow text-[11px] text-forest">{it.tag}</p>
                    <h3 className="mt-2 text-xl font-bold text-sabq">{it.title}</h3>
                  </div>
                  <ArrowLeft className="size-5 text-sabq" />
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
