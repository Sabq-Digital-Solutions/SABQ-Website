import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import portfolioDashboardImg from "@/assets/home/portfolio-dashboard.png";
import type { PortfolioDomain } from "@/content/site";
import { Reveal } from "@/shared/components/reveal";

export function PortfolioBusinessBanner({ domain }: { domain: PortfolioDomain }) {
  return (
    <Reveal
      variant="fade-up"
      as="article"
      className="bg-sabq-banner grid items-center overflow-hidden rounded-xl border border-lime/35 text-cream shadow-soft dark:border-border md:grid-cols-12"
    >
      <div className="p-8 md:col-span-7 md:p-10">
        <p className="text-xs font-medium tracking-[0.4px] text-lime">{domain.eyebrow}</p>
        <h3 className="type-headline-md mt-3 text-cream">{domain.title}</h3>
        <p className="mt-4 max-w-2xl text-lg leading-7.5 text-cream/85">{domain.body}</p>
        <div className="mt-7">
          <Link
            href={domain.href}
            className="inline-flex items-center gap-2 text-sm font-medium text-lime transition-opacity duration-150 hover:opacity-85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime"
          >
            <span>{domain.ctaLabel}</span>
            <ArrowLeft className="size-4" aria-hidden />
          </Link>
        </div>
      </div>

      <div className="group relative min-h-64 self-stretch overflow-hidden md:col-span-5">
        <Image
          src={portfolioDashboardImg}
          alt={domain.title}
          fill
          placeholder="blur"
          quality={75}
          sizes="(min-width: 768px) 42vw, 100vw"
          className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
        />
      </div>
    </Reveal>
  );
}
