"use client";

import { useState } from "react";
import { AdminShell } from "@/components/admin-shell";
import { AppIcon } from "@/components/icons";
import { useLanguage } from "@/components/language-provider";
import { AdminModal, MField, inputStyle, selectStyle } from "@/components/admin-modal";

const roles = [
  { name: "Super Admin",    nameAr: "مشرف عام",     desc: "Full platform access",              descAr: "صلاحية كاملة على المنصة",       members: 2, color: "#7c3aed", perms: ["All Agencies","Finance","System","Users"],            permsAr: ["كل الوكالات","المالية","النظام","المستخدمين"] },
  { name: "Finance Admin",  nameAr: "مشرف مالي",    desc: "Billing, revenue & disputes",       descAr: "الفوترة والإيرادات والنزاعات",  members: 3, color: "#0f9f61", perms: ["Billing","Revenue","Disputes","Wallets"],            permsAr: ["الفوترة","الإيرادات","النزاعات","المحافظ"]    },
  { name: "Support Admin",  nameAr: "مشرف دعم",     desc: "Tickets, bookings & invoices",      descAr: "التذاكر والحجوزات والفواتير",   members: 5, color: "#1456cc", perms: ["Tickets","Bookings","Invoices","Email"],             permsAr: ["التذاكر","الحجوزات","الفواتير","البريد"]      },
  { name: "Agency Admin",   nameAr: "مشرف وكالات",  desc: "Agency & WhatsApp management",      descAr: "إدارة الوكالات وواتساب",        members: 4, color: "#c05a12", perms: ["Agencies","WhatsApp","Domains","Customers"],        permsAr: ["الوكالات","واتساب","النطاقات","العملاء"]      },
];

const admins = [
  { name: "عبدالله الشمري", nameEn: "Abdullah Al-Shamri", email: "a.shamri@admin.com", role: "Super Admin",   roleAr: "مشرف عام",    last: "الآن",         lastEn: "Just now",    status: "active"   },
  { name: "ريم الغامدي",    nameEn: "Reem Al-Ghamdi",    email: "r.ghamdi@admin.com", role: "Finance Admin", roleAr: "مشرف مالي",   last: "منذ ساعة",      lastEn: "1 hour ago",  status: "active"   },
  { name: "سلطان الدوسري",  nameEn: "Sultan Al-Dosari",  email: "s.dosari@admin.com", role: "Support Admin", roleAr: "مشرف دعم",    last: "منذ 3 ساعات",  lastEn: "3 hours ago", status: "active"   },
  { name: "منال الحربي",    nameEn: "Manal Al-Harbi",    email: "m.harbi@admin.com",  role: "Agency Admin",  roleAr: "مشرف وكالات", last: "أمس",           lastEn: "Yesterday",   status: "active"   },
  { name: "يوسف القحطاني",  nameEn: "Yousuf Al-Qahtani", email: "y.qahtani@admin.com",role: "Support Admin", roleAr: "مشرف دعم",    last: "منذ أسبوع",     lastEn: "1 week ago",  status: "inactive" },
];

const PERMS_ALL = [
  { key: "agencies",    labelAr: "إدارة الوكالات",    labelEn: "Agencies"     },
  { key: "finance",     labelAr: "المالية والفوترة",  labelEn: "Finance"      },
  { key: "tickets",     labelAr: "تذاكر الدعم",       labelEn: "Tickets"      },
  { key: "whatsapp",    labelAr: "واتساب",             labelEn: "WhatsApp"     },
  { key: "n8n",         labelAr: "مسارات n8n",        labelEn: "n8n Workflows"},
  { key: "emails",      labelAr: "البريد",             labelEn: "Emails"       },
  { key: "system",      labelAr: "النظام",             labelEn: "System"       },
  { key: "users",       labelAr: "المستخدمين",         labelEn: "Users"        },
];

export default function RolesPage() {
  const { dir } = useLanguage();
  const isRtl = dir === "rtl";
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ nameAr: "", nameEn: "", email: "", role: "Support Admin", perms: new Set<string>() });
  const set = (k: string, v: string) => setForm(f => ({ ...f, [k]: v }));
  const togglePerm = (key: string) => setForm(f => {
    const s = new Set(f.perms);
    s.has(key) ? s.delete(key) : s.add(key);
    return { ...f, perms: s };
  });

  return (
    <AdminShell
      title={isRtl ? "صلاحيات المشرفين" : "Super Admin Roles"}
      subtitle={isRtl ? "إدارة أدوار وصلاحيات مشرفي المنصة" : "Manage platform admin roles and permissions"}
      actions={
        <button className="button-primary" onClick={() => setOpen(true)}
          style={{ fontSize: 13, padding: "10px 18px", background: "linear-gradient(135deg,#7c3aed,#5b21b6)" }}>
          <AppIcon name="user-plus" size={15} /> {isRtl ? "إضافة مشرف" : "Add Admin"}
        </button>
      }
    >
      {/* ── Add Admin Modal ── */}
      <AdminModal
        open={open} onClose={() => setOpen(false)} width={580}
        title={isRtl ? "إضافة مشرف جديد" : "Add New Admin"}
        subtitle={isRtl ? "أضف مستخدماً جديداً للوحة الإدارة" : "Add a new user to the admin panel"}
        footer={
          <>
            <button className="button-secondary" onClick={() => setOpen(false)} style={{ padding: "10px 22px" }}>{isRtl ? "إلغاء" : "Cancel"}</button>
            <button className="button-primary" onClick={() => setOpen(false)}
              style={{ padding: "10px 22px", background: "linear-gradient(135deg,#7c3aed,#5b21b6)" }}>
              <AppIcon name="user-plus" size={15} /> {isRtl ? "إضافة" : "Add Admin"}
            </button>
          </>
        }
      >
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18 }}>
          <MField label={isRtl ? "الاسم (عربي)" : "Name (Arabic)"} half>
            <input style={inputStyle} placeholder="عبدالله الشمري" value={form.nameAr} onChange={e => set("nameAr", e.target.value)} />
          </MField>
          <MField label={isRtl ? "الاسم (إنجليزي)" : "Name (English)"} half>
            <input style={inputStyle} placeholder="Abdullah Al-Shamri" value={form.nameEn} onChange={e => set("nameEn", e.target.value)} />
          </MField>
          <MField label={isRtl ? "البريد الإلكتروني" : "Email Address"}>
            <input style={inputStyle} type="email" placeholder="admin@saasbot.io" value={form.email} onChange={e => set("email", e.target.value)} />
          </MField>
          <MField label={isRtl ? "الدور" : "Role"} half>
            <select style={selectStyle} value={form.role} onChange={e => set("role", e.target.value)}>
              {roles.map(r => <option key={r.name} value={r.name}>{isRtl ? r.nameAr : r.name}</option>)}
            </select>
          </MField>

          <MField label={isRtl ? "الصلاحيات" : "Permissions"}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginTop: 4 }}>
              {PERMS_ALL.map(p => {
                const checked = form.perms.has(p.key);
                return (
                  <label key={p.key} style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 14px", borderRadius: 10, border: `1px solid ${checked ? "#7c3aed" : "var(--border)"}`, background: checked ? "rgba(124,58,237,0.07)" : "var(--surface-soft)", cursor: "pointer", transition: "all 0.15s" }}>
                    <div style={{ width: 18, height: 18, borderRadius: 5, border: `2px solid ${checked ? "#7c3aed" : "var(--border)"}`, background: checked ? "#7c3aed" : "transparent", display: "grid", placeItems: "center", flexShrink: 0, transition: "all 0.15s" }}
                      onClick={() => togglePerm(p.key)}>
                      {checked && <AppIcon name="check" size={11} />}
                    </div>
                    <span style={{ fontSize: 13, fontWeight: 600, color: checked ? "#7c3aed" : "var(--text)" }} onClick={() => togglePerm(p.key)}>
                      {isRtl ? p.labelAr : p.labelEn}
                    </span>
                  </label>
                );
              })}
            </div>
          </MField>
        </div>
      </AdminModal>

      <div className="section-grid">
        <div className="grid-4">
          {roles.map(role => (
            <div key={role.name} className="panel" style={{ padding: 24 }}>
              <div style={{ width: 44, height: 44, borderRadius: 14, background: `linear-gradient(135deg,${role.color},${role.color}cc)`, display: "grid", placeItems: "center", color: "white", marginBottom: 16 }}>
                <AppIcon name="key" size={20} />
              </div>
              <div style={{ fontWeight: 800, fontSize: 15, marginBottom: 6 }}>{isRtl ? role.nameAr : role.name}</div>
              <div className="muted" style={{ fontSize: 13, marginBottom: 14 }}>{isRtl ? role.descAr : role.desc}</div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 14 }}>
                {(isRtl ? role.permsAr : role.perms).map(p => (
                  <span key={p} style={{ fontSize: 11, padding: "3px 10px", borderRadius: 999, background: `${role.color}15`, color: role.color, fontWeight: 700 }}>{p}</span>
                ))}
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span className="muted" style={{ fontSize: 13 }}>{role.members} {isRtl ? "مشرفين" : "admins"}</span>
                <button className="button-secondary" style={{ padding: "6px 14px", fontSize: 12 }}>{isRtl ? "تعديل" : "Edit"}</button>
              </div>
            </div>
          ))}
        </div>

        <div className="panel" style={{ padding: 0, overflow: "hidden" }}>
          <div style={{ padding: "20px 24px", borderBottom: "1px solid var(--border)", fontWeight: 700, fontSize: 15 }}>
            {isRtl ? "قائمة المشرفين" : "Admin Users"}
          </div>
          <div className="table-wrap">
            <table className="data-table">
              <thead><tr>
                <th>{isRtl ? "الاسم" : "Name"}</th>
                <th>{isRtl ? "البريد" : "Email"}</th>
                <th>{isRtl ? "الدور" : "Role"}</th>
                <th>{isRtl ? "آخر دخول" : "Last Login"}</th>
                <th>{isRtl ? "الحالة" : "Status"}</th>
                <th>{isRtl ? "إجراء" : "Action"}</th>
              </tr></thead>
              <tbody>
                {admins.map(a => (
                  <tr key={a.email}>
                    <td>
                      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                        <div style={{ width: 34, height: 34, borderRadius: 999, background: "linear-gradient(135deg,#7c3aed,#5b21b6)", color: "white", display: "grid", placeItems: "center", fontSize: 13, fontWeight: 700, flexShrink: 0 }}>
                          {(isRtl ? a.name : a.nameEn).charAt(0)}
                        </div>
                        <span style={{ fontWeight: 600 }}>{isRtl ? a.name : a.nameEn}</span>
                      </div>
                    </td>
                    <td style={{ fontFamily: "monospace", fontSize: 13, color: "var(--muted-foreground)" }}>{a.email}</td>
                    <td><span className="badge" style={{ background: "rgba(124,58,237,0.1)", color: "#7c3aed", fontSize: 12 }}>{isRtl ? a.roleAr : a.role}</span></td>
                    <td className="muted" style={{ fontSize: 13 }}>{isRtl ? a.last : a.lastEn}</td>
                    <td><span className="badge" style={{ background: a.status === "active" ? "rgba(15,159,97,0.1)" : "rgba(95,113,136,0.1)", color: a.status === "active" ? "#0f9f61" : "#5f7188", fontSize: 12 }}>{isRtl ? (a.status === "active" ? "نشط" : "غير نشط") : (a.status === "active" ? "Active" : "Inactive")}</span></td>
                    <td><button className="button-secondary" style={{ padding: "6px 12px", fontSize: 12 }}>{isRtl ? "تعديل" : "Edit"}</button></td>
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
