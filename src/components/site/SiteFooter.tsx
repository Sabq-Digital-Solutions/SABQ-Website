import Link from "next/link";
import { Logo } from "./Logo";
import { navLinks, services } from "@/content/site";

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden bg-deep text-on-dark">
      <div
        className="pattern-calligraphy pointer-events-none absolute inset-0 text-cream/6"
        aria-hidden
      />
      <div className="container-sabq relative py-20">
        <div className="grid gap-14 md:grid-cols-12">
          <div className="md:col-span-5">
            <Logo tone="cream" variant="full" className="h-24 w-auto" />
            <p className="mt-8 max-w-sm text-lg leading-relaxed text-on-dark-muted">
              شريكك لتطوير أعمالك بالتكنولوجيا والإبداع. حلول رقمية تفهم عملك، تسهّل إدارته، وتساعدك
              على التقدّم.
            </p>
          </div>
          <div className="md:col-span-3">
            <p className="eyebrow text-sage">الموقع</p>
            <ul className="mt-6 space-y-3">
              {navLinks.map((l) => (
                <li key={l.to}>
                  <Link href={l.to} className="text-on-dark-muted hover:text-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="md:col-span-4">
            <p className="eyebrow text-sage">الحلول</p>
            <ul className="mt-6 space-y-3">
              {services.map((s) => (
                <li key={s.title}>
                  <Link href="/services" className="text-on-dark-muted hover:text-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage">
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-16 flex flex-col gap-4 border-t border-cream/10 pt-8 text-sm text-on-dark-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} سَبْق | SABQ. جميع الحقوق محفوظة.</p>
          <p className="eyebrow text-xs text-sage">Software Company · Egypt & GCC</p>
        </div>
      </div>
    </footer>
  );
}
