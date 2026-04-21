"use client";

import { useState } from "react";
import Link from "next/link";
import { AppShell } from "@/components/app-shell";
import { AppIcon } from "@/components/icons";
import { useLanguage } from "@/components/language-provider";

const stageConfig = {
  new:         { bg: "rgba(124,58,237,0.10)", color: "#7c3aed", border: "rgba(124,58,237,0.30)" },
  contacted:   { bg: "rgba(20,86,204,0.10)",  color: "#1456cc", border: "rgba(20,86,204,0.30)"  },
  interested:  { bg: "rgba(15,159,97,0.10)",  color: "#0f9f61", border: "rgba(15,159,97,0.30)"  },
  negotiating: { bg: "rgba(192,90,18,0.10)",  color: "#c05a12", border: "rgba(192,90,18,0.30)"  },
  converted:   { bg: "rgba(15,159,97,0.15)",  color: "#0a7a4a", border: "rgba(15,159,97,0.40)"  },
  lost:        { bg: "rgba(210,59,59,0.10)",  color: "#d23b3b", border: "rgba(210,59,59,0.30)"  },
} as const;

type Stage = keyof typeof stageConfig;

export default function AddClientPage() {
  const { t, dir } = useLanguage();
  const c = t.crm;
  const cd = t.clientDetails;
  const isRtl = dir === "rtl";

  const [stage, setStage] = useState<Stage>("new");

  const title    = isRtl ? "إضافة عميل جديد"                         : "Add New Lead";
  const subtitle = isRtl ? "أضف عميلاً محتملاً ومتابعة مراحل التحويل" : "Add a new lead and track conversion stages";
  const dealLbl  = isRtl ? "قيمة الصفقة (ريال)"                      : "Deal Value (SAR)";

  function SectionTitle({ children }: { children: string }) {
    return (
      <div style={{
        fontSize: 11, fontWeight: 800, color: "var(--muted)",
        letterSpacing: isRtl ? "0" : "0.12em",
        textTransform: isRtl ? "none" : "uppercase",
        marginBottom: 20, paddingBottom: 14,
        borderBottom: "1px solid var(--border)"
      }}>
        {children}
      </div>
    );
  }

  function FieldLabel({ children }: { children: string }) {
    return (
      <label style={{
        display: "block", fontSize: 13, fontWeight: 600,
        color: "var(--muted)", marginBottom: 8
      }}>
        {children}
      </label>
    );
  }

  return (
    <AppShell title={title} subtitle={subtitle}
      actions={
        <Link href="/crm">
          <button className="button-secondary" style={{ padding: "10px 16px", fontSize: 13 }}>
            ← {t.common.back}
          </button>
        </Link>
      }
    >
      <div style={{ maxWidth: 780, margin: "0 auto" }}>
        <div className="section-grid">

          {/* ── Personal Info ───────────────────────────────── */}
          <div className="panel" style={{ padding: 32 }}>
            <SectionTitle>{isRtl ? "المعلومات الشخصية" : "Personal Info"}</SectionTitle>
            <div className="form-grid">
              <div className="form-grid two">
                <div>
                  <FieldLabel>{c.colName}</FieldLabel>
                  <div className="pill-input">
                    <AppIcon name="users2" size={15} />
                    <input
                      placeholder={isRtl ? "الاسم الكامل" : "Full name"}
                      style={{ fontSize: 14 }}
                    />
                  </div>
                </div>
                <div>
                  <FieldLabel>{c.colPhone}</FieldLabel>
                  <div className="pill-input">
                    <AppIcon name="phone-call" size={15} />
                    <input
                      type="tel"
                      dir="ltr"
                      placeholder="+966XXXXXXXXX"
                      style={{ fontSize: 14 }}
                    />
                  </div>
                </div>
              </div>

              <div>
                <FieldLabel>{t.common.email}</FieldLabel>
                <div className="pill-input">
                  <AppIcon name="mail" size={15} />
                  <input
                    type="email"
                    placeholder={isRtl ? "البريد الإلكتروني (اختياري)" : "Email address (optional)"}
                    style={{ fontSize: 14 }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* ── Lead Details ────────────────────────────────── */}
          <div className="panel" style={{ padding: 32 }}>
            <SectionTitle>{isRtl ? "تفاصيل العميل المحتمل" : "Lead Details"}</SectionTitle>
            <div className="form-grid">

              {/* Stage — visual grid */}
              <div>
                <FieldLabel>{c.stage}</FieldLabel>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 10 }}>
                  {(Object.keys(stageConfig) as Stage[]).map((s) => {
                    const active = stage === s;
                    const col = stageConfig[s];
                    return (
                      <button
                        key={s}
                        type="button"
                        onClick={() => setStage(s)}
                        style={{
                          padding: "10px 12px",
                          borderRadius: 14,
                          border: `2px solid ${active ? col.border : "var(--border)"}`,
                          background: active ? col.bg : "transparent",
                          color: active ? col.color : "var(--muted)",
                          fontWeight: active ? 700 : 500,
                          fontSize: 13,
                          cursor: "pointer",
                          transition: "all 0.18s ease",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          gap: 7
                        }}
                      >
                        <span style={{
                          width: 7, height: 7, borderRadius: "50%",
                          background: active ? col.color : "var(--surface-strong)",
                          flexShrink: 0, transition: "background 0.18s"
                        }} />
                        {c.stages[s]}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="form-grid two">
                <div>
                  <FieldLabel>{c.colSource}</FieldLabel>
                  <div className="pill-input">
                    <AppIcon name="send" size={15} />
                    <select style={{ fontSize: 14, width: "100%", background: "transparent", border: "none", outline: "none", color: "var(--text)" }}>
                      {Object.entries(c.sources).map(([k, v]) => (
                        <option key={k} value={k}>{v}</option>
                      ))}
                    </select>
                  </div>
                </div>
                <div>
                  <FieldLabel>{dealLbl}</FieldLabel>
                  <div className="pill-input">
                    <AppIcon name="trending-up" size={15} />
                    <input type="number" placeholder="0" min="0" style={{ fontSize: 14 }} />
                  </div>
                </div>
              </div>

              <div>
                <FieldLabel>{cd.followUpDate}</FieldLabel>
                <div className="pill-input">
                  <AppIcon name="calendar" size={15} />
                  <input type="date" style={{ fontSize: 14 }} />
                </div>
              </div>
            </div>
          </div>

          {/* ── Notes ───────────────────────────────────────── */}
          <div className="panel" style={{ padding: 32 }}>
            <SectionTitle>{t.common.notes}</SectionTitle>
            <div className="pill-input" style={{ borderRadius: 20, alignItems: "flex-start", padding: "14px 18px" }}>
              <textarea
                rows={4}
                placeholder={isRtl
                  ? "أضف ملاحظاتك حول هذا العميل..."
                  : "Add notes about this lead..."}
                style={{
                  fontSize: 14, width: "100%",
                  border: "none", outline: "none",
                  background: "transparent", resize: "none",
                  fontFamily: "inherit", color: "var(--text)"
                }}
              />
            </div>
          </div>

          {/* ── Actions ─────────────────────────────────────── */}
          <div style={{ display: "flex", gap: 12, justifyContent: "flex-end" }}>
            <Link href="/crm">
              <button className="button-secondary" style={{ padding: "12px 24px" }}>
                {t.common.cancel}
              </button>
            </Link>
            <button className="button-primary" style={{ padding: "12px 28px" }}>
              <AppIcon name="user-plus" size={16} />
              {c.addClient}
            </button>
          </div>

        </div>
      </div>
    </AppShell>
  );
}
