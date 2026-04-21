"use client";

import Link from "next/link";
import { AppShell } from "@/components/app-shell";
import { AppIcon } from "@/components/icons";
import { useLanguage } from "@/components/language-provider";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";

type SvcStatus = "active" | "inactive" | "pending" | "returned";

const servicesList: {
  id: number; nameAr: string; nameEn: string; cat: string;
  price: number; duration: (d: string) => string;
  status: SvcStatus; bookings: number; returnNote?: string;
}[] = [
  { id: 1, nameAr: "باقة دبي 5 ليالي",        nameEn: "Dubai 5-Night Package",   cat: "packages", price: 8500, duration: d => d === "rtl" ? "5 ليالي"   : "5 nights",  status: "active",   bookings: 89  },
  { id: 2, nameAr: "رحلة إسطنبول",             nameEn: "Istanbul Trip",            cat: "packages", price: 6200, duration: d => d === "rtl" ? "7 ليالي"   : "7 nights",  status: "active",   bookings: 67  },
  { id: 3, nameAr: "تذاكر طيران الرياض-لندن",  nameEn: "Riyadh-London Flights",    cat: "flights",  price: 3200, duration: d => d === "rtl" ? "يوم واحد" : "1 day",     status: "active",   bookings: 124 },
  { id: 4, nameAr: "فندق ماريوت القاهرة",      nameEn: "Marriott Cairo Hotel",     cat: "hotels",   price: 1800, duration: d => d === "rtl" ? "لكل ليلة" : "per night", status: "inactive", bookings: 34  },
  { id: 5, nameAr: "تأشيرة الولايات المتحدة",  nameEn: "US Visa Assistance",       cat: "visas",    price: 500,  duration: d => d === "rtl" ? "7-14 يوم" : "7-14 days", status: "active",   bookings: 201 },
  { id: 6, nameAr: "جولة سفاري بالي",          nameEn: "Bali Safari Tour",         cat: "packages", price: 4800, duration: d => d === "rtl" ? "8 ليالي"   : "8 nights",  status: "pending",  bookings: 0   },
  { id: 7, nameAr: "باقة مالديف رومانسية",     nameEn: "Maldives Romantic Package",cat: "packages", price:12400, duration: d => d === "rtl" ? "6 ليالي"   : "6 nights",  status: "returned", bookings: 0,
    returnNote: "يرجى إضافة تفاصيل الإقامة وسياسة الإلغاء" },
];

const statusMeta: Record<SvcStatus, { label: string; labelAr: string; className: string; dot: string }> = {
  active:   { label: "Active",          labelAr: "نشط",             className: "bg-emerald-50 text-emerald-700 border-emerald-200", dot: "#10b981" },
  inactive: { label: "Inactive",        labelAr: "غير نشط",          className: "bg-slate-50 text-slate-600 border-slate-200",       dot: "#94a3b8" },
  pending:  { label: "Pending Review",  labelAr: "قيد المراجعة",     className: "bg-amber-50 text-amber-700 border-amber-200",       dot: "#f59e0b" },
  returned: { label: "Returned",        labelAr: "مُرجَع – يحتاج تعديل", className: "bg-red-50 text-red-700 border-red-200",         dot: "#ef4444" },
};

const catMeta: Record<string, { className: string; dot: string }> = {
  packages:   { className: "bg-blue-50 text-blue-700 border-blue-200",     dot: "#3b82f6" },
  flights:    { className: "bg-purple-50 text-purple-700 border-purple-200",dot: "#8b5cf6" },
  hotels:     { className: "bg-amber-50 text-amber-700 border-amber-200",   dot: "#f59e0b" },
  visas:      { className: "bg-emerald-50 text-emerald-700 border-emerald-200",dot: "#10b981" },
  transfers:  { className: "bg-red-50 text-red-700 border-red-200",         dot: "#ef4444" },
  activities: { className: "bg-orange-50 text-orange-700 border-orange-200",dot: "#f97316" },
};

export default function ServicesPage() {
  const { t, dir } = useLanguage();
  const s = t.services;
  const as_ = t.addService;

  const kpis = [
    { label: s.totalServices,  value: "18",        delta: "+3",   icon: "shopping-bag" as const, color: "#1456cc", bg: "rgba(20,86,204,0.09)"  },
    { label: s.activeServices, value: "15",        delta: "83%",  icon: "trending-up"  as const, color: "#0f9f61", bg: "rgba(15,159,97,0.09)"  },
    { label: s.categories,     value: "6",         delta: "+1",   icon: "filter"       as const, color: "#7c3aed", bg: "rgba(124,58,237,0.09)" },
    { label: s.avgPrice,       value: "4,040 SAR", delta: "+7%",  icon: "star"         as const, color: "#c05a12", bg: "rgba(192,90,18,0.09)"  },
  ];

  return (
    <AppShell
      title={s.title}
      subtitle={s.subtitle}
      actions={
        <Link href="/services/new">
          <Button size="sm" className="gap-1.5">
            <AppIcon name="plus-circle" size={14} />
            {s.addService}
          </Button>
        </Link>
      }
    >
      <div className="section-grid">
        <div className="grid-4">
          {kpis.map((k) => (
            <div key={k.label} className="stat-card" style={{ position: "relative", overflow: "hidden" }}>
              <div style={{ position: "absolute", top: 0, insetInlineEnd: 0, width: 60, height: 60, background: k.bg, borderRadius: dir === "rtl" ? "0 18px 0 56px" : "18px 0 56px 0" }} />
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14 }}>
                <div style={{ width: 38, height: 38, borderRadius: 10, background: k.color, display: "grid", placeItems: "center", color: "white" }}>
                  <AppIcon name={k.icon} size={17} />
                </div>
                <span style={{ fontSize: 11, fontWeight: 600, color: "#0f9f61", background: "rgba(15,159,97,0.10)", padding: "3px 8px", borderRadius: 999 }}>
                  {k.delta}
                </span>
              </div>
              <div style={{ fontSize: 11.5, color: "var(--muted-foreground)", marginBottom: 3 }}>{k.label}</div>
              <div style={{ fontSize: 24, fontWeight: 800, fontFamily: "var(--font-headline)", letterSpacing: "-0.03em" }}>{k.value}</div>
            </div>
          ))}
        </div>

        <div className="panel" style={{ padding: 0, overflow: "hidden" }}>
          <div style={{ padding: "14px 20px", borderBottom: "1px solid var(--border)", display: "flex", gap: 10 }}>
            <div style={{ position: "relative", flex: 1 }}>
              <span style={{ position: "absolute", insetInlineStart: 11, top: "50%", transform: "translateY(-50%)", display: "flex", pointerEvents: "none" }}>
                <AppIcon name="search" size={14} className="muted" />
              </span>
              <Input placeholder={t.common.search} className="h-8 text-sm" style={{ paddingInlineStart: 32 }} />
            </div>
          </div>

          <div className="table-wrap">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>{s.colService}</TableHead>
                  <TableHead>{s.colCategory}</TableHead>
                  <TableHead>{s.colPrice}</TableHead>
                  <TableHead>{s.colDuration}</TableHead>
                  <TableHead>{s.colStatus}</TableHead>
                  <TableHead>{s.colAction}</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {servicesList.map((svc) => {
                  const cm = catMeta[svc.cat];
                  return (
                    <TableRow key={svc.id}>
                      <TableCell>
                        <div style={{ fontWeight: 600 }}>{dir === "rtl" ? svc.nameAr : svc.nameEn}</div>
                        <div style={{ fontSize: 12, color: "var(--muted-foreground)" }}>
                          {svc.bookings} {dir === "rtl" ? "حجز" : "bookings"}
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline" className={cm.className} style={{ fontSize: 11.5, gap: 5 }}>
                          <span style={{ width: 6, height: 6, borderRadius: 999, background: cm.dot, display: "inline-block", flexShrink: 0 }} />
                          {as_.categories[svc.cat as keyof typeof as_.categories]}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <span style={{ fontWeight: 700 }}>{svc.price.toLocaleString()}</span>
                        <span className="muted" style={{ fontSize: 11.5, marginInlineStart: 3 }}>SAR</span>
                      </TableCell>
                      <TableCell className="muted" style={{ fontSize: 13 }}>{svc.duration(dir)}</TableCell>
                      <TableCell>
                        <Badge variant="outline" className={statusMeta[svc.status].className} style={{ fontSize: 11.5, gap: 5 }}>
                          <span style={{ width: 6, height: 6, borderRadius: 999, background: statusMeta[svc.status].dot, display: "inline-block", flexShrink: 0 }} />
                          {dir === "rtl" ? statusMeta[svc.status].labelAr : statusMeta[svc.status].label}
                        </Badge>
                        {svc.returnNote && (
                          <div style={{ fontSize: 11, color: "#d23b3b", marginTop: 4, display: "flex", alignItems: "flex-start", gap: 4, maxWidth: 200 }}>
                            <AppIcon name="info" size={11} />
                            <span>{svc.returnNote}</span>
                          </div>
                        )}
                      </TableCell>
                      <TableCell>
                        <Button variant="ghost" size="sm" className="h-7 text-xs gap-1.5">
                          <AppIcon name="file-text" size={12} />
                          {t.common.edit}
                        </Button>
                      </TableCell>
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
