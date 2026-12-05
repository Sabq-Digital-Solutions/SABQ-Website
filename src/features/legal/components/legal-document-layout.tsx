import Link from "next/link";
import { Link2, PenLine } from "lucide-react";
import { ROUTES } from "@/routes";
import { cn } from "@/shared/lib/utils";

export type LegalSection = {
  id: string;
  title: string;
  body: string;
};

const legalTabs = [
  { href: ROUTES.privacy, label: "سياسة الخصوصية", key: "privacy" },
  { href: ROUTES.terms, label: "الشروط والأحكام", key: "terms" },
  { href: ROUTES.cookies, label: "سياسة ملفات تعريف الارتباط", key: "cookies" },
] as const;

export function LegalDocumentLayout({
  activeKey,
  eyebrow,
  title,
  lead,
  notice,
  sections,
}: {
  activeKey: "privacy" | "terms" | "cookies";
  eyebrow: string;
  title: string;
  lead: string;
  notice: string;
  sections: LegalSection[];
}) {
  return (
    <div className="bg-background py-12 md:py-16">
      <div className="container-sabq space-y-10">
        <div className="space-y-4">
          <nav aria-label="الوثائق القانونية" className="flex flex-wrap gap-2">
            {legalTabs.map((tab) => {
              const active = tab.key === activeKey;
              return (
                <Link
                  key={tab.key}
                  href={tab.href}
                  className={cn(
                    "rounded-full border px-4 py-1.5 text-xs font-medium transition-colors",
                    active
                      ? "border-sabq bg-sabq text-white dark:border-primary dark:bg-primary dark:text-primary-foreground"
                      : "border-border bg-card text-foreground hover:border-outline",
                  )}
                >
                  {tab.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex flex-wrap items-center gap-3 text-xs">
            <span className="font-medium text-muted-foreground dark:text-sage">{eyebrow}</span>
            <span className="rounded-md bg-lime-soft px-2.5 py-1 font-medium text-deep">
              قالب قابل للتعديل — بانتظار النص المعتمد
            </span>
          </div>

          <h1 className="type-display-lg text-foreground">{title}</h1>
          <p className="max-w-3xl text-base leading-7 text-muted-foreground">{lead}</p>
        </div>

        <div className="grid items-start gap-8 lg:grid-cols-12">
          <aside className="rounded-xl border border-border bg-card p-6 lg:sticky lg:top-28 lg:col-span-4">
            <div className="flex items-center justify-between border-b border-border pb-3">
              <h2 className="text-sm font-medium text-foreground">محتويات الوثيقة</h2>
              <span className="text-xs text-muted-foreground dark:text-sage">الفهرس</span>
            </div>

            <ol className="mt-4 space-y-2.5 text-sm">
              {sections.map((section) => (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    className="block text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {section.title}
                  </a>
                </li>
              ))}
            </ol>

            <div className="mt-6 border-t border-border pt-4 text-xs text-muted-foreground">
              <p>آخر تحديث للوثيقة:</p>
              <p className="mt-1 font-medium text-foreground">[تاريخ الاعتماد القابل للتعديل]</p>
            </div>
          </aside>

          <div className="space-y-6 rounded-xl border border-border bg-card p-6 md:p-10 lg:col-span-8">
            <div className="flex items-start gap-3 rounded-lg border border-border bg-background p-4 text-xs leading-6 text-muted-foreground dark:bg-surface-elevated">
              <PenLine className="mt-0.5 size-4 shrink-0 text-forest dark:text-lime" aria-hidden />
              <p>{notice}</p>
            </div>

            <div className="divide-y divide-border">
              {sections.map((section) => (
                <section key={section.id} id={section.id} className="scroll-mt-24 py-6 first:pt-2 last:pb-2">
                  <div className="flex items-center justify-between gap-4">
                    <h2 className="type-headline-sm text-foreground">{section.title}</h2>
                    <a
                      href={`#${section.id}`}
                      aria-label={`رابط مباشر إلى ${section.title}`}
                      className="text-muted-foreground transition-colors hover:text-foreground"
                    >
                      <Link2 className="size-4" aria-hidden />
                    </a>
                  </div>
                  <p className="mt-3 text-base leading-7 text-muted-foreground">{section.body}</p>
                </section>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
