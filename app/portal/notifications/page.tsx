"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AppShell } from "@/components/app-shell";
import { AppIcon } from "@/components/icons";
import { useLanguage } from "@/components/language-provider";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { getNotifications, type AdminNotif } from "@/lib/notifications-store";

/* ── icon map per notif type ── */
const TYPE_META: Record<string, { icon: "settings" | "sparkles" | "bell" | "megaphone"; color: string; bg: string; labelAr: string; labelEn: string }> = {
  maintenance: { icon: "settings",  color: "#c05a12", bg: "rgba(192,90,18,0.10)",   labelAr: "صيانة",    labelEn: "Maintenance" },
  feature:     { icon: "sparkles",  color: "#7c3aed", bg: "rgba(124,58,237,0.10)", labelAr: "ميزة جديدة", labelEn: "New Feature"  },
  alert:       { icon: "bell",      color: "#ef4444", bg: "rgba(239,68,68,0.10)",  labelAr: "تنبيه",    labelEn: "Alert"        },
  custom:      { icon: "megaphone", color: "#1456cc", bg: "rgba(20,86,204,0.10)",  labelAr: "إشعار",    labelEn: "Notice"       },
};

const IMPACT_META: Record<string, { className: string }> = {
  minor:    { className: "bg-amber-50 text-amber-700 border-amber-200" },
  major:    { className: "bg-orange-50 text-orange-700 border-orange-200" },
  critical: { className: "bg-red-50 text-red-700 border-red-200" },
};

const localNotifications = [
  {
    type: "priority",
    titleAr: "عميل VIP ينتظر تأكيد الحجز",
    titleEn: "VIP client waiting for booking confirmation",
    bodyAr: "العميل ناصر السبيعي فتح محادثة جديدة ويحتاج اعتمادًا يدويًا خلال 10 دقائق.",
    bodyEn: "Nasser Al-Subaie opened a new conversation and needs manual approval within 10 minutes.",
    timeAr: "الآن",
    timeEn: "Now",
    tone: "#c05a12",
    bg: "rgba(192,90,18,0.08)",
    icon: "ticket" as const,
  },
  {
    type: "sync",
    titleAr: "تمت مزامنة واتساب بنجاح",
    titleEn: "WhatsApp sync completed successfully",
    bodyAr: "تم استلام آخر 128 رسالة وتحديث حالاتها دون فقد.",
    bodyEn: "The last 128 messages were imported and statuses updated without loss.",
    timeAr: "قبل 6 دقائق",
    timeEn: "6 minutes ago",
    tone: "#1456cc",
    bg: "rgba(20,86,204,0.08)",
    icon: "message-circle" as const,
  },
  {
    type: "campaign",
    titleAr: "نتائج حملة الربيع تجاوزت الهدف",
    titleEn: "Spring campaign exceeded target",
    bodyAr: "معدل الفتح وصل إلى 48% مع 92 نقره على رابط الحجز.",
    bodyEn: "Open rate reached 48% with 92 booking link clicks.",
    timeAr: "قبل 19 دقيقة",
    timeEn: "19 minutes ago",
    tone: "#0f9f61",
    bg: "rgba(15,159,97,0.08)",
    icon: "send" as const,
  },
  {
    type: "ops",
    titleAr: "موظف جديد يحتاج استكمال الصلاحيات",
    titleEn: "New staff member needs permission setup",
    bodyAr: "تمت إضافة ريم العتيبي ولكن صلاحيات CRM والتذاكر ما زالت غير مفعلة.",
    bodyEn: "Reem Al-Otaibi was added, but CRM and ticket permissions are still disabled.",
    timeAr: "قبل 42 دقيقة",
    timeEn: "42 minutes ago",
    tone: "#7c3aed",
    bg: "rgba(124,58,237,0.08)",
    icon: "users" as const,
  },
  {
    type: "client",
    titleAr: "العميل سارة طلبت تعديل الملف",
    titleEn: "Sara requested a profile update",
    bodyAr: "تم طلب تحديث البريد الإلكتروني واللغة المفضلة من خلال المحادثة.",
    bodyEn: "A request came in to update email and preferred language from chat.",
    timeAr: "قبل ساعة",
    timeEn: "1 hour ago",
    tone: "#1456cc",
    bg: "rgba(20,86,204,0.08)",
    icon: "mail" as const,
  },
];

function formatRelative(iso: string | null, isArabic: boolean): string {
  if (!iso) return "";
  const diff = Date.now() - new Date(iso).getTime();
  const m = Math.floor(diff / 60000);
  if (m < 1) return isArabic ? "الآن" : "Just now";
  if (m < 60) return isArabic ? `قبل ${m} دقيقة` : `${m} min ago`;
  const h = Math.floor(m / 60);
  if (h < 24) return isArabic ? `قبل ${h} ساعة` : `${h} hr ago`;
  return isArabic ? `قبل ${Math.floor(h / 24)} يوم` : `${Math.floor(h / 24)} day(s) ago`;
}

export default function NotificationsPage() {
  const { locale } = useLanguage();
  const isArabic = locale === "ar";

  const [adminNotifs, setAdminNotifs] = useState<AdminNotif[]>([]);
  const [dismissed, setDismissed] = useState<Set<string>>(new Set());

  useEffect(() => {
    const all = getNotifications();
    const sent = all.filter((n) => n.status === "sent");
    setAdminNotifs(sent);
  }, []);

  const visible = adminNotifs.filter((n) => !dismissed.has(n.id));
  const hasMaintenance = visible.some((n) => n.type === "maintenance");

  const title = isArabic ? "الإشعارات" : "Notifications";
  const subtitle = isArabic
    ? "تابع التنبيهات المهمة، أحداث المزامنة، والمهام التي تحتاج تدخلًا سريعًا."
    : "Track important alerts, sync events, and tasks that need fast intervention.";

  const metrics = [
    {
      label: isArabic ? "غير المقروءة" : "Unread",
      value: String(6 + visible.length).padStart(2, "0"),
      detail: isArabic ? `${visible.length} من الإدارة` : `${visible.length} from admin`,
      icon: "bell" as const,
      bg: "rgba(20,86,204,0.08)",
      color: "#1456cc",
    },
    {
      label: isArabic ? "تم حلها اليوم" : "Resolved Today",
      value: "18",
      detail: isArabic ? "بمتوسط 11 دقيقة" : "11 min average",
      icon: "sparkles" as const,
      bg: "rgba(15,159,97,0.08)",
      color: "#0f9f61",
    },
    {
      label: isArabic ? "مرتبطة بالعملاء" : "Client Related",
      value: "12",
      detail: isArabic ? "ملفات، مدفوعات، وتحديثات" : "Profiles, billing, and updates",
      icon: "users2" as const,
      bg: "rgba(124,58,237,0.08)",
      color: "#7c3aed",
    },
  ];

  const filterPills = [
    isArabic ? "الكل" : "All",
    isArabic ? "أولوية عالية" : "Priority",
    isArabic ? "الواتساب" : "WhatsApp",
    isArabic ? "العملاء" : "Clients",
    isArabic ? "العمليات" : "Operations",
  ];

  return (
    <AppShell
      title={title}
      subtitle={subtitle}
      actions={
        <>
          <Button variant="outline" size="sm" className="gap-1.5">
            <AppIcon name="history" size={15} />
            {isArabic ? "أرشفة القديمة" : "Archive Old"}
          </Button>
          <Link href="/account">
            <Button size="sm" className="gap-1.5">
              <AppIcon name="settings" size={15} />
              {isArabic ? "فتح الحساب" : "Open Account"}
            </Button>
          </Link>
        </>
      }
    >
      <div className="section-grid">
        {/* KPI cards */}
        <div className="grid-3">
          {metrics.map((metric) => (
            <section key={metric.label} className="stat-card" style={{ background: metric.bg }}>
              <div style={{ display: "flex", alignItems: "start", justifyContent: "space-between", gap: 16 }}>
                <div>
                  <div className="muted" style={{ fontSize: 12, textTransform: "uppercase", letterSpacing: "0.08em" }}>
                    {metric.label}
                  </div>
                  <div style={{ margin: "8px 0 6px", fontSize: 34, fontWeight: 800, fontFamily: "var(--font-headline)" }}>
                    {metric.value}
                  </div>
                  <div style={{ color: metric.color, fontWeight: 700, fontSize: 13 }}>{metric.detail}</div>
                </div>
                <div style={{ width: 48, height: 48, borderRadius: 16, display: "grid", placeItems: "center", background: "rgba(255,255,255,0.86)", color: metric.color }}>
                  <AppIcon name={metric.icon} size={20} />
                </div>
              </div>
            </section>
          ))}
        </div>

        {/* ── Admin broadcast banner (maintenance only) ── */}
        {hasMaintenance && (
          <div style={{ background: "rgba(192,90,18,0.07)", border: "1.5px solid rgba(192,90,18,0.25)", borderRadius: 16, padding: "14px 20px", display: "flex", alignItems: "center", gap: 12 }}>
            <span style={{ width: 36, height: 36, borderRadius: 10, background: "rgba(192,90,18,0.15)", display: "grid", placeItems: "center", color: "#c05a12", flexShrink: 0 }}>
              <AppIcon name="settings" size={17} />
            </span>
            <div style={{ flex: 1, fontSize: 13.5, fontWeight: 600, color: "#92400e" }}>
              {isArabic
                ? "يوجد إشعار صيانة مجدول — راجع التفاصيل أدناه"
                : "There is a scheduled maintenance notice — see details below"}
            </div>
            <Badge variant="outline" className="bg-amber-50 text-amber-700 border-amber-200" style={{ fontSize: 11 }}>
              {isArabic ? "صيانة" : "Maintenance"}
            </Badge>
          </div>
        )}

        {/* ── Admin notifications section ── */}
        {visible.length > 0 && (
          <section className="panel" style={{ padding: 0, overflow: "hidden" }}>
            <div style={{ padding: "12px 20px", borderBottom: "1px solid var(--border)", display: "flex", alignItems: "center", gap: 10 }}>
              <span style={{ width: 28, height: 28, borderRadius: 8, background: "#7c3aed", display: "grid", placeItems: "center", color: "white" }}>
                <AppIcon name="megaphone" size={13} />
              </span>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 700, fontSize: 14 }}>{isArabic ? "إشعارات الإدارة" : "Admin Broadcasts"}</div>
                <div style={{ fontSize: 12, color: "var(--muted-foreground)" }}>
                  {isArabic ? `${visible.length} إشعار من المنصة` : `${visible.length} platform notice${visible.length !== 1 ? "s" : ""}`}
                </div>
              </div>
            </div>

            <div style={{ display: "grid", gap: 0 }}>
              {visible.map((n, i) => {
                const meta = TYPE_META[n.type] ?? TYPE_META.custom;
                const isLast = i === visible.length - 1;
                return (
                  <article
                    key={n.id}
                    style={{
                      display: "grid",
                      gridTemplateColumns: "52px minmax(0,1fr) auto",
                      gap: 16,
                      alignItems: "start",
                      padding: "18px 20px",
                      borderBottom: isLast ? "none" : "1px solid var(--border)",
                    }}
                  >
                    <div style={{ width: 52, height: 52, borderRadius: 16, display: "grid", placeItems: "center", background: meta.bg, color: meta.color }}>
                      <AppIcon name={meta.icon} size={21} />
                    </div>

                    <div>
                      <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap", marginBottom: 6 }}>
                        <strong style={{ fontSize: 15 }}>{isArabic ? n.titleAr : n.titleEn}</strong>
                        <Badge variant="outline" style={{ fontSize: 11, background: meta.bg, color: meta.color, borderColor: "transparent" }}>
                          {isArabic ? meta.labelAr : meta.labelEn}
                        </Badge>
                        {n.maintImpact && (
                          <Badge variant="outline" className={IMPACT_META[n.maintImpact]?.className} style={{ fontSize: 11 }}>
                            {n.maintImpact === "minor" ? (isArabic ? "تأثير بسيط" : "Minor")
                              : n.maintImpact === "major" ? (isArabic ? "تأثير كبير" : "Major")
                              : (isArabic ? "حرج" : "Critical")}
                          </Badge>
                        )}
                      </div>
                      <p className="muted" style={{ margin: 0, lineHeight: 1.7, fontSize: 13.5 }}>
                        {isArabic ? n.bodyAr : n.bodyEn}
                      </p>
                      {n.maintStart && n.maintEnd && (
                        <div style={{ marginTop: 8, display: "flex", gap: 16, fontSize: 12, color: "#c05a12", fontWeight: 600 }}>
                          <span>
                            {isArabic ? "البداية: " : "Start: "}
                            {new Date(n.maintStart).toLocaleString(isArabic ? "ar-SA" : "en-US", { dateStyle: "medium", timeStyle: "short" })}
                          </span>
                          <span>
                            {isArabic ? "النهاية: " : "End: "}
                            {new Date(n.maintEnd).toLocaleString(isArabic ? "ar-SA" : "en-US", { dateStyle: "medium", timeStyle: "short" })}
                          </span>
                        </div>
                      )}
                      {n.target !== "all" && Array.isArray(n.target) && (
                        <div style={{ marginTop: 6, fontSize: 12, color: "var(--muted-foreground)" }}>
                          {isArabic ? "مخصص لـ: " : "Targeted: "}
                          {n.target.join("، ")}
                        </div>
                      )}
                    </div>

                    <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 10 }}>
                      <span className="muted" style={{ fontSize: 12, whiteSpace: "nowrap" }}>
                        {n.sentAt ? formatRelative(n.sentAt, isArabic) : ""}
                      </span>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-7 text-xs text-muted-foreground"
                        onClick={() => setDismissed((prev) => new Set([...prev, n.id]))}
                      >
                        {isArabic ? "إخفاء" : "Dismiss"}
                      </Button>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        )}

        {/* ── Activity notifications ── */}
        <section className="panel" style={{ padding: 24 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16, marginBottom: 18, flexWrap: "wrap" }}>
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
              {filterPills.map((pill, index) => (
                <Button
                  key={pill}
                  variant="outline"
                  size="sm"
                  style={{
                    background: index === 0 ? "rgba(20,86,204,0.08)" : undefined,
                    color: index === 0 ? "var(--primary)" : undefined,
                    borderColor: index === 0 ? "rgba(20,86,204,0.25)" : undefined,
                  }}
                >
                  {pill}
                </Button>
              ))}
            </div>
            <Button variant="outline" size="sm" className="gap-1.5">
              <AppIcon name="sparkles" size={14} />
              {isArabic ? "تعليم الكل كمقروء" : "Mark All Read"}
            </Button>
          </div>

          <div style={{ display: "grid", gap: 16 }}>
            {localNotifications.map((item) => (
              <article
                key={item.titleAr}
                style={{
                  display: "grid",
                  gridTemplateColumns: "56px minmax(0, 1fr) auto",
                  gap: 18,
                  alignItems: "start",
                  padding: 20,
                  borderRadius: 24,
                  border: "1px solid var(--border)",
                  background: "rgba(255,255,255,0.88)",
                }}
              >
                <div style={{ width: 56, height: 56, borderRadius: 18, display: "grid", placeItems: "center", background: item.bg, color: item.tone }}>
                  <AppIcon name={item.icon} size={22} />
                </div>

                <div>
                  <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8, flexWrap: "wrap" }}>
                    <strong style={{ fontSize: 16 }}>{isArabic ? item.titleAr : item.titleEn}</strong>
                    <span className="badge" style={{ background: item.bg, color: item.tone }}>
                      {isArabic ? "جديد" : "New"}
                    </span>
                  </div>
                  <p className="muted" style={{ margin: 0, lineHeight: 1.7 }}>
                    {isArabic ? item.bodyAr : item.bodyEn}
                  </p>
                </div>

                <div style={{ textAlign: "end" }}>
                  <div className="muted" style={{ fontSize: 12, marginBottom: 12 }}>
                    {isArabic ? item.timeAr : item.timeEn}
                  </div>
                  <Button variant="outline" size="sm">
                    {isArabic ? "فتح" : "Open"}
                  </Button>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </AppShell>
  );
}
