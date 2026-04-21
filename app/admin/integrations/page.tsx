"use client";

import { useState } from "react";
import { AdminShell } from "@/components/admin-shell";
import { AppIcon } from "@/components/icons";
import { useLanguage } from "@/components/language-provider";

const ACCENT = "#7c3aed";

type IntegrationStatus = "connected" | "disconnected";

interface Integration {
  key: string;
  emoji: string;
  nameAr: string;
  nameEn: string;
  descAr: string;
  descEn: string;
  status: IntegrationStatus;
  lastSyncAr: string;
  lastSyncEn: string;
  apiKeyField: string;
}

const integrations: Integration[] = [
  {
    key: "whatsapp",
    emoji: "💬",
    nameAr: "واتساب للأعمال",
    nameEn: "WhatsApp Business API",
    descAr: "إرسال واستقبال رسائل واتساب",
    descEn: "Send and receive WhatsApp messages",
    status: "connected",
    lastSyncAr: "منذ دقيقتين",
    lastSyncEn: "2 mins ago",
    apiKeyField: "WA_API_KEY",
  },
  {
    key: "stripe",
    emoji: "💳",
    nameAr: "Stripe للمدفوعات",
    nameEn: "Stripe Payments",
    descAr: "معالجة المدفوعات الإلكترونية",
    descEn: "Process online payments securely",
    status: "connected",
    lastSyncAr: "منذ 10 دقائق",
    lastSyncEn: "10 mins ago",
    apiKeyField: "STRIPE_SECRET_KEY",
  },
  {
    key: "sendgrid",
    emoji: "📧",
    nameAr: "SendGrid للبريد",
    nameEn: "SendGrid Email",
    descAr: "إرسال البريد الإلكتروني الجماعي",
    descEn: "Send transactional & bulk email",
    status: "connected",
    lastSyncAr: "منذ ساعة",
    lastSyncEn: "1 hour ago",
    apiKeyField: "SENDGRID_API_KEY",
  },
  {
    key: "n8n",
    emoji: "⚙️",
    nameAr: "n8n للأتمتة",
    nameEn: "n8n Automation",
    descAr: "تشغيل مسارات الأتمتة",
    descEn: "Run automation workflows",
    status: "connected",
    lastSyncAr: "منذ 5 دقائق",
    lastSyncEn: "5 mins ago",
    apiKeyField: "N8N_API_KEY",
  },
  {
    key: "openai",
    emoji: "🤖",
    nameAr: "OpenAI GPT-4",
    nameEn: "OpenAI GPT-4",
    descAr: "توليد ردود ذكاء اصطناعي",
    descEn: "AI-powered conversation responses",
    status: "connected",
    lastSyncAr: "منذ 30 دقيقة",
    lastSyncEn: "30 mins ago",
    apiKeyField: "OPENAI_API_KEY",
  },
  {
    key: "ga",
    emoji: "📊",
    nameAr: "Google Analytics",
    nameEn: "Google Analytics",
    descAr: "تتبع زيارات وسلوك المستخدمين",
    descEn: "Track visitors and user behaviour",
    status: "disconnected",
    lastSyncAr: "لم يتصل بعد",
    lastSyncEn: "Never synced",
    apiKeyField: "GA_MEASUREMENT_ID",
  },
];

export default function IntegrationsPage() {
  const { dir } = useLanguage();
  const isRtl = dir === "rtl";

  const [keys, setKeys] = useState<Record<string, string>>({
    WA_API_KEY: "EAABs••••••••••••••••••",
    STRIPE_SECRET_KEY: "sk_live_••••••••••••••",
    SENDGRID_API_KEY: "SG.••••••••••••••••••",
    N8N_API_KEY: "n8n_api_••••••••••••",
    OPENAI_API_KEY: "sk-proj-••••••••••••••",
    GA_MEASUREMENT_ID: "",
  });

  const [visible, setVisible] = useState<Record<string, boolean>>({});

  const toggleVisible = (field: string) =>
    setVisible((prev) => ({ ...prev, [field]: !prev[field] }));

  const connectedCount    = integrations.filter((i) => i.status === "connected").length;
  const disconnectedCount = integrations.filter((i) => i.status === "disconnected").length;

  return (
    <AdminShell
      title={isRtl ? "إعدادات التكاملات" : "Integration Settings"}
      subtitle={isRtl ? "ربط وإدارة الخدمات الخارجية" : "Connect and manage external services"}
      actions={
        <button
          className="button-primary"
          style={{ fontSize: 14, padding: "10px 18px", background: `linear-gradient(135deg,${ACCENT},#5b21b6)`, boxShadow: `0 12px 24px rgba(124,58,237,0.25)` }}
        >
          <AppIcon name="plus-circle" size={15} />
          {isRtl ? "إضافة تكامل" : "Add Integration"}
        </button>
      }
    >
      <div className="section-grid">

        {/* Summary strip */}
        <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
          {[
            { label: isRtl ? "إجمالي التكاملات" : "Total Integrations", value: integrations.length, color: ACCENT },
            { label: isRtl ? "متصل" : "Connected", value: connectedCount, color: "#0f9f61" },
            { label: isRtl ? "غير متصل" : "Disconnected", value: disconnectedCount, color: "#d23b3b" },
          ].map((s) => (
            <div key={s.label} style={{
              display: "flex", alignItems: "center", gap: 10,
              padding: "12px 20px", borderRadius: 16,
              border: "1px solid var(--border)", background: "var(--surface)",
            }}>
              <span style={{ width: 10, height: 10, borderRadius: "50%", background: s.color, flexShrink: 0 }} />
              <span className="muted" style={{ fontSize: 13 }}>{s.label}</span>
              <span style={{ fontWeight: 800, fontSize: 16 }}>{s.value}</span>
            </div>
          ))}
        </div>

        {/* Integration Cards Grid */}
        <div className="grid-3">
          {integrations.map((intg) => {
            const connected = intg.status === "connected";
            return (
              <div
                key={intg.key}
                className="panel"
                style={{ padding: 24, display: "flex", flexDirection: "column", gap: 16 }}
              >
                {/* Top row */}
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                  <div style={{
                    width: 52, height: 52, borderRadius: 16,
                    background: "var(--surface-soft)",
                    display: "grid", placeItems: "center", fontSize: 26,
                    border: "1px solid var(--border)",
                  }}>
                    {intg.emoji}
                  </div>
                  {/* Status dot */}
                  <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12, fontWeight: 700 }}>
                    <span style={{
                      width: 9, height: 9, borderRadius: "50%",
                      background: connected ? "#0f9f61" : "#d23b3b",
                      boxShadow: connected ? "0 0 0 3px rgba(15,159,97,0.18)" : "0 0 0 3px rgba(210,59,59,0.18)",
                    }} />
                    <span style={{ color: connected ? "#0f9f61" : "#d23b3b" }}>
                      {connected ? (isRtl ? "متصل" : "Connected") : (isRtl ? "غير متصل" : "Disconnected")}
                    </span>
                  </div>
                </div>

                {/* Name & desc */}
                <div>
                  <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 4 }}>
                    {isRtl ? intg.nameAr : intg.nameEn}
                  </div>
                  <div className="muted" style={{ fontSize: 13 }}>
                    {isRtl ? intg.descAr : intg.descEn}
                  </div>
                </div>

                {/* Last sync */}
                <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                  <AppIcon name="clock" size={13} />
                  <span className="muted" style={{ fontSize: 12 }}>
                    {isRtl ? "آخر مزامنة: " : "Last sync: "}
                    {isRtl ? intg.lastSyncAr : intg.lastSyncEn}
                  </span>
                </div>

                {/* Configure button */}
                <button
                  className="button-secondary"
                  style={{ fontSize: 13, padding: "9px 0", width: "100%", marginTop: "auto" }}
                >
                  <AppIcon name="settings" size={14} />
                  {isRtl ? "إعداد" : "Configure"}
                </button>
              </div>
            );
          })}
        </div>

        {/* API Keys Section */}
        <div className="panel" style={{ padding: 28 }}>
          <div style={{ marginBottom: 22 }}>
            <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 4 }}>
              {isRtl ? "مفاتيح API" : "API Keys"}
            </div>
            <div className="muted" style={{ fontSize: 13 }}>
              {isRtl ? "احتفظ بهذه المفاتيح آمنة ولا تشاركها." : "Keep these keys secure and never share them."}
            </div>
          </div>

          <div style={{ display: "grid", gap: 16 }}>
            {integrations.map((intg) => (
              <div key={intg.apiKeyField} style={{ display: "grid", gap: 8 }}>
                <label style={{ fontSize: 12, fontWeight: 800, color: "var(--muted-foreground)", textTransform: "uppercase", letterSpacing: "0.08em" }}>
                  {isRtl ? intg.nameAr : intg.nameEn} — {intg.apiKeyField}
                </label>
                <div className="pill-input" style={{ justifyContent: "space-between" }}>
                  <AppIcon name="key" size={15} />
                  <input
                    type={visible[intg.apiKeyField] ? "text" : "password"}
                    value={keys[intg.apiKeyField]}
                    onChange={(e) => setKeys((prev) => ({ ...prev, [intg.apiKeyField]: e.target.value }))}
                    placeholder={isRtl ? "أدخل المفتاح…" : "Enter key…"}
                    style={{ flex: 1, fontFamily: "monospace", fontSize: 13 }}
                  />
                  <button
                    onClick={() => toggleVisible(intg.apiKeyField)}
                    style={{
                      background: "none", border: "none", cursor: "pointer",
                      color: "var(--muted-foreground)", fontWeight: 700, fontSize: 12,
                      padding: "0 4px", flexShrink: 0,
                    }}
                  >
                    {visible[intg.apiKeyField] ? (isRtl ? "إخفاء" : "Hide") : (isRtl ? "إظهار" : "Show")}
                  </button>
                  <button style={{
                    background: ACCENT, color: "white", border: "none",
                    borderRadius: 999, padding: "6px 14px",
                    cursor: "pointer", fontSize: 12, fontWeight: 700, flexShrink: 0,
                  }}>
                    {isRtl ? "حفظ" : "Save"}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </AdminShell>
  );
}
