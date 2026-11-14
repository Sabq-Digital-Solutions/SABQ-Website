"use client";

import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { ArrowLeft } from "lucide-react";

import { Button } from "@/components/ui/button";
import { services } from "@/content/site";

const field =
  "w-full border border-input bg-card px-5 py-4 text-base text-sabq placeholder:text-muted-foreground/70 focus:border-forest focus:outline-none focus:ring-2 focus:ring-sage/40";

export function ContactForm() {
  const [sending, setSending] = useState(false);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setSending(true);

    window.setTimeout(() => {
      setSending(false);
      form.reset();
      toast.success("شكرًا لتواصلك مع سبق", { description: "هنرجع لك في أقرب وقت." });
    }, 700);
  }

  return (
    <form
      onSubmit={onSubmit}
      aria-busy={sending}
      className="rounded-lg bg-card p-8 shadow-soft md:p-12 lg:col-span-7"
    >
      <p className="eyebrow text-forest">Start a project</p>
      <h2 className="heading-display mt-4 text-3xl text-sabq md:text-4xl">ابدأ مشروعك</h2>
      <div className="mt-10 grid gap-5 sm:grid-cols-2">
        <label className="block">
          <span className="mb-2 block text-sm font-bold text-sabq">الاسم</span>
          <input name="name" autoComplete="name" required className={field} placeholder="اسمك بالكامل" />
        </label>
        <label className="block">
          <span className="mb-2 block text-sm font-bold text-sabq">الشركة / المشروع</span>
          <input name="company" autoComplete="organization" className={field} placeholder="اسم نشاطك" />
        </label>
        <label className="block">
          <span className="mb-2 block text-sm font-bold text-sabq">البريد الإلكتروني</span>
          <input
            name="email"
            type="email"
            autoComplete="email"
            required
            className={field}
            placeholder="name@company.com"
            dir="ltr"
          />
        </label>
        <label className="block">
          <span className="mb-2 block text-sm font-bold text-sabq">رقم الهاتف</span>
          <input
            name="phone"
            type="tel"
            autoComplete="tel"
            className={field}
            placeholder="+20 / +966"
            dir="ltr"
          />
        </label>
        <label className="block sm:col-span-2">
          <span className="mb-2 block text-sm font-bold text-sabq">الخدمة المطلوبة</span>
          <select name="service" className={field} defaultValue="">
            <option value="" disabled>
              اختر الخدمة
            </option>
            {services.map((service) => (
              <option key={service.title}>{service.title}</option>
            ))}
            <option>لست متأكدًا بعد</option>
          </select>
        </label>
        <label className="block sm:col-span-2">
          <span className="mb-2 block text-sm font-bold text-sabq">احكِ لنا عن مشروعك</span>
          <textarea
            name="message"
            required
            rows={5}
            className={field}
            placeholder="إيه طبيعة عملك؟ وإيه التحدي اللي عايز تحله؟"
          />
        </label>
      </div>
      <Button type="submit" size="xl" className="mt-8 w-full sm:w-auto" disabled={sending}>
        {sending ? "جارٍ الإرسال..." : "أرسل طلبك"}
        <ArrowLeft aria-hidden="true" />
      </Button>
    </form>
  );
}
