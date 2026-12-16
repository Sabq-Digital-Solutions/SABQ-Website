"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/shared/lib/utils";
import { Reveal } from "@/shared/components/reveal";

const contactFaqs = [
  {
    q: "هل الاستشارة الأولى مجانية، وماذا أجهّز قبلها؟",
    a: "نعم، الجلسة الاستكشافية الأولى مجانية. يكفي أن تشاركنا وصفًا بسيطًا لفكرة المشروع أو المشكلة التي تواجه فريقك، وسنساعدك في ترتيب المتطلبات.",
  },
  {
    q: "كيف يتم تحديد التكلفة والمدة الزمنية للمشروع؟",
    a: "لا نعتمد أسعارًا أو مددًا موحدة قبل فهم التفاصيل؛ بل نحدد التكلفة والجدول الزمني بدقة بعد مرحلة الاكتشاف ومراجعة تفاصيل الشغل والتسليمات المطلوبة معك.",
  },
  {
    q: "ماذا لو لم أكن متأكدًا من المسار التقني الأنسب لمشروعي؟",
    a: "هذا طبيعي جدًا؛ خلال المكالمة الأولى نوضح لك متى يكون النظام القطاعي كافيًا ومتى يستحق عملك استثمارًا في تطوير مخصص بالكامل.",
  },
] as const;

export function ContactFaq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="space-y-3">
      {contactFaqs.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <Reveal key={item.q} variant="fade-up" delay={idx * 80}>
            <div className="rounded-xl border border-border bg-card">
              <button
                type="button"
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className="flex w-full cursor-pointer items-center justify-between gap-4 p-5 text-start font-medium text-foreground"
              >
                <span>{item.q}</span>
                <ChevronDown
                  className={cn(
                    "size-4 shrink-0 transition-transform duration-240 ease-[cubic-bezier(0.22,1,0.36,1)]",
                    isOpen && "rotate-180",
                  )}
                  aria-hidden
                />
              </button>
              {isOpen && (
                <p className="px-5 pb-5 text-sm leading-6 text-muted-foreground">{item.a}</p>
              )}
            </div>
          </Reveal>
        );
      })}
    </div>
  );
}
