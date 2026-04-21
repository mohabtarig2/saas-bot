"use client";

import { AdminShell } from "@/components/admin-shell";
import { AppIcon } from "@/components/icons";
import { useLanguage } from "@/components/language-provider";

const disputes = [
  { id: "DSP-001", agency: "وكالة النخبة",   agencyEn: "Elite Agency",    client: "أحمد العمري",    clientEn: "Ahmed Al-Omari",   amount: "8,500",  reason: "خدمة لم تُقدَّم",        reasonEn: "Service not delivered",   status: "open",      date: "١٤ أبريل" },
  { id: "DSP-002", agency: "رحلات الأفق",    agencyEn: "Horizon Travels",  client: "سارة الزهراني", clientEn: "Sara Al-Zahrani",   amount: "3,200",  reason: "خطأ في الفاتورة",         reasonEn: "Billing error",           status: "reviewing", date: "١٢ أبريل" },
  { id: "DSP-003", agency: "ساعات السفر",    agencyEn: "Travel Hours",     client: "محمد الحربي",   clientEn: "Mohammed Al-Harbi", amount: "12,800", reason: "إلغاء بدون استرداد",      reasonEn: "Cancellation no refund",  status: "resolved",  date: "١٠ أبريل" },
  { id: "DSP-004", agency: "درب المسافر",    agencyEn: "Traveler's Path",  client: "نورة العتيبي",  clientEn: "Noura Al-Otaibi",   amount: "5,600",  reason: "جودة الخدمة",             reasonEn: "Poor service quality",    status: "rejected",  date: "٩ أبريل"  },
  { id: "DSP-005", agency: "جولات الربوع",   agencyEn: "Al-Rabwa Tours",   client: "خالد المطيري",  clientEn: "Khaled Al-Mutairi", amount: "21,000", reason: "فشل الحجز",               reasonEn: "Booking failure",         status: "open",      date: "٨ أبريل"  },
  { id: "DSP-006", agency: "نجوم الرحلات",   agencyEn: "Star Trips",       client: "فاطمة الشمري",  clientEn: "Fatima Al-Shamri",  amount: "4,100",  reason: "رسوم غير مصرح بها",       reasonEn: "Unauthorized charge",     status: "reviewing", date: "٦ أبريل"  },
];

const statusCfg: Record<string, { bg: string; color: string; label: string; labelAr: string }> = {
  open:      { bg: "rgba(210,59,59,0.1)",  color: "#d23b3b", label: "Open",      labelAr: "مفتوح"      },
  reviewing: { bg: "rgba(192,90,18,0.1)",  color: "#c05a12", label: "Reviewing", labelAr: "قيد المراجعة" },
  resolved:  { bg: "rgba(15,159,97,0.1)",  color: "#0f9f61", label: "Resolved",  labelAr: "محلول"      },
  rejected:  { bg: "rgba(95,113,136,0.1)", color: "#5f7188", label: "Rejected",  labelAr: "مرفوض"      },
};

export default function DisputesPage() {
  const { dir } = useLanguage();
  const isRtl = dir === "rtl";

  const open      = disputes.filter(d => d.status === "open").length;
  const reviewing = disputes.filter(d => d.status === "reviewing").length;
  const resolved  = disputes.filter(d => d.status === "resolved").length;
  const total     = disputes.reduce((s, d) => s + Number(d.amount.replace(",", "")), 0);

  const kpis = [
    { label: isRtl ? "نزاعات مفتوحة"     : "Open Disputes",    value: String(open),      icon: "alert-triangle" as const, color: "#d23b3b" },
    { label: isRtl ? "قيد المراجعة"       : "Under Review",     value: String(reviewing), icon: "clock"          as const, color: "#c05a12" },
    { label: isRtl ? "محلولة"             : "Resolved",         value: String(resolved),  icon: "activity"       as const, color: "#0f9f61" },
    { label: isRtl ? "إجمالي المبالغ"     : "Total Disputed",   value: `${total.toLocaleString()} ر.س`, icon: "dollar" as const, color: "#7c3aed" },
  ];

  return (
    <AdminShell
      title={isRtl ? "تسوية النزاعات" : "Dispute Management"}
      subtitle={isRtl ? "إدارة نزاعات الوكالات والعملاء" : "Manage agency and client disputes"}
    >
      <div className="section-grid">
        <div className="grid-4">
          {kpis.map(k => (
            <div key={k.label} className="stat-card" style={{ position: "relative", overflow: "hidden" }}>
              <div style={{ position: "absolute", top: 0, insetInlineEnd: 0, width: 70, height: 70, background: `${k.color}18`, borderRadius: isRtl ? "0 24px 0 70px" : "24px 0 70px 0" }} />
              <div style={{ width: 40, height: 40, borderRadius: 12, background: k.color, display: "grid", placeItems: "center", color: "white", marginBottom: 14 }}>
                <AppIcon name={k.icon} size={18} />
              </div>
              <div className="muted" style={{ fontSize: 13, marginBottom: 4 }}>{k.label}</div>
              <div style={{ fontSize: 22, fontWeight: 800 }}>{k.value}</div>
            </div>
          ))}
        </div>

        <div className="panel" style={{ padding: 0, overflow: "hidden" }}>
          <div className="table-wrap">
            <table className="data-table">
              <thead><tr>
                <th>{isRtl ? "رقم النزاع" : "ID"}</th>
                <th>{isRtl ? "الوكالة" : "Agency"}</th>
                <th>{isRtl ? "العميل" : "Client"}</th>
                <th>{isRtl ? "المبلغ" : "Amount"}</th>
                <th>{isRtl ? "السبب" : "Reason"}</th>
                <th>{isRtl ? "الحالة" : "Status"}</th>
                <th>{isRtl ? "التاريخ" : "Date"}</th>
                <th>{isRtl ? "إجراء" : "Action"}</th>
              </tr></thead>
              <tbody>
                {disputes.map(d => {
                  const s = statusCfg[d.status];
                  return (
                    <tr key={d.id}>
                      <td><span style={{ fontFamily: "monospace", fontSize: 12, color: "var(--muted-foreground)" }}>{d.id}</span></td>
                      <td style={{ fontWeight: 600 }}>{isRtl ? d.agency : d.agencyEn}</td>
                      <td>{isRtl ? d.client : d.clientEn}</td>
                      <td style={{ fontWeight: 700, color: "#d23b3b" }}>{d.amount} ر.س</td>
                      <td className="muted" style={{ fontSize: 13 }}>{isRtl ? d.reason : d.reasonEn}</td>
                      <td><span className="badge" style={{ background: s.bg, color: s.color, fontSize: 12 }}>{isRtl ? s.labelAr : s.label}</span></td>
                      <td className="muted" style={{ fontSize: 13 }}>{d.date}</td>
                      <td>
                        <button className="button-secondary" style={{ padding: "6px 14px", fontSize: 12 }}>
                          {isRtl ? "مراجعة" : "Review"}
                        </button>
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
