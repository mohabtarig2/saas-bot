"use client";

import { useState } from "react";
import Link from "next/link";
import { AppShell } from "@/components/app-shell";
import { AppIcon } from "@/components/icons";
import { useLanguage } from "@/components/language-provider";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";

const avatarGradients = [
  "linear-gradient(135deg,#1456cc,#3b82f6)",
  "linear-gradient(135deg,#0f9f61,#34d399)",
  "linear-gradient(135deg,#7c3aed,#a78bfa)",
  "linear-gradient(135deg,#c05a12,#fb923c)",
  "linear-gradient(135deg,#0891b2,#22d3ee)",
];

export default function DashboardPage() {
  const { t, dir } = useLanguage();
  const [alertDismissed, setAlertDismissed] = useState(false);
  const d = t.dashboard;
  const isRtl = dir === "rtl";

  const kpiCards = [
    { label: d.totalConversations, value: "8,432", delta: "+12%", icon: "message-circle" as const, color: "#1456cc", bg: "rgba(20,86,204,0.09)" },
    { label: d.completedBookings,  value: "1,204", delta: "+8%",  icon: "trending-up"    as const, color: "#0f9f61", bg: "rgba(15,159,97,0.09)" },
    { label: d.activeClients,      value: "3,581", delta: "+5%",  icon: "users"          as const, color: "#7c3aed", bg: "rgba(124,58,237,0.09)" },
    { label: d.responseRate,       value: "94.7%", delta: "+2%",  icon: "phone-call"     as const, color: "#c05a12", bg: "rgba(192,90,18,0.09)" },
  ];

  const recentConversations = [
    { name: "أحمد عبدالله",   nameEn: "Ahmed Abdullah",      phone: "+966 50 123 4567", requestAr: "حجز رحلة إلى دبي - 3 أشخاص",      requestEn: "Book a trip to Dubai – 3 persons",    statusKey: "completed" as const, time: isRtl ? "منذ دقيقتين"   : "2 mins ago"   },
    { name: "سارة الفارسي",   nameEn: "Sara Al-Farsi",        phone: "+966 55 987 6543", requestAr: "استفسار عن باقة العمرة",            requestEn: "Inquiry about Umrah package",          statusKey: "processing" as const, time: isRtl ? "منذ 15 دقيقة"  : "15 mins ago"  },
    { name: "محمد الزهراني",  nameEn: "Mohammed Al-Zahrani",  phone: "+966 54 321 0987", requestAr: "إلغاء حجز فندق باريس",             requestEn: "Cancel Paris hotel booking",           statusKey: "pending"   as const, time: isRtl ? "منذ ساعة"       : "1 hour ago"   },
    { name: "نورة العتيبي",   nameEn: "Noura Al-Otaibi",      phone: "+966 56 654 3210", requestAr: "حجز رحلة عائلية إلى تركيا",        requestEn: "Family trip booking to Turkey",        statusKey: "completed" as const, time: isRtl ? "منذ ساعتين"    : "2 hours ago"  },
    { name: "خالد المطيري",   nameEn: "Khaled Al-Mutairi",    phone: "+966 50 111 2233", requestAr: "استفسار عن تأشيرة بريطانيا",       requestEn: "UK visa inquiry",                      statusKey: "new"       as const, time: isRtl ? "منذ 3 ساعات"   : "3 hours ago"  },
  ];

  const topDestinations = [
    { city: isRtl ? "دبي"       : "Dubai",    flag: "🇦🇪", bookings: 342, percent: 85 },
    { city: isRtl ? "إسطنبول"   : "Istanbul", flag: "🇹🇷", bookings: 289, percent: 72 },
    { city: isRtl ? "باريس"     : "Paris",    flag: "🇫🇷", bookings: 198, percent: 50 },
    { city: isRtl ? "لندن"      : "London",   flag: "🇬🇧", bookings: 167, percent: 42 },
    { city: isRtl ? "مالديف"    : "Maldives", flag: "🇲🇻", bookings: 124, percent: 31 },
  ];

  const weeklyMessages = d.days.map((day, i) => ({
    day,
    count: [320, 480, 390, 610, 720, 280, 410][i],
  }));
  const maxMessages = Math.max(...weeklyMessages.map((m) => m.count));

  const statusMeta: Record<string, { className: string; dot: string }> = {
    completed:  { className: "bg-emerald-50 text-emerald-700 border-emerald-200", dot: "#10b981" },
    processing: { className: "bg-blue-50 text-blue-700 border-blue-200",         dot: "#3b82f6" },
    pending:    { className: "bg-amber-50 text-amber-700 border-amber-200",       dot: "#f59e0b" },
    new:        { className: "bg-purple-50 text-purple-700 border-purple-200",    dot: "#8b5cf6" },
  };

  const overdueInitials = isRtl ? ["أ", "س", "م", "ن", "خ"] : ["A", "S", "M", "N", "K"];

  return (
    <AppShell
      title={d.title}
      subtitle={d.subtitle}
      actions={
        <>
          <Button variant="outline" size="sm" className="gap-1.5">
            <AppIcon name="download" size={14} />
            {d.exportReport}
          </Button>
          <Button size="sm" className="gap-1.5">
            <AppIcon name="send" size={14} />
            {d.sendCampaign}
          </Button>
        </>
      }
    >
      <div className="section-grid">

        {/* Overdue Follow-up Alert */}
        {!alertDismissed && (
          <div style={{
            display: "flex", alignItems: "center", gap: 16,
            padding: "16px 20px", borderRadius: 16,
            background: "var(--danger-soft)",
            border: "1.5px solid rgba(210,59,59,0.18)",
          }}>
            <div className="alert-pulse" style={{
              width: 42, height: 42, borderRadius: 12, flexShrink: 0,
              background: "linear-gradient(135deg, #d23b3b, #b02c2c)",
              display: "grid", placeItems: "center", color: "white",
              boxShadow: "0 6px 16px rgba(210,59,59,0.28)",
            }}>
              <AppIcon name="bell" size={18} />
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontWeight: 700, fontSize: 14.5, color: "var(--danger)" }}>
                {isRtl ? "تنبيه: 5 عملاء يحتاجون متابعة عاجلة" : "Alert: 5 clients need urgent follow-up"}
              </div>
              <div className="muted" style={{ fontSize: 12.5, marginTop: 2 }}>
                {isRtl ? "لم يُتواصل معهم منذ أكثر من 3 أيام" : "Haven't been contacted in over 3 days"}
              </div>
            </div>
            <div style={{ display: "flex", flexShrink: 0 }}>
              {overdueInitials.map((initial, i) => (
                <div key={i} style={{
                  width: 30, height: 30, borderRadius: "50%",
                  background: `hsl(${355 + i * 6}, 62%, ${42 + i * 4}%)`,
                  color: "white", display: "grid", placeItems: "center",
                  fontSize: 11, fontWeight: 700,
                  marginInlineStart: i === 0 ? 0 : -8,
                  border: "2px solid var(--danger-soft)",
                  position: "relative", zIndex: overdueInitials.length - i,
                }}>
                  {initial}
                </div>
              ))}
            </div>
            <Link href="/crm">
              <Button size="sm" className="gap-1.5 shrink-0" style={{ background: "var(--danger)", border: "none" }}>
                <AppIcon name="users2" size={13} />
                {isRtl ? "متابعة الآن" : "Follow up now"}
              </Button>
            </Link>
            <button
              onClick={() => setAlertDismissed(true)}
              style={{
                width: 28, height: 28, borderRadius: "50%", flexShrink: 0,
                background: "rgba(210,59,59,0.1)", border: "1px solid rgba(210,59,59,0.18)",
                cursor: "pointer", color: "var(--danger)",
                display: "grid", placeItems: "center", fontSize: 12,
              }}
              aria-label={isRtl ? "إغلاق" : "Dismiss"}
            >
              ✕
            </button>
          </div>
        )}

        {/* KPI Cards */}
        <div className="grid-4">
          {kpiCards.map((card) => (
            <div key={card.label} className="stat-card" style={{ position: "relative", overflow: "hidden" }}>
              <div style={{
                position: "absolute", top: 0, insetInlineEnd: 0,
                width: 60, height: 60, background: card.bg,
                borderRadius: dir === "rtl" ? "0 18px 0 56px" : "18px 0 56px 0",
              }} />
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14 }}>
                <div style={{ width: 38, height: 38, borderRadius: 10, background: card.color, display: "grid", placeItems: "center", color: "white" }}>
                  <AppIcon name={card.icon} size={17} />
                </div>
                <span style={{ fontSize: 11, fontWeight: 600, color: "#0f9f61", background: "rgba(15,159,97,0.10)", padding: "3px 8px", borderRadius: 999 }}>
                  {card.delta}
                </span>
              </div>
              <div style={{ fontSize: 11.5, color: "var(--muted-foreground)", marginBottom: 3 }}>{card.label}</div>
              <div style={{ fontSize: 24, fontWeight: 800, fontFamily: "var(--font-headline)", letterSpacing: "-0.03em" }}>{card.value}</div>
            </div>
          ))}
        </div>

        {/* Chart + Destinations */}
        <div className="grid-2-1">
          {/* Weekly Messages Chart */}
          <div className="panel" style={{ padding: 28 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
              <div>
                <div style={{ fontWeight: 700, fontSize: 15.5 }}>{d.weeklyMessages}</div>
                <div className="muted" style={{ fontSize: 12.5, marginTop: 3 }}>{d.weeklySubtitle}</div>
              </div>
              <span style={{ background: "rgba(20,86,204,0.08)", color: "var(--primary)", borderRadius: 999, padding: "5px 12px", fontSize: 12.5, fontWeight: 700 }}>
                {d.totalMessages}
              </span>
            </div>
            <div style={{ display: "flex", alignItems: "flex-end", gap: 10, height: 150, padding: "0 4px" }}>
              {weeklyMessages.map((item) => {
                const heightPct = (item.count / maxMessages) * 100;
                const isPeak = item.count === maxMessages;
                return (
                  <div key={item.day} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
                    <div style={{ fontSize: 10.5, color: "var(--muted-foreground)", fontWeight: 600 }}>{item.count}</div>
                    <div style={{ width: "100%", flex: 1, display: "flex", alignItems: "flex-end" }}>
                      <div style={{
                        width: "100%", height: `${heightPct}%`, minHeight: 8,
                        background: isPeak
                          ? "linear-gradient(180deg, var(--primary), oklch(0.37 0.18 264))"
                          : "linear-gradient(180deg, rgba(20,86,204,0.22), rgba(20,86,204,0.08))",
                        borderRadius: "6px 6px 3px 3px",
                        transition: "height 0.4s cubic-bezier(.4,0,.2,1)",
                      }} />
                    </div>
                    <div style={{ fontSize: 10.5, color: "var(--muted-foreground)", whiteSpace: "nowrap" }}>{item.day}</div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Top Destinations */}
          <div className="panel" style={{ padding: 28 }}>
            <div style={{ fontWeight: 700, fontSize: 15.5, marginBottom: 4 }}>{d.topDestinations}</div>
            <div className="muted" style={{ fontSize: 12.5, marginBottom: 20 }}>{d.thisMonth}</div>
            <div style={{ display: "grid", gap: 16 }}>
              {topDestinations.map((dest) => (
                <div key={dest.city}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6, fontSize: 13.5, fontWeight: 600 }}>
                    <span>{dest.flag} {dest.city}</span>
                    <span className="muted" style={{ fontWeight: 500, fontSize: 12.5 }}>{dest.bookings} {d.bookings}</span>
                  </div>
                  <div className="metric-bar">
                    <span style={{ width: `${dest.percent}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Hero Banner */}
        <div className="panel hero-card" style={{ padding: "28px 32px", borderRadius: 20, display: "flex", alignItems: "center", justifyContent: "space-between", gap: 24 }}>
          <div>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 7, background: "rgba(255,255,255,0.15)", borderRadius: 999, padding: "5px 13px", fontSize: 12.5, fontWeight: 600, marginBottom: 12 }}>
              <AppIcon name="sparkles" size={13} />
              {d.aiActive}
            </div>
            <h2 style={{ margin: 0, fontSize: 21, fontWeight: 800, marginBottom: 8, fontFamily: "var(--font-headline)" }}>{d.botTitle}</h2>
            <p style={{ margin: 0, opacity: 0.75, fontSize: 13.5, maxWidth: 420 }}>{d.botDesc}</p>
          </div>
          <div style={{ display: "flex", gap: 10, flexShrink: 0 }}>
            <Button variant="outline" className="gap-1.5 text-white border-white/30 hover:bg-white/20 hover:text-white"
              style={{ background: "rgba(255,255,255,0.15)" }}>
              <AppIcon name="sparkles" size={14} />
              {d.trainBot}
            </Button>
            <Button className="gap-1.5" style={{ background: "white", color: "#1456cc", border: "none" }}>
              <AppIcon name="bar-chart-3" size={14} />
              {d.viewReports}
            </Button>
          </div>
        </div>

        {/* Recent Conversations */}
        <div className="panel" style={{ padding: 0, overflow: "hidden" }}>
          <div style={{ padding: "20px 24px", display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "1px solid var(--border)" }}>
            <div>
              <div style={{ fontWeight: 700, fontSize: 15.5 }}>{d.recentConversations}</div>
              <div className="muted" style={{ fontSize: 12.5, marginTop: 3 }}>{d.recentSubtitle}</div>
            </div>
            <Button variant="outline" size="sm" className="h-8 text-xs">{d.viewAll}</Button>
          </div>
          <div className="table-wrap">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>{d.colClient}</TableHead>
                  <TableHead>{d.colPhone}</TableHead>
                  <TableHead>{d.colRequest}</TableHead>
                  <TableHead>{d.colStatus}</TableHead>
                  <TableHead>{d.colTime}</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {recentConversations.map((conv, idx) => {
                  const s = statusMeta[conv.statusKey];
                  return (
                    <TableRow key={conv.phone}>
                      <TableCell>
                        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                          <div style={{
                            width: 34, height: 34, borderRadius: 999,
                            background: avatarGradients[idx % avatarGradients.length],
                            color: "white", display: "grid", placeItems: "center",
                            fontSize: 13, fontWeight: 700, flexShrink: 0,
                          }}>
                            {(dir === "rtl" ? conv.name : conv.nameEn).charAt(0)}
                          </div>
                          <span style={{ fontWeight: 600 }}>{dir === "rtl" ? conv.name : conv.nameEn}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <span dir="ltr" style={{ fontFamily: "var(--font-mono)", fontSize: 12.5, color: "var(--muted-foreground)" }}>{conv.phone}</span>
                      </TableCell>
                      <TableCell style={{ maxWidth: 240, fontSize: 13 }}>{dir === "rtl" ? conv.requestAr : conv.requestEn}</TableCell>
                      <TableCell>
                        <Badge variant="outline" className={s.className} style={{ fontSize: 11.5, gap: 5 }}>
                          <span style={{ width: 6, height: 6, borderRadius: 999, background: s.dot, display: "inline-block", flexShrink: 0 }} />
                          {d[conv.statusKey]}
                        </Badge>
                      </TableCell>
                      <TableCell className="muted" style={{ fontSize: 12.5 }}>{conv.time}</TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
