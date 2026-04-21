"use client";

import { AdminShell } from "@/components/admin-shell";
import { AppIcon } from "@/components/icons";
import { useLanguage } from "@/components/language-provider";

const agencyEmails = [
  { agency: "وكالة النخبة",  agencyEn: "Elite Agency",    owner: "فيصل العمري",   ownerEn: "Faisal Al-Omari",   email: "admin@elitetravel.sa",    plan: "Enterprise", staff: 8,  storage: "8.4 GB",  quota: 84, status: "active" },
  { agency: "رحلات الأفق",   agencyEn: "Horizon Travels", owner: "هنوف الغامدي",  ownerEn: "Hanouf Al-Ghamdi",  email: "admin@horizontravel.sa",  plan: "Growth",     staff: 5,  storage: "4.1 GB",  quota: 41, status: "active" },
  { agency: "ساعات السفر",   agencyEn: "Travel Hours",    owner: "عمر الزهراني",  ownerEn: "Omar Al-Zahrani",   email: "admin@travelhours.sa",    plan: "Starter",    staff: 3,  storage: "1.9 GB",  quota: 63, status: "active" },
  { agency: "درب المسافر",   agencyEn: "Traveler's Path", owner: "لمياء القحطاني",ownerEn: "Lamia Al-Qahtani",  email: "admin@wanderpath.sa",     plan: "Growth",     staff: 6,  storage: "5.8 GB",  quota: 58, status: "active" },
  { agency: "نجوم الرحلات",  agencyEn: "Star Trips",      owner: "بدر المطيري",   ownerEn: "Badr Al-Mutairi",   email: "admin@startrips.sa",      plan: "Starter",    staff: 2,  storage: "0.7 GB",  quota: 23, status: "suspended" },
  { agency: "تجارب العالم",  agencyEn: "World Exp.",       owner: "دلال الحربي",   ownerEn: "Dalal Al-Harbi",    email: "admin@worldexp.sa",       plan: "Enterprise", staff: 12, storage: "11.2 GB", quota: 93, status: "active" },
];

function QuotaBar({ value }: { value: number }) {
  const color = value >= 90 ? "#d23b3b" : value >= 60 ? "#c05a12" : "#7c3aed";
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 8, minWidth: 120 }}>
      <div style={{ flex: 1, height: 6, borderRadius: 999, background: "var(--surface-soft)" }}>
        <div style={{ height: "100%", width: `${value}%`, background: color, borderRadius: 999 }} />
      </div>
      <span style={{ fontSize: 11, fontWeight: 700, color }}>{value}%</span>
    </div>
  );
}

const planColors: Record<string, string> = { Enterprise: "#7c3aed", Growth: "#1456cc", Starter: "#0f9f61" };

export default function AgencyEmailPage() {
  const { dir } = useLanguage();
  const isRtl = dir === "rtl";

  return (
    <AdminShell
      title={isRtl ? "بريد الوكالات" : "Agency Email Admin"}
      subtitle={isRtl ? "إدارة حسابات البريد الإلكتروني الخاصة بالوكالات" : "Manage email accounts for agency administrators"}
    >
      <div className="section-grid">
        <div className="panel" style={{ padding: 0, overflow: "hidden" }}>
          <div style={{ padding: "20px 24px", borderBottom: "1px solid var(--border)", display: "flex", gap: 12, alignItems: "center" }}>
            <div className="pill-input" style={{ flex: 1 }}>
              <AppIcon name="search" size={15} />
              <input placeholder={isRtl ? "بحث..." : "Search..."} style={{ fontSize: 13 }} />
            </div>
          </div>
          <div className="table-wrap">
            <table className="data-table">
              <thead><tr>
                <th>{isRtl ? "الوكالة" : "Agency"}</th>
                <th>{isRtl ? "المسؤول" : "Owner"}</th>
                <th>{isRtl ? "البريد" : "Email"}</th>
                <th>{isRtl ? "الباقة" : "Plan"}</th>
                <th>{isRtl ? "الموظفون" : "Staff"}</th>
                <th>{isRtl ? "التخزين" : "Storage"}</th>
                <th>{isRtl ? "الحالة" : "Status"}</th>
                <th>{isRtl ? "إجراء" : "Action"}</th>
              </tr></thead>
              <tbody>
                {agencyEmails.map(a => (
                  <tr key={a.email}>
                    <td style={{ fontWeight: 700 }}>{isRtl ? a.agency : a.agencyEn}</td>
                    <td className="muted" style={{ fontSize: 13 }}>{isRtl ? a.owner : a.ownerEn}</td>
                    <td style={{ fontFamily: "monospace", fontSize: 12, color: "var(--muted-foreground)" }}>{a.email}</td>
                    <td><span className="badge" style={{ background: `${planColors[a.plan]}18`, color: planColors[a.plan], fontSize: 12 }}>{a.plan}</span></td>
                    <td style={{ fontWeight: 600, textAlign: "center" }}>{a.staff}</td>
                    <td style={{ minWidth: 160 }}><QuotaBar value={a.quota} /></td>
                    <td><span className="badge" style={{ background: a.status === "active" ? "rgba(15,159,97,0.1)" : "rgba(210,59,59,0.1)", color: a.status === "active" ? "#0f9f61" : "#d23b3b", fontSize: 12 }}>{isRtl ? (a.status === "active" ? "نشط" : "موقوف") : (a.status === "active" ? "Active" : "Suspended")}</span></td>
                    <td><button className="button-secondary" style={{ padding: "6px 12px", fontSize: 12 }}>{isRtl ? "إدارة" : "Manage"}</button></td>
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
