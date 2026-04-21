"use client";

import { useState } from "react";
import { AdminShell } from "@/components/admin-shell";
import { AppIcon } from "@/components/icons";
import { useLanguage } from "@/components/language-provider";
import { AdminModal, MField, inputStyle, selectStyle } from "@/components/admin-modal";

const instances = [
  { id: "WA-001", agency: "وكالة النخبة",  agencyEn: "Elite Agency",    phone: "+966501234567", status: "connected",    msgs: 842,  last: "الآن",        lastEn: "Just now"   },
  { id: "WA-002", agency: "رحلات الأفق",   agencyEn: "Horizon Travels", phone: "+966559876543", status: "connected",    msgs: 1204, last: "منذ 2 دقيقة", lastEn: "2 mins ago" },
  { id: "WA-003", agency: "ساعات السفر",   agencyEn: "Travel Hours",    phone: "+966543210987", status: "disconnected", msgs: 0,    last: "منذ 3 ساعات", lastEn: "3 hrs ago"  },
  { id: "WA-004", agency: "جولات الربوع",  agencyEn: "Al-Rabwa Tours",  phone: "+966566543210", status: "pending",      msgs: 0,    last: "—",           lastEn: "—"          },
  { id: "WA-005", agency: "درب المسافر",   agencyEn: "Traveler's Path", phone: "+966501112233", status: "connected",    msgs: 388,  last: "منذ 5 دقائق", lastEn: "5 mins ago" },
  { id: "WA-006", agency: "وكالة الواجهة", agencyEn: "Facade Agency",   phone: "+966533445566", status: "connected",    msgs: 631,  last: "منذ دقيقة",   lastEn: "1 min ago"  },
  { id: "WA-007", agency: "تجارب العالم",  agencyEn: "World Exp",       phone: "+966577889900", status: "disconnected", msgs: 0,    last: "منذ يومين",   lastEn: "2 days ago" },
  { id: "WA-008", agency: "نجوم الرحلات",  agencyEn: "Star Trips",      phone: "+966512340000", status: "pending",      msgs: 0,    last: "—",           lastEn: "—"          },
];

const statusStyle: Record<string, { bg: string; color: string; label: string; labelEn: string }> = {
  connected:    { bg: "rgba(15,159,97,0.1)",  color: "#0f9f61", label: "متصل",      labelEn: "Connected"    },
  disconnected: { bg: "rgba(210,59,59,0.1)",  color: "#d23b3b", label: "غير متصل",  labelEn: "Disconnected" },
  pending:      { bg: "rgba(192,90,18,0.1)",  color: "#c05a12", label: "انتظار QR", labelEn: "Pending QR"   },
};

const agencyOptions = ["وكالة النخبة", "رحلات الأفق", "ساعات السفر", "جولات الربوع", "درب المسافر", "نجوم الرحلات", "تجارب العالم"];

export default function WhatsAppPage() {
  const { dir } = useLanguage();
  const isRtl = dir === "rtl";
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ agency: agencyOptions[0], phone: "", displayName: "", notes: "" });
  const set = (k: string, v: string) => setForm(f => ({ ...f, [k]: v }));

  const connected    = instances.filter(i => i.status === "connected").length;
  const disconnected = instances.filter(i => i.status === "disconnected").length;
  const pending      = instances.filter(i => i.status === "pending").length;

  const kpis = [
    { label: isRtl ? "إجمالي المثيلات" : "Total Instances",  value: String(instances.length), icon: "message-circle" as const, color: "#7c3aed" },
    { label: isRtl ? "متصل"            : "Connected",         value: String(connected),        icon: "activity"       as const, color: "#0f9f61" },
    { label: isRtl ? "غير متصل"        : "Disconnected",      value: String(disconnected),     icon: "alert-triangle" as const, color: "#d23b3b" },
    { label: isRtl ? "انتظار QR"       : "Pending QR",        value: String(pending),          icon: "clock"          as const, color: "#c05a12" },
  ];

  return (
    <AdminShell
      title={isRtl ? "إدارة مثيلات واتساب" : "WhatsApp Instances"}
      subtitle={isRtl ? "مراقبة وإدارة جميع اتصالات واتساب" : "Monitor and manage all WhatsApp connections"}
      actions={
        <button className="button-primary" onClick={() => setOpen(true)}
          style={{ fontSize: 13, padding: "10px 18px", background: "linear-gradient(135deg,#7c3aed,#5b21b6)" }}>
          <AppIcon name="plus-circle" size={15} /> {isRtl ? "إضافة مثيل" : "Add Instance"}
        </button>
      }
    >
      {/* ── Add WhatsApp Modal ── */}
      <AdminModal
        open={open} onClose={() => setOpen(false)}
        title={isRtl ? "إضافة مثيل واتساب" : "Add WhatsApp Instance"}
        subtitle={isRtl ? "ربط رقم واتساب جديد بوكالة" : "Connect a new WhatsApp number to an agency"}
        footer={
          <>
            <button className="button-secondary" onClick={() => setOpen(false)} style={{ padding: "10px 22px" }}>
              {isRtl ? "إلغاء" : "Cancel"}
            </button>
            <button className="button-primary" onClick={() => setOpen(false)}
              style={{ padding: "10px 22px", background: "linear-gradient(135deg,#7c3aed,#5b21b6)" }}>
              <AppIcon name="plus-circle" size={15} /> {isRtl ? "إضافة" : "Add Instance"}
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
          <MField label={isRtl ? "رقم الواتساب" : "WhatsApp Number"} half>
            <input style={inputStyle} placeholder="+966501234567" dir="ltr" value={form.phone} onChange={e => set("phone", e.target.value)} />
          </MField>
          <MField label={isRtl ? "الاسم المعروض" : "Display Name"} half>
            <input style={inputStyle} placeholder={isRtl ? "اسم الوكالة في واتساب" : "Agency name in WhatsApp"} value={form.displayName} onChange={e => set("displayName", e.target.value)} />
          </MField>
          <MField label={isRtl ? "ملاحظات" : "Notes"}>
            <textarea style={{ ...inputStyle, minHeight: 80, resize: "vertical" }} placeholder={isRtl ? "أي ملاحظات..." : "Any notes..."} value={form.notes} onChange={e => set("notes", e.target.value)} />
          </MField>
        </div>

        {/* QR hint */}
        <div style={{ marginTop: 20, padding: "16px 18px", borderRadius: 14, background: "rgba(124,58,237,0.08)", border: "1px solid rgba(124,58,237,0.15)", display: "flex", alignItems: "flex-start", gap: 12 }}>
          <span style={{ color: "#7c3aed", flexShrink: 0, marginTop: 2 }}><AppIcon name="info" size={16} /></span>
          <p style={{ fontSize: 13, color: "var(--muted-foreground)", margin: 0, lineHeight: 1.7 }}>
            {isRtl
              ? "بعد الإضافة ستظهر نافذة رمز QR. افتح واتساب على الهاتف واذهب إلى الأجهزة المرتبطة لمسح الرمز."
              : "After adding, a QR code window will appear. Open WhatsApp on your phone, go to Linked Devices, and scan the code."}
          </p>
        </div>
      </AdminModal>

      <div className="section-grid">
        <div className="grid-4">
          {kpis.map(k => (
            <div key={k.label} className="stat-card" style={{ position: "relative", overflow: "hidden" }}>
              <div style={{ position: "absolute", top: 0, insetInlineEnd: 0, width: 70, height: 70, background: `${k.color}18`, borderRadius: isRtl ? "0 24px 0 70px" : "24px 0 70px 0" }} />
              <div style={{ width: 40, height: 40, borderRadius: 12, background: k.color, display: "grid", placeItems: "center", color: "white", marginBottom: 14 }}>
                <AppIcon name={k.icon} size={18} />
              </div>
              <div className="muted" style={{ fontSize: 13, marginBottom: 4 }}>{k.label}</div>
              <div style={{ fontSize: 26, fontWeight: 800 }}>{k.value}</div>
            </div>
          ))}
        </div>

        <div className="panel" style={{ padding: 0, overflow: "hidden" }}>
          <div style={{ padding: "20px 24px", borderBottom: "1px solid var(--border)", display: "flex", gap: 12 }}>
            <div className="pill-input" style={{ flex: 1 }}>
              <AppIcon name="search" size={15} />
              <input placeholder={isRtl ? "بحث بالوكالة أو الرقم..." : "Search agency or number..."} style={{ fontSize: 13 }} />
            </div>
            <button className="button-secondary" style={{ padding: "10px 16px", fontSize: 13 }}>
              <AppIcon name="filter" size={15} /> {isRtl ? "تصفية" : "Filter"}
            </button>
          </div>
          <div className="table-wrap">
            <table className="data-table">
              <thead><tr>
                <th>{isRtl ? "المعرّف" : "ID"}</th>
                <th>{isRtl ? "الوكالة" : "Agency"}</th>
                <th>{isRtl ? "رقم الهاتف" : "Phone"}</th>
                <th>{isRtl ? "الحالة" : "Status"}</th>
                <th>{isRtl ? "رسائل اليوم" : "Msgs Today"}</th>
                <th>{isRtl ? "آخر نشاط" : "Last Active"}</th>
                <th>{isRtl ? "إجراء" : "Action"}</th>
              </tr></thead>
              <tbody>
                {instances.map(inst => {
                  const s = statusStyle[inst.status];
                  return (
                    <tr key={inst.id}>
                      <td><span style={{ fontFamily: "monospace", fontSize: 12, color: "var(--muted-foreground)" }}>{inst.id}</span></td>
                      <td style={{ fontWeight: 600 }}>{isRtl ? inst.agency : inst.agencyEn}</td>
                      <td dir="ltr" style={{ fontFamily: "monospace", fontSize: 13, color: "var(--muted-foreground)" }}>{inst.phone}</td>
                      <td><span className="badge" style={{ background: s.bg, color: s.color, fontSize: 12 }}>{isRtl ? s.label : s.labelEn}</span></td>
                      <td style={{ fontWeight: 600 }}>{inst.msgs.toLocaleString()}</td>
                      <td className="muted" style={{ fontSize: 13 }}>{isRtl ? inst.last : inst.lastEn}</td>
                      <td style={{ display: "flex", gap: 6 }}>
                        {inst.status === "disconnected" || inst.status === "pending" ? (
                          <button className="button-primary" style={{ padding: "6px 12px", fontSize: 12, background: "#0f9f61" }}>{isRtl ? "ربط" : "Connect"}</button>
                        ) : (
                          <button className="button-secondary" style={{ padding: "6px 12px", fontSize: 12 }}>{isRtl ? "إعادة تشغيل" : "Restart"}</button>
                        )}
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
