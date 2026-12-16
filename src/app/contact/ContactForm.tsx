"use client";

import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { Send } from "lucide-react";
import { Button } from "@/shared/ui/button";
import { services } from "@/content/site";
import { cn } from "@/shared/lib/utils";

const serviceOptions = [
  ...services.map((s) => s.title),
  "لست متأكدًا بعد",
];

const fieldClass =
  "w-full rounded-[10px] border border-input bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/70 focus:border-forest focus:outline-none focus:ring-2 focus:ring-ring dark:bg-surface-elevated";

export function ContactForm() {
  const [selectedService, setSelectedService] = useState(serviceOptions[0] ?? "");
  const [sending, setSending] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    setSending(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          service: String(formData.get("service") ?? ""),
          name: String(formData.get("name") ?? ""),
          company: String(formData.get("company") ?? ""),
          email: String(formData.get("email") ?? ""),
          phone: String(formData.get("phone") ?? ""),
          budget: String(formData.get("budget") ?? "undecided"),
          message: String(formData.get("message") ?? ""),
        }),
      });

      const result = (await response.json().catch(() => ({}))) as { ok?: boolean; error?: string };

      if (!response.ok || !result.ok) {
        toast.error("تعذر إرسال الطلب", {
          description: result.error ?? "حدث خطأ غير متوقع، يرجى المحاولة مرة أخرى.",
        });
        return;
      }

      form.reset();
      toast.success("شكرًا لتواصلك مع سَبْق", {
        description: "تم إرسال تفاصيل مشروعك بنجاح وسنتواصل معك في أقرب وقت.",
      });
    } catch {
      toast.error("تعذر الاتصال بالخادم", {
        description: "يرجى التحقق من اتصال الإنترنت والمحاولة مرة أخرى.",
      });
    } finally {
      setSending(false);
    }
  }

  return (
    <form
      id="consultation-form"
      onSubmit={onSubmit}
      aria-busy={sending}
      className="scroll-mt-24 rounded-xl border border-border bg-card p-7 shadow-soft md:p-10 lg:col-span-7"
    >
      <p className="text-xs font-medium tracking-[0.4px] text-muted-foreground dark:text-sage">
        ملخص الاستشارة
      </p>
      <h2 className="type-headline-md mt-2 text-foreground">أرسل تفاصيل مشروعك</h2>
      <p className="mt-2 text-sm leading-6 text-muted-foreground">
        املأ البيانات التالية لنراجع طلبك ونرتب محادثة واضحة حول احتياجاتك والخطوة المناسبة.
      </p>

      <div className="mt-8 space-y-6">
        <div>
          <p className="mb-3 text-sm font-medium text-foreground">نوع الخدمة المطلوبة *</p>
          <input type="hidden" name="service" value={selectedService} />
          <div className="flex flex-wrap gap-2">
            {serviceOptions.map((option) => {
              const active = selectedService === option;
              return (
                <button
                  key={option}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelectedService(option)}
                  className={cn(
                    "cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors",
                    active
                      ? "border-sabq bg-sabq text-white dark:border-primary dark:bg-primary dark:text-primary-foreground"
                      : "border-border bg-background text-foreground hover:border-outline dark:bg-surface-elevated",
                  )}
                >
                  {option}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block">
            <span className="mb-2 block text-sm font-medium text-foreground">الاسم *</span>
            <input name="name" autoComplete="name" required className={fieldClass} placeholder="مثال: طارق المنصور" />
          </label>
          <label className="block">
            <span className="mb-2 block text-sm font-medium text-foreground">اسم الشركة أو المشروع *</span>
            <input
              name="company"
              autoComplete="organization"
              required
              className={fieldClass}
              placeholder="مثال: أكاديمية الأفق / مشروع خاص"
            />
          </label>
          <label className="block">
            <span className="mb-2 block text-sm font-medium text-foreground">البريد الإلكتروني *</span>
            <input
              name="email"
              type="email"
              autoComplete="email"
              required
              className={cn(fieldClass, "text-right")}
              placeholder="name@company.com"
              dir="ltr"
            />
          </label>
          <label className="block">
            <span className="mb-2 block text-sm font-medium text-foreground">رقم الهاتف *</span>
            <input
              name="phone"
              type="tel"
              autoComplete="tel"
              required
              className={cn(fieldClass, "text-right")}
              placeholder="+201024266801"
              dir="ltr"
            />
          </label>
        </div>

        <label className="block">
          <span className="mb-2 block text-sm font-medium text-foreground">الميزانية المتوقعة (اختياري)</span>
          <select name="budget" className={fieldClass} defaultValue="undecided">
            <option value="undecided">لم نحدد بعد — نود مناقشتها معكم</option>
            <option value="starter">ميزانية مبدئية (موقع أو نظام أساسي)</option>
            <option value="mid">متوسطة (تخصيص أو نظام متكامل)</option>
            <option value="enterprise">مؤسسية (تطوير مخصص متكامل)</option>
          </select>
        </label>

        <label className="block">
          <span className="mb-2 block text-sm font-medium text-foreground">وصف المشروع *</span>
          <textarea
            name="message"
            required
            rows={4}
            className={fieldClass}
            placeholder="اشرح باختصار فكرة المشروع، أو التحدي التشغيلي الذي ترغب في حله، ومن سيستخدم النظام..."
          />
        </label>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <p className="text-xs text-muted-foreground">بيانات مشروعك تعامل بسرية تامة.</p>
        <Button type="submit" variant="lime" size="lg" disabled={sending}>
          <span>{sending ? "جارٍ الإرسال..." : "إرسال طلب الاستشارة"}</span>
          <Send className="size-4" aria-hidden />
        </Button>
      </div>
    </form>
  );
}
