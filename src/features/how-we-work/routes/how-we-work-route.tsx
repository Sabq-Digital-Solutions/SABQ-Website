import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import calligraphyPattern from "@/assets/hero-calligraphy-figma.png";
import aboutPhilosophyImg from "@/assets/about/about-philosophy.png";
import educationSystemsImg from "@/assets/services/education-systems.png";
import { ROUTES } from "@/routes";
import { Button } from "@/shared/ui/button";
import { cn } from "@/shared/lib/utils";

const heroStages = [
  { num: "١", label: "الاكتشاف وفهم العمل" },
  { num: "٢", label: "الاقتراح والمقارنة" },
  { num: "٣", label: "التخطيط وتحديد المطلوب" },
  { num: "٤", label: "التنفيذ والمراجعة" },
  { num: "٥", label: "التسليم والتشغيل" },
  { num: "٦", label: "الدعم المستمر" },
  { num: "٧", label: "التطوير والتحسين المستمر" },
] as const;

const jumpLinks = [
  { id: "stage-1", label: "١ الاكتشاف" },
  { id: "stage-2", label: "٢ الاقتراح" },
  { id: "stage-3", label: "٣ التخطيط" },
  { id: "stage-4", label: "٤ التنفيذ" },
  { id: "stage-5", label: "٥ التسليم" },
  { id: "stage-6", label: "٦ الدعم" },
  { id: "stage-7", label: "٧ التطوير", highlight: true },
] as const;

export function HowWeWorkRoute() {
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

        <div className="container-sabq relative space-y-12 py-16 md:py-24">
          <div className="max-w-3xl space-y-5">
            <span className="inline-flex items-center rounded-full border border-cream/20 bg-charcoal/40 px-4 py-1 text-xs font-medium text-cream/85">
              كيف نعمل · ٧ مراحل واضحة
            </span>
            <h1 className="type-display-xl text-cream">
              رحلة واضحة من أول مكالمة <span className="text-lime">لبعد التسليم.</span>
            </h1>
            <p className="text-lg leading-7.5 text-cream/85">
              جودة التنفيذ لا تنتهي عند التسليم؛ دعمنا جزء من التجربة.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Button asChild variant="lime" size="xl">
                <Link href={ROUTES.contact}>
                  <span>احجز استشارة مجانية</span>
                  <ArrowLeft className="size-4" aria-hidden />
                </Link>
              </Button>
              <a
                href="#journey-stages"
                className="inline-flex items-center justify-center rounded-[10px] border border-cream/25 bg-charcoal/40 px-6 py-3.5 text-sm font-medium text-cream transition-colors hover:border-lime/60"
              >
                استكشف المراحل السبع
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
            {heroStages.map((stage) => (
              <a
                key={stage.num}
                href={`#stage-${["1", "2", "3", "4", "5", "6", "7"][heroStages.indexOf(stage)]}`}
                className="rounded-xl border border-cream/15 bg-charcoal/70 p-4 transition-colors hover:border-lime/50"
              >
                <span className="block text-xs font-medium text-lime">{stage.num}</span>
                <span className="mt-1.5 block text-sm font-medium leading-5.5 text-cream">
                  {stage.label}
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Why Business First */}
      <section className="border-b border-border bg-(--surface-white) py-16 md:py-24">
        <div className="container-sabq grid items-center gap-12 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-6">
            <div>
              <p className="text-xs font-medium tracking-[0.4px] text-muted-foreground dark:text-sage">
                فهم العمل أولًا، لا البرمجة أولًا
              </p>
              <h2 className="type-headline-lg mt-2 text-foreground">
                لماذا نفهم احتياجك التجاري قبل اختيار الحل التقني؟
              </h2>
            </div>

            <p className="text-lg leading-7.5 text-muted-foreground">
              البدء بالبرمجة قبل فهم طريقة الشغل الحقيقية يستهلك الوقت والميزانية في مزايا لا
              يحتاجها الفريق. في سَبْق، ندرس دورة التشغيل والقرارات اليومية أولًا لنحدد هل يكفيك منتج
              جاهز مضبوط أو تحتاج نظامًا مخصصًا.
            </p>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-border bg-background p-5 dark:bg-card">
                <h3 className="text-base font-medium text-foreground">تجنّب التعقيد غير المبرر</h3>
                <p className="mt-1.5 text-sm leading-5.5 text-muted-foreground">
                  نبني فقط ما يخدم فريقك وعملاءك بوضوح.
                </p>
              </div>
              <div className="rounded-xl border border-border bg-background p-5 dark:bg-card">
                <h3 className="text-base font-medium text-foreground">قرار تقني موضوعي</h3>
                <p className="mt-1.5 text-sm leading-5.5 text-muted-foreground">
                  مقارنة صريحة بين الجاهز والمخصص حسب ميزانيتك.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-xl border border-border bg-background shadow-card dark:bg-card">
              <div className="relative aspect-16/10 w-full">
                <Image
                  src={aboutPhilosophyImg}
                  alt="فهم العمل قبل البرمجة"
                  fill
                  placeholder="blur"
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3 p-5">
                <div>
                  <p className="text-sm font-medium text-foreground">
                    الهدف: نظام يعمل مع فريقك لا ضده
                  </p>
                  <p className="text-xs text-muted-foreground">
                    مواءمة الحل التقني مع الواقع الإداري والتشغيلي من اليوم الأول
                  </p>
                </div>
                <span className="rounded-md bg-lime-soft px-3 py-1 text-xs font-medium text-deep dark:bg-surface-elevated dark:text-lime">
                  نبدأ بالاكتشاف
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7 Connected Stages */}
      <section id="journey-stages" className="scroll-mt-20 bg-background py-16 md:py-24">
        <div className="container-sabq space-y-12">
          <div className="space-y-4">
            <p className="text-xs font-medium tracking-[0.4px] text-muted-foreground dark:text-sage">
              سير عمل متواصل ١ → ٧
            </p>
            <h2 className="type-headline-lg text-foreground">
              سبع مراحل مترابطة، كل خطوة واضحة وموثقة
            </h2>
            <p className="text-base leading-6.5 text-muted-foreground">
              مسار عملي يبدأ بفهم نشاطك وينتهي بشراكة تطوير مستمرة بعد الإطلاق.
            </p>

            <div className="flex flex-wrap items-center gap-2 pt-2">
              {jumpLinks.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={cn(
                    "rounded-full border px-3.5 py-1 text-xs font-medium transition-colors",
                    "highlight" in item && item.highlight
                      ? "border-lime-deep bg-lime text-deep"
                      : "border-border bg-card text-foreground hover:border-outline",
                  )}
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>

          <div className="relative space-y-10">
            <div
              className="pointer-events-none absolute inset-y-4 inset-s-1/2 z-0 hidden w-px translate-x-1/2 bg-border lg:block"
              aria-hidden
            />

            {/* Stage 1 */}
            <article id="stage-1" className="grid scroll-mt-24 items-center gap-8 lg:grid-cols-12">
              <div className="space-y-3 lg:col-span-5">
                <span className="text-3xl font-bold text-lime-deep dark:text-lime">١</span>
                <h3 className="type-headline-md text-foreground">الاكتشاف</h3>
                <p className="font-medium text-foreground">نفهم نشاطك وتحدياتك وأهدافك.</p>
                <p className="text-sm leading-6 text-muted-foreground">
                  نبدأ بجلسة استماع منظمة مع فريقك لرسم صورة واضحة للعمليات الحالية، نقاط الاختناق،
                  وما الذي سيحدث فرقًا حقيقيًا بعد الإطلاق.
                </p>
              </div>
              <div className="relative z-10 hidden justify-center lg:col-span-2 lg:flex">
                <span className="grid size-8 place-items-center rounded-full bg-lime text-xs font-bold text-deep ring-4 ring-background">
                  ١
                </span>
              </div>
              <div className="rounded-xl border border-border bg-card p-6 lg:col-span-5">
                <div className="flex items-center justify-between border-b border-border pb-3 text-xs">
                  <span className="font-medium text-foreground">مخرجات مرحلة الاكتشاف</span>
                  <span className="text-muted-foreground">ملخص الاستكشاف</span>
                </div>
                <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
                  <li className="rounded-md bg-background p-3 dark:bg-surface-elevated">
                    تحليل رحلة العميل وفريق التشغيل الحالي
                  </li>
                  <li className="rounded-md bg-background p-3 dark:bg-surface-elevated">
                    تحديد الأولويات العاجلة مقابل المراحل اللاحقة
                  </li>
                </ul>
              </div>
            </article>

            {/* Stage 2 */}
            <article id="stage-2" className="grid scroll-mt-24 items-center gap-8 lg:grid-cols-12">
              <div className="rounded-xl border border-forest bg-deep p-6 text-cream dark:border-border dark:bg-card lg:col-span-5">
                <div className="flex items-center justify-between border-b border-sage/20 pb-3 text-xs">
                  <span className="font-medium text-lime">مقارنة المسار الأنسب</span>
                  <span className="text-sage">مقارنة الخيارات</span>
                </div>
                <div className="mt-4 grid grid-cols-2 gap-3">
                  <div className="rounded-lg border border-sage/25 bg-charcoal/40 p-4">
                    <p className="text-sm font-medium text-cream">منتج جاهز</p>
                    <p className="mt-1 text-xs text-cream/75">انطلاق سريع بتكلفة اشتراك واضحة</p>
                  </div>
                  <div className="rounded-lg bg-lime p-4 text-deep">
                    <p className="text-sm font-medium">تطوير مخصص</p>
                    <p className="mt-1 text-xs text-deep/85">نظام مفصّل حول عملياتك الفريدة</p>
                  </div>
                </div>
              </div>
              <div className="relative z-10 hidden justify-center lg:col-span-2 lg:flex">
                <span className="grid size-8 place-items-center rounded-full bg-lime text-xs font-bold text-deep ring-4 ring-background">
                  ٢
                </span>
              </div>
              <div className="space-y-3 lg:col-span-5">
                <span className="text-3xl font-bold text-lime-deep dark:text-lime">٢</span>
                <h3 className="type-headline-md text-foreground">الاقتراح</h3>
                <p className="font-medium text-foreground">
                  نوضح الخيارات: منتج جاهز أم تطوير مخصص.
                </p>
                <p className="text-sm leading-6 text-muted-foreground">
                  نضع أمامك البدائل المتاحة بشفافية كاملة مع توضيح مزايا كل خيار وتأثيره على الوقت
                  والميزانية، لتتخذ قرارك بناءً على مصلحة مشروعك.
                </p>
              </div>
            </article>

            {/* Stage 3 */}
            <article id="stage-3" className="grid scroll-mt-24 items-center gap-8 lg:grid-cols-12">
              <div className="space-y-3 lg:col-span-5">
                <span className="text-3xl font-bold text-lime-deep dark:text-lime">٣</span>
                <h3 className="type-headline-md text-foreground">التخطيط</h3>
                <p className="font-medium text-foreground">
                  تفاصيل الشغل والتسليمات والمدة والتكلفة بشفافية.
                </p>
                <p className="text-sm leading-6 text-muted-foreground">
                  لا مفاجآت في منتصف الطريق. نوثّق كل شاشة، ميزة، مرحلة تسليم، وجدول دفعات بوضوح قبل
                  كتابة سطر برمجي واحد.
                </p>
              </div>
              <div className="relative z-10 hidden justify-center lg:col-span-2 lg:flex">
                <span className="grid size-8 place-items-center rounded-full bg-lime text-xs font-bold text-deep ring-4 ring-background">
                  ٣
                </span>
              </div>
              <div className="rounded-xl border border-border bg-card p-6 lg:col-span-5">
                <div className="flex items-center justify-between border-b border-border pb-3 text-xs">
                  <span className="font-medium text-foreground">وثيقة نطاق العمل المعتمدة</span>
                  <span className="text-muted-foreground">النطاق والجدول الزمني</span>
                </div>
                <div className="mt-4 grid grid-cols-3 gap-2 text-center text-xs">
                  <div className="rounded-md border border-border bg-background p-3 dark:bg-surface-elevated">
                    <span className="block text-muted-foreground">المرحلة ١</span>
                    <span className="mt-1 block font-medium text-foreground">الواجهات</span>
                  </div>
                  <div className="rounded-md border border-border bg-background p-3 dark:bg-surface-elevated">
                    <span className="block text-muted-foreground">المرحلة ٢</span>
                    <span className="mt-1 block font-medium text-foreground">البرمجة</span>
                  </div>
                  <div className="rounded-md bg-lime-soft p-3 text-deep">
                    <span className="block text-deep/75">المرحلة ٣</span>
                    <span className="mt-1 block font-medium">الإطلاق</span>
                  </div>
                </div>
              </div>
            </article>

            {/* Stage 4 */}
            <article id="stage-4" className="grid scroll-mt-24 items-center gap-8 lg:grid-cols-12">
              <div className="overflow-hidden rounded-xl border border-border bg-card lg:col-span-5">
                <div className="relative aspect-video w-full">
                  <Image
                    src={educationSystemsImg}
                    alt="معاينة أسبوعية على بيئة الاختبار"
                    fill
                    placeholder="blur"
                    sizes="(min-width: 1024px) 42vw, 100vw"
                    className="object-cover"
                  />
                </div>
                <div className="flex items-center justify-between p-4 text-xs">
                  <span className="font-medium text-foreground">
                    معاينة أسبوعية على بيئة الاختبار
                  </span>
                  <span className="rounded-md bg-lime-soft px-2.5 py-1 font-medium text-deep">
                    نسخة تجريبية حية
                  </span>
                </div>
              </div>
              <div className="relative z-10 hidden justify-center lg:col-span-2 lg:flex">
                <span className="grid size-8 place-items-center rounded-full bg-lime text-xs font-bold text-deep ring-4 ring-background">
                  ٤
                </span>
              </div>
              <div className="space-y-3 lg:col-span-5">
                <span className="text-3xl font-bold text-lime-deep dark:text-lime">٤</span>
                <h3 className="type-headline-md text-foreground">التنفيذ</h3>
                <p className="font-medium text-foreground">نطلعك على كل مرحلة ونراجعها معك.</p>
                <p className="text-sm leading-6 text-muted-foreground">
                  لا تختفي عنك الصورة أثناء البناء. تحصل على رابط تجريبي حي لمتابعة التقدم، وتجربة
                  كل وحدة عمل، واعتماد الملاحظات أولًا بأول.
                </p>
              </div>
            </article>

            {/* Stage 5 */}
            <article id="stage-5" className="grid scroll-mt-24 items-center gap-8 lg:grid-cols-12">
              <div className="space-y-3 lg:col-span-5">
                <span className="text-3xl font-bold text-lime-deep dark:text-lime">٥</span>
                <h3 className="type-headline-md text-foreground">التسليم</h3>
                <p className="font-medium text-foreground">تسليم منظم مع شرح الاستخدام والتشغيل.</p>
                <p className="text-sm leading-6 text-muted-foreground">
                  ننقل المشروع إلى بيئة التشغيل الفعلية مع جلسات تدريبية لفريقك وأدلة استخدام واضحة
                  تضمن جاهزية الجميع من اليوم الأول.
                </p>
              </div>
              <div className="relative z-10 hidden justify-center lg:col-span-2 lg:flex">
                <span className="grid size-8 place-items-center rounded-full bg-lime text-xs font-bold text-deep ring-4 ring-background">
                  ٥
                </span>
              </div>
              <div className="grid grid-cols-2 gap-4 rounded-xl border border-border bg-card p-6 lg:col-span-5">
                <div className="rounded-lg border border-border bg-background p-4 dark:bg-surface-elevated">
                  <p className="text-sm font-medium text-foreground">دليل التشغيل</p>
                  <p className="mt-1 text-xs text-muted-foreground">شرح مبسط لإدارة النظام</p>
                </div>
                <div className="rounded-lg border border-border bg-background p-4 dark:bg-surface-elevated">
                  <p className="text-sm font-medium text-foreground">تدريب الفريق</p>
                  <p className="mt-1 text-xs text-muted-foreground">تطبيق عملي قبل الإطلاق</p>
                </div>
              </div>
            </article>

            {/* Stage 6 */}
            <article id="stage-6" className="grid scroll-mt-24 items-center gap-8 lg:grid-cols-12">
              <div className="rounded-xl border border-border bg-card p-6 lg:col-span-5">
                <div className="flex items-center justify-between border-b border-border pb-3 text-xs">
                  <span className="font-medium text-foreground">قناة المتابعة والدعم الفني</span>
                  <span className="text-muted-foreground">قناة تواصل مباشرة</span>
                </div>
                <div className="mt-4 flex items-center justify-between rounded-lg bg-background p-4 dark:bg-surface-elevated">
                  <div>
                    <p className="text-sm font-medium text-foreground">تذكرة متابعة فنية</p>
                    <p className="text-xs text-muted-foreground">استجابة واضحة وتحديث حالة مباشر</p>
                  </div>
                  <span className="rounded-md bg-lime px-3 py-1 text-xs font-medium text-deep">
                    قيد المعالجة
                  </span>
                </div>
              </div>
              <div className="relative z-10 hidden justify-center lg:col-span-2 lg:flex">
                <span className="grid size-8 place-items-center rounded-full bg-lime text-xs font-bold text-deep ring-4 ring-background">
                  ٦
                </span>
              </div>
              <div className="space-y-3 lg:col-span-5">
                <span className="text-3xl font-bold text-lime-deep dark:text-lime">٦</span>
                <h3 className="type-headline-md text-foreground">الدعم</h3>
                <p className="font-medium text-foreground">قناة واضحة للمساعدة ومعالجة أي مشكلة.</p>
                <p className="text-sm leading-6 text-muted-foreground">
                  لا نتركك بعد الإطلاق تبحث عن من يجيب. لديك قناة تواصل مباشرة لمتابعة أي استفسار
                  تشغيلي أو تحديث فني بسرعة ووضوح.
                </p>
              </div>
            </article>

            {/* Stage 7 */}
            <article id="stage-7" className="grid scroll-mt-24 items-center gap-8 lg:grid-cols-12">
              <div className="space-y-3 lg:col-span-5">
                <span className="text-3xl font-bold text-lime-deep dark:text-lime">٧</span>
                <h3 className="type-headline-md text-foreground">التطوير</h3>
                <p className="font-medium text-foreground">نقترح التحسينات كلما تغيّرت احتياجاتك.</p>
                <p className="text-sm leading-6 text-muted-foreground">
                  بينما يتوسع نشاطك، نراجع معك ما يحتاجه النظام من تحسينات أو تكاملات جديدة ليواكب
                  نمو عملك دون الحاجة لإعادة البناء.
                </p>
              </div>
              <div className="relative z-10 hidden justify-center lg:col-span-2 lg:flex">
                <span className="grid size-8 place-items-center rounded-full bg-lime text-xs font-bold text-deep ring-4 ring-background">
                  ٧
                </span>
              </div>
              <div className="rounded-xl border border-lime-deep bg-lime-soft p-6 text-deep lg:col-span-5">
                <div className="flex items-center justify-between border-b border-deep/15 pb-3 text-xs">
                  <span className="font-medium">خارطة التطوير المستمر</span>
                  <span>التطوير القادم</span>
                </div>
                <ul className="mt-4 space-y-2.5 text-sm">
                  <li className="rounded-md bg-white/80 p-3">إضافة وحدات تشغيل أو تقارير جديدة</li>
                  <li className="rounded-md bg-white/80 p-3">
                    تحسين سرعة وتجربة الاستخدام الدورية
                  </li>
                </ul>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="bg-sabq-cta border-t border-forest/40 py-16 text-cream md:py-20">
        <div className="container-sabq flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div className="space-y-2">
            <p className="text-xs font-medium tracking-[0.4px] text-lime">ابدأ بوضوح</p>
            <h2 className="type-display-lg text-cream">ابدأ رحلتك مع سَبْق</h2>
            <p className="text-lg leading-7.5 text-cream/85">
              شاركنا فكرة مشروعك أو تحديات فريقك الحالية لنحدد معك الخطوة الأولى بوضوح ومن غير
              تعقيد.
            </p>
          </div>
          <Button asChild variant="lime" size="xl" className="shrink-0">
            <Link href={ROUTES.contact}>
              <span>احجز استشارة مجانية</span>
              <ArrowLeft className="size-4" aria-hidden />
            </Link>
          </Button>
        </div>
      </section>
    </>
  );
}
