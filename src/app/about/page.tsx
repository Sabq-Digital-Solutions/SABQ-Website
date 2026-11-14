import type { Metadata } from "next";
import { Compass, Target, Eye } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";
import { CtaBand } from "@/components/site/CtaBand";
import { Logo } from "@/components/site/Logo";
import { values } from "@/content/site";
import { canonicalMetadata, openGraphImages } from "@/lib/seo";

export const metadata: Metadata = {
  ...canonicalMetadata("/about"),
  title: "من نحن",
  description: "تعرّف على سبق: شريك تقني وإبداعي يمكّن الأعمال من التقدّم بالتكنولوجيا والإبداع.",
  openGraph: {
    title: "من نحن | سَبْق SABQ",
    description: "رؤيتنا ورسالتنا وقيمنا: فهم العميل، البساطة، الجودة، والشراكة.",
    images: openGraphImages,
  },
  twitter: {
    card: "summary_large_image",
    title: "من نحن | سَبْق SABQ",
    description: "تعرّف على سبق: شريك تقني وإبداعي يمكّن الأعمال من التقدّم بالتكنولوجيا والإبداع.",
    images: openGraphImages,
  },
};

const brandUnits = [
  { name: "SABQ Technology", body: "تطوير البرمجيات والحلول الرقمية." },
  { name: "SABQ Products", body: "المنتجات الرقمية وأنظمة SaaS." },
  { name: "SABQ Branding", body: "استراتيجية العلامات التجارية والهوية والخدمات الإبداعية." },
];

const traits = ["ذكية", "احترافية", "قريبة", "مبتكرة", "واثقة", "عملية"];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="من نحن · About SABQ"
        title={
          <>
            تمكين الأعمال من التقدّم <span className="text-sage">بالتكنولوجيا والإبداع.</span>
          </>
        }
        lead="سَبْق شريكك في تطوير أعمالك رقميًا؛ نصمم ونطوّر حلولًا برمجية ومنصات رقمية تساعدك على تنظيم عملياتك، وتسهيل إدارة أعمالك، وتقديم تجربة أفضل لعملائك."
      />

      <section className="py-24 md:py-32">
        <div className="container-sabq grid items-center gap-16 md:grid-cols-2">
          <Reveal>
            <div className="relative grid aspect-square max-w-md place-items-center overflow-hidden rounded-lg bg-sabq p-16">
              <div className="pattern-calligraphy pointer-events-none absolute inset-0 text-cream/10" aria-hidden />
              <Logo tone="cream" variant="full" className="relative w-full" />
            </div>
          </Reveal>
          <Reveal delay={120}>
            <SectionHeading
              eyebrow="الاسم · The name"
              title="سَبْق: التقدّم والأسبقية"
              lead="يحمل الاسم معنى الحركة إلى الأمام والطموح والإنجاز. ودورنا أن نساعد الأعمال على التقدّم من خلال التكنولوجيا والحلول الرقمية، بدلًا من الاكتفاء بمواكبة التغيير."
            />
            <p className="mt-6 text-lg leading-loose text-muted-foreground">
              نخدم الشركات الناشئة والصغيرة والمتوسطة في مصر ودول الخليج، ونطمح لبناء منظومة متكاملة تجمع بين
              التقنية والإبداع في العالم العربي.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-mist/50 py-24 md:py-32">
        <div className="container-sabq grid gap-5 md:grid-cols-3">
          {[
            {
              icon: Target,
              label: "الغرض · Purpose",
              body: "تمكين أصحاب الأعمال من إدارة أعمالهم وتطويرها بسهولة وكفاءة، بحلول تقلل التعقيد وتنظم العمليات وتحسن التواصل مع العملاء.",
            },
            {
              icon: Eye,
              label: "الرؤية · Vision",
              body: "أن تصبح سَبْق علامة رائدة في الحلول الرقمية وتطوير البرمجيات في العالم العربي.",
            },
            {
              icon: Compass,
              label: "الرسالة · Mission",
              body: "حلول برمجية ومنصات ومنتجات SaaS تتمحور حول احتياجات العملاء الفعلية، بتنفيذ عالي الجودة وتجربة استخدام سهلة ودعم مستمر.",
            },
          ].map((c, i) => (
            <Reveal key={c.label} delay={i * 100}>
              <article className={i === 1 ? "h-full rounded-lg bg-sabq p-10 text-on-dark" : "h-full rounded-lg bg-card p-10"}>
                <span
                  className={
                    i === 1
                      ? "grid h-14 w-14 place-items-center rounded-md bg-forest text-sage"
                      : "grid h-14 w-14 place-items-center rounded-md bg-mist text-sabq"
                  }
                >
                  <c.icon className="size-6" />
                </span>
                <p className={i === 1 ? "eyebrow mt-8 text-sage" : "eyebrow mt-8 text-forest"}>{c.label}</p>
                <p className={i === 1 ? "mt-4 text-lg leading-loose text-cream" : "mt-4 text-lg leading-loose text-sabq"}>
                  {c.body}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="py-24 md:py-32">
        <div className="container-sabq">
          <SectionHeading eyebrow="القيم · Values" title="ما نؤمن به في كل مشروع" />
          <ul className="mt-16 grid gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <Reveal as="li" key={v.title} delay={i * 60} className="bg-background p-8 hover:bg-card">
                <span className="eyebrow text-xs text-forest">0{i + 1}</span>
                <h3 className="mt-5 text-2xl font-bold text-sabq">{v.title}</h3>
                <p className="mt-3 leading-loose text-muted-foreground">{v.body}</p>
              </Reveal>
            ))}
            <li className="hidden bg-sage p-8 lg:flex lg:flex-col lg:justify-end">
              <p className="heading-display text-2xl text-deep">احترافية وقريبة من العميل.</p>
            </li>
          </ul>
        </div>
      </section>

      <section className="relative overflow-hidden bg-deep py-24 text-on-dark md:py-32">
        <div className="pattern-calligraphy pointer-events-none absolute inset-0 text-cream/6" aria-hidden />
        <div className="container-sabq relative grid gap-16 lg:grid-cols-2">
          <div>
            <SectionHeading
              tone="dark"
              eyebrow="الشخصية · Personality"
              title="خبراء موثوقون، بلغة قريبة ومفهومة"
              lead="نشرح الحلول التقنية ببساطة ونربطها بفائدتك، ونتعامل بشفافية في النطاق والتكلفة والجدول الزمني."
            />
            <div className="mt-10 flex flex-wrap gap-3">
              {traits.map((t) => (
                <span key={t} className="border border-sage/40 px-5 py-2 font-bold text-cream">
                  {t}
                </span>
              ))}
            </div>
          </div>
          <div>
            <p className="eyebrow text-sage">هيكل العلامة · Brand structure</p>
            <ul className="mt-8 space-y-4">
              {brandUnits.map((u, i) => (
                <Reveal as="li" key={u.name} delay={i * 100}>
                  <div className="flex items-center gap-6 rounded-lg bg-sabq p-8">
                    <span className="heading-display text-4xl text-sage">0{i + 1}</span>
                    <div>
                      <p className="text-xl font-bold text-cream" dir="ltr">
                        {u.name}
                      </p>
                      <p className="mt-1 text-on-dark-muted">{u.body}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <CtaBand title="ابدأ تطوير أعمالك مع سَبْق" />
    </>
  );
}
