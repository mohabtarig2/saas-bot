"use client";

import { AdminShell } from "@/components/admin-shell";
import { AppIcon } from "@/components/icons";
import { useLanguage } from "@/components/language-provider";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";

const ADMIN_PRIMARY = "#7c3aed";
const ADMIN_STRONG = "#5b21b6";

const monthlyRevenue = [
  { month: "May", monthAr: "مايو", value: 210000 },
  { month: "Jun", monthAr: "يونيو", value: 228000 },
  { month: "Jul", monthAr: "يوليو", value: 195000 },
  { month: "Aug", monthAr: "أغسطس", value: 241000 },
  { month: "Sep", monthAr: "سبتمبر", value: 260000 },
  { month: "Oct", monthAr: "أكتوبر", value: 248000 },
  { month: "Nov", monthAr: "نوفمبر", value: 272000 },
  { month: "Dec", monthAr: "ديسمبر", value: 265000 },
  { month: "Jan", monthAr: "يناير", value: 258000 },
  { month: "Feb", monthAr: "فبراير", value: 270000 },
  { month: "Mar", monthAr: "مارس", value: 279000 },
  { month: "Apr", monthAr: "أبريل", value: 284500 },
];

const maxRevenue = Math.max(...monthlyRevenue.map((m) => m.value));

const recentAgencies = [
  {
    nameAr: "نخيل للسياحة والسفر",
    nameEn: "Nakheel Travel & Tourism",
    plan: "Enterprise",
    planColor: "#7c3aed",
    instances: 8,
    revenue: "SAR 18,400",
    status: "active",
  },
  {
    nameAr: "الوطنية للرحلات",
    nameEn: "Al-Wataniya Tours",
    plan: "Growth",
    planColor: "#0f9f61",
    instances: 3,
    revenue: "SAR 6,200",
    status: "active",
  },
  {
    nameAr: "درة السياحة",
    nameEn: "Durrat Tourism",
    plan: "Starter",
    planColor: "#1456cc",
    instances: 1,
    revenue: "SAR 299",
    status: "trial",
  },
  {
    nameAr: "الخليج للتنظيم السياحي",
    nameEn: "Gulf Tourism Org.",
    plan: "Growth",
    planColor: "#0f9f61",
    instances: 2,
    revenue: "SAR 5,800",
    status: "active",
  },
  {
    nameAr: "رحال ترافل",
    nameEn: "Rahhal Travel",
    plan: "Starter",
    planColor: "#1456cc",
    instances: 1,
    revenue: "SAR 299",
    status: "suspended",
  },
];

export default function AdminDashboardPage() {
  const { dir } = useLanguage();
  const isRtl = dir === "rtl";

  const kpis = [
    {
      labelAr: "إجمالي الوكالات",
      labelEn: "Total Agencies",
      value: "142",
      deltaAr: "+8 هذا الشهر",
      deltaEn: "+8 this month",
      icon: "building" as const,
    },
    {
      labelAr: "مثيلات واتساب النشطة",
      labelEn: "Active WA Instances",
      value: "389",
      deltaAr: "+24 هذا الأسبوع",
      deltaEn: "+24 this week",
      icon: "message-circle" as const,
    },
    {
      labelAr: "الإيراد الشهري",
      labelEn: "Monthly Revenue",
      value: "SAR 284,500",
      deltaAr: "+6.1% عن الشهر الماضي",
      deltaEn: "+6.1% vs last month",
      icon: "dollar" as const,
    },
    {
      labelAr: "تذاكر مفتوحة",
      labelEn: "Open Tickets",
      value: "23",
      deltaAr: "4 عالية الأولوية",
      deltaEn: "4 high priority",
      icon: "ticket" as const,
    },
  ];

  const statusDot = (color: string) => (
    <span
      style={{
        display: "inline-block",
        width: 8,
        height: 8,
        borderRadius: "50%",
        background: color,
        boxShadow: `0 0 0 2px ${color}33`,
        flexShrink: 0,
      }}
    />
  );

  return (
    <AdminShell
      title={isRtl ? "لوحة تحكم المشرف" : "Super Admin Dashboard"}
      subtitle={
        isRtl
          ? "نظرة عامة على أداء المنصة والوكالات"
          : "Platform-wide performance and agency overview"
      }
      actions={
        <Button style={{ background: `linear-gradient(135deg, ${ADMIN_PRIMARY}, ${ADMIN_STRONG})`, border: "none" }}>
          <AppIcon name="download" size={15} />
          {isRtl ? "تصدير التقرير" : "Export Report"}
        </Button>
      }
    >
      <div className="section-grid">
        {/* ── KPI Cards ─────────────────────────── */}
        <div className="grid-4">
          {kpis.map((kpi, i) => (
            <div key={i} className="stat-card" style={{ position: "relative", overflow: "hidden" }}>
              <div
                style={{
                  position: "absolute",
                  top: -20,
                  insetInlineEnd: -20,
                  width: 90,
                  height: 90,
                  borderRadius: "50%",
                  background: `linear-gradient(135deg, ${ADMIN_PRIMARY}22, ${ADMIN_STRONG}11)`,
                }}
              />
              <div
                style={{
                  width: 48,
                  height: 48,
                  borderRadius: 14,
                  background: `linear-gradient(135deg, ${ADMIN_PRIMARY}, ${ADMIN_STRONG})`,
                  display: "grid",
                  placeItems: "center",
                  color: "white",
                  marginBottom: 16,
                  boxShadow: `0 8px 20px ${ADMIN_PRIMARY}44`,
                }}
              >
                <AppIcon name={kpi.icon} size={20} />
              </div>
              <div style={{ fontSize: 13, color: "var(--muted-foreground)", marginBottom: 4, fontWeight: 600 }}>
                {isRtl ? kpi.labelAr : kpi.labelEn}
              </div>
              <div
                style={{
                  fontSize: 28,
                  fontWeight: 800,
                  fontFamily: "var(--font-headline)",
                  letterSpacing: "-0.02em",
                  marginBottom: 6,
                }}
              >
                {kpi.value}
              </div>
              <div style={{ fontSize: 12, color: "var(--muted-foreground)" }}>
                {isRtl ? kpi.deltaAr : kpi.deltaEn}
              </div>
            </div>
          ))}
        </div>

        {/* ── Revenue Chart + Recent Agencies ────── */}
        <div className="grid-2-1" style={{ gap: 24 }}>
          {/* Bar Chart */}
          <div className="panel" style={{ padding: 28 }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                marginBottom: 24,
              }}
            >
              <div>
                <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 2 }}>
                  {isRtl ? "الإيرادات الشهرية" : "Monthly Revenue"}
                </div>
                <div style={{ fontSize: 12, color: "var(--muted-foreground)" }}>
                  {isRtl ? "آخر 12 شهراً" : "Last 12 months"}
                </div>
              </div>
              <div
                style={{
                  fontSize: 22,
                  fontWeight: 800,
                  color: ADMIN_PRIMARY,
                  fontFamily: "var(--font-headline)",
                }}
              >
                SAR 284,500
              </div>
            </div>

            {/* Bars */}
            <div
              style={{
                display: "flex",
                alignItems: "flex-end",
                gap: 8,
                height: 140,
                padding: "0 4px",
              }}
            >
              {monthlyRevenue.map((m, i) => {
                const pct = (m.value / maxRevenue) * 100;
                const isLast = i === monthlyRevenue.length - 1;
                return (
                  <div
                    key={i}
                    style={{
                      flex: 1,
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      gap: 6,
                      height: "100%",
                      justifyContent: "flex-end",
                    }}
                  >
                    <div
                      style={{
                        width: "100%",
                        height: `${pct}%`,
                        borderRadius: "6px 6px 0 0",
                        background: isLast
                          ? `linear-gradient(180deg, ${ADMIN_PRIMARY}, ${ADMIN_STRONG})`
                          : `linear-gradient(180deg, ${ADMIN_PRIMARY}66, ${ADMIN_PRIMARY}33)`,
                        transition: "height 0.4s ease",
                        boxShadow: isLast ? `0 -4px 12px ${ADMIN_PRIMARY}44` : "none",
                        position: "relative",
                      }}
                    >
                      {isLast && (
                        <div
                          style={{
                            position: "absolute",
                            top: -28,
                            left: "50%",
                            transform: "translateX(-50%)",
                            background: ADMIN_PRIMARY,
                            color: "white",
                            fontSize: 9,
                            fontWeight: 800,
                            padding: "2px 5px",
                            borderRadius: 4,
                            whiteSpace: "nowrap",
                          }}
                        >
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

          {/* System Health Strip */}
          <div className="panel" style={{ padding: 28 }}>
            <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 20 }}>
              {isRtl ? "صحة النظام" : "System Health"}
            </div>
            <div style={{ display: "grid", gap: 14 }}>
              {[
                {
                  labelAr: "خادم API",
                  labelEn: "API Server",
                  statusAr: "متصل",
                  statusEn: "Online",
                  color: "#0f9f61",
                  detail: "42ms",
                },
                {
                  labelAr: "قاعدة البيانات",
                  labelEn: "Database",
                  statusAr: "متصل",
                  statusEn: "Online",
                  color: "#0f9f61",
                  detail: "8ms",
                },
                {
                  labelAr: "بوابة واتساب",
                  labelEn: "WhatsApp",
                  statusAr: "تشغيل 98.2%",
                  statusEn: "98.2% uptime",
                  color: "#0f9f61",
                  detail: "98.2%",
                },
                {
                  labelAr: "خدمة البريد",
                  labelEn: "Email Service",
                  statusAr: "متصل",
                  statusEn: "Online",
                  color: "#0f9f61",
                  detail: "120ms",
                },
                {
                  labelAr: "عمال n8n",
                  labelEn: "n8n Workers",
                  statusAr: "3/4 نشط",
                  statusEn: "3/4 active",
                  color: "#c05a12",
                  detail: "3/4",
                },
                {
                  labelAr: "Redis Cache",
                  labelEn: "Redis Cache",
                  statusAr: "متصل",
                  statusEn: "Online",
                  color: "#0f9f61",
                  detail: "2ms",
                },
              ].map((s, i) => (
                <div
                  key={i}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "10px 14px",
                    borderRadius: 12,
                    background: "var(--surface-soft)",
                    border: "1px solid var(--border)",
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    {statusDot(s.color)}
                    <span style={{ fontSize: 13, fontWeight: 600 }}>
                      {isRtl ? s.labelAr : s.labelEn}
                    </span>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <span style={{ fontSize: 12, color: s.color, fontWeight: 700 }}>
                      {isRtl ? s.statusAr : s.statusEn}
                    </span>
                    <span
                      style={{
                        fontSize: 11,
                        color: "var(--muted-foreground)",
                        background: "var(--surface)",
                        border: "1px solid var(--border)",
                        borderRadius: 6,
                        padding: "1px 6px",
                      }}
                    >
                      {s.detail}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── Recent Agencies Table ──────────────── */}
        <div className="panel" style={{ padding: 0 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "22px 28px",
              borderBottom: "1px solid var(--border)",
            }}
          >
            <div>
              <div style={{ fontWeight: 700, fontSize: 16 }}>
                {isRtl ? "الوكالات الأخيرة" : "Recent Agencies"}
              </div>
              <div style={{ fontSize: 12, color: "var(--muted-foreground)", marginTop: 2 }}>
                {isRtl ? "آخر الوكالات المسجلة" : "Recently registered agencies"}
              </div>
            </div>
            <Button variant="outline" size="sm">{isRtl ? "عرض الكل" : "View All"}</Button>
          </div>
          <div className="table-wrap">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>{isRtl ? "الوكالة" : "Agency"}</TableHead>
                  <TableHead>{isRtl ? "الباقة" : "Plan"}</TableHead>
                  <TableHead>{isRtl ? "المثيلات" : "Instances"}</TableHead>
                  <TableHead>{isRtl ? "الإيراد" : "Revenue"}</TableHead>
                  <TableHead>{isRtl ? "الحالة" : "Status"}</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {recentAgencies.map((ag, i) => {
                  const statusColor = ag.status === "active" ? "#0f9f61" : ag.status === "trial" ? "#1456cc" : "#d23b3b";
                  const statusLabel = ag.status === "active" ? (isRtl ? "نشط" : "Active") : ag.status === "trial" ? (isRtl ? "تجريبي" : "Trial") : (isRtl ? "موقوف" : "Suspended");
                  return (
                    <TableRow key={i}>
                      <TableCell>
                        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                          <div style={{ width: 36, height: 36, borderRadius: 10, background: `linear-gradient(135deg, ${ADMIN_PRIMARY}22, ${ADMIN_PRIMARY}11)`, display: "grid", placeItems: "center", color: ADMIN_PRIMARY, flexShrink: 0 }}>
                            <AppIcon name="building" size={16} />
                          </div>
                          <span style={{ fontWeight: 600, fontSize: 14 }}>{isRtl ? ag.nameAr : ag.nameEn}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline" style={{ background: `${ag.planColor}18`, color: ag.planColor, border: `1px solid ${ag.planColor}30`, fontWeight: 700 }}>
                          {ag.plan}
                        </Badge>
                      </TableCell>
                      <TableCell style={{ fontWeight: 600, color: "var(--muted-foreground)" }}>{ag.instances}</TableCell>
                      <TableCell style={{ fontWeight: 700 }}>{ag.revenue}</TableCell>
                      <TableCell>
                        <Badge variant="outline" style={{ background: `${statusColor}14`, color: statusColor, border: `1px solid ${statusColor}30`, fontWeight: 700, fontSize: 11, gap: 5 }}>
                          <span style={{ width: 6, height: 6, borderRadius: "50%", background: statusColor, display: "inline-block" }} />
                          {statusLabel}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </div>
        </div>
      </div>
    </AdminShell>
  );
}
