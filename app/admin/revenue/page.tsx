"use client";

import { AdminShell } from "@/components/admin-shell";
import { AppIcon } from "@/components/icons";
import { useLanguage } from "@/components/language-provider";

const ADMIN_PRIMARY = "#7c3aed";
const ADMIN_STRONG = "#5b21b6";

const monthlyRevenue = [
  { month: "May",  monthAr: "مايو",     value: 88200  },
  { month: "Jun",  monthAr: "يونيو",    value: 96400  },
  { month: "Jul",  monthAr: "يوليو",    value: 82700  },
  { month: "Aug",  monthAr: "أغسطس",   value: 105300 },
  { month: "Sep",  monthAr: "سبتمبر",  value: 112800 },
  { month: "Oct",  monthAr: "أكتوبر",  value: 108600 },
  { month: "Nov",  monthAr: "نوفمبر",  value: 118200 },
  { month: "Dec",  monthAr: "ديسمبر",  value: 115400 },
  { month: "Jan",  monthAr: "يناير",   value: 109700 },
  { month: "Feb",  monthAr: "فبراير",  value: 117300 },
  { month: "Mar",  monthAr: "مارس",    value: 122800 },
  { month: "Apr",  monthAr: "أبريل",   value: 107100 },
];

const maxRevenue = Math.max(...monthlyRevenue.map((m) => m.value));

const planBreakdown = [
  { nameAr: "ستارتر",   nameEn: "Starter",    pct: 18, color: "#1456cc" },
  { nameAr: "نمو",      nameEn: "Growth",     pct: 45, color: "#0f9f61" },
  { nameAr: "مؤسسي",   nameEn: "Enterprise", pct: 37, color: ADMIN_PRIMARY },
];

const commissions = [
  { agencyAr: "نخيل للسياحة",       agencyEn: "Nakheel Travel",       revenue: "SAR 128,400", rate: "15%", amount: "SAR 19,260", status: "paid"    },
  { agencyAr: "الوطنية للرحلات",     agencyEn: "Al-Wataniya Tours",    revenue: "SAR 84,200",  rate: "15%", amount: "SAR 12,630", status: "paid"    },
  { agencyAr: "درة السياحة",         agencyEn: "Durrat Tourism",       revenue: "SAR 61,700",  rate: "15%", amount: "SAR 9,255",  status: "paid"    },
  { agencyAr: "الخليج للتنظيم",      agencyEn: "Gulf Tourism Org.",    revenue: "SAR 73,900",  rate: "15%", amount: "SAR 11,085", status: "pending" },
  { agencyAr: "رحال ترافل",          agencyEn: "Rahhal Travel",        revenue: "SAR 49,300",  rate: "15%", amount: "SAR 7,395",  status: "paid"    },
  { agencyAr: "الأفق للسياحة",       agencyEn: "Ufuq Tourism",        revenue: "SAR 88,600",  rate: "15%", amount: "SAR 13,290", status: "pending" },
];

export default function RevenuePage() {
  const { dir } = useLanguage();
  const isRtl = dir === "rtl";

  const kpis = [
    {
      labelAr: "إجمالي الإيرادات",    labelEn: "Total Revenue",
      value: "SAR 1,284,500",         icon: "trending-up" as const,
      deltaAr: "+18.4% هذا العام",    deltaEn: "+18.4% this year",
      bg: `linear-gradient(135deg, ${ADMIN_PRIMARY}, ${ADMIN_STRONG})`,
    },
    {
      labelAr: "عمولة المنصة (15%)",  labelEn: "Platform Commission (15%)",
      value: "SAR 192,675",           icon: "dollar" as const,
      deltaAr: "من إجمالي الإيرادات", deltaEn: "of total revenue",
      bg: `linear-gradient(135deg, #0f9f61, #0a7a4a)`,
    },
    {
      labelAr: "مُسدَّد للوكالات",    labelEn: "Paid Out",
      value: "SAR 1,091,825",         icon: "wallet" as const,
      deltaAr: "85% من الإيرادات",   deltaEn: "85% of revenue",
      bg: `linear-gradient(135deg, #1456cc, #0d45a8)`,
    },
    {
      labelAr: "معلق",                labelEn: "Pending",
      value: "SAR 42,300",           icon: "clock" as const,
      deltaAr: "3 وكالات معلقة",    deltaEn: "3 agencies pending",
      bg: `linear-gradient(135deg, #c05a12, #9a4710)`,
    },
  ];

  const statusStyle = (status: string) =>
    status === "paid"
      ? { background: "#0f9f6118", color: "#0f9f61" }
      : { background: "#c05a1218", color: "#c05a12" };

  return (
    <AdminShell
      title={isRtl ? "الأرباح والعمولات" : "Revenue & Commissions"}
      subtitle={isRtl ? "تتبع إيرادات المنصة والعمولات المستحقة" : "Track platform revenue and outstanding commissions"}
      actions={
        <button
          type="button"
          className="button-primary"
          style={{ background: `linear-gradient(135deg, ${ADMIN_PRIMARY}, ${ADMIN_STRONG})` }}
        >
          <AppIcon name="download" size={15} />
          {isRtl ? "تصدير التقرير" : "Export Report"}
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
                width: 100, height: 100, borderRadius: "50%",
                background: `${ADMIN_PRIMARY}12`,
              }} />
              <div style={{
                width: 46, height: 46, borderRadius: 13,
                background: kpi.bg,
                display: "grid", placeItems: "center",
                color: "white", marginBottom: 14,
                boxShadow: `0 8px 20px rgba(0,0,0,0.18)`,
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

        {/* Chart + Breakdown */}
        <div className="grid-2-1" style={{ gap: 24 }}>

          {/* Monthly Bar Chart */}
          <div className="panel" style={{ padding: 28 }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 24 }}>
              <div>
                <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 2 }}>
                  {isRtl ? "الإيرادات الشهرية" : "Monthly Revenue"}
                </div>
                <div style={{ fontSize: 12, color: "var(--muted-foreground)" }}>
                  {isRtl ? "آخر 12 شهراً" : "Last 12 months"}
                </div>
              </div>
              <div style={{ fontSize: 20, fontWeight: 800, color: ADMIN_PRIMARY, fontFamily: "var(--font-headline)" }}>
                SAR 1,284,500
              </div>
            </div>

            <div style={{ display: "flex", alignItems: "flex-end", gap: 8, height: 148, padding: "0 4px" }}>
              {monthlyRevenue.map((m, i) => {
                const pct = (m.value / maxRevenue) * 100;
                const isLast = i === monthlyRevenue.length - 1;
                return (
                  <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 6, height: "100%", justifyContent: "flex-end" }}>
                    <div style={{
                      width: "100%", height: `${pct}%`,
                      borderRadius: "6px 6px 0 0",
                      background: isLast
                        ? `linear-gradient(180deg, ${ADMIN_PRIMARY}, ${ADMIN_STRONG})`
                        : `linear-gradient(180deg, ${ADMIN_PRIMARY}66, ${ADMIN_PRIMARY}33)`,
                      boxShadow: isLast ? `0 -4px 12px ${ADMIN_PRIMARY}44` : "none",
                      position: "relative",
                    }}>
                      {isLast && (
                        <div style={{
                          position: "absolute", top: -26, left: "50%", transform: "translateX(-50%)",
                          background: ADMIN_PRIMARY, color: "white",
                          fontSize: 9, fontWeight: 800, padding: "2px 5px", borderRadius: 4, whiteSpace: "nowrap",
                        }}>
                          {isRtl ? "الحالي" : "Now"}
                        </div>
                      )}
                    </div>
                    <div style={{ fontSize: 9, color: "var(--muted-foreground)", textAlign: "center" }}>
                      {isRtl ? m.monthAr : m.month}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Plan Breakdown */}
          <div className="panel" style={{ padding: 28 }}>
            <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 6 }}>
              {isRtl ? "الإيرادات حسب الباقة" : "Revenue by Plan"}
            </div>
            <div style={{ fontSize: 12, color: "var(--muted-foreground)", marginBottom: 24 }}>
              {isRtl ? "توزيع الحصص" : "Share distribution"}
            </div>

            {/* Donut-style stacked bar */}
            <div style={{ display: "flex", height: 18, borderRadius: 999, overflow: "hidden", marginBottom: 24, gap: 2 }}>
              {planBreakdown.map((p, i) => (
                <div key={i} style={{
                  width: `${p.pct}%`, background: p.color,
                  borderRadius: i === 0 ? "999px 0 0 999px" : i === planBreakdown.length - 1 ? "0 999px 999px 0" : 0,
                }} />
              ))}
            </div>

            <div style={{ display: "grid", gap: 14 }}>
              {planBreakdown.map((p, i) => (
                <div key={i} style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <div style={{ width: 12, height: 12, borderRadius: 4, background: p.color, flexShrink: 0 }} />
                    <span style={{ fontSize: 14, fontWeight: 600 }}>{isRtl ? p.nameAr : p.nameEn}</span>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                    <div style={{ width: 80, height: 6, borderRadius: 999, background: "var(--border)", overflow: "hidden" }}>
                      <div style={{ width: `${p.pct}%`, height: "100%", background: p.color, borderRadius: 999 }} />
                    </div>
                    <span style={{ fontSize: 13, fontWeight: 800, color: p.color, width: 32, textAlign: "end" }}>
                      {p.pct}%
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <div style={{ marginTop: 24, padding: "14px 16px", borderRadius: 12, background: `${ADMIN_PRIMARY}10`, border: `1px solid ${ADMIN_PRIMARY}22` }}>
              <div style={{ fontSize: 11, color: "var(--muted-foreground)", marginBottom: 4 }}>
                {isRtl ? "نسبة العمولة الثابتة" : "Fixed Commission Rate"}
              </div>
              <div style={{ fontSize: 22, fontWeight: 800, color: ADMIN_PRIMARY, fontFamily: "var(--font-headline)" }}>
                15%
              </div>
              <div style={{ fontSize: 12, color: "var(--muted-foreground)", marginTop: 2 }}>
                {isRtl ? "من جميع الإيرادات" : "on all revenue"}
              </div>
            </div>
          </div>
        </div>

        {/* Commission Table */}
        <div className="panel" style={{ padding: 0 }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "22px 28px", borderBottom: "1px solid var(--border)" }}>
            <div>
              <div style={{ fontWeight: 700, fontSize: 16 }}>{isRtl ? "جدول العمولات" : "Commission Table"}</div>
              <div style={{ fontSize: 12, color: "var(--muted-foreground)", marginTop: 2 }}>
                {isRtl ? "عمولات الوكالات للفترة الحالية" : "Agency commissions for current period"}
              </div>
            </div>
            <button type="button" className="button-secondary" style={{ fontSize: 13 }}>
              <AppIcon name="filter" size={13} />
              {isRtl ? "تصفية" : "Filter"}
            </button>
          </div>
          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>{isRtl ? "الوكالة" : "Agency"}</th>
                  <th>{isRtl ? "الإيراد" : "Revenue"}</th>
                  <th>{isRtl ? "نسبة العمولة" : "Commission Rate"}</th>
                  <th>{isRtl ? "مبلغ العمولة" : "Commission Amount"}</th>
                  <th>{isRtl ? "الحالة" : "Status"}</th>
                  <th>{isRtl ? "إجراء" : "Action"}</th>
                </tr>
              </thead>
              <tbody>
                {commissions.map((c, i) => (
                  <tr key={i}>
                    <td>
                      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                        <div style={{
                          width: 34, height: 34, borderRadius: 10,
                          background: `${ADMIN_PRIMARY}18`,
                          display: "grid", placeItems: "center", color: ADMIN_PRIMARY, flexShrink: 0,
                        }}>
                          <AppIcon name="building" size={15} />
                        </div>
                        <span style={{ fontWeight: 600, fontSize: 14 }}>{isRtl ? c.agencyAr : c.agencyEn}</span>
                      </div>
                    </td>
                    <td style={{ fontWeight: 700 }}>{c.revenue}</td>
                    <td>
                      <span style={{
                        display: "inline-block", padding: "3px 10px", borderRadius: 999,
                        fontSize: 12, fontWeight: 700,
                        background: `${ADMIN_PRIMARY}18`, color: ADMIN_PRIMARY,
                      }}>
                        {c.rate}
                      </span>
                    </td>
                    <td style={{ fontWeight: 800, color: ADMIN_PRIMARY }}>{c.amount}</td>
                    <td>
                      <span style={{
                        display: "inline-flex", alignItems: "center", gap: 5,
                        padding: "4px 10px", borderRadius: 999, fontSize: 12, fontWeight: 700,
                        ...statusStyle(c.status),
                      }}>
                        <span style={{ width: 6, height: 6, borderRadius: "50%", background: "currentColor" }} />
                        {c.status === "paid"
                          ? isRtl ? "مدفوع" : "Paid"
                          : isRtl ? "معلق" : "Pending"}
                      </span>
                    </td>
                    <td>
                      {c.status === "pending" ? (
                        <button type="button" className="button-primary" style={{ fontSize: 12, padding: "5px 14px", background: `linear-gradient(135deg, ${ADMIN_PRIMARY}, ${ADMIN_STRONG})` }}>
                          {isRtl ? "صرف" : "Pay Out"}
                        </button>
                      ) : (
                        <button type="button" className="button-ghost" style={{ fontSize: 12, padding: "5px 14px" }}>
                          {isRtl ? "عرض" : "View"}
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </AdminShell>
  );
}
