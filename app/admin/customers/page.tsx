"use client";

import { AdminShell } from "@/components/admin-shell";
import { AppIcon } from "@/components/icons";
import { useLanguage } from "@/components/language-provider";

const customers = [
  { name: "أحمد عبدالله",   nameEn: "Ahmed Abdullah",   phone: "+966501234567", agency: "وكالة النخبة",  agencyEn: "Elite Agency",    bookings: 12, spent: "48,500", last: "اليوم",       lastEn: "Today",       status: "vip"    },
  { name: "سارة الفارسي",   nameEn: "Sara Al-Farsi",    phone: "+966559876543", agency: "رحلات الأفق",   agencyEn: "Horizon Travels", bookings: 7,  spent: "32,200", last: "أمس",          lastEn: "Yesterday",   status: "active" },
  { name: "محمد الزهراني",  nameEn: "Mohammed Al-Z.",   phone: "+966543210987", agency: "ساعات السفر",   agencyEn: "Travel Hours",    bookings: 3,  spent: "9,400",  last: "منذ أسبوع",   lastEn: "1 week ago",  status: "active" },
  { name: "نورة العتيبي",   nameEn: "Noura Al-Otaibi",  phone: "+966566543210", agency: "درب المسافر",   agencyEn: "Traveler's Path", bookings: 18, spent: "87,000", last: "منذ يومين",   lastEn: "2 days ago",  status: "vip"    },
  { name: "خالد المطيري",   nameEn: "Khaled Al-Mutairi",phone: "+966501112233", agency: "نجوم الرحلات",  agencyEn: "Star Trips",      bookings: 2,  spent: "6,100",  last: "منذ شهر",     lastEn: "1 month ago", status: "inactive"},
  { name: "فاطمة الشهري",   nameEn: "Fatima Al-Shahri", phone: "+966533445566", agency: "تجارب العالم",  agencyEn: "World Exp.",       bookings: 9,  spent: "41,300", last: "اليوم",       lastEn: "Today",       status: "active" },
  { name: "بدر السبيعي",    nameEn: "Badr Al-Subaie",   phone: "+966577889900", agency: "وكالة النخبة",  agencyEn: "Elite Agency",    bookings: 5,  spent: "21,800", last: "منذ 3 أيام",  lastEn: "3 days ago",  status: "active" },
  { name: "لمياء القحطاني", nameEn: "Lamia Al-Qahtani", phone: "+966512340000", agency: "جولات الربوع",  agencyEn: "Al-Rabwa Tours",  bookings: 22, spent: "104,500",last: "أمس",          lastEn: "Yesterday",   status: "vip"    },
];

const statusCfg: Record<string, { bg: string; color: string; label: string; labelAr: string }> = {
  vip:      { bg: "rgba(124,58,237,0.1)", color: "#7c3aed", label: "VIP",      labelAr: "VIP"       },
  active:   { bg: "rgba(15,159,97,0.1)",  color: "#0f9f61", label: "Active",   labelAr: "نشط"       },
  inactive: { bg: "rgba(95,113,136,0.1)", color: "#5f7188", label: "Inactive", labelAr: "غير نشط"   },
};

export default function CustomersPage() {
  const { dir } = useLanguage();
  const isRtl = dir === "rtl";

  const vip      = customers.filter(c => c.status === "vip").length;
  const thisWeek = 14;
  const total    = customers.reduce((s, c) => s + Number(c.spent.replace(",", "")), 0);

  const kpis = [
    { label: isRtl ? "إجمالي العملاء"   : "Total Customers",  value: String(customers.length), icon: "users2"    as const, color: "#7c3aed" },
    { label: isRtl ? "نشطون هذا الشهر" : "Active This Month", value: "6",                      icon: "activity"  as const, color: "#0f9f61" },
    { label: isRtl ? "جدد هذا الأسبوع" : "New This Week",     value: String(thisWeek),          icon: "user-plus" as const, color: "#1456cc" },
    { label: isRtl ? "عملاء VIP"        : "VIP Clients",       value: String(vip),              icon: "star"      as const, color: "#c05a12" },
  ];

  return (
    <AdminShell
      title={isRtl ? "دليل عملاء الوكلاء" : "Agency Customers Directory"}
      subtitle={isRtl ? "قاعدة بيانات العملاء عبر جميع الوكالات" : "Customer database across all agencies"}
      actions={
        <button className="button-secondary" style={{ fontSize: 13, padding: "10px 16px" }}>
          <AppIcon name="download" size={15} />
          {isRtl ? "تصدير" : "Export"}
        </button>
      }
    >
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
          <div style={{ padding: "18px 24px", borderBottom: "1px solid var(--border)", display: "flex", gap: 12 }}>
            <div className="pill-input" style={{ flex: 1 }}>
              <AppIcon name="search" size={15} />
              <input placeholder={isRtl ? "بحث باسم العميل أو الهاتف..." : "Search by name or phone..."} style={{ fontSize: 13 }} />
            </div>
            <button className="button-secondary" style={{ padding: "10px 16px", fontSize: 13 }}>
              <AppIcon name="building" size={15} />
              {isRtl ? "كل الوكالات" : "All Agencies"}
            </button>
          </div>
          <div className="table-wrap">
            <table className="data-table">
              <thead><tr>
                <th>{isRtl ? "العميل" : "Customer"}</th>
                <th>{isRtl ? "الهاتف" : "Phone"}</th>
                <th>{isRtl ? "الوكالة" : "Agency"}</th>
                <th>{isRtl ? "الحجوزات" : "Bookings"}</th>
                <th>{isRtl ? "إجمالي الإنفاق" : "Total Spent"}</th>
                <th>{isRtl ? "آخر نشاط" : "Last Active"}</th>
                <th>{isRtl ? "الحالة" : "Status"}</th>
              </tr></thead>
              <tbody>
                {customers.map(c => {
                  const s = statusCfg[c.status];
                  return (
                    <tr key={c.phone}>
                      <td>
                        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                          <div style={{ width: 34, height: 34, borderRadius: 999, background: "linear-gradient(135deg,#7c3aed,#5b21b6)", color: "white", display: "grid", placeItems: "center", fontSize: 13, fontWeight: 700, flexShrink: 0 }}>
                            {(isRtl ? c.name : c.nameEn).charAt(0)}
                          </div>
                          <span style={{ fontWeight: 600 }}>{isRtl ? c.name : c.nameEn}</span>
                        </div>
                      </td>
                      <td dir="ltr" style={{ fontFamily: "monospace", fontSize: 13, color: "var(--muted-foreground)" }}>{c.phone}</td>
                      <td className="muted" style={{ fontSize: 13 }}>{isRtl ? c.agency : c.agencyEn}</td>
                      <td style={{ fontWeight: 700, textAlign: "center" }}>{c.bookings}</td>
                      <td style={{ fontWeight: 700, color: "#0f9f61" }}>{c.spent} ر.س</td>
                      <td className="muted" style={{ fontSize: 13 }}>{isRtl ? c.last : c.lastEn}</td>
                      <td><span className="badge" style={{ background: s.bg, color: s.color, fontSize: 12 }}>{isRtl ? s.labelAr : s.label}</span></td>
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
