import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import customSoftwareImg from "@/assets/services/custom-software.png";
import pharmacyEcommerceImg from "@/assets/services/saas-products.png";
import educationSystemsImg from "@/assets/services/education-systems.png";
import clinicManagementImg from "@/assets/services/clinic-management.png";
import businessPlatformsImg from "@/assets/services/business-platforms.png";
import brandingCreativeImg from "@/assets/services/branding-creative.png";
import { Reveal } from "@/shared/components/reveal";

export function ServicesEditorialGrid() {
  return (
    <section id="service-categories" className="scroll-mt-20 bg-background py-16 md:py-24">
      <div className="container-sabq space-y-12">
        <Reveal variant="fade-up">
          <p className="text-xs font-medium tracking-[0.4px] text-muted-foreground dark:text-sage">
            ٢ / فئات الخدمات
          </p>
          <h2 className="type-headline-lg mt-2 text-foreground">ستة مسارات متكاملة لبناء منتجك</h2>
        </Reveal>

        <div className="space-y-12">
          {/* 1. Custom Software */}
          <Reveal variant="fade-up" as="article" className="grid items-center gap-8 border-b border-border pb-12 lg:grid-cols-12">
            <div className="sabq-specular-card group relative aspect-video overflow-hidden rounded-xl border border-border lg:col-span-7">
              <Image
                src={customSoftwareImg}
                alt="تطوير البرمجيات المخصصة"
                fill
                placeholder="blur"
                quality={75}
                sizes="(min-width: 1024px) 58vw, 100vw"
                className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
              />
            </div>
            <div className="space-y-4 lg:col-span-5">
              <p className="text-xs font-medium tracking-[0.4px] text-muted-foreground dark:text-sage">١ / برمجيات مخصصة</p>
              <h3 className="type-headline-md text-foreground">تطوير البرمجيات المخصصة</h3>
              <p className="text-lg leading-7.5 text-muted-foreground">أنظمة نبنيها على مقاس طريقة عملك وإجراءاتك، لا العكس.</p>
              <Link href="/services/custom-software" className="inline-flex items-center gap-1.5 text-sm font-medium text-sabq transition-colors hover:text-forest focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring dark:text-lime">
                <span>استكشف تفاصيل الخدمة</span>
                <ArrowLeft className="size-3.5" aria-hidden />
              </Link>
            </div>
          </Reveal>

          {/* 2. Pharmacy E-Commerce */}
          <Reveal variant="fade-up" as="article" className="grid items-center gap-8 border-b border-border pb-12 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-6">
              <p className="text-xs font-medium tracking-[0.4px] text-muted-foreground dark:text-sage">٢ / متاجر الصيدليات</p>
              <h3 className="type-headline-md text-foreground">متاجر إلكترونية للصيدليات</h3>
              <p className="text-lg leading-7.5 text-muted-foreground">متاجر وتطبيقات متكاملة لبيع الأدوية ومنتجات العناية أونلاين مع إدارة الوصفات والمخزون والتوصيل.</p>
              <Link href="/services/pharmacy-ecommerce" className="inline-flex items-center gap-1.5 text-sm font-medium text-sabq transition-colors hover:text-forest focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring dark:text-lime">
                <span>استكشف متجر الصيدليات</span>
                <ArrowLeft className="size-3.5" aria-hidden />
              </Link>
            </div>
            <div className="sabq-specular-card group relative aspect-4/3 overflow-hidden rounded-xl border border-border lg:col-span-6">
              <Image
                src={pharmacyEcommerceImg}
                alt="متاجر إلكترونية للصيدليات"
                fill
                placeholder="blur"
                quality={75}
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
              />
            </div>
          </Reveal>

          {/* 3 & 4. LMS + Clinics */}
          <Reveal variant="fade-up" className="grid gap-8 border-b border-border pb-12 lg:grid-cols-12">
            <article className="sabq-specular-card flex flex-col overflow-hidden rounded-xl border border-border bg-card lg:col-span-7">
              <div className="group relative aspect-video w-full overflow-hidden">
                <Image src={educationSystemsImg} alt="الأنظمة التعليمية" fill placeholder="blur" quality={75} sizes="(min-width: 1024px) 58vw, 100vw" className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105" />
              </div>
              <div className="flex flex-1 flex-col justify-between gap-2 p-8">
                <div className="space-y-2">
                  <p className="text-xs font-medium tracking-[0.4px] text-muted-foreground dark:text-sage">٣ / الأنظمة التعليمية</p>
                  <h3 className="type-headline-sm text-foreground">الأنظمة التعليمية</h3>
                  <p className="text-base leading-6.5 text-muted-foreground">منصات تنظّم المحتوى والطلاب والمتابعة في مكان واحد.</p>
                </div>
                <Link href="/services/education-systems" className="mt-2 inline-flex items-center gap-1.5 text-sm font-medium text-sabq transition-colors hover:text-forest focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring dark:text-lime">
                  <span>اطلب عرض النظام التعليمي</span>
                  <ArrowLeft className="size-3.5" aria-hidden />
                </Link>
              </div>
            </article>

            <article className="sabq-specular-card flex flex-col overflow-hidden rounded-xl border border-border bg-card lg:col-span-5">
              <div className="group relative aspect-4/3 w-full overflow-hidden">
                <Image src={clinicManagementImg} alt="إدارة العيادات والمراكز الطبية" fill placeholder="blur" quality={75} sizes="(min-width: 1024px) 42vw, 100vw" className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105" />
              </div>
              <div className="flex flex-1 flex-col justify-between gap-2 p-8">
                <div className="space-y-2">
                  <p className="text-xs font-medium tracking-[0.4px] text-muted-foreground dark:text-sage">٤ / إدارة العيادات</p>
                  <h3 className="type-headline-sm text-foreground">إدارة العيادات والمراكز الطبية</h3>
                  <p className="text-base leading-6.5 text-muted-foreground">مواعيد وملفات ومتابعة أوضح لفريقك وتجربة أفضل لمرضاك.</p>
                </div>
                <Link href="/services/clinic-management" className="mt-2 inline-flex items-center gap-1.5 text-sm font-medium text-sabq transition-colors hover:text-forest focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring dark:text-lime">
                  <span>اطلب عرض نظام العيادات</span>
                  <ArrowLeft className="size-3.5" aria-hidden />
                </Link>
              </div>
            </article>
          </Reveal>

          {/* 5 & 6. Business Ops + Branding */}
          <Reveal variant="fade-up" className="grid gap-8 lg:grid-cols-12">
            <article className="sabq-specular-card flex flex-col overflow-hidden rounded-xl border border-border bg-card lg:col-span-5">
              <div className="group relative aspect-4/3 w-full overflow-hidden">
                <Image src={businessPlatformsImg} alt="منصات المحتوى وإدارة الأعمال" fill placeholder="blur" quality={75} sizes="(min-width: 1024px) 42vw, 100vw" className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105" />
              </div>
              <div className="flex flex-1 flex-col justify-between gap-2 p-8">
                <div className="space-y-2">
                  <p className="text-xs font-medium tracking-[0.4px] text-muted-foreground dark:text-sage">٥ / منصات المحتوى والأعمال</p>
                  <h3 className="type-headline-sm text-foreground">منصات المحتوى وإدارة الأعمال</h3>
                  <p className="text-base leading-6.5 text-muted-foreground">عملاء وطلبات وموظفين ومحتوى، من لوحة تحكم واحدة.</p>
                </div>
                <Link href="/services/business-platforms" className="mt-2 inline-flex items-center gap-1.5 text-sm font-medium text-sabq transition-colors hover:text-forest focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring dark:text-lime">
                  <span>استكشف لوحة الإدارة</span>
                  <ArrowLeft className="size-3.5" aria-hidden />
                </Link>
              </div>
            </article>

            <article className="sabq-specular-card flex flex-col overflow-hidden rounded-xl border border-border bg-card lg:col-span-7">
              <div className="group relative aspect-video w-full overflow-hidden">
                <Image src={brandingCreativeImg} alt="الهوية والخدمات الإبداعية" fill placeholder="blur" quality={75} sizes="(min-width: 1024px) 58vw, 100vw" className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105" />
              </div>
              <div className="flex flex-1 flex-col justify-between gap-2 p-8">
                <div className="space-y-2">
                  <p className="text-xs font-medium tracking-[0.4px] text-muted-foreground dark:text-sage">٦ / الهوية والخدمات الإبداعية</p>
                  <h3 className="type-headline-sm text-foreground">الهوية والخدمات الإبداعية</h3>
                  <p className="text-base leading-6.5 text-muted-foreground">هوية واضحة ومتماسكة تكمّل الحل التقني تحت مظلة واحدة.</p>
                </div>
                <Link href="/services/branding-creative" className="mt-2 inline-flex items-center gap-1.5 text-sm font-medium text-sabq transition-colors hover:text-forest focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring dark:text-lime">
                  <span>استكشف خدمات الهوية</span>
                  <ArrowLeft className="size-3.5" aria-hidden />
                </Link>
              </div>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
