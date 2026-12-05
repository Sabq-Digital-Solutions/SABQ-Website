"use client";

import { useEffect } from "react";
import Link from "next/link";

import { ROUTES } from "@/routes";
import { reportLovableError } from "@/shared/lib/lovable-error-reporting";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    reportLovableError(error, { boundary: "next_app_error_boundary" });
  }, [error]);

  return (
    <section className="flex min-h-[60svh] items-center justify-center bg-background px-4 py-24">
      <div className="max-w-md text-center">
        <h1 className="heading-display text-4xl text-sabq">حصل خطأ غير متوقع</h1>
        <p className="mt-4 leading-loose text-muted-foreground">
          جرّب تحميل الصفحة مرة أخرى، أو ارجع إلى الصفحة الرئيسية.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={reset}
            className="min-h-11 bg-primary px-6 py-3 font-bold text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          >
            حاول مرة أخرى
          </button>
          <Link
            href={ROUTES.home}
            className="inline-flex min-h-11 items-center border border-input px-6 py-3 font-bold text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          >
            الرئيسية
          </Link>
        </div>
      </div>
    </section>
  );
}
