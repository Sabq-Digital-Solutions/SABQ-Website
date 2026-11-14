import type { ReactNode } from "react";

/**
 * Static wrapper — animations removed project-wide.
 * Keeps the old Reveal API so call sites stay unchanged.
 */
export function Reveal({
  children,
  className,
  as: Tag = "div",
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: "div" | "li" | "section" | "article";
}) {
  return <Tag className={className}>{children}</Tag>;
}
