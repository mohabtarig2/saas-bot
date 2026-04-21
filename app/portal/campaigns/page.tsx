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

const campaignsList = [
  { id: 1, nameAr: "عروض رمضان 2026",    nameEn: "Ramadan Offers 2026",       audience: "all",    sent: 2840, opened: 1932, date: "Apr 10", status: "sent"      },
  { id: 2, nameAr: "باقات الصيف المميزة", nameEn: "Premium Summer Packages",   audience: "vip",    sent: 420,  opened: 389,  date: "Apr 15", status: "scheduled" },
  { id: 3, nameAr: "عروض العيد الوطني",   nameEn: "National Day Deals",        audience: "leads",  sent: 0,    opened: 0,    date: "Apr 20", status: "draft"     },
  { id: 4, nameAr: "ليالي دبي",           nameEn: "Dubai Nights",              audience: "all",    sent: 1200, opened: 0,    date: "Apr 8",  status: "failed"    },
  { id: 5, nameAr: "إسطنبول العيد",       nameEn: "Istanbul Eid",              audience: "custom", sent: 980,  opened: 721,  date: "Apr 5",  status: "sent"      },
];

const statusMeta: Record<string, { className: string; dot: string }> = {
  sent:      { className: "bg-emerald-50 text-emerald-700 border-emerald-200", dot: "#10b981" },
  scheduled: { className: "bg-blue-50 text-blue-700 border-blue-200",         dot: "#3b82f6" },
  draft:     { className: "bg-slate-50 text-slate-600 border-slate-200",       dot: "#94a3b8" },
  failed:    { className: "bg-red-50 text-red-700 border-red-200",             dot: "#ef4444" },
};

export default function CampaignsPage() {
  const { t, dir } = useLanguage();
  const c = t.campaigns;

  const kpis = [
    { label: c.totalCampaigns, value: "24",    delta: "+4",   icon: "send"           as const, color: "#1456cc", bg: "rgba(20,86,204,0.09)"  },
    { label: c.sent,           value: "5,440", delta: "+18%", icon: "message-circle" as const, color: "#0f9f61", bg: "rgba(15,159,97,0.09)"  },
    { label: c.opened,         value: "3,042", delta: "+12%", icon: "trending-up"    as const, color: "#7c3aed", bg: "rgba(124,58,237,0.09)" },
    { label: c.clicks,         value: "1,821", delta: "+9%",  icon: "star"           as const, color: "#c05a12", bg: "rgba(192,90,18,0.09)"  },
  ];

  return (
    <AppShell
      title={c.title}
      subtitle={c.subtitle}
      actions={
        <Link href="/campaigns/new">
          <Button size="sm" className="gap-1.5">
            <AppIcon name="send" size={14} />
            {c.newCampaign}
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
              <Input placeholder={t.common.search} className="h-8 text-sm" style={{ paddingInlineStart: 32 }} />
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
                  <TableHead>{c.colAudience}</TableHead>
                  <TableHead>{c.colSent}</TableHead>
                  <TableHead>{c.colOpened}</TableHead>
                  <TableHead>{c.colDate}</TableHead>
                  <TableHead>{c.colStatus}</TableHead>
                  <TableHead>{t.common.actions}</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {campaignsList.map((camp) => {
                  const s = statusMeta[camp.status];
                  const openRate = camp.sent > 0 ? Math.round((camp.opened / camp.sent) * 100) : 0;
                  return (
                    <TableRow key={camp.id}>
                      <TableCell style={{ fontWeight: 600 }}>{dir === "rtl" ? camp.nameAr : camp.nameEn}</TableCell>
                      <TableCell className="muted" style={{ fontSize: 13 }}>
                        {t.newCampaign.audienceOptions[camp.audience as keyof typeof t.newCampaign.audienceOptions]}
                      </TableCell>
                      <TableCell style={{ fontWeight: 600 }}>{camp.sent.toLocaleString()}</TableCell>
                      <TableCell>
                        <span style={{ fontWeight: 600 }}>{camp.opened.toLocaleString()}</span>
                        {camp.sent > 0 && (
                          <span className="muted" style={{ fontSize: 11, marginInlineStart: 5 }}>({openRate}%)</span>
                        )}
                      </TableCell>
                      <TableCell className="muted" style={{ fontSize: 13 }}>{camp.date}</TableCell>
                      <TableCell>
                        <Badge variant="outline" className={s.className} style={{ fontSize: 11.5, gap: 5 }}>
                          <span style={{ width: 6, height: 6, borderRadius: 999, background: s.dot, display: "inline-block", flexShrink: 0 }} />
                          {c.statuses[camp.status as keyof typeof c.statuses]}
                        </Badge>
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
