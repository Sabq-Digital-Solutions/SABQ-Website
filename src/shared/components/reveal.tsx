"use client";

import { useEffect, useRef, type ReactNode, type CSSProperties, type ElementRef } from "react";
import { cn } from "@/shared/lib/utils";

type RevealVariant = "fade-up" | "fade-in" | "fade-scale";

const hiddenClass: Record<RevealVariant, string> = {
  "fade-up":    "reveal-hidden",
  "fade-in":    "reveal-fade-hidden",
  "fade-scale": "reveal-scale-hidden",
};

const visibleClass: Record<RevealVariant, string> = {
  "fade-up":    "reveal-visible",
  "fade-in":    "reveal-fade-visible",
  "fade-scale": "reveal-scale-visible",
};

type Tag = "div" | "li" | "section" | "article" | "header" | "p" | "span";

type RevealProps = {
  children: ReactNode;
  className?: string;
  as?: Tag;
  variant?: RevealVariant;
  delay?: number;
  id?: string;
};

export function Reveal({ children, className, as = "div", variant = "fade-up", delay = 0, id }: RevealProps) {
  const ref = useRef<ElementRef<typeof as>>(null);

  useEffect(() => {
    const el = ref.current as HTMLElement | null;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          el.classList.remove(hiddenClass[variant] ?? "");
          el.classList.add(visibleClass[variant] ?? "");
          observer.disconnect();
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [variant]);

  const style: CSSProperties = delay > 0 ? { animationDelay: `${delay}ms` } : {};
  const Tag = as;

  return (
    <Tag
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      ref={ref as any}
      id={id}
      style={style}
      className={cn(hiddenClass[variant], className)}
    >
      {children}
    </Tag>
  );
}
