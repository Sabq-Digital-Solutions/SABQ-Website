import type { ReactNode } from "react";
import { cn } from "@/shared/lib/utils";
import { Reveal } from "@/shared/components/reveal";

export function SectionHeading({
  eyebrow,
  title,
  lead,
  tone = "light",
  className,
}: {
  eyebrow: string;
  title: ReactNode;
  lead?: string;
  tone?: "light" | "dark";
  className?: string;
}) {
  return (
    <Reveal as="div" className={cn("max-w-3xl", className)}>
      <p className={cn("eyebrow", tone === "dark" ? "text-sage" : "text-forest")}>{eyebrow}</p>
      <h2
        className={cn(
          "heading-display mt-5 text-4xl md:text-5xl",
          tone === "dark" ? "text-cream" : "text-sabq",
        )}
      >
        {title}
      </h2>
      {lead && (
        <p
          className={cn(
            "mt-6 text-lg leading-loose md:text-xl",
            tone === "dark" ? "text-on-dark-muted" : "text-muted-foreground",
          )}
        >
          {lead}
        </p>
      )}
    </Reveal>
  );
}
