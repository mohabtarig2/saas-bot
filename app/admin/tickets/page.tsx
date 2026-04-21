"use client";

import { useState } from "react";
import { AdminShell } from "@/components/admin-shell";
import { AppIcon } from "@/components/icons";
import { useLanguage } from "@/components/language-provider";
import { AdminModal, MField, inputStyle, selectStyle } from "@/components/admin-modal";

const ADMIN_PRIMARY = "#7c3aed";
const ADMIN_STRONG = "#5b21b6";

type TicketStatus = "open" | "in-progress" | "resolved";
type TicketPriority = "critical" | "high" | "medium" | "low";

interface Ticket {
  id: string; agencyAr: string; agencyEn: string;
  subjectAr: string; subjectEn: string;
  priority: TicketPriority; status: TicketStatus;
  assigneeAr: string; assigneeEn: string;
  createdAr: string; createdEn: string;
}

const tickets: Ticket[] = [
  { id: "#TKT-1041", agencyAr: "نخيل للسياحة",      agencyEn: "Nakheel Travel",     subjectAr: "انقطاع مثيل واتساب بشكل متكرر",   subjectEn: "WhatsApp instance disconnecting repeatedly", priority: "critical", status: "open",        assigneeAr: "أحمد حسن",    assigneeEn: "Ahmed Hassan",    createdAr: "منذ ساعتين",  createdEn: "2 hours ago" },
  { id: "#TKT-1040", agencyAr: "العالمية للسفر",     agencyEn: "Al-Alamiya Travel",  subjectAr: "فشل في رسائل الأتمتة",             subjectEn: "Automation messages failing",                 priority: "high",     status: "in-progress", assigneeAr: "سارة علي",    assigneeEn: "Sara Ali",       createdAr: "منذ 5 ساعات", createdEn: "5 hours ago" },
  { id: "#TKT-1039", agencyAr: "الوطنية للرحلات",   agencyEn: "Al-Wataniya Tours",  subjectAr: "طلب تصدير تقارير",                 subjectEn: "Report export request",                      priority: "medium",   status: "open",        assigneeAr: "غير مسند",    assigneeEn: "Unassigned",     createdAr: "أمس",          createdEn: "Yesterday"   },
  { id: "#TKT-1038", agencyAr: "الخليج للتنظيم",    agencyEn: "Gulf Tourism Org.",  subjectAr: "مشكلة في الدفع - البطاقة مرفوضة",  subjectEn: "Payment issue – card declined",              priority: "high",     status: "in-progress", assigneeAr: "محمد ياسر",   assigneeEn: "Mohammed Yasser",createdAr: "منذ يومين",   createdEn: "2 days ago"  },
  { id: "#TKT-1037", agencyAr: "ستار للرحلات",      agencyEn: "Star Tours",         subjectAr: "طلب تعديل حد الرسائل",             subjectEn: "Request to increase message limit",          priority: "low",      status: "resolved",    assigneeAr: "سارة علي",    assigneeEn: "Sara Ali",       createdAr: "منذ 3 أيام",  createdEn: "3 days ago"  },
  { id: "#TKT-1036", agencyAr: "درة السياحة",       agencyEn: "Durrat Tourism",     subjectAr: "استفسار عن ترقية الباقة",          subjectEn: "Inquiry about plan upgrade",                 priority: "low",      status: "resolved",    assigneeAr: "أحمد حسن",    assigneeEn: "Ahmed Hassan",   createdAr: "منذ 4 أيام",  createdEn: "4 days ago"  },
  { id: "#TKT-1035", agencyAr: "رحال ترافل",        agencyEn: "Rahhal Travel",      subjectAr: "تعذر تسجيل الدخول إلى لوحة التحكم",subjectEn: "Cannot log in to dashboard",                 priority: "critical", status: "open",        assigneeAr: "محمد ياسر",   assigneeEn: "Mohammed Yasser",createdAr: "منذ 5 أيام",  createdEn: "5 days ago"  },
  { id: "#TKT-1034", agencyAr: "برق للسياحة",       agencyEn: "Barq Tourism",       subjectAr: "طلب ربط CRM خارجي",               subjectEn: "External CRM integration request",           priority: "medium",   status: "in-progress", assigneeAr: "سارة علي",    assigneeEn: "Sara Ali",       createdAr: "منذ أسبوع",   createdEn: "1 week ago"  },
];

const priorityConfig: Record<TicketPriority, { labelAr: string; labelEn: string; color: string; bg: string }> = {
  critical: { labelAr: "حرج",     labelEn: "Critical", color: "#d23b3b", bg: "#d23b3b18" },
  high:     { labelAr: "عالي",    labelEn: "High",     color: "#c05a12", bg: "#c05a1218" },
  medium:   { labelAr: "متوسط",   labelEn: "Medium",   color: "#1456cc", bg: "#1456cc18" },
  low:      { labelAr: "منخفض",   labelEn: "Low",      color: "#5f7188", bg: "#5f718818" },
};

const statusConfig: Record<TicketStatus, { labelAr: string; labelEn: string; color: string; bg: string }> = {
  open:          { labelAr: "مفتوح",        labelEn: "Open",        color: "#d23b3b", bg: "#d23b3b18" },
  "in-progress": { labelAr: "قيد التنفيذ", labelEn: "In Progress", color: "#c05a12", bg: "#c05a1218" },
  resolved:      { labelAr: "محلول",        labelEn: "Resolved",    color: "#0f9f61", bg: "#0f9f6118" },
};

type FilterTab = "all" | TicketStatus;
const agencyOptions = ["نخيل للسياحة", "العالمية للسفر", "الوطنية للرحلات", "الخليج للتنظيم", "ستار للرحلات", "درة السياحة", "رحال ترافل", "برق للسياحة"];
const assigneeOptions = ["أحمد حسن", "سارة علي", "محمد ياسر", "غير مسند"];

export default function TicketsPage() {
  const { dir } = useLanguage();
  const isRtl = dir === "rtl";
  const [activeTab, setActiveTab] = useState<FilterTab>("all");
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({
    agency: agencyOptions[0], subjectAr: "", subjectEn: "",
    priority: "medium" as TicketPriority, assignee: assigneeOptions[0], desc: "",
  });
  const set = (k: string, v: string) => setForm(f => ({ ...f, [k]: v }));

  const filtered = activeTab === "all" ? tickets : tickets.filter(t => t.status === activeTab);

  const kpis = [
    { labelAr: "مفتوحة",             labelEn: "Open",              value: tickets.filter(t => t.status === "open").length,        icon: "ticket"     as const, color: "#d23b3b"    },
    { labelAr: "قيد التنفيذ",        labelEn: "In Progress",       value: tickets.filter(t => t.status === "in-progress").length,  icon: "clock"      as const, color: "#c05a12"    },
    { labelAr: "محلولة",             labelEn: "Resolved",          value: tickets.filter(t => t.status === "resolved").length,     icon: "file-check" as const, color: "#0f9f61"    },
    { labelAr: "متوسط وقت الاستجابة",labelEn: "Avg Response Time", value: "2.4h",                                                  icon: "zap"        as const, color: ADMIN_PRIMARY },
  ];

  const tabs: { key: FilterTab; labelAr: string; labelEn: string }[] = [
    { key: "all",         labelAr: "الكل",        labelEn: "All"        },
    { key: "open",        labelAr: "مفتوح",       labelEn: "Open"       },
    { key: "in-progress", labelAr: "قيد التنفيذ", labelEn: "In Progress"},
    { key: "resolved",    labelAr: "محلول",       labelEn: "Resolved"   },
  ];

  const tabColor = (key: FilterTab) => key === "all" ? ADMIN_PRIMARY : key === "open" ? "#d23b3b" : key === "in-progress" ? "#c05a12" : "#0f9f61";

  return (
    <AdminShell
      title={isRtl ? "تذاكر الدعم العالمية" : "Global Support Tickets"}
      subtitle={isRtl ? "إدارة ومتابعة جميع طلبات الدعم من الوكالات" : "Manage and track all support requests from agencies"}
      actions={
        <>
          <button type="button" className="button-secondary"><AppIcon name="filter" size={15} /> {isRtl ? "تصفية" : "Filter"}</button>
          <button type="button" className="button-primary" onClick={() => setOpen(true)}
            style={{ background: `linear-gradient(135deg,${ADMIN_PRIMARY},${ADMIN_STRONG})` }}>
            <AppIcon name="plus-circle" size={15} /> {isRtl ? "تذكرة جديدة" : "New Ticket"}
          </button>
        </>
      }
    >
      {/* ── New Ticket Modal ── */}
      <AdminModal
        open={open} onClose={() => setOpen(false)}
        title={isRtl ? "إنشاء تذكرة دعم" : "Create Support Ticket"}
        subtitle={isRtl ? "فتح تذكرة دعم جديدة لوكالة" : "Open a new support ticket for an agency"}
        footer={
          <>
            <button className="button-secondary" onClick={() => setOpen(false)} style={{ padding: "10px 22px" }}>{isRtl ? "إلغاء" : "Cancel"}</button>
            <button className="button-primary" onClick={() => setOpen(false)}
              style={{ padding: "10px 22px", background: `linear-gradient(135deg,${ADMIN_PRIMARY},${ADMIN_STRONG})` }}>
              <AppIcon name="plus-circle" size={15} /> {isRtl ? "إنشاء التذكرة" : "Create Ticket"}
            </button>
          </>
        }
      >
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18 }}>
          <MField label={isRtl ? "الوكالة" : "Agency"}>
            <select style={selectStyle} value={form.agency} onChange={e => set("agency", e.target.value)}>
              {agencyOptions.map(a => <option key={a} value={a}>{a}</option>)}
            </select>
          </MField>
          <MField label={isRtl ? "الموضوع (عربي)" : "Subject (Arabic)"} half>
            <input style={inputStyle} placeholder="وصف المشكلة" value={form.subjectAr} onChange={e => set("subjectAr", e.target.value)} />
          </MField>
          <MField label={isRtl ? "الموضوع (إنجليزي)" : "Subject (English)"} half>
            <input style={inputStyle} placeholder="Describe the issue" value={form.subjectEn} onChange={e => set("subjectEn", e.target.value)} />
          </MField>
          <MField label={isRtl ? "الأولوية" : "Priority"} half>
            <select style={selectStyle} value={form.priority} onChange={e => set("priority", e.target.value)}>
              <option value="critical">{isRtl ? "حرج" : "Critical"}</option>
              <option value="high">{isRtl ? "عالي" : "High"}</option>
              <option value="medium">{isRtl ? "متوسط" : "Medium"}</option>
              <option value="low">{isRtl ? "منخفض" : "Low"}</option>
            </select>
          </MField>
          <MField label={isRtl ? "المسند إليه" : "Assignee"} half>
            <select style={selectStyle} value={form.assignee} onChange={e => set("assignee", e.target.value)}>
              {assigneeOptions.map(a => <option key={a} value={a}>{a}</option>)}
            </select>
          </MField>
          <MField label={isRtl ? "تفاصيل المشكلة" : "Issue Description"}>
            <textarea style={{ ...inputStyle, minHeight: 110, resize: "vertical" }}
              placeholder={isRtl ? "اشرح المشكلة بالتفصيل..." : "Describe the issue in detail..."}
              value={form.desc} onChange={e => set("desc", e.target.value)} />
          </MField>
        </div>
      </AdminModal>

      <div className="section-grid">
        <div className="grid-4">
          {kpis.map((kpi, i) => (
            <div key={i} className="stat-card" style={{ position: "relative", overflow: "hidden" }}>
              <div style={{ position: "absolute", top: -18, insetInlineEnd: -18, width: 80, height: 80, borderRadius: "50%", background: `${kpi.color}12` }} />
              <div style={{ width: 44, height: 44, borderRadius: 13, background: `linear-gradient(135deg,${kpi.color},${kpi.color}cc)`, display: "grid", placeItems: "center", color: "white", marginBottom: 14, boxShadow: `0 6px 16px ${kpi.color}44` }}>
                <AppIcon name={kpi.icon} size={18} />
              </div>
              <div style={{ fontSize: 12, color: "var(--muted-foreground)", fontWeight: 600, marginBottom: 4 }}>{isRtl ? kpi.labelAr : kpi.labelEn}</div>
              <div style={{ fontSize: 30, fontWeight: 800, color: kpi.color }}>{kpi.value}</div>
            </div>
          ))}
        </div>

        <div className="panel" style={{ padding: 0 }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "18px 24px", borderBottom: "1px solid var(--border)", gap: 16, flexWrap: "wrap" }}>
            <div style={{ display: "flex", gap: 6, background: "var(--surface-soft)", borderRadius: 12, padding: 4 }}>
              {tabs.map(tab => (
                <button key={tab.key} type="button" onClick={() => setActiveTab(tab.key)}
                  style={{ padding: "7px 16px", borderRadius: 9, border: "none", cursor: "pointer", fontSize: 12, fontWeight: 700, background: activeTab === tab.key ? "var(--surface)" : "transparent", color: activeTab === tab.key ? tabColor(tab.key) : "var(--muted-foreground)", boxShadow: activeTab === tab.key ? "0 2px 8px rgba(0,0,0,0.08)" : "none", transition: "all 0.18s", display: "flex", alignItems: "center", gap: 6 }}>
                  {isRtl ? tab.labelAr : tab.labelEn}
                  <span style={{ background: activeTab === tab.key ? `${tabColor(tab.key)}18` : "var(--border)", color: activeTab === tab.key ? tabColor(tab.key) : "var(--muted-foreground)", borderRadius: 999, padding: "1px 7px", fontSize: 11 }}>
                    {tab.key === "all" ? tickets.length : tickets.filter(t => t.status === tab.key).length}
                  </span>
                </button>
              ))}
            </div>
            <button type="button" className="button-ghost" style={{ fontSize: 12 }}>
              <AppIcon name="download" size={14} /> {isRtl ? "تصدير" : "Export"}
            </button>
          </div>

          <div className="table-wrap">
            <table className="data-table">
              <thead><tr>
                <th>{isRtl ? "رقم التذكرة" : "Ticket ID"}</th>
                <th>{isRtl ? "الوكالة" : "Agency"}</th>
                <th>{isRtl ? "الموضوع" : "Subject"}</th>
                <th>{isRtl ? "الأولوية" : "Priority"}</th>
                <th>{isRtl ? "الحالة" : "Status"}</th>
                <th>{isRtl ? "المسند إليه" : "Assignee"}</th>
                <th>{isRtl ? "تاريخ الإنشاء" : "Created"}</th>
                <th>{isRtl ? "الإجراء" : "Action"}</th>
              </tr></thead>
              <tbody>
                {filtered.map((ticket, i) => {
                  const pc = priorityConfig[ticket.priority];
                  const sc = statusConfig[ticket.status];
                  return (
                    <tr key={i}>
                      <td><span style={{ fontFamily: "monospace", fontSize: 13, fontWeight: 700, color: ADMIN_PRIMARY }}>{ticket.id}</span></td>
                      <td>
                        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                          <div style={{ width: 32, height: 32, borderRadius: 9, background: `${ADMIN_PRIMARY}14`, display: "grid", placeItems: "center", color: ADMIN_PRIMARY, flexShrink: 0 }}><AppIcon name="building" size={13} /></div>
                          <span style={{ fontWeight: 600, fontSize: 13 }}>{isRtl ? ticket.agencyAr : ticket.agencyEn}</span>
                        </div>
                      </td>
                      <td style={{ maxWidth: 240 }}><div style={{ fontSize: 13, fontWeight: 500, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", maxWidth: 220 }}>{isRtl ? ticket.subjectAr : ticket.subjectEn}</div></td>
                      <td><span style={{ display: "inline-flex", alignItems: "center", gap: 5, padding: "4px 10px", borderRadius: 999, fontSize: 12, fontWeight: 700, background: pc.bg, color: pc.color }}><span style={{ width: 6, height: 6, borderRadius: "50%", background: pc.color }} />{isRtl ? pc.labelAr : pc.labelEn}</span></td>
                      <td><span style={{ display: "inline-flex", alignItems: "center", gap: 5, padding: "4px 10px", borderRadius: 999, fontSize: 12, fontWeight: 700, background: sc.bg, color: sc.color }}>{isRtl ? sc.labelAr : sc.labelEn}</span></td>
                      <td style={{ fontSize: 13, color: "var(--muted-foreground)" }}>{isRtl ? ticket.assigneeAr : ticket.assigneeEn}</td>
                      <td style={{ fontSize: 12, color: "var(--muted-foreground)" }}>{isRtl ? ticket.createdAr : ticket.createdEn}</td>
                      <td>
                        <div style={{ display: "flex", gap: 6 }}>
                          <button type="button" className="button-ghost" style={{ fontSize: 12, padding: "5px 11px" }}><AppIcon name="file-text" size={13} /> {isRtl ? "فتح" : "Open"}</button>
                          {ticket.status === "open" && (
                            <button type="button" style={{ display: "inline-flex", alignItems: "center", gap: 4, fontSize: 12, padding: "5px 11px", borderRadius: 8, border: `1px solid ${ADMIN_PRIMARY}30`, background: `${ADMIN_PRIMARY}10`, color: ADMIN_PRIMARY, cursor: "pointer", fontWeight: 700 }}>
                              <AppIcon name="user-plus" size={12} /> {isRtl ? "إسناد" : "Assign"}
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
                {filtered.length === 0 && <tr><td colSpan={8} style={{ textAlign: "center", color: "var(--muted-foreground)", padding: 40 }}>{isRtl ? "لا توجد تذاكر" : "No tickets found"}</td></tr>}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </AdminShell>
  );
}
