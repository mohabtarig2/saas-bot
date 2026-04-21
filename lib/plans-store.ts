/* ── Plan discounts ── */
const DISCOUNTS_KEY = "admin_plan_discounts";

export function getPlanDiscounts(): Record<string, number> {
  if (typeof window === "undefined") return {};
  try {
    const raw = localStorage.getItem(DISCOUNTS_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch { return {}; }
}

export function savePlanDiscount(planName: string, discount: number) {
  const all = getPlanDiscounts();
  all[planName] = discount;
  localStorage.setItem(DISCOUNTS_KEY, JSON.stringify(all));
}

/* ── Coupons ── */
const COUPONS_KEY = "admin_coupons";

export type StoredCoupon = {
  code: string;
  type: "percent" | "fixed";
  value: number;
  planTarget: string; // "all" or plan English name
  maxUses: number;
  used: number;
  expiry: string;    // ISO date string or freeform
  status: "active" | "expired" | "paused";
};

export function getCoupons(): StoredCoupon[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(COUPONS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch { return []; }
}

export function saveCoupons(coupons: StoredCoupon[]) {
  localStorage.setItem(COUPONS_KEY, JSON.stringify(coupons));
}

export function validateCoupon(
  code: string,
  planNameEn: string,
): StoredCoupon | null {
  const all = getCoupons();
  const c = all.find(x => x.code === code.toUpperCase());
  if (!c) return null;
  if (c.status !== "active") return null;
  if (c.used >= c.maxUses) return null;
  if (c.planTarget !== "all" && c.planTarget !== planNameEn) return null;
  return c;
}

export function incrementCouponUsage(code: string) {
  const all = getCoupons();
  const updated = all.map(c =>
    c.code === code ? { ...c, used: c.used + 1 } : c
  );
  saveCoupons(updated);
}
