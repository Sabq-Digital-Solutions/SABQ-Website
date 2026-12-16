import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { z } from "zod";
import { contactMeta } from "@/content/site";

const contactSchema = z.object({
  service: z.string().trim().min(1, "يرجى اختيار نوع الخدمة المطلوبة").max(120),
  name: z.string().trim().min(2, "يرجى إدخال الاسم").max(120),
  company: z.string().trim().min(1, "يرجى إدخال اسم الشركة أو المشروع").max(160),
  email: z.string().trim().email("يرجى إدخال بريد إلكتروني صحيح").max(160),
  phone: z.string().trim().min(6, "يرجى إدخال رقم هاتف صحيح").max(40),
  budget: z.string().trim().max(80).optional().default("undecided"),
  message: z.string().trim().min(5, "يرجى كتابة وصف مختصر للمشروع").max(4000),
});

const budgetLabels: Record<string, string> = {
  undecided: "لم نحدد بعد — نود مناقشتها معكم",
  starter: "ميزانية مبدئية (موقع أو نظام أساسي)",
  mid: "متوسطة (تخصيص أو نظام متكامل)",
  enterprise: "مؤسسية (تطوير مخصص متكامل)",
};

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export async function POST(request: Request) {
  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: "بيانات الطلب غير صالحة." }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(payload);
  if (!parsed.success) {
    const firstError = parsed.error.issues[0]?.message ?? "يرجى مراجعة الحقول المطلوبة.";
    return NextResponse.json({ error: firstError }, { status: 400 });
  }

  const gmailUser = process.env.GMAIL_USER?.trim() || contactMeta.email;
  const gmailPass = process.env.GMAIL_APP_PASSWORD?.trim();
  const toEmail = process.env.CONTACT_TO_EMAIL?.trim() || contactMeta.email;

  if (!gmailPass) {
    return NextResponse.json(
      { error: "خدمة إرسال البريد غير مفعّلة بعد على الخادم. يرجى إضافة GMAIL_APP_PASSWORD في إعدادات البيئة." },
      { status: 503 },
    );
  }

  const data = parsed.data;
  const budgetLabel = budgetLabels[data.budget] ?? data.budget;

  const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    auth: {
      user: gmailUser,
      pass: gmailPass,
    },
  });

  const subject = `طلب استشارة جديد من ${data.name} — ${data.service}`;
  const textBody = [
    `طلب تواصل جديد من موقع سَبْق (SABQ)`,
    `----------------------------------------`,
    `الخدمة المطلوبة: ${data.service}`,
    `الاسم: ${data.name}`,
    `الشركة / المشروع: ${data.company}`,
    `البريد الإلكتروني: ${data.email}`,
    `رقم الهاتف: ${data.phone}`,
    `الميزانية المتوقعة: ${budgetLabel}`,
    ``,
    `وصف المشروع:`,
    data.message,
  ].join("\n");

  const htmlBody = `
    <div dir="rtl" style="font-family: Arial, sans-serif; line-height: 1.7; color: #11241E; max-width: 620px; margin: 0 auto; padding: 24px; background: #F5F2EC; border-radius: 12px;">
      <h2 style="margin: 0 0 16px; color: #1D3C34;">طلب استشارة جديد — موقع سَبْق</h2>
      <table style="width: 100%; border-collapse: collapse; background: #FFFFFF; border-radius: 8px; overflow: hidden;">
        <tr><td style="padding: 10px 14px; font-weight: bold; border-bottom: 1px solid #E5E7EB;">الخدمة المطلوبة</td><td style="padding: 10px 14px; border-bottom: 1px solid #E5E7EB;">${escapeHtml(data.service)}</td></tr>
        <tr><td style="padding: 10px 14px; font-weight: bold; border-bottom: 1px solid #E5E7EB;">الاسم</td><td style="padding: 10px 14px; border-bottom: 1px solid #E5E7EB;">${escapeHtml(data.name)}</td></tr>
        <tr><td style="padding: 10px 14px; font-weight: bold; border-bottom: 1px solid #E5E7EB;">الشركة / المشروع</td><td style="padding: 10px 14px; border-bottom: 1px solid #E5E7EB;">${escapeHtml(data.company)}</td></tr>
        <tr><td style="padding: 10px 14px; font-weight: bold; border-bottom: 1px solid #E5E7EB;">البريد الإلكتروني</td><td style="padding: 10px 14px; border-bottom: 1px solid #E5E7EB;" dir="ltr">${escapeHtml(data.email)}</td></tr>
        <tr><td style="padding: 10px 14px; font-weight: bold; border-bottom: 1px solid #E5E7EB;">رقم الهاتف</td><td style="padding: 10px 14px; border-bottom: 1px solid #E5E7EB;" dir="ltr">${escapeHtml(data.phone)}</td></tr>
        <tr><td style="padding: 10px 14px; font-weight: bold; border-bottom: 1px solid #E5E7EB;">الميزانية المتوقعة</td><td style="padding: 10px 14px; border-bottom: 1px solid #E5E7EB;">${escapeHtml(budgetLabel)}</td></tr>
      </table>
      <div style="margin-top: 16px; padding: 14px; background: #FFFFFF; border-radius: 8px;">
        <p style="margin: 0 0 6px; font-weight: bold;">وصف المشروع:</p>
        <p style="margin: 0; white-space: pre-wrap;">${escapeHtml(data.message)}</p>
      </div>
    </div>
  `;

  try {
    await transporter.sendMail({
      from: `"SABQ Website" <${gmailUser}>`,
      to: toEmail,
      replyTo: data.email,
      subject,
      text: textBody,
      html: htmlBody,
    });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { error: "تعذر إرسال الرسالة حاليًا. يمكنك التواصل معنا مباشرة عبر الواتساب أو البريد الإلكتروني." },
      { status: 500 },
    );
  }
}
