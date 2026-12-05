import Link from "next/link";
import { Button } from "@/shared/ui/button";
import { navLinks } from "@/content/site";
import { ROUTES } from "@/routes";
import { cn } from "@/shared/lib/utils";

export function HeaderMobileMenu({
  open,
  pathname,
  onClose,
}: {
  open: boolean;
  pathname: string;
  onClose: () => void;
}) {
  return (
    <nav
      id="mobile-menu"
      aria-label="قائمة الهاتف"
      hidden={!open}
      className="border-t border-border py-4 lg:hidden"
    >
      <ul className="flex flex-col gap-1">
        {navLinks.map((l) => {
          const isActive = l.to === ROUTES.home ? pathname === ROUTES.home : pathname === l.to;
          return (
            <li key={l.to}>
              <Link
                href={l.to}
                onClick={onClose}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "block rounded-[10px] px-4 py-3 text-base font-medium text-foreground transition-colors duration-150 hover:bg-surface-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  isActive && "border-s-4 border-lime-deep bg-surface-secondary font-semibold",
                )}
              >
                {l.label}
              </Link>
            </li>
          );
        })}
        <li className="pt-3">
          <Button asChild size="lg" className="w-full">
            <Link href={ROUTES.contact} onClick={onClose}>
              ابدأ مشروعك
            </Link>
          </Button>
        </li>
      </ul>
    </nav>
  );
}
