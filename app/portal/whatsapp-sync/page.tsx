"use client";

import Link from "next/link";
import { AppShell } from "@/components/app-shell";
import { AppIcon } from "@/components/icons";
import { useLanguage } from "@/components/language-provider";
import { Button } from "@/components/ui/button";

const qrCells = [
  1, 1, 0, 1, 0, 1, 1,
  0, 1, 1, 0, 1, 0, 1,
  1, 0, 1, 1, 0, 1, 0,
  1, 1, 0, 1, 1, 0, 1,
  0, 1, 1, 0, 1, 1, 0,
  1, 0, 1, 1, 0, 1, 1,
  1, 1, 0, 1, 0, 1, 0
];

export default function WhatsAppSyncPage() {
  const { dir } = useLanguage();
  const isRtl = dir === "rtl";

  const copy = {
    title: isRtl ? "تزامن واتساب" : "WhatsApp Sync",
    subtitle: isRtl
      ? "أدر الربط، حالة الجلسة، واستقرار المزامنة من لوحة مخصصة وسريعة."
      : "Manage linking, session health, and sync stability from a dedicated control surface.",
    openSettings: isRtl ? "العودة إلى الإعدادات" : "Back to Settings",
    publish: isRtl ? "تطبيق التغييرات" : "Apply Changes",
    connection: isRtl ? "حالة الاتصال" : "Connection Status",
    connected: isRtl ? "متصل عبر الجوال الأساسي" : "Connected through primary device",
    connectedHint: isRtl ? "آخر مزامنة ناجحة قبل 18 ثانية" : "Last successful sync 18 seconds ago",
    reliability: isRtl ? "استقرار الجلسة" : "Session Reliability",
    reliabilityHint: isRtl ? "استقرار مرتفع مع إعادة اتصال تلقائية" : "High stability with automatic reconnect enabled",
    queue: isRtl ? "الرسائل في الانتظار" : "Queued Messages",
    queueHint: isRtl ? "سيتم إرسالها فور عودة الشبكة" : "Will flush as soon as connectivity is restored",
    qrTitle: isRtl ? "ربط جهاز جديد" : "Link a New Device",
    qrDesc: isRtl
      ? "امسح الرمز من واتساب على هاتفك لربط جلسة إضافية أو استبدال الجلسة الحالية."
      : "Scan the code from WhatsApp on your phone to attach an extra session or replace the current one.",
    refresh: isRtl ? "تحديث الرمز" : "Refresh QR Code",
    revoke: isRtl ? "إلغاء الجلسة الحالية" : "Revoke Current Session",
    devicesTitle: isRtl ? "الأجهزة المتصلة" : "Connected Devices",
    devicesDesc: isRtl ? "مراقبة الأجهزة والجلسات التي ترسل وتستقبل الرسائل." : "Monitor devices and sessions that send and receive messages.",
    healthTitle: isRtl ? "سلامة التزامن" : "Sync Health",
    healthDesc: isRtl ? "مؤشرات مباشرة لحركة الرسائل والويب هوك والتحقق." : "Live indicators for messages, webhooks, and verification.",
    eventsTitle: isRtl ? "سجل الأحداث" : "Event Timeline",
    eventsDesc: isRtl ? "آخر عمليات الربط، التحديث، وإعادة الاتصال." : "Recent linking, refresh, and reconnect operations."
  };

  const metrics = [
    {
      label: copy.connection,
      value: isRtl ? "نشط" : "Active",
      hint: copy.connectedHint,
      tone: "var(--secondary)",
      soft: "var(--secondary-soft)"
    },
    {
      label: copy.reliability,
      value: "99.2%",
      hint: copy.reliabilityHint,
      tone: "var(--primary)",
      soft: "rgba(20, 86, 204, 0.08)"
    },
    {
      label: copy.queue,
      value: "14",
      hint: copy.queueHint,
      tone: "var(--warning)",
      soft: "var(--warning-soft)"
    }
  ];

  const devices = [
    {
      name: isRtl ? "جهاز المكتب الرئيسي" : "Primary Office Device",
      meta: isRtl ? "ويندوز • الرياض" : "Windows • Riyadh",
      badge: isRtl ? "رئيسي" : "Primary",
      status: isRtl ? "متصل الآن" : "Online now"
    },
    {
      name: isRtl ? "لوحة المتابعة" : "Ops Dashboard Session",
      meta: isRtl ? "جلسة ويب • Chrome" : "Web session • Chrome",
      badge: isRtl ? "مراقبة" : "Monitoring",
      status: isRtl ? "آخر نشاط قبل 3 دقائق" : "Last active 3 min ago"
    },
    {
      name: isRtl ? "جهاز النسخ الاحتياطي" : "Backup Phone Bridge",
      meta: isRtl ? "Android • جدة" : "Android • Jeddah",
      badge: isRtl ? "احتياطي" : "Backup",
      status: isRtl ? "جاهز للاستلام" : "Ready for failover"
    }
  ];

  const healthChecks = [
    {
      label: isRtl ? "Webhook التسليم" : "Delivery Webhook",
      detail: isRtl ? "وصلت آخر 128/128 إشعارًا" : "Last 128/128 events received",
      progress: 100
    },
    {
      label: isRtl ? "مزامنة جهات الاتصال" : "Contact Sync",
      detail: isRtl ? "آخر تحديث قبل 4 دقائق" : "Last refresh 4 minutes ago",
      progress: 88
    },
    {
      label: isRtl ? "التقاط الرسائل الواردة" : "Inbound Capture",
      detail: isRtl ? "لا توجد رسائل مفقودة اليوم" : "No missed inbound messages today",
      progress: 96
    }
  ];

  const events = [
    {
      title: isRtl ? "نجاح إعادة الاتصال" : "Reconnect succeeded",
      time: isRtl ? "قبل 18 ثانية" : "18 seconds ago",
      detail: isRtl ? "تمت استعادة الجلسة تلقائيًا بعد تبديل الشبكة." : "Session recovered automatically after network handoff.",
      tone: "var(--secondary)"
    },
    {
      title: isRtl ? "تحديث رمز الربط" : "QR token refreshed",
      time: isRtl ? "قبل 6 دقائق" : "6 minutes ago",
      detail: isRtl ? "تم إصدار رمز جديد للجهاز الاحتياطي." : "A fresh token was generated for the backup device.",
      tone: "var(--primary)"
    },
    {
      title: isRtl ? "تحذير تأخير بسيط" : "Minor queue delay",
      time: isRtl ? "قبل 21 دقيقة" : "21 minutes ago",
      detail: isRtl ? "تأخر 14 رسالة لمدة أقل من دقيقة ثم أُرسلت بنجاح." : "14 messages queued for under a minute before delivery resumed.",
      tone: "var(--warning)"
    }
  ];

  return (
    <AppShell
      title={copy.title}
      subtitle={copy.subtitle}
      actions={
        <>
          <Link className="button-secondary" href="/settings">
            <AppIcon name="settings" size={16} />
            {copy.openSettings}
          </Link>
          <button className="button-primary" type="button">
            <AppIcon name="sparkles" size={16} />
            {copy.publish}
          </button>
        </>
      }
    >
      <div className="section-grid">
        <section className="grid-3">
          {metrics.map((metric) => (
            <article
              key={metric.label}
              className="panel"
              style={{ padding: 24, background: metric.soft }}
            >
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16 }}>
                <div>
                  <p className="muted" style={{ margin: 0, fontSize: 12, textTransform: "uppercase", letterSpacing: "0.08em" }}>
                    {metric.label}
                  </p>
                  <h3 style={{ margin: "10px 0 6px", fontSize: 28, fontFamily: "var(--font-headline)" }}>
                    {metric.value}
                  </h3>
                  <p className="muted" style={{ margin: 0, fontSize: 13 }}>{metric.hint}</p>
                </div>
                <div
                  style={{
                    width: 54,
                    height: 54,
                    borderRadius: 18,
                    background: "rgba(255,255,255,0.8)",
                    display: "grid",
                    placeItems: "center",
                    color: metric.tone,
                    boxShadow: "0 12px 24px rgba(18, 32, 51, 0.08)"
                  }}
                >
                  <AppIcon name="message-circle" size={24} />
                </div>
              </div>
            </article>
          ))}
        </section>

        <section className="grid-2-1" style={{ alignItems: "start" }}>
          <article className="panel" style={{ padding: 28 }}>
            <div style={{ display: "flex", justifyContent: "space-between", gap: 20, alignItems: "start", marginBottom: 22 }}>
              <div>
                <span className="badge" style={{ background: "var(--secondary-soft)", color: "var(--secondary)" }}>
                  <AppIcon name="phone-call" size={14} />
                  {copy.connected}
                </span>
                <h2 style={{ margin: "16px 0 8px", fontSize: 28, fontFamily: "var(--font-headline)" }}>{copy.qrTitle}</h2>
                <p className="muted" style={{ margin: 0, maxWidth: 560, lineHeight: 1.7 }}>{copy.qrDesc}</p>
              </div>
              <div
                style={{
                  padding: "10px 14px",
                  borderRadius: 999,
                  background: "rgba(20,86,204,0.08)",
                  color: "var(--primary)",
                  fontWeight: 700,
                  fontSize: 13,
                  whiteSpace: "nowrap"
                }}
              >
                {isRtl ? "جلسة مستقرة" : "Stable Session"}
              </div>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "minmax(240px, 300px) minmax(0, 1fr)",
                gap: 24,
                alignItems: "center"
              }}
            >
              <div
                style={{
                  background: "linear-gradient(180deg, rgba(20,86,204,0.05), rgba(20,86,204,0.01))",
                  border: "1px solid var(--border)",
                  borderRadius: 28,
                  padding: 22
                }}
              >
                <div
                  style={{
                    aspectRatio: "1 / 1",
                    background: "white",
                    borderRadius: 24,
                    border: "2px dashed rgba(18, 32, 51, 0.1)",
                    padding: 16,
                    display: "grid",
                    gridTemplateColumns: "repeat(7, 1fr)",
                    gap: 6,
                    boxShadow: "inset 0 1px 0 rgba(255,255,255,0.8)"
                  }}
                >
                  {qrCells.map((filled, index) => (
                    <span
                      key={index}
                      style={{
                        display: "block",
                        borderRadius: 4,
                        background: filled ? "var(--text)" : "rgba(18, 32, 51, 0.06)"
                      }}
                    />
                  ))}
                </div>
                <p style={{ margin: "16px 0 0", textAlign: "center", fontSize: 12, color: "var(--muted)" }}>
                  {isRtl ? "الرمز صالح لمدة 00:46 ثانية" : "Token remains valid for 00:46"}
                </p>
              </div>

              <div className="section-grid" style={{ gap: 16 }}>
                <div className="panel" style={{ padding: 20 }}>
                  <h3 style={{ margin: 0, fontSize: 16 }}>{copy.devicesTitle}</h3>
                  <p className="muted" style={{ margin: "8px 0 0", fontSize: 13 }}>{copy.devicesDesc}</p>
                </div>

                {devices.map((device) => (
                  <article
                    key={device.name}
                    style={{
                      border: "1px solid var(--border)",
                      borderRadius: 22,
                      padding: 18,
                      background: "rgba(255,255,255,0.9)"
                    }}
                  >
                    <div style={{ display: "flex", justifyContent: "space-between", gap: 16, alignItems: "start" }}>
                      <div>
                        <h4 style={{ margin: 0, fontSize: 15 }}>{device.name}</h4>
                        <p className="muted" style={{ margin: "6px 0 10px", fontSize: 13 }}>{device.meta}</p>
                        <span className="badge" style={{ background: "var(--surface-soft)", color: "var(--text)" }}>
                          {device.badge}
                        </span>
                      </div>
                      <span style={{ color: "var(--secondary)", fontWeight: 700, fontSize: 13 }}>{device.status}</span>
                    </div>
                  </article>
                ))}

                <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                  <button className="button-primary" type="button">
                    <AppIcon name="message-square" size={16} />
                    {copy.refresh}
                  </button>
                  <button className="button-secondary" type="button" style={{ color: "var(--danger)" }}>
                    <AppIcon name="history" size={16} />
                    {copy.revoke}
                  </button>
                </div>
              </div>
            </div>
          </article>

          <div className="section-grid">
            <article className="panel hero-card" style={{ padding: 24 }}>
              <span className="badge" style={{ background: "rgba(255,255,255,0.14)", color: "white" }}>
                <AppIcon name="sparkles" size={14} />
                {copy.healthTitle}
              </span>
              <h3 style={{ margin: "16px 0 10px", fontSize: 26, fontFamily: "var(--font-headline)" }}>
                {isRtl ? "كل المسارات الحيوية تعمل" : "All critical paths are healthy"}
              </h3>
              <p style={{ margin: 0, lineHeight: 1.7, color: "rgba(255,255,255,0.78)" }}>{copy.healthDesc}</p>
            </article>

            <article className="panel" style={{ padding: 22 }}>
              {healthChecks.map((item) => (
                <div key={item.label} style={{ marginBottom: 18 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: 12, marginBottom: 8 }}>
                    <strong style={{ fontSize: 14 }}>{item.label}</strong>
                    <span className="muted" style={{ fontSize: 13 }}>{item.progress}%</span>
                  </div>
                  <div className="metric-bar">
                    <span style={{ width: `${item.progress}%` }} />
                  </div>
                  <p className="muted" style={{ margin: "8px 0 0", fontSize: 12 }}>{item.detail}</p>
                </div>
              ))}
            </article>
          </div>
        </section>

        <section className="panel" style={{ padding: 28 }}>
          <div style={{ display: "flex", justifyContent: "space-between", gap: 16, alignItems: "end", marginBottom: 20 }}>
            <div>
              <h2 style={{ margin: 0, fontSize: 22, fontFamily: "var(--font-headline)" }}>{copy.eventsTitle}</h2>
              <p className="muted" style={{ margin: "8px 0 0" }}>{copy.eventsDesc}</p>
            </div>
            <Link href="/inbox" className="button-secondary">
              <AppIcon name="inbox-msg" size={16} />
              {isRtl ? "فتح المحادثات" : "Open Inbox"}
            </Link>
          </div>

          <div className="grid-3">
            {events.map((event) => (
              <article
                key={event.title}
                style={{
                  borderRadius: 24,
                  padding: 22,
                  border: "1px solid var(--border)",
                  background: "rgba(255,255,255,0.82)"
                }}
              >
                <div style={{ width: 12, height: 12, borderRadius: 999, background: event.tone, marginBottom: 16 }} />
                <h3 style={{ margin: 0, fontSize: 16 }}>{event.title}</h3>
                <p className="muted" style={{ margin: "8px 0 12px", fontSize: 13 }}>{event.time}</p>
                <p style={{ margin: 0, fontSize: 14, lineHeight: 1.7 }}>{event.detail}</p>
              </article>
            ))}
          </div>
        </section>
      </div>
    </AppShell>
  );
}
