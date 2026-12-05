import Image from "next/image";

import { cn } from "@/shared/lib/utils";

type Props = {
  tone?: "green" | "cream" | "auto";
  variant?: "mark" | "full";
  priority?: boolean;
  className?: string;
};

export function Logo({ tone = "green", priority = false, className }: Props) {
  if (tone === "auto") {
    return (
      <>
        <Image
          src="/images/sabq-logo-dark.svg"
          alt="سَبْق | SABQ"
          width={47}
          height={30}
          priority={priority}
          className={cn("block h-9 w-auto select-none object-contain dark:hidden", className)}
          draggable={false}
        />
        <Image
          src="/images/sabq-logo-light.svg"
          alt="سَبْق | SABQ"
          width={65}
          height={43}
          priority={priority}
          className={cn("hidden h-9 w-auto select-none object-contain dark:block", className)}
          draggable={false}
        />
      </>
    );
  }

  const isLightLogo = tone === "cream";
  return (
    <Image
      src={isLightLogo ? "/images/sabq-logo-light.svg" : "/images/sabq-logo-dark.svg"}
      alt="سَبْق | SABQ"
      width={isLightLogo ? 65 : 47}
      height={isLightLogo ? 43 : 30}
      priority={priority}
      className={cn("block h-9 w-auto select-none object-contain", className)}
      draggable={false}
    />
  );
}
