"use client";

import { AdminShell } from "@/components/admin-shell";
import { AppIcon } from "@/components/icons";
import { useLanguage } from "@/components/language-provider";

const ACCENT = "#7c3aed";

type InvoiceStatus = "paid" | "overdue" | "pending";

interface Invoice {
  id: string;
  agencyAr: string;
  agencyEn: string;
  clientAr: string;
  clientEn: string;
  serviceAr: string;
  serviceEn: string;
  amount: string;
  dueDateAr: string;
  dueDateEn: string;
  status: InvoiceStatus;
}

const invoices: Invoice[] = [
  {
    id: "INV-2201",
    agencyAr: "وكالة النخبة",
    agencyEn: "Elite Travel",
    clientAr: "أحمد الشمري",
    clientEn: "Ahmed Al-Shamri",
    serviceAr: "رحلة دبي – 3 أشخاص",
    serviceEn: "Dubai Trip – 3 pax",
    amount: "$1,240",
    dueDateAr: "20 أبريل 2026",
    dueDateEn: "Apr 20, 2026",
    status: "paid",
  },
  {
    id: "INV-2202",
    agencyAr: "سكاي تورز",
    agencyEn: "Sky Tours",
    clientAr: "سارة الفارسي",
    clientEn: "Sara Al-Farsi",
    serviceAr: "باقة عمرة",
    serviceEn: "Umrah Package",
    amount: "$890",
    dueDateAr: "10 أبريل 2026",
    dueDateEn: "Apr 10, 2026",
    status: "overdue",
  },
  {
    id: "INV-2203",
    agencyAr: "وكالة الأفق",
    agencyEn: "Horizon Agency",
    clientAr: "نورة العتيبي",
    clientEn: "Noura Al-Otaibi",
    serviceAr: "رحلة عائلية – تركيا",
    serviceEn: "Family Trip – Turkey",
    amount: "$3,450",
    dueDateAr: "25 أبريل 2026",
    dueDateEn: "Apr 25, 2026",
    status: "pending",
  },
  {
    id: "INV-2204",
    agencyAr: "وكالة القمر",
    agencyEn: "Moon Agency",
    clientAr: "خالد المطيري",
    clientEn: "Khaled Al-Mutairi",
    serviceAr: "تأشيرة + فندق لندن",
    serviceEn: "UK Visa + London Hotel",
    amount: "$760",
    dueDateAr: "5 أبريل 2026",
    dueDateEn: "Apr 5, 2026",
    status: "overdue",
  },
  {
    id: "INV-2205",
    agencyAr: "ذهبي تورز",
    agencyEn: "Golden Tours",
    clientAr: "ريم الحربي",
    clientEn: "Reem Al-Harbi",
    serviceAr: "باقة المالديف الفاخرة",
    serviceEn: "Maldives Luxury Package",
    amount: "$5,200",
    dueDateAr: "30 أبريل 2026",
    dueDateEn: "Apr 30, 2026",
    status: "paid",
  },
  {
    id: "INV-2206",
    agencyAr: "وكالة النجوم",
    agencyEn: "Stars Agency",
    clientAr: "فيصل الدوسري",
    clientEn: "Faisal Al-Dosari",
    serviceAr: "رحلة لندن – 7 ليالٍ",
    serviceEn: "London Trip – 7 nights",
    amount: "$1,980",
    dueDateAr: "18 أبريل 2026",
    dueDateEn: "Apr 18, 2026",
    status: "pending",
  },
  {
    id: "INV-2207",
    agencyAr: "وكالة الرحالة",
    agencyEn: "Traveler Agency",
    clientAr: "منى الغامدي",
    clientEn: "Mona Al-Ghamdi",
    serviceAr: "إسطنبول وكبادوكيا",
    serviceEn: "Istanbul & Cappadocia",
    amount: "$2,640",
    dueDateAr: "12 أبريل 2026",
    dueDateEn: "Apr 12, 2026",
    status: "paid",
  },
  {
    id: "INV-2208",
    agencyAr: "وكالة النخبة",
    agencyEn: "Elite Travel",
    clientAr: "وليد القحطاني",
    clientEn: "Waleed Al-Qahtani",
    serviceAr: "باريس رومانسية – 4 ليالٍ",
    serviceEn: "Paris Romance – 4 nights",
    amount: "$1,870",
    dueDateAr: "1 مايو 2026",
    dueDateEn: "May 1, 2026",
    status: "pending",
  },
];

const statusConfig: Record<InvoiceStatus, { labelAr: string; labelEn: string; bg: string; color: string }> = {
  paid:    { labelAr: "مدفوع",   labelEn: "Paid",    bg: "rgba(15,159,97,0.12)",  color: "#0f9f61" },
  overdue: { labelAr: "متأخر",   labelEn: "Overdue", bg: "rgba(210,59,59,0.12)",  color: "#d23b3b" },
  pending: { labelAr: "معلّق",   labelEn: "Pending", bg: "rgba(192,90,18,0.12)",  color: "#c05a12" },
};

export default function InvoicesPage() {
  const { dir } = useLanguage();
  const isRtl = dir === "rtl";

  const totalCount = invoices.length;
  const paidCount  = invoices.filter((i) => i.status === "paid").length;
  const overdueCount = invoices.filter((i) => i.status === "overdue").length;
  const totalValue = "$18,030";

  const kpis = [
    { label: isRtl ? "إجمالي الفواتير" : "Total Invoices", value: totalCount,   icon: "file-text" as const,  bg: `linear-gradient(135deg,${ACCENT},#5b21b6)`, soft: "rgba(124,58,237,0.08)" },
    { label: isRtl ? "مدفوعة" : "Paid",                     value: paidCount,    icon: "file-check" as const, bg: "linear-gradient(135deg,#0f9f61,#0a7a4a)",  soft: "rgba(15,159,97,0.08)" },
    { label: isRtl ? "متأخرة" : "Overdue",                  value: overdueCount, icon: "alert-triangle" as const, bg: "linear-gradient(135deg,#d23b3b,#b02c2c)", soft: "rgba(210,59,59,0.08)" },
    { label: isRtl ? "إجمالي القيمة" : "Total Value",        value: totalValue,   icon: "dollar" as const,     bg: "linear-gradient(135deg,#1456cc,#0d45a8)",  soft: "rgba(20,86,204,0.08)" },
  ];

  return (
    <AdminShell
      title={isRtl ? "فواتير الوكالات" : "Agency Invoices"}
      subtitle={isRtl ? "مراجعة وإدارة فواتير جميع الوكالات" : "Review and manage invoices across all agencies"}
      actions={
        <>
          <button className="button-secondary" style={{ fontSize: 14, padding: "10px 18px" }}>
            <AppIcon name="download" size={15} />
            {isRtl ? "تصدير" : "Export"}
          </button>
          <button
            className="button-primary"
            style={{ fontSize: 14, padding: "10px 18px", background: `linear-gradient(135deg,${ACCENT},#5b21b6)`, boxShadow: `0 12px 24px rgba(124,58,237,0.25)` }}
          >
            <AppIcon name="plus-circle" size={15} />
            {isRtl ? "فاتورة جديدة" : "New Invoice"}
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
            padding: "22px 28px",
            display: "flex", justifyContent: "space-between", alignItems: "center",
            borderBottom: "1px solid var(--border)", flexWrap: "wrap", gap: 12,
          }}>
            <div>
              <div style={{ fontWeight: 700, fontSize: 16 }}>
                {isRtl ? "قائمة الفواتير" : "Invoice List"}
              </div>
              <div className="muted" style={{ fontSize: 13, marginTop: 4 }}>
                {isRtl ? `${invoices.length} فاتورة` : `${invoices.length} invoices`}
              </div>
            </div>
            <button className="button-secondary" style={{ fontSize: 13, padding: "9px 16px" }}>
              <AppIcon name="filter" size={14} />
              {isRtl ? "تصفية" : "Filter"}
            </button>
          </div>
          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>{isRtl ? "رقم الفاتورة" : "Invoice #"}</th>
                  <th>{isRtl ? "الوكالة" : "Agency"}</th>
                  <th>{isRtl ? "العميل" : "Client"}</th>
                  <th>{isRtl ? "الخدمة" : "Service"}</th>
                  <th>{isRtl ? "المبلغ" : "Amount"}</th>
                  <th>{isRtl ? "تاريخ الاستحقاق" : "Due Date"}</th>
                  <th>{isRtl ? "الحالة" : "Status"}</th>
                  <th>{isRtl ? "إجراءات" : "Actions"}</th>
                </tr>
              </thead>
              <tbody>
                {invoices.map((inv) => {
                  const st = statusConfig[inv.status];
                  return (
                    <tr key={inv.id}>
                      <td>
                        <span style={{ fontFamily: "monospace", fontWeight: 700, fontSize: 13, color: ACCENT }}>
                          {inv.id}
                        </span>
                      </td>
                      <td style={{ fontWeight: 500, fontSize: 13 }}>
                        {isRtl ? inv.agencyAr : inv.agencyEn}
                      </td>
                      <td style={{ fontWeight: 500, fontSize: 13 }}>
                        {isRtl ? inv.clientAr : inv.clientEn}
                      </td>
                      <td style={{ fontSize: 13, maxWidth: 180 }}>
                        {isRtl ? inv.serviceAr : inv.serviceEn}
                      </td>
                      <td style={{ fontWeight: 700 }} dir="ltr">{inv.amount}</td>
                      <td className="muted" style={{ fontSize: 13 }}>
                        {isRtl ? inv.dueDateAr : inv.dueDateEn}
                      </td>
                      <td>
                        <span className="badge" style={{ background: st.bg, color: st.color, fontSize: 12 }}>
                          <span style={{ width: 6, height: 6, borderRadius: "50%", background: st.color, display: "inline-block" }} />
                          {isRtl ? st.labelAr : st.labelEn}
                        </span>
                      </td>
                      <td>
                        <div style={{ display: "flex", gap: 6 }}>
                          <button className="button-secondary" style={{ padding: "6px 14px", fontSize: 12 }}>
                            <AppIcon name="file-text" size={13} />
                            {isRtl ? "عرض" : "View"}
                          </button>
                          {inv.status !== "paid" && (
                            <button style={{
                              padding: "6px 14px", fontSize: 12, borderRadius: 999,
                              border: "none", cursor: "pointer",
                              background: "rgba(15,159,97,0.1)", color: "#0f9f61", fontWeight: 700,
                            }}>
                              {isRtl ? "وضع علامة مدفوع" : "Mark Paid"}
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
