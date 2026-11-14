import type { Metadata } from "next";
import { PageHero } from "@/components/site/PageHero";
import { ContactForm } from "./ContactForm";
import { canonicalMetadata, openGraphImages } from "@/lib/seo";

export const metadata: Metadata = {
  ...canonicalMetadata("/contact"),
  title: "تواصل معنا",
  description: "احكِ لنا عن احتياج مشروعك واحجز استشارة أولية مجانية مع فريق سبق.",
  openGraph: {
    title: "تواصل معنا | سَبْق SABQ",
    description: "ابدأ مشروعك مع سبق: استشارة أولية مجانية لفهم احتياجك واقتراح الحل الأنسب.",
    images: openGraphImages,
  },
  twitter: {
    card: "summary_large_image",
    title: "تواصل معنا | سَبْق SABQ",
    description: "احكِ لنا عن احتياج مشروعك واحجز استشارة أولية مجانية مع فريق سبق.",
    images: openGraphImages,
  },
};

const steps = [
  { title: "نستلم رسالتك", body: "ونراجع تفاصيل احتياجك." },
  { title: "مكالمة تعارف", body: "نفهم نشاطك وأهدافك بشكل أعمق." },
  { title: "اقتراح واضح", body: "الحل الأنسب مع النطاق والمدة والتكلفة." },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="تواصل معنا · Contact"
        title={
          <>
            احكِ لنا عن <span className="text-sage">احتياج مشروعك</span>
          </>
        }
        lead="نبدأ بفهم احتياجك، ثم نحدد معك الحل الأنسب: نظام جاهز أو تطوير مخصص."
      />

      <section className="py-24 md:py-32">
        <div className="container-sabq grid gap-12 lg:grid-cols-12">
          <ContactForm />

          <aside className="lg:col-span-5">
            <div className="relative h-full overflow-hidden rounded-lg bg-sabq p-10 text-on-dark md:p-12">
              <div className="pattern-calligraphy pointer-events-none absolute inset-0 text-cream/8" aria-hidden />
              <div className="relative">
                <p className="eyebrow text-sage">What happens next</p>
                <h3 className="heading-display mt-4 text-3xl text-cream">إيه اللي بيحصل بعد كده؟</h3>
                <ol className="mt-10 space-y-8">
                  {steps.map((s, i) => (
                    <li key={s.title} className="flex gap-5">
                      <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-sage/50 font-black text-sage">
                        {i + 1}
                      </span>
                      <div>
                        <p className="text-xl font-bold text-cream">{s.title}</p>
                        <p className="mt-1 text-on-dark-muted">{s.body}</p>
                      </div>
                    </li>
                  ))}
                </ol>
                <div className="mt-12 border-t border-cream/10 pt-8">
                  <p className="eyebrow text-xs text-sage">نخدم</p>
                  <p className="mt-3 text-lg text-cream">مصر ودول الخليج والعالم العربي</p>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
