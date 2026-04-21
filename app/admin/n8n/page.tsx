"use client";

import { useState } from "react";
import { AdminShell } from "@/components/admin-shell";
import { AppIcon } from "@/components/icons";
import { useLanguage } from "@/components/language-provider";
import { AdminModal, MField, inputStyle, selectStyle } from "@/components/admin-modal";

const ACCENT = "#7c3aed";

type WorkflowStatus = "active" | "paused" | "error";

interface Workflow {
  id: string; nameAr: string; nameEn: string;
  agencyAr: string; agencyEn: string;
  triggerAr: string; triggerEn: string;
  status: WorkflowStatus; executions: number;
  lastRunAr: string; lastRunEn: string;
}

const workflows: Workflow[] = [
  { id: "WF-001", nameAr: "حجز جديد → واتساب",     nameEn: "New Booking → WhatsApp",  agencyAr: "وكالة النخبة",   agencyEn: "Elite Travel",   triggerAr: "حجز جديد",                  triggerEn: "New Booking",              status: "active", executions: 148, lastRunAr: "منذ دقيقتين",  lastRunEn: "2 mins ago"  },
  { id: "WF-002", nameAr: "متابعة العملاء المحتملين",nameEn: "Lead Follow-up",          agencyAr: "وكالة الأفق",    agencyEn: "Horizon Agency", triggerAr: "جدول زمني – كل 6 ساعات",   triggerEn: "Schedule – every 6h",      status: "active", executions: 84,  lastRunAr: "منذ ساعة",     lastRunEn: "1 hour ago"  },
  { id: "WF-003", nameAr: "مولّد الفواتير",          nameEn: "Invoice Generator",       agencyAr: "سكاي تورز",      agencyEn: "Sky Tours",      triggerAr: "إتمام الدفع",               triggerEn: "Payment Completed",        status: "active", executions: 62,  lastRunAr: "منذ 3 ساعات",  lastRunEn: "3 hours ago" },
  { id: "WF-004", nameAr: "تذكير بالرحلة",          nameEn: "Trip Reminder",           agencyAr: "وكالة القمر",    agencyEn: "Moon Agency",    triggerAr: "قبل 24 ساعة من الرحلة",    triggerEn: "24h before departure",     status: "paused", executions: 37,  lastRunAr: "منذ يوم",       lastRunEn: "1 day ago"   },
  { id: "WF-005", nameAr: "إشعار رفض الدفع",        nameEn: "Payment Failure Alert",   agencyAr: "وكالة النجوم",   agencyEn: "Stars Agency",   triggerAr: "فشل الدفع",                  triggerEn: "Payment Failed",           status: "error",  executions: 0,   lastRunAr: "منذ 5 أيام",   lastRunEn: "5 days ago"  },
  { id: "WF-006", nameAr: "تقرير أسبوعي للوكالة",   nameEn: "Weekly Agency Report",    agencyAr: "جميع الوكالات",  agencyEn: "All Agencies",   triggerAr: "كل يوم أحد 8 صباحاً",      triggerEn: "Every Sunday 8 AM",        status: "active", executions: 12,  lastRunAr: "منذ يومين",    lastRunEn: "2 days ago"  },
];

const statusConfig: Record<WorkflowStatus, { labelAr: string; labelEn: string; bg: string; color: string }> = {
  active: { labelAr: "نشط",   labelEn: "Active", bg: "rgba(15,159,97,0.12)",  color: "#0f9f61" },
  paused: { labelAr: "موقوف", labelEn: "Paused", bg: "rgba(192,90,18,0.12)",  color: "#c05a12" },
  error:  { labelAr: "خطأ",   labelEn: "Error",  bg: "rgba(210,59,59,0.12)",  color: "#d23b3b" },
};

const agencyOptions = ["وكالة النخبة", "وكالة الأفق", "سكاي تورز", "وكالة القمر", "وكالة النجوم", "جميع الوكالات"];

const triggerOptions = [
  { ar: "حجز جديد",               en: "New Booking"           },
  { ar: "إتمام الدفع",             en: "Payment Completed"     },
  { ar: "فشل الدفع",               en: "Payment Failed"        },
  { ar: "قبل 24 ساعة من الرحلة",  en: "24h before departure"  },
  { ar: "جدول زمني – كل 6 ساعات", en: "Schedule – every 6h"   },
  { ar: "كل يوم أحد 8 صباحاً",    en: "Every Sunday 8 AM"     },
  { ar: "Webhook خارجي",           en: "External Webhook"      },
];

export default function N8nPage() {
  const { dir } = useLanguage();
  const isRtl = dir === "rtl";
  const [filter, setFilter] = useState<"all" | WorkflowStatus>("all");
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({
    nameAr: "", nameEn: "",
    agency: agencyOptions[0],
    trigger: triggerOptions[0].en,
    status: "active" as WorkflowStatus,
    webhook: "",
  });
  const set = (k: string, v: string) => setForm(f => ({ ...f, [k]: v }));

  const totalWorkflows  = workflows.length;
  const activeCount     = workflows.filter(w => w.status === "active").length;
  const executionsToday = workflows.reduce((s, w) => s + w.executions, 0);
  const failedCount     = workflows.filter(w => w.status === "error").length;

  const kpis = [
    { label: isRtl ? "إجمالي المسارات"  : "Total Workflows",    value: totalWorkflows,   icon: "git-branch"    as const, bg: `linear-gradient(135deg,${ACCENT},#5b21b6)`,           soft: "rgba(124,58,237,0.08)" },
    { label: isRtl ? "نشطة"             : "Active",             value: activeCount,      icon: "activity"      as const, bg: "linear-gradient(135deg,#0f9f61,#0a7a4a)",             soft: "rgba(15,159,97,0.08)"  },
    { label: isRtl ? "تنفيذات اليوم"    : "Executions Today",   value: executionsToday,  icon: "zap"           as const, bg: "linear-gradient(135deg,#1456cc,#0d45a8)",             soft: "rgba(20,86,204,0.08)"  },
    { label: isRtl ? "مسارات فاشلة"     : "Failed",             value: failedCount,      icon: "alert-triangle"as const, bg: "linear-gradient(135deg,#d23b3b,#b02c2c)",             soft: "rgba(210,59,59,0.08)"  },
  ];

  const filtered = filter === "all" ? workflows : workflows.filter(w => w.status === filter);

  return (
    <AdminShell
      title={isRtl ? "إدارة مسارات n8n" : "n8n Workflow Management"}
      subtitle={isRtl ? "إنشاء وإدارة ومراقبة مسارات الأتمتة" : "Create, manage and monitor automation workflows"}
      actions={
        <>
          <button className="button-secondary" style={{ fontSize: 14, padding: "10px 18px" }}>
            <AppIcon name="download" size={15} /> {isRtl ? "تصدير" : "Export"}
          </button>
          <button className="button-primary" onClick={() => setOpen(true)}
            style={{ fontSize: 14, padding: "10px 18px", background: `linear-gradient(135deg,${ACCENT},#5b21b6)`, boxShadow: "0 12px 24px rgba(124,58,237,0.25)" }}>
            <AppIcon name="plus-circle" size={15} /> {isRtl ? "مسار جديد" : "New Workflow"}
          </button>
        </>
      }
    >
      {/* ── New Workflow Modal ── */}
      <AdminModal
        open={open} onClose={() => setOpen(false)} width={600}
        title={isRtl ? "إنشاء مسار أتمتة جديد" : "Create New Automation Workflow"}
        subtitle={isRtl ? "أضف مسار n8n جديد وربطه بوكالة" : "Add a new n8n workflow and link it to an agency"}
        footer={
          <>
            <button className="button-secondary" onClick={() => setOpen(false)} style={{ padding: "10px 22px" }}>{isRtl ? "إلغاء" : "Cancel"}</button>
            <button className="button-primary" onClick={() => setOpen(false)}
              style={{ padding: "10px 22px", background: `linear-gradient(135deg,${ACCENT},#5b21b6)` }}>
              <AppIcon name="git-branch" size={15} /> {isRtl ? "إنشاء المسار" : "Create Workflow"}
            </button>
          </>
        }
      >
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18 }}>
          <MField label={isRtl ? "اسم المسار (عربي)" : "Workflow Name (Arabic)"} half>
            <input style={inputStyle} placeholder="حجز جديد → واتساب" value={form.nameAr} onChange={e => set("nameAr", e.target.value)} />
          </MField>
          <MField label={isRtl ? "اسم المسار (إنجليزي)" : "Workflow Name (English)"} half>
            <input style={inputStyle} placeholder="New Booking → WhatsApp" value={form.nameEn} onChange={e => set("nameEn", e.target.value)} />
          </MField>
          <MField label={isRtl ? "الوكالة" : "Agency"} half>
            <select style={selectStyle} value={form.agency} onChange={e => set("agency", e.target.value)}>
              {agencyOptions.map(a => <option key={a} value={a}>{a}</option>)}
            </select>
          </MField>
          <MField label={isRtl ? "المحفّز (Trigger)" : "Trigger"} half>
            <select style={selectStyle} value={form.trigger} onChange={e => set("trigger", e.target.value)}>
              {triggerOptions.map(t => <option key={t.en} value={t.en}>{isRtl ? t.ar : t.en}</option>)}
            </select>
          </MField>
          <MField label={isRtl ? "الحالة الأولية" : "Initial Status"} half>
            <select style={selectStyle} value={form.status} onChange={e => set("status", e.target.value)}>
              <option value="active">{isRtl ? "نشط" : "Active"}</option>
              <option value="paused">{isRtl ? "موقوف" : "Paused"}</option>
            </select>
          </MField>
          <MField label={isRtl ? "رابط Webhook (اختياري)" : "Webhook URL (optional)"} half>
            <input style={{ ...inputStyle, fontFamily: "monospace", fontSize: 12 }} placeholder="https://n8n.agency.io/webhook/..." dir="ltr"
              value={form.webhook} onChange={e => set("webhook", e.target.value)} />
          </MField>
        </div>

        {/* Info */}
        <div style={{ marginTop: 20, padding: "16px 18px", borderRadius: 14, background: `${ACCENT}0a`, border: `1px solid ${ACCENT}20` }}>
          <div style={{ fontSize: 13, fontWeight: 700, color: ACCENT, marginBottom: 6 }}>
            {isRtl ? "كيف يعمل؟" : "How it works?"}
          </div>
          <p style={{ fontSize: 13, color: "var(--muted-foreground)", margin: 0, lineHeight: 1.8 }}>
            {isRtl
              ? "بعد الإنشاء يمكنك تعديل تفاصيل المسار من لوحة n8n. سيتم تتبع التنفيذات تلقائياً وعرضها هنا."
              : "After creation, you can edit workflow details from the n8n dashboard. Executions will be tracked automatically and displayed here."}
          </p>
        </div>
      </AdminModal>

      <div className="section-grid">
        <div className="grid-4">
          {kpis.map(k => (
            <div key={k.label} className="stat-card" style={{ position: "relative", overflow: "hidden" }}>
              <div style={{ position: "absolute", top: 0, insetInlineEnd: 0, width: 72, height: 72, background: k.soft, borderRadius: isRtl ? "0 24px 0 72px" : "24px 0 72px 0" }} />
              <div style={{ width: 44, height: 44, borderRadius: 14, background: k.bg, display: "grid", placeItems: "center", color: "white", marginBottom: 14, boxShadow: "0 8px 18px rgba(0,0,0,0.14)" }}>
                <AppIcon name={k.icon} size={20} />
              </div>
              <div className="muted" style={{ fontSize: 13, marginBottom: 6 }}>{k.label}</div>
              <div style={{ fontSize: 28, fontWeight: 800, letterSpacing: "-0.02em" }}>{k.value}</div>
            </div>
          ))}
        </div>

        <div className="panel" style={{ padding: 0, overflow: "hidden" }}>
          <div style={{ padding: "22px 28px", display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "1px solid var(--border)", flexWrap: "wrap", gap: 12 }}>
            <div>
              <div style={{ fontWeight: 700, fontSize: 16 }}>{isRtl ? "جميع المسارات" : "All Workflows"}</div>
              <div className="muted" style={{ fontSize: 13, marginTop: 4 }}>{isRtl ? `${filtered.length} مسار` : `${filtered.length} workflows`}</div>
            </div>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              {(["all","active","paused","error"] as const).map(f => (
                <button key={f} onClick={() => setFilter(f)}
                  style={{ padding: "7px 16px", borderRadius: 999, fontSize: 13, fontWeight: 700, border: "1px solid var(--border)", cursor: "pointer", background: filter === f ? ACCENT : "var(--surface)", color: filter === f ? "white" : "var(--text)", transition: "all 0.18s ease" }}>
                  {f === "all" ? (isRtl ? "الكل" : "All") : f === "active" ? (isRtl ? "نشط" : "Active") : f === "paused" ? (isRtl ? "موقوف" : "Paused") : (isRtl ? "خطأ" : "Error")}
                </button>
              ))}
            </div>
          </div>

          <div className="table-wrap">
            <table className="data-table">
              <thead><tr>
                <th>{isRtl ? "المسار" : "Workflow"}</th>
                <th>{isRtl ? "الوكالة" : "Agency"}</th>
                <th>{isRtl ? "المحفّز" : "Trigger"}</th>
                <th>{isRtl ? "الحالة" : "Status"}</th>
                <th>{isRtl ? "تنفيذات/يوم" : "Exec/day"}</th>
                <th>{isRtl ? "آخر تشغيل" : "Last Run"}</th>
                <th>{isRtl ? "إجراءات" : "Actions"}</th>
              </tr></thead>
              <tbody>
                {filtered.map(wf => {
                  const st = statusConfig[wf.status];
                  return (
                    <tr key={wf.id}>
                      <td>
                        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                          <div style={{ width: 36, height: 36, borderRadius: 10, background: `linear-gradient(135deg,${ACCENT},#5b21b6)`, display: "grid", placeItems: "center", color: "white", flexShrink: 0 }}>
                            <AppIcon name="git-branch" size={16} />
                          </div>
                          <div>
                            <div style={{ fontWeight: 600, fontSize: 14 }}>{isRtl ? wf.nameAr : wf.nameEn}</div>
                            <div className="muted" style={{ fontSize: 12 }}>{wf.id}</div>
                          </div>
                        </div>
                      </td>
                      <td style={{ fontWeight: 500, fontSize: 14 }}>{isRtl ? wf.agencyAr : wf.agencyEn}</td>
                      <td><span style={{ background: "rgba(124,58,237,0.08)", color: ACCENT, borderRadius: 999, padding: "4px 10px", fontSize: 12, fontWeight: 600 }}>{isRtl ? wf.triggerAr : wf.triggerEn}</span></td>
                      <td><span className="badge" style={{ background: st.bg, color: st.color, fontSize: 12 }}><span style={{ width: 6, height: 6, borderRadius: "50%", background: st.color, display: "inline-block" }} />{isRtl ? st.labelAr : st.labelEn}</span></td>
                      <td style={{ fontWeight: 700, fontSize: 15 }}>{wf.executions}</td>
                      <td className="muted" style={{ fontSize: 13 }}>{isRtl ? wf.lastRunAr : wf.lastRunEn}</td>
                      <td>
                        <div style={{ display: "flex", gap: 8 }}>
                          <button className="button-secondary" style={{ padding: "6px 14px", fontSize: 12 }}><AppIcon name="settings" size={13} /> {isRtl ? "تعديل" : "Edit"}</button>
                          <button style={{ padding: "6px 14px", fontSize: 12, borderRadius: 999, border: "1px solid var(--border)", cursor: "pointer", background: wf.status === "active" ? "rgba(192,90,18,0.1)" : "rgba(15,159,97,0.1)", color: wf.status === "active" ? "#c05a12" : "#0f9f61", fontWeight: 700 }}>
                            {wf.status === "active" ? (isRtl ? "إيقاف" : "Pause") : (isRtl ? "تشغيل" : "Resume")}
                          </button>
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
