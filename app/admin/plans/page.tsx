"use client";

import { useState } from "react";
import { AdminShell } from "@/components/admin-shell";
import { AppIcon } from "@/components/icons";
import { useLanguage } from "@/components/language-provider";
import { AdminModal, MField, inputStyle, selectStyle } from "@/components/admin-modal";
import { Button } from "@/components/ui/button";
import { savePlanDiscount, saveCoupons, getCoupons, type StoredCoupon } from "@/lib/plans-store";
import { Badge } from "@/components/ui/badge";
import {
  Tabs, TabsList, TabsTrigger, TabsContent,
} from "@/components/ui/tabs";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";

const ADMIN_PRIMARY = "#7c3aed";
const ADMIN_STRONG = "#5b21b6";

/* ── Data ── */
const plans = [
  {
    nameAr: "المبتدئ",   nameEn: "Starter",    price: 299,  periodAr: "شهرياً", periodEn: "/mo",
    instancesAr: "1 مثيل واتساب",    instancesEn: "1 WA instance",
    subscribers: 38,  mrr: "SAR 11,362",  color: "#1456cc",
    gradient: "linear-gradient(135deg,#1456cc,#0d45a8)", popular: false,
    discount: 0,
    featuresAr: ["مثيل واتساب واحد","500 رسالة/يوم","دعم بريد إلكتروني","لوحة تحكم أساسية"],
    featuresEn: ["1 WhatsApp instance","500 msgs/day","Email support","Basic dashboard"],
  },
  {
    nameAr: "النمو",     nameEn: "Growth",     price: 699,  periodAr: "شهرياً", periodEn: "/mo",
    instancesAr: "3 مثيلات واتساب",  instancesEn: "3 WA instances",
    subscribers: 61,  mrr: "SAR 42,639",  color: ADMIN_PRIMARY,
    gradient: `linear-gradient(135deg,${ADMIN_PRIMARY},${ADMIN_STRONG})`, popular: true,
    discount: 15,
    featuresAr: ["3 مثيلات واتساب","5,000 رسالة/يوم","دعم ذو أولوية","تكامل n8n","CRM متقدم"],
    featuresEn: ["3 WA instances","5,000 msgs/day","Priority support","n8n integration","Advanced CRM"],
  },
  {
    nameAr: "المؤسسات", nameEn: "Enterprise", price: 1499, periodAr: "شهرياً", periodEn: "/mo",
    instancesAr: "10 مثيلات واتساب", instancesEn: "10 WA instances",
    subscribers: 29,  mrr: "SAR 43,471",  color: "#c05a12",
    gradient: "linear-gradient(135deg,#c05a12,#9a4710)", popular: false,
    discount: 0,
    featuresAr: ["10 مثيلات واتساب","غير محدود","مدير حساب مخصص","API مخصص","SLA 99.9%"],
    featuresEn: ["10 WA instances","Unlimited msgs","Dedicated manager","Custom API","99.9% SLA"],
  },
  {
    nameAr: "مخصص",     nameEn: "Custom",     price: 0,    periodAr: "", periodEn: "",
    instancesAr: "مثيلات غير محدودة", instancesEn: "Unlimited instances",
    subscribers: 14,  mrr: "SAR 187,028", color: "#0f9f61",
    gradient: "linear-gradient(135deg,#0f9f61,#0a7a4a)", popular: false,
    discount: 0,
    featuresAr: ["مثيلات غير محدودة","برنامج مخصص","فريق دعم مخصص","تكاملات مخصصة","عقود مرنة"],
    featuresEn: ["Unlimited instances","Custom software","Dedicated support team","Custom integrations","Flexible contracts"],
  },
];

type Coupon = {
  code: string;
  type: "percent" | "fixed";
  value: number;
  planTarget: string;
  maxUses: number;
  used: number;
  expiryAr: string; expiryEn: string;
  status: "active" | "expired" | "paused";
};

const initialCoupons: Coupon[] = [
  { code: "SUMMER25",  type: "percent", value: 25, planTarget: "all",        maxUses: 200, used: 87,  expiryAr: "30 يونيو 2025",  expiryEn: "Jun 30, 2025", status: "active"  },
  { code: "GROWTH15",  type: "percent", value: 15, planTarget: "Growth",     maxUses: 100, used: 61,  expiryAr: "31 مايو 2025",   expiryEn: "May 31, 2025", status: "active"  },
  { code: "SAVE100",   type: "fixed",   value: 100, planTarget: "Enterprise", maxUses: 50,  used: 50,  expiryAr: "15 أبريل 2025",  expiryEn: "Apr 15, 2025", status: "expired" },
  { code: "LAUNCH50",  type: "percent", value: 50, planTarget: "Starter",    maxUses: 300, used: 144, expiryAr: "1 يناير 2026",   expiryEn: "Jan 01, 2026", status: "paused"  },
  { code: "VIP200",    type: "fixed",   value: 200, planTarget: "all",        maxUses: 20,  used: 7,   expiryAr: "31 ديسمبر 2025", expiryEn: "Dec 31, 2025", status: "active"  },
];

const renewals: {
  agencyAr: string; agencyEn: string; plan: string; planColor: string;
  dateAr: string; dateEn: string; amount: string; daysLeft: number;
  status: "upcoming" | "overdue" | "renewed";
}[] = [
  { agencyAr: "العالمية للسفر",   agencyEn: "Al-Alamiya Travel",  plan: "Enterprise", planColor: "#c05a12",    dateAr: "20 أبريل 2025", dateEn: "Apr 20, 2025", amount: "SAR 1,499", daysLeft: 4,  status: "upcoming" },
  { agencyAr: "نخيل للسياحة",    agencyEn: "Nakheel Travel",     plan: "Enterprise", planColor: "#c05a12",    dateAr: "22 أبريل 2025", dateEn: "Apr 22, 2025", amount: "SAR 1,499", daysLeft: 6,  status: "upcoming" },
  { agencyAr: "الوطنية للرحلات", agencyEn: "Al-Wataniya Tours",  plan: "Growth",     planColor: ADMIN_PRIMARY,dateAr: "25 أبريل 2025", dateEn: "Apr 25, 2025", amount: "SAR 699",   daysLeft: 9,  status: "upcoming" },
  { agencyAr: "درة السياحة",     agencyEn: "Durrat Tourism",     plan: "Starter",    planColor: "#1456cc",    dateAr: "12 أبريل 2025", dateEn: "Apr 12, 2025", amount: "SAR 299",   daysLeft: -4, status: "overdue"  },
  { agencyAr: "الخليج للتنظيم",  agencyEn: "Gulf Tourism Org.",  plan: "Growth",     planColor: ADMIN_PRIMARY,dateAr: "10 أبريل 2025", dateEn: "Apr 10, 2025", amount: "SAR 699",   daysLeft: 0,  status: "renewed"  },
  { agencyAr: "ستار للرحلات",    agencyEn: "Star Tours",         plan: "Growth",     planColor: ADMIN_PRIMARY,dateAr: "30 أبريل 2025", dateEn: "Apr 30, 2025", amount: "SAR 699",   daysLeft: 14, status: "upcoming" },
];

const renewalStatus = {
  upcoming: { labelAr: "قادم",       labelEn: "Upcoming", color: "#1456cc" },
  overdue:  { labelAr: "متأخر",      labelEn: "Overdue",  color: "#d23b3b" },
  renewed:  { labelAr: "تم التجديد", labelEn: "Renewed",  color: "#0f9f61" },
};

const PRESET_COLORS = ["#7c3aed","#1456cc","#0f9f61","#c05a12","#d23b3b","#0891b2","#7c2d12","#1e3a5f"];

const couponStatusMeta = {
  active:  { labelAr: "نشط",    labelEn: "Active",   color: "#0f9f61" },
  expired: { labelAr: "منتهي",  labelEn: "Expired",  color: "#d23b3b" },
  paused:  { labelAr: "موقوف",  labelEn: "Paused",   color: "#c05a12" },
};

/* ─────────────────────────────────────────── */

export default function PlansPage() {
  const { dir } = useLanguage();
  const isRtl = dir === "rtl";

  /* plan modal */
  const [planOpen, setPlanOpen] = useState(false);
  const [planForm, setPlanForm] = useState({
    nameAr: "", nameEn: "", price: "", period: "monthly",
    instances: "1", color: PRESET_COLORS[0], popular: false,
    discount: "0", featuresAr: "", featuresEn: "",
  });
  const setP = (k: string, v: string | boolean) => setPlanForm(f => ({ ...f, [k]: v }));

  /* coupon modal */
  const [couponOpen, setCouponOpen] = useState(false);
  const [couponForm, setCouponForm] = useState({
    code: "", type: "percent", value: "", planTarget: "all",
    maxUses: "", expiry: "", status: "active",
  });
  const setC = (k: string, v: string) => setCouponForm(f => ({ ...f, [k]: v }));
  const [coupons, setCoupons] = useState<Coupon[]>(initialCoupons);

  /* discount modal */
  const [discountOpen, setDiscountOpen] = useState(false);
  const [selectedPlanIdx, setSelectedPlanIdx] = useState(0);
  const [discountValue, setDiscountValue] = useState("");
  const [localPlans, setLocalPlans] = useState(plans);

  const totalMRR = "SAR 284,500";
  const totalSubs = localPlans.reduce((s, p) => s + p.subscribers, 0);

  function applyDiscount() {
    const v = Math.min(100, Math.max(0, Number(discountValue) || 0));
    const planName = localPlans[selectedPlanIdx]?.nameEn;
    setLocalPlans(ps => ps.map((p, i) => i === selectedPlanIdx ? { ...p, discount: v } : p));
    if (planName) savePlanDiscount(planName, v);
    setDiscountOpen(false);
    setDiscountValue("");
  }

  function saveCoupon() {
    const v = Number(couponForm.value) || 0;
    const m = Number(couponForm.maxUses) || 0;
    if (!couponForm.code || !v || !m) return;
    const newC: Coupon = {
      code: couponForm.code.toUpperCase(),
      type: couponForm.type as "percent" | "fixed",
      value: v, planTarget: couponForm.planTarget,
      maxUses: m, used: 0,
      expiryAr: couponForm.expiry, expiryEn: couponForm.expiry,
      status: "active",
    };
    setCoupons(cs => {
      const updated = [newC, ...cs];
      saveCoupons(updated.map(c => ({
        code: c.code, type: c.type, value: c.value,
        planTarget: c.planTarget, maxUses: c.maxUses, used: c.used,
        expiry: c.expiryEn, status: c.status,
      } as StoredCoupon)));
      return updated;
    });
    setCouponOpen(false);
    setCouponForm({ code: "", type: "percent", value: "", planTarget: "all", maxUses: "", expiry: "", status: "active" });
  }

  function toggleCouponStatus(idx: number) {
    setCoupons(cs => {
      const updated = cs.map((c, i) => i === idx
        ? { ...c, status: c.status === "active" ? "paused" : "active" }
        : c
      ) as typeof cs;
      saveCoupons(updated.map(c => ({
        code: c.code, type: c.type, value: c.value,
        planTarget: c.planTarget, maxUses: c.maxUses, used: c.used,
        expiry: c.expiryEn, status: c.status,
      } as StoredCoupon)));
      return updated;
    });
  }


  return (
    <AdminShell
      title={isRtl ? "الباقات والاشتراكات" : "Plans & Subscriptions"}
      subtitle={isRtl ? "إدارة الباقات والكوبونات وتتبع الإيرادات" : "Manage plans, coupons and recurring revenue"}
      actions={
        <>
          <div style={{ display: "flex", alignItems: "center", gap: 6, padding: "8px 16px", borderRadius: 12, background: `${ADMIN_PRIMARY}12`, color: ADMIN_PRIMARY, fontSize: 13, fontWeight: 700 }}>
            <AppIcon name="trending-up" size={15} />
            {isRtl ? `إجمالي MRR: ${totalMRR}` : `Total MRR: ${totalMRR}`}
          </div>
          <Button onClick={() => setPlanOpen(true)}
            style={{ background: `linear-gradient(135deg,${ADMIN_PRIMARY},${ADMIN_STRONG})`, border: "none" }}>
            <AppIcon name="plus-circle" size={15} /> {isRtl ? "إنشاء باقة" : "Create Plan"}
          </Button>
        </>
      }
    >
      {/* ── Create Plan Modal ── */}
      <AdminModal
        open={planOpen} onClose={() => setPlanOpen(false)} width={640}
        title={isRtl ? "إنشاء باقة جديدة" : "Create New Plan"}
        subtitle={isRtl ? "صمّم باقة اشتراك جديدة للوكالات" : "Design a new subscription plan for agencies"}
        footer={
          <>
            <Button variant="outline" onClick={() => setPlanOpen(false)}>{isRtl ? "إلغاء" : "Cancel"}</Button>
            <Button onClick={() => setPlanOpen(false)}
              style={{ background: `linear-gradient(135deg,${ADMIN_PRIMARY},${ADMIN_STRONG})`, border: "none" }}>
              <AppIcon name="plus-circle" size={15} /> {isRtl ? "إنشاء الباقة" : "Create Plan"}
            </Button>
          </>
        }
      >
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18 }}>
          <MField label={isRtl ? "اسم الباقة (عربي)" : "Plan Name (Arabic)"} half>
            <input style={inputStyle} placeholder="باقة النمو" value={planForm.nameAr} onChange={e => setP("nameAr", e.target.value)} />
          </MField>
          <MField label={isRtl ? "اسم الباقة (إنجليزي)" : "Plan Name (English)"} half>
            <input style={inputStyle} placeholder="Growth Plan" value={planForm.nameEn} onChange={e => setP("nameEn", e.target.value)} />
          </MField>
          <MField label={isRtl ? "السعر (ر.س)" : "Price (SAR)"} half>
            <input style={inputStyle} type="number" placeholder="699" value={planForm.price} onChange={e => setP("price", e.target.value)} />
          </MField>
          <MField label={isRtl ? "الخصم %" : "Discount %"} half>
            <input style={inputStyle} type="number" min="0" max="100" placeholder="0" value={planForm.discount} onChange={e => setP("discount", e.target.value)} />
          </MField>
          <MField label={isRtl ? "فترة الاشتراك" : "Billing Period"} half>
            <select style={selectStyle} value={planForm.period} onChange={e => setP("period", e.target.value)}>
              <option value="monthly">{isRtl ? "شهري" : "Monthly"}</option>
              <option value="quarterly">{isRtl ? "ربع سنوي" : "Quarterly"}</option>
              <option value="yearly">{isRtl ? "سنوي" : "Yearly"}</option>
            </select>
          </MField>
          <MField label={isRtl ? "عدد مثيلات واتساب" : "WhatsApp Instances"} half>
            <input style={inputStyle} type="number" min="1" value={planForm.instances} onChange={e => setP("instances", e.target.value)} />
          </MField>
          <MField label={isRtl ? "الأكثر شيوعاً" : "Mark as Popular"} half>
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginTop: 4 }}>
              <button type="button" onClick={() => setP("popular", !planForm.popular)}
                style={{ width: 48, height: 26, borderRadius: 999, border: "none", cursor: "pointer", background: planForm.popular ? ADMIN_PRIMARY : "var(--border)", position: "relative", transition: "background 0.2s" }}>
                <span style={{ position: "absolute", top: 3, insetInlineStart: planForm.popular ? "calc(100% - 22px)" : 3, width: 20, height: 20, borderRadius: "50%", background: "white", transition: "inset-inline-start 0.2s", boxShadow: "0 2px 4px rgba(0,0,0,0.2)" }} />
              </button>
              <span style={{ fontSize: 13, fontWeight: 700, color: planForm.popular ? ADMIN_PRIMARY : "var(--muted-foreground)" }}>
                {planForm.popular ? (isRtl ? "نعم" : "Yes") : (isRtl ? "لا" : "No")}
              </span>
            </div>
          </MField>
          <MField label={isRtl ? "لون الباقة" : "Plan Color"}>
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: 4 }}>
              {PRESET_COLORS.map(c => (
                <button key={c} type="button" onClick={() => setP("color", c)}
                  style={{ width: 36, height: 36, borderRadius: 10, border: planForm.color === c ? `3px solid ${c}` : "3px solid transparent", background: c, cursor: "pointer", outline: planForm.color === c ? `2px solid white` : "none", outlineOffset: -4, boxShadow: planForm.color === c ? `0 0 0 3px ${c}60` : "none", transition: "all 0.15s" }} />
              ))}
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 4 }}>
                <div style={{ width: 36, height: 36, borderRadius: 10, background: planForm.color, border: "1px solid var(--border)" }} />
                <input type="color" value={planForm.color} onChange={e => setP("color", e.target.value)}
                  style={{ width: 36, height: 36, padding: 2, borderRadius: 8, border: "1px solid var(--border)", cursor: "pointer", background: "var(--surface-soft)" }} />
                <span style={{ fontSize: 12, fontFamily: "monospace", color: "var(--muted-foreground)" }}>{planForm.color}</span>
              </div>
            </div>
          </MField>
          <MField label={isRtl ? "المميزات (عربي) — سطر لكل ميزة" : "Features (Arabic) — one per line"} half>
            <textarea style={{ ...inputStyle, minHeight: 100, resize: "vertical", fontFamily: "inherit" }}
              placeholder={"مثيل واتساب واحد\n500 رسالة/يوم"} value={planForm.featuresAr} onChange={e => setP("featuresAr", e.target.value)} />
          </MField>
          <MField label={isRtl ? "المميزات (إنجليزي)" : "Features (English) — one per line"} half>
            <textarea style={{ ...inputStyle, minHeight: 100, resize: "vertical" }}
              placeholder={"1 WhatsApp instance\n500 msgs/day"} value={planForm.featuresEn} onChange={e => setP("featuresEn", e.target.value)} />
          </MField>
        </div>
        {(planForm.nameEn || planForm.nameAr) && (
          <div style={{ marginTop: 20, padding: "14px 18px", borderRadius: 14, background: `${planForm.color}10`, border: `1px solid ${planForm.color}30`, display: "flex", alignItems: "center", gap: 14 }}>
            <div style={{ width: 40, height: 40, borderRadius: 12, background: `linear-gradient(135deg,${planForm.color},${planForm.color}99)`, display: "grid", placeItems: "center", color: "white", flexShrink: 0 }}>
              <AppIcon name="tag" size={18} />
            </div>
            <div>
              <div style={{ fontWeight: 800, fontSize: 15, color: planForm.color }}>{isRtl ? planForm.nameAr || planForm.nameEn : planForm.nameEn || planForm.nameAr}</div>
              <div style={{ fontSize: 13, color: "var(--muted-foreground)", display: "flex", alignItems: "center", gap: 8 }}>
                {planForm.price ? `SAR ${planForm.price}` : "—"} {planForm.period === "monthly" ? (isRtl ? "شهرياً" : "/mo") : planForm.period === "yearly" ? (isRtl ? "سنوياً" : "/yr") : (isRtl ? "ربع سنوي" : "/quarter")}
                {Number(planForm.discount) > 0 && (
                  <span style={{ color: "#0f9f61", fontWeight: 700 }}>— {planForm.discount}% {isRtl ? "خصم" : "off"}</span>
                )}
              </div>
            </div>
          </div>
        )}
      </AdminModal>

      {/* ── Set Discount Modal ── */}
      <AdminModal
        open={discountOpen} onClose={() => setDiscountOpen(false)} width={420}
        title={isRtl ? "تطبيق خصم على الباقة" : "Apply Discount to Plan"}
        subtitle={isRtl ? `باقة: ${localPlans[selectedPlanIdx]?.nameAr}` : `Plan: ${localPlans[selectedPlanIdx]?.nameEn}`}
        footer={
          <>
            <Button variant="outline" onClick={() => setDiscountOpen(false)}>{isRtl ? "إلغاء" : "Cancel"}</Button>
            <Button onClick={applyDiscount}
              style={{ background: `linear-gradient(135deg,${ADMIN_PRIMARY},${ADMIN_STRONG})`, border: "none" }}>
              <AppIcon name="tag" size={15} /> {isRtl ? "تطبيق الخصم" : "Apply Discount"}
            </Button>
          </>
        }
      >
        <MField label={isRtl ? "نسبة الخصم %" : "Discount Percentage %"}>
          <input style={inputStyle} type="number" min="0" max="100" placeholder="15"
            value={discountValue} onChange={e => setDiscountValue(e.target.value)} />
        </MField>
        {discountValue && Number(discountValue) > 0 && localPlans[selectedPlanIdx]?.price > 0 && (
          <div style={{ marginTop: 16, padding: "12px 16px", borderRadius: 12, background: "#0f9f6112", border: "1px solid #0f9f6130", display: "flex", alignItems: "center", gap: 12 }}>
            <span style={{ color: "#0f9f61" }}><AppIcon name="tag" size={18} /></span>
            <div style={{ fontSize: 13 }}>
              <span style={{ color: "var(--muted-foreground)", textDecoration: "line-through" }}>SAR {localPlans[selectedPlanIdx].price}</span>
              {" → "}
              <span style={{ fontWeight: 800, color: "#0f9f61" }}>
                SAR {Math.round(localPlans[selectedPlanIdx].price * (1 - Number(discountValue) / 100))}
              </span>
              <span style={{ color: "var(--muted-foreground)", fontSize: 11, marginInlineStart: 6 }}>
                ({isRtl ? "وفر" : "save"} SAR {Math.round(localPlans[selectedPlanIdx].price * Number(discountValue) / 100)})
              </span>
            </div>
          </div>
        )}
        {discountValue === "0" || discountValue === "" ? null : null}
        <p style={{ fontSize: 12, color: "var(--muted-foreground)", marginTop: 12 }}>
          {isRtl ? "سيظهر الخصم على بطاقة الباقة وسيُطبَّق على جميع الاشتراكات الجديدة." : "The discount will appear on the plan card and apply to all new subscriptions."}
        </p>
      </AdminModal>

      {/* ── Create Coupon Modal ── */}
      <AdminModal
        open={couponOpen} onClose={() => setCouponOpen(false)} width={560}
        title={isRtl ? "إنشاء كوبون جديد" : "Create New Coupon"}
        subtitle={isRtl ? "أنشئ كود خصم للوكالات" : "Create a discount code for agencies"}
        footer={
          <>
            <Button variant="outline" onClick={() => setCouponOpen(false)}>{isRtl ? "إلغاء" : "Cancel"}</Button>
            <Button onClick={saveCoupon}
              style={{ background: `linear-gradient(135deg,${ADMIN_PRIMARY},${ADMIN_STRONG})`, border: "none" }}>
              <AppIcon name="ticket" size={15} /> {isRtl ? "إنشاء الكوبون" : "Create Coupon"}
            </Button>
          </>
        }
      >
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18 }}>
          <MField label={isRtl ? "كود الكوبون" : "Coupon Code"} half>
            <input style={{ ...inputStyle, textTransform: "uppercase", letterSpacing: "0.1em", fontWeight: 700 }}
              placeholder="SUMMER25" value={couponForm.code}
              onChange={e => setC("code", e.target.value.toUpperCase())} />
          </MField>
          <MField label={isRtl ? "نوع الخصم" : "Discount Type"} half>
            <select style={selectStyle} value={couponForm.type} onChange={e => setC("type", e.target.value)}>
              <option value="percent">{isRtl ? "نسبة مئوية %" : "Percentage %"}</option>
              <option value="fixed">{isRtl ? "مبلغ ثابت (ر.س)" : "Fixed Amount (SAR)"}</option>
            </select>
          </MField>
          <MField label={couponForm.type === "percent" ? (isRtl ? "قيمة الخصم %" : "Discount Value %") : (isRtl ? "المبلغ (ر.س)" : "Amount (SAR)")} half>
            <input style={inputStyle} type="number" min="1" placeholder={couponForm.type === "percent" ? "25" : "100"}
              value={couponForm.value} onChange={e => setC("value", e.target.value)} />
          </MField>
          <MField label={isRtl ? "أقصى عدد استخدامات" : "Max Uses"} half>
            <input style={inputStyle} type="number" min="1" placeholder="100"
              value={couponForm.maxUses} onChange={e => setC("maxUses", e.target.value)} />
          </MField>
          <MField label={isRtl ? "تطبيق على باقة" : "Applicable Plan"} half>
            <select style={selectStyle} value={couponForm.planTarget} onChange={e => setC("planTarget", e.target.value)}>
              <option value="all">{isRtl ? "جميع الباقات" : "All Plans"}</option>
              {localPlans.map(p => (
                <option key={p.nameEn} value={p.nameEn}>{isRtl ? p.nameAr : p.nameEn}</option>
              ))}
            </select>
          </MField>
          <MField label={isRtl ? "تاريخ الانتهاء" : "Expiry Date"} half>
            <input style={inputStyle} type="date"
              value={couponForm.expiry} onChange={e => setC("expiry", e.target.value)} />
          </MField>
        </div>

        {/* Live preview */}
        {couponForm.code && (
          <div style={{ marginTop: 20, padding: "14px 20px", borderRadius: 14, background: `${ADMIN_PRIMARY}0e`, border: `1.5px dashed ${ADMIN_PRIMARY}50`, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <div style={{ width: 40, height: 40, borderRadius: 12, background: `linear-gradient(135deg,${ADMIN_PRIMARY},${ADMIN_STRONG})`, display: "grid", placeItems: "center", color: "white" }}>
                <AppIcon name="ticket" size={18} />
              </div>
              <div>
                <div style={{ fontWeight: 800, fontSize: 17, letterSpacing: "0.12em", color: ADMIN_PRIMARY }}>{couponForm.code}</div>
                <div style={{ fontSize: 12, color: "var(--muted-foreground)", marginTop: 2 }}>
                  {couponForm.type === "percent"
                    ? `${couponForm.value || "—"}% ${isRtl ? "خصم" : "off"}`
                    : `SAR ${couponForm.value || "—"} ${isRtl ? "خصم" : "off"}`}
                  {" · "}{couponForm.planTarget === "all" ? (isRtl ? "جميع الباقات" : "All plans") : couponForm.planTarget}
                </div>
              </div>
            </div>
            <div style={{ textAlign: "end" }}>
              <div style={{ fontSize: 12, color: "var(--muted-foreground)" }}>{isRtl ? "أقصى استخدام" : "Max uses"}</div>
              <div style={{ fontWeight: 700, fontSize: 15 }}>{couponForm.maxUses || "—"}</div>
            </div>
          </div>
        )}
      </AdminModal>

      {/* ── Tabs ── */}
      <Tabs defaultValue="plans" dir={dir}>
        <TabsList className="mb-6">
          <TabsTrigger value="plans">
            <AppIcon name="tag" size={14} />
            {isRtl ? "الباقات" : "Plans"}
          </TabsTrigger>
          <TabsTrigger value="coupons">
            <AppIcon name="ticket" size={14} />
            {isRtl ? "الكوبونات" : "Coupons"}
            <span style={{ marginInlineStart: 6, padding: "1px 7px", borderRadius: 999, background: `${ADMIN_PRIMARY}18`, color: ADMIN_PRIMARY, fontSize: 11, fontWeight: 700 }}>
              {coupons.filter(c => c.status === "active").length}
            </span>
          </TabsTrigger>
          <TabsTrigger value="renewals">
            <AppIcon name="calendar" size={14} />
            {isRtl ? "التجديدات" : "Renewals"}
          </TabsTrigger>
        </TabsList>

        {/* ── Plans Tab ── */}
        <TabsContent value="plans">
          <div className="section-grid">
            <div className="grid-4">
              {localPlans.map((plan, i) => {
                const priceDisplay = plan.price === 0
                  ? (isRtl ? "تواصل معنا" : "Contact Us")
                  : `SAR ${plan.price}`;
                const discountedPrice = plan.discount > 0
                  ? Math.round(plan.price * (1 - plan.discount / 100))
                  : null;
                return (
                  <div key={i} className="panel" style={{ padding: 0, overflow: "hidden", position: "relative", border: plan.popular ? `2px solid ${ADMIN_PRIMARY}` : "1px solid var(--border)", boxShadow: plan.popular ? `0 24px 60px ${ADMIN_PRIMARY}22` : "var(--shadow)" }}>
                    {plan.popular && (
                      <div style={{ position: "absolute", top: 14, insetInlineEnd: 14, background: `linear-gradient(135deg,${ADMIN_PRIMARY},${ADMIN_STRONG})`, color: "white", fontSize: 10, fontWeight: 800, padding: "3px 10px", borderRadius: 999, zIndex: 2 }}>
                        {isRtl ? "الأكثر شيوعاً" : "Most Popular"}
                      </div>
                    )}
                    {plan.discount > 0 && (
                      <div style={{ position: "absolute", top: plan.popular ? 42 : 14, insetInlineEnd: 14, background: "#0f9f61", color: "white", fontSize: 10, fontWeight: 800, padding: "3px 10px", borderRadius: 999, zIndex: 2 }}>
                        {plan.discount}% {isRtl ? "خصم" : "OFF"}
                      </div>
                    )}

                    {/* Header */}
                    <div style={{ background: plan.gradient, padding: "28px 24px 24px", color: "white", position: "relative", overflow: "hidden" }}>
                      <div style={{ position: "absolute", bottom: -30, insetInlineEnd: -30, width: 100, height: 100, borderRadius: "50%", background: "rgba(255,255,255,0.1)" }} />
                      <div style={{ fontSize: 16, fontWeight: 800, marginBottom: 4 }}>{isRtl ? plan.nameAr : plan.nameEn}</div>
                      <div style={{ display: "flex", alignItems: "baseline", gap: 6, flexWrap: "wrap" }}>
                        {plan.discount > 0 && plan.price > 0 ? (
                          <>
                            <span style={{ fontSize: 14, opacity: 0.65, textDecoration: "line-through" }}>SAR {plan.price}</span>
                            <span style={{ fontSize: 26, fontWeight: 800 }}>SAR {discountedPrice}</span>
                          </>
                        ) : (
                          <span style={{ fontSize: plan.price === 0 ? 18 : 26, fontWeight: 800 }}>{priceDisplay}</span>
                        )}
                        {plan.periodEn && <span style={{ fontSize: 13, opacity: 0.8 }}>{isRtl ? plan.periodAr : plan.periodEn}</span>}
                      </div>
                      <div style={{ fontSize: 12, opacity: 0.85, marginTop: 4 }}>{isRtl ? plan.instancesAr : plan.instancesEn}</div>
                    </div>

                    {/* Stats */}
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 0, borderBottom: "1px solid var(--border)" }}>
                      <div style={{ padding: "16px 20px", borderInlineEnd: "1px solid var(--border)" }}>
                        <div style={{ fontSize: 11, color: "var(--muted-foreground)", fontWeight: 600, marginBottom: 3 }}>{isRtl ? "المشتركون" : "Subscribers"}</div>
                        <div style={{ fontSize: 22, fontWeight: 800, color: plan.color }}>{plan.subscribers}</div>
                      </div>
                      <div style={{ padding: "16px 20px" }}>
                        <div style={{ fontSize: 11, color: "var(--muted-foreground)", fontWeight: 600, marginBottom: 3 }}>MRR</div>
                        <div style={{ fontSize: 14, fontWeight: 800 }}>{plan.mrr}</div>
                      </div>
                    </div>

                    {/* Features */}
                    <div style={{ padding: "18px 20px" }}>
                      <div style={{ display: "grid", gap: 8 }}>
                        {(isRtl ? plan.featuresAr : plan.featuresEn).map((feat, fi) => (
                          <div key={fi} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13 }}>
                            <span style={{ color: plan.color, flexShrink: 0 }}><AppIcon name="file-check" size={14} /></span>
                            <span>{feat}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Actions */}
                    <div style={{ padding: "0 20px 20px", display: "flex", gap: 8 }}>
                      <Button variant="outline" size="sm" className="flex-1" style={{ borderColor: `${plan.color}44`, color: plan.color }}>
                        <AppIcon name="settings" size={13} /> {isRtl ? "إدارة" : "Manage"}
                      </Button>
                      <Button variant="outline" size="sm"
                        style={{ borderColor: "#0f9f6144", color: "#0f9f61" }}
                        onClick={() => { setSelectedPlanIdx(i); setDiscountValue(String(plan.discount)); setDiscountOpen(true); }}>
                        <AppIcon name="tag" size={13} /> {isRtl ? "خصم" : "Discount"}
                      </Button>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Summary Stats */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 20 }}>
              {[
                { labelAr: "إجمالي المشتركين",         labelEn: "Total Subscribers",   value: totalSubs.toString(), icon: "users"       as const, color: ADMIN_PRIMARY },
                { labelAr: "إجمالي MRR",               labelEn: "Total MRR",           value: totalMRR,             icon: "trending-up" as const, color: "#0f9f61"    },
                { labelAr: "متوسط الإيراد لكل مشترك",  labelEn: "Avg Revenue / Sub",   value: "SAR 2,004",          icon: "dollar"      as const, color: "#c05a12"    },
              ].map((stat, i) => (
                <div key={i} className="stat-card" style={{ display: "flex", alignItems: "center", gap: 16 }}>
                  <div style={{ width: 48, height: 48, borderRadius: 14, background: `linear-gradient(135deg,${stat.color},${stat.color}cc)`, display: "grid", placeItems: "center", color: "white", flexShrink: 0, boxShadow: `0 6px 16px ${stat.color}44` }}>
                    <AppIcon name={stat.icon} size={20} />
                  </div>
                  <div>
                    <div style={{ fontSize: 12, color: "var(--muted-foreground)", fontWeight: 600, marginBottom: 3 }}>{isRtl ? stat.labelAr : stat.labelEn}</div>
                    <div style={{ fontSize: 22, fontWeight: 800, color: stat.color }}>{stat.value}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </TabsContent>

        {/* ── Coupons Tab ── */}
        <TabsContent value="coupons">
          <div className="section-grid">
            {/* Summary */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 20 }}>
              {[
                { labelAr: "إجمالي الكوبونات",   labelEn: "Total Coupons",   value: coupons.length,                               color: ADMIN_PRIMARY, icon: "ticket"      as const },
                { labelAr: "كوبونات نشطة",        labelEn: "Active",          value: coupons.filter(c=>c.status==="active").length, color: "#0f9f61",    icon: "file-check"  as const },
                { labelAr: "إجمالي الاستخدامات", labelEn: "Total Uses",      value: coupons.reduce((s,c)=>s+c.used,0),            color: "#1456cc",    icon: "users"       as const },
                { labelAr: "كوبونات منتهية",      labelEn: "Expired",         value: coupons.filter(c=>c.status==="expired").length,color: "#d23b3b",    icon: "alert-triangle" as const },
              ].map((s, i) => (
                <div key={i} className="stat-card" style={{ display: "flex", alignItems: "center", gap: 14 }}>
                  <div style={{ width: 44, height: 44, borderRadius: 12, background: `linear-gradient(135deg,${s.color},${s.color}cc)`, display: "grid", placeItems: "center", color: "white", flexShrink: 0, boxShadow: `0 6px 16px ${s.color}33` }}>
                    <AppIcon name={s.icon} size={18} />
                  </div>
                  <div>
                    <div style={{ fontSize: 11, color: "var(--muted-foreground)", fontWeight: 600, marginBottom: 2 }}>{isRtl ? s.labelAr : s.labelEn}</div>
                    <div style={{ fontSize: 24, fontWeight: 800, color: s.color }}>{s.value}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Coupons Table */}
            <div className="panel" style={{ padding: 0 }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "22px 28px", borderBottom: "1px solid var(--border)" }}>
                <div>
                  <div style={{ fontWeight: 700, fontSize: 16 }}>{isRtl ? "كودات الخصم" : "Discount Codes"}</div>
                  <div style={{ fontSize: 12, color: "var(--muted-foreground)", marginTop: 2 }}>{isRtl ? "جميع الكوبونات المنشأة" : "All created coupon codes"}</div>
                </div>
                <Button onClick={() => setCouponOpen(true)}
                  style={{ background: `linear-gradient(135deg,${ADMIN_PRIMARY},${ADMIN_STRONG})`, border: "none" }}>
                  <AppIcon name="plus-circle" size={15} /> {isRtl ? "كوبون جديد" : "New Coupon"}
                </Button>
              </div>
              <div className="table-wrap">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>{isRtl ? "الكود" : "Code"}</TableHead>
                      <TableHead>{isRtl ? "الخصم" : "Discount"}</TableHead>
                      <TableHead>{isRtl ? "الباقة" : "Plan"}</TableHead>
                      <TableHead>{isRtl ? "الاستخدام" : "Usage"}</TableHead>
                      <TableHead>{isRtl ? "الانتهاء" : "Expiry"}</TableHead>
                      <TableHead>{isRtl ? "الحالة" : "Status"}</TableHead>
                      <TableHead>{isRtl ? "الإجراء" : "Action"}</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {coupons.map((c, i) => {
                      const sm = couponStatusMeta[c.status];
                      const usagePct = Math.round((c.used / c.maxUses) * 100);
                      return (
                        <TableRow key={i}>
                          <TableCell>
                            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                              <div style={{ width: 34, height: 34, borderRadius: 10, background: `${ADMIN_PRIMARY}14`, display: "grid", placeItems: "center", color: ADMIN_PRIMARY, flexShrink: 0 }}>
                                <AppIcon name="ticket" size={14} />
                              </div>
                              <span style={{ fontFamily: "var(--font-mono)", fontWeight: 800, fontSize: 14, letterSpacing: "0.08em", color: ADMIN_PRIMARY }}>{c.code}</span>
                            </div>
                          </TableCell>
                          <TableCell>
                            <span style={{ fontWeight: 700, fontSize: 14, color: "#0f9f61" }}>
                              {c.type === "percent" ? `${c.value}%` : `SAR ${c.value}`}
                            </span>
                            <div style={{ fontSize: 11, color: "var(--muted-foreground)", marginTop: 1 }}>
                              {c.type === "percent" ? (isRtl ? "نسبة مئوية" : "Percentage") : (isRtl ? "مبلغ ثابت" : "Fixed")}
                            </div>
                          </TableCell>
                          <TableCell>
                            <Badge variant="outline" style={{ fontSize: 12, fontWeight: 700 }}>
                              {c.planTarget === "all" ? (isRtl ? "جميع الباقات" : "All Plans") : c.planTarget}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 4 }}>
                              {c.used} / {c.maxUses}
                            </div>
                            <div style={{ width: 80, height: 5, borderRadius: 999, background: "var(--surface-soft)", overflow: "hidden" }}>
                              <div style={{ height: "100%", borderRadius: 999, width: `${usagePct}%`, background: usagePct >= 90 ? "#d23b3b" : usagePct >= 60 ? "#c05a12" : ADMIN_PRIMARY }} />
                            </div>
                          </TableCell>
                          <TableCell style={{ fontSize: 13, color: "var(--muted-foreground)" }}>
                            {isRtl ? c.expiryAr : c.expiryEn}
                          </TableCell>
                          <TableCell>
                            <Badge variant="outline" style={{ background: `${sm.color}14`, color: sm.color, border: `1px solid ${sm.color}30`, fontWeight: 700, fontSize: 11, gap: 5 }}>
                              <span style={{ width: 6, height: 6, borderRadius: "50%", background: sm.color, display: "inline-block" }} />
                              {isRtl ? sm.labelAr : sm.labelEn}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            {c.status !== "expired" && (
                              <Button variant="outline" size="sm"
                                style={{ fontSize: 12 }}
                                onClick={() => toggleCouponStatus(i)}>
                                {c.status === "active"
                                  ? (isRtl ? "إيقاف" : "Pause")
                                  : (isRtl ? "تفعيل" : "Activate")}
                              </Button>
                            )}
                          </TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              </div>
            </div>
          </div>
        </TabsContent>

        {/* ── Renewals Tab ── */}
        <TabsContent value="renewals">
          <div className="panel" style={{ padding: 0 }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "22px 28px", borderBottom: "1px solid var(--border)" }}>
              <div>
                <div style={{ fontWeight: 700, fontSize: 16 }}>{isRtl ? "التجديدات القادمة" : "Upcoming Renewals"}</div>
                <div style={{ fontSize: 12, color: "var(--muted-foreground)", marginTop: 2 }}>{isRtl ? "اشتراكات تستحق خلال 30 يوماً" : "Subscriptions due in the next 30 days"}</div>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 6, padding: "6px 14px", borderRadius: 10, background: "#d23b3b18", color: "#d23b3b", fontSize: 12, fontWeight: 700 }}>
                <AppIcon name="alert-triangle" size={13} /> {isRtl ? "1 متأخر" : "1 Overdue"}
              </div>
            </div>
            <div className="table-wrap">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>{isRtl ? "الوكالة" : "Agency"}</TableHead>
                    <TableHead>{isRtl ? "الباقة" : "Plan"}</TableHead>
                    <TableHead>{isRtl ? "تاريخ التجديد" : "Renewal Date"}</TableHead>
                    <TableHead>{isRtl ? "المبلغ" : "Amount"}</TableHead>
                    <TableHead>{isRtl ? "المتبقي" : "Days Left"}</TableHead>
                    <TableHead>{isRtl ? "الحالة" : "Status"}</TableHead>
                    <TableHead>{isRtl ? "الإجراء" : "Action"}</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {renewals.map((r, i) => {
                    const rs = renewalStatus[r.status];
                    return (
                      <TableRow key={i}>
                        <TableCell>
                          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                            <div style={{ width: 34, height: 34, borderRadius: 10, background: `${ADMIN_PRIMARY}14`, display: "grid", placeItems: "center", color: ADMIN_PRIMARY }}>
                              <AppIcon name="building" size={14} />
                            </div>
                            <span style={{ fontWeight: 600, fontSize: 14 }}>{isRtl ? r.agencyAr : r.agencyEn}</span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline" style={{ background: `${r.planColor}18`, color: r.planColor, border: `1px solid ${r.planColor}30`, fontWeight: 700 }}>
                            {r.plan}
                          </Badge>
                        </TableCell>
                        <TableCell style={{ fontSize: 13, color: "var(--muted-foreground)" }}>{isRtl ? r.dateAr : r.dateEn}</TableCell>
                        <TableCell style={{ fontWeight: 700 }}>{r.amount}</TableCell>
                        <TableCell>
                          {r.status === "renewed"
                            ? <span style={{ fontSize: 12, color: "#0f9f61", fontWeight: 600 }}>{isRtl ? "مكتمل" : "Done"}</span>
                            : r.daysLeft < 0
                            ? <span style={{ fontSize: 12, color: "#d23b3b", fontWeight: 700 }}>{isRtl ? `متأخر ${Math.abs(r.daysLeft)} أيام` : `${Math.abs(r.daysLeft)}d overdue`}</span>
                            : <span style={{ fontSize: 12, color: "var(--muted-foreground)", fontWeight: 600 }}>{isRtl ? `${r.daysLeft} أيام` : `${r.daysLeft} days`}</span>}
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline" style={{ background: `${rs.color}14`, color: rs.color, border: `1px solid ${rs.color}30`, fontWeight: 700, fontSize: 11, gap: 5 }}>
                            <span style={{ width: 6, height: 6, borderRadius: "50%", background: rs.color, display: "inline-block" }} />
                            {isRtl ? rs.labelAr : rs.labelEn}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <Button variant="outline" size="sm" style={{ fontSize: 12 }}>
                            {r.status === "overdue" ? (isRtl ? "إرسال تذكير" : "Send Reminder") : (isRtl ? "عرض" : "View")}
                          </Button>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </AdminShell>
  );
}
