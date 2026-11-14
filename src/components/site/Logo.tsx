import Image from "next/image";

import { cn } from "@/lib/utils";

type Props = {
  tone?: "green" | "cream";
  variant?: "mark" | "full";
  className?: string;
};

export function Logo({ tone = "green", variant = "mark", className }: Props) {
  if (tone === "cream") {
    return (
      <span
        role="img"
        aria-label="سبق SABQ"
        className={cn(
          "inline-flex shrink-0 items-center gap-2 font-bold leading-none",
          "text-sabq",
          className,
        )}
      >
        <span className="heading-display text-2xl">سَبْق</span>
        {variant === "full" && <span className="eyebrow text-xs">SABQ</span>}
      </span>
    );
  }

  return (
    <Image
      src="/images/SABQ_LOGO_LIGHT.jpg"
      alt="سبق SABQ"
      width={647}
      height={522}
      className={cn("block h-auto select-none", className)}
      draggable={false}
    />
  );
}
