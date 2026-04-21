"use client";

import { AdminShell } from "@/components/admin-shell";
import { AppIcon } from "@/components/icons";
import { useLanguage } from "@/components/language-provider";

const ADMIN_PRIMARY = "#7c3aed";
const ADMIN_STRONG = "#5b21b6";

const transactions = [
  { id: "INV-20240401", agencyAr: "نخيل للسياحة",     agencyEn: "Nakheel Travel",    amount: "SAR 18,400", method: "credit_card", date: "2024-04-01", status: "paid"    },
  { id: "INV-20240402", agencyAr: "الوطنية للرحلات",   agencyEn: "Al-Wataniya Tours", amount: "SAR 6,200",  method: "bank",        date: "2024-04-02", status: "paid"    },
  { id: "INV-20240403", agencyAr: "درة السياحة",       agencyEn: "Durrat Tourism",    amount: "SAR 2,800",  method: "credit_card", date: "2024-04-03", status: "pending" },
  { id: "INV-20240404", agencyAr: "الخليج للتنظيم",    agencyEn: "Gulf Tourism Org.", amount: "SAR 5,800",  method: "bank",        date: "2024-04-04", status: "paid"    },
  { id: "INV-20240405", agencyAr: "رحال ترافل",        agencyEn: "Rahhal Travel",     amount: "SAR 1,499",  method: "credit_card", date: "2024-04-05", status: "failed"  },
  { id: "INV-20240406", agencyAr: "الأفق للسياحة",    agencyEn: "Ufuq Tourism",     amount: "SAR 9,100",  method: "credit_card", date: "2024-04-06", status: "paid"    },
  { id: "INV-20240407", agencyAr: "سما العرب",         agencyEn: "Sama Al-Arab",      amount: "SAR 12,300", method: "bank",        date: "2024-04-07", status: "pending" },
  { id: "INV-20240408", agencyAr: "وادي السياحة",      agencyEn: "Wadi Tourism",      amount: "SAR 3,750",  method: "credit_card", date: "2024-04-08", status: "paid"    },
];

export default function BillingPage() {
  const { dir } = useLanguage();
  const isRtl = dir === "rtl";

  const kpis = [
    {
      labelAr: "الإيراد الشهري (MRR)",  labelEn: "MRR",
      value: "SAR 284,500",              icon: "trending-up" as const,
      deltaAr: "+6.1% عن الشهر الماضي", deltaEn: "+6.1% vs last month",
      bg: `linear-gradient(135deg, ${ADMIN_PRIMARY}, ${ADMIN_STRONG})`,
    },
    {
      labelAr: "الإيراد السنوي (ARR)",   labelEn: "ARR",
      value: "SAR 3,414,000",            icon: "bar-chart-3" as const,
      deltaAr: "بناءً على MRR الحالي",  deltaEn: "Based on current MRR",
      bg: `linear-gradient(135deg, #0f9f61, #0a7a4a)`,
    },
    {
      labelAr: "معدل الإلغاء",          labelEn: "Churn Rate",
      value: "2.3%",                     icon: "alert-triangle" as const,
      deltaAr: "-0.4% عن الشهر الماضي", deltaEn: "-0.4% vs last month",
      bg: `linear-gradient(135deg, #c05a12, #9a4710)`,
    },
    {
      labelAr: "معدل التحصيل",          labelEn: "Collection Rate",
      value: "97.8%",                    icon: "file-check" as const,
      deltaAr: "ممتاز",                  deltaEn: "Excellent",
      bg: `linear-gradient(135deg, #1456cc, #0d45a8)`,
    },
  ];

  const statusConfig = (status: string) => {
    if (status === "paid")    return { bg: "#0f9f6118", color: "#0f9f61", labelAr: "مدفوع",  labelEn: "Paid"    };
    if (status === "pending") return { bg: "#c05a1218", color: "#c05a12", labelAr: "معلق",   labelEn: "Pending" };
    return                           { bg: "#d23b3b18", color: "#d23b3b", labelAr: "فشل",    labelEn: "Failed"  };
  };

  const methodLabel = (m: string, rtl: boolean) =>
    m === "credit_card"
      ? rtl ? "بطاقة ائتمان" : "Credit Card"
      : rtl ? "تحويل بنكي"  : "Bank Transfer";

  const methodIcon = (m: string) =>
    m === "credit_card" ? "credit-card" as const : "building" as const;

  const ccPct = Math.round((transactions.filter(t => t.method === "credit_card").length / transactions.length) * 100);
  const bankPct = 100 - ccPct;

  return (
    <AdminShell
      title={isRtl ? "الدفع والفوترة" : "Billing & Payments"}
      subtitle={isRtl ? "إدارة المدفوعات والفواتير وأساليب الدفع" : "Manage payments, invoices, and payment methods"}
      actions={
        <button
          type="button"
          className="button-primary"
          style={{ background: `linear-gradient(135deg, ${ADMIN_PRIMARY}, ${ADMIN_STRONG})` }}
        >
          <AppIcon name="download" size={15} />
          {isRtl ? "تصدير" : "Export"}
        </button>
      }
    >
      <div className="section-grid">

        {/* KPI Cards */}
        <div className="grid-4">
          {kpis.map((kpi, i) => (
            <div key={i} className="stat-card" style={{ position: "relative", overflow: "hidden" }}>
              <div style={{
                position: "absolute", top: -24, insetInlineEnd: -24,
                width: 100, height: 100, borderRadius: "50%", background: `${ADMIN_PRIMARY}10`,
              }} />
              <div style={{
                width: 46, height: 46, borderRadius: 13, background: kpi.bg,
                display: "grid", placeItems: "center", color: "white",
                marginBottom: 14, boxShadow: "0 8px 20px rgba(0,0,0,0.18)",
              }}>
                <AppIcon name={kpi.icon} size={20} />
              </div>
              <div style={{ fontSize: 12, color: "var(--muted-foreground)", fontWeight: 600, marginBottom: 4 }}>
                {isRtl ? kpi.labelAr : kpi.labelEn}
              </div>
              <div style={{ fontSize: 24, fontWeight: 800, fontFamily: "var(--font-headline)", letterSpacing: "-0.02em", marginBottom: 6 }}>
                {kpi.value}
              </div>
              <div style={{ fontSize: 12, color: "var(--muted-foreground)" }}>
                {isRtl ? kpi.deltaAr : kpi.deltaEn}
              </div>
            </div>
          ))}
        </div>

        {/* Payment Methods */}
        <div className="panel" style={{ padding: 28 }}>
          <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 6 }}>
            {isRtl ? "طرق الدفع" : "Payment Methods"}
          </div>
          <div style={{ fontSize: 12, color: "var(--muted-foreground)", marginBottom: 24 }}>
            {isRtl ? "توزيع طرق الدفع المستخدمة" : "Breakdown of payment methods used"}
          </div>

          <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
            {/* Credit Card */}
            <div style={{ flex: 1, minWidth: 180, padding: "20px 22px", borderRadius: 16, border: "1px solid var(--border)", background: "var(--surface-soft)" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
                <div style={{ width: 36, height: 36, borderRadius: 10, background: `${ADMIN_PRIMARY}18`, display: "grid", placeItems: "center", color: ADMIN_PRIMARY }}>
                  <AppIcon name="credit-card" size={16} />
                </div>
                <span style={{ fontWeight: 700, fontSize: 14 }}>{isRtl ? "بطاقة ائتمان" : "Credit Card"}</span>
              </div>
              <div style={{ fontSize: 32, fontWeight: 800, color: ADMIN_PRIMARY, fontFamily: "var(--font-headline)", marginBottom: 8 }}>
                68%
              </div>
              <div style={{ height: 8, borderRadius: 999, background: "var(--border)", overflow: "hidden" }}>
                <div style={{ width: "68%", height: "100%", background: ADMIN_PRIMARY, borderRadius: 999 }} />
              </div>
              <div style={{ fontSize: 12, color: "var(--muted-foreground)", marginTop: 8 }}>
                {isRtl ? `${Math.round(transactions.length * 0.68)} معاملة` : `${Math.round(transactions.length * 0.68)} transactions`}
              </div>
            </div>

            {/* Bank Transfer */}
            <div style={{ flex: 1, minWidth: 180, padding: "20px 22px", borderRadius: 16, border: "1px solid var(--border)", background: "var(--surface-soft)" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
                <div style={{ width: 36, height: 36, borderRadius: 10, background: "#1456cc18", display: "grid", placeItems: "center", color: "#1456cc" }}>
                  <AppIcon name="building" size={16} />
                </div>
                <span style={{ fontWeight: 700, fontSize: 14 }}>{isRtl ? "تحويل بنكي" : "Bank Transfer"}</span>
              </div>
              <div style={{ fontSize: 32, fontWeight: 800, color: "#1456cc", fontFamily: "var(--font-headline)", marginBottom: 8 }}>
                32%
              </div>
              <div style={{ height: 8, borderRadius: 999, background: "var(--border)", overflow: "hidden" }}>
                <div style={{ width: "32%", height: "100%", background: "#1456cc", borderRadius: 999 }} />
              </div>
              <div style={{ fontSize: 12, color: "var(--muted-foreground)", marginTop: 8 }}>
                {isRtl ? `${Math.round(transactions.length * 0.32)} معاملة` : `${Math.round(transactions.length * 0.32)} transactions`}
              </div>
            </div>

            {/* Combined stacked bar */}
            <div style={{ width: "100%", display: "flex", alignItems: "center", gap: 12 }}>
              <span style={{ fontSize: 12, color: "var(--muted-foreground)", whiteSpace: "nowrap", width: 90, textAlign: isRtl ? "right" : "left" }}>
                {isRtl ? "التوزيع الكلي" : "Overall split"}
              </span>
              <div style={{ flex: 1, height: 14, borderRadius: 999, overflow: "hidden", display: "flex", gap: 2 }}>
                <div style={{ width: "68%", background: ADMIN_PRIMARY, borderRadius: "999px 0 0 999px" }} />
                <div style={{ width: "32%", background: "#1456cc", borderRadius: "0 999px 999px 0" }} />
              </div>
            </div>
          </div>
        </div>

        {/* Transactions Table */}
        <div className="panel" style={{ padding: 0 }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "22px 28px", borderBottom: "1px solid var(--border)" }}>
            <div>
              <div style={{ fontWeight: 700, fontSize: 16 }}>{isRtl ? "المعاملات الأخيرة" : "Recent Transactions"}</div>
              <div style={{ fontSize: 12, color: "var(--muted-foreground)", marginTop: 2 }}>
                {isRtl ? "آخر 8 فواتير" : "Latest 8 invoices"}
              </div>
            </div>
            <div style={{ display: "flex", gap: 8 }}>
              <button type="button" className="button-ghost" style={{ fontSize: 13 }}>
                <AppIcon name="filter" size={13} />
                {isRtl ? "تصفية" : "Filter"}
              </button>
              <button type="button" className="button-secondary" style={{ fontSize: 13 }}>
                <AppIcon name="download" size={13} />
                {isRtl ? "تصدير" : "Export"}
              </button>
            </div>
          </div>

          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>{isRtl ? "رقم الفاتورة" : "Invoice ID"}</th>
                  <th>{isRtl ? "الوكالة" : "Agency"}</th>
                  <th>{isRtl ? "المبلغ" : "Amount"}</th>
                  <th>{isRtl ? "طريقة الدفع" : "Method"}</th>
                  <th>{isRtl ? "التاريخ" : "Date"}</th>
                  <th>{isRtl ? "الحالة" : "Status"}</th>
                  <th>{isRtl ? "إجراء" : "Action"}</th>
                </tr>
              </thead>
              <tbody>
                {transactions.map((tx, i) => {
                  const cfg = statusConfig(tx.status);
                  return (
                    <tr key={i}>
                      <td>
                        <span style={{ fontFamily: "var(--font-headline)", fontSize: 12, color: ADMIN_PRIMARY, fontWeight: 700 }}>
                          {tx.id}
                        </span>
                      </td>
                      <td>
                        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                          <div style={{ width: 32, height: 32, borderRadius: 9, background: `${ADMIN_PRIMARY}18`, display: "grid", placeItems: "center", color: ADMIN_PRIMARY, flexShrink: 0 }}>
                            <AppIcon name="building" size={14} />
                          </div>
                          <span style={{ fontWeight: 600, fontSize: 13 }}>{isRtl ? tx.agencyAr : tx.agencyEn}</span>
                        </div>
                      </td>
                      <td style={{ fontWeight: 800 }}>{tx.amount}</td>
                      <td>
                        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                          <AppIcon name={methodIcon(tx.method)} size={13} />
                          <span style={{ fontSize: 13 }}>{methodLabel(tx.method, isRtl)}</span>
                        </div>
                      </td>
                      <td style={{ fontSize: 13, color: "var(--muted-foreground)" }}>{tx.date}</td>
                      <td>
                        <span style={{
                          display: "inline-flex", alignItems: "center", gap: 5,
                          padding: "4px 10px", borderRadius: 999, fontSize: 12, fontWeight: 700,
                          background: cfg.bg, color: cfg.color,
                        }}>
                          <span style={{ width: 6, height: 6, borderRadius: "50%", background: "currentColor" }} />
                          {isRtl ? cfg.labelAr : cfg.labelEn}
                        </span>
                      </td>
                      <td>
                        <button type="button" className="button-ghost" style={{ fontSize: 12, padding: "4px 12px" }}>
                          <AppIcon name="file-text" size={12} />
                          {isRtl ? "عرض" : "View"}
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
