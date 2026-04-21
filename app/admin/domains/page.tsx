"use client";

import { useState } from "react";
import { AdminShell } from "@/components/admin-shell";
import { AppIcon } from "@/components/icons";
import { useLanguage } from "@/components/language-provider";
import { AdminModal, MField, inputStyle, selectStyle } from "@/components/admin-modal";

const domains = [
  { domain: "booking.elitetravel.sa", agency: "وكالة النخبة",  agencyEn: "Elite Agency",    ssl: true,  added: "٥ يناير ٢٠٢٦",   addedEn: "Jan 5, 2026",  expiry: "٥ يناير ٢٠٢٧",   expiryEn: "Jan 5, 2027",  status: "active"  },
  { domain: "horizon-tours.com",      agency: "رحلات الأفق",   agencyEn: "Horizon Travels", ssl: true,  added: "١٢ فبراير ٢٠٢٦", addedEn: "Feb 12, 2026", expiry: "١٢ فبراير ٢٠٢٧", expiryEn: "Feb 12, 2027", status: "active"  },
  { domain: "travelhours.app",        agency: "ساعات السفر",   agencyEn: "Travel Hours",    ssl: false, added: "٣ مارس ٢٠٢٦",    addedEn: "Mar 3, 2026",  expiry: "—",               expiryEn: "—",            status: "pending" },
  { domain: "alrabwa-trips.net",      agency: "جولات الربوع",  agencyEn: "Al-Rabwa Tours",  ssl: true,  added: "٨ مارس ٢٠٢٦",    addedEn: "Mar 8, 2026",  expiry: "٨ مارس ٢٠٢٧",    expiryEn: "Mar 8, 2027",  status: "active"  },
  { domain: "startrips.sa",           agency: "نجوم الرحلات",  agencyEn: "Star Trips",      ssl: true,  added: "١ أبريل ٢٠٢٥",   addedEn: "Apr 1, 2025",  expiry: "١ أبريل ٢٠٢٦",   expiryEn: "Apr 1, 2026",  status: "expired" },
  { domain: "wanderpath.travel",      agency: "درب المسافر",   agencyEn: "Traveler's Path", ssl: false, added: "١٤ أبريل ٢٠٢٦",  addedEn: "Apr 14, 2026", expiry: "—",               expiryEn: "—",            status: "pending" },
];

const statusCfg: Record<string, { bg: string; color: string; label: string; labelAr: string }> = {
  active:  { bg: "rgba(15,159,97,0.1)",  color: "#0f9f61", label: "Active",  labelAr: "نشط"           },
  pending: { bg: "rgba(192,90,18,0.1)",  color: "#c05a12", label: "Pending", labelAr: "انتظار التحقق" },
  expired: { bg: "rgba(210,59,59,0.1)",  color: "#d23b3b", label: "Expired", labelAr: "منتهي"         },
};

const agencyOptions = ["وكالة النخبة", "رحلات الأفق", "ساعات السفر", "جولات الربوع", "درب المسافر", "نجوم الرحلات", "تجارب العالم"];

export default function DomainsPage() {
  const { dir } = useLanguage();
  const isRtl = dir === "rtl";
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ domain: "", agency: agencyOptions[0], ssl: true });
  const set = (k: string, v: string | boolean) => setForm(f => ({ ...f, [k]: v }));

  const active  = domains.filter(d => d.status === "active").length;
  const pending = domains.filter(d => d.status === "pending").length;
  const expired = domains.filter(d => d.status === "expired").length;

  const kpis = [
    { label: isRtl ? "إجمالي النطاقات"  : "Total Domains", value: String(domains.length), icon: "globe"          as const, color: "#7c3aed" },
    { label: isRtl ? "نشطة"             : "Active",         value: String(active),          icon: "activity"       as const, color: "#0f9f61" },
    { label: isRtl ? "انتظار التحقق"    : "Pending",        value: String(pending),         icon: "clock"          as const, color: "#c05a12" },
    { label: isRtl ? "منتهية الصلاحية"  : "Expired",        value: String(expired),         icon: "alert-triangle" as const, color: "#d23b3b" },
  ];

  return (
    <AdminShell
      title={isRtl ? "النطاقات المخصصة" : "Custom Domains"}
      subtitle={isRtl ? "إدارة نطاقات الوكالات المخصصة وشهادات SSL" : "Manage agency custom domains and SSL certificates"}
      actions={
        <button className="button-primary" onClick={() => setOpen(true)}
          style={{ fontSize: 13, padding: "10px 18px", background: "linear-gradient(135deg,#7c3aed,#5b21b6)" }}>
          <AppIcon name="plus-circle" size={15} /> {isRtl ? "إضافة نطاق" : "Add Domain"}
        </button>
      }
    >
      {/* ── Add Domain Modal ── */}
      <AdminModal
        open={open} onClose={() => setOpen(false)}
        title={isRtl ? "إضافة نطاق مخصص" : "Add Custom Domain"}
        subtitle={isRtl ? "ربط نطاق بوكالة وتفعيل SSL" : "Link a domain to an agency and enable SSL"}
        footer={
          <>
            <button className="button-secondary" onClick={() => setOpen(false)} style={{ padding: "10px 22px" }}>
              {isRtl ? "إلغاء" : "Cancel"}
            </button>
            <button className="button-primary" onClick={() => setOpen(false)}
              style={{ padding: "10px 22px", background: "linear-gradient(135deg,#7c3aed,#5b21b6)" }}>
              <AppIcon name="globe" size={15} /> {isRtl ? "إضافة النطاق" : "Add Domain"}
            </button>
          </>
        }
      >
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18 }}>
          <MField label={isRtl ? "اسم النطاق" : "Domain Name"}>
            <input style={{ ...inputStyle, fontFamily: "monospace" }} placeholder="booking.agency.sa" dir="ltr"
              value={form.domain} onChange={e => set("domain", e.target.value)} />
          </MField>
          <MField label={isRtl ? "الوكالة" : "Agency"} half>
            <select style={selectStyle} value={form.agency} onChange={e => set("agency", e.target.value)}>
              {agencyOptions.map(a => <option key={a} value={a}>{a}</option>)}
            </select>
          </MField>
          <MField label={isRtl ? "شهادة SSL" : "SSL Certificate"} half>
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginTop: 4 }}>
              <button type="button" onClick={() => set("ssl", !form.ssl)}
                style={{
                  width: 48, height: 26, borderRadius: 999, border: "none", cursor: "pointer",
                  background: form.ssl ? "#0f9f61" : "var(--border)",
                  position: "relative", transition: "background 0.2s",
                }}>
                <span style={{
                  position: "absolute", top: 3, insetInlineStart: form.ssl ? "calc(100% - 22px)" : 3,
                  width: 20, height: 20, borderRadius: "50%", background: "white",
                  transition: "inset-inline-start 0.2s", boxShadow: "0 2px 4px rgba(0,0,0,0.2)",
                }} />
              </button>
              <span style={{ fontSize: 13, fontWeight: 700, color: form.ssl ? "#0f9f61" : "var(--muted-foreground)" }}>
                {form.ssl ? (isRtl ? "مفعّل" : "Enabled") : (isRtl ? "معطّل" : "Disabled")}
              </span>
            </div>
          </MField>
        </div>

        <div style={{ marginTop: 20, padding: "16px 18px", borderRadius: 14, background: "rgba(20,86,204,0.07)", border: "1px solid rgba(20,86,204,0.15)" }}>
          <div style={{ fontSize: 13, fontWeight: 700, color: "#1456cc", marginBottom: 8 }}>
            {isRtl ? "إعدادات DNS المطلوبة" : "Required DNS Settings"}
          </div>
          <div style={{ display: "grid", gap: 6 }}>
            {[{ type: "A", name: "@", value: "103.21.5.10" }, { type: "CNAME", name: "www", value: "portal.saasbot.io" }].map(r => (
              <div key={r.type} style={{ display: "flex", gap: 12, fontSize: 12, fontFamily: "monospace", color: "var(--muted-foreground)", padding: "6px 10px", background: "var(--surface)", borderRadius: 8 }}>
                <span style={{ color: "#1456cc", fontWeight: 800, minWidth: 50 }}>{r.type}</span>
                <span style={{ minWidth: 40 }}>{r.name}</span>
                <span>{r.value}</span>
              </div>
            ))}
          </div>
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
          <div className="table-wrap">
            <table className="data-table">
              <thead><tr>
                <th>{isRtl ? "النطاق" : "Domain"}</th>
                <th>{isRtl ? "الوكالة" : "Agency"}</th>
                <th>SSL</th>
                <th>{isRtl ? "تاريخ الإضافة" : "Added"}</th>
                <th>{isRtl ? "الانتهاء" : "Expiry"}</th>
                <th>{isRtl ? "الحالة" : "Status"}</th>
                <th>{isRtl ? "إجراء" : "Action"}</th>
              </tr></thead>
              <tbody>
                {domains.map(d => {
                  const s = statusCfg[d.status];
                  return (
                    <tr key={d.domain}>
                      <td style={{ fontFamily: "monospace", fontSize: 13, fontWeight: 600 }}>{d.domain}</td>
                      <td>{isRtl ? d.agency : d.agencyEn}</td>
                      <td><span style={{ fontSize: 13, color: d.ssl ? "#0f9f61" : "#d23b3b", fontWeight: 700 }}>{d.ssl ? "✓ SSL" : "✗ None"}</span></td>
                      <td className="muted" style={{ fontSize: 13 }}>{isRtl ? d.added : d.addedEn}</td>
                      <td className="muted" style={{ fontSize: 13, color: d.status === "expired" ? "#d23b3b" : undefined }}>{isRtl ? d.expiry : d.expiryEn}</td>
                      <td><span className="badge" style={{ background: s.bg, color: s.color, fontSize: 12 }}>{isRtl ? s.labelAr : s.label}</span></td>
                      <td style={{ display: "flex", gap: 6 }}>
                        {d.status === "pending" && (
                          <button className="button-primary" style={{ padding: "6px 12px", fontSize: 12, background: "#0f9f61" }}>{isRtl ? "تحقق" : "Verify"}</button>
                        )}
                        <button className="button-secondary" style={{ padding: "6px 12px", fontSize: 12 }}>{isRtl ? "إدارة" : "Manage"}</button>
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
