"use client";

import { useState } from "react";
import { AdminShell } from "@/components/admin-shell";
import { AppIcon } from "@/components/icons";
import { useLanguage } from "@/components/language-provider";
import { AdminModal, MField, inputStyle, selectStyle } from "@/components/admin-modal";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";

const ADMIN_PRIMARY = "#7c3aed";
const ADMIN_STRONG  = "#5b21b6";

type ServiceStatus = "active" | "pending" | "flagged" | "returned";

type Service = {
  id: number;
  nameAr: string; nameEn: string;
  agency: string; agencyEn: string;
  cat: string;
  price: string;
  bookings: number;
  status: ServiceStatus;
  returnNote?: string;
};

const initialServices: Service[] = [
  { id: 1, nameAr: "باقة دبي 5 ليالٍ",        nameEn: "Dubai 5-Night Package",      agency: "وكالة النخبة",  agencyEn: "Elite Agency",    cat: "packages",  price: "8,500", bookings: 89,  status: "active"  },
  { id: 2, nameAr: "رحلة إسطنبول",            nameEn: "Istanbul Trip",              agency: "رحلات الأفق",   agencyEn: "Horizon Travels", cat: "packages",  price: "6,200", bookings: 67,  status: "active"  },
  { id: 3, nameAr: "تذاكر طيران الرياض-لندن", nameEn: "Riyadh-London Flights",      agency: "ساعات السفر",   agencyEn: "Travel Hours",    cat: "flights",   price: "3,200", bookings: 124, status: "active"  },
  { id: 4, nameAr: "فندق ماريوت القاهرة",     nameEn: "Marriott Cairo Hotel",       agency: "درب المسافر",   agencyEn: "Traveler's Path", cat: "hotels",    price: "1,800", bookings: 34,  status: "flagged" },
  { id: 5, nameAr: "تأشيرة الولايات المتحدة", nameEn: "US Visa Assistance",         agency: "نجوم الرحلات",  agencyEn: "Star Trips",      cat: "visas",     price: "500",   bookings: 201, status: "active"  },
  { id: 6, nameAr: "جولة سفاري بالي",         nameEn: "Bali Safari Tour",           agency: "تجارب العالم",  agencyEn: "World Exp.",      cat: "packages",  price: "4,800", bookings: 45,  status: "pending" },
  { id: 7, nameAr: "نقل VIP من مطار دبي",     nameEn: "Dubai Airport VIP Transfer", agency: "وكالة النخبة",  agencyEn: "Elite Agency",    cat: "transfers", price: "350",   bookings: 312, status: "pending" },
  { id: 8, nameAr: "باقة مالديف رومانسية",    nameEn: "Maldives Romantic Package",  agency: "رحلات الأفق",   agencyEn: "Horizon Travels", cat: "packages",  price: "12,400", bookings: 0,  status: "pending" },
];

const catColors: Record<string, { bg: string; color: string; label: string; labelAr: string }> = {
  packages:  { bg: "rgba(20,86,204,0.1)",  color: "#1456cc", label: "Package",  labelAr: "باقة"    },
  flights:   { bg: "rgba(124,58,237,0.1)", color: "#7c3aed", label: "Flight",   labelAr: "رحلة"    },
  hotels:    { bg: "rgba(192,90,18,0.1)",  color: "#c05a12", label: "Hotel",    labelAr: "فندق"    },
  visas:     { bg: "rgba(15,159,97,0.1)",  color: "#0f9f61", label: "Visa",     labelAr: "تأشيرة"  },
  transfers: { bg: "rgba(95,113,136,0.1)", color: "#5f7188", label: "Transfer", labelAr: "نقل"     },
};

const statusCfg: Record<ServiceStatus, { bg: string; color: string; label: string; labelAr: string }> = {
  active:   { bg: "rgba(15,159,97,0.1)",  color: "#0f9f61", label: "Active",   labelAr: "نشط"          },
  pending:  { bg: "rgba(192,90,18,0.1)",  color: "#c05a12", label: "Pending",  labelAr: "انتظار المراجعة" },
  flagged:  { bg: "rgba(210,59,59,0.1)",  color: "#d23b3b", label: "Flagged",  labelAr: "مُبلَّغ"       },
  returned: { bg: "rgba(95,113,136,0.1)", color: "#5f7188", label: "Returned", labelAr: "مُرجَع"         },
};

const agencyOptions = ["وكالة النخبة", "رحلات الأفق", "ساعات السفر", "جولات الربوع", "درب المسافر", "نجوم الرحلات", "تجارب العالم"];

export default function ServicesPage() {
  const { dir } = useLanguage();
  const isRtl = dir === "rtl";

  const [services, setServices] = useState<Service[]>(initialServices);
  const [addOpen, setAddOpen]   = useState(false);
  const [reviewSvc, setReviewSvc] = useState<Service | null>(null);
  const [returnNote, setReturnNote] = useState("");
  const [filterStatus, setFilterStatus] = useState<ServiceStatus | "all">("all");

  const [form, setForm] = useState({
    nameAr: "", nameEn: "", agency: agencyOptions[0],
    cat: "packages", price: "", desc: "",
  });
  const setF = (k: string, v: string) => setForm(f => ({ ...f, [k]: v }));

  /* ── Actions ── */
  function approve(id: number) {
    setServices(ss => ss.map(s => s.id === id ? { ...s, status: "active" } : s));
    setReviewSvc(null);
  }

  function returnService(id: number) {
    if (!returnNote.trim()) return;
    setServices(ss => ss.map(s => s.id === id ? { ...s, status: "returned", returnNote } : s));
    setReviewSvc(null);
    setReturnNote("");
  }

  function flagService(id: number) {
    setServices(ss => ss.map(s => s.id === id ? { ...s, status: "flagged" } : s));
  }

  /* ── Derived counts ── */
  const pending  = services.filter(s => s.status === "pending").length;
  const active   = services.filter(s => s.status === "active").length;
  const flagged  = services.filter(s => s.status === "flagged").length;
  const returned = services.filter(s => s.status === "returned").length;

  const filtered = filterStatus === "all" ? services : services.filter(s => s.status === filterStatus);

  return (
    <AdminShell
      title={isRtl ? "خدمات الوكلاء" : "Agency Services"}
      subtitle={isRtl ? "مراجعة وإدارة خدمات جميع الوكالات" : "Review and manage services across all agencies"}
      actions={
        <Button onClick={() => setAddOpen(true)}
          style={{ background: `linear-gradient(135deg,${ADMIN_PRIMARY},${ADMIN_STRONG})`, border: "none" }}>
          <AppIcon name="plus-circle" size={15} /> {isRtl ? "إضافة خدمة" : "Add Service"}
        </Button>
      }
    >
      {/* ── Add Service Modal ── */}
      <AdminModal
        open={addOpen} onClose={() => setAddOpen(false)}
        title={isRtl ? "إضافة خدمة جديدة" : "Add New Service"}
        subtitle={isRtl ? "أضف خدمة جديدة لوكالة من المنصة" : "Add a new service for an agency"}
        footer={
          <>
            <Button variant="outline" onClick={() => setAddOpen(false)}>{isRtl ? "إلغاء" : "Cancel"}</Button>
            <Button onClick={() => setAddOpen(false)}
              style={{ background: `linear-gradient(135deg,${ADMIN_PRIMARY},${ADMIN_STRONG})`, border: "none" }}>
              <AppIcon name="plus-circle" size={15} /> {isRtl ? "إضافة" : "Add Service"}
            </Button>
          </>
        }
      >
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18 }}>
          <MField label={isRtl ? "اسم الخدمة (عربي)" : "Service Name (Arabic)"} half>
            <input style={inputStyle} placeholder="باقة دبي 5 ليالٍ" value={form.nameAr} onChange={e => setF("nameAr", e.target.value)} />
          </MField>
          <MField label={isRtl ? "اسم الخدمة (إنجليزي)" : "Service Name (English)"} half>
            <input style={inputStyle} placeholder="Dubai 5-Night Package" value={form.nameEn} onChange={e => setF("nameEn", e.target.value)} />
          </MField>
          <MField label={isRtl ? "الوكالة" : "Agency"} half>
            <select style={selectStyle} value={form.agency} onChange={e => setF("agency", e.target.value)}>
              {agencyOptions.map(a => <option key={a} value={a}>{a}</option>)}
            </select>
          </MField>
          <MField label={isRtl ? "الفئة" : "Category"} half>
            <select style={selectStyle} value={form.cat} onChange={e => setF("cat", e.target.value)}>
              <option value="packages">{isRtl ? "باقة" : "Package"}</option>
              <option value="flights">{isRtl ? "رحلة طيران" : "Flight"}</option>
              <option value="hotels">{isRtl ? "فندق" : "Hotel"}</option>
              <option value="visas">{isRtl ? "تأشيرة" : "Visa"}</option>
              <option value="transfers">{isRtl ? "نقل" : "Transfer"}</option>
            </select>
          </MField>
          <MField label={isRtl ? "السعر (ر.س)" : "Price (SAR)"} half>
            <input style={inputStyle} type="number" placeholder="1500" value={form.price} onChange={e => setF("price", e.target.value)} />
          </MField>
          <MField label={isRtl ? "الوصف" : "Description"}>
            <textarea style={{ ...inputStyle, minHeight: 90, resize: "vertical" }}
              placeholder={isRtl ? "وصف الخدمة..." : "Service description..."} value={form.desc} onChange={e => setF("desc", e.target.value)} />
          </MField>
        </div>
      </AdminModal>

      {/* ── Review / Approve Modal ── */}
      {reviewSvc && (
        <AdminModal
          open={!!reviewSvc} onClose={() => { setReviewSvc(null); setReturnNote(""); }}
          width={540}
          title={isRtl ? "مراجعة الخدمة" : "Review Service"}
          subtitle={isRtl ? "قرر قبول أو إرجاع هذه الخدمة" : "Decide to approve or return this service"}
          footer={
            <>
              <Button variant="outline" onClick={() => { setReviewSvc(null); setReturnNote(""); }}>
                {isRtl ? "إغلاق" : "Close"}
              </Button>
              <Button variant="outline"
                disabled={!returnNote.trim()}
                onClick={() => returnService(reviewSvc.id)}
                style={{ borderColor: "#d23b3b44", color: "#d23b3b" }}>
                <AppIcon name="x" size={14} /> {isRtl ? "إرجاع" : "Return"}
              </Button>
              <Button onClick={() => approve(reviewSvc.id)}
                style={{ background: "linear-gradient(135deg,#0f9f61,#0a7a4a)", border: "none" }}>
                <AppIcon name="check" size={14} /> {isRtl ? "موافقة" : "Approve"}
              </Button>
            </>
          }
        >
          {/* Service details card */}
          <div style={{ padding: "16px 20px", borderRadius: 14, background: "var(--surface-soft)", border: "1px solid var(--border)", marginBottom: 20 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 14 }}>
              <div style={{ width: 44, height: 44, borderRadius: 12, background: `${catColors[reviewSvc.cat]?.color ?? "#7c3aed"}18`, display: "grid", placeItems: "center", color: catColors[reviewSvc.cat]?.color ?? "#7c3aed", flexShrink: 0 }}>
                <AppIcon name="shopping-bag" size={20} />
              </div>
              <div>
                <div style={{ fontWeight: 800, fontSize: 16 }}>{isRtl ? reviewSvc.nameAr : reviewSvc.nameEn}</div>
                <div style={{ fontSize: 12, color: "var(--muted-foreground)", marginTop: 2 }}>
                  {isRtl ? reviewSvc.agency : reviewSvc.agencyEn}
                </div>
              </div>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12 }}>
              {[
                { labelAr: "الفئة",     labelEn: "Category", value: isRtl ? (catColors[reviewSvc.cat]?.labelAr ?? "") : (catColors[reviewSvc.cat]?.label ?? "") },
                { labelAr: "السعر",     labelEn: "Price",    value: `SAR ${reviewSvc.price}` },
                { labelAr: "الحجوزات", labelEn: "Bookings", value: String(reviewSvc.bookings) },
              ].map((row, i) => (
                <div key={i} style={{ padding: "10px 14px", borderRadius: 10, background: "var(--surface)", border: "1px solid var(--border)", textAlign: "center" }}>
                  <div style={{ fontSize: 11, color: "var(--muted-foreground)", fontWeight: 600, marginBottom: 4 }}>{isRtl ? row.labelAr : row.labelEn}</div>
                  <div style={{ fontWeight: 800, fontSize: 15 }}>{row.value}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Return reason */}
          <MField label={isRtl ? "سبب الإرجاع (مطلوب للإرجاع)" : "Return Reason (required to return)"}>
            <textarea
              style={{ ...inputStyle, minHeight: 90, resize: "vertical" }}
              placeholder={isRtl ? "اذكر سبب الإرجاع للوكالة..." : "Describe the reason for returning to the agency..."}
              value={returnNote}
              onChange={e => setReturnNote(e.target.value)}
            />
          </MField>
        </AdminModal>
      )}

      <div className="section-grid">
        {/* ── KPIs ── */}
        <div className="grid-4">
          {[
            { labelAr: "إجمالي الخدمات",   labelEn: "Total Services",   value: services.length, icon: "shopping-bag"   as const, color: ADMIN_PRIMARY },
            { labelAr: "نشطة",             labelEn: "Active",           value: active,           icon: "activity"       as const, color: "#0f9f61"    },
            { labelAr: "انتظار المراجعة",  labelEn: "Pending Review",   value: pending,          icon: "clock"          as const, color: "#c05a12"    },
            { labelAr: "مُبلَّغ عنها",     labelEn: "Flagged",          value: flagged,          icon: "alert-triangle" as const, color: "#d23b3b"    },
          ].map(k => (
            <div key={k.labelEn} className="stat-card" style={{ position: "relative", overflow: "hidden" }}>
              <div style={{ position: "absolute", top: 0, insetInlineEnd: 0, width: 70, height: 70, background: `${k.color}18`, borderRadius: isRtl ? "0 24px 0 70px" : "24px 0 70px 0" }} />
              <div style={{ width: 40, height: 40, borderRadius: 12, background: k.color, display: "grid", placeItems: "center", color: "white", marginBottom: 14 }}>
                <AppIcon name={k.icon} size={18} />
              </div>
              <div className="muted" style={{ fontSize: 13, marginBottom: 4 }}>{isRtl ? k.labelAr : k.labelEn}</div>
              <div style={{ fontSize: 26, fontWeight: 800 }}>{k.value}</div>
            </div>
          ))}
        </div>

        {/* ── Pending Queue Banner ── */}
        {pending > 0 && (
          <div style={{ display: "flex", alignItems: "center", gap: 16, padding: "16px 22px", borderRadius: 16, background: "rgba(192,90,18,0.08)", border: "1.5px solid rgba(192,90,18,0.2)" }}>
            <div style={{ width: 42, height: 42, borderRadius: 12, background: "linear-gradient(135deg,#c05a12,#9a4710)", display: "grid", placeItems: "center", color: "white", flexShrink: 0 }}>
              <AppIcon name="clock" size={18} />
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 700, fontSize: 14.5, color: "#c05a12" }}>
                {isRtl ? `${pending} خدمات تنتظر مراجعتك` : `${pending} services awaiting your review`}
              </div>
              <div style={{ fontSize: 12.5, color: "var(--muted-foreground)", marginTop: 2 }}>
                {isRtl ? "قم بمراجعة الخدمات المضافة من الوكالات وقبولها أو إرجاعها" : "Review agency-submitted services and approve or return them"}
              </div>
            </div>
            <Button size="sm"
              style={{ background: "linear-gradient(135deg,#c05a12,#9a4710)", border: "none", flexShrink: 0 }}
              onClick={() => setFilterStatus("pending")}>
              {isRtl ? "عرض الانتظار" : "View Pending"}
            </Button>
          </div>
        )}

        {/* ── Filter Tabs ── */}
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          {([
            { key: "all",      labelAr: "الكل",              labelEn: "All",            count: services.length },
            { key: "pending",  labelAr: "انتظار المراجعة",   labelEn: "Pending Review", count: pending  },
            { key: "active",   labelAr: "نشطة",              labelEn: "Active",         count: active   },
            { key: "flagged",  labelAr: "مُبلَّغ عنها",      labelEn: "Flagged",        count: flagged  },
            { key: "returned", labelAr: "مُرجَعة",           labelEn: "Returned",       count: returned },
          ] as const).map(tab => (
            <button key={tab.key} type="button"
              onClick={() => setFilterStatus(tab.key as ServiceStatus | "all")}
              style={{
                display: "flex", alignItems: "center", gap: 7,
                padding: "7px 14px", borderRadius: 10, fontSize: 13, fontWeight: 600, cursor: "pointer",
                border: filterStatus === tab.key ? `1.5px solid ${ADMIN_PRIMARY}` : "1.5px solid var(--border)",
                background: filterStatus === tab.key ? `${ADMIN_PRIMARY}10` : "var(--surface)",
                color: filterStatus === tab.key ? ADMIN_PRIMARY : "var(--muted-foreground)",
                transition: "all 0.15s",
              }}>
              {isRtl ? tab.labelAr : tab.labelEn}
              <span style={{ padding: "1px 7px", borderRadius: 999, fontSize: 11, fontWeight: 800, background: filterStatus === tab.key ? `${ADMIN_PRIMARY}20` : "var(--surface-soft)", color: filterStatus === tab.key ? ADMIN_PRIMARY : "var(--muted-foreground)" }}>
                {tab.count}
              </span>
            </button>
          ))}
        </div>

        {/* ── Table ── */}
        <div className="panel" style={{ padding: 0, overflow: "hidden" }}>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>{isRtl ? "الخدمة" : "Service"}</TableHead>
                <TableHead>{isRtl ? "الوكالة" : "Agency"}</TableHead>
                <TableHead>{isRtl ? "الفئة" : "Category"}</TableHead>
                <TableHead>{isRtl ? "السعر (ر.س)" : "Price (SAR)"}</TableHead>
                <TableHead>{isRtl ? "الحجوزات" : "Bookings"}</TableHead>
                <TableHead>{isRtl ? "الحالة" : "Status"}</TableHead>
                <TableHead>{isRtl ? "إجراء" : "Action"}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map(svc => {
                const cat = catColors[svc.cat] ?? catColors["packages"];
                const st  = statusCfg[svc.status];
                const isPending = svc.status === "pending";
                return (
                  <TableRow key={svc.id} style={isPending ? { background: "rgba(192,90,18,0.03)" } : undefined}>
                    <TableCell>
                      <div style={{ fontWeight: 600 }}>{isRtl ? svc.nameAr : svc.nameEn}</div>
                      {svc.returnNote && (
                        <div style={{ fontSize: 11.5, color: "#d23b3b", marginTop: 3, display: "flex", alignItems: "center", gap: 4 }}>
                          <AppIcon name="info" size={11} />
                          {svc.returnNote}
                        </div>
                      )}
                    </TableCell>
                    <TableCell style={{ fontSize: 13, color: "var(--muted-foreground)" }}>
                      {isRtl ? svc.agency : svc.agencyEn}
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline" style={{ background: cat.bg, color: cat.color, border: `1px solid ${cat.color}30`, fontWeight: 700, fontSize: 12 }}>
                        {isRtl ? cat.labelAr : cat.label}
                      </Badge>
                    </TableCell>
                    <TableCell style={{ fontWeight: 700 }}>{svc.price}</TableCell>
                    <TableCell style={{ fontWeight: 600, textAlign: "center" }}>{svc.bookings}</TableCell>
                    <TableCell>
                      <Badge variant="outline" style={{ background: st.bg, color: st.color, border: `1px solid ${st.color}30`, fontWeight: 700, fontSize: 11, gap: 5 }}>
                        <span style={{ width: 6, height: 6, borderRadius: "50%", background: st.color, display: "inline-block" }} />
                        {isRtl ? st.labelAr : st.label}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div style={{ display: "flex", gap: 6 }}>
                        {isPending ? (
                          <>
                            {/* Approve */}
                            <Button size="sm" style={{ background: "linear-gradient(135deg,#0f9f61,#0a7a4a)", border: "none", fontSize: 12, gap: 5 }}
                              onClick={() => approve(svc.id)}>
                              <AppIcon name="check" size={12} />
                              {isRtl ? "موافقة" : "Approve"}
                            </Button>
                            {/* Return (opens modal for reason) */}
                            <Button size="sm" variant="outline" style={{ borderColor: "#d23b3b44", color: "#d23b3b", fontSize: 12, gap: 5 }}
                              onClick={() => { setReviewSvc(svc); setReturnNote(""); }}>
                              <AppIcon name="x" size={12} />
                              {isRtl ? "إرجاع" : "Return"}
                            </Button>
                          </>
                        ) : svc.status === "active" ? (
                          <>
                            <Button size="sm" variant="outline" style={{ fontSize: 12, gap: 5 }}
                              onClick={() => setReviewSvc(svc)}>
                              <AppIcon name="file-text" size={12} />
                              {isRtl ? "تفاصيل" : "Details"}
                            </Button>
                            <Button size="sm" variant="outline" style={{ fontSize: 12, gap: 5, borderColor: "#d23b3b44", color: "#d23b3b" }}
                              onClick={() => flagService(svc.id)}>
                              <AppIcon name="alert-triangle" size={12} />
                              {isRtl ? "إبلاغ" : "Flag"}
                            </Button>
                          </>
                        ) : (
                          <Button size="sm" variant="outline" style={{ fontSize: 12, gap: 5 }}
                            onClick={() => { setReviewSvc(svc); setReturnNote(""); }}>
                            <AppIcon name="file-text" size={12} />
                            {isRtl ? "مراجعة" : "Review"}
                          </Button>
                        )}
                      </div>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </div>
      </div>
    </AdminShell>
  );
}
