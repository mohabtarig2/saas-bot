"use client";

import { useState } from "react";
import { AdminShell } from "@/components/admin-shell";
import { AppIcon } from "@/components/icons";
import { useLanguage } from "@/components/language-provider";
import { AdminModal, MField, inputStyle, selectStyle } from "@/components/admin-modal";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { addNotification, type AdminNotif, type NotifType } from "@/lib/notifications-store";

const ADMIN_PRIMARY = "#7c3aed";
const ADMIN_STRONG  = "#5b21b6";

/* ── static seed data ── */
const seed: AdminNotif[] = [
  {
    id: "1", type: "maintenance",
    titleAr: "صيانة مجدولة للخوادم", titleEn: "Scheduled Server Maintenance",
    bodyAr: "سيتم إجراء صيانة للخوادم يوم السبت من ٢ إلى ٤ صباحاً بتوقيت الرياض.",
    bodyEn: "Server maintenance on Saturday 2–4 AM Riyadh time. Please plan accordingly.",
    target: "all", scheduledAt: null, sentAt: "2026-04-16T02:00:00Z", status: "sent",
    maintStart: "2026-04-19T02:00", maintEnd: "2026-04-19T04:00", maintImpact: "major",
  },
  {
    id: "2", type: "feature",
    titleAr: "إطلاق ميزة التقارير التلقائية", titleEn: "Auto-Reports Feature Launch",
    bodyAr: "يسعدنا الإعلان عن إطلاق ميزة التقارير التلقائية الأسبوعية لباقة Enterprise.",
    bodyEn: "Weekly auto-reports are now live for Enterprise plan agencies.",
    target: ["وكالة النخبة", "رحلات الأفق"], scheduledAt: null, sentAt: "2026-04-14T10:00:00Z", status: "sent",
  },
  {
    id: "3", type: "alert",
    titleAr: "تحديث سياسة الاستخدام", titleEn: "Usage Policy Update",
    bodyAr: "تم تحديث سياسة الاستخدام. يُرجى مراجعة البنود الجديدة قبل ١ مايو.",
    bodyEn: "Usage policy updated. Please review the new terms before May 1.",
    target: "all", scheduledAt: null, sentAt: "2026-04-12T08:00:00Z", status: "sent",
  },
  {
    id: "4", type: "custom",
    titleAr: "رسالة ترحيب بالوكالات الجديدة", titleEn: "Welcome to New Agencies",
    bodyAr: "مسودة رسالة ترحيب للوكالات المنضمة حديثاً.",
    bodyEn: "Draft welcome message for newly joined agencies.",
    target: ["ساعات السفر", "درب المسافر"], scheduledAt: "2026-04-25T09:00:00Z", sentAt: null, status: "scheduled",
  },
];

const AGENCIES = [
  "وكالة النخبة", "رحلات الأفق", "ساعات السفر",
  "درب المسافر", "نجوم الرحلات", "تجارب العالم", "الخليج للتنظيم السياحي",
];

const typeCfg: Record<NotifType, {
  bg: string; color: string; icon: "server" | "sparkles" | "alert-triangle" | "megaphone";
  label: string; labelAr: string;
}> = {
  maintenance: { bg: "rgba(192,90,18,0.1)",  color: "#c05a12", icon: "server",         label: "Maintenance", labelAr: "صيانة"  },
  feature:     { bg: "rgba(15,159,97,0.1)",  color: "#0f9f61", icon: "sparkles",       label: "Feature",     labelAr: "ميزة"   },
  alert:       { bg: "rgba(210,59,59,0.1)",  color: "#d23b3b", icon: "alert-triangle", label: "Alert",       labelAr: "تنبيه"  },
  custom:      { bg: `rgba(124,58,237,0.1)`, color: ADMIN_PRIMARY, icon: "megaphone",  label: "Custom",      labelAr: "مخصص"   },
};

const impactCfg = {
  minor:    { color: "#0f9f61", labelAr: "بسيط",    labelEn: "Minor"    },
  major:    { color: "#c05a12", labelAr: "متوسط",   labelEn: "Major"    },
  critical: { color: "#d23b3b", labelAr: "حرج",     labelEn: "Critical" },
};

/* ──────────────────────────────────────────── */

export default function AnnouncementsPage() {
  const { dir } = useLanguage();
  const isRtl = dir === "rtl";

  const [list, setList]   = useState<AdminNotif[]>(seed);
  const [filter, setFilter] = useState<"all" | "sent" | "scheduled" | "draft">("all");

  /* Maintenance quick modal */
  const [maintOpen, setMaintOpen] = useState(false);
  const [maint, setMaint] = useState({
    titleAr: "انقطاع مؤقت في الخدمة – صيانة مجدولة",
    titleEn: "Temporary Service Interruption – Scheduled Maintenance",
    bodyAr: "",  bodyEn: "",
    start: "", end: "",
    impact: "major" as "minor" | "major" | "critical",
    target: "all" as "all" | "specific",
    agencies: [] as string[],
    sendNow: true,
    scheduledAt: "",
  });
  const setM = (k: string, v: unknown) => setMaint(p => ({ ...p, [k]: v }));

  /* Custom notification modal */
  const [customOpen, setCustomOpen] = useState(false);
  const [custom, setCustom] = useState({
    type: "alert" as NotifType,
    titleAr: "", titleEn: "",
    bodyAr: "",  bodyEn: "",
    target: "all" as "all" | "specific",
    agencies: [] as string[],
    sendNow: true,
    scheduledAt: "",
  });
  const setC = (k: string, v: unknown) => setCustom(p => ({ ...p, [k]: v }));

  function toggleAgency(agency: string, field: "maint" | "custom") {
    if (field === "maint") {
      setMaint(p => ({
        ...p,
        agencies: p.agencies.includes(agency)
          ? p.agencies.filter(a => a !== agency)
          : [...p.agencies, agency],
      }));
    } else {
      setCustom(p => ({
        ...p,
        agencies: p.agencies.includes(agency)
          ? p.agencies.filter(a => a !== agency)
          : [...p.agencies, agency],
      }));
    }
  }

  function sendMaintenance() {
    const target = maint.target === "all" ? "all" : maint.agencies;
    const n: AdminNotif = {
      id: Date.now().toString(),
      type: "maintenance",
      titleAr: maint.titleAr, titleEn: maint.titleEn,
      bodyAr: maint.bodyAr || `الصيانة من ${maint.start} إلى ${maint.end}.`,
      bodyEn: maint.bodyEn || `Maintenance from ${maint.start} to ${maint.end}.`,
      target,
      scheduledAt: maint.sendNow ? null : maint.scheduledAt,
      sentAt: maint.sendNow ? new Date().toISOString() : null,
      status: maint.sendNow ? "sent" : "scheduled",
      maintStart: maint.start, maintEnd: maint.end, maintImpact: maint.impact,
    };
    setList(l => [n, ...l]);
    addNotification(n);
    setMaintOpen(false);
  }

  function sendCustom() {
    if (!custom.titleAr && !custom.titleEn) return;
    const target = custom.target === "all" ? "all" : custom.agencies;
    const n: AdminNotif = {
      id: Date.now().toString(),
      type: custom.type,
      titleAr: custom.titleAr, titleEn: custom.titleEn,
      bodyAr: custom.bodyAr,   bodyEn: custom.bodyEn,
      target,
      scheduledAt: custom.sendNow ? null : custom.scheduledAt,
      sentAt: custom.sendNow ? new Date().toISOString() : null,
      status: custom.sendNow ? "sent" : "scheduled",
    };
    setList(l => [n, ...l]);
    addNotification(n);
    setCustomOpen(false);
    setCustom({ type: "alert", titleAr: "", titleEn: "", bodyAr: "", bodyEn: "", target: "all", agencies: [], sendNow: true, scheduledAt: "" });
  }

  /* ── derived ── */
  const filtered = list.filter(n => filter === "all" || n.status === filter);
  const sentCount      = list.filter(n => n.status === "sent").length;
  const scheduledCount = list.filter(n => n.status === "scheduled").length;

  /* ── Agency multi-select chip ── */
  function AgencyPicker({ selected, toggle }: { selected: string[]; toggle: (a: string) => void }) {
    return (
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
        {AGENCIES.map(a => {
          const active = selected.includes(a);
          return (
            <button key={a} type="button" onClick={() => toggle(a)}
              style={{
                padding: "6px 14px", borderRadius: 999, fontSize: 12.5, fontWeight: 600, cursor: "pointer",
                border: active ? `1.5px solid ${ADMIN_PRIMARY}` : "1.5px solid var(--border)",
                background: active ? `${ADMIN_PRIMARY}14` : "var(--surface)",
                color: active ? ADMIN_PRIMARY : "var(--muted-foreground)",
                transition: "all 0.15s",
              }}>
              {active && "✓ "}{a}
            </button>
          );
        })}
      </div>
    );
  }

  return (
    <AdminShell
      title={isRtl ? "الإشعارات والإعلانات" : "Notifications & Announcements"}
      subtitle={isRtl ? "أرسل إشعارات فورية أو مجدولة لجميع الوكالات أو لوكالات محددة" : "Send instant or scheduled notifications to all or specific agencies"}
      actions={
        <div style={{ display: "flex", gap: 8 }}>
          <Button variant="outline" onClick={() => setMaintOpen(true)} style={{ gap: 7 }}>
            <AppIcon name="server" size={15} />
            {isRtl ? "إشعار صيانة" : "Maintenance Alert"}
          </Button>
          <Button onClick={() => setCustomOpen(true)}
            style={{ background: `linear-gradient(135deg,${ADMIN_PRIMARY},${ADMIN_STRONG})`, border: "none", gap: 7 }}>
            <AppIcon name="megaphone" size={15} />
            {isRtl ? "إشعار مخصص" : "Custom Notification"}
          </Button>
        </div>
      }
    >

      {/* ─── Maintenance Quick Modal ─── */}
      <AdminModal
        open={maintOpen} onClose={() => setMaintOpen(false)} width={600}
        title={isRtl ? "إرسال إشعار صيانة" : "Send Maintenance Notification"}
        subtitle={isRtl ? "يُرسَل فوراً لجميع الوكالات أو لمجموعة منها" : "Sent instantly to all or selected agencies"}
        footer={
          <>
            <Button variant="outline" onClick={() => setMaintOpen(false)}>{isRtl ? "إلغاء" : "Cancel"}</Button>
            <Button onClick={sendMaintenance}
              style={{ background: "linear-gradient(135deg,#c05a12,#9a4710)", border: "none", gap: 7 }}>
              <AppIcon name="send" size={14} />
              {maint.sendNow ? (isRtl ? "إرسال الآن" : "Send Now") : (isRtl ? "جدولة" : "Schedule")}
            </Button>
          </>
        }
      >
        {/* impact banner */}
        <div style={{ display: "flex", gap: 8, marginBottom: 20 }}>
          {(["minor", "major", "critical"] as const).map(lvl => {
            const ic = impactCfg[lvl];
            const active = maint.impact === lvl;
            return (
              <button key={lvl} type="button" onClick={() => setM("impact", lvl)}
                style={{
                  flex: 1, padding: "10px 0", borderRadius: 12, fontSize: 13, fontWeight: 700,
                  border: active ? `2px solid ${ic.color}` : "1.5px solid var(--border)",
                  background: active ? `${ic.color}14` : "var(--surface)",
                  color: active ? ic.color : "var(--muted-foreground)",
                  cursor: "pointer", transition: "all 0.15s",
                }}>
                {isRtl ? ic.labelAr : ic.labelEn}
              </button>
            );
          })}
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18 }}>
          <MField label={isRtl ? "العنوان (عربي)" : "Title (Arabic)"} half>
            <input style={inputStyle} value={maint.titleAr} onChange={e => setM("titleAr", e.target.value)} placeholder="انقطاع مؤقت في الخدمة" />
          </MField>
          <MField label={isRtl ? "العنوان (إنجليزي)" : "Title (English)"} half>
            <input style={inputStyle} value={maint.titleEn} onChange={e => setM("titleEn", e.target.value)} placeholder="Temporary Service Interruption" />
          </MField>
          <MField label={isRtl ? "وقت البداية" : "Start Time"} half>
            <input style={inputStyle} type="datetime-local" value={maint.start} onChange={e => setM("start", e.target.value)} />
          </MField>
          <MField label={isRtl ? "وقت الانتهاء" : "End Time"} half>
            <input style={inputStyle} type="datetime-local" value={maint.end} onChange={e => setM("end", e.target.value)} />
          </MField>
        </div>

        <MField label={isRtl ? "تفاصيل إضافية (اختياري)" : "Additional Details (optional)"}>
          <textarea style={{ ...inputStyle, minHeight: 72, resize: "vertical" }}
            placeholder={isRtl ? "سيتأثر نظام الحجز فقط..." : "Only the booking system will be affected..."}
            value={maint.bodyAr} onChange={e => setM("bodyAr", e.target.value)} />
        </MField>

        {/* Target */}
        <MField label={isRtl ? "الجهة المستهدفة" : "Target"}>
          <div style={{ display: "flex", gap: 10, marginBottom: 12 }}>
            {(["all", "specific"] as const).map(t => (
              <button key={t} type="button" onClick={() => setM("target", t)}
                style={{
                  flex: 1, padding: "10px 0", borderRadius: 12, fontSize: 13, fontWeight: 700,
                  border: maint.target === t ? `2px solid ${ADMIN_PRIMARY}` : "1.5px solid var(--border)",
                  background: maint.target === t ? `${ADMIN_PRIMARY}12` : "var(--surface)",
                  color: maint.target === t ? ADMIN_PRIMARY : "var(--muted-foreground)",
                  cursor: "pointer", transition: "all 0.15s",
                }}>
                {t === "all" ? (isRtl ? "جميع الوكالات" : "All Agencies") : (isRtl ? "وكالات محددة" : "Specific Agencies")}
              </button>
            ))}
          </div>
          {maint.target === "specific" && (
            <AgencyPicker selected={maint.agencies} toggle={a => toggleAgency(a, "maint")} />
          )}
        </MField>

        {/* Send now vs schedule */}
        <MField label={isRtl ? "توقيت الإرسال" : "Send Timing"}>
          <div style={{ display: "flex", gap: 10, marginBottom: maint.sendNow ? 0 : 12 }}>
            {([true, false] as const).map(v => (
              <button key={String(v)} type="button" onClick={() => setM("sendNow", v)}
                style={{
                  flex: 1, padding: "10px 0", borderRadius: 12, fontSize: 13, fontWeight: 700,
                  border: maint.sendNow === v ? `2px solid ${ADMIN_PRIMARY}` : "1.5px solid var(--border)",
                  background: maint.sendNow === v ? `${ADMIN_PRIMARY}12` : "var(--surface)",
                  color: maint.sendNow === v ? ADMIN_PRIMARY : "var(--muted-foreground)",
                  cursor: "pointer", transition: "all 0.15s",
                }}>
                {v ? (isRtl ? "إرسال فوري" : "Send Now") : (isRtl ? "جدولة" : "Schedule")}
              </button>
            ))}
          </div>
          {!maint.sendNow && (
            <input style={inputStyle} type="datetime-local" value={maint.scheduledAt} onChange={e => setM("scheduledAt", e.target.value)} />
          )}
        </MField>
      </AdminModal>

      {/* ─── Custom Notification Modal ─── */}
      <AdminModal
        open={customOpen} onClose={() => setCustomOpen(false)} width={600}
        title={isRtl ? "إنشاء إشعار مخصص" : "Create Custom Notification"}
        subtitle={isRtl ? "أرسل إشعاراً مخصصاً لوكالات بعينها أو للجميع" : "Send a tailored notification to specific or all agencies"}
        footer={
          <>
            <Button variant="outline" onClick={() => setCustomOpen(false)}>{isRtl ? "إلغاء" : "Cancel"}</Button>
            <Button onClick={sendCustom}
              style={{ background: `linear-gradient(135deg,${ADMIN_PRIMARY},${ADMIN_STRONG})`, border: "none", gap: 7 }}>
              <AppIcon name="send" size={14} />
              {custom.sendNow ? (isRtl ? "إرسال الآن" : "Send Now") : (isRtl ? "جدولة" : "Schedule")}
            </Button>
          </>
        }
      >
        {/* Type selector */}
        <MField label={isRtl ? "نوع الإشعار" : "Notification Type"}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 8, marginBottom: 4 }}>
            {(Object.keys(typeCfg) as NotifType[]).map(t => {
              const tc = typeCfg[t];
              const active = custom.type === t;
              return (
                <button key={t} type="button" onClick={() => setC("type", t)}
                  style={{
                    padding: "10px 0", borderRadius: 12, fontSize: 12.5, fontWeight: 700,
                    display: "flex", flexDirection: "column", alignItems: "center", gap: 6,
                    border: active ? `2px solid ${tc.color}` : "1.5px solid var(--border)",
                    background: active ? tc.bg : "var(--surface)",
                    color: active ? tc.color : "var(--muted-foreground)",
                    cursor: "pointer", transition: "all 0.15s",
                  }}>
                  <AppIcon name={tc.icon} size={18} />
                  {isRtl ? tc.labelAr : tc.label}
                </button>
              );
            })}
          </div>
        </MField>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18 }}>
          <MField label={isRtl ? "العنوان (عربي)" : "Title (Arabic)"} half>
            <input style={inputStyle} value={custom.titleAr} onChange={e => setC("titleAr", e.target.value)} placeholder="عنوان الإشعار" />
          </MField>
          <MField label={isRtl ? "العنوان (إنجليزي)" : "Title (English)"} half>
            <input style={inputStyle} value={custom.titleEn} onChange={e => setC("titleEn", e.target.value)} placeholder="Notification title" />
          </MField>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18 }}>
          <MField label={isRtl ? "النص (عربي)" : "Body (Arabic)"} half>
            <textarea style={{ ...inputStyle, minHeight: 88, resize: "vertical" }}
              value={custom.bodyAr} onChange={e => setC("bodyAr", e.target.value)} placeholder="تفاصيل الإشعار..." />
          </MField>
          <MField label={isRtl ? "النص (إنجليزي)" : "Body (English)"} half>
            <textarea style={{ ...inputStyle, minHeight: 88, resize: "vertical" }}
              value={custom.bodyEn} onChange={e => setC("bodyEn", e.target.value)} placeholder="Notification details..." />
          </MField>
        </div>

        {/* Target */}
        <MField label={isRtl ? "الجهة المستهدفة" : "Target"}>
          <div style={{ display: "flex", gap: 10, marginBottom: 12 }}>
            {(["all", "specific"] as const).map(t => (
              <button key={t} type="button" onClick={() => setC("target", t)}
                style={{
                  flex: 1, padding: "10px 0", borderRadius: 12, fontSize: 13, fontWeight: 700,
                  border: custom.target === t ? `2px solid ${ADMIN_PRIMARY}` : "1.5px solid var(--border)",
                  background: custom.target === t ? `${ADMIN_PRIMARY}12` : "var(--surface)",
                  color: custom.target === t ? ADMIN_PRIMARY : "var(--muted-foreground)",
                  cursor: "pointer", transition: "all 0.15s",
                }}>
                {t === "all" ? (isRtl ? "جميع الوكالات" : "All Agencies") : (isRtl ? "وكالات محددة" : "Specific Agencies")}
              </button>
            ))}
          </div>
          {custom.target === "specific" && (
            <AgencyPicker selected={custom.agencies} toggle={a => toggleAgency(a, "custom")} />
          )}
        </MField>

        {/* Send timing */}
        <MField label={isRtl ? "توقيت الإرسال" : "Send Timing"}>
          <div style={{ display: "flex", gap: 10, marginBottom: custom.sendNow ? 0 : 12 }}>
            {([true, false] as const).map(v => (
              <button key={String(v)} type="button" onClick={() => setC("sendNow", v)}
                style={{
                  flex: 1, padding: "10px 0", borderRadius: 12, fontSize: 13, fontWeight: 700,
                  border: custom.sendNow === v ? `2px solid ${ADMIN_PRIMARY}` : "1.5px solid var(--border)",
                  background: custom.sendNow === v ? `${ADMIN_PRIMARY}12` : "var(--surface)",
                  color: custom.sendNow === v ? ADMIN_PRIMARY : "var(--muted-foreground)",
                  cursor: "pointer", transition: "all 0.15s",
                }}>
                {v ? (isRtl ? "إرسال فوري" : "Send Now") : (isRtl ? "جدولة" : "Schedule")}
              </button>
            ))}
          </div>
          {!custom.sendNow && (
            <input style={inputStyle} type="datetime-local" value={custom.scheduledAt} onChange={e => setC("scheduledAt", e.target.value)} />
          )}
        </MField>
      </AdminModal>

      {/* ─── Page content ─── */}
      <div className="section-grid">

        {/* KPIs */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 20 }}>
          {[
            { labelAr: "إجمالي الإشعارات", labelEn: "Total Sent",        value: sentCount,              icon: "send"          as const, color: ADMIN_PRIMARY },
            { labelAr: "مجدولة",            labelEn: "Scheduled",         value: scheduledCount,         icon: "clock"         as const, color: "#1456cc"    },
            { labelAr: "للجميع",            labelEn: "Broadcast",         value: list.filter(n => n.target === "all").length,    icon: "megaphone"     as const, color: "#0f9f61"    },
            { labelAr: "مخصصة لوكالة",     labelEn: "Targeted",          value: list.filter(n => n.target !== "all").length,    icon: "users2"        as const, color: "#c05a12"    },
          ].map(k => (
            <div key={k.labelEn} className="stat-card" style={{ position: "relative", overflow: "hidden" }}>
              <div style={{ position: "absolute", top: 0, insetInlineEnd: 0, width: 70, height: 70, background: `${k.color}14`, borderRadius: isRtl ? "0 24px 0 70px" : "24px 0 70px 0" }} />
              <div style={{ width: 40, height: 40, borderRadius: 12, background: k.color, display: "grid", placeItems: "center", color: "white", marginBottom: 14, boxShadow: `0 6px 16px ${k.color}40` }}>
                <AppIcon name={k.icon} size={18} />
              </div>
              <div style={{ fontSize: 12, color: "var(--muted-foreground)", marginBottom: 4, fontWeight: 600 }}>{isRtl ? k.labelAr : k.labelEn}</div>
              <div style={{ fontSize: 26, fontWeight: 800 }}>{k.value}</div>
            </div>
          ))}
        </div>

        {/* Filter tabs */}
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          {([
            { key: "all",       labelAr: "الكل",     labelEn: "All",       count: list.length },
            { key: "sent",      labelAr: "مُرسَل",   labelEn: "Sent",      count: sentCount },
            { key: "scheduled", labelAr: "مجدول",    labelEn: "Scheduled", count: scheduledCount },
          ] as const).map(tab => (
            <button key={tab.key} type="button" onClick={() => setFilter(tab.key)}
              style={{
                display: "flex", alignItems: "center", gap: 7,
                padding: "8px 16px", borderRadius: 10, fontSize: 13, fontWeight: 600, cursor: "pointer",
                border: filter === tab.key ? `1.5px solid ${ADMIN_PRIMARY}` : "1.5px solid var(--border)",
                background: filter === tab.key ? `${ADMIN_PRIMARY}10` : "var(--surface)",
                color: filter === tab.key ? ADMIN_PRIMARY : "var(--muted-foreground)",
                transition: "all 0.15s",
              }}>
              {isRtl ? tab.labelAr : tab.labelEn}
              <span style={{ padding: "1px 7px", borderRadius: 999, fontSize: 11, fontWeight: 800, background: filter === tab.key ? `${ADMIN_PRIMARY}20` : "var(--surface-soft)", color: filter === tab.key ? ADMIN_PRIMARY : "var(--muted-foreground)" }}>
                {tab.count}
              </span>
            </button>
          ))}
        </div>

        {/* Notification cards */}
        <div style={{ display: "grid", gap: 14 }}>
          {filtered.map(n => {
            const tc = typeCfg[n.type];
            const targetLabel = n.target === "all"
              ? (isRtl ? "جميع الوكالات" : "All Agencies")
              : Array.isArray(n.target) ? n.target.join("، ") : n.target;

            return (
              <div key={n.id} className="panel" style={{ padding: "22px 26px" }}>
                <div style={{ display: "flex", alignItems: "flex-start", gap: 16 }}>
                  <div style={{ width: 46, height: 46, borderRadius: 13, background: tc.bg, display: "grid", placeItems: "center", color: tc.color, flexShrink: 0, boxShadow: `0 4px 12px ${tc.color}22` }}>
                    <AppIcon name={tc.icon} size={20} />
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap", marginBottom: 6 }}>
                      <span style={{ fontWeight: 800, fontSize: 15 }}>{isRtl ? n.titleAr : n.titleEn}</span>
                      <Badge variant="outline" style={{ background: tc.bg, color: tc.color, border: `1px solid ${tc.color}30`, fontWeight: 700, fontSize: 11 }}>
                        {isRtl ? tc.labelAr : tc.label}
                      </Badge>
                      <Badge variant="outline" style={{
                        background: n.status === "sent" ? "rgba(15,159,97,0.1)" : "rgba(20,86,204,0.1)",
                        color: n.status === "sent" ? "#0f9f61" : "#1456cc",
                        border: `1px solid ${n.status === "sent" ? "#0f9f6130" : "#1456cc30"}`,
                        fontWeight: 700, fontSize: 11, gap: 4,
                      }}>
                        <span style={{ width: 5, height: 5, borderRadius: "50%", background: n.status === "sent" ? "#0f9f61" : "#1456cc", display: "inline-block" }} />
                        {n.status === "sent" ? (isRtl ? "مُرسَل" : "Sent") : (isRtl ? "مجدول" : "Scheduled")}
                      </Badge>
                    </div>
                    <p style={{ margin: "0 0 10px", fontSize: 13.5, color: "var(--muted-foreground)", lineHeight: 1.6 }}>
                      {isRtl ? n.bodyAr : n.bodyEn}
                    </p>
                    {/* Maintenance times */}
                    {n.type === "maintenance" && n.maintStart && (
                      <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 12.5, color: "#c05a12", fontWeight: 600, marginBottom: 10, background: "rgba(192,90,18,0.07)", padding: "6px 12px", borderRadius: 8, width: "fit-content" }}>
                        <AppIcon name="clock" size={13} />
                        {n.maintStart} → {n.maintEnd}
                        {n.maintImpact && (
                          <span style={{ marginInlineStart: 6, padding: "2px 8px", borderRadius: 999, background: `${impactCfg[n.maintImpact].color}18`, color: impactCfg[n.maintImpact].color, fontSize: 11, fontWeight: 800 }}>
                            {isRtl ? impactCfg[n.maintImpact].labelAr : impactCfg[n.maintImpact].labelEn}
                          </span>
                        )}
                      </div>
                    )}
                    <div style={{ display: "flex", gap: 16, fontSize: 12, color: "var(--muted-foreground)", flexWrap: "wrap" }}>
                      <span style={{ display: "flex", alignItems: "center", gap: 5 }}>
                        <AppIcon name="users2" size={12} />
                        {targetLabel}
                      </span>
                      <span style={{ display: "flex", alignItems: "center", gap: 5 }}>
                        <AppIcon name="clock" size={12} />
                        {n.sentAt
                          ? new Date(n.sentAt).toLocaleString(isRtl ? "ar-SA" : "en-US", { dateStyle: "medium", timeStyle: "short" })
                          : n.scheduledAt
                          ? new Date(n.scheduledAt).toLocaleString(isRtl ? "ar-SA" : "en-US", { dateStyle: "medium", timeStyle: "short" })
                          : "—"}
                      </span>
                    </div>
                  </div>
                  <div style={{ display: "flex", gap: 8, flexShrink: 0 }}>
                    {n.status === "scheduled" && (
                      <Button size="sm" style={{ background: "#0f9f61", border: "none", fontSize: 12, gap: 5 }}
                        onClick={() => setList(l => l.map(x => x.id === n.id ? { ...x, status: "sent", sentAt: new Date().toISOString() } : x))}>
                        <AppIcon name="send" size={12} />
                        {isRtl ? "إرسال الآن" : "Send Now"}
                      </Button>
                    )}
                    <Button variant="outline" size="sm" style={{ fontSize: 12 }}>
                      {isRtl ? "تفاصيل" : "Details"}
                    </Button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </AdminShell>
  );
}
