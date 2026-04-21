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

const staffList = [
  { id: 1, nameAr: "سارة المحمد", nameEn: "Sara Al-Mohammed", role: "supervisor", phone: "+966501234567", status: "active", rating: 4.9, chats: 128 },
  { id: 2, nameAr: "أحمد الخالد", nameEn: "Ahmed Al-Khaled",  role: "agent",      phone: "+966559876543", status: "active", rating: 4.7, chats: 94  },
  { id: 3, nameAr: "فاطمة العلي", nameEn: "Fatima Al-Ali",    role: "agent",      phone: "+966543210987", status: "active", rating: 4.8, chats: 112 },
  { id: 4, nameAr: "خالد النور",   nameEn: "Khaled Al-Nour",   role: "support",    phone: "+966566543210", status: "leave",  rating: 4.5, chats: 67  },
  { id: 5, nameAr: "نورة السالم", nameEn: "Noura Al-Salem",   role: "admin",      phone: "+966501112233", status: "active", rating: 5.0, chats: 203 },
];

const roleMeta: Record<string, { className: string; dot: string; gradient: string }> = {
  admin:      { className: "bg-purple-50 text-purple-700 border-purple-200",   dot: "#8b5cf6", gradient: "linear-gradient(135deg,#7c3aed,#a78bfa)" },
  supervisor: { className: "bg-blue-50 text-blue-700 border-blue-200",         dot: "#3b82f6", gradient: "linear-gradient(135deg,#1456cc,#3b82f6)" },
  agent:      { className: "bg-emerald-50 text-emerald-700 border-emerald-200",dot: "#10b981", gradient: "linear-gradient(135deg,#0f9f61,#34d399)" },
  support:    { className: "bg-amber-50 text-amber-700 border-amber-200",      dot: "#f59e0b", gradient: "linear-gradient(135deg,#c05a12,#fb923c)" },
};

export default function StaffPage() {
  const { t, dir } = useLanguage();
  const s = t.staff;

  const kpis = [
    { label: s.totalStaff,  value: "12",  delta: "+2",   icon: "users"       as const, color: "#1456cc", bg: "rgba(20,86,204,0.09)"  },
    { label: s.activeStaff, value: "10",  delta: "83%",  icon: "trending-up" as const, color: "#0f9f61", bg: "rgba(15,159,97,0.09)"  },
    { label: s.onLeave,     value: "2",   delta: "-1",   icon: "calendar"    as const, color: "#c05a12", bg: "rgba(192,90,18,0.09)"  },
    { label: s.avgRating,   value: "4.8", delta: "+0.1", icon: "star"        as const, color: "#7c3aed", bg: "rgba(124,58,237,0.09)" },
  ];

  return (
    <AppShell
      title={s.title}
      subtitle={s.subtitle}
      actions={
        <Link href="/staff/new">
          <Button size="sm" className="gap-1.5">
            <AppIcon name="user-plus" size={14} />
            {s.addStaff}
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
                  <TableHead>{s.colName}</TableHead>
                  <TableHead>{s.colRole}</TableHead>
                  <TableHead>{s.colPhone}</TableHead>
                  <TableHead>{s.colStatus}</TableHead>
                  <TableHead>{s.colRating}</TableHead>
                  <TableHead>{s.colAction}</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {staffList.map((member) => {
                  const rm = roleMeta[member.role];
                  const isActive = member.status === "active";
                  return (
                    <TableRow key={member.id}>
                      <TableCell>
                        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                          <div style={{
                            width: 34, height: 34, borderRadius: 999,
                            background: rm.gradient, color: "white",
                            display: "grid", placeItems: "center",
                            fontSize: 13, fontWeight: 700, flexShrink: 0,
                          }}>
                            {(dir === "rtl" ? member.nameAr : member.nameEn).charAt(0)}
                          </div>
                          <div>
                            <div style={{ fontWeight: 600, fontSize: 13.5 }}>{dir === "rtl" ? member.nameAr : member.nameEn}</div>
                            <div style={{ fontSize: 11.5, color: "var(--muted-foreground)" }}>
                              {member.chats} {dir === "rtl" ? "محادثة" : "chats"}
                            </div>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline" className={rm.className} style={{ fontSize: 11.5, gap: 5 }}>
                          <span style={{ width: 6, height: 6, borderRadius: 999, background: rm.dot, display: "inline-block", flexShrink: 0 }} />
                          {s.roles[member.role as keyof typeof s.roles]}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <span dir="ltr" style={{ fontFamily: "var(--font-mono)", fontSize: 12.5, color: "var(--muted-foreground)" }}>{member.phone}</span>
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant="outline"
                          className={isActive ? "bg-emerald-50 text-emerald-700 border-emerald-200" : "bg-amber-50 text-amber-700 border-amber-200"}
                          style={{ fontSize: 11.5, gap: 5 }}
                        >
                          <span style={{ width: 6, height: 6, borderRadius: 999, background: isActive ? "#10b981" : "#f59e0b", display: "inline-block", flexShrink: 0 }} />
                          {isActive ? t.common.active : s.onLeave}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
                          <span style={{ color: "#f59e0b", fontSize: 14 }}>★</span>
                          <span style={{ fontWeight: 700 }}>{member.rating}</span>
                        </div>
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
