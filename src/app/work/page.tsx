import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { CtaBand } from "@/components/site/CtaBand";
import { cn } from "@/lib/utils";
import workEducation from "@/assets/work-education.jpg";
import workClinic from "@/assets/work-clinic.jpg";
import workBusiness from "@/assets/work-business.jpg";
import { canonicalMetadata, openGraphImages } from "@/lib/seo";

export const metadata: Metadata = {
  ...canonicalMetadata("/work"),
  title: "أعمالنا",
  description: "مجالات تبني فيها سبق: منصات تعليمية، أنظمة إدارة العيادات، ولوحات إدارة الأعمال.",
  openGraph: {
    title: "أعمالنا | سَبْق SABQ",
    description: "نماذج من المجالات التي نصمم ونطوّر فيها حلولًا رقمية.",
    images: openGraphImages,
  },
  twitter: {
    card: "summary_large_image",
    title: "أعمالنا | سَبْق SABQ",
    description: "مجالات تبني فيها سبق: منصات تعليمية، أنظمة إدارة العيادات، ولوحات إدارة الأعمال.",
    images: openGraphImages,
  },
};

const items = [
  {
    img: workEducation,
    tag: "Education",
    title: "منصات تعليمية متكاملة",
    body: "منصة تجمع الدورات والمحتوى ومتابعة تقدم المتعلمين، مع تجربة واضحة على اللابتوب والتابلت.",
    chips: ["إدارة الدورات", "تتبع التقدم", "تجربة عربية"],
  },
  {
    img: workClinic,
    tag: "Healthcare",
    title: "أنظمة إدارة العيادات",
    body: "مواعيد اليوم، ملفات المرضى، وتنظيم عمل الفريق الطبي من شاشة واحدة على مكتب الاستقبال.",
    chips: ["جدولة المواعيد", "ملفات المرضى", "تذكيرات"],
  },
  {
    img: workBusiness,
    tag: "Business",
    title: "لوحات إدارة الأعمال",
    body: "الطلبات والعملاء ومهام الفريق والتقارير في لوحة تحكم واحدة، لرؤية أوضح وقرارات أسرع.",
    chips: ["الطلبات والعملاء", "مهام الفريق", "تقارير"],
  },
];

export default function WorkPage() {
  return (
    <>
      <PageHero
        eyebrow="أعمالنا · Work"
        title={
          <>
            مجالات <span className="text-sage">نبني فيها</span>
          </>
        }
        lead="نماذج توضح نوعية الحلول التي نصممها ونطورها. دراسات الحالة التفصيلية لمشاريع عملائنا قريبًا."
      />

      <section className="py-24 md:py-32">
        <div className="container-sabq space-y-24 md:space-y-32">
          {items.map((it, i) => (
            <Reveal key={it.title}>
              <article className="grid items-center gap-10 md:grid-cols-12 md:gap-16">
                <div className={cn("overflow-hidden rounded-lg md:col-span-7", i % 2 === 1 && "md:order-2")}>
                  <Image
                    src={it.img}
                    alt={it.title}
                    sizes="(min-width: 768px) 58vw, 100vw"
                    width={it.img.width}
                    height={it.img.height}
                    className="aspect-4/3 w-full object-cover"
                  />
                </div>
                <div className="md:col-span-5">
                  <span className="heading-display text-6xl text-sage">0{i + 1}</span>
                  <p className="eyebrow mt-6 text-forest">{it.tag}</p>
                  <h2 className="heading-display mt-4 text-3xl text-sabq md:text-5xl">{it.title}</h2>
                  <p className="mt-6 text-lg leading-loose text-muted-foreground">{it.body}</p>
                  <div className="mt-8 flex flex-wrap gap-2">
                    {it.chips.map((c) => (
                      <span key={c} className="rounded-sm bg-mist px-4 py-2 text-sm font-bold text-sabq">
                        {c}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <CtaBand title="مشروعك ممكن يكون الجاي هنا" lead="احكِ لنا عن فكرتك، ونبدأ معك من فهم الاحتياج لحد الإطلاق والدعم." />
    </>
  );
}
