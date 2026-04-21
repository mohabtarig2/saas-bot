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
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

const bookingsList = [
  { id: "#BK-9921", clientAr: "أحمد عبدالله",  clientEn: "Ahmed Abdullah",     serviceAr: "باقة دبي 5 ليالي",        serviceEn: "Dubai 5-Night Package",   dateAr: "١٥ مايو ٢٠٢٦",   dateEn: "May 15, 2026", amount: "8,500",  status: "confirmed" },
  { id: "#BK-9920", clientAr: "سارة الفارسي",   clientEn: "Sara Al-Farsi",      serviceAr: "رحلة إسطنبول عائلية",     serviceEn: "Istanbul Family Trip",    dateAr: "٢٠ مايو ٢٠٢٦",   dateEn: "May 20, 2026", amount: "14,200", status: "pending" },
  { id: "#BK-9919", clientAr: "محمد الزهراني",  clientEn: "Mohammed Al-Zahrani",serviceAr: "فندق شرم الشيخ 3 ليالي", serviceEn: "Sharm El-Sheikh Hotel 3N",dateAr: "١ يونيو ٢٠٢٦",    dateEn: "Jun 1, 2026",  amount: "3,800",  status: "completed" },
  { id: "#BK-9918", clientAr: "نورة العتيبي",   clientEn: "Noura Al-Otaibi",    serviceAr: "باقة مالديف VIP",         serviceEn: "Maldives VIP Package",    dateAr: "١٠ يونيو ٢٠٢٦",  dateEn: "Jun 10, 2026", amount: "32,000", status: "confirmed" },
  { id: "#BK-9917", clientAr: "خالد المطيري",   clientEn: "Khaled Al-Mutairi",  serviceAr: "رحلة باريس 7 ليالي",     serviceEn: "Paris 7-Night Trip",      dateAr: "٢٥ أبريل ٢٠٢٦",  dateEn: "Apr 25, 2026", amount: "11,500", status: "cancelled" },
];

const statusMeta: Record<string, { className: string; dot: string }> = {
  pending:   { className: "bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-900/30 dark:text-amber-300",   dot: "#f59e0b" },
  confirmed: { className: "bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-900/30 dark:text-blue-300",       dot: "#3b82f6" },
  completed: { className: "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-900/30 dark:text-emerald-300", dot: "#10b981" },
  cancelled: { className: "bg-red-50 text-red-700 border-red-200 dark:bg-red-900/30 dark:text-red-300",            dot: "#ef4444" },
};

export default function BookingsPage() {
  const { t, dir } = useLanguage();
  const b = t.bookings;

  const kpis = [
    { label: b.totalBookings,     value: "1,204", delta: "+12%", icon: "calendar-range" as const, color: "#1456cc", bg: "rgba(20,86,204,0.09)"  },
    { label: b.pendingBookings,   value: "48",    delta: "-3",   icon: "clock"          as const, color: "#c05a12", bg: "rgba(192,90,18,0.09)"  },
    { label: b.completedBookings, value: "1,021", delta: "+8%",  icon: "trending-up"    as const, color: "#0f9f61", bg: "rgba(15,159,97,0.09)"  },
    { label: b.revenue,           value: "482K",  delta: "+18%", icon: "dollar"         as const, color: "#7c3aed", bg: "rgba(124,58,237,0.09)" },
  ];

  return (
    <AppShell
      title={b.title}
      subtitle={b.subtitle}
      actions={
        <Button size="sm" className="gap-1.5">
          <AppIcon name="plus-circle" size={14} />
          {b.newBooking}
        </Button>
      }
    >
      <div className="section-grid">
        <div className="grid-4">
          {kpis.map(k => (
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
          <div style={{ padding: "14px 20px", borderBottom: "1px solid var(--border)", display: "flex", gap: 10, alignItems: "center" }}>
            <div style={{ position: "relative", flex: 1 }}>
              <span style={{ position: "absolute", insetInlineStart: 11, top: "50%", transform: "translateY(-50%)", display: "flex", pointerEvents: "none" }}>
                <AppIcon name="search" size={14} className="muted" />
              </span>
              <Input placeholder={t.common.search} className="h-8 text-sm" style={{ paddingInlineStart: 32 }} />
            </div>
            <Tooltip>
              <TooltipTrigger>
                <Button variant="outline" size="sm" className="h-8 gap-1.5"><AppIcon name="filter" size={13} />{t.common.filter}</Button>
              </TooltipTrigger>
              <TooltipContent>تصفية الحجوزات</TooltipContent>
            </Tooltip>
            <Tooltip>
              <TooltipTrigger>
                <Button variant="outline" size="sm" className="h-8 gap-1.5"><AppIcon name="download" size={13} />{t.common.export}</Button>
              </TooltipTrigger>
              <TooltipContent>تصدير CSV</TooltipContent>
            </Tooltip>
          </div>

          <div className="table-wrap">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>{b.colId}</TableHead>
                  <TableHead>{b.colClient}</TableHead>
                  <TableHead>{b.colService}</TableHead>
                  <TableHead>{b.colDate}</TableHead>
                  <TableHead>{b.colAmount}</TableHead>
                  <TableHead>{b.colStatus}</TableHead>
                  <TableHead>{b.colAction}</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {bookingsList.map(bk => {
                  const s = statusMeta[bk.status];
                  return (
                    <TableRow key={bk.id}>
                      <TableCell>
                        <span style={{ fontWeight: 700, color: "var(--primary)", fontFamily: "monospace", fontSize: 12.5 }}>
                          {bk.id}
                        </span>
                      </TableCell>
                      <TableCell style={{ fontWeight: 600 }}>{dir === "rtl" ? bk.clientAr : bk.clientEn}</TableCell>
                      <TableCell className="muted" style={{ fontSize: 13 }}>{dir === "rtl" ? bk.serviceAr : bk.serviceEn}</TableCell>
                      <TableCell className="muted" style={{ fontSize: 13 }}>{dir === "rtl" ? bk.dateAr : bk.dateEn}</TableCell>
                      <TableCell>
                        <span style={{ fontWeight: 700, fontSize: 13.5 }}>{bk.amount}</span>
                        <span className="muted" style={{ fontSize: 11.5, marginInlineStart: 3 }}>SAR</span>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline" className={s.className} style={{ fontSize: 11.5, gap: 5 }}>
                          <span style={{ width: 6, height: 6, borderRadius: 999, background: s.dot, display: "inline-block", flexShrink: 0 }} />
                          {b.statuses[bk.status as keyof typeof b.statuses]}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Link href="/bookings/invoice">
                          <Button variant="ghost" size="sm" className="h-7 gap-1.5 text-xs">
                            <AppIcon name="file-text" size={12} />{b.viewInvoice}
                          </Button>
                        </Link>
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
