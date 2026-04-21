"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { type ReactNode } from "react";
import { AppIcon, type IconName } from "./icons";
import { useLanguage } from "./language-provider";
import { Button } from "@/components/ui/button";

const ADMIN_PRIMARY = "#7c3aed";
const ADMIN_STRONG  = "#5b21b6";

type NavItem = { href: string; label: string; labelEn: string; icon: IconName };
type NavGroup = { title: string; titleEn: string; items: NavItem[] };

const navGroups: NavGroup[] = [
  {
    title: "نظرة عامة", titleEn: "Overview",
    items: [
      { href: "/admin",         label: "لوحة التحكم",    labelEn: "Dashboard",      icon: "dashboard"  },
      { href: "/admin/health",  label: "نبض النظام",     labelEn: "System Health",  icon: "activity"   },
    ]
  },
  {
    title: "الوكالات", titleEn: "Agencies",
    items: [
      { href: "/admin/agencies",   label: "إدارة الوكالات",   labelEn: "Agencies",         icon: "building"   },
      { href: "/admin/whatsapp",   label: "مثيلات واتساب",    labelEn: "WA Instances",     icon: "message-circle" },
    ]
  },
  {
    title: "المالية", titleEn: "Finance",
    items: [
      { href: "/admin/plans",     label: "الباقات",          labelEn: "Plans",            icon: "tag"        },
      { href: "/admin/billing",   label: "الدفع والفوترة",   labelEn: "Billing",          icon: "credit-card"},
      { href: "/admin/revenue",   label: "الأرباح والعمولات",labelEn: "Revenue",          icon: "trending-up"},
      { href: "/admin/wallet",    label: "محافظ الوكالات",   labelEn: "Wallets",          icon: "wallet"     },
      { href: "/admin/disputes",  label: "تسوية النزاعات",   labelEn: "Disputes",         icon: "alert-triangle" },
    ]
  },
  {
    title: "الدعم", titleEn: "Support",
    items: [
      { href: "/admin/tickets",   label: "تذاكر الدعم",       labelEn: "Support Tickets",  icon: "ticket"     },
      { href: "/admin/bookings",  label: "الحجوزات العالمية", labelEn: "Global Bookings",  icon: "calendar"   },
      { href: "/admin/invoices",  label: "فواتير الوكالات",   labelEn: "Agency Invoices",  icon: "file-check" },
      { href: "/admin/services",  label: "خدمات الوكلاء",     labelEn: "Agency Services",  icon: "shopping-bag"},
    ]
  },
  {
    title: "البريد", titleEn: "Email",
    items: [
      { href: "/admin/staff-email",  label: "بريد الموظفين",    labelEn: "Staff Email",      icon: "mail"       },
      { href: "/admin/agency-email", label: "بريد الوكالات",    labelEn: "Agency Email",     icon: "mail-check" },
      { href: "/admin/client-email", label: "صندوق العملاء",    labelEn: "Client Inbox",     icon: "inbox-msg"  },
    ]
  },
  {
    title: "النظام", titleEn: "System",
    items: [
      { href: "/admin/n8n",          label: "مسارات n8n",        labelEn: "n8n Workflows",    icon: "git-branch" },
      { href: "/admin/integrations", label: "التكاملات",          labelEn: "Integrations",     icon: "puzzle"     },
      { href: "/admin/automation",   label: "طلبات الأتمتة",     labelEn: "Automation",       icon: "zap"        },
      { href: "/admin/usage",        label: "سجل الاستهلاك",     labelEn: "Usage Logs",       icon: "bar-chart-3"},
      { href: "/admin/announcements",label: "الإعلانات",          labelEn: "Announcements",    icon: "megaphone"  },
      { href: "/admin/roles",        label: "الصلاحيات",          labelEn: "Roles",            icon: "key"        },
    ]
  },
];

export function AdminShell({
  title,
  subtitle,
  actions,
  children
}: {
  title: string;
  subtitle?: string;
  actions?: ReactNode;
  children: ReactNode;
}) {
  const pathname = usePathname();
  const { dir, locale, toggleLocale, theme, toggleTheme } = useLanguage();
  const isRtl = dir === "rtl";
  const isDark = theme === "dark";

  return (
    <div className="app-shell" dir={dir} style={{ fontFamily: "var(--font-body)" }}>
      {/* ── Admin Sidebar ───────────────────── */}
      <aside className="sidebar" style={{ borderColor: `rgba(124,58,237,0.15)` }}>

        {/* Brand */}
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 22, padding: "6px 8px" }}>
          <div style={{
            width: 44, height: 44, borderRadius: 14, flexShrink: 0,
            background: `linear-gradient(145deg, ${ADMIN_PRIMARY}, ${ADMIN_STRONG})`,
            color: "white", display: "grid", placeItems: "center",
            boxShadow: `0 18px 32px rgba(124,58,237,0.25)`
          }}>
            <AppIcon name="shield" size={20} />
          </div>
          <div>
            <div style={{ fontFamily: "var(--font-headline)", fontWeight: 800, fontSize: 15 }}>
              {isRtl ? "لوحة المشرف" : "Super Admin"}
            </div>
            <div style={{
              display: "inline-flex", alignItems: "center", gap: 4,
              background: `rgba(124,58,237,0.12)`, color: ADMIN_PRIMARY,
              borderRadius: 999, padding: "2px 8px", fontSize: 10, fontWeight: 800,
              letterSpacing: "0.06em", marginTop: 3
            }}>
              <span style={{ width: 5, height: 5, borderRadius: "50%", background: ADMIN_PRIMARY }} />
              {isRtl ? "صلاحية كاملة" : "FULL ACCESS"}
            </div>
          </div>
        </div>

        {/* Navigation */}
        <div className="sidebar-nav">
          {navGroups.map((group) => (
            <section key={group.title} className="sidebar-group">
              <div className="sidebar-group-title">
                {isRtl ? group.title : group.titleEn}
              </div>
              <nav style={{ display: "grid", gap: 3 }}>
                {group.items.map((item) => {
                  const active = pathname === item.href || pathname.startsWith(item.href + "/");
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      style={{
                        display: "flex", alignItems: "center", gap: 11,
                        padding: "10px 13px", borderRadius: 13,
                        background: active
                          ? (isDark ? "rgba(124,58,237,0.15)" : "white")
                          : "transparent",
                        color: active ? ADMIN_PRIMARY : (isDark ? "var(--muted)" : "#000000"),
                        border: active
                          ? `1px solid ${isDark ? "rgba(124,58,237,0.25)" : "rgba(124,58,237,0.12)"}`
                          : "1px solid transparent",
                        boxShadow: active
                          ? (isDark ? "0 4px 14px rgba(0,0,0,0.3)" : "0 10px 24px rgba(124,58,237,0.10)")
                          : "none",
                        fontWeight: active ? 700 : 500, fontSize: 13.5,
                        transition: "all 0.18s ease"
                      }}
                    >
                      <AppIcon name={item.icon} size={15} />
                      <span>{isRtl ? item.label : item.labelEn}</span>
                    </Link>
                  );
                })}
              </nav>
            </section>
          ))}
        </div>

        {/* Bottom shortcut */}
        <div style={{ marginTop: "auto", paddingTop: 14, display: "flex", gap: 8 }}>
          <Link href="/dashboard" style={{ flex: 1 }}>
            <Button variant="outline" className="w-full" title={isRtl ? "الوكالة" : "Agency"}>
              <AppIcon name="building" size={15} />
            </Button>
          </Link>
        </div>
      </aside>

      {/* ── Main Content ───────────────────── */}
      <main className="content">
        <div className="page-header">
          <div>
            <h1 style={{
              fontFamily: "var(--font-headline)", fontSize: "1.85rem",
              lineHeight: 1.1, margin: 0, fontWeight: 800
            }}>
              {title}
            </h1>
            {subtitle && (
              <p className="muted" style={{ marginTop: 7, marginBottom: 0, fontSize: 14 }}>
                {subtitle}
              </p>
            )}
          </div>
          <div className="page-header-controls">
            <div className="topbar-actions">{actions}</div>
            <div className="topbar-utilities">
              <button
                type="button"
                onClick={toggleTheme}
                className="theme-toggle"
                data-checked={isDark ? "true" : "false"}
                aria-label={isDark ? "Light mode" : "Dark mode"}
                aria-pressed={isDark}
              >
                <span className="theme-toggle-thumb">
                  <AppIcon name={isDark ? "moon" : "sun"} size={13} />
                </span>
              </button>
              <Button
                variant="outline"
                size="sm"
                onClick={toggleLocale}
                aria-label={locale === "ar" ? "Switch to English" : "التحويل إلى العربية"}
                style={{ fontFamily: "var(--font-headline)", fontWeight: 700, fontSize: 12, letterSpacing: "0.08em" }}
              >
                {locale === "ar" ? "EN" : "AR"}
              </Button>
            </div>
          </div>
        </div>
        {children}
      </main>
    </div>
  );
}
