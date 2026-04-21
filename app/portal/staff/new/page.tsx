"use client";

import { useState } from "react";
import Link from "next/link";
import { AppShell } from "@/components/app-shell";
import { AppIcon } from "@/components/icons";
import { useLanguage } from "@/components/language-provider";

export default function AddStaffPage() {
  const { t, dir } = useLanguage();
  const a = t.addStaff;

  const [perms, setPerms] = useState({ chats: true, bookings: false, reports: false, staff: false });

  const toggle = (key: keyof typeof perms) => setPerms(p => ({ ...p, [key]: !p[key] }));

  return (
    <AppShell title={a.title} subtitle={a.subtitle}
      actions={
        <Link href="/staff">
          <button className="button-secondary" style={{ padding: "10px 16px", fontSize: 13 }}>← {t.common.back}</button>
        </Link>
      }
    >
      <div style={{ maxWidth: 720, margin: "0 auto" }}>
        <div className="panel" style={{ padding: 36 }}>
          <div className="form-grid">
            <div className="form-grid two">
              {[
                { label: a.fullName, placeholder: dir === "rtl" ? "مثال: أحمد محمد" : "e.g. Ahmed Mohammed", type: "text" },
                { label: a.phone, placeholder: "+966XXXXXXXXX", type: "tel" },
                { label: a.email, placeholder: dir === "rtl" ? "البريد الإلكتروني" : "Email address", type: "email" },
                { label: a.password, placeholder: "••••••••", type: "password" },
              ].map(f => (
                <div key={f.label}>
                  <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: "var(--muted)", marginBottom: 8 }}>{f.label}</label>
                  <div className="pill-input">
                    <input type={f.type} placeholder={f.placeholder} style={{ fontSize: 14 }} />
                  </div>
                </div>
              ))}
            </div>

            <div>
              <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: "var(--muted)", marginBottom: 8 }}>{a.role}</label>
              <div className="pill-input">
                <select style={{ fontSize: 14, width: "100%" }}>
                  {Object.entries(t.staff.roles).map(([k, v]) => (
                    <option key={k} value={k}>{v}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Permissions */}
            <div>
              <div style={{ fontSize: 13, fontWeight: 600, color: "var(--muted)", marginBottom: 14 }}>{a.permissions}</div>
              <div style={{ display: "grid", gap: 12 }}>
                {([
                  ["chats",    a.canHandleChats],
                  ["bookings", a.canManageBookings],
                  ["reports",  a.canViewReports],
                  ["staff",    a.canManageStaff],
                ] as [keyof typeof perms, string][]).map(([key, label]) => (
                  <div key={key} onClick={() => toggle(key)} style={{ display: "flex", alignItems: "center", gap: 14, padding: "14px 18px", borderRadius: 16, border: `2px solid ${perms[key] ? "var(--primary)" : "var(--border)"}`, cursor: "pointer", background: perms[key] ? "rgba(20,86,204,0.05)" : "transparent", transition: "all 0.2s" }}>
                    <div style={{ width: 22, height: 22, borderRadius: 6, background: perms[key] ? "var(--primary)" : "var(--surface-soft)", display: "grid", placeItems: "center", transition: "all 0.2s", flexShrink: 0 }}>
                      {perms[key] && <span style={{ color: "white", fontSize: 13 }}>✓</span>}
                    </div>
                    <span style={{ fontWeight: perms[key] ? 700 : 500, fontSize: 14 }}>{label}</span>
                  </div>
                ))}
              </div>
            </div>

            <div style={{ display: "flex", gap: 12, justifyContent: "flex-end", paddingTop: 8 }}>
              <Link href="/staff">
                <button className="button-secondary" style={{ padding: "12px 24px" }}>{t.common.cancel}</button>
              </Link>
              <button className="button-primary" style={{ padding: "12px 28px" }}>
                <AppIcon name="user-plus" size={16} />
                {a.saveStaff}
              </button>
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
