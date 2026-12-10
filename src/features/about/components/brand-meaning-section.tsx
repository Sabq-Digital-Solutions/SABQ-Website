import Image from "next/image";
import aboutBrandMeaningImg from "@/assets/about/about-brand-meaning.png";
import { Logo } from "@/shared/components/logo";
import { Reveal } from "@/shared/components/reveal";

export function BrandMeaningSection() {
  return (
    <section className="relative overflow-hidden border-b border-forest/40 bg-charcoal py-16 text-cream md:py-24">
      <Image
        src={aboutBrandMeaningImg}
        alt=""
        fill
        placeholder="blur"
        sizes="100vw"
        quality={75}
        className="pointer-events-none object-cover opacity-70"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-l from-charcoal via-deep/90 to-deep/60"
        aria-hidden
      />

      <div className="container-sabq relative grid items-center gap-12 lg:grid-cols-12">
        <Reveal variant="fade-up" className="space-y-4 lg:col-span-7">
          <p className="text-xs font-medium tracking-[0.4px] text-lime">٢ / معنى الاسم</p>
          <h2 className="type-display-lg text-cream">ما وراء اسم سَبْق</h2>
          <p className="type-headline-sm max-w-2xl pt-2 text-cream/90">
            التقدّم، والأسبقية، والوصول قبل الآخرين. نساعد الأعمال على التقدّم بالتكنولوجيا، بدلًا من
            الاكتفاء بمواكبة التغيير.
          </p>
        </Reveal>

        <Reveal variant="fade-scale" delay={120} className="lg:col-span-5">
          <div className="flex flex-col items-center justify-center gap-6 rounded-xl border border-lime/35 bg-deep/80 p-10 shadow-soft md:aspect-square">
            <div className="grid h-56 w-56 place-items-center rounded-full border border-lime/25">
              <div className="grid h-40 w-40 place-items-center rounded-full border border-lime/45">
                <Logo tone="cream" className="h-18 w-auto" />
              </div>
            </div>
            <p className="text-xs font-medium tracking-[0.4px] text-lime">سَبْق · خطوة للأمام</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
