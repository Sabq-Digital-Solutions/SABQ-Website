import Image from "next/image";
import aboutPhilosophyImg from "@/assets/about/about-philosophy.png";
import { Reveal } from "@/shared/components/reveal";

export function PhilosophySection() {
  return (
    <section className="bg-background py-16 md:py-24">
      <div className="container-sabq grid items-center gap-12 lg:grid-cols-12">
        <Reveal variant="fade-up" className="space-y-6 lg:col-span-6">
          <p className="text-xs font-medium tracking-[0.4px] text-muted-foreground dark:text-sage">
            ٣ / فلسفتنا
          </p>
          <h2 className="type-headline-lg text-foreground">
            التكنولوجيا تبدأ من فهم الإنسان والعمل.
          </h2>
          <p className="text-lg leading-7.5 text-muted-foreground">
            قبل أن نختار التقنية أو نبدأ في تطوير الشاشات، نجلس مع فريقك لنفهم كيف تتحرك البيانات،
            أين تتوقف القرارات، وما الذي يربك المستخدم اليومي.
          </p>
          <p className="text-base leading-6.5 text-muted-foreground">
            بهذا الفهم العميق، نختار الحل البرمجي الأبسط والأكثر تأثيرًا، لتصبح التكنولوجيا أداة تمكين
            حقيقية لا عبئًا تشغيليًا إضافيًا.
          </p>
        </Reveal>

        <Reveal variant="fade-scale" delay={120} className="lg:col-span-6">
          <div className="overflow-hidden rounded-xl border border-border bg-card shadow-card">
            <div className="sabq-specular-card group relative aspect-[1200/896] w-full overflow-hidden">
              <Image
                src={aboutPhilosophyImg}
                alt="فلسفة العمل والتخطيط في سَبْق"
                fill
                placeholder="blur"
                quality={75}
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
              />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
