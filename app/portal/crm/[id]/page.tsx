"use client";

import { AppShell } from "@/components/app-shell";
import { AppIcon } from "@/components/icons";
import { useLanguage } from "@/components/language-provider";
import Link from "next/link";

const activityLog = [
  { type: "whatsapp", textAr: "تم إرسال رسالة واتساب بعرض رحلة دبي", textEn: "WhatsApp message sent with Dubai trip offer", time: "09:42", date: "اليوم", dateEn: "Today", color: "#0f9f61" },
  { type: "note", textAr: "العميل مهتم بباقات العائلية للصيف", textEn: "Client interested in family summer packages", time: "أمس", date: "أمس", dateEn: "Yesterday", color: "#1456cc" },
  { type: "booking", textAr: "تم إنشاء حجز #BK-9921 - دبي لشخصين", textEn: "Booking #BK-9921 created - Dubai for 2", time: "منذ 3 أيام", date: "١٢ أبريل", dateEn: "Apr 12", color: "#c05a12" },
  { type: "call", textAr: "مكالمة هاتفية - 12 دقيقة", textEn: "Phone call - 12 minutes", time: "منذ أسبوع", date: "٨ أبريل", dateEn: "Apr 8", color: "#7c3aed" },
];

const bookingHistory = [
  { id: "#BK-9921", serviceAr: "باقة دبي 5 ليالي", serviceEn: "Dubai 5-night Package", date: "مايو ٢٠٢٦", dateEn: "May 2026", amount: "8,500", status: "confirmed" },
  { id: "#BK-8812", serviceAr: "رحلة إسطنبول", serviceEn: "Istanbul Trip", date: "يناير ٢٠٢٦", dateEn: "Jan 2026", amount: "6,200", status: "completed" },
];

export default function ClientDetailsPage() {
  const { t, dir } = useLanguage();
  const cd = t.clientDetails;

  return (
    <AppShell title={cd.title} subtitle={cd.subtitle}
      actions={
        <div style={{ display: "flex", gap: 10 }}>
          <Link href="/crm"><button className="button-secondary" style={{ padding: "10px 16px", fontSize: 13 }}>← {t.common.back}</button></Link>
          <button className="button-primary" style={{ padding: "10px 18px", fontSize: 13 }}>
            <AppIcon name="send" size={15} />
            {cd.sendWhatsApp}
          </button>
        </div>
      }
    >
      <div className="grid-2-1" style={{ gap: 24 }}>
        {/* Left: Main Content */}
        <div style={{ display: "grid", gap: 24 }}>
          {/* Client Info Card */}
          <div className="panel" style={{ padding: 28 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 20, marginBottom: 24 }}>
              <div style={{ width: 72, height: 72, borderRadius: 999, background: "linear-gradient(135deg,#1456cc,#0d45a8)", color: "white", display: "grid", placeItems: "center", fontSize: 28, fontWeight: 700, flexShrink: 0 }}>أ</div>
              <div>
                <div style={{ fontSize: 22, fontWeight: 800, marginBottom: 4 }}>أحمد عبدالله</div>
                <div className="muted" style={{ fontSize: 13 }}>Ahmed Abdullah</div>
                <div style={{ marginTop: 8, display: "flex", gap: 8 }}>
                  <span className="badge" style={{ background: "rgba(15,159,97,0.1)", color: "#0f9f61", fontSize: 12 }}>
                    {t.crm.stages.interested}
                  </span>
                  <span className="badge" style={{ background: "rgba(20,86,204,0.1)", color: "#1456cc", fontSize: 12 }}>
                    {t.crm.sources.whatsapp}
                  </span>
                </div>
              </div>
            </div>
            <div className="grid-2" style={{ gap: 16 }}>
              {[
                { icon: "phone-call" as const, label: t.common.phone, value: "+966 50 123 4567" },
                { icon: "mail" as const, label: t.common.email, value: "ahmed@email.com" },
                { icon: "calendar" as const, label: cd.memberSince, value: dir === "rtl" ? "يناير ٢٠٢٥" : "Jan 2025" },
                { icon: "trending-up" as const, label: cd.totalSpent, value: "14,700 SAR" },
              ].map(item => (
                <div key={item.label} style={{ display: "flex", alignItems: "center", gap: 12, padding: "14px", background: "var(--surface-soft)", borderRadius: 16 }}>
                  <div style={{ width: 36, height: 36, borderRadius: 10, background: "var(--surface)", display: "grid", placeItems: "center", color: "var(--primary)" }}>
                    <AppIcon name={item.icon} size={16} />
                  </div>
                  <div>
                    <div className="muted" style={{ fontSize: 11 }}>{item.label}</div>
                    <div style={{ fontWeight: 700, fontSize: 14 }}>{item.value}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Activity Log */}
          <div className="panel" style={{ padding: 28 }}>
            <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 20 }}>{cd.activityLog}</div>
            <div style={{ display: "grid", gap: 16 }}>
              {activityLog.map((a, i) => (
                <div key={i} style={{ display: "flex", gap: 16, alignItems: "flex-start" }}>
                  <div style={{ width: 10, height: 10, borderRadius: 999, background: a.color, marginTop: 5, flexShrink: 0 }} />
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 14 }}>{dir === "rtl" ? a.textAr : a.textEn}</div>
                    <div className="muted" style={{ fontSize: 12, marginTop: 4 }}>{dir === "rtl" ? a.date : a.dateEn} · {a.time}</div>
                  </div>
                </div>
              ))}
            </div>
            <button className="button-secondary" style={{ marginTop: 20, padding: "10px 18px", fontSize: 13, width: "100%" }}>
              <AppIcon name="plus-circle" size={15} />
              {cd.addNote}
            </button>
          </div>

          {/* Booking History */}
          <div className="panel" style={{ padding: 0, overflow: "hidden" }}>
            <div style={{ padding: "20px 24px", borderBottom: "1px solid var(--border)", fontWeight: 700, fontSize: 15 }}>{cd.bookingHistory}</div>
            <table className="data-table">
              <thead>
                <tr>
                  <th>#ID</th>
                  <th>{t.bookings.colService}</th>
                  <th>{t.common.date}</th>
                  <th>{t.bookings.colAmount}</th>
                  <th>{t.common.status}</th>
                </tr>
              </thead>
              <tbody>
                {bookingHistory.map(b => (
                  <tr key={b.id}>
                    <td style={{ fontWeight: 700, color: "var(--primary)", fontFamily: "monospace" }}>{b.id}</td>
                    <td>{dir === "rtl" ? b.serviceAr : b.serviceEn}</td>
                    <td className="muted" style={{ fontSize: 13 }}>{dir === "rtl" ? b.date : b.dateEn}</td>
                    <td style={{ fontWeight: 700 }}>{b.amount} SAR</td>
                    <td>
                      <span className="badge" style={{ background: b.status === "completed" ? "rgba(15,159,97,0.1)" : "rgba(20,86,204,0.1)", color: b.status === "completed" ? "#0f9f61" : "#1456cc", fontSize: 12 }}>
                        {b.status === "completed" ? t.common.completed : t.bookings.statuses.confirmed}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right: Follow-up Panel */}
        <div style={{ display: "grid", gap: 24, alignContent: "start" }}>
          <div className="panel" style={{ padding: 24 }}>
            <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 16 }}>{cd.scheduleFollowUp}</div>
            <div style={{ display: "grid", gap: 12 }}>
              <label style={{ fontSize: 13, fontWeight: 600, color: "var(--muted)" }}>{cd.followUpDate}</label>
              <input type="date" style={{ padding: "12px", borderRadius: 12, border: "1px solid var(--border)", outline: "none", fontSize: 14, background: "var(--surface)", width: "100%" }} />
              <label style={{ fontSize: 13, fontWeight: 600, color: "var(--muted)" }}>{t.common.notes}</label>
              <textarea rows={4} style={{ padding: "12px", borderRadius: 12, border: "1px solid var(--border)", outline: "none", fontSize: 14, background: "var(--surface)", resize: "vertical", fontFamily: "inherit" }} placeholder={dir === "rtl" ? "اكتب ملاحظاتك هنا..." : "Write your notes here..."} />
              <button className="button-primary" style={{ padding: "12px", width: "100%" }}>
                {cd.scheduleFollowUp}
              </button>
            </div>
          </div>

          <div className="panel" style={{ padding: 24 }}>
            <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 16 }}>{dir === "rtl" ? "إحصائيات العميل" : "Client Stats"}</div>
            {[
              { label: cd.totalBookings, value: "3" },
              { label: cd.totalSpent, value: "14,700 SAR" },
              { label: cd.memberSince, value: dir === "rtl" ? "يناير ٢٠٢٥" : "Jan 2025" },
            ].map(s => (
              <div key={s.label} style={{ display: "flex", justifyContent: "space-between", padding: "12px 0", borderBottom: "1px solid var(--border)" }}>
                <span className="muted" style={{ fontSize: 13 }}>{s.label}</span>
                <span style={{ fontWeight: 700, fontSize: 14 }}>{s.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AppShell>
  );
}
