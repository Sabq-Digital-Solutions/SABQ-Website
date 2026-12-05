import { Skeleton } from "@/shared/ui/skeleton";

export function MarketingPageSkeleton() {
  return (
    <div className="space-y-16 bg-background pb-20" aria-busy="true" aria-label="جارٍ تحميل الصفحة">
      <div className="bg-charcoal py-20">
        <div className="container-sabq grid gap-10 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-6">
            <Skeleton className="h-5 w-40 bg-charcoal-card" />
            <Skeleton className="h-16 w-full bg-charcoal-card" />
            <Skeleton className="h-24 w-5/6 bg-charcoal-card" />
          </div>
          <div className="lg:col-span-6">
            <Skeleton className="h-96 w-full rounded-xl bg-charcoal-card" />
          </div>
        </div>
      </div>

      <div className="container-sabq space-y-6">
        <Skeleton className="h-4 w-32" />
        <Skeleton className="h-10 w-72" />
        <div className="grid gap-6 pt-4 md:grid-cols-3">
          <Skeleton className="h-48 w-full rounded-lg" />
          <Skeleton className="h-48 w-full rounded-lg" />
          <Skeleton className="h-48 w-full rounded-lg" />
        </div>
      </div>
    </div>
  );
}
