"use client";

import { useState } from "react";
import Link from "next/link";
import { AppShell } from "@/components/app-shell";
import { AppIcon } from "@/components/icons";
import { useLanguage } from "@/components/language-provider";

export default function AddServicePage() {
  const { t, dir } = useLanguage();
  const a = t.addService;
  const [isActive, setIsActive] = useState(true);

  return (
    <AppShell title={a.title} subtitle={a.subtitle}
      actions={
        <Link href="/services">
          <button className="button-secondary" style={{ padding: "10px 16px", fontSize: 13 }}>← {t.common.back}</button>
        </Link>
      }
    >
      <div style={{ maxWidth: 760, margin: "0 auto" }}>
        <div className="panel" style={{ padding: 36 }}>
          <div className="form-grid">
            <div>
              <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: "var(--muted)", marginBottom: 8 }}>{a.serviceName}</label>
              <div className="pill-input">
                <input placeholder={dir === "rtl" ? "مثال: باقة دبي 5 ليالي" : "e.g. Dubai 5-Night Package"} style={{ fontSize: 14 }} />
              </div>
            </div>

            <div>
              <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: "var(--muted)", marginBottom: 8 }}>{a.description}</label>
              <div className="pill-input" style={{ borderRadius: 20, alignItems: "flex-start", padding: "14px 18px" }}>
                <textarea rows={3} placeholder={dir === "rtl" ? "وصف مختصر للخدمة..." : "Brief description of the service..."} style={{ fontSize: 14, width: "100%", border: "none", outline: "none", background: "transparent", resize: "none", fontFamily: "inherit" }} />
              </div>
            </div>

            <div className="form-grid two">
              <div>
                <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: "var(--muted)", marginBottom: 8 }}>{a.category}</label>
                <div className="pill-input">
                  <select style={{ fontSize: 14, width: "100%" }}>
                    {Object.entries(a.categories).map(([k, v]) => (
                      <option key={k} value={k}>{v}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div>
                <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: "var(--muted)", marginBottom: 8 }}>{a.price}</label>
                <div className="pill-input">
                  <input type="number" placeholder="0" style={{ fontSize: 14 }} />
                </div>
              </div>
              <div>
                <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: "var(--muted)", marginBottom: 8 }}>{a.duration}</label>
                <div className="pill-input">
                  <input placeholder={dir === "rtl" ? "مثال: 5 ليالي" : "e.g. 5 nights"} style={{ fontSize: 14 }} />
                </div>
              </div>
            </div>

            <div>
              <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: "var(--muted)", marginBottom: 8 }}>
                <span style={{ display: "inline", marginInlineEnd: 6, color: "var(--primary)" }}><AppIcon name="sparkles" size={14} /></span>
                {a.aiReply}
              </label>
              <div style={{ border: "1px solid var(--border)", borderRadius: 20, overflow: "hidden" }}>
                <div style={{ background: "rgba(20,86,204,0.04)", padding: "10px 16px", borderBottom: "1px solid var(--border)", display: "flex", alignItems: "center", gap: 8 }}>
                  <span style={{ fontSize: 16 }}>🤖</span>
                  <span style={{ fontSize: 12, color: "var(--primary)", fontWeight: 600 }}>{dir === "rtl" ? "معاينة رد البوت" : "Bot reply preview"}</span>
                </div>
                <textarea
                  rows={4}
                  placeholder={a.aiReplyPlaceholder}
                  style={{ width: "100%", padding: "14px 18px", border: "none", outline: "none", background: "transparent", resize: "none", fontFamily: "inherit", fontSize: 14 }}
                />
              </div>
            </div>

            {/* Active Toggle */}
            <div
              onClick={() => setIsActive(v => !v)}
              style={{ display: "flex", alignItems: "center", gap: 14, padding: "16px 20px", borderRadius: 16, border: `2px solid ${isActive ? "var(--primary)" : "var(--border)"}`, cursor: "pointer", background: isActive ? "rgba(20,86,204,0.05)" : "transparent", transition: "all 0.2s" }}
            >
              <div style={{
                width: 44, height: 24, borderRadius: 999, background: isActive ? "var(--primary)" : "var(--surface-strong)",
                position: "relative", transition: "all 0.3s"
              }}>
                <div style={{ width: 18, height: 18, borderRadius: 999, background: "white", position: "absolute", top: 3, insetInlineStart: isActive ? 22 : 3, transition: "all 0.3s", boxShadow: "0 2px 4px rgba(0,0,0,0.2)" }} />
              </div>
              <div>
                <div style={{ fontWeight: 700, fontSize: 14 }}>{a.isActive}</div>
                <div className="muted" style={{ fontSize: 12 }}>{isActive ? t.common.active : t.common.inactive}</div>
              </div>
            </div>

            <div style={{ display: "flex", gap: 12, justifyContent: "flex-end" }}>
              <Link href="/services">
                <button className="button-secondary" style={{ padding: "12px 24px" }}>{t.common.cancel}</button>
              </Link>
              <button className="button-primary" style={{ padding: "12px 28px" }}>
                <AppIcon name="shopping-bag" size={16} />
                {a.saveService}
              </button>
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
