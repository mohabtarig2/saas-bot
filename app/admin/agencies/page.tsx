"use client";

import { useState } from "react";
import { AdminShell } from "@/components/admin-shell";
import { AppIcon } from "@/components/icons";
import { useLanguage } from "@/components/language-provider";
import { AdminModal, MField, inputStyle, selectStyle } from "@/components/admin-modal";

const ADMIN_PRIMARY = "#7c3aed";
const ADMIN_STRONG = "#5b21b6";

type AgencyStatus = "active" | "trial" | "suspended";

const agencies: {
  nameAr: string; nameEn: string; ownerAr: string; ownerEn: string;
  plan: string; planColor: string; instances: number; revenue: string;
  status: AgencyStatus; joinedAr: string; joinedEn: string;
}[] = [
  { nameAr: "نخيل للسياحة والسفر",     nameEn: "Nakheel Travel & Tourism",  ownerAr: "أحمد الرشيدي",   ownerEn: "Ahmed Al-Rashidi",    plan: "Enterprise", planColor: ADMIN_PRIMARY, instances: 8,  revenue: "SAR 18,400", status: "active",    joinedAr: "مارس 2024",    joinedEn: "Mar 2024" },
  { nameAr: "الوطنية للرحلات",          nameEn: "Al-Wataniya Tours",         ownerAr: "سارة المحمدي",   ownerEn: "Sara Al-Mohammadi",   plan: "Growth",     planColor: "#0f9f61",     instances: 3,  revenue: "SAR 6,200",  status: "active",    joinedAr: "يناير 2024",   joinedEn: "Jan 2024" },
  { nameAr: "درة السياحة",              nameEn: "Durrat Tourism",            ownerAr: "خالد العمري",    ownerEn: "Khalid Al-Omari",     plan: "Starter",    planColor: "#1456cc",     instances: 1,  revenue: "SAR 299",    status: "trial",     joinedAr: "أبريل 2025",   joinedEn: "Apr 2025" },
  { nameAr: "الخليج للتنظيم السياحي",   nameEn: "Gulf Tourism Org.",         ownerAr: "فيصل الدوسري",   ownerEn: "Faisal Al-Dosari",    plan: "Growth",     planColor: "#0f9f61",     instances: 2,  revenue: "SAR 5,800",  status: "active",    joinedAr: "نوفمبر 2023",  joinedEn: "Nov 2023" },
  { nameAr: "رحال ترافل",               nameEn: "Rahhal Travel",             ownerAr: "نورة العتيبي",   ownerEn: "Noura Al-Otaibi",     plan: "Starter",    planColor: "#1456cc",     instances: 1,  revenue: "SAR 299",    status: "suspended", joinedAr: "أغسطس 2024",   joinedEn: "Aug 2024" },
  { nameAr: "العالمية للسفر",           nameEn: "Al-Alamiya Travel",         ownerAr: "عمر الشمري",     ownerEn: "Omar Al-Shammari",    plan: "Enterprise", planColor: ADMIN_PRIMARY, instances: 10, revenue: "SAR 21,000", status: "active",    joinedAr: "يونيو 2023",   joinedEn: "Jun 2023" },
  { nameAr: "ستار للرحلات",             nameEn: "Star Tours",                ownerAr: "منى الزهراني",   ownerEn: "Mona Al-Zahrani",     plan: "Growth",     planColor: "#0f9f61",     instances: 3,  revenue: "SAR 6,900",  status: "trial",     joinedAr: "مارس 2025",    joinedEn: "Mar 2025" },
  { nameAr: "برق للسياحة",              nameEn: "Barq Tourism",              ownerAr: "ياسر المطيري",   ownerEn: "Yasser Al-Mutairi",   plan: "Starter",    planColor: "#1456cc",     instances: 1,  revenue: "SAR 299",    status: "suspended", joinedAr: "فبراير 2025",   joinedEn: "Feb 2025" },
];

const statusConfig: Record<AgencyStatus, { labelAr: string; labelEn: string; color: string }> = {
  active:    { labelAr: "نشط",    labelEn: "Active",    color: "#0f9f61" },
  trial:     { labelAr: "تجريبي", labelEn: "Trial",     color: "#1456cc" },
  suspended: { labelAr: "موقوف",  labelEn: "Suspended", color: "#d23b3b" },
};

export default function AgenciesPage() {
  const { dir } = useLanguage();
  const isRtl = dir === "rtl";
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState<"all" | AgencyStatus>("all");
  const [open, setOpen] = useState(false);

  const [form, setForm] = useState({
    nameAr: "", nameEn: "", ownerAr: "", ownerEn: "",
    email: "", plan: "Starter", status: "trial", instances: "1",
  });

  const filtered = agencies.filter(ag => {
    const matchSearch = search === "" || ag.nameEn.toLowerCase().includes(search.toLowerCase()) || ag.nameAr.includes(search) || ag.ownerEn.toLowerCase().includes(search.toLowerCase());
    const matchStatus = filterStatus === "all" || ag.status === filterStatus;
    return matchSearch && matchStatus;
  });

  const kpis = [
    { labelAr: "إجمالي الوكالات", labelEn: "Total Agencies",   value: agencies.length,                                   icon: "building"       as const, color: ADMIN_PRIMARY },
    { labelAr: "الوكالات النشطة", labelEn: "Active Agencies",   value: agencies.filter(a => a.status === "active").length,  icon: "activity"       as const, color: "#0f9f61"   },
    { labelAr: "قيد التجربة",      labelEn: "On Trial",          value: agencies.filter(a => a.status === "trial").length,   icon: "clock"          as const, color: "#1456cc"   },
    { labelAr: "موقوف",            labelEn: "Suspended",         value: agencies.filter(a => a.status === "suspended").length,icon: "alert-triangle" as const, color: "#d23b3b"   },
  ];

  const filterTabs: { key: "all" | AgencyStatus; labelAr: string; labelEn: string }[] = [
    { key: "all",       labelAr: "الكل",    labelEn: "All"       },
    { key: "active",    labelAr: "نشط",     labelEn: "Active"    },
    { key: "trial",     labelAr: "تجريبي",  labelEn: "Trial"     },
    { key: "suspended", labelAr: "موقوف",   labelEn: "Suspended" },
  ];

  const set = (k: string, v: string) => setForm(f => ({ ...f, [k]: v }));

  return (
    <AdminShell
      title={isRtl ? "إدارة الوكالات" : "Agencies Management"}
      subtitle={isRtl ? "إدارة جميع الوكالات المسجلة في المنصة" : "Manage all registered agencies on the platform"}
      actions={
        <>
          <button type="button" className="button-secondary">
            <AppIcon name="download" size={15} /> {isRtl ? "تصدير" : "Export"}
          </button>
          <button type="button" className="button-primary" onClick={() => setOpen(true)}
            style={{ background: `linear-gradient(135deg,${ADMIN_PRIMARY},${ADMIN_STRONG})` }}>
            <AppIcon name="plus-circle" size={15} /> {isRtl ? "إضافة وكالة" : "Add Agency"}
          </button>
        </>
      }
    >
      {/* ── Add Agency Modal ── */}
      <AdminModal
        open={open} onClose={() => setOpen(false)}
        title={isRtl ? "إضافة وكالة جديدة" : "Add New Agency"}
        subtitle={isRtl ? "أدخل بيانات الوكالة الجديدة" : "Fill in the agency details below"}
        footer={
          <>
            <button className="button-secondary" onClick={() => setOpen(false)} style={{ padding: "10px 22px" }}>
              {isRtl ? "إلغاء" : "Cancel"}
            </button>
            <button className="button-primary" onClick={() => setOpen(false)}
              style={{ padding: "10px 22px", background: `linear-gradient(135deg,${ADMIN_PRIMARY},${ADMIN_STRONG})` }}>
              <AppIcon name="plus-circle" size={15} /> {isRtl ? "إضافة" : "Add Agency"}
            </button>
          </>
        }
      >
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18 }}>
          <MField label={isRtl ? "اسم الوكالة (عربي)" : "Agency Name (Arabic)"} half>
            <input style={inputStyle} placeholder="نخيل للسياحة" value={form.nameAr} onChange={e => set("nameAr", e.target.value)} />
          </MField>
          <MField label={isRtl ? "اسم الوكالة (إنجليزي)" : "Agency Name (English)"} half>
            <input style={inputStyle} placeholder="Nakheel Travel" value={form.nameEn} onChange={e => set("nameEn", e.target.value)} />
          </MField>
          <MField label={isRtl ? "اسم المالك (عربي)" : "Owner Name (Arabic)"} half>
            <input style={inputStyle} placeholder="أحمد الرشيدي" value={form.ownerAr} onChange={e => set("ownerAr", e.target.value)} />
          </MField>
          <MField label={isRtl ? "اسم المالك (إنجليزي)" : "Owner Name (English)"} half>
            <input style={inputStyle} placeholder="Ahmed Al-Rashidi" value={form.ownerEn} onChange={e => set("ownerEn", e.target.value)} />
          </MField>
          <MField label={isRtl ? "البريد الإلكتروني" : "Email Address"}>
            <input style={inputStyle} type="email" placeholder="admin@agency.sa" value={form.email} onChange={e => set("email", e.target.value)} />
          </MField>
          <MField label={isRtl ? "الباقة" : "Plan"} half>
            <select style={selectStyle} value={form.plan} onChange={e => set("plan", e.target.value)}>
              <option value="Starter">Starter — SAR 299/mo</option>
              <option value="Growth">Growth — SAR 699/mo</option>
              <option value="Enterprise">Enterprise — SAR 1,499/mo</option>
              <option value="Custom">{isRtl ? "مخصص" : "Custom"}</option>
            </select>
          </MField>
          <MField label={isRtl ? "الحالة الأولية" : "Initial Status"} half>
            <select style={selectStyle} value={form.status} onChange={e => set("status", e.target.value)}>
              <option value="trial">{isRtl ? "تجريبي" : "Trial"}</option>
              <option value="active">{isRtl ? "نشط" : "Active"}</option>
              <option value="suspended">{isRtl ? "موقوف" : "Suspended"}</option>
            </select>
          </MField>
          <MField label={isRtl ? "عدد مثيلات واتساب" : "WhatsApp Instances"} half>
            <input style={inputStyle} type="number" min="1" max="20" value={form.instances} onChange={e => set("instances", e.target.value)} />
          </MField>
          <MField label={isRtl ? "ملاحظات" : "Notes"}>
            <textarea style={{ ...inputStyle, minHeight: 80, resize: "vertical" }} placeholder={isRtl ? "أي ملاحظات إضافية..." : "Any additional notes..."} />
          </MField>
        </div>
      </AdminModal>

      <div className="section-grid">
        <div className="grid-4">
          {kpis.map((kpi, i) => (
            <div key={i} className="stat-card" style={{ position: "relative", overflow: "hidden" }}>
              <div style={{ position: "absolute", top: -16, insetInlineEnd: -16, width: 72, height: 72, borderRadius: "50%", background: `${kpi.color}14` }} />
              <div style={{ width: 44, height: 44, borderRadius: 13, background: `linear-gradient(135deg,${kpi.color},${kpi.color}cc)`, display: "grid", placeItems: "center", color: "white", marginBottom: 14, boxShadow: `0 6px 16px ${kpi.color}44` }}>
                <AppIcon name={kpi.icon} size={18} />
              </div>
              <div style={{ fontSize: 12, color: "var(--muted-foreground)", fontWeight: 600, marginBottom: 4 }}>{isRtl ? kpi.labelAr : kpi.labelEn}</div>
              <div style={{ fontSize: 30, fontWeight: 800, fontFamily: "var(--font-headline)", color: kpi.color }}>{kpi.value}</div>
            </div>
          ))}
        </div>

        <div className="panel" style={{ padding: 0 }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "18px 24px", borderBottom: "1px solid var(--border)", gap: 16, flexWrap: "wrap" }}>
            <div style={{ position: "relative", flex: 1, minWidth: 220 }}>
              <div style={{ position: "absolute", top: "50%", insetInlineStart: 14, transform: "translateY(-50%)", color: "var(--muted-foreground)" }}><AppIcon name="search" size={15} /></div>
              <input type="text" value={search} onChange={e => setSearch(e.target.value)} placeholder={isRtl ? "البحث عن وكالة..." : "Search agencies..."}
                style={{ width: "100%", padding: "10px 14px 10px 40px", borderRadius: 12, border: "1px solid var(--border)", background: "var(--surface-soft)", fontSize: 13, color: "var(--text)", outline: "none" }} />
            </div>
            <div style={{ display: "flex", gap: 6, background: "var(--surface-soft)", borderRadius: 12, padding: 4 }}>
              {filterTabs.map(tab => (
                <button key={tab.key} type="button" onClick={() => setFilterStatus(tab.key)}
                  style={{ padding: "7px 14px", borderRadius: 9, border: "none", cursor: "pointer", fontSize: 12, fontWeight: 700, background: filterStatus === tab.key ? "var(--surface)" : "transparent", color: filterStatus === tab.key ? (tab.key === "all" ? ADMIN_PRIMARY : tab.key === "active" ? "#0f9f61" : tab.key === "trial" ? "#1456cc" : "#d23b3b") : "var(--muted-foreground)", boxShadow: filterStatus === tab.key ? "0 2px 8px rgba(0,0,0,0.08)" : "none", transition: "all 0.18s" }}>
                  {isRtl ? tab.labelAr : tab.labelEn}
                </button>
              ))}
            </div>
          </div>

          <div className="table-wrap">
            <table className="data-table">
              <thead><tr>
                <th>{isRtl ? "الوكالة" : "Agency Name"}</th>
                <th>{isRtl ? "المالك" : "Owner"}</th>
                <th>{isRtl ? "الباقة" : "Plan"}</th>
                <th>{isRtl ? "المثيلات" : "WA Instances"}</th>
                <th>{isRtl ? "الإيراد" : "Revenue"}</th>
                <th>{isRtl ? "تاريخ الانضمام" : "Joined"}</th>
                <th>{isRtl ? "الحالة" : "Status"}</th>
                <th>{isRtl ? "الإجراءات" : "Actions"}</th>
              </tr></thead>
              <tbody>
                {filtered.map((ag, i) => {
                  const sc = statusConfig[ag.status];
                  return (
                    <tr key={i}>
                      <td>
                        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                          <div style={{ width: 38, height: 38, borderRadius: 11, background: `${ADMIN_PRIMARY}22`, display: "grid", placeItems: "center", color: ADMIN_PRIMARY, flexShrink: 0 }}>
                            <AppIcon name="building" size={16} />
                          </div>
                          <div style={{ fontWeight: 700, fontSize: 14 }}>{isRtl ? ag.nameAr : ag.nameEn}</div>
                        </div>
                      </td>
                      <td style={{ fontSize: 13, color: "var(--muted-foreground)" }}>{isRtl ? ag.ownerAr : ag.ownerEn}</td>
                      <td><span style={{ display: "inline-flex", padding: "3px 10px", borderRadius: 999, fontSize: 12, fontWeight: 700, background: `${ag.planColor}18`, color: ag.planColor }}>{ag.plan}</span></td>
                      <td><div style={{ display: "flex", alignItems: "center", gap: 6 }}><AppIcon name="message-circle" size={14} /><span style={{ fontWeight: 600 }}>{ag.instances}</span></div></td>
                      <td style={{ fontWeight: 700, fontSize: 14 }}>{ag.revenue}</td>
                      <td style={{ fontSize: 13, color: "var(--muted-foreground)" }}>{isRtl ? ag.joinedAr : ag.joinedEn}</td>
                      <td>
                        <span style={{ display: "inline-flex", alignItems: "center", gap: 5, padding: "4px 10px", borderRadius: 999, fontSize: 12, fontWeight: 700, background: `${sc.color}18`, color: sc.color }}>
                          <span style={{ width: 6, height: 6, borderRadius: "50%", background: sc.color }} />
                          {isRtl ? sc.labelAr : sc.labelEn}
                        </span>
                      </td>
                      <td>
                        <div style={{ display: "flex", gap: 8 }}>
                          <button type="button" className="button-ghost" style={{ fontSize: 12, padding: "6px 12px" }}>
                            <AppIcon name="file-text" size={13} /> {isRtl ? "عرض" : "View"}
                          </button>
                          {ag.status !== "suspended" ? (
                            <button type="button" style={{ display: "inline-flex", alignItems: "center", gap: 5, fontSize: 12, padding: "6px 12px", borderRadius: 8, border: "1px solid var(--danger-soft)", background: "var(--danger-soft)", color: "var(--danger)", cursor: "pointer", fontWeight: 700 }}>
                              <AppIcon name="alert-triangle" size={13} /> {isRtl ? "إيقاف" : "Suspend"}
                            </button>
                          ) : (
                            <button type="button" style={{ display: "inline-flex", alignItems: "center", gap: 5, fontSize: 12, padding: "6px 12px", borderRadius: 8, border: "1px solid #0f9f6130", background: "#0f9f6118", color: "#0f9f61", cursor: "pointer", fontWeight: 700 }}>
                              <AppIcon name="activity" size={13} /> {isRtl ? "تفعيل" : "Activate"}
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
                {filtered.length === 0 && (
                  <tr><td colSpan={8} style={{ textAlign: "center", color: "var(--muted-foreground)", padding: 40 }}>{isRtl ? "لا توجد نتائج" : "No results found"}</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </AdminShell>
  );
}
