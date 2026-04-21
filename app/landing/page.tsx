"use client";

import Link from "next/link";
import { AppIcon } from "@/components/icons";
import { Button } from "@/components/ui/button";

export default function LandingPage() {
  const features = [
    {
      icon: "zap" as const,
      title: "سرعة فائقة",
      titleEn: "Lightning Fast",
      desc: "أداء عالي وفوري للحجوزات والإدارة",
      descEn: "High-speed performance for bookings and management",
      color: "#1456cc",
      bg: "rgba(20,86,204,0.10)",
    },
    {
      icon: "shield" as const,
      title: "آمن وموثوق",
      titleEn: "Secure & Reliable",
      desc: "بيانات محمية بأعلى معايير الأمان",
      descEn: "Data protected with highest security standards",
      color: "#0f9f61",
      bg: "rgba(15,159,97,0.10)",
    },
    {
      icon: "globe" as const,
      title: "دعم عالمي",
      titleEn: "Global Support",
      desc: "يدعم اللغة العربية والإنجليزية والعملات المتعددة",
      descEn: "Arabic, English, and multi-currency support",
      color: "#7c3aed",
      bg: "rgba(124,58,237,0.10)",
    },
    {
      icon: "trending-up" as const,
      title: "تحليلات قوية",
      titleEn: "Powerful Analytics",
      desc: "تقارير شاملة وبيانات محفوظة في الوقت الفعلي",
      descEn: "Comprehensive reports and real-time insights",
      color: "#c05a12",
      bg: "rgba(192,90,18,0.10)",
    },
    {
      icon: "users" as const,
      title: "إدارة الفريق",
      titleEn: "Team Management",
      desc: "تنسيق سهل مع الموظفين والوكالات الشريكة",
      descEn: "Easy coordination with staff and partners",
      color: "#d23b3b",
      bg: "rgba(210,59,59,0.10)",
    },
    {
      icon: "settings" as const,
      title: "قابل للتخصيص",
      titleEn: "Customizable",
      desc: "اضبط النظام حسب احتياجات عملك الفريدة",
      descEn: "Tailor the system to your unique needs",
      color: "#f59e0b",
      bg: "rgba(245,158,11,0.10)",
    },
  ];

  const stats = [
    { number: "5000+", label: "وكالة", labelEn: "Agencies" },
    { number: "250K+", label: "حجز", labelEn: "Bookings" },
    { number: "99.9%", label: "توفر", labelEn: "Uptime" },
    { number: "24/7", label: "دعم", labelEn: "Support" },
  ];

  return (
    <div style={{ minHeight: "100vh", background: "var(--background)" }}>
      {/* ── Navbar ── */}
      <nav
        style={{
          padding: "20px 40px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          borderBottom: "1px solid var(--border)",
          backdropFilter: "blur(18px)",
          background: "rgba(255,255,255,0.8)",
        }}
      >
        <div style={{ fontSize: 22, fontWeight: 800, color: "var(--primary)" }}>
          ✈️ TravelHub
        </div>
        <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
          <Link href="/portal/dashboard">
            <Button variant="outline" size="sm">
              تسجيل دخول
            </Button>
          </Link>
          <Link href="/admin">
            <Button size="sm" style={{ background: "#7c3aed", color: "white" }}>
              لوحة التحكم
            </Button>
          </Link>
        </div>
      </nav>

      {/* ── Hero Section ── */}
      <section
        style={{
          padding: "80px 40px",
          textAlign: "center",
          background: "linear-gradient(135deg, rgba(20,86,204,0.06), rgba(15,159,97,0.06))",
        }}
      >
        <h1 style={{ fontSize: 56, fontWeight: 900, fontFamily: "var(--font-headline)", maxWidth: 800, margin: "0 auto 20px" }}>
          منصة السفر الذكية لإدارة الحجوزات
        </h1>
        <p style={{ fontSize: 18, color: "var(--muted-foreground)", maxWidth: 700, margin: "0 auto 40px" }}>
          إدارة كاملة للحجوزات والدفع والعملاء من مكان واحد، مع أدوات تحليلات قوية وتقارير فورية
        </p>

        <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
          <Link href="/portal/dashboard">
            <Button size="sm" style={{ padding: "12px 32px", fontSize: 14, fontWeight: 700 }}>
              ابدأ الآن
            </Button>
          </Link>
          <Button variant="outline" size="sm" style={{ padding: "12px 32px", fontSize: 14, fontWeight: 700 }}>
            اطلب عرض توضيحي
          </Button>
        </div>

        {/* Stats */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 24, marginTop: 80, maxWidth: 900, margin: "80px auto 0" }}>
          {stats.map((s) => (
            <div key={s.number}>
              <div style={{ fontSize: 36, fontWeight: 900, color: "var(--primary)", fontFamily: "var(--font-headline)" }}>
                {s.number}
              </div>
              <div style={{ fontSize: 13, color: "var(--muted-foreground)", marginTop: 6 }}>
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Features Section ── */}
      <section style={{ padding: "80px 40px", maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 60 }}>
          <h2 style={{ fontSize: 42, fontWeight: 900, margin: "0 0 16px", fontFamily: "var(--font-headline)" }}>
            مميزات قوية
          </h2>
          <p style={{ fontSize: 16, color: "var(--muted-foreground)", margin: 0 }}>
            كل ما تحتاجه لتشغيل عملية سفر ناجحة
          </p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 24 }}>
          {features.map((f) => (
            <div
              key={f.icon}
              style={{
                padding: 28,
                borderRadius: 20,
                background: "rgba(255,255,255,0.88)",
                border: "1px solid var(--border)",
                boxShadow: "0 1px 3px rgba(18,32,51,0.06)",
              }}
            >
              <div style={{ width: 56, height: 56, borderRadius: 14, background: f.bg, display: "grid", placeItems: "center", color: f.color, marginBottom: 16 }}>
                <AppIcon name={f.icon} size={24} />
              </div>
              <h3 style={{ fontSize: 18, fontWeight: 700, margin: "0 0 8px", color: "var(--text)" }}>
                {f.title}
              </h3>
              <p style={{ fontSize: 14, color: "var(--muted-foreground)", margin: 0, lineHeight: 1.6 }}>
                {f.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ── CTA Section ── */}
      <section
        style={{
          padding: "80px 40px",
          background: "linear-gradient(135deg, #1456cc, #0b2f72)",
          color: "white",
          textAlign: "center",
        }}
      >
        <h2 style={{ fontSize: 42, fontWeight: 900, margin: "0 0 20px", fontFamily: "var(--font-headline)" }}>
          هل أنت مستعد للبدء؟
        </h2>
        <p style={{ fontSize: 16, margin: "0 0 40px", opacity: 0.9 }}>
          انضم إلى آلاف الوكالات الناجحة التي تثق بنا لإدارة عملياتهم
        </p>

        <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
          <Link href="/portal/dashboard">
            <Button style={{ background: "white", color: "#1456cc", fontWeight: 700, padding: "12px 32px" }}>
              سجل مجانا الآن
            </Button>
          </Link>
          <Button style={{ background: "rgba(255,255,255,0.2)", color: "white", fontWeight: 700, padding: "12px 32px", border: "1px solid rgba(255,255,255,0.4)" }}>
            اتصل بنا
          </Button>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer
        style={{
          padding: "40px",
          borderTop: "1px solid var(--border)",
          background: "rgba(255,255,255,0.88)",
          textAlign: "center",
          color: "var(--muted-foreground)",
          fontSize: 13,
        }}
      >
        <p style={{ margin: 0 }}>
          © 2026 TravelHub. جميع الحقوق محفوظة.
        </p>
      </footer>
    </div>
  );
}
