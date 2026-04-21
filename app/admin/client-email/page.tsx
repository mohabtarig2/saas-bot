"use client";

import { useState } from "react";
import { AdminShell } from "@/components/admin-shell";
import { AppIcon } from "@/components/icons";
import { useLanguage } from "@/components/language-provider";

const threads = [
  { id: 1, from: "أحمد العمري",    fromEn: "Ahmed Al-Omari",   subject: "استفسار عن باقة دبي",          subjectEn: "Inquiry about Dubai package",     preview: "أود الاستفسار عن تفاصيل الباقة السياحية لدبي...",          previewEn: "I would like to inquire about the Dubai tour package details...", time: "٩:٤٢ ص", timeEn: "9:42 AM",  unread: true,  body: "السلام عليكم، أود الاستفسار عن تفاصيل باقة دبي 5 ليالٍ. هل تشمل التأشيرة والنقل من المطار؟ وما هي أسعار غرف الفندق للأسرة المكونة من 4 أشخاص؟", bodyEn: "Hello, I'd like to inquire about the Dubai 5-night package. Does it include visa and airport transfer? What are the hotel room prices for a family of 4?" },
  { id: 2, from: "سارة الزهراني", fromEn: "Sara Al-Zahrani",   subject: "تأكيد الحجز #BK-9921",          subjectEn: "Booking confirmation #BK-9921",    preview: "هل يمكنك تأكيد حجزي لرحلة إسطنبول؟",                     previewEn: "Can you confirm my Istanbul trip booking?",              time: "أمس",    timeEn: "Yesterday", unread: false, body: "مرحباً، أرجو التأكد من تفاصيل حجزي رقم BK-9921 لرحلة إسطنبول المقررة في مايو. لم أتلق إيميل التأكيد حتى الآن.", bodyEn: "Hi, please verify my booking BK-9921 for the Istanbul trip scheduled in May. I haven't received a confirmation email yet." },
  { id: 3, from: "محمد الحربي",   fromEn: "Mohammed Al-Harbi", subject: "استرداد مبلغ الإلغاء",           subjectEn: "Cancellation refund request",      preview: "قمت بإلغاء الحجز منذ أسبوع ولم يصلني المبلغ...",         previewEn: "I cancelled the booking a week ago and haven't received refund...", time: "١٢ أبريل", timeEn: "Apr 12", unread: true,  body: "قمت بإلغاء حجز فندق القاهرة #BK-8845 منذ أسبوع ولم يصلني المبلغ المسترد حتى الآن. أرجو متابعة الأمر.", bodyEn: "I cancelled Cairo hotel booking #BK-8845 a week ago and still haven't received the refund. Please follow up." },
  { id: 4, from: "نورة العتيبي",  fromEn: "Noura Al-Otaibi",   subject: "تعديل تاريخ السفر",             subjectEn: "Travel date modification",         preview: "أريد تغيير تاريخ السفر من ٢٠ مايو إلى ٢٧ مايو...",       previewEn: "I want to change the travel date from May 20 to May 27...", time: "١٠ أبريل", timeEn: "Apr 10", unread: false, body: "أود تعديل تاريخ رحلتنا العائلية إلى تركيا من ٢٠ مايو إلى ٢٧ مايو إن أمكن. هل هناك رسوم إضافية؟", bodyEn: "I'd like to change our family Turkey trip from May 20 to May 27 if possible. Are there any additional fees?" },
  { id: 5, from: "خالد المطيري",  fromEn: "Khaled Al-Mutairi", subject: "شكوى: جودة الفندق",             subjectEn: "Complaint: Hotel quality",         preview: "الفندق لا يتطابق مع الوصف المقدم على الموقع...",         previewEn: "The hotel does not match the description on the website...", time: "٨ أبريل", timeEn: "Apr 8",   unread: true,  body: "الفندق الذي تم حجزه لا يتطابق مع الوصف والصور المعروضة على الموقع. الغرفة أصغر بكثير والإطلالة مختلفة تماماً.", bodyEn: "The hotel booked does not match the description and photos on the website. The room is much smaller and the view is completely different." },
  { id: 6, from: "فاطمة الشمري",  fromEn: "Fatima Al-Shamri",  subject: "طلب فاتورة رسمية",              subjectEn: "Official invoice request",         preview: "أحتاج إلى فاتورة رسمية للحجز رقم BK-7731...",           previewEn: "I need an official invoice for booking BK-7731...",     time: "٦ أبريل", timeEn: "Apr 6",   unread: false, body: "أحتاج إلى فاتورة رسمية مفصّلة للحجز رقم BK-7731 لتقديمها لشركة التأمين. هل يمكنكم إرسالها على بريدي الإلكتروني؟", bodyEn: "I need a detailed official invoice for booking BK-7731 to submit to the insurance company. Can you send it to my email?" },
];

export default function ClientEmailPage() {
  const { dir } = useLanguage();
  const isRtl = dir === "rtl";
  const [selected, setSelected] = useState(threads[0]);

  return (
    <AdminShell
      title={isRtl ? "صندوق بريد العملاء" : "Client Email Inbox"}
      subtitle={isRtl ? "مراسلات العملاء الواردة عبر جميع الوكالات" : "Incoming client emails across all agencies"}
    >
      <div className="panel" style={{ padding: 0, overflow: "hidden", display: "grid", gridTemplateColumns: "320px minmax(0,1fr)", minHeight: 600 }}>

        {/* Thread list */}
        <div style={{ borderInlineEnd: "1px solid var(--border)", overflowY: "auto" }}>
          <div style={{ padding: "16px", borderBottom: "1px solid var(--border)" }}>
            <div className="pill-input">
              <AppIcon name="search" size={14} />
              <input placeholder={isRtl ? "بحث..." : "Search..."} style={{ fontSize: 13 }} />
            </div>
          </div>
          {threads.map(t => (
            <div key={t.id} onClick={() => setSelected(t)} style={{ padding: "16px 18px", borderBottom: "1px solid var(--border)", cursor: "pointer", background: selected.id === t.id ? "rgba(124,58,237,0.06)" : "transparent", borderInlineStart: selected.id === t.id ? "3px solid #7c3aed" : "3px solid transparent", transition: "all 0.15s" }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5 }}>
                <span style={{ fontWeight: t.unread ? 800 : 600, fontSize: 14 }}>{isRtl ? t.from : t.fromEn}</span>
                <span style={{ fontSize: 11, color: "var(--muted-foreground)" }}>{isRtl ? t.time : t.timeEn}</span>
              </div>
              <div style={{ fontWeight: t.unread ? 700 : 500, fontSize: 13, marginBottom: 4, color: t.unread ? "var(--text)" : "var(--muted-foreground)" }}>
                {isRtl ? t.subject : t.subjectEn}
              </div>
              <div style={{ fontSize: 12, color: "var(--muted-foreground)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                {isRtl ? t.preview : t.previewEn}
              </div>
              {t.unread && <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#7c3aed", marginTop: 6 }} />}
            </div>
          ))}
        </div>

        {/* Email detail */}
        <div style={{ padding: 32, display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ borderBottom: "1px solid var(--border)", paddingBottom: 20 }}>
            <h2 style={{ margin: "0 0 14px", fontSize: 20, fontWeight: 800 }}>{isRtl ? selected.subject : selected.subjectEn}</h2>
            <div style={{ display: "flex", gap: 16, fontSize: 13, color: "var(--muted-foreground)" }}>
              <span><strong style={{ color: "var(--text)" }}>{isRtl ? "من:" : "From:"}</strong> {isRtl ? selected.from : selected.fromEn}</span>
              <span>{isRtl ? selected.time : selected.timeEn}</span>
            </div>
          </div>

          <p style={{ fontSize: 15, lineHeight: 1.8, color: "var(--text)", margin: 0 }}>
            {isRtl ? selected.body : selected.bodyEn}
          </p>

          <div style={{ display: "flex", gap: 10, marginTop: "auto" }}>
            <button className="button-primary" style={{ padding: "11px 22px", background: "linear-gradient(135deg,#7c3aed,#5b21b6)" }}>
              <AppIcon name="send" size={15} />
              {isRtl ? "رد" : "Reply"}
            </button>
            <button className="button-secondary" style={{ padding: "11px 18px" }}>
              {isRtl ? "تحويل" : "Forward"}
            </button>
            <button className="button-secondary" style={{ padding: "11px 18px", color: "#d23b3b" }}>
              {isRtl ? "أرشفة" : "Archive"}
            </button>
          </div>
        </div>
      </div>
    </AdminShell>
  );
}
