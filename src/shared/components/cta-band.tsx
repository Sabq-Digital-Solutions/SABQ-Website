import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/shared/ui/button";
import { ROUTES } from "@/routes";
import { Reveal } from "@/shared/components/reveal";

export function CtaBand({
  title = "احكِ لنا عن احتياج مشروعك",
  lead = "جلسة استشارية أولية نفهم فيها عملك، ونقترح عليك الحل الأنسب: نظام جاهز أو تطوير مخصص.",
}: {
  title?: string;
  lead?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-deep py-20 text-cream dark:bg-charcoal md:py-24">
      <div className="bg-sabq-cta pointer-events-none absolute inset-0" aria-hidden />
      <div className="pattern-calligraphy pointer-events-none absolute inset-0 text-cream/5" aria-hidden />

      <div className="container-sabq relative flex flex-col justify-between gap-8 md:flex-row md:items-center">
        <Reveal variant="fade-up" className="max-w-3xl">
          <p className="text-xs font-medium tracking-[0.4px] text-lime">ابدأ مشروعك</p>
          <h2 className="type-display-lg mt-3 text-cream">{title}</h2>
          <p className="mt-4 text-lg leading-7.5 text-cream/85">{lead}</p>
        </Reveal>

        <Reveal variant="fade-up" delay={150} className="shrink-0">
          <Button asChild variant="lime" size="xl">
            <Link href={ROUTES.contact}>
              احجز استشارة مجانية
              <ArrowLeft className="size-4" aria-hidden />
            </Link>
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
