"use client";

import { AppShell } from "@/components/app-shell";
import { AppIcon } from "@/components/icons";
import { useLanguage } from "@/components/language-provider";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

const contactsList = [
  { id: 1, nameAr: "أحمد عبدالله",  nameEn: "Ahmed Abdullah",   phone: "+966501234567", tag: "vip",      lastAr: "منذ دقيقتين", lastEn: "2 mins ago",  status: "subscribed" },
  { id: 2, nameAr: "سارة الفارسي",  nameEn: "Sara Al-Farsi",    phone: "+966559876543", tag: "customer", lastAr: "منذ ساعة",    lastEn: "1 hour ago",  status: "subscribed" },
  { id: 3, nameAr: "محمد الزهراني", nameEn: "Mohammed Z.",      phone: "+966543210987", tag: "lead",     lastAr: "أمس",         lastEn: "Yesterday",   status: "subscribed" },
  { id: 4, nameAr: "نورة العتيبي",  nameEn: "Noura Al-Otaibi",  phone: "+966566543210", tag: "vip",      lastAr: "منذ يومين",   lastEn: "2 days ago",  status: "subscribed" },
  { id: 5, nameAr: "فيصل الحربي",   nameEn: "Faisal Al-Harbi",  phone: "+966533221100", tag: "blocked",  lastAr: "منذ أسبوع",   lastEn: "1 week ago",  status: "blocked" },
  { id: 6, nameAr: "منى السالم",    nameEn: "Mona Al-Salem",    phone: "+966511223344", tag: "customer", lastAr: "منذ 3 أيام",  lastEn: "3 days ago",  status: "subscribed" },
];

const tagMeta: Record<string, { labelAr: string; labelEn: string; className: string }> = {
  vip:      { labelAr: "VIP",    labelEn: "VIP",      className: "bg-violet-100 text-violet-700 border-violet-200 dark:bg-violet-900/30 dark:text-violet-300 dark:border-violet-700" },
  customer: { labelAr: "عميل",   labelEn: "Customer", className: "bg-emerald-100 text-emerald-700 border-emerald-200 dark:bg-emerald-900/30 dark:text-emerald-300 dark:border-emerald-700" },
  lead:     { labelAr: "محتمل",  labelEn: "Lead",     className: "bg-blue-100 text-blue-700 border-blue-200 dark:bg-blue-900/30 dark:text-blue-300 dark:border-blue-700" },
  blocked:  { labelAr: "محظور",  labelEn: "Blocked",  className: "bg-red-100 text-red-700 border-red-200 dark:bg-red-900/30 dark:text-red-300 dark:border-red-700" },
};

const avatarGradients: Record<string, string> = {
  vip:      "linear-gradient(135deg,#7c3aed,#a855f7)",
  customer: "linear-gradient(135deg,#0f9f61,#34d399)",
  lead:     "linear-gradient(135deg,#1456cc,#60a5fa)",
  blocked:  "linear-gradient(135deg,#d23b3b,#f87171)",
};

export default function ContactsPage() {
  const { t, dir } = useLanguage();
  const c = t.contacts;

  const kpis = [
    { label: c.totalContacts, value: "3,581", icon: "phone-call" as const, color: "#1456cc", bg: "rgba(20,86,204,0.08)" },
    { label: c.subscribed,    value: "3,512", icon: "trending-up"    as const, color: "#0f9f61", bg: "rgba(15,159,97,0.08)"  },
    { label: c.blocked,       value: "69",    icon: "message-circle" as const, color: "#d23b3b", bg: "rgba(210,59,59,0.08)" },
    { label: "VIP",           value: "284",   icon: "star"           as const, color: "#7c3aed", bg: "rgba(124,58,237,0.08)" },
  ];

  return (
    <AppShell
      title={c.title}
      subtitle={c.subtitle}
      actions={
        <Button size="sm" className="gap-2">
          <AppIcon name="user-plus" size={15} />
          {c.addContact}
        </Button>
      }
    >
      <div className="section-grid">
        {/* KPI cards */}
        <div className="grid-4">
          {kpis.map(k => (
            <div key={k.label} className="stat-card" style={{ position: "relative", overflow: "hidden" }}>
              <div style={{ position: "absolute", top: 0, insetInlineEnd: 0, width: 70, height: 70, background: k.bg, borderRadius: dir === "rtl" ? "0 24px 0 70px" : "24px 0 70px 0" }} />
              <div style={{ width: 40, height: 40, borderRadius: 12, background: k.color, display: "grid", placeItems: "center", color: "white", marginBottom: 14 }}>
                <AppIcon name={k.icon} size={18} />
              </div>
              <div className="muted" style={{ fontSize: 13, marginBottom: 4 }}>{k.label}</div>
              <div style={{ fontSize: 26, fontWeight: 800 }}>{k.value}</div>
            </div>
          ))}
        </div>

        {/* Table panel */}
        <div className="panel" style={{ padding: 0, overflow: "hidden" }}>
          <div style={{ padding: "16px 24px", borderBottom: "1px solid var(--border)", display: "flex", gap: 10, alignItems: "center" }}>
            <div style={{ position: "relative", flex: 1 }}>
              <span style={{ position: "absolute", insetInlineStart: 12, top: "50%", transform: "translateY(-50%)", pointerEvents: "none", display: "flex" }}>
                <AppIcon name="search" size={15} className="muted" />
              </span>
              <Input
                placeholder={t.common.search}
                className="h-9 text-sm"
                style={{ paddingInlineStart: 36 }}
              />
            </div>
            <Tooltip>
              <TooltipTrigger >
                <Button variant="outline" size="sm" className="gap-2 h-9">
                  <AppIcon name="download" size={14} />
                  {t.common.export}
                </Button>
              </TooltipTrigger>
              <TooltipContent>تصدير CSV</TooltipContent>
            </Tooltip>
            <Tooltip>
              <TooltipTrigger >
                <Button variant="outline" size="icon" className="h-9 w-9">
                  <AppIcon name="filter" size={14} />
                </Button>
              </TooltipTrigger>
              <TooltipContent>تصفية جهات الاتصال</TooltipContent>
            </Tooltip>
          </div>

          <div className="table-wrap">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>{c.colName}</TableHead>
                  <TableHead>{c.colPhone}</TableHead>
                  <TableHead>{c.colTag}</TableHead>
                  <TableHead>{c.colLastMsg}</TableHead>
                  <TableHead>{c.colStatus}</TableHead>
                  <TableHead>{t.common.actions}</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {contactsList.map(contact => {
                  const meta = tagMeta[contact.tag];
                  const name = dir === "rtl" ? contact.nameAr : contact.nameEn;
                  return (
                    <TableRow key={contact.id}>
                      <TableCell>
                        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                          <div style={{
                            width: 36, height: 36, borderRadius: 999,
                            background: avatarGradients[contact.tag],
                            color: "white", display: "grid", placeItems: "center",
                            fontWeight: 700, fontSize: 14, flexShrink: 0,
                          }}>
                            {name.charAt(0)}
                          </div>
                          <span style={{ fontWeight: 600 }}>{name}</span>
                        </div>
                      </TableCell>
                      <TableCell dir="ltr" className="muted" style={{ fontFamily: "monospace", fontSize: 13 }}>
                        {contact.phone}
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline" className={meta.className} style={{ fontSize: 12 }}>
                          {dir === "rtl" ? meta.labelAr : meta.labelEn}
                        </Badge>
                      </TableCell>
                      <TableCell className="muted" style={{ fontSize: 13 }}>
                        {dir === "rtl" ? contact.lastAr : contact.lastEn}
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant="outline"
                          className={
                            contact.status === "subscribed"
                              ? "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-900/30 dark:text-emerald-300 dark:border-emerald-700"
                              : "bg-red-50 text-red-700 border-red-200 dark:bg-red-900/30 dark:text-red-300 dark:border-red-700"
                          }
                          style={{ fontSize: 12 }}
                        >
                          {contact.status === "subscribed" ? c.subscribed : c.blocked}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Button variant="ghost" size="sm" className="h-8 gap-1.5 text-xs">
                          <AppIcon name="settings" size={13} />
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
