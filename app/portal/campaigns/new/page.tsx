"use client";

import { useState } from "react";
import Link from "next/link";
import { AppShell } from "@/components/app-shell";
import { AppIcon } from "@/components/icons";
import { useLanguage } from "@/components/language-provider";

export default function NewCampaignPage() {
  const { t, dir } = useLanguage();
  const nc = t.newCampaign;
  const [sendMode, setSendMode] = useState<"now" | "schedule">("now");

  return (
    <AppShell title={nc.title} subtitle={nc.subtitle}
      actions={<Link href="/campaigns"><button className="button-secondary" style={{ padding: "10px 16px", fontSize: 13 }}>← {t.common.back}</button></Link>}
    >
      <div className="grid-2-1" style={{ gap: 24, alignItems: "start" }}>
        {/* Left: Form */}
        <div className="panel" style={{ padding: 32 }}>
          <div className="form-grid">
            <div>
              <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: "var(--muted)", marginBottom: 8 }}>{nc.campaignName}</label>
              <div className="pill-input">
                <input placeholder={dir === "rtl" ? "مثال: عروض رمضان 2026" : "e.g. Ramadan Offers 2026"} style={{ fontSize: 14 }} />
              </div>
            </div>

            <div>
              <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: "var(--muted)", marginBottom: 8 }}>{nc.audience}</label>
              <div className="pill-input">
                <select style={{ fontSize: 14, width: "100%" }}>
                  {Object.entries(nc.audienceOptions).map(([k, v]) => (
                    <option key={k} value={k}>{v}</option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: "var(--muted)", marginBottom: 8 }}>{nc.template}</label>
              <div className="pill-input">
                <select style={{ fontSize: 14, width: "100%" }}>
                  <option>{dir === "rtl" ? "ترحيب بالعملاء الجدد" : "Welcome New Clients"}</option>
                  <option>{dir === "rtl" ? "عروض موسمية" : "Seasonal Offers"}</option>
                  <option>{dir === "rtl" ? "تذكير بالحجز" : "Booking Reminder"}</option>
                </select>
              </div>
            </div>

            {/* Send Mode */}
            <div>
              <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: "var(--muted)", marginBottom: 12 }}>{dir === "rtl" ? "وقت الإرسال" : "Send Time"}</label>
              <div style={{ display: "flex", gap: 12, marginBottom: 16 }}>
                {(["now", "schedule"] as const).map(mode => (
                  <div key={mode} onClick={() => setSendMode(mode)} style={{
                    flex: 1, padding: "14px", borderRadius: 16, cursor: "pointer", textAlign: "center",
                    border: `2px solid ${sendMode === mode ? "var(--primary)" : "var(--border)"}`,
                    background: sendMode === mode ? "rgba(20,86,204,0.05)" : "transparent",
                    fontWeight: sendMode === mode ? 700 : 500, fontSize: 14, transition: "all 0.2s"
                  }}>
                    {mode === "now" ? nc.sendNow : nc.scheduleLabel}
                  </div>
                ))}
              </div>
              {sendMode === "schedule" && (
                <div className="form-grid two">
                  <div>
                    <label style={{ fontSize: 12, fontWeight: 600, color: "var(--muted)", marginBottom: 6, display: "block" }}>{nc.scheduleDate}</label>
                    <div className="pill-input"><input type="date" style={{ fontSize: 14 }} /></div>
                  </div>
                  <div>
                    <label style={{ fontSize: 12, fontWeight: 600, color: "var(--muted)", marginBottom: 6, display: "block" }}>{nc.scheduleTime}</label>
                    <div className="pill-input"><input type="time" style={{ fontSize: 14 }} /></div>
                  </div>
                </div>
              )}
            </div>

            <div style={{ display: "flex", gap: 12, justifyContent: "flex-end" }}>
              <button className="button-secondary" style={{ padding: "12px 24px" }}>{nc.saveDraft}</button>
              <button className="button-primary" style={{ padding: "12px 28px" }}>
                <AppIcon name="send" size={16} />
                {nc.launch}
              </button>
            </div>
          </div>
        </div>

        {/* Right: Preview */}
        <div style={{ display: "grid", gap: 20 }}>
          <div className="panel" style={{ padding: 24 }}>
            <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 16 }}>{dir === "rtl" ? "معاينة الرسالة" : "Message Preview"}</div>
            <div style={{ background: "#e5ddd5", borderRadius: 16, padding: 16 }}>
              <div style={{ background: "white", borderRadius: "16px 16px 16px 4px", padding: "12px 16px", maxWidth: "85%", boxShadow: "0 1px 3px rgba(0,0,0,0.1)" }}>
                <div style={{ fontSize: 13, fontWeight: 600, color: "#0f9f61", marginBottom: 6 }}>mohab bot</div>
                <p style={{ margin: 0, fontSize: 14, lineHeight: 1.5 }}>
                  {dir === "rtl" ? "🌙 عروض رمضان الخاصة! احجز رحلتك الآن واستمتع بخصم 20% على جميع الباقات السياحية." : "🌙 Ramadan Special Offers! Book your trip now and enjoy 20% off all tourism packages."}
                </p>
                <div style={{ marginTop: 10, padding: "10px", background: "#f0f0f0", borderRadius: 8, textAlign: "center", fontWeight: 700, fontSize: 13, color: "#1456cc" }}>
                  {dir === "rtl" ? "احجز الآن" : "Book Now"}
                </div>
                <div style={{ fontSize: 10, color: "#999", marginTop: 6, textAlign: "end" }}>10:30 ✓✓</div>
              </div>
            </div>
          </div>

          <div className="panel" style={{ padding: 24 }}>
            <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 16 }}>{dir === "rtl" ? "ملخص الحملة" : "Campaign Summary"}</div>
            {[
              { label: dir === "rtl" ? "الجمهور المستهدف" : "Target Audience", value: dir === "rtl" ? "جميع العملاء" : "All Clients" },
              { label: dir === "rtl" ? "عدد المستلمين" : "Recipients", value: "3,581" },
              { label: dir === "rtl" ? "القالب" : "Template", value: dir === "rtl" ? "ترحيب" : "Welcome" },
            ].map(item => (
              <div key={item.label} style={{ display: "flex", justifyContent: "space-between", padding: "11px 0", borderBottom: "1px solid var(--border)" }}>
                <span className="muted" style={{ fontSize: 13 }}>{item.label}</span>
                <span style={{ fontWeight: 700, fontSize: 13 }}>{item.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AppShell>
  );
}
