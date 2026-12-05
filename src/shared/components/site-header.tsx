"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { Logo } from "@/shared/components/logo";
import { ThemeToggle } from "@/shared/components/theme-toggle";
import { HeaderServicesMenu } from "@/shared/components/header-services-menu";
import { HeaderMobileMenu } from "@/shared/components/header-mobile-menu";
import { Button } from "@/shared/ui/button";
import { navLinks } from "@/content/site";
import { ROUTES } from "@/routes";
import { cn } from "@/shared/lib/utils";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const servicesMenuRef = useRef<HTMLLIElement>(null);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        if (servicesOpen) setServicesOpen(false);
        if (open) {
          setOpen(false);
          menuButtonRef.current?.focus();
        }
      }
    }

    function onPointerDown(event: PointerEvent) {
      if (servicesOpen && servicesMenuRef.current && !servicesMenuRef.current.contains(event.target as Node)) {
        setServicesOpen(false);
      }
    }

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("pointerdown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open, servicesOpen]);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-(--header-bg)">
      <div className="container-sabq">
        <div className="flex h-20 items-center justify-between gap-4">
          <Link
            href={ROUTES.home}
            className="flex shrink-0 items-center rounded-[10px] py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            aria-label="سَبْق | SABQ — الرئيسية"
          >
            <Logo tone="auto" priority className="h-10 w-auto" />
          </Link>

          <nav aria-label="التنقل الرئيسي" className="hidden lg:block">
            <ul className="flex items-center gap-7">
              {navLinks.map((l) => {
                const isActive = l.to === ROUTES.home ? pathname === ROUTES.home : pathname === l.to;
                const linkClass = cn(
                  "whitespace-nowrap border-b-2 border-transparent py-1.5 text-sm font-medium text-muted-foreground transition-colors duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  isActive && "border-lime-deep text-foreground",
                );

                if ("hasSubmenu" in l && l.hasSubmenu) {
                  return (
                    <li
                      key={l.to}
                      ref={servicesMenuRef}
                      className="relative"
                      onMouseEnter={() => setServicesOpen(true)}
                      onMouseLeave={() => setServicesOpen(false)}
                    >
                      <div className="flex items-center gap-1">
                        <Link href={l.to} aria-current={isActive ? "page" : undefined} className={linkClass}>
                          {l.label}
                        </Link>
                        <button
                          type="button"
                          onClick={() => setServicesOpen((v) => !v)}
                          aria-expanded={servicesOpen}
                          aria-controls="services-megamenu"
                          aria-label="قائمة الخدمات"
                          className="grid h-6 w-6 cursor-pointer place-items-center rounded text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                        >
                          <ChevronDown
                            className={cn("size-4 transition-transform duration-200", servicesOpen && "rotate-180")}
                            aria-hidden
                          />
                        </button>
                      </div>
                      {servicesOpen && <HeaderServicesMenu onSelect={() => setServicesOpen(false)} />}
                    </li>
                  );
                }

                return (
                  <li key={l.to}>
                    <Link href={l.to} aria-current={isActive ? "page" : undefined} className={linkClass}>
                      {l.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2.5">
            <ThemeToggle />
            <Button asChild className="hidden h-9 px-6 sm:inline-flex">
              <Link href={ROUTES.contact}>ابدأ مشروعك</Link>
            </Button>
            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setOpen((v) => !v)}
              className="grid h-10 w-10 cursor-pointer place-items-center rounded-[10px] border border-border bg-card/80 text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring lg:hidden"
              aria-label={open ? "إغلاق القائمة" : "فتح القائمة"}
              aria-expanded={open}
              aria-controls="mobile-menu"
            >
              {open ? <X className="size-5" aria-hidden /> : <Menu className="size-5" aria-hidden />}
            </button>
          </div>
        </div>

        <HeaderMobileMenu open={open} pathname={pathname} onClose={() => setOpen(false)} />
      </div>
    </header>
  );
}
