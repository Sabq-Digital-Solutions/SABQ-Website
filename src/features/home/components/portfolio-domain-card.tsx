import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import portfolioLmsImg from "@/assets/home/portfolio-lms.png";
import portfolioClinicImg from "@/assets/home/portfolio-clinic.png";
import type { PortfolioDomain } from "@/content/site";
import { cn } from "@/shared/lib/utils";

export function PortfolioDomainCard({
  domain,
  className,
}: {
  domain: PortfolioDomain;
  className?: string;
}) {
  const imageSrc = domain.filterKey === "healthcare" ? portfolioClinicImg : portfolioLmsImg;

  return (
    <article className={cn("flex flex-col", className)}>
      <div className="sabq-specular-card group relative h-64 w-full overflow-hidden rounded-xl border border-border bg-deep shadow-card sm:h-72">
        <Image
          src={imageSrc}
          alt={domain.title}
          fill
          placeholder="blur"
          quality={75}
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
        />
      </div>

      <div className="sabq-specular-card relative z-10 mx-4 -mt-8 flex flex-1 flex-col justify-between rounded-xl border border-border bg-card p-6 shadow-card transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:shadow-soft">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-medium tracking-[0.4px] text-muted-foreground dark:text-sage">
              {domain.eyebrow}
            </p>
            <h3 className="type-headline-sm mt-1 text-foreground">{domain.title}</h3>
          </div>
          <Link
            href={domain.href}
            className="group/link inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-sabq transition-colors duration-150 hover:text-forest focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring dark:text-lime"
          >
            <span>{domain.ctaLabel}</span>
            <ArrowLeft className="size-4 transition-transform duration-300 group-hover/link:-translate-x-1" aria-hidden />
          </Link>
        </div>

        <p className="mt-3 text-base leading-6.5 text-muted-foreground">{domain.body}</p>
      </div>
    </article>
  );
}
