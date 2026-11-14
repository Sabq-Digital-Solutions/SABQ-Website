"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { Logo } from "./Logo";
import { Button } from "@/components/ui/button";
import { navLinks } from "@/content/site";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        menuButtonRef.current?.focus();
      }
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <header className={cn("fixed inset-x-0 z-50", scrolled ? "top-3" : "top-4 md:top-8")}>
      <div className="container-sabq">
        <nav
          aria-label="القائمة الرئيسية"
          className={cn(
            "grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4 bg-cream px-5 md:px-10",
            scrolled ? "h-22 shadow-soft" : "h-22 md:h-26",
          )}
        >
          <Link href="/" className="flex shrink-0 items-center gap-3" aria-label="سبق - الرئيسية">
            <Logo tone="green" className="h-16 w-auto" />
          </Link>

          <ul className="hidden items-center justify-center gap-10 lg:flex">
            {navLinks.map((l) => (
              <li key={l.to}>
                <Link
                  href={l.to}
                  aria-current={pathname === l.to ? "page" : undefined}
                  className={cn(
                    "relative whitespace-nowrap py-2 text-[15px] text-sabq after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:origin-right after:scale-x-0 after:bg-sage hover:text-forest hover:after:scale-x-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                    pathname === l.to && "font-bold after:scale-x-100",
                  )}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center justify-end gap-2 lg:col-start-3">
            <Button asChild size="lg" className="hidden sm:inline-flex">
              <Link href="/contact">ابدأ مشروعك</Link>
            </Button>
            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setOpen((v) => !v)}
              className="grid h-11 w-11 place-items-center text-sabq focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring lg:hidden"
              aria-label={open ? "إغلاق القائمة" : "فتح القائمة"}
              aria-expanded={open}
              aria-controls="mobile-menu"
            >
              {open ? <X className="size-6" /> : <Menu className="size-6" />}
            </button>
          </div>
        </nav>

        <nav
          id="mobile-menu"
          aria-label="قائمة الهاتف"
          hidden={!open}
          className="border-t border-border bg-cream lg:hidden"
        >
          <ul className="flex flex-col px-5 py-4">
            {navLinks.map((l) => (
              <li key={l.to}>
                <Link
                  href={l.to}
                  onClick={() => setOpen(false)}
                  aria-current={pathname === l.to ? "page" : undefined}
                  className={cn(
                    "block border-b border-border py-4 text-lg text-sabq focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                    pathname === l.to && "font-bold",
                  )}
                >
                  {l.label}
                </Link>
              </li>
            ))}
            <li className="pt-4">
              <Button asChild size="lg" className="w-full">
                <Link href="/contact" onClick={() => setOpen(false)}>
                  ابدأ مشروعك
                </Link>
              </Button>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
