import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Logo } from "./Logo";

export function CtaBand({
  title = "احكِ لنا عن احتياج مشروعك",
  lead = "جلسة استشارية أولية نفهم فيها عملك، ونقترح عليك الحل الأنسب: نظام جاهز أو تطوير مخصص.",
}: {
  title?: string;
  lead?: string;
}) {
  return (
    <section className="bg-background py-24 md:py-32">
      <div className="container-sabq">
        <div className="relative overflow-hidden rounded-lg bg-sabq px-8 py-16 text-on-dark md:px-16 md:py-20">
          <div
            className="pattern-calligraphy pointer-events-none absolute inset-0 text-cream/8"
            aria-hidden
          />
          <Logo
            tone="cream"
            className="pointer-events-none absolute -bottom-10 -left-6 hidden h-80 w-auto opacity-[0.07] md:block"
          />
          <div className="relative grid items-end gap-10 md:grid-cols-[minmax(0,1fr)_auto]">
            <div className="max-w-2xl">
              <p className="eyebrow text-sage">Let&apos;s build</p>
              <h2 className="heading-display mt-5 text-4xl text-cream md:text-6xl">{title}</h2>
              <p className="mt-6 text-lg leading-loose text-on-dark-muted">{lead}</p>
            </div>
            <div className="flex flex-wrap gap-4">
              <Button asChild variant="cream" size="xl">
                <Link href="/contact">
                  احجز استشارة مجانية
                  <ArrowLeft />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
