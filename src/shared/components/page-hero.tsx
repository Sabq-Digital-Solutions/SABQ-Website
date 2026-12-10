import type { ReactNode } from "react";
import { Reveal } from "@/shared/components/reveal";

export function PageHero({
  eyebrow,
  title,
  lead,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  lead?: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-sabq text-on-dark">
      <div className="pattern-calligraphy pointer-events-none absolute inset-0 text-cream/14" aria-hidden />
      <div
        className="pointer-events-none absolute inset-0 bg-linear-to-l from-sabq via-sabq/70 to-transparent"
        aria-hidden
      />
      <div className="container-sabq relative pb-24 pt-28 md:pb-32 md:pt-36">
        <Reveal variant="fade-up">
          <p className="eyebrow text-sage">{eyebrow}</p>
          <h1 className="heading-display mt-6 max-w-4xl text-5xl text-cream md:text-7xl">{title}</h1>
        </Reveal>
        {lead && (
          <Reveal variant="fade-up" delay={120}>
            <p className="mt-8 max-w-2xl text-lg leading-loose text-on-dark-muted md:text-xl">{lead}</p>
          </Reveal>
        )}
        {children && (
          <Reveal variant="fade-up" delay={200}>
            <div className="mt-10">{children}</div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
