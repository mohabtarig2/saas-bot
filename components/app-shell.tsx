"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { AppIcon } from "./icons";
import { useLanguage } from "./language-provider";

export function AppShell({
  title,
  subtitle,
  actions,
  children,
}: {
  title: string;
  subtitle: string;
  actions?: ReactNode;
  children: ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const { t, dir, locale, toggleLocale, theme, toggleTheme } = useLanguage();
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const profileMenuRef = useRef<HTMLDivElement | null>(null);
  const isDark = theme === "dark";

  const currentUser = {
    name: locale === "ar" ? "محمد الحربي" : "Mohammed Al-Harbi",
    role: locale === "ar" ? "وكيل أول" : "Senior Agent",
    email: "m.harbi@mohabbot.com",
  };

  const topbarCopy = {
    notifications: locale === "ar" ? "الإشعارات" : "Notifications",
    help:          locale === "ar" ? "المساعدة"  : "Help",
    editAccount:   locale === "ar" ? "الحساب"    : "Account",
    logout:        locale === "ar" ? "تسجيل الخروج" : "Log Out",
    darkMode:      locale === "ar" ? "الوضع الليلي"  : "Dark mode",
    lightMode:     locale === "ar" ? "الوضع النهاري" : "Light mode",
  };

  useEffect(() => {
    function handlePointerDown(e: MouseEvent) {
      if (profileMenuRef.current && !profileMenuRef.current.contains(e.target as Node)) {
        setProfileMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", handlePointerDown);
    return () => document.removeEventListener("mousedown", handlePointerDown);
  }, []);

  const navGroups = [
    {
      title: locale === "ar" ? "التشغيل اليومي" : "Daily Ops",
      items: [
        { href: "/dashboard",    label: t.nav.dashboard,     icon: "dashboard"      as const },
        { href: "/inbox",        label: t.nav.inbox,         icon: "messages"       as const },
        { href: "/bookings",     label: t.nav.bookings,      icon: "calendar-range" as const },
        { href: "/crm",          label: t.nav.crm,           icon: "handshake"      as const },
        { href: "/contacts",     label: t.nav.contacts,      icon: "book-user"      as const },
        { href: "/tickets",      label: t.nav.tickets,       icon: "headset"        as const },
      ],
    },
    {
      title: locale === "ar" ? "التسويق والنمو" : "Marketing & Growth",
      items: [
        { href: "/campaigns",    label: t.nav.campaigns,     icon: "radio"          as const },
        { href: "/templates",    label: t.nav.templates,     icon: "layout-template" as const },
        { href: "/analytics",    label: t.nav.analytics,     icon: "bar-chart-3"    as const },
      ],
    },
    {
      title: locale === "ar" ? "التشغيل الداخلي" : "Operations",
      items: [
        { href: "/services",     label: t.nav.services,      icon: "layers"         as const },
        { href: "/staff",        label: t.nav.staff,         icon: "badge-check"    as const },
        { href: "/ai-training",  label: t.nav.aiTraining,    icon: "brain-circuit"  as const },
      ],
    },
    {
      title: locale === "ar" ? "النظام" : "System",
      items: [
        { href: "/plans",         label: t.nav.plans,        icon: "tag"            as const },
        { href: "/whatsapp-sync", label: t.nav.whatsappSync, icon: "smartphone"     as const },
        { href: "/audit-logs",    label: t.nav.auditLogs,    icon: "clipboard-list" as const },
        { href: "/settings",      label: t.nav.settings,     icon: "sliders"        as const },
      ],
    },
  ];

  const headerCtrlBtn: React.CSSProperties = {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    minWidth: 38,
    height: 38,
    padding: "0 12px",
    borderRadius: 10,
    border: "1px solid var(--border)",
    background: isDark ? "rgba(255,255,255,0.04)" : "rgba(255,255,255,0.9)",
    cursor: "pointer",
    color: "var(--text)",
    fontSize: 12,
    fontWeight: 700,
    transition: "all 0.18s ease",
    fontFamily: "var(--font-headline)",
  };

  return (
    <div className="app-shell" dir={dir}>
      {/* ── Sidebar ── */}
      <aside className="sidebar">
        {/* Brand */}
        <div style={{ display: "flex", alignItems: "center", gap: 11, marginBottom: 24, padding: "4px 6px" }}>
          <div style={{
            width: 40, height: 40, borderRadius: 12, flexShrink: 0,
            background: "linear-gradient(145deg, var(--primary), oklch(0.37 0.18 264))",
            color: "white", display: "grid", placeItems: "center",
            boxShadow: "0 8px 20px oklch(0.49 0.20 264 / 30%)",
          }}>
            <AppIcon name="brain-circuit" size={19} />
          </div>
          <div>
            <div style={{ fontFamily: "var(--font-headline)", fontWeight: 800, fontSize: 17, lineHeight: 1.1 }}>
              {t.brand}
            </div>
            <div style={{ fontSize: 10.5, color: "var(--muted-foreground)", marginTop: 1 }}>{t.brandTagline}</div>
          </div>
        </div>

        {/* Nav */}
        <div className="sidebar-nav">
          {navGroups.map((group) => (
            <section key={group.title} className="sidebar-group">
              <div className="sidebar-group-title">{group.title}</div>
              <nav style={{ display: "grid", gap: 2 }}>
                {group.items.map((item) => {
                  const active = pathname === item.href || pathname.startsWith(item.href + "/");
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onMouseEnter={() => router.prefetch(item.href)}
                      style={{
                        display: "flex", alignItems: "center", gap: 10,
                        padding: "8px 11px", borderRadius: 9,
                        background: active
                          ? (isDark ? "rgba(68,147,248,0.13)" : "rgba(20,86,204,0.08)")
                          : "transparent",
                        color: active ? "var(--primary)" : (isDark ? "var(--muted-foreground)" : "#000000"),
                        fontWeight: active ? 600 : 450,
                        fontSize: 13.5,
                        transition: "background 0.15s, color 0.15s",
                        letterSpacing: active ? "-0.01em" : "0",
                      }}
                    >
                      <span style={{
                        display: "grid", placeItems: "center",
                        width: 28, height: 28, borderRadius: 7, flexShrink: 0,
                        background: active
                          ? (isDark ? "rgba(68,147,248,0.18)" : "rgba(20,86,204,0.12)")
                          : (isDark ? "rgba(255,255,255,0.04)" : "rgba(18,32,51,0.05)"),
                        transition: "background 0.15s",
                      }}>
                        <AppIcon name={item.icon} size={15} />
                      </span>
                      <span>{item.label}</span>
                    </Link>
                  );
                })}
              </nav>
            </section>
          ))}
        </div>

        {/* Bottom: profile */}
        <div style={{ marginTop: "auto", paddingTop: 14, borderTop: "1px solid var(--border)" }}>
          {/* Profile mini */}
          <div style={{
            display: "flex", alignItems: "center", gap: 9,
            padding: "9px 10px", borderRadius: 10, marginBottom: 10,
            background: isDark ? "rgba(255,255,255,0.04)" : "rgba(18,32,51,0.04)",
          }}>
            <img
              src="/avatar-agent.svg"
              alt={currentUser.name}
              style={{ width: 30, height: 30, borderRadius: 999, border: "1.5px solid var(--border)", flexShrink: 0 }}
            />
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontWeight: 700, fontSize: 12.5, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                {currentUser.name}
              </div>
              <div style={{ fontSize: 10.5, color: "var(--muted-foreground)" }}>{currentUser.role}</div>
            </div>
            <div style={{ width: 7, height: 7, borderRadius: 999, background: "#22c55e", flexShrink: 0 }} />
          </div>

        </div>
      </aside>

      {/* ── Main content ── */}
      <main className="content">
        <div className="page-header">
          <div>
            <h1 style={{ fontFamily: "var(--font-headline)", fontSize: "1.75rem", lineHeight: 1.15, margin: 0, fontWeight: 800, letterSpacing: "-0.02em" }}>
              {title}
            </h1>
            <p style={{ marginTop: 5, marginBottom: 0, color: "var(--muted-foreground)", fontSize: 13.5 }}>{subtitle}</p>
          </div>
          <div className="page-header-controls">
            <div className="topbar-actions">{actions}</div>
            <div className="topbar-utilities">
              <button
                type="button"
                className="theme-toggle"
                data-checked={isDark ? "true" : "false"}
                onClick={toggleTheme}
                aria-label={isDark ? topbarCopy.lightMode : topbarCopy.darkMode}
                aria-pressed={isDark}
              >
                <span className="theme-toggle-thumb">
                  <AppIcon name={isDark ? "moon" : "sun"} size={13} />
                </span>
              </button>
              <button type="button" style={headerCtrlBtn} onClick={toggleLocale} aria-label={t.switchLang}>
                {locale === "ar" ? "EN" : "AR"}
              </button>
              <Link className="button-ghost topbar-utility" href="/notifications" aria-label={topbarCopy.notifications}>
                <AppIcon name="bell" size={16} />
                <span className="topbar-badge">6</span>
              </Link>
              <button className="button-ghost topbar-utility" type="button" aria-label={topbarCopy.help}>
                <AppIcon name="help" size={16} />
              </button>

              <div className="profile-menu-wrap" ref={profileMenuRef}>
                <button
                  type="button"
                  className="profile-trigger"
                  aria-haspopup="menu"
                  aria-expanded={profileMenuOpen}
                  onClick={() => setProfileMenuOpen((v) => !v)}
                >
                  <img src="/avatar-agent.svg" alt={currentUser.name} className="profile-avatar" />
                  <div className="profile-trigger-copy">
                    <strong>{currentUser.name}</strong>
                    <span>{currentUser.role}</span>
                  </div>
                  <AppIcon name="more" size={14} className="profile-trigger-caret" />
                </button>

                {profileMenuOpen && (
                  <div className="profile-menu-panel" role="menu">
                    <div className="profile-menu-header">
                      <img src="/avatar-agent.svg" alt={currentUser.name} className="profile-avatar profile-avatar-lg" />
                      <div>
                        <div className="profile-menu-name">{currentUser.name}</div>
                        <div className="profile-menu-meta">{currentUser.role}</div>
                        <div className="profile-menu-meta">{currentUser.email}</div>
                      </div>
                    </div>

                    <Link href="/account" className="profile-menu-item" role="menuitem" onClick={() => setProfileMenuOpen(false)}>
                      <AppIcon name="settings" size={15} />
                      <span>{topbarCopy.editAccount}</span>
                    </Link>
                    <Link href="/notifications" className="profile-menu-item" role="menuitem" onClick={() => setProfileMenuOpen(false)}>
                      <AppIcon name="bell" size={15} />
                      <span>{topbarCopy.notifications}</span>
                    </Link>
                    <button type="button" className="profile-menu-item" role="menuitem" onClick={toggleTheme}>
                      <AppIcon name={isDark ? "sun" : "moon"} size={15} />
                      <span>{isDark ? topbarCopy.lightMode : topbarCopy.darkMode}</span>
                    </button>
                    <button type="button" className="profile-menu-item profile-menu-item-danger" role="menuitem" onClick={() => setProfileMenuOpen(false)}>
                      <AppIcon name="log-out" size={15} />
                      <span>{topbarCopy.logout}</span>
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
        {children}
      </main>
    </div>
  );
}
