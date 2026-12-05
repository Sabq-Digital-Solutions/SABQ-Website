import Link from "next/link";
import { services } from "@/content/site";
import { ROUTES } from "@/routes";

export function HeaderServicesMenu({ onSelect }: { onSelect: () => void }) {
  return (
    <div id="services-megamenu" className="absolute inset-s-0 top-full z-50 pt-3">
      <div className="w-85 rounded-xl border border-border bg-popover p-2 shadow-soft">
        <ul className="space-y-1">
          {services.map((s) => (
            <li key={s.slug}>
              <Link
                href={`${ROUTES.services}/${s.slug}`}
                onClick={onSelect}
                className="flex items-center gap-3 rounded-[10px] p-2.5 text-start transition-colors duration-150 hover:bg-surface-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-[10px] bg-sabq/10 text-forest dark:bg-surface-elevated dark:text-lime">
                  <s.icon className="size-4" aria-hidden />
                </span>
                <span className="min-w-0 flex-1 text-start">
                  <span className="block truncate text-sm font-medium text-foreground">{s.title}</span>
                  <span className="mt-0.5 block text-xs text-muted-foreground dark:text-sage">
                    {s.stageBadge}
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
