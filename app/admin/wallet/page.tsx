"use client";

import { AdminShell } from "@/components/admin-shell";
import { AppIcon } from "@/components/icons";
import { useLanguage } from "@/components/language-provider";

const wallets = [
  { agency: "وكالة النخبة",    agencyEn: "Elite Agency",    balance: 48200, lastTopup: "٢ أبريل ٢٠٢٦",   lastTopupEn: "Apr 2, 2026",  pending: 12000 },
  { agency: "رحلات الأفق",     agencyEn: "Horizon Travels", balance: 92800, lastTopup: "١٠ أبريل ٢٠٢٦",  lastTopupEn: "Apr 10, 2026", pending: 0     },
  { agency: "ساعات السفر",     agencyEn: "Travel Hours",   balance: 6400,  lastTopup: "١٥ مارس ٢٠٢٦",   lastTopupEn: "Mar 15, 2026", pending: 6400  },
  { agency: "جولات الربوع",    agencyEn: "Al-Rabwa Tours", balance: 31500, lastTopup: "٨ أبريل ٢٠٢٦",   lastTopupEn: "Apr 8, 2026",  pending: 5000  },
  { agency: "درب المسافر",     agencyEn: "Traveler's Path", balance: 18700, lastTopup: "١٤ أبريل ٢٠٢٦",  lastTopupEn: "Apr 14, 2026", pending: 0     },
  { agency: "نجوم الرحلات",    agencyEn: "Star Trips",     balance: 74300, lastTopup: "١١ أبريل ٢٠٢٦",  lastTopupEn: "Apr 11, 2026", pending: 18900 },
];

export default function WalletPage() {
  const { dir } = useLanguage();
  const isRtl = dir === "rtl";

  const totalBalance   = wallets.reduce((s, w) => s + w.balance, 0);
  const totalPending   = wallets.reduce((s, w) => s + w.pending, 0);

  const kpis = [
    { label: isRtl ? "إجمالي المحافظ"        : "Total Wallets",       value: String(wallets.length), icon: "wallet"       as const, color: "#7c3aed" },
    { label: isRtl ? "إجمالي الأرصدة"        : "Total Balance",       value: `SAR ${totalBalance.toLocaleString()}`,  icon: "dollar"       as const, color: "#0f9f61" },
    { label: isRtl ? "سحوبات معلقة"          : "Pending Withdrawals", value: `SAR ${totalPending.toLocaleString()}`,  icon: "clock"        as const, color: "#c05a12" },
    { label: isRtl ? "سحوبات هذا الشهر"      : "This Month",          value: "SAR 42,800",           icon: "trending-up"  as const, color: "#1456cc" },
  ];

  return (
    <AdminShell
      title={isRtl ? "محافظ الوكالات" : "Agency Wallets"}
      subtitle={isRtl ? "إدارة أرصدة ومعاملات محافظ الوكالات" : "Manage agency wallet balances and transactions"}
    >
      <div className="section-grid">
        <div className="grid-4">
          {kpis.map(k => (
            <div key={k.label} className="stat-card" style={{ position: "relative", overflow: "hidden" }}>
              <div style={{ position: "absolute", top: 0, insetInlineEnd: 0, width: 70, height: 70, background: `${k.color}15`, borderRadius: isRtl ? "0 24px 0 70px" : "24px 0 70px 0" }} />
              <div style={{ width: 40, height: 40, borderRadius: 12, background: k.color, display: "grid", placeItems: "center", color: "white", marginBottom: 14 }}>
                <AppIcon name={k.icon} size={18} />
              </div>
              <div className="muted" style={{ fontSize: 13, marginBottom: 4 }}>{k.label}</div>
              <div style={{ fontSize: k.value.length > 10 ? 18 : 26, fontWeight: 800 }}>{k.value}</div>
            </div>
          ))}
        </div>

        <div className="panel" style={{ padding: 0, overflow: "hidden" }}>
          <div style={{ padding: "20px 24px", borderBottom: "1px solid var(--border)" }}>
            <span style={{ fontWeight: 700, fontSize: 15 }}>{isRtl ? "تفاصيل المحافظ" : "Wallet Details"}</span>
          </div>
          <div className="table-wrap">
            <table className="data-table">
              <thead><tr>
                <th>{isRtl ? "الوكالة" : "Agency"}</th>
                <th>{isRtl ? "الرصيد" : "Balance"}</th>
                <th>{isRtl ? "آخر شحن" : "Last Top-up"}</th>
                <th>{isRtl ? "سحب معلق" : "Pending"}</th>
                <th>{isRtl ? "إجراء" : "Action"}</th>
              </tr></thead>
              <tbody>
                {wallets.map(w => (
                  <tr key={w.agency}>
                    <td style={{ fontWeight: 600 }}>{isRtl ? w.agency : w.agencyEn}</td>
                    <td style={{ fontWeight: 700, color: "#0f9f61" }}>SAR {w.balance.toLocaleString()}</td>
                    <td className="muted" style={{ fontSize: 13 }}>{isRtl ? w.lastTopup : w.lastTopupEn}</td>
                    <td>
                      {w.pending > 0
                        ? <span style={{ fontWeight: 700, color: "#c05a12" }}>SAR {w.pending.toLocaleString()}</span>
                        : <span className="muted">—</span>}
                    </td>
                    <td style={{ display: "flex", gap: 6 }}>
                      <button className="button-primary" style={{ padding: "6px 12px", fontSize: 12, background: "linear-gradient(135deg,#7c3aed,#5b21b6)" }}>
                        {isRtl ? "شحن" : "Top-up"}
                      </button>
                      {w.pending > 0 && (
                        <button className="button-secondary" style={{ padding: "6px 12px", fontSize: 12 }}>
                          {isRtl ? "قبول سحب" : "Approve"}
                        </button>
                      )}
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
