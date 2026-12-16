import Link from "next/link";
import { Logo } from "@/shared/components/logo";
import { contactMeta, footerNavigationLinks, footerServiceLinks } from "@/content/site";
import { ROUTES } from "@/routes";

export function SiteFooter() {
  return (
    <footer className="border-t border-forest bg-deep text-cream dark:border-border dark:bg-background">
      <div className="container-sabq py-12 md:py-14">
        <div className="grid gap-10 border-b border-forest/60 pb-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <Link
              href={ROUTES.home}
              className="inline-flex items-center rounded-[10px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime"
              aria-label="سَبْق | SABQ — الرئيسية"
            >
              <Logo tone="cream" className="h-11 w-auto" />
            </Link>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-cream/80">
              برمجة بتسبق السوق بخطوة — حلول رقمية، أنظمة مخصصة، ومتاجر إلكترونية متكاملة للأعمال.
            </p>
          </div>

          <div className="md:col-span-2">
            <p className="text-sm font-medium text-sage">التنقل</p>
            <ul className="mt-5 space-y-2.5 text-sm">
              {footerNavigationLinks.map((l) => (
                <li key={l.to}>
                  <Link
                    href={l.to}
                    className="text-cream/80 transition-colors hover:text-lime focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="text-sm font-medium text-sage">الخدمات</p>
            <ul className="mt-5 space-y-2.5 text-sm">
              {footerServiceLinks.map((s) => (
                <li key={s.to}>
                  <Link
                    href={s.to}
                    className="text-cream/80 transition-colors hover:text-lime focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime"
                  >
                    {s.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="text-sm font-medium text-sage">تواصل معنا</p>
            <ul className="mt-5 space-y-2.5 text-xs text-cream/85">
              <li>
                <a
                  href={`mailto:${contactMeta.email}`}
                  dir="ltr"
                  className="inline-block transition-colors hover:text-lime focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime"
                >
                  {contactMeta.email}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${contactMeta.phone.replace(/\s+/g, "")}`}
                  dir="ltr"
                  className="inline-block transition-colors hover:text-lime focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime"
                >
                  {contactMeta.phone}
                </a>
              </li>
              <li>
                <a
                  href={`https://wa.me/${contactMeta.whatsapp.replace(/[^\d]/g, "")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  dir="ltr"
                  className="inline-block transition-colors hover:text-lime focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime"
                >
                  WhatsApp: {contactMeta.whatsapp}
                </a>
              </li>
              <li className="pt-1 text-sm text-cream/80">{contactMeta.coverage}</li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-3 pt-6 text-xs text-cream/75 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm">© ٢٠٢٦ سَبْق | SABQ. جميع الحقوق محفوظة.</p>
          <p className="hidden text-xs text-sage dark:block">مصمم للعربية بالكامل</p>
        </div>
      </div>
    </footer>
  );
}
