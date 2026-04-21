import type { CSSProperties, ReactNode } from "react";
import { AppIcon } from "./icons";

export function SearchField({ placeholder }: { placeholder: string }) {
  return (
    <div className="pill-input" style={{ minWidth: 240 }}>
      <AppIcon name="search" size={16} className="muted" />
      <input placeholder={placeholder} />
    </div>
  );
}

export function TopbarButtons() {
  return (
    <>
      <button className="button-ghost" aria-label="Filter">
        <AppIcon name="filter" />
      </button>
      <button className="button-ghost" aria-label="Export">
        <AppIcon name="download" />
      </button>
      <button className="button-ghost" aria-label="Settings">
        <AppIcon name="settings" />
      </button>
    </>
  );
}

export function Card({
  children,
  className,
  style
}: {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <section className={`panel ${className ?? ""}`.trim()} style={{ padding: 24, ...style }}>
      {children}
    </section>
  );
}

export function StatusBadge({ label }: { label: string }) {
  const lower = label.toLowerCase();
  const styles =
    lower === "success" || lower === "active"
      ? { background: "var(--secondary-soft)", color: "var(--secondary)" }
      : lower === "critical" || lower === "urgent" || lower === "open"
        ? { background: "var(--warning-soft)", color: "var(--warning)" }
        : lower === "closed"
          ? { background: "var(--surface-soft)", color: "var(--muted)" }
          : lower === "pending"
            ? { background: "#e5edff", color: "var(--primary)" }
            : { background: "#edf1f6", color: "var(--muted)" };

  return (
    <span className="badge" style={styles}>
      {label}
    </span>
  );
}
