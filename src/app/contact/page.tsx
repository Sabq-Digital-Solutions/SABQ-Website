import type { Metadata } from "next";
import Image from "next/image";
import { ArrowDown, ArrowUp, CheckCircle2, Mail, MessageCircle, Phone, Share2 } from "lucide-react";
import calligraphyPattern from "@/assets/hero-calligraphy-figma.png";
import mapLightImg from "@/assets/home/section-visual-extra.png";
import mapDarkImg from "@/assets/home/section-visual-dark.png";
import { ContactForm } from "@/app/contact/ContactForm";
import { ContactFaq } from "@/features/contact/components/contact-faq";
import { contactMeta } from "@/content/site";
import { canonicalMetadata, openGraphImages } from "@/shared/lib/seo";
import { cn } from "@/shared/lib/utils";

export const metadata: Metadata = {
  ...canonicalMetadata("/contact"),
  title: "تواصل معنا",
  description: "احكِ لنا عن احتياج مشروعك واحجز استشارة أولية مجانية مع فريق سَبْق.",
  openGraph: {
    title: "تواصل معنا | سَبْق SABQ",
    description: "ابدأ مشروعك مع سَبْق: استشارة أولية مجانية لفهم احتياجك واقتراح الحل الأنسب.",
    images: openGraphImages,
  },
  twitter: {
    card: "summary_large_image",
    title: "تواصل معنا | سَبْق SABQ",
    description: "احكِ لنا عن احتياج مشروعك واحجز استشارة أولية مجانية مع فريق سَبْق.",
    images: openGraphImages,
  },
};

const afterSubmitSteps = [
  {
    num: "١",
    title: "نستقبل طلبك.",
    body: "يصل ملخص احتياجك مباشرة للفريق المختص لتحديد موعد تواصل مناسب.",
    highlight: false,
  },
  {
    num: "٢",
    title: "نفهم احتياجك.",
    body: "نستمع لطبيعة عملك، أهدافك، والمشكلات التي تريد معالجتها.",
    highlight: false,
  },
  {
    num: "٣",
    title: "نناقش الحل المناسب.",
    body: "نقارن معك بين المنتجات الجاهزة أو التطوير المخصص بموضوعية.",
    highlight: false,
  },
  {
    num: "٤",
    title: "نحدد الخطوة التالية.",
    body: "تخرج بخارطة بداية واضحة للنطاق والخطوات دون التزام مسبق.",
    highlight: true,
  },
] as const;

export default function ContactPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-sabq-hero relative overflow-hidden border-b border-forest/40 text-cream">
        <Image
          src={calligraphyPattern}
          alt=""
          fill
          quality={50}
          sizes="100vw"
          className="pointer-events-none object-cover opacity-3"
        />

        <div className="container-sabq relative py-10 md:py-12">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-6">
              <span className="inline-flex items-center rounded-full border border-cream/20 bg-charcoal/40 px-4 py-1 text-xs font-medium text-cream/85">
                استشارة مشروعك · ابدأ هنا
              </span>
              <h1 className="type-display-xl text-cream">
                خلّينا نتكلم <span className="text-lime">عن مشروعك.</span>
              </h1>
              <p className="text-lg leading-7.5 text-cream/85">
                احكِ لنا عن احتياجك، وفريق سَبْق هيساعدك تحدد أنسب بداية لمشروعك.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href="#consultation-form"
                  className="sabq-specular inline-flex items-center gap-2 rounded-[10px] bg-lime px-7 py-3.5 text-sm font-medium text-deep shadow-soft transition-colors hover:bg-lime-bright"
                >
                  <span>ابدأ طلب الاستشارة</span>
                  <ArrowDown className="size-4" aria-hidden />
                </a>
                <a
                  href="#after-submit"
                  className="sabq-specular inline-flex items-center justify-center rounded-[10px] border border-cream/25 bg-charcoal/40 px-6 py-3.5 text-sm font-medium text-cream transition-colors hover:border-lime/60"
                >
                  ماذا يحدث بعد الإرسال؟
                </a>
              </div>
            </div>

            <div className="sabq-specular-card rounded-2xl border border-lime/25 bg-charcoal/75 p-6 shadow-card lg:col-span-6">
              <div className="flex items-center justify-between border-b border-sage/20 pb-3 text-xs">
                <span className="font-medium text-cream">جلسة استكشاف وتخطيط المشروع</span>
                <span className="rounded-full bg-deep px-3 py-1 text-lime">جلسة استكشافية</span>
              </div>

              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-cream/15 bg-deep/70 p-4">
                  <p className="text-xs font-medium text-lime">١ · فهم الوضع الحالي</p>
                  <p className="mt-1.5 text-sm font-medium text-cream">فهم طبيعة النشاط</p>
                  <p className="mt-1 text-xs leading-5 text-cream/75">
                    مراجعة طريقة الشغل الحالية وتحديد نقاط التحسين.
                  </p>
                </div>
                <div className="rounded-xl border border-cream/15 bg-deep/70 p-4">
                  <p className="text-xs font-medium text-lime">٢ · تحديد الاتجاه</p>
                  <p className="mt-1.5 text-sm font-medium text-cream">تحديد المسار الأنسب</p>
                  <p className="mt-1 text-xs leading-5 text-cream/75">
                    أنسب حل تقني لطبيعة عملك وحجم فريقك.
                  </p>
                </div>
              </div>

              <div className="mt-4 flex items-center gap-2 rounded-lg border border-sage/20 bg-deep/50 px-4 py-2.5 text-xs text-cream/85">
                <CheckCircle2 className="size-4 shrink-0 text-lime" aria-hidden />
                <span>لا يشترط أن تكون مواصفاتك التقنية مكتملة قبل التواصل</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Form & Sidebar */}
      <section className="bg-background py-16 md:py-24">
        <div className="container-sabq grid items-stretch gap-10 lg:grid-cols-12">
          <ContactForm />

          <aside className="flex h-full flex-col gap-6 lg:col-span-5">
            <div className="sabq-specular-card rounded-xl border border-border bg-card p-6 shadow-soft">
              <div className="flex items-center justify-between border-b border-border pb-3">
                <h2 className="text-base font-medium text-foreground">قنوات التواصل المباشرة</h2>
                <span className="text-xs text-muted-foreground dark:text-sage">قنوات التواصل</span>
              </div>

              <div className="mt-4 space-y-3">
                <a
                  href={`mailto:${contactMeta.email}`}
                  className="flex items-center justify-between rounded-lg border border-border bg-background p-4 transition-colors hover:border-outline dark:bg-surface-elevated"
                >
                  <div>
                    <p className="text-sm font-medium text-foreground">البريد الإلكتروني</p>
                    <p className="mt-0.5 text-xs text-muted-foreground" dir="ltr">
                      {contactMeta.email}
                    </p>
                  </div>
                  <Mail className="size-4 text-forest dark:text-lime" aria-hidden />
                </a>

                <a
                  href={`tel:${contactMeta.phone.replace(/\s+/g, "")}`}
                  className="flex items-center justify-between rounded-lg border border-border bg-background p-4 transition-colors hover:border-outline dark:bg-surface-elevated"
                >
                  <div>
                    <p className="text-sm font-medium text-foreground">رقم التواصل</p>
                    <p className="mt-0.5 text-xs text-muted-foreground" dir="ltr">
                      {contactMeta.phone}
                    </p>
                  </div>
                  <Phone className="size-4 text-forest dark:text-lime" aria-hidden />
                </a>

                <a
                  href={`https://wa.me/${contactMeta.whatsapp.replace(/[^\d]/g, "")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-lg border border-border bg-background p-4 transition-colors hover:border-outline dark:bg-surface-elevated"
                >
                  <div>
                    <p className="text-sm font-medium text-foreground">واتساب الأعمال</p>
                    <p className="mt-0.5 text-xs text-muted-foreground" dir="ltr">
                      {contactMeta.whatsapp}
                    </p>
                  </div>
                  <MessageCircle className="size-4 text-forest dark:text-lime" aria-hidden />
                </a>

                <div className="flex items-center justify-between rounded-lg border border-border bg-background p-4 dark:bg-surface-elevated">
                  <div>
                    <p className="text-sm font-medium text-foreground">الحسابات المهنية</p>
                    <p className="mt-0.5 text-xs text-muted-foreground" dir="ltr">
                      linkedin.com/company/sabq
                    </p>
                  </div>
                  <Share2 className="size-4 text-forest dark:text-lime" aria-hidden />
                </div>
              </div>
            </div>

            <div className="sabq-specular-card flex flex-1 flex-col justify-between rounded-xl border border-forest bg-deep p-6 text-cream dark:border-border dark:bg-card">
              <div>
                <div className="flex items-center justify-between border-b border-sage/20 pb-3 text-xs">
                  <span className="font-medium text-cream">التغطية الجغرافية</span>
                  <span className="text-lime">مصر والخليج</span>
                </div>
                <div className="mt-4 flex items-center justify-between rounded-lg border border-sage/20 bg-charcoal/50 px-4 py-3 text-xs">
                  <span className="text-cream/85">مصر</span>
                  <span className="font-medium text-lime">مصر · الخليج</span>
                  <span className="text-cream/85">دول مجلس التعاون الخليجي</span>
                </div>
              </div>

              <div className="sabq-specular-card group relative my-4 aspect-16/10 w-full overflow-hidden rounded-lg border border-sage/20 bg-charcoal">
                <Image
                  src={mapLightImg}
                  alt="خريطة تغطية خدمات سَبْق في مصر والخليج"
                  fill
                  placeholder="blur"
                  quality={75}
                  sizes="(min-width: 1024px) 38vw, 100vw"
                  className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03] dark:hidden"
                />
                <Image
                  src={mapDarkImg}
                  alt="خريطة تغطية خدمات سَبْق في مصر والخليج"
                  fill
                  placeholder="blur"
                  quality={75}
                  sizes="(min-width: 1024px) 38vw, 100vw"
                  className="hidden object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03] dark:block"
                />
              </div>

              <p className="text-xs leading-6 text-cream/80">
                نخدم الشركات والمؤسسات في مصر ودول الخليج العربي مع اجتماعات متابعة عن بُعد وتنسيق
                مرن حسب التوقيت المحلي.
              </p>
            </div>
          </aside>
        </div>
      </section>

      {/* What Happens After */}
      <section
        id="after-submit"
        className="scroll-mt-20 border-y border-border bg-(--surface-white) py-16 md:py-24"
      >
        <div className="container-sabq space-y-10">
          <div>
            <p className="text-xs font-medium tracking-[0.4px] text-muted-foreground dark:text-sage">
              ماذا يحدث بعد ذلك
            </p>
            <h2 className="type-headline-lg mt-2 text-foreground">ماذا يحدث بعد إرسال طلبك؟</h2>
            <p className="mt-2 text-base text-muted-foreground">
              أربع خطوات منظمة تضمن أن تخرج من أول تواصل برؤية واضحة لمشروعك.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {afterSubmitSteps.map((step) => (
              <article
                key={step.num}
                className={cn(
                  "sabq-specular-card rounded-xl border p-6",
                  step.highlight
                    ? "border-lime-deep bg-lime-soft text-deep"
                    : "border-border bg-background text-foreground dark:bg-card",
                )}
              >
                <span
                  className={cn(
                    "text-2xl font-bold",
                    step.highlight ? "text-deep" : "text-lime-deep dark:text-lime",
                  )}
                >
                  {step.num}
                </span>
                <h3 className="mt-3 text-lg font-medium">{step.title}</h3>
                <p className={cn("mt-2 text-sm leading-6", step.highlight ? "text-deep/85" : "text-muted-foreground")}>
                  {step.body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="bg-background py-16 md:py-24">
        <div className="container-sabq grid items-start gap-10 lg:grid-cols-12">
          <div className="space-y-3 lg:col-span-4">
            <p className="text-xs font-medium tracking-[0.4px] text-muted-foreground dark:text-sage">
              الأسئلة الشائعة
            </p>
            <h2 className="type-headline-lg text-foreground">أسئلة شائعة</h2>
            <p className="text-sm leading-6 text-muted-foreground">
              إجابات صريحة حول الاستشارة الأولى، تحديد النطاق، وآلية التسعير والمدة الزمنية.
            </p>
          </div>

          <div className="lg:col-span-8">
            <ContactFaq />
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="bg-sabq-cta border-t border-forest/40 py-16 text-cream md:py-20">
        <div className="container-sabq flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div className="space-y-2">
            <p className="text-xs font-medium tracking-[0.4px] text-lime">خلّينا نتكلم</p>
            <h2 className="type-display-lg text-cream">كل مشروع ناجح يبدأ بمحادثة.</h2>
            <p className="text-lg leading-7.5 text-cream/85">
              نحن مستعدون للاستماع إلى فكرتك ومساعدتك في اختيار أنسب نقطة انطلاق.
            </p>
          </div>
          <a
            href="#consultation-form"
            className="inline-flex shrink-0 items-center gap-2 rounded-[10px] bg-lime px-7 py-3.5 text-sm font-medium text-deep shadow-soft transition-colors hover:bg-lime-bright"
          >
            <span>ابدأ المحادثة</span>
            <ArrowUp className="size-4" aria-hidden />
          </a>
        </div>
      </section>
    </>
  );
}
