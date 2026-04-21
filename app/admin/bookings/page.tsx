"use client";

import { useState } from "react";
import { AdminShell } from "@/components/admin-shell";
import { AppIcon } from "@/components/icons";
import { useLanguage } from "@/components/language-provider";

const ACCENT = "#7c3aed";

type BookingStatus = "confirmed" | "pending" | "cancelled" | "disputed";

interface Booking {
  id: string;
  agencyAr: string;
  agencyEn: string;
  clientAr: string;
  clientEn: string;
  serviceAr: string;
  serviceEn: string;
  amount: string;
  status: BookingStatus;
  dateAr: string;
  dateEn: string;
}

const bookings: Booking[] = [
  {
    id: "BK-8801",
    agencyAr: "وكالة النخبة",
    agencyEn: "Elite Travel",
    clientAr: "أحمد الشمري",
    clientEn: "Ahmed Al-Shamri",
    serviceAr: "رحلة دبي – 3 أشخاص",
    serviceEn: "Dubai Trip – 3 persons",
    amount: "$1,240",
    status: "confirmed",
    dateAr: "15 أبريل 2026",
    dateEn: "Apr 15, 2026",
  },
  {
    id: "BK-8802",
    agencyAr: "سكاي تورز",
    agencyEn: "Sky Tours",
    clientAr: "سارة الفارسي",
    clientEn: "Sara Al-Farsi",
    serviceAr: "باقة عمرة – شخصان",
    serviceEn: "Umrah Package – 2 persons",
    amount: "$890",
    status: "pending",
    dateAr: "14 أبريل 2026",
    dateEn: "Apr 14, 2026",
  },
  {
    id: "BK-8803",
    agencyAr: "وكالة الأفق",
    agencyEn: "Horizon Agency",
    clientAr: "محمد الزهراني",
    clientEn: "Mohammed Al-Zahrani",
    serviceAr: "فندق باريس – 5 ليالٍ",
    serviceEn: "Paris Hotel – 5 nights",
    amount: "$2,100",
    status: "cancelled",
    dateAr: "13 أبريل 2026",
    dateEn: "Apr 13, 2026",
  },
  {
    id: "BK-8804",
    agencyAr: "وكالة القمر",
    agencyEn: "Moon Agency",
    clientAr: "نورة العتيبي",
    clientEn: "Noura Al-Otaibi",
    serviceAr: "رحلة عائلية إلى تركيا",
    serviceEn: "Family Trip to Turkey",
    amount: "$3,450",
    status: "confirmed",
    dateAr: "12 أبريل 2026",
    dateEn: "Apr 12, 2026",
  },
  {
    id: "BK-8805",
    agencyAr: "وكالة النجوم",
    agencyEn: "Stars Agency",
    clientAr: "خالد المطيري",
    clientEn: "Khaled Al-Mutairi",
    serviceAr: "تأشيرة بريطانيا + فندق",
    serviceEn: "UK Visa + Hotel",
    amount: "$760",
    status: "disputed",
    dateAr: "11 أبريل 2026",
    dateEn: "Apr 11, 2026",
  },
  {
    id: "BK-8806",
    agencyAr: "ذهبي تورز",
    agencyEn: "Golden Tours",
    clientAr: "ريم الحربي",
    clientEn: "Reem Al-Harbi",
    serviceAr: "باقة المالديف الفاخرة",
    serviceEn: "Maldives Luxury Package",
    amount: "$5,200",
    status: "confirmed",
    dateAr: "10 أبريل 2026",
    dateEn: "Apr 10, 2026",
  },
  {
    id: "BK-8807",
    agencyAr: "وكالة الرحالة",
    agencyEn: "Traveler Agency",
    clientAr: "فيصل الدوسري",
    clientEn: "Faisal Al-Dosari",
    serviceAr: "رحلة لندن – 7 ليالٍ",
    serviceEn: "London Trip – 7 nights",
    amount: "$1,980",
    status: "pending",
    dateAr: "9 أبريل 2026",
    dateEn: "Apr 9, 2026",
  },
  {
    id: "BK-8808",
    agencyAr: "وكالة النخبة",
    agencyEn: "Elite Travel",
    clientAr: "منى الغامدي",
    clientEn: "Mona Al-Ghamdi",
    serviceAr: "إسطنبول وكبادوكيا",
    serviceEn: "Istanbul & Cappadocia",
    amount: "$2,640",
    status: "disputed",
    dateAr: "8 أبريل 2026",
    dateEn: "Apr 8, 2026",
  },
];

const statusConfig: Record<BookingStatus, { labelAr: string; labelEn: string; bg: string; color: string }> = {
  confirmed: { labelAr: "مؤكد",    labelEn: "Confirmed", bg: "rgba(15,159,97,0.12)",   color: "#0f9f61" },
  pending:   { labelAr: "معلّق",    labelEn: "Pending",   bg: "rgba(192,90,18,0.12)",   color: "#c05a12" },
  cancelled: { labelAr: "ملغى",    labelEn: "Cancelled", bg: "rgba(210,59,59,0.12)",   color: "#d23b3b" },
  disputed:  { labelAr: "متنازع",  labelEn: "Disputed",  bg: "rgba(124,58,237,0.12)",  color: ACCENT    },
};

const agencies = ["all", "Elite Travel", "Sky Tours", "Horizon Agency", "Moon Agency", "Stars Agency", "Golden Tours", "Traveler Agency"];

export default function BookingsPage() {
  const { dir } = useLanguage();
  const isRtl = dir === "rtl";
  const [agencyFilter, setAgencyFilter] = useState("all");

  const totalValue  = "$18,260";
  const totalCount  = bookings.length;
  const pendingIssues = bookings.filter((b) => b.status === "pending" || b.status === "disputed").length;
  const resolved    = bookings.filter((b) => b.status === "confirmed" || b.status === "cancelled").length;

  const kpis = [
    { label: isRtl ? "إجمالي الحجوزات" : "Total Bookings",   value: totalCount,    icon: "calendar" as const,      bg: `linear-gradient(135deg,${ACCENT},#5b21b6)`,  soft: "rgba(124,58,237,0.08)" },
    { label: isRtl ? "مشكلات معلّقة" : "Pending Issues",     value: pendingIssues, icon: "alert-triangle" as const, bg: "linear-gradient(135deg,#c05a12,#9a4710)",    soft: "rgba(192,90,18,0.08)" },
    { label: isRtl ? "تم الحل" : "Resolved",                  value: resolved,      icon: "file-check" as const,    bg: "linear-gradient(135deg,#0f9f61,#0a7a4a)",    soft: "rgba(15,159,97,0.08)" },
    { label: isRtl ? "إجمالي القيمة" : "Total Value",         value: totalValue,    icon: "dollar" as const,        bg: "linear-gradient(135deg,#1456cc,#0d45a8)",    soft: "rgba(20,86,204,0.08)" },
  ];

  const filtered = agencyFilter === "all"
    ? bookings
    : bookings.filter((b) => b.agencyEn === agencyFilter);

  return (
    <AdminShell
      title={isRtl ? "دعم الحجوزات العالمية" : "Global Bookings Support"}
      subtitle={isRtl ? "مراجعة ودعم حجوزات جميع الوكالات" : "Review and support bookings across all agencies"}
      actions={
        <>
          <button className="button-secondary" style={{ fontSize: 14, padding: "10px 18px" }}>
            <AppIcon name="download" size={15} />
            {isRtl ? "تصدير" : "Export"}
          </button>
        </>
      }
    >
      <div className="section-grid">
        {/* KPIs */}
        <div className="grid-4">
          {kpis.map((k) => (
            <div key={k.label} className="stat-card" style={{ position: "relative", overflow: "hidden" }}>
              <div style={{
                position: "absolute", top: 0, insetInlineEnd: 0,
                width: 72, height: 72, background: k.soft,
                borderRadius: isRtl ? "0 24px 0 72px" : "24px 0 72px 0",
              }} />
              <div style={{
                width: 44, height: 44, borderRadius: 14, background: k.bg,
                display: "grid", placeItems: "center", color: "white",
                marginBottom: 14, boxShadow: "0 8px 18px rgba(0,0,0,0.14)",
              }}>
                <AppIcon name={k.icon} size={20} />
              </div>
              <div className="muted" style={{ fontSize: 13, marginBottom: 6 }}>{k.label}</div>
              <div style={{ fontSize: 28, fontWeight: 800, letterSpacing: "-0.02em" }}>{k.value}</div>
            </div>
          ))}
        </div>

        {/* Table */}
        <div className="panel" style={{ padding: 0, overflow: "hidden" }}>
          <div style={{
            padding: "22px 28px", display: "flex",
            justifyContent: "space-between", alignItems: "center",
            borderBottom: "1px solid var(--border)", flexWrap: "wrap", gap: 12,
          }}>
            <div style={{ fontWeight: 700, fontSize: 16 }}>
              {isRtl ? "قائمة الحجوزات" : "Bookings List"}
            </div>
            {/* Agency filter */}
            <div className="pill-input" style={{ width: 220 }}>
              <AppIcon name="filter" size={14} />
              <select
                value={agencyFilter}
                onChange={(e) => setAgencyFilter(e.target.value)}
                style={{ fontSize: 13 }}
              >
                <option value="all">{isRtl ? "جميع الوكالات" : "All Agencies"}</option>
                {agencies.slice(1).map((a) => (
                  <option key={a} value={a}>{a}</option>
                ))}
              </select>
            </div>
          </div>
          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>{isRtl ? "رقم الحجز" : "Booking ID"}</th>
                  <th>{isRtl ? "الوكالة" : "Agency"}</th>
                  <th>{isRtl ? "العميل" : "Client"}</th>
                  <th>{isRtl ? "الخدمة" : "Service"}</th>
                  <th>{isRtl ? "المبلغ" : "Amount"}</th>
                  <th>{isRtl ? "الحالة" : "Status"}</th>
                  <th>{isRtl ? "التاريخ" : "Date"}</th>
                  <th>{isRtl ? "إجراءات" : "Actions"}</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((bk) => {
                  const st = statusConfig[bk.status];
                  return (
                    <tr key={bk.id}>
                      <td>
                        <span style={{ fontFamily: "monospace", fontWeight: 700, fontSize: 13, color: ACCENT }}>
                          {bk.id}
                        </span>
                      </td>
                      <td style={{ fontWeight: 500, fontSize: 13 }}>{isRtl ? bk.agencyAr : bk.agencyEn}</td>
                      <td>
                        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                          <div style={{
                            width: 32, height: 32, borderRadius: "50%",
                            background: `linear-gradient(135deg,${ACCENT},#5b21b6)`,
                            color: "white", display: "grid", placeItems: "center",
                            fontSize: 12, fontWeight: 700, flexShrink: 0,
                          }}>
                            {(isRtl ? bk.clientAr : bk.clientEn).charAt(0)}
                          </div>
                          <span style={{ fontWeight: 600, fontSize: 13 }}>
                            {isRtl ? bk.clientAr : bk.clientEn}
                          </span>
                        </div>
                      </td>
                      <td style={{ fontSize: 13, maxWidth: 180 }}>{isRtl ? bk.serviceAr : bk.serviceEn}</td>
                      <td style={{ fontWeight: 700 }} dir="ltr">{bk.amount}</td>
                      <td>
                        <span className="badge" style={{ background: st.bg, color: st.color, fontSize: 12 }}>
                          <span style={{ width: 6, height: 6, borderRadius: "50%", background: st.color, display: "inline-block" }} />
                          {isRtl ? st.labelAr : st.labelEn}
                        </span>
                      </td>
                      <td className="muted" style={{ fontSize: 13 }}>
                        {isRtl ? bk.dateAr : bk.dateEn}
                      </td>
                      <td>
                        <div style={{ display: "flex", gap: 6 }}>
                          <button className="button-secondary" style={{ padding: "6px 14px", fontSize: 12 }}>
                            {isRtl ? "عرض" : "View"}
                          </button>
                          {bk.status === "disputed" && (
                            <button style={{
                              padding: "6px 14px", fontSize: 12, borderRadius: 999,
                              border: "none", cursor: "pointer",
                              background: "rgba(124,58,237,0.1)", color: ACCENT, fontWeight: 700,
                            }}>
                              {isRtl ? "حل النزاع" : "Resolve"}
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </AdminShell>
  );
}
