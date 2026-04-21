"use client";

import { useState } from "react";
import { AdminShell } from "@/components/admin-shell";
import { AppIcon } from "@/components/icons";
import { useLanguage } from "@/components/language-provider";

const ACCENT = "#7c3aed";

type ReqStatus = "pending" | "in-progress" | "completed" | "rejected";
type ReqType   = "workflow" | "integration" | "custom";
type Priority  = "high" | "medium" | "low";

interface AutoRequest {
  id: string;
  agencyAr: string;
  agencyEn: string;
  type: ReqType;
  descAr: string;
  descEn: string;
  priority: Priority;
  status: ReqStatus;
  dateAr: string;
  dateEn: string;
}

const requests: AutoRequest[] = [
  {
    id: "AUTO-001",
    agencyAr: "وكالة النخبة",
    agencyEn: "Elite Travel",
    type: "workflow",
    descAr: "مسار متابعة العروض التلقائي بعد 48 ساعة",
    descEn: "Auto follow-up workflow after 48h quote",
    priority: "high",
    status: "in-progress",
    dateAr: "14 أبريل 2026",
    dateEn: "Apr 14, 2026",
  },
  {
    id: "AUTO-002",
    agencyAr: "سكاي تورز",
    agencyEn: "Sky Tours",
    type: "integration",
    descAr: "ربط بوابة دفع محلية بنظام الفواتير",
    descEn: "Connect local payment gateway to invoice system",
    priority: "high",
    status: "pending",
    dateAr: "13 أبريل 2026",
    dateEn: "Apr 13, 2026",
  },
  {
    id: "AUTO-003",
    agencyAr: "وكالة الأفق",
    agencyEn: "Horizon Agency",
    type: "custom",
    descAr: "بوت رد تلقائي مخصص باللهجة الخليجية",
    descEn: "Custom Gulf-dialect auto-response bot",
    priority: "medium",
    status: "pending",
    dateAr: "12 أبريل 2026",
    dateEn: "Apr 12, 2026",
  },
  {
    id: "AUTO-004",
    agencyAr: "وكالة القمر",
    agencyEn: "Moon Agency",
    type: "workflow",
    descAr: "إرسال تقرير أسبوعي تلقائي للعميل",
    descEn: "Weekly auto-report delivery to client",
    priority: "low",
    status: "completed",
    dateAr: "10 أبريل 2026",
    dateEn: "Apr 10, 2026",
  },
  {
    id: "AUTO-005",
    agencyAr: "وكالة النجوم",
    agencyEn: "Stars Agency",
    type: "integration",
    descAr: "ربط Google Calendar بنظام الحجوزات",
    descEn: "Integrate Google Calendar with bookings",
    priority: "medium",
    status: "in-progress",
    dateAr: "9 أبريل 2026",
    dateEn: "Apr 9, 2026",
  },
  {
    id: "AUTO-006",
    agencyAr: "وكالة الرحالة",
    agencyEn: "Traveler Agency",
    type: "custom",
    descAr: "خوارزمية تسعير ديناميكي مخصصة",
    descEn: "Custom dynamic pricing algorithm",
    priority: "high",
    status: "rejected",
    dateAr: "7 أبريل 2026",
    dateEn: "Apr 7, 2026",
  },
  {
    id: "AUTO-007",
    agencyAr: "ذهبي تورز",
    agencyEn: "Golden Tours",
    type: "workflow",
    descAr: "مسار إنشاء فاتورة تلقائي عند إتمام الدفع",
    descEn: "Auto invoice generation on payment",
    priority: "low",
    status: "completed",
    dateAr: "5 أبريل 2026",
    dateEn: "Apr 5, 2026",
  },
];

const statusConfig: Record<ReqStatus, { labelAr: string; labelEn: string; bg: string; color: string }> = {
  "pending":     { labelAr: "معلّق",    labelEn: "Pending",     bg: "rgba(192,90,18,0.12)",   color: "#c05a12" },
  "in-progress": { labelAr: "جارٍ",     labelEn: "In Progress", bg: "rgba(20,86,204,0.12)",   color: "#1456cc" },
  "completed":   { labelAr: "مكتمل",    labelEn: "Completed",   bg: "rgba(15,159,97,0.12)",   color: "#0f9f61" },
  "rejected":    { labelAr: "مرفوض",    labelEn: "Rejected",    bg: "rgba(210,59,59,0.12)",   color: "#d23b3b" },
};

const typeConfig: Record<ReqType, { labelAr: string; labelEn: string }> = {
  workflow:    { labelAr: "مسار عمل",  labelEn: "Workflow"    },
  integration: { labelAr: "تكامل",    labelEn: "Integration" },
  custom:      { labelAr: "مخصص",     labelEn: "Custom"      },
};

const priorityConfig: Record<Priority, { labelAr: string; labelEn: string; color: string }> = {
  high:   { labelAr: "عالية", labelEn: "High",   color: "#d23b3b" },
  medium: { labelAr: "متوسطة",labelEn: "Medium", color: "#c05a12" },
  low:    { labelAr: "منخفضة",labelEn: "Low",    color: "#0f9f61" },
};

export default function AutomationPage() {
  const { dir } = useLanguage();
  const isRtl = dir === "rtl";
  const [search, setSearch] = useState("");

  const total       = requests.length;
  const pending     = requests.filter((r) => r.status === "pending").length;
  const inProgress  = requests.filter((r) => r.status === "in-progress").length;
  const completed   = requests.filter((r) => r.status === "completed").length;

  const kpis = [
    { label: isRtl ? "إجمالي الطلبات" : "Total Requests",  value: total,      icon: "zap" as const,           bg: `linear-gradient(135deg,${ACCENT},#5b21b6)`, soft: "rgba(124,58,237,0.08)" },
    { label: isRtl ? "معلّق" : "Pending",                   value: pending,    icon: "clock" as const,         bg: "linear-gradient(135deg,#c05a12,#9a4710)",   soft: "rgba(192,90,18,0.08)" },
    { label: isRtl ? "جارٍ التنفيذ" : "In Progress",       value: inProgress, icon: "activity" as const,      bg: "linear-gradient(135deg,#1456cc,#0d45a8)",   soft: "rgba(20,86,204,0.08)" },
    { label: isRtl ? "مكتملة" : "Completed",               value: completed,  icon: "file-check" as const,    bg: "linear-gradient(135deg,#0f9f61,#0a7a4a)",   soft: "rgba(15,159,97,0.08)" },
  ];

  const filtered = requests.filter((r) => {
    const q = search.toLowerCase();
    return (
      r.id.toLowerCase().includes(q) ||
      r.agencyEn.toLowerCase().includes(q) ||
      r.agencyAr.includes(q)
    );
  });

  return (
    <AdminShell
      title={isRtl ? "إدارة طلبات الأتمتة" : "Automation Requests"}
      subtitle={isRtl ? "مراجعة ومعالجة طلبات الأتمتة من الوكالات" : "Review and process automation requests from agencies"}
      actions={
        <button
          className="button-primary"
          style={{ fontSize: 14, padding: "10px 18px", background: `linear-gradient(135deg,${ACCENT},#5b21b6)`, boxShadow: `0 12px 24px rgba(124,58,237,0.25)` }}
        >
          <AppIcon name="download" size={15} />
          {isRtl ? "تصدير" : "Export"}
        </button>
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

        {/* Table panel */}
        <div className="panel" style={{ padding: 0, overflow: "hidden" }}>
          <div style={{
            padding: "22px 28px", display: "flex",
            justifyContent: "space-between", alignItems: "center",
            borderBottom: "1px solid var(--border)", flexWrap: "wrap", gap: 12,
          }}>
            <div style={{ fontWeight: 700, fontSize: 16 }}>
              {isRtl ? "قائمة الطلبات" : "Request List"}
            </div>
            <div className="pill-input" style={{ width: 240 }}>
              <AppIcon name="search" size={15} />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={isRtl ? "بحث…" : "Search…"}
              />
            </div>
          </div>
          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>{isRtl ? "رقم الطلب" : "Request ID"}</th>
                  <th>{isRtl ? "الوكالة" : "Agency"}</th>
                  <th>{isRtl ? "النوع" : "Type"}</th>
                  <th>{isRtl ? "الوصف" : "Description"}</th>
                  <th>{isRtl ? "الأولوية" : "Priority"}</th>
                  <th>{isRtl ? "الحالة" : "Status"}</th>
                  <th>{isRtl ? "التاريخ" : "Date"}</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((req) => {
                  const st  = statusConfig[req.status];
                  const tp  = typeConfig[req.type];
                  const pr  = priorityConfig[req.priority];
                  return (
                    <tr key={req.id}>
                      <td>
                        <span style={{ fontFamily: "monospace", fontSize: 13, fontWeight: 600, color: ACCENT }}>
                          {req.id}
                        </span>
                      </td>
                      <td style={{ fontWeight: 500 }}>{isRtl ? req.agencyAr : req.agencyEn}</td>
                      <td>
                        <span style={{
                          background: "rgba(124,58,237,0.08)", color: ACCENT,
                          borderRadius: 999, padding: "4px 10px", fontSize: 12, fontWeight: 600,
                        }}>
                          {isRtl ? tp.labelAr : tp.labelEn}
                        </span>
                      </td>
                      <td style={{ maxWidth: 240, fontSize: 13 }}>
                        {isRtl ? req.descAr : req.descEn}
                      </td>
                      <td>
                        <span style={{ fontSize: 13, fontWeight: 700, color: pr.color }}>
                          {isRtl ? pr.labelAr : pr.labelEn}
                        </span>
                      </td>
                      <td>
                        <span className="badge" style={{ background: st.bg, color: st.color, fontSize: 12 }}>
                          <span style={{ width: 6, height: 6, borderRadius: "50%", background: st.color, display: "inline-block" }} />
                          {isRtl ? st.labelAr : st.labelEn}
                        </span>
                      </td>
                      <td className="muted" style={{ fontSize: 13 }}>
                        {isRtl ? req.dateAr : req.dateEn}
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
