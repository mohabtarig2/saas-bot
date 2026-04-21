"use client";

import Link from "next/link";
import { useState } from "react";
import { AppShell } from "@/components/app-shell";
import { AppIcon } from "@/components/icons";
import { useLanguage } from "@/components/language-provider";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";

const leads = [
  { id: 1, name: "أحمد عبدالله",  nameEn: "Ahmed Abdullah",      phone: "+966501234567", stage: "interested",  source: "whatsapp", date: "١٢ أبريل ٢٠٢٦", dateEn: "Apr 12, 2026", value: "5,200" },
  { id: 2, name: "سارة الفارسي",  nameEn: "Sara Al-Farsi",        phone: "+966559876543", stage: "negotiating", source: "referral",  date: "١٠ أبريل ٢٠٢٦", dateEn: "Apr 10, 2026", value: "12,800" },
  { id: 3, name: "محمد الزهراني", nameEn: "Mohammed Al-Zahrani",  phone: "+966543210987", stage: "new",         source: "website",   date: "١٤ أبريل ٢٠٢٦", dateEn: "Apr 14, 2026", value: "3,400" },
  { id: 4, name: "نورة العتيبي",  nameEn: "Noura Al-Otaibi",      phone: "+966566543210", stage: "converted",   source: "whatsapp", date: "٨ أبريل ٢٠٢٦",  dateEn: "Apr 8, 2026",  value: "18,500" },
  { id: 5, name: "خالد المطيري",  nameEn: "Khaled Al-Mutairi",    phone: "+966501112233", stage: "contacted",   source: "social",   date: "١٣ أبريل ٢٠٢٦", dateEn: "Apr 13, 2026", value: "7,100" },
  { id: 6, name: "فاطمة الشهري", nameEn: "Fatima Al-Shahri",      phone: "+966533445566", stage: "lost",        source: "website",   date: "٥ أبريل ٢٠٢٦",  dateEn: "Apr 5, 2026",  value: "9,000" },
];

const stageMeta: Record<string, { className: string; dot: string }> = {
  new:         { className: "bg-purple-50 text-purple-700 border-purple-200",   dot: "#8b5cf6" },
  contacted:   { className: "bg-blue-50 text-blue-700 border-blue-200",         dot: "#3b82f6" },
  interested:  { className: "bg-emerald-50 text-emerald-700 border-emerald-200",dot: "#10b981" },
  negotiating: { className: "bg-amber-50 text-amber-700 border-amber-200",      dot: "#f59e0b" },
  converted:   { className: "bg-emerald-50 text-emerald-800 border-emerald-300",dot: "#059669" },
  lost:        { className: "bg-red-50 text-red-700 border-red-200",            dot: "#ef4444" },
};

const avatarGradients = [
  "linear-gradient(135deg,#1456cc,#3b82f6)",
  "linear-gradient(135deg,#0f9f61,#34d399)",
  "linear-gradient(135deg,#7c3aed,#a78bfa)",
  "linear-gradient(135deg,#c05a12,#fb923c)",
  "linear-gradient(135deg,#0891b2,#22d3ee)",
  "linear-gradient(135deg,#be185d,#f472b6)",
];

export default function CRMPage() {
  const { t, dir } = useLanguage();
  const c = t.crm;
  const [search, setSearch] = useState("");

  const filtered = leads.filter(l =>
    (dir === "rtl" ? l.name : l.nameEn).toLowerCase().includes(search.toLowerCase())
  );

  const kpis = [
    { label: c.totalLeads,      value: "148",   delta: "+14%", icon: "users2"        as const, color: "#1456cc", bg: "rgba(20,86,204,0.09)"   },
    { label: c.converted,       value: "62",    delta: "+6%",  icon: "trending-up"   as const, color: "#0f9f61", bg: "rgba(15,159,97,0.09)"   },
    { label: c.inProgress,      value: "71",    delta: "+3",   icon: "message-circle"as const, color: "#c05a12", bg: "rgba(192,90,18,0.09)"   },
    { label: c.conversionRate,  value: "41.9%", delta: "+2%",  icon: "star"          as const, color: "#7c3aed", bg: "rgba(124,58,237,0.09)"  },
  ];

  return (
    <AppShell
      title={c.title}
      subtitle={c.subtitle}
      actions={
        <Link href="/crm/new">
          <Button size="sm" className="gap-1.5">
            <AppIcon name="user-plus" size={14} />
            {c.addClient}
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
          <div style={{ padding: "14px 20px", borderBottom: "1px solid var(--border)", display: "flex", gap: 10, alignItems: "center" }}>
            <div style={{ position: "relative", flex: 1 }}>
              <span style={{ position: "absolute", insetInlineStart: 11, top: "50%", transform: "translateY(-50%)", display: "flex", pointerEvents: "none" }}>
                <AppIcon name="search" size={14} className="muted" />
              </span>
              <Input
                placeholder={t.common.search}
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="h-8 text-sm"
                style={{ paddingInlineStart: 32 }}
              />
            </div>
            <Button variant="outline" size="sm" className="h-8 gap-1.5">
              <AppIcon name="filter" size={13} />
              {t.common.filter}
            </Button>
          </div>

          <div className="table-wrap">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>{c.colName}</TableHead>
                  <TableHead>{c.colPhone}</TableHead>
                  <TableHead>{c.colStage}</TableHead>
                  <TableHead>{c.colSource}</TableHead>
                  <TableHead>{c.colDate}</TableHead>
                  <TableHead>{c.colAction}</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.map((lead, idx) => {
                  const s = stageMeta[lead.stage];
                  return (
                    <TableRow key={lead.id}>
                      <TableCell>
                        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                          <div style={{
                            width: 34, height: 34, borderRadius: 999,
                            background: avatarGradients[idx % avatarGradients.length],
                            color: "white", display: "grid", placeItems: "center",
                            fontSize: 13, fontWeight: 700, flexShrink: 0,
                          }}>
                            {(dir === "rtl" ? lead.name : lead.nameEn).charAt(0)}
                          </div>
                          <div>
                            <div style={{ fontWeight: 600, fontSize: 13.5 }}>{dir === "rtl" ? lead.name : lead.nameEn}</div>
                            <div style={{ fontSize: 11.5, color: "var(--muted-foreground)" }}>{lead.phone}</div>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <span dir="ltr" style={{ fontFamily: "var(--font-mono)", fontSize: 12.5, color: "var(--muted-foreground)" }}>{lead.phone}</span>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline" className={s.className} style={{ fontSize: 11.5, gap: 5 }}>
                          <span style={{ width: 6, height: 6, borderRadius: 999, background: s.dot, display: "inline-block", flexShrink: 0 }} />
                          {c.stages[lead.stage as keyof typeof c.stages]}
                        </Badge>
                      </TableCell>
                      <TableCell className="muted" style={{ fontSize: 13 }}>
                        {c.sources[lead.source as keyof typeof c.sources]}
                      </TableCell>
                      <TableCell className="muted" style={{ fontSize: 13 }}>
                        {dir === "rtl" ? lead.date : lead.dateEn}
                      </TableCell>
                      <TableCell>
                        <Link href={`/crm/${lead.id}`}>
                          <Button variant="ghost" size="sm" className="h-7 text-xs gap-1.5">
                            <AppIcon name="file-text" size={12} />
                            {t.common.edit}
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
