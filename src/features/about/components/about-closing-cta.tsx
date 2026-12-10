import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/shared/ui/button";
import { ROUTES } from "@/routes";
import { Reveal } from "@/shared/components/reveal";

export function AboutClosingCta() {
  return (
    <section className="bg-background py-16 md:py-20">
      <div className="container-sabq">
        <Reveal variant="fade-up" className="bg-sabq-about-cta flex flex-col justify-between gap-8 rounded-lg border border-forest/40 p-8 text-cream shadow-soft md:flex-row md:items-center md:p-12">
          <div className="space-y-3">
            <p className="text-xs font-medium tracking-[0.4px] text-lime">٨ / الخطوة التالية</p>
            <h2 className="type-display-lg text-cream">خلّينا نبدأ بفهم احتياجك.</h2>
          </div>

          <Button asChild variant="lime" size="xl" className="shrink-0">
            <Link href={ROUTES.contact}>
              <span>ابدأ مشروعك</span>
              <ArrowLeft className="size-4" aria-hidden />
            </Link>
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
