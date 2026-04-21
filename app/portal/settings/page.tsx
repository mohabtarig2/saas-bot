"use client";

import Link from "next/link";
import { useState } from "react";
import { AppShell } from "@/components/app-shell";
import { useLanguage } from "@/components/language-provider";

export default function SettingsPage() {
  const { t, dir, locale } = useLanguage();
  const s = t.settings;

  const [autoMode, setAutoMode] = useState<"suggestion" | "autopilot">("suggestion");
  const [langAr, setLangAr] = useState(true);
  const [langEn, setLangEn] = useState(true);
  const [dashLang, setDashLang] = useState<"en" | "ar">("ar");

  return (
    <AppShell
      title={dir === "rtl" ? "إعدادات الوكالة" : "Agency Settings"}
      subtitle={
        dir === "rtl"
          ? "إدارة أتمتة التوكيل الممتازة وتكاملات واتساب والهوية التجارية من لوحة واحدة."
          : "Manage your premium concierge automation, WhatsApp integrations, and brand identity."
      }
      actions={
        <div style={{ display: "flex", gap: 12 }}>
          <button style={{
            padding: "10px 24px", borderRadius: 999, fontWeight: 700, fontSize: 14,
            border: "none", background: "var(--surface-soft)", color: "var(--muted)", cursor: "pointer"
          }}>
            {dir === "rtl" ? "إعادة الضبط" : "Reset to Defaults"}
          </button>
          <button style={{
            padding: "10px 28px", borderRadius: 999, fontWeight: 800, fontSize: 14,
            border: "none", background: "var(--primary)", color: "white", cursor: "pointer",
            boxShadow: "0 8px 24px rgba(20,86,204,0.25)", transition: "all 0.2s"
          }}>
            {dir === "rtl" ? "نشر التغييرات" : "Publish Live Changes"}
          </button>
        </div>
      }
    >
      {/* Bento Grid Layout */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(12, 1fr)", gap: 24 }}>

        {/* ─── 1. Agency Profile ─── */}
        <section style={{
          gridColumn: "span 8", background: "white", borderRadius: 24,
          padding: 36, boxShadow: "0 4px 24px rgba(0,0,0,0.05)"
        }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 32 }}>
            <div>
              <h3 style={{ fontSize: 20, fontWeight: 800, display: "flex", alignItems: "center", gap: 10, marginBottom: 4 }}>
                <span style={{ fontSize: 22 }}>🏢</span>
                {dir === "rtl" ? "ملف الوكالة" : "Agency Profile"}
              </h3>
              <p style={{ fontSize: 13, color: "var(--muted)", margin: 0 }}>
                {dir === "rtl" ? "تحديث هويتك الأساسية ومعلومات الاتصال." : "Update your core identity and contact information."}
              </p>
            </div>
            <button style={{
              padding: "10px 24px", borderRadius: 999, background: "var(--primary)",
              color: "white", fontWeight: 700, fontSize: 13, border: "none", cursor: "pointer",
              boxShadow: "0 4px 12px rgba(20,86,204,0.2)"
            }}>
              {dir === "rtl" ? "حفظ التغييرات" : "Save Changes"}
            </button>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
            <div style={{ display: "grid", gap: 18 }}>
              {[
                { label: dir === "rtl" ? "اسم الوكالة" : "Agency Name", type: "text", val: "mohab bot" },
                { label: dir === "rtl" ? "البريد الإلكتروني" : "Support Email", type: "email", val: "info@mohabbot.com" },
              ].map(f => (
                <div key={f.label}>
                  <label style={{ display: "block", fontSize: 11, fontWeight: 700, color: "var(--muted)", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 8 }}>{f.label}</label>
                  <input type={f.type} defaultValue={f.val} style={{
                    width: "100%", background: "var(--surface-soft)", border: "none", borderRadius: 14,
                    padding: "14px 18px", fontSize: 14, color: "var(--text)", outline: "none",
                    boxSizing: "border-box", transition: "box-shadow 0.2s",
                    fontFamily: "inherit"
                  }}
                    onFocus={e => e.target.style.boxShadow = "0 0 0 3px rgba(20,86,204,0.15)"}
                    onBlur={e => e.target.style.boxShadow = "none"}
                  />
                </div>
              ))}
              <div>
                <label style={{ display: "block", fontSize: 11, fontWeight: 700, color: "var(--muted)", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 8 }}>
                  {dir === "rtl" ? "العنوان" : "Physical Address"}
                </label>
                <textarea rows={3} defaultValue={dir === "rtl" ? "الرياض، المملكة العربية السعودية" : "Riyadh, Saudi Arabia"} style={{
                  width: "100%", background: "var(--surface-soft)", border: "none", borderRadius: 14,
                  padding: "14px 18px", fontSize: 14, color: "var(--text)", outline: "none",
                  resize: "vertical", fontFamily: "inherit", boxSizing: "border-box"
                }} />
              </div>
            </div>
            {/* Logo Upload */}
            <div style={{
              display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
              border: "2px dashed var(--border)", borderRadius: 20, padding: 32,
              background: "var(--surface-soft)", cursor: "pointer", transition: "all 0.2s"
            }}
              onMouseEnter={e => (e.currentTarget.style.background = "rgba(20,86,204,0.04)")}
              onMouseLeave={e => (e.currentTarget.style.background = "var(--surface-soft)")}
            >
              <div style={{
                width: 80, height: 80, borderRadius: 20, background: "white",
                boxShadow: "0 8px 24px rgba(0,0,0,0.1)", display: "grid", placeItems: "center",
                marginBottom: 16, fontSize: 36, transition: "transform 0.2s"
              }}>🌐</div>
              <p style={{ fontWeight: 700, color: "var(--primary)", fontSize: 13, margin: 0 }}>
                {dir === "rtl" ? "رفع شعار الوكالة" : "Upload Agency Logo"}
              </p>
              <p style={{ fontSize: 10, color: "var(--muted)", marginTop: 8, textAlign: "center", lineHeight: 1.6 }}>
                {dir === "rtl" ? "الحجم الموصى به: 512×512 بكسل\nPNG أو SVG" : "Recommended: 512×512px\nPNG or SVG"}
              </p>
            </div>
          </div>
        </section>

        {/* ─── 2. WhatsApp Connection ─── */}
        <section style={{
          gridColumn: "span 4", background: "white", borderRadius: 24,
          padding: 32, boxShadow: "0 4px 24px rgba(0,0,0,0.05)", display: "flex", flexDirection: "column"
        }}>
          <h3 style={{ fontSize: 18, fontWeight: 800, display: "flex", alignItems: "center", gap: 10, marginBottom: 24 }}>
            <span style={{ fontSize: 20 }}>💬</span>
            {dir === "rtl" ? "اتصال واتساب" : "WhatsApp Connection"}
          </h3>
          <div style={{
            display: "flex", flexDirection: "column", alignItems: "center",
            padding: 24, background: "var(--surface-soft)", borderRadius: 20,
            border: "1px solid var(--border)", marginBottom: 20
          }}>
            {/* QR Code Placeholder */}
            <div style={{
              width: 160, height: 160, background: "white", borderRadius: 16,
              display: "grid", placeItems: "center", border: "2px dashed var(--border)",
              marginBottom: 16, position: "relative", overflow: "hidden"
            }}>
              <div style={{ fontSize: 80, opacity: 0.15 }}>▦</div>
              <div style={{
                position: "absolute", inset: 0, display: "grid",
                gridTemplateColumns: "repeat(7,1fr)", gridTemplateRows: "repeat(7,1fr)", padding: 12, gap: 2
              }}>
                {Array.from({ length: 49 }).map((_, i) => (
                  <div key={i} style={{ borderRadius: 2, background: Math.random() > 0.5 ? "#1456cc" : "transparent", opacity: 0.7 }} />
                ))}
              </div>
            </div>
            <p style={{ fontSize: 12, textAlign: "center", color: "var(--muted)", lineHeight: 1.6, marginBottom: 16 }}>
              {dir === "rtl"
                ? "امسح هذا الرمز بتطبيق واتساب لربط حسابك"
                : "Scan this QR code with your WhatsApp app to link your account"}
            </p>
            <button style={{
              display: "flex", alignItems: "center", gap: 8, padding: "8px 18px",
              background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 10,
              fontSize: 12, fontWeight: 700, cursor: "pointer", fontFamily: "inherit"
            }}>🔄 {dir === "rtl" ? "تحديث الرمز" : "Refresh QR Code"}</button>
            <Link
              href="/whatsapp-sync"
              style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                marginTop: 12,
                padding: "10px 18px",
                background: "linear-gradient(135deg, var(--primary), var(--primary-strong))",
                color: "white",
                borderRadius: 12,
                fontSize: 12,
                fontWeight: 800,
                boxShadow: "0 10px 24px rgba(20,86,204,0.18)"
              }}
            >
              {dir === "rtl" ? "فتح صفحة التزامن" : "Open Sync Hub"}
            </Link>
          </div>
          <div style={{ marginTop: "auto", padding: "14px 20px", border: "2px solid rgba(210,59,59,0.2)", borderRadius: 16, textAlign: "center", cursor: "pointer", color: "#d23b3b", fontWeight: 700, fontSize: 13, transition: "all 0.2s" }}
            onMouseEnter={e => (e.currentTarget.style.background = "rgba(210,59,59,0.05)")}
            onMouseLeave={e => (e.currentTarget.style.background = "transparent")}
          >
            {dir === "rtl" ? "إلغاء الربط" : "Cancel Linking"}
          </div>
        </section>

        {/* ─── 3. AI Engine Settings ─── */}
        <section style={{
          gridColumn: "span 6", background: "rgba(244,247,251,0.6)", borderRadius: 24,
          padding: 32, border: "1px solid var(--border)"
        }}>
          <h3 style={{ fontSize: 18, fontWeight: 800, display: "flex", alignItems: "center", gap: 10, marginBottom: 24 }}>
            <span style={{ fontSize: 20 }}>✨</span>
            {dir === "rtl" ? "إعدادات محرك الذكاء الاصطناعي" : "AI Engine Settings"}
          </h3>

          <div style={{ marginBottom: 28 }}>
            <p style={{ fontSize: 11, fontWeight: 700, color: "var(--muted)", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 16 }}>
              {dir === "rtl" ? "وضع التشغيل" : "Operating Mode"}
            </p>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
              {([
                { key: "suggestion", icon: "🛡️", labelAr: "وضع الاقتراح", labelEn: "Suggestion Mode", descAr: "يصيغ ردوداً للمراجعة البشرية. موصى به.", descEn: "Drafts replies for human approval. Recommended." },
                { key: "autopilot", icon: "🤖", labelAr: "الطيار الآلي", labelEn: "Auto-Pilot", descAr: "تدفق حجز ودعم تلقائي بالكامل.", descEn: "Fully automated booking flows and support." },
              ] as const).map(m => (
                <button key={m.key} onClick={() => setAutoMode(m.key)} style={{
                  display: "flex", flexDirection: "column", padding: 18, borderRadius: 20,
                  background: "white", textAlign: "start", cursor: "pointer", fontFamily: "inherit",
                  border: `2px solid ${autoMode === m.key ? "var(--primary)" : "transparent"}`,
                  boxShadow: autoMode === m.key ? "0 4px 16px rgba(20,86,204,0.12)" : "none",
                  transition: "all 0.2s"
                }}>
                  <span style={{ fontSize: 24, marginBottom: 10 }}>{m.icon}</span>
                  <span style={{ fontWeight: 700, fontSize: 14, marginBottom: 6 }}>{dir === "rtl" ? m.labelAr : m.labelEn}</span>
                  <span style={{ fontSize: 11, color: "var(--muted)", lineHeight: 1.5 }}>{dir === "rtl" ? m.descAr : m.descEn}</span>
                </button>
              ))}
            </div>
          </div>

          <div>
            <p style={{ fontSize: 11, fontWeight: 700, color: "var(--muted)", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 14 }}>
              {dir === "rtl" ? "اللغات المفضلة" : "Preferred Languages"}
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
              {[
                { key: "ar", state: langAr, setter: setLangAr, label: dir === "rtl" ? "العربية (RTL)" : "Arabic (RTL)" },
                { key: "en", state: langEn, setter: setLangEn, label: dir === "rtl" ? "الإنجليزية" : "English (Global)" },
              ].map(lang => (
                <label key={lang.key} style={{
                  display: "flex", alignItems: "center", gap: 8, padding: "10px 18px",
                  background: "white", borderRadius: 999, border: "1px solid var(--border)",
                  cursor: "pointer", fontSize: 13, fontWeight: 500, transition: "all 0.2s",
                  userSelect: "none"
                }}>
                  <input type="checkbox" checked={lang.state} onChange={() => lang.setter(v => !v)}
                    style={{ accentColor: "var(--primary)", width: 15, height: 15 }}
                  />
                  {lang.label}
                </label>
              ))}
            </div>
          </div>
        </section>

        {/* ─── 4. Language Settings ─── */}
        <section style={{
          gridColumn: "span 6", background: "rgba(244,247,251,0.6)", borderRadius: 24,
          padding: 32, border: "1px solid var(--border)"
        }}>
          <h3 style={{ fontSize: 18, fontWeight: 800, display: "flex", alignItems: "center", gap: 10, marginBottom: 24 }}>
            <span style={{ fontSize: 20 }}>🌐</span>
            {dir === "rtl" ? "إعدادات اللغة" : "Language Settings"}
          </h3>
          <p style={{ fontSize: 11, fontWeight: 700, color: "var(--muted)", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 16 }}>
            {dir === "rtl" ? "لغة عرض لوحة التحكم" : "Dashboard Display Language"}
          </p>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 20 }}>
            {(["en", "ar"] as const).map(lng => (
              <button key={lng} onClick={() => setDashLang(lng)} style={{
                display: "flex", alignItems: "center", justifyContent: "space-between", padding: "16px 20px",
                borderRadius: 20, background: "white", cursor: "pointer", fontFamily: "inherit",
                border: `2px solid ${dashLang === lng ? "var(--primary)" : "transparent"}`,
                boxShadow: dashLang === lng ? "0 4px 16px rgba(20,86,204,0.12)" : "none",
                transition: "all 0.2s", textAlign: "start"
              }}>
                <div>
                  <div style={{ fontWeight: 700, fontSize: 14 }}>{lng === "en" ? "English" : "العربية"}</div>
                  <div style={{ fontSize: 11, color: "var(--muted)", marginTop: 2 }}>{lng === "en" ? "الإنجليزية" : "Arabic"}</div>
                </div>
                <span style={{ fontSize: 20, color: dashLang === lng ? "var(--primary)" : "var(--border)" }}>
                  {dashLang === lng ? "✅" : "⭕"}
                </span>
              </button>
            ))}
          </div>
          <p style={{ fontSize: 11, color: "var(--muted)", lineHeight: 1.6 }}>
            {dir === "rtl"
              ? "يغير هذا لغة الواجهة في جميع أنحاء لوحة التحكم."
              : "This changes the interface language across your entire dashboard."}
          </p>
        </section>

        {/* ─── 5. Brand Visuals ─── */}
        <section style={{
          gridColumn: "span 6", background: "white", borderRadius: 24, padding: 32,
          boxShadow: "0 4px 24px rgba(0,0,0,0.05)", overflow: "hidden", position: "relative"
        }}>
          <h3 style={{ fontSize: 18, fontWeight: 800, display: "flex", alignItems: "center", gap: 10, marginBottom: 24 }}>
            <span style={{ fontSize: 20 }}>🎨</span>
            {dir === "rtl" ? "المظهر البصري للعلامة" : "Brand Visuals"}
          </h3>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24, position: "relative", zIndex: 1 }}>
            <div style={{ display: "grid", gap: 24 }}>
              <div>
                <p style={{ fontSize: 11, fontWeight: 700, color: "var(--muted)", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 14 }}>
                  {dir === "rtl" ? "اللون الأساسي" : "Primary Color"}
                </p>
                <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                  <div style={{
                    width: 48, height: 48, borderRadius: 14, background: "linear-gradient(135deg,#1456cc,#0d45a8)",
                    display: "grid", placeItems: "center", color: "white", fontSize: 18, flexShrink: 0,
                    boxShadow: "0 4px 12px rgba(20,86,204,0.3)"
                  }}>🎨</div>
                  <div>
                    <p style={{ fontSize: 14, fontWeight: 800, fontFamily: "monospace" }}>#1456CC</p>
                    <p style={{ fontSize: 10, color: "var(--muted)", textTransform: "uppercase", letterSpacing: "0.1em" }}>
                      {dir === "rtl" ? "اللون الأساسي" : "Primary Blue"}
                    </p>
                  </div>
                </div>
              </div>
              <div>
                <p style={{ fontSize: 11, fontWeight: 700, color: "var(--muted)", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 14 }}>
                  {dir === "rtl" ? "خط الواجهة" : "Interface Font"}
                </p>
                <div style={{ padding: "14px 18px", background: "var(--surface-soft)", borderRadius: 14 }}>
                  <p style={{ fontSize: 15, fontWeight: 800, margin: 0 }}>Cairo / Inter</p>
                  <p style={{ fontSize: 11, color: "var(--muted)", marginTop: 4 }}>
                    {dir === "rtl" ? "Cairo للعربية وInter للإنجليزية" : "Cairo for Arabic and Inter for English"}
                  </p>
                </div>
              </div>
            </div>

            {/* Interface Preview Card */}
            <div style={{
              background: "var(--surface-soft)", borderRadius: 20, padding: 18,
              border: "1px solid var(--border)", transform: "scale(1.05) rotate(-1deg)", transformOrigin: "top",
              boxShadow: "0 8px 32px rgba(0,0,0,0.08)", transition: "transform 0.3s"
            }}
              onMouseEnter={e => (e.currentTarget.style.transform = "scale(1.05) rotate(0deg)")}
              onMouseLeave={e => (e.currentTarget.style.transform = "scale(1.05) rotate(-1deg)")}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 14 }}>
                <div style={{ width: 8, height: 8, borderRadius: 999, background: "#1456cc" }} />
                <div style={{ width: 60, height: 8, borderRadius: 999, background: "var(--border)" }} />
              </div>
              <div style={{ display: "grid", gap: 8 }}>
                <div style={{ height: 12, background: "rgba(20,86,204,0.12)", borderRadius: 6 }} />
                <div style={{ height: 12, width: "75%", background: "var(--border)", borderRadius: 6 }} />
                <div style={{ height: 28, width: "50%", background: "linear-gradient(135deg,#1456cc,#0d45a8)", borderRadius: 10, marginTop: 8 }} />
              </div>
              <p style={{ fontSize: 8, textAlign: "center", marginTop: 16, color: "var(--muted)", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.15em" }}>
                Interface Preview
              </p>
            </div>
          </div>
          <div style={{ position: "absolute", bottom: -40, insetInlineEnd: -40, width: 120, height: 120, background: "rgba(20,86,204,0.05)", borderRadius: 999, filter: "blur(30px)" }} />
        </section>

      </div>
    </AppShell>
  );
}
