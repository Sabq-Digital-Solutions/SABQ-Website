"use client";

import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";

type Scheme = "light" | "dark";

function getSystemScheme(): Scheme {
  if (typeof window === "undefined") return "light";
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function getEffectiveScheme(): Scheme {
  if (typeof document === "undefined") return "light";
  const meta = document.querySelector('meta[name="color-scheme"]');
  const content = meta?.getAttribute("content");
  if (content === "dark" || content === "light") return content;
  return getSystemScheme();
}

export function ThemeToggle() {
  const [scheme, setScheme] = useState<Scheme>("light");

  useEffect(() => {
    const sync = () => setScheme(getEffectiveScheme());
    sync();

    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    mq.addEventListener("change", sync);
    window.addEventListener("storage", sync);
    return () => {
      mq.removeEventListener("change", sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  function handleToggle() {
    const current = getEffectiveScheme();
    const target: Scheme = current === "dark" ? "light" : "dark";
    const system = getSystemScheme();
    const meta = document.querySelector('meta[name="color-scheme"]');

    try {
      if (target === system) {
        localStorage.removeItem("color-scheme");
        meta?.setAttribute("content", "light dark");
      } else {
        localStorage.setItem("color-scheme", target);
        meta?.setAttribute("content", target);
      }
    } catch {
      meta?.setAttribute("content", target);
    }

    setScheme(target);
  }

  const label = scheme === "dark" ? "التبديل إلى المظهر الفاتح" : "التبديل إلى المظهر الداكن";

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-label={label}
      title={label}
      className="grid size-10 shrink-0 cursor-pointer place-items-center rounded-full border border-border bg-card text-foreground shadow-xs transition-colors duration-150 hover:border-outline hover:bg-surface-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      {scheme === "dark" ? <Sun className="size-4" aria-hidden /> : <Moon className="size-4" aria-hidden />}
    </button>
  );
}
