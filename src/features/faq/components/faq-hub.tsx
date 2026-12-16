"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowLeft, ChevronDown, Search } from "lucide-react";
import calligraphyPattern from "@/assets/hero-calligraphy-figma.png";
import { ROUTES } from "@/routes";
import { Button } from "@/shared/ui/button";
import { cn } from "@/shared/lib/utils";
import { Reveal } from "@/shared/components/reveal";

type FaqItem = { category: string; q: string; a: string };

const categories = [
  { id: "all", label: "جميع الأسئلة", count: "٢١" },
  { id: "about", label: "عن سَبْق", count: "٣" },
  { id: "services", label: "الخدمات والحلول", count: "٣" },
  { id: "custom", label: "التطوير المخصص", count: "٣" },
  { id: "pharmacy", label: "متاجر الصيدليات", count: "٣" },
  { id: "process", label: "مراحل العمل", count: "٣" },
  { id: "support", label: "الدعم والصيانة", count: "٣" },
  { id: "pricing", label: "الأسعار والتعاقد", count: "٣" },
] as const;

const faqItems: FaqItem[] = [
  {
    category: "about",
    q: "ما الذي يميز سَبْق عن شركات البرمجة التقليدية؟",
    a: "تركز سَبْق على فهم طبيعة عملك وأهدافك التشغيلية أولًا قبل اقتراح أي حل تقني، وتجمع بين التطوير البرمجي المخصص، الأنظمة القطاعية المتكاملة، وبناء الهوية الرقمية تحت سقف واحد.",
  },
  {
    category: "about",
    q: "ما المناطق الجغرافية التي تخدمها سَبْق؟",
    a: "نخدم الشركات والمؤسسات والعيادات والأكاديميات في مصر ودول مجلس التعاون الخليجي مع تنسيق مرن واجتماعات متابعة عن بُعد.",
  },
  {
    category: "about",
    q: "هل تعملون مع المشاريع الناشئة أم المؤسسات القائمة؟",
    a: "نعمل مع كليهما: نساعد المشاريع الناشئة على الانطلاق السريع بنسخة أولية قابلة للتوسع، ونبني للمؤسسات القائمة أنظمة مخصصة متكاملة.",
  },
  {
    category: "services",
    q: "ما المجالات الرئيسية التي تغطيها خدمات سَبْق؟",
    a: "تطوير البرمجيات المخصصة، متاجر الصيدليات الإلكترونية، الأنظمة التعليمية، أنظمة إدارة العيادات، منصات المحتوى والأعمال، والهوية والخدمات الإبداعية.",
  },
  {
    category: "services",
    q: "هل يمكن الجمع بين الهوية البصرية وتطوير النظام في مشروع واحد؟",
    a: "نعم بالتأكيد، لدينا فريق متكامل يربط بين الهوية البصرية وتصميم واجهات الاستخدام RTL والتنفيذ البرمجي.",
  },
  {
    category: "services",
    q: "كيف أختار الخدمة المناسبة إذا لم تكن لدي خلفية تقنية؟",
    a: "لا تحتاج أي خلفية تقنية؛ في المكالمة الاستكشافية الأولى نسمع منك طبيعة عملك ونقترح عليك المسار الأنسب بوضوح.",
  },
  {
    category: "custom",
    q: "متى يكون التطوير المخصص هو الخيار الأفضل لمشروعي؟",
    a: "عندما تكون لديك عمليات خاصة أو تدفقات عمل تميّزك في السوق ولا تغطيها البرامج الجاهزة، أو عندما تحتاج ملكية كاملة للكود.",
  },
  {
    category: "custom",
    q: "هل يمكن البدء بنسخة أولية ثم التوسع لاحقًا؟",
    a: "نعم، نصمم البنية البرمجية على مراحل بحيث تنطلق بالأساسيات المهمة ثم تضيف الوحدات والمزايا مع نمو مشروعك.",
  },
  {
    category: "custom",
    q: "هل يمكن ربط النظام المخصص بأدوات أو خدمات نستخدمها حاليًا؟",
    a: "نعم، نربط أنظمتنا ببوابات الدفع، الفوترة الإلكترونية، برامج المحاسبة، وخدمات الرسائل أو الخرائط.",
  },
  {
    category: "pharmacy",
    q: "هل يدعم متجر الصيدلية رفع صورة الروشتة الطبية؟",
    a: "نعم، يرفع العميل صورة الوصفة الطبية ليراجعها الصيدلي ويؤكد الأصناف والبدائل والأسعار قبل إتمام الطلب.",
  },
  {
    category: "pharmacy",
    q: "هل يمكن ربط المتجر بمخزون الصيدلية وتعدد الفروع؟",
    a: "نعم، يتم مزامنة المخزون والأسعار مع نظام الصيدلية وتوجيه كل طلب تلقائيًا لأقرب فرع متاح للتوصيل.",
  },
  {
    category: "pharmacy",
    q: "هل يقتصر المتجر على الأدوية فقط أم يشمل منتجات العناية؟",
    a: "يشمل الأدوية ومنتجات العناية بالبشرة والشعر والتجميل والمكملات مع أقسام وعروض مخصصة لزيادة المبيعات.",
  },
  {
    category: "process",
    q: "كيف تسير رحلة العمل مع سَبْق من البداية؟",
    a: "تمر بسبع مراحل واضحة: الاكتشاف، الاقتراح، التخطيط، التنفيذ، التسليم، الدعم، ثم التطوير المستمر.",
  },
  {
    category: "process",
    q: "هل أستطيع متابعة التقدم قبل التسليم النهائي؟",
    a: "نعم، نوفر عروضًا مرحلية وروابط معاينة حية لمتابعة كل جزء ومراجعته أولًا بأول.",
  },
  {
    category: "process",
    q: "هل تشمل مرحلة التسليم تدريب الفريق؟",
    a: "نعم، نقدم جلسات تدريبية مبسطة لفريقك مع دليل تشغيل واضح لضمان سهولة الاستخدام من اليوم الأول.",
  },
  {
    category: "support",
    q: "ماذا يحدث إذا احتجت مساعدة بعد إطلاق المشروع؟",
    a: "تستمر معنا عبر قناة دعم فني مباشرة لمتابعة أي استفسار تشغيلي أو عطل طارئ بسرعة.",
  },
  {
    category: "support",
    q: "هل تتولون التحديثات والتحسينات المستقبلية؟",
    a: "نعم، نوفر خطط صيانة وتطوير مستمر تواكب التوسعات والمتطلبات الجديدة في نشاطك.",
  },
  {
    category: "support",
    q: "هل يشمل الدعم معالجة مشاكل الشغل اليومي؟",
    a: "نعم، نساعد فريقك في حل أي عقبات تقنية أو استفسارات استخدام لضمان استمرارية العمل بسلاسة.",
  },
  {
    category: "pricing",
    q: "لماذا لا توجد أسعار ثابتة معلنة للأنظمة المخصصة؟",
    a: "لأن كل نظام مخصص يختلف في حجمه وتفاصيله وتكاملاته؛ لذا نحدد التكلفة بعد فهم احتياجك بدقة حتى لا تدفع مقابل ما لا تحتاجه.",
  },
  {
    category: "pricing",
    q: "كيف يتم الاتفاق على تفاصيل الشغل والتسليمات؟",
    a: "بوثيقة نطاق عمل واضحة تحدد المخرجات، الجدول الزمني، مراحل الدفع، ومعايير القبول قبل بدء التنفيذ.",
  },
  {
    category: "pricing",
    q: "هل الاستشارة الأولى مجانية وبدون التزام؟",
    a: "نعم، الجلسة الاستكشافية الأولى مجانية بالكامل وتهدف لمساعدتك على تحديد أنسب نقطة بداية.",
  },
];

const categoryLabelMap: Record<string, string> = Object.fromEntries(
  categories.map((c) => [c.id, c.label]),
);

export function FaqHub() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [query, setQuery] = useState("");
  const [openQuestion, setOpenQuestion] = useState<string | null>(faqItems[0]?.q ?? null);

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return faqItems.filter((item) => {
      const matchesCat = selectedCategory === "all" || item.category === selectedCategory;
      const matchesQuery =
        !normalized ||
        item.q.toLowerCase().includes(normalized) ||
        item.a.toLowerCase().includes(normalized);
      return matchesCat && matchesQuery;
    });
  }, [selectedCategory, query]);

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
        <div className="container-sabq relative space-y-6 py-10 text-center md:py-12">
          <Reveal immediate variant="fade-up" className="mx-auto max-w-2xl space-y-4">
            <span className="inline-flex items-center rounded-full border border-cream/20 bg-charcoal/40 px-4 py-1 text-xs font-medium text-cream/85">
              مركز المعرفة · الأسئلة الشائعة
            </span>
            <h1 className="type-display-xl text-cream">
              كل اللي محتاج تعرفه <span className="text-lime">قبل ما تبدأ.</span>
            </h1>
            <p className="text-lg leading-7.5 text-cream/85">
              جمعنالك إجابات لأهم الأسئلة المتعلقة بخدمات سَبْق وطريقة العمل.
            </p>
          </Reveal>

          <Reveal
            immediate
            variant="fade-up"
            delay={120}
            className="mx-auto max-w-2xl rounded-2xl border border-lime/25 bg-charcoal/80 p-5 text-start shadow-card"
          >
            <label htmlFor="faq-search" className="mb-2 block text-xs font-medium text-cream/80">
              ابحث في الأسئلة الشائعة
            </label>
            <div className="relative">
              <Search
                className="pointer-events-none absolute inset-s-4 top-1/2 size-4 -translate-y-1/2 text-sage"
                aria-hidden
              />
              <input
                id="faq-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="ابحث بكلمة مفتاحية مثل: مخصص، صيدلية، دعم..."
                className="w-full rounded-[10px] border border-cream/15 bg-deep/80 py-3 pe-4 ps-11 text-sm text-cream placeholder:text-cream/50 focus:border-lime focus:outline-none"
              />
            </div>
            <div className="mt-3 flex items-center justify-between text-xs">
              <span className="text-cream/70">تصفح حسب التصنيف أو اكتب للبحث الفوري</span>
              <span className="font-medium text-lime">{filtered.length} سؤال وجواب</span>
            </div>
          </Reveal>
        </div>
      </section>

      {/* FAQ Body */}
      <section className="bg-background py-16 md:py-24">
        <div className="container-sabq grid items-start gap-8 lg:grid-cols-12">
          <Reveal
            variant="fade-up"
            className="rounded-xl border border-border bg-card p-5 lg:sticky lg:top-28 lg:col-span-4"
          >
            <div className="flex items-center justify-between border-b border-border pb-3">
              <h2 className="text-base font-medium text-foreground">التصنيفات</h2>
              <span className="text-xs text-muted-foreground dark:text-sage">التصنيفات</span>
            </div>
            <div className="mt-3 space-y-1.5">
              {categories.map((cat) => {
                const active = selectedCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setSelectedCategory(cat.id)}
                    className={cn(
                      "sabq-specular flex w-full cursor-pointer items-center justify-between rounded-[10px] px-3.5 py-2.5 text-sm font-medium transition-colors",
                      active
                        ? "bg-deep text-cream dark:bg-primary dark:text-primary-foreground"
                        : "text-foreground hover:bg-surface-secondary",
                    )}
                  >
                    <span>{cat.label}</span>
                    <span
                      className={cn(
                        "text-xs",
                        active
                          ? "text-lime dark:text-primary-foreground/80"
                          : "text-muted-foreground",
                      )}
                    >
                      {cat.count}
                    </span>
                  </button>
                );
              })}
            </div>
          </Reveal>

          <div key={selectedCategory} className="animate-sabq-panel space-y-3 lg:col-span-8">
            {filtered.length === 0 ? (
              <Reveal
                variant="fade-in"
                className="rounded-xl border border-border bg-card p-10 text-center text-muted-foreground"
              >
                لا توجد أسئلة مطابقة لبحثك حاليًا. جرّب كلمة أخرى أو تواصل معنا مباشرة.
              </Reveal>
            ) : (
              filtered.map((item, i) => {
                const isOpen = openQuestion === item.q;
                return (
                  <Reveal key={item.q} variant="fade-up" delay={Math.min(i * 40, 320)}>
                    <div className="sabq-specular-card rounded-xl border border-border bg-card">
                      <button
                        type="button"
                        onClick={() => setOpenQuestion(isOpen ? null : item.q)}
                        className="flex w-full cursor-pointer items-center justify-between gap-4 p-5 text-start"
                      >
                        <div>
                          <span className="block text-xs font-medium text-muted-foreground dark:text-sage">
                            {categoryLabelMap[item.category]}
                          </span>
                          <span className="mt-1 block text-base font-medium text-foreground">
                            {item.q}
                          </span>
                        </div>
                        <ChevronDown
                          className={cn(
                            "size-4 shrink-0 text-muted-foreground transition-transform duration-240 ease-[cubic-bezier(0.22,1,0.36,1)]",
                            isOpen && "rotate-180",
                          )}
                          aria-hidden
                        />
                      </button>
                      {isOpen && (
                        <p className="px-5 pb-5 text-sm leading-6.5 text-muted-foreground">
                          {item.a}
                        </p>
                      )}
                    </div>
                  </Reveal>
                );
              })
            )}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-sabq-cta border-t border-forest/40 py-16 text-cream md:py-20">
        <div className="container-sabq flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <Reveal variant="fade-up" className="space-y-2">
            <p className="text-xs font-medium tracking-[0.4px] text-lime">هل لديك أسئلة أخرى؟</p>
            <h2 className="type-display-lg text-cream">لم تجد إجابة سؤالك؟ تواصل معنا.</h2>
            <p className="text-lg leading-7.5 text-cream/85">
              فريق سَبْق جاهز للإجابة على استفساراتك ومساعدتك في تحديد الخطوة التالية لمشروعك.
            </p>
          </Reveal>
          <Reveal variant="fade-up" delay={120} className="shrink-0">
            <Button asChild variant="lime" size="xl">
              <Link href={ROUTES.contact}>
                <span>تواصل معنا</span>
                <ArrowLeft className="size-4" aria-hidden />
              </Link>
            </Button>
          </Reveal>
        </div>
      </section>
    </>
  );
}
