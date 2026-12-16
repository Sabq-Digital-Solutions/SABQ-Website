"use client";

import { useEffect, useRef, type CSSProperties, type ElementRef, type ReactNode } from "react";
import { cn } from "@/shared/lib/utils";

export type RevealVariant = "fade-up" | "fade-in" | "fade-scale" | "slide-start" | "slide-end";

const hiddenClass: Record<RevealVariant, string> = {
  "fade-up": "reveal-hidden",
  "fade-in": "reveal-fade-hidden",
  "fade-scale": "reveal-scale-hidden",
  "slide-start": "reveal-start-hidden",
  "slide-end": "reveal-end-hidden",
};

const visibleClass: Record<RevealVariant, string> = {
  "fade-up": "reveal-visible",
  "fade-in": "reveal-fade-visible",
  "fade-scale": "reveal-scale-visible",
  "slide-start": "reveal-start-visible",
  "slide-end": "reveal-end-visible",
};

type Tag = "div" | "li" | "section" | "article" | "header" | "p" | "span";

type RevealProps = {
  children: ReactNode;
  className?: string;
  as?: Tag;
  variant?: RevealVariant;
  delay?: number;
  duration?: number;
  id?: string;
  immediate?: boolean;
};

export function Reveal({
  children,
  className,
  as = "div",
  variant = "fade-up",
  delay = 0,
  duration,
  id,
  immediate = false,
}: RevealProps) {
  const ref = useRef<ElementRef<typeof as>>(null);

  useEffect(() => {
    if (immediate) return;
    const el = ref.current as HTMLElement | null;
    if (!el) return;

    const show = () => {
      el.classList.remove(hiddenClass[variant] ?? "");
      el.classList.add(visibleClass[variant] ?? "");
    };

    if (
      typeof IntersectionObserver === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      show();
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          show();
          observer.disconnect();
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -32px 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [variant, immediate]);

  const style: CSSProperties = {
    ...(delay > 0 ? { animationDelay: `${delay}ms` } : {}),
    ...(duration ? { animationDuration: `${duration}ms` } : {}),
  };
  const Tag = as;

  return (
    <Tag
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      ref={ref as any}
      id={id}
      style={style}
      className={cn(immediate ? undefined : hiddenClass[variant], className)}
    >
      {children}
    </Tag>
  );
}
