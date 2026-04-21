"use client";

import { useEffect, ReactNode } from "react";
import { AppIcon } from "@/components/icons";

interface AdminModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  width?: number;
  children: ReactNode;
  footer?: ReactNode;
}

export function AdminModal({ open, onClose, title, subtitle, width = 560, children, footer }: AdminModalProps) {
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      onClick={onClose}
      style={{
        position: "fixed", inset: 0, zIndex: 9999,
        background: "rgba(0,0,0,0.5)", backdropFilter: "blur(6px)",
        display: "flex", alignItems: "center", justifyContent: "center",
        padding: 20, animation: "modal-fade 0.15s ease",
      }}
    >
      <div
        onClick={e => e.stopPropagation()}
        style={{
          width, maxWidth: "100%",
          maxHeight: "calc(100vh - 80px)",
          background: "var(--surface)", borderRadius: 22,
          boxShadow: "0 40px 100px rgba(0,0,0,0.3)",
          overflow: "hidden", display: "flex", flexDirection: "column",
          animation: "modal-slide-up 0.2s cubic-bezier(0.16,1,0.3,1)",
        }}
      >
        {/* Header */}
        <div style={{
          padding: "22px 26px 18px",
          borderBottom: "1px solid var(--border)",
          display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 12,
        }}>
          <div>
            <div style={{ fontWeight: 800, fontSize: 17, color: "var(--text)" }}>{title}</div>
            {subtitle && <div style={{ fontSize: 13, color: "var(--muted)", marginTop: 3 }}>{subtitle}</div>}
          </div>
          <button
            onClick={onClose}
            style={{
              flexShrink: 0, width: 34, height: 34, borderRadius: 10,
              border: "1px solid var(--border)", background: "var(--surface-soft)",
              cursor: "pointer", display: "grid", placeItems: "center",
              color: "var(--muted)", transition: "all 0.15s",
            }}
          >
            <AppIcon name="x" size={16} />
          </button>
        </div>

        {/* Body */}
        <div style={{ overflowY: "auto", flex: 1, padding: "24px 26px" }}>
          {children}
        </div>

        {/* Footer */}
        {footer && (
          <div style={{
            padding: "18px 26px",
            borderTop: "1px solid var(--border)",
            display: "flex", justifyContent: "flex-end", gap: 10,
          }}>
            {footer}
          </div>
        )}
      </div>
    </div>
  );
}

/* Reusable field wrapper */
export function MField({ label, children, half }: { label: string; children: ReactNode; half?: boolean }) {
  return (
    <div style={{ gridColumn: half ? "span 1" : "span 2" }}>
      <label style={{ display: "block", fontSize: 12, fontWeight: 700, color: "var(--muted)", marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.05em" }}>
        {label}
      </label>
      {children}
    </div>
  );
}

/* Input style helper */
export const inputStyle: React.CSSProperties = {
  width: "100%", padding: "10px 14px", borderRadius: 12,
  border: "1px solid var(--border)", background: "var(--surface-soft)",
  fontSize: 14, color: "var(--text)", outline: "none",
  boxSizing: "border-box", fontFamily: "inherit",
};

export const selectStyle: React.CSSProperties = {
  ...{ width: "100%", padding: "10px 14px", borderRadius: 12 },
  border: "1px solid var(--border)", background: "var(--surface-soft)",
  fontSize: 14, color: "var(--text)", outline: "none",
  cursor: "pointer", fontFamily: "inherit",
};
