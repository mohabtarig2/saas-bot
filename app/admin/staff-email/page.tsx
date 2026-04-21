"use client";

import { useState } from "react";
import { AdminShell } from "@/components/admin-shell";
import { AppIcon } from "@/components/icons";
import { useLanguage } from "@/components/language-provider";
import { AdminModal, MField, inputStyle, selectStyle } from "@/components/admin-modal";

const accounts = [
  { name: "محمد الحربي",    nameEn: "Mohammed Al-Harbi",  email: "m.harbi@elitetravel.sa",    agency: "وكالة النخبة",  agencyEn: "Elite Agency",    role: "وكيل أول", roleEn: "Senior Agent", storage: "1.2 GB", used: 60, last: "الآن",          lastEn: "Just now",    status: "active"   },
  { name: "ريم الغامدي",    nameEn: "Reem Al-Ghamdi",     email: "r.ghamdi@horizontravel.sa", agency: "رحلات الأفق",   agencyEn: "Horizon Travels", role: "مشرف",      roleEn: "Supervisor",   storage: "2.0 GB", used: 78, last: "منذ 5 دقائق",  lastEn: "5 mins ago",  status: "active"   },
  { name: "سلطان الدوسري",  nameEn: "Sultan Al-Dosari",   email: "s.dosari@travelhours.sa",   agency: "ساعات السفر",   agencyEn: "Travel Hours",    role: "وكيل",      roleEn: "Agent",        storage: "0.8 GB", used: 32, last: "منذ ساعة",      lastEn: "1 hour ago",  status: "active"   },
  { name: "منال الحربي",    nameEn: "Manal Al-Harbi",     email: "m.harbi@startrips.sa",      agency: "نجوم الرحلات",  agencyEn: "Star Trips",      role: "وكيل أول", roleEn: "Senior Agent", storage: "1.5 GB", used: 55, last: "أمس",           lastEn: "Yesterday",   status: "active"   },
  { name: "يوسف القحطاني",  nameEn: "Yousuf Al-Qahtani",  email: "y.qahtani@alrabwa.sa",      agency: "جولات الربوع",  agencyEn: "Al-Rabwa Tours",  role: "دعم",       roleEn: "Support",      storage: "0.5 GB", used: 18, last: "منذ 3 أيام",   lastEn: "3 days ago",  status: "inactive" },
  { name: "خلود المنصور",   nameEn: "Kholoud Al-Mansour", email: "k.mansour@worldexp.sa",     agency: "تجارب العالم",  agencyEn: "World Exp.",       role: "مدير",      roleEn: "Manager",      storage: "2.0 GB", used: 91, last: "منذ 10 دقائق", lastEn: "10 mins ago", status: "active"   },
  { name: "عبدالله الشمري", nameEn: "Abdullah Al-Shamri", email: "a.shamri@wanderpath.sa",    agency: "درب المسافر",   agencyEn: "Traveler's Path", role: "وكيل",      roleEn: "Agent",        storage: "1.0 GB", used: 44, last: "منذ 2 ساعة",   lastEn: "2 hours ago", status: "active"   },
];

function StorageBar({ value }: { value: number }) {
  const color = value >= 90 ? "#d23b3b" : value >= 70 ? "#c05a12" : "#7c3aed";
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 8, minWidth: 120 }}>
      <div style={{ flex: 1, height: 6, borderRadius: 999, background: "var(--surface-soft)" }}>
        <div style={{ height: "100%", width: `${value}%`, background: color, borderRadius: 999 }} />
      </div>
      <span style={{ fontSize: 11, fontWeight: 700, color }}>{value}%</span>
    </div>
  );
}

const agencyOptions = ["وكالة النخبة", "رحلات الأفق", "ساعات السفر", "جولات الربوع", "درب المسافر", "نجوم الرحلات", "تجارب العالم"];

export default function StaffEmailPage() {
  const { dir } = useLanguage();
  const isRtl = dir === "rtl";
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ nameAr: "", nameEn: "", emailPrefix: "", agency: agencyOptions[0], role: "Agent", quota: "1" });
  const set = (k: string, v: string) => setForm(f => ({ ...f, [k]: v }));

  const active    = accounts.filter(a => a.status === "active").length;
  const highUsage = accounts.filter(a => a.used >= 80).length;

  const kpis = [
    { label: isRtl ? "إجمالي الحسابات" : "Total Accounts", value: String(accounts.length), icon: "mail"           as const, color: "#7c3aed" },
    { label: isRtl ? "نشطة"            : "Active",          value: String(active),          icon: "activity"       as const, color: "#0f9f61" },
    { label: isRtl ? "استخدام عالٍ"   : "High Storage",    value: String(highUsage),        icon: "alert-triangle" as const, color: "#d23b3b" },
    { label: isRtl ? "إجمالي التخزين" : "Total Storage",   value: "12 GB / 50 GB",          icon: "server"         as const, color: "#1456cc" },
  ];

  return (
    <AdminShell
      title={isRtl ? "إدارة بريد الموظفين" : "Staff Email Management"}
      subtitle={isRtl ? "إدارة حسابات البريد الإلكتروني لموظفي الوكالات" : "Manage email accounts for agency staff"}
      actions={
        <button className="button-primary" onClick={() => setOpen(true)}
          style={{ fontSize: 13, padding: "10px 18px", background: "linear-gradient(135deg,#7c3aed,#5b21b6)" }}>
          <AppIcon name="plus-circle" size={15} /> {isRtl ? "حساب جديد" : "New Account"}
        </button>
      }
    >
      {/* ── New Staff Email Modal ── */}
      <AdminModal
        open={open} onClose={() => setOpen(false)}
        title={isRtl ? "إضافة حساب بريد موظف" : "Add Staff Email Account"}
        subtitle={isRtl ? "إنشاء حساب بريد إلكتروني لموظف وكالة" : "Create an email account for an agency staff member"}
        footer={
          <>
            <button className="button-secondary" onClick={() => setOpen(false)} style={{ padding: "10px 22px" }}>{isRtl ? "إلغاء" : "Cancel"}</button>
            <button className="button-primary" onClick={() => setOpen(false)}
              style={{ padding: "10px 22px", background: "linear-gradient(135deg,#7c3aed,#5b21b6)" }}>
              <AppIcon name="plus-circle" size={15} /> {isRtl ? "إنشاء الحساب" : "Create Account"}
            </button>
          </>
        }
      >
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18 }}>
          <MField label={isRtl ? "الاسم (عربي)" : "Name (Arabic)"} half>
            <input style={inputStyle} placeholder="محمد الحربي" value={form.nameAr} onChange={e => set("nameAr", e.target.value)} />
          </MField>
          <MField label={isRtl ? "الاسم (إنجليزي)" : "Name (English)"} half>
            <input style={inputStyle} placeholder="Mohammed Al-Harbi" value={form.nameEn} onChange={e => set("nameEn", e.target.value)} />
          </MField>
          <MField label={isRtl ? "الوكالة" : "Agency"} half>
            <select style={selectStyle} value={form.agency} onChange={e => set("agency", e.target.value)}>
              {agencyOptions.map(a => <option key={a} value={a}>{a}</option>)}
            </select>
          </MField>
          <MField label={isRtl ? "بادئة البريد" : "Email Prefix"} half>
            <div style={{ display: "flex", alignItems: "center" }}>
              <input style={{ ...inputStyle, borderRadius: "12px 0 0 12px", borderInlineEnd: "none" }} placeholder="m.harbi" dir="ltr"
                value={form.emailPrefix} onChange={e => set("emailPrefix", e.target.value)} />
              <span style={{ padding: "10px 12px", background: "var(--border)", fontSize: 12, color: "var(--muted-foreground)", borderRadius: "0 12px 12px 0", border: "1px solid var(--border)", whiteSpace: "nowrap" }}>@agency.sa</span>
            </div>
          </MField>
          <MField label={isRtl ? "الدور" : "Role"} half>
            <select style={selectStyle} value={form.role} onChange={e => set("role", e.target.value)}>
              <option value="Manager">{isRtl ? "مدير" : "Manager"}</option>
              <option value="Supervisor">{isRtl ? "مشرف" : "Supervisor"}</option>
              <option value="Senior Agent">{isRtl ? "وكيل أول" : "Senior Agent"}</option>
              <option value="Agent">{isRtl ? "وكيل" : "Agent"}</option>
              <option value="Support">{isRtl ? "دعم" : "Support"}</option>
            </select>
          </MField>
          <MField label={isRtl ? "حصة التخزين" : "Storage Quota"} half>
            <select style={selectStyle} value={form.quota} onChange={e => set("quota", e.target.value)}>
              {["0.5","1","2","5","10"].map(v => <option key={v} value={v}>{v} GB</option>)}
            </select>
          </MField>
        </div>
        <div style={{ marginTop: 20, padding: "14px 18px", borderRadius: 14, background: "rgba(15,159,97,0.07)", border: "1px solid rgba(15,159,97,0.15)", fontSize: 13, color: "var(--muted-foreground)", lineHeight: 1.7 }}>
          {isRtl ? "سيتم إرسال كلمة المرور الأولية إلى بريد مدير الوكالة. يمكن للموظف تغييرها عند أول تسجيل دخول." : "An initial password will be sent to the agency admin's email. The staff member can change it on first login."}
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
              <div style={{ fontSize: 20, fontWeight: 800 }}>{k.value}</div>
            </div>
          ))}
        </div>

        <div className="panel" style={{ padding: 0, overflow: "hidden" }}>
          <div className="table-wrap">
            <table className="data-table">
              <thead><tr>
                <th>{isRtl ? "الموظف" : "Staff Member"}</th>
                <th>{isRtl ? "البريد" : "Email"}</th>
                <th>{isRtl ? "الوكالة" : "Agency"}</th>
                <th>{isRtl ? "الدور" : "Role"}</th>
                <th>{isRtl ? "التخزين" : "Storage"}</th>
                <th>{isRtl ? "آخر نشاط" : "Last Active"}</th>
                <th>{isRtl ? "الحالة" : "Status"}</th>
                <th>{isRtl ? "إجراء" : "Action"}</th>
              </tr></thead>
              <tbody>
                {accounts.map(a => (
                  <tr key={a.email}>
                    <td>
                      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                        <div style={{ width: 32, height: 32, borderRadius: 999, background: "linear-gradient(135deg,#7c3aed,#5b21b6)", color: "white", display: "grid", placeItems: "center", fontSize: 12, fontWeight: 700, flexShrink: 0 }}>
                          {(isRtl ? a.name : a.nameEn).charAt(0)}
                        </div>
                        <span style={{ fontWeight: 600 }}>{isRtl ? a.name : a.nameEn}</span>
                      </div>
                    </td>
                    <td style={{ fontFamily: "monospace", fontSize: 12, color: "var(--muted-foreground)" }}>{a.email}</td>
                    <td className="muted" style={{ fontSize: 13 }}>{isRtl ? a.agency : a.agencyEn}</td>
                    <td className="muted" style={{ fontSize: 13 }}>{isRtl ? a.role : a.roleEn}</td>
                    <td style={{ minWidth: 140 }}><StorageBar value={a.used} /></td>
                    <td className="muted" style={{ fontSize: 13 }}>{isRtl ? a.last : a.lastEn}</td>
                    <td><span className="badge" style={{ background: a.status === "active" ? "rgba(15,159,97,0.1)" : "rgba(95,113,136,0.1)", color: a.status === "active" ? "#0f9f61" : "#5f7188", fontSize: 12 }}>{isRtl ? (a.status === "active" ? "نشط" : "معطّل") : (a.status === "active" ? "Active" : "Disabled")}</span></td>
                    <td style={{ display: "flex", gap: 6 }}>
                      <button className="button-secondary" style={{ padding: "5px 10px", fontSize: 12 }}>{isRtl ? "إعادة تعيين" : "Reset"}</button>
                      <button className="button-secondary" style={{ padding: "5px 10px", fontSize: 12, color: "#d23b3b" }}>{isRtl ? "تعطيل" : "Disable"}</button>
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
