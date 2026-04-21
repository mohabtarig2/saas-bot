"use client";

import { AdminShell } from "@/components/admin-shell";
import { AppIcon } from "@/components/icons";
import { useLanguage } from "@/components/language-provider";

const usageData = [
  { agency: "وكالة النخبة",  agencyEn: "Elite Agency",    msgs: 8420, api: 42100, storage: "2.4 GB", quota: 84, lastActive: "الآن",          lastActiveEn: "Just now"    },
  { agency: "رحلات الأفق",   agencyEn: "Horizon Travels", msgs: 6210, api: 31050, storage: "1.8 GB", quota: 62, lastActive: "منذ دقيقتين",   lastActiveEn: "2 mins ago"  },
  { agency: "ساعات السفر",   agencyEn: "Travel Hours",    msgs: 3840, api: 19200, storage: "0.9 GB", quota: 38, lastActive: "منذ 15 دقيقة", lastActiveEn: "15 mins ago" },
  { agency: "درب المسافر",   agencyEn: "Traveler's Path", msgs: 9100, api: 45500, storage: "3.1 GB", quota: 91, lastActive: "منذ 5 دقائق",  lastActiveEn: "5 mins ago"  },
  { agency: "جولات الربوع",  agencyEn: "Al-Rabwa Tours",  msgs: 2200, api: 11000, storage: "0.6 GB", quota: 22, lastActive: "منذ ساعة",      lastActiveEn: "1 hour ago"  },
  { agency: "نجوم الرحلات",  agencyEn: "Star Trips",      msgs: 5500, api: 27500, storage: "1.5 GB", quota: 55, lastActive: "منذ 30 دقيقة", lastActiveEn: "30 mins ago" },
  { agency: "تجارب العالم",  agencyEn: "World Exp.",       msgs: 7800, api: 39000, storage: "2.2 GB", quota: 78, lastActive: "منذ 3 دقائق",  lastActiveEn: "3 mins ago"  },
  { agency: "وكالة الواجهة", agencyEn: "Facade Agency",   msgs: 1200, api: 6000,  storage: "0.3 GB", quota: 12, lastActive: "أمس",           lastActiveEn: "Yesterday"   },
];

function QuotaBar({ value }: { value: number }) {
  const color = value >= 90 ? "#d23b3b" : value >= 70 ? "#c05a12" : "#0f9f61";
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
      <div style={{ flex: 1, height: 6, borderRadius: 999, background: "var(--surface-soft)", overflow: "hidden" }}>
        <div style={{ height: "100%", width: `${value}%`, background: color, borderRadius: 999 }} />
      </div>
      <span style={{ fontSize: 12, fontWeight: 700, color, minWidth: 32 }}>{value}%</span>
    </div>
  );
}

export default function UsagePage() {
  const { dir } = useLanguage();
  const isRtl = dir === "rtl";

  const totalMsgs    = usageData.reduce((s, d) => s + d.msgs, 0);
  const totalApi     = usageData.reduce((s, d) => s + d.api, 0);
  const highQuota    = usageData.filter(d => d.quota >= 80).length;

  const kpis = [
    { label: isRtl ? "رسائل اليوم"      : "Messages Today",   value: totalMsgs.toLocaleString(), icon: "message-circle" as const, color: "#7c3aed" },
    { label: isRtl ? "طلبات API (24 س)" : "API Calls (24h)",  value: totalApi.toLocaleString(),  icon: "zap"            as const, color: "#1456cc" },
    { label: isRtl ? "وكالات فوق 80%"  : "Agencies >80% Quota", value: String(highQuota),        icon: "alert-triangle" as const, color: "#d23b3b" },
    { label: isRtl ? "وكالات نشطة"     : "Active Agencies",   value: String(usageData.length),   icon: "activity"       as const, color: "#0f9f61" },
  ];

  return (
    <AdminShell
      title={isRtl ? "سجل استهلاك الموارد" : "Resource Usage Logs"}
      subtitle={isRtl ? "مراقبة استهلاك الموارد لكل وكالة في الوقت الفعلي" : "Monitor real-time resource consumption per agency"}
      actions={
        <button className="button-secondary" style={{ fontSize: 13, padding: "10px 16px" }}>
          <AppIcon name="download" size={15} />
          {isRtl ? "تصدير CSV" : "Export CSV"}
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
              <div style={{ fontSize: 24, fontWeight: 800 }}>{k.value}</div>
            </div>
          ))}
        </div>

        <div className="panel" style={{ padding: 0, overflow: "hidden" }}>
          <div className="table-wrap">
            <table className="data-table">
              <thead><tr>
                <th>{isRtl ? "الوكالة" : "Agency"}</th>
                <th>{isRtl ? "رسائل اليوم" : "Msgs Today"}</th>
                <th>{isRtl ? "طلبات API" : "API Calls"}</th>
                <th>{isRtl ? "التخزين" : "Storage"}</th>
                <th style={{ minWidth: 160 }}>{isRtl ? "استهلاك الحصة" : "Quota Usage"}</th>
                <th>{isRtl ? "آخر نشاط" : "Last Active"}</th>
              </tr></thead>
              <tbody>
                {usageData.map(d => (
                  <tr key={d.agency}>
                    <td style={{ fontWeight: 600 }}>{isRtl ? d.agency : d.agencyEn}</td>
                    <td style={{ fontWeight: 600 }}>{d.msgs.toLocaleString()}</td>
                    <td className="muted" style={{ fontSize: 13 }}>{d.api.toLocaleString()}</td>
                    <td className="muted" style={{ fontSize: 13 }}>{d.storage}</td>
                    <td><QuotaBar value={d.quota} /></td>
                    <td className="muted" style={{ fontSize: 13 }}>{isRtl ? d.lastActive : d.lastActiveEn}</td>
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
