"use client";

import { AdminShell } from "@/components/admin-shell";
import { AppIcon } from "@/components/icons";
import { useLanguage } from "@/components/language-provider";

const services = [
  { name: "API Server",       nameAr: "خادم API",         status: "operational", ms: 42,  uptime: 99.98 },
  { name: "Database",         nameAr: "قاعدة البيانات",   status: "operational", ms: 8,   uptime: 99.99 },
  { name: "WhatsApp Gateway", nameAr: "بوابة واتساب",      status: "operational", ms: 124, uptime: 98.21 },
  { name: "Email Service",    nameAr: "خدمة البريد",       status: "operational", ms: 87,  uptime: 99.95 },
  { name: "n8n Workers",      nameAr: "عمال n8n",          status: "degraded",    ms: 380, uptime: 96.40 },
  { name: "Redis Cache",      nameAr: "ذاكرة التخزين",     status: "operational", ms: 3,   uptime: 99.99 },
  { name: "Storage (S3)",     nameAr: "التخزين",           status: "operational", ms: 55,  uptime: 100.0 },
  { name: "CDN",              nameAr: "شبكة التوزيع",      status: "operational", ms: 18,  uptime: 99.97 },
];

const incidents = [
  { date: "١٥ أبريل ٢٠٢٦", dateEn: "Apr 15, 2026", title: "تدهور أداء n8n Workers",    titleEn: "n8n Workers performance degradation", duration: "42 دقيقة", durationEn: "42 min", severity: "warning" },
  { date: "١٢ أبريل ٢٠٢٦", dateEn: "Apr 12, 2026", title: "انقطاع بوابة واتساب جزئي", titleEn: "Partial WhatsApp Gateway outage",      duration: "18 دقيقة", durationEn: "18 min", severity: "error"   },
  { date: "٨ أبريل ٢٠٢٦",  dateEn: "Apr 8, 2026",  title: "صيانة قاعدة البيانات",     titleEn: "Scheduled database maintenance",       duration: "35 دقيقة", durationEn: "35 min", severity: "info"    },
];

const metrics = [
  { label: "CPU",     labelAr: "المعالج",    value: 42,  color: "#0f9f61" },
  { label: "Memory",  labelAr: "الذاكرة",   value: 68,  color: "#1456cc" },
  { label: "Disk",    labelAr: "التخزين",   value: 31,  color: "#7c3aed" },
  { label: "Network", labelAr: "الشبكة",    value: 55,  color: "#c05a12" },
];

const statusCfg: Record<string, { color: string; bg: string; label: string; labelAr: string }> = {
  operational: { color: "#0f9f61", bg: "rgba(15,159,97,0.12)", label: "Operational", labelAr: "يعمل"     },
  degraded:    { color: "#c05a12", bg: "rgba(192,90,18,0.12)", label: "Degraded",    labelAr: "أداء ضعيف" },
  outage:      { color: "#d23b3b", bg: "rgba(210,59,59,0.12)", label: "Outage",      labelAr: "توقف"      },
};

export default function HealthPage() {
  const { dir } = useLanguage();
  const isRtl = dir === "rtl";

  const allOk = services.every(s => s.status === "operational");

  return (
    <AdminShell
      title={isRtl ? "نبض النظام" : "System Health"}
      subtitle={isRtl ? "مراقبة حالة جميع خدمات المنصة في الوقت الفعلي" : "Real-time monitoring of all platform services"}
    >
      <div className="section-grid">

        {/* Overall status */}
        <div style={{
          padding: "22px 28px", borderRadius: 20,
          background: allOk ? "rgba(15,159,97,0.08)" : "rgba(192,90,18,0.08)",
          border: `1.5px solid ${allOk ? "rgba(15,159,97,0.2)" : "rgba(192,90,18,0.2)"}`,
          display: "flex", alignItems: "center", gap: 16
        }}>
          <div style={{
            width: 48, height: 48, borderRadius: 14,
            background: allOk ? "linear-gradient(135deg,#0f9f61,#0a7a4a)" : "linear-gradient(135deg,#c05a12,#9a4710)",
            display: "grid", placeItems: "center", color: "white", flexShrink: 0
          }}>
            <AppIcon name={allOk ? "activity" : "alert-triangle"} size={22} />
          </div>
          <div>
            <div style={{ fontWeight: 800, fontSize: 18, color: allOk ? "#0f9f61" : "#c05a12" }}>
              {allOk
                ? (isRtl ? "جميع الأنظمة تعمل بشكل طبيعي" : "All Systems Operational")
                : (isRtl ? "بعض الأنظمة تعاني من مشاكل" : "Some Systems Experiencing Issues")}
            </div>
            <div className="muted" style={{ fontSize: 13, marginTop: 3 }}>
              {isRtl ? "آخر تحديث: منذ دقيقة" : "Last updated: 1 minute ago"}
            </div>
          </div>
          <div style={{ marginInlineStart: "auto", textAlign: "center" }}>
            <div style={{ fontSize: 26, fontWeight: 800, color: "#0f9f61" }}>99.94%</div>
            <div className="muted" style={{ fontSize: 12 }}>{isRtl ? "وقت التشغيل (30 يوم)" : "Uptime (30 days)"}</div>
          </div>
        </div>

        {/* Services grid */}
        <div className="grid-4" style={{ gridTemplateColumns: "repeat(4,minmax(0,1fr))" }}>
          {services.map(svc => {
            const cfg = statusCfg[svc.status];
            return (
              <div key={svc.name} className="panel" style={{ padding: 20 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
                  <div style={{ fontWeight: 700, fontSize: 14 }}>{isRtl ? svc.nameAr : svc.name}</div>
                  <span className="badge" style={{ background: cfg.bg, color: cfg.color, fontSize: 11, padding: "4px 10px" }}>
                    {isRtl ? cfg.labelAr : cfg.label}
                  </span>
                </div>
                <div style={{ fontSize: 24, fontWeight: 800, marginBottom: 4 }}>{svc.ms}<span style={{ fontSize: 13, fontWeight: 500, color: "var(--muted-foreground)", marginInlineStart: 4 }}>ms</span></div>
                <div style={{ fontSize: 12, color: "var(--muted-foreground)" }}>
                  {isRtl ? "وقت التشغيل: " : "Uptime: "}<strong style={{ color: svc.uptime >= 99 ? "#0f9f61" : "#c05a12" }}>{svc.uptime}%</strong>
                </div>
              </div>
            );
          })}
        </div>

        {/* Server metrics */}
        <div className="panel" style={{ padding: 28 }}>
          <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 20 }}>
            {isRtl ? "موارد الخادم" : "Server Resources"}
          </div>
          <div className="grid-4">
            {metrics.map(m => (
              <div key={m.label}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                  <span style={{ fontWeight: 600, fontSize: 14 }}>{isRtl ? m.labelAr : m.label}</span>
                  <span style={{ fontWeight: 800, color: m.color }}>{m.value}%</span>
                </div>
                <div style={{ height: 8, borderRadius: 999, background: "var(--surface-soft)", overflow: "hidden" }}>
                  <div style={{ height: "100%", width: `${m.value}%`, background: m.color, borderRadius: 999, transition: "width 0.6s ease" }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent incidents */}
        <div className="panel" style={{ padding: 28 }}>
          <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 20 }}>
            {isRtl ? "آخر الأحداث" : "Recent Incidents"}
          </div>
          <div style={{ display: "grid", gap: 14 }}>
            {incidents.map((inc, i) => {
              const col = inc.severity === "error" ? "#d23b3b" : inc.severity === "warning" ? "#c05a12" : "#1456cc";
              return (
                <div key={i} style={{ display: "flex", gap: 14, alignItems: "flex-start", padding: "16px 18px", borderRadius: 16, background: "var(--surface-soft)" }}>
                  <div style={{ width: 10, height: 10, borderRadius: "50%", background: col, marginTop: 5, flexShrink: 0 }} />
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 600, fontSize: 14 }}>{isRtl ? inc.title : inc.titleEn}</div>
                    <div className="muted" style={{ fontSize: 12, marginTop: 3 }}>
                      {isRtl ? inc.date : inc.dateEn} · {isRtl ? `المدة: ${inc.duration}` : `Duration: ${inc.durationEn}`}
                    </div>
                  </div>
                  <span className="badge" style={{ background: `${col}18`, color: col, fontSize: 11 }}>
                    {isRtl
                      ? (inc.severity === "error" ? "عطل" : inc.severity === "warning" ? "تحذير" : "معلومة")
                      : (inc.severity === "error" ? "Error"  : inc.severity === "warning" ? "Warning" : "Info")}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </AdminShell>
  );
}
