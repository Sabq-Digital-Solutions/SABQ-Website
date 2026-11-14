import Link from "next/link";

export default function NotFound() {
  return (
    <section className="flex min-h-[60svh] items-center justify-center bg-background px-4 py-24">
      <div className="max-w-md text-center">
        <p className="eyebrow text-forest">404</p>
        <h1 className="heading-display mt-4 text-4xl text-sabq">الصفحة غير موجودة</h1>
        <p className="mt-4 leading-loose text-muted-foreground">
          الصفحة اللي بتدور عليها مش موجودة أو اتنقلت.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex min-h-11 items-center justify-center bg-primary px-6 py-3 font-bold text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        >
          العودة للرئيسية
        </Link>
      </div>
    </section>
  );
}
