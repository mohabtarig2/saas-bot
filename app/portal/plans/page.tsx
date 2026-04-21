"use client";

import { useState, useEffect } from "react";
import { AppShell } from "@/components/app-shell";
import { AppIcon } from "@/components/icons";
import { useLanguage } from "@/components/language-provider";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { getPlanDiscounts, validateCoupon, incrementCouponUsage, type StoredCoupon } from "@/lib/plans-store";

/* admin plan name → dashboard plan id */
const DISCOUNT_MAP: Record<string, string> = {
  Starter: "starter",
  Growth: "pro",
  Enterprise: "enterprise",
};

export default function PlansPage() {
  const { dir } = useLanguage();
  const [billingCycle, setBillingCycle] = useState<"monthly" | "yearly">("yearly");
  const [discounts, setDiscounts] = useState<Record<string, number>>({});
  const [couponCode, setCouponCode] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState<StoredCoupon | null>(null);
  const [couponError, setCouponError] = useState("");
  const [couponSuccess, setCouponSuccess] = useState(false);
  const isRtl = dir === "rtl";

  function applyCoupon() {
    if (!couponCode.trim()) return;
    setCouponError("");
    const c = validateCoupon(couponCode, "all");
    if (!c) {
      setCouponError(isRtl ? "الكوبون غير صالح أو منتهي الصلاحية" : "Invalid or expired coupon code");
      return;
    }
    setAppliedCoupon(c);
    setCouponSuccess(true);
    incrementCouponUsage(c.code);
  }

  function removeCoupon() {
    setAppliedCoupon(null);
    setCouponCode("");
    setCouponSuccess(false);
    setCouponError("");
  }

  useEffect(() => {
    const raw = getPlanDiscounts();
    /* convert { "Starter": 15 } → { "starter": 15 } */
    const mapped: Record<string, number> = {};
    for (const [adminName, pct] of Object.entries(raw)) {
      const id = DISCOUNT_MAP[adminName];
      if (id && pct > 0) mapped[id] = pct;
    }
    setDiscounts(mapped);
  }, []);

  const t = {
    title: isRtl ? "الباقات والاشتراكات" : "Plans & Subscriptions",
    subtitle: isRtl ? "قم بترقية باقتك للوصول إلى ميزات أكثر وتنمية أعمالك" : "Upgrade your plan to access more features and grow your business",
    monthly: isRtl ? "شهري" : "Monthly",
    yearly: isRtl ? "سنوي" : "Yearly",
    save20: isRtl ? "وفر 20%" : "Save 20%",
    currentPlan: isRtl ? "باقتك الحالية" : "Current Plan",
    upgrade: isRtl ? "ترقية الباقة" : "Upgrade Plan",
    contactSales: isRtl ? "تواصل مع المبيعات" : "Contact Sales",
    sar: isRtl ? "ر.س / شهر" : "SAR / mo",
    sarYearly: isRtl ? "ر.س / سنة" : "SAR / yr",
    
    plans: [
      {
        id: "starter",
        name: isRtl ? "الأساسية" : "Starter",
        desc: isRtl ? "مثالية للوكالات الناشئة والمكاتب الصغيرة" : "Perfect for emerging agencies and small offices",
        priceMonthly: 199,
        priceYearly: 1990,
        features: isRtl ? [
          "5 مستخدمين",
          "5,000 محادثة واتساب / شهر",
          "التكامل الأساسي",
          "دعم عبر البريد الإلكتروني"
        ] : [
          "5 Users",
          "5,000 WA conversations / mo",
          "Basic Integration",
          "Email Support"
        ],
        icon: "zap",
        popular: false
      },
      {
        id: "pro",
        name: isRtl ? "الاحترافية" : "Professional",
        desc: isRtl ? "للوكالات المتنامية التي تحتاج لأدوات أتمتة متقدمة" : "For growing agencies needing advanced automation",
        priceMonthly: 499,
        priceYearly: 4790,
        features: isRtl ? [
          "مستخدمين لا محدود",
          "25,000 محادثة واتساب / شهر",
          "الرد التلقائي بالذكاء الاصطناعي",
          "ربط مفتوح مع CRM",
          "دعم فني على مدار الساعة"
        ] : [
          "Unlimited Users",
          "25,000 WA conversations / mo",
          "AI Auto-reply bot",
          "Open CRM integrations",
          "24/7 Priority Support"
        ],
        icon: "rocket",
        popular: true
      },
      {
        id: "enterprise",
        name: isRtl ? "المؤسسات" : "Enterprise",
        desc: isRtl ? "حلول مخصصة للشركات السياحية الكبرى" : "Custom solutions for large travel corporations",
        priceMonthly: 1299,
        priceYearly: 12470,
        features: isRtl ? [
          "كل مميزات باقة الاحترافية",
          "محادثات غير محدودة",
          "تدريب مخصص للذكاء الاصطناعي",
          "خوادم واتساب مخصصة",
          "مدير حساب شخصي"
        ] : [
          "All Pro features",
          "Unlimited conversations",
          "Custom AI training",
          "Dedicated WA servers",
          "Personal Account Manager"
        ],
        icon: "building",
        popular: false
      }
    ]
  };

  return (
    <AppShell title={t.title} subtitle={t.subtitle}>
      
      {/* Billing Toggle */}
      <div style={{ display: "flex", justifyContent: "center", marginBottom: 40, marginTop: 10 }}>
        <div style={{ 
          display: "flex", alignItems: "center", gap: 6, 
          padding: 6, borderRadius: 999, 
          background: "var(--surface)", border: "1px solid var(--border)",
          boxShadow: "0 2px 10px rgba(18,32,51,0.03)"
        }}>
          <button
            onClick={() => setBillingCycle("monthly")}
            style={{
              padding: "10px 24px", borderRadius: 999, border: 0,
              background: billingCycle === "monthly" ? "var(--primary)" : "transparent",
              color: billingCycle === "monthly" ? "white" : "var(--muted-foreground)",
              fontWeight: 700, fontSize: 14, cursor: "pointer",
              transition: "all 0.2s ease"
            }}
          >
            {t.monthly}
          </button>
          <button
            onClick={() => setBillingCycle("yearly")}
            style={{
              padding: "10px 24px", borderRadius: 999, border: 0,
              background: billingCycle === "yearly" ? "var(--primary)" : "transparent",
              color: billingCycle === "yearly" ? "white" : "var(--muted-foreground)",
              fontWeight: 700, fontSize: 14, cursor: "pointer",
              display: "flex", alignItems: "center", gap: 8,
              transition: "all 0.2s ease"
            }}
          >
            {t.yearly}
            <span style={{ 
              background: billingCycle === "yearly" ? "rgba(255,255,255,0.2)" : "var(--secondary-soft)", 
              color: billingCycle === "yearly" ? "white" : "var(--secondary)", 
              padding: "2px 8px", borderRadius: 999, fontSize: 10, letterSpacing: -0.2
            }}>
              {t.save20}
            </span>
          </button>
        </div>
      </div>

      {/* Coupon Code */}
      <div style={{ display: "flex", justifyContent: "center", marginBottom: 40 }}>
        {appliedCoupon ? (
          <div style={{
            display: "flex", alignItems: "center", gap: 12,
            padding: "12px 20px", borderRadius: 16,
            background: "#0f9f6112", border: "1.5px solid #0f9f6130",
            minWidth: 320,
          }}>
            <span style={{ color: "#0f9f61" }}><AppIcon name="ticket" size={18} /></span>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 800, fontSize: 14, letterSpacing: "0.06em", color: "#0f9f61" }}>
                {appliedCoupon.code}
              </div>
              <div style={{ fontSize: 12, color: "var(--muted-foreground)", marginTop: 1 }}>
                {appliedCoupon.type === "percent"
                  ? `${appliedCoupon.value}% ${isRtl ? "خصم مطبّق" : "discount applied"}`
                  : `SAR ${appliedCoupon.value} ${isRtl ? "خصم مطبّق" : "discount applied"}`}
              </div>
            </div>
            <button
              onClick={removeCoupon}
              style={{ background: "none", border: "none", cursor: "pointer", color: "var(--muted-foreground)", padding: 4 }}
              aria-label={isRtl ? "إزالة الكوبون" : "Remove coupon"}
            >
              <AppIcon name="x" size={15} />
            </button>
          </div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
            <div style={{
              display: "flex", alignItems: "center", gap: 0,
              borderRadius: 14, border: "1.5px solid var(--border)",
              background: "var(--surface)", overflow: "hidden",
              boxShadow: "0 2px 10px rgba(18,32,51,0.04)",
            }}>
              <span style={{ padding: "0 14px", color: "var(--muted-foreground)" }}>
                <AppIcon name="ticket" size={16} />
              </span>
              <input
                value={couponCode}
                onChange={e => { setCouponCode(e.target.value.toUpperCase()); setCouponError(""); }}
                onKeyDown={e => e.key === "Enter" && applyCoupon()}
                placeholder={isRtl ? "أدخل كود الخصم" : "Enter coupon code"}
                style={{
                  border: "none", outline: "none", background: "transparent",
                  padding: "12px 0", fontSize: 14, fontWeight: 700,
                  letterSpacing: "0.06em", width: 200,
                  color: "var(--text)",
                }}
              />
              <Button
                onClick={applyCoupon}
                size="sm"
                disabled={!couponCode.trim()}
                style={{ margin: 6, borderRadius: 10 }}
              >
                {isRtl ? "تطبيق" : "Apply"}
              </Button>
            </div>
            {couponError && (
              <span style={{ fontSize: 12, color: "var(--danger)", fontWeight: 600 }}>
                {couponError}
              </span>
            )}
          </div>
        )}
      </div>

      {/* Pricing Cards */}
      <div className="grid-3">
        {t.plans.map((plan) => {
          const isPro = plan.popular;
          const planNameEn = plan.id === "starter" ? "Starter" : plan.id === "pro" ? "Growth" : "Enterprise";
          const adminDiscountPct = discounts[plan.id] ?? 0;
          const rawPrice = billingCycle === "monthly" ? plan.priceMonthly : plan.priceYearly;

          /* coupon discount — only apply if planTarget matches */
          const couponApplies = appliedCoupon &&
            (appliedCoupon.planTarget === "all" || appliedCoupon.planTarget === planNameEn);
          const couponSavings = couponApplies
            ? appliedCoupon!.type === "percent"
              ? Math.round(rawPrice * appliedCoupon!.value / 100)
              : appliedCoupon!.value
            : 0;

          const discountPct = adminDiscountPct;
          const priceAfterAdmin = discountPct > 0 ? Math.round(rawPrice * (1 - discountPct / 100)) : rawPrice;
          const finalPrice = Math.max(0, priceAfterAdmin - couponSavings);
          const hasAnyDiscount = discountPct > 0 || couponSavings > 0;
          return (
            <div key={plan.id} style={{
              position: "relative",
              padding: "36px 32px",
              borderRadius: 24,
              background: isPro ? "linear-gradient(135deg, oklch(0.49 0.20 264), oklch(0.35 0.18 264))" : "var(--surface)",
              color: isPro ? "white" : "var(--text)",
              border: isPro ? "none" : "1px solid var(--border)",
              boxShadow: isPro 
                ? "0 24px 48px rgba(20,86,204,0.3), inset 0 1px 1px rgba(255,255,255,0.2)" 
                : "0 4px 24px rgba(18,32,51,0.03)",
              transform: isPro ? "scale(1.02) translateY(-8px)" : "scale(1)",
              zIndex: isPro ? 10 : 1,
              display: "flex", flexDirection: "column"
            }}>
              {isPro && (
                <div style={{
                  position: "absolute", top: 18, right: isRtl ? "auto" : 24, left: isRtl ? 24 : "auto",
                  background: "var(--warning)", color: "white", padding: "4px 12px",
                  borderRadius: 999, fontSize: 11, fontWeight: 800,
                  boxShadow: "0 4px 12px rgba(192,90,18,0.4)"
                }}>
                  {isRtl ? "الأكثر طلباً" : "MOST POPULAR"}
                </div>
              )}
              
              <div style={{
                width: 48, height: 48, borderRadius: 14,
                background: isPro ? "rgba(255,255,255,0.15)" : "var(--surface-strong)",
                display: "grid", placeItems: "center", marginBottom: 20
              }}>
                <AppIcon name={plan.icon as any} size={22} />
              </div>
              
              <h3 style={{ margin: 0, fontSize: 22, fontWeight: 800, fontFamily: "var(--font-headline)" }}>
                {plan.name}
              </h3>
              <p style={{ margin: "8px 0 24px", fontSize: 13.5, opacity: isPro ? 0.8 : 0.6, lineHeight: 1.5 }}>
                {plan.desc}
              </p>
              
              <div style={{ marginBottom: 32 }}>
                {hasAnyDiscount && (
                  <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6, flexWrap: "wrap" }}>
                    <span style={{ fontSize: 15, fontWeight: 600, opacity: 0.5, textDecoration: "line-through" }}>
                      {rawPrice}
                    </span>
                    {discountPct > 0 && (
                      <Badge style={{ background: "#0f9f61", color: "white", border: "none", fontSize: 11, fontWeight: 800 }}>
                        {discountPct}% {isRtl ? "خصم" : "OFF"}
                      </Badge>
                    )}
                    {couponSavings > 0 && (
                      <Badge style={{ background: "#7c3aed", color: "white", border: "none", fontSize: 11, fontWeight: 800 }}>
                        {isRtl ? `كوبون -${couponSavings}` : `Coupon -${couponSavings}`}
                      </Badge>
                    )}
                  </div>
                )}
                <div style={{ display: "flex", alignItems: "baseline", gap: 6 }}>
                  <span style={{ fontSize: 36, fontWeight: 800, fontFamily: "var(--font-headline)", letterSpacing: "-0.04em" }}>
                    {finalPrice}
                  </span>
                  <span style={{ fontSize: 13, fontWeight: 600, opacity: isPro ? 0.8 : 0.5 }}>
                    {billingCycle === "monthly" ? t.sar : t.sarYearly}
                  </span>
                </div>
              </div>

              <div style={{ display: "grid", gap: 14, marginBottom: 36, flex: 1 }}>
                {plan.features.map((feature, i) => (
                  <div key={i} style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <div style={{
                      width: 18, height: 18, borderRadius: "50%",
                      background: isPro ? "rgba(255,255,255,0.2)" : "rgba(15,159,97,0.15)",
                      color: isPro ? "white" : "var(--secondary)",
                      display: "grid", placeItems: "center", flexShrink: 0
                    }}>
                      <AppIcon name="check" size={10} />
                    </div>
                    <span style={{ fontSize: 13.5, fontWeight: 500, opacity: isPro ? 0.95 : 0.85 }}>{feature}</span>
                  </div>
                ))}
              </div>

              <Button 
                variant={isPro ? "default" : "outline"}
                className="w-full"
                style={{
                  height: 48,
                  fontSize: 14.5,
                  background: isPro ? "white" : undefined,
                  color: isPro ? "var(--primary)" : undefined,
                  borderColor: isPro ? "transparent" : undefined
                }}
              >
                {plan.id === "starter" ? t.currentPlan : (plan.id === "pro" ? t.upgrade : t.contactSales)}
              </Button>
            </div>
          );
        })}
      </div>
    </AppShell>
  );
}
