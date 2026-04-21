"use client";

import { useState } from "react";
import { AppShell } from "@/components/app-shell";
import { AppIcon } from "@/components/icons";
import { useLanguage } from "@/components/language-provider";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";

const templatesList = [
  { id: 1, nameAr: "ترحيب بالعميل الجديد", nameEn: "New Client Welcome",   cat: "marketing",      status: "approved", usage: 284,  bodyAr: "أهلاً {{1}}! مرحباً بك في وكالتنا للسفر. كيف يمكنني مساعدتك اليوم؟", bodyEn: "Hello {{1}}! Welcome to our travel agency. How can I help you today?" },
  { id: 2, nameAr: "تأكيد الحجز",          nameEn: "Booking Confirmation", cat: "utility",        status: "approved", usage: 512,  bodyAr: "تم تأكيد حجزك رقم {{1}}. تاريخ السفر: {{2}}. شكراً لثقتكم.",            bodyEn: "Your booking #{{1}} is confirmed. Travel date: {{2}}. Thank you for your trust." },
  { id: 3, nameAr: "عرض موسمي",            nameEn: "Seasonal Offer",       cat: "marketing",      status: "pending",  usage: 0,    bodyAr: "🌟 عرض خاص! خصم 25% على {{1}} للحجز حتى {{2}}.",                       bodyEn: "🌟 Special offer! 25% off {{1}} until {{2}}." },
  { id: 4, nameAr: "تذكير بالدفع",         nameEn: "Payment Reminder",     cat: "utility",        status: "approved", usage: 189,  bodyAr: "تذكير: يرجى إتمام دفع مبلغ {{1}} ريال للحجز رقم {{2}} قبل {{3}}.",    bodyEn: "Reminder: Please complete payment of {{1}} SAR for booking #{{2}} before {{3}}." },
  { id: 5, nameAr: "رمز التحقق",           nameEn: "Verification Code",    cat: "authentication", status: "approved", usage: 1042, bodyAr: "رمز التحقق الخاص بك: {{1}}. صالح لمدة 5 دقائق.",                         bodyEn: "Your verification code: {{1}}. Valid for 5 minutes." },
];

const catMeta: Record<string, { className: string; dot: string }> = {
  marketing:      { className: "bg-blue-50 text-blue-700 border-blue-200",     dot: "#3b82f6" },
  utility:        { className: "bg-emerald-50 text-emerald-700 border-emerald-200", dot: "#10b981" },
  authentication: { className: "bg-amber-50 text-amber-700 border-amber-200",  dot: "#f59e0b" },
};

export default function TemplatesPage() {
  const { t, dir } = useLanguage();
  const tm = t.templates;
  const [previewId, setPreviewId] = useState<number | null>(null);
  const previewTpl = templatesList.find(t => t.id === previewId);

  return (
    <AppShell
      title={tm.title}
      subtitle={tm.subtitle}
      actions={
        <Button size="sm" className="gap-1.5">
          <AppIcon name="plus-circle" size={14} />
          {tm.newTemplate}
        </Button>
      }
    >
      <div className="section-grid">
        {/* Stats */}
        <div style={{ display: "flex", gap: 16 }}>
          {[
            { label: tm.totalTemplates, value: "5", color: "#1456cc", bg: "rgba(20,86,204,0.09)", icon: "message-square" as const },
            { label: tm.approved,       value: "4", color: "#0f9f61", bg: "rgba(15,159,97,0.09)", icon: "trending-up"    as const },
            { label: tm.pending,        value: "1", color: "#c05a12", bg: "rgba(192,90,18,0.09)", icon: "message-circle" as const },
          ].map((s) => (
            <div key={s.label} className="stat-card" style={{ flex: 1, position: "relative", overflow: "hidden" }}>
              <div style={{ position: "absolute", top: 0, insetInlineEnd: 0, width: 56, height: 56, background: s.bg, borderRadius: dir === "rtl" ? "0 18px 0 50px" : "18px 0 50px 0" }} />
              <div style={{ width: 36, height: 36, borderRadius: 10, background: s.color, display: "grid", placeItems: "center", color: "white", marginBottom: 12 }}>
                <AppIcon name={s.icon} size={16} />
              </div>
              <div className="muted" style={{ fontSize: 11.5, marginBottom: 3 }}>{s.label}</div>
              <div style={{ fontSize: 22, fontWeight: 800, fontFamily: "var(--font-headline)", letterSpacing: "-0.03em" }}>{s.value}</div>
            </div>
          ))}
        </div>

        <div className="grid-2-1" style={{ gap: 20 }}>
          {/* Table */}
          <div className="panel" style={{ padding: 0, overflow: "hidden" }}>
            <div className="table-wrap">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>{tm.colName}</TableHead>
                    <TableHead>{tm.colCategory}</TableHead>
                    <TableHead>{tm.colStatus}</TableHead>
                    <TableHead>{tm.colUsage}</TableHead>
                    <TableHead>{t.common.actions}</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {templatesList.map((tpl) => {
                    const cm = catMeta[tpl.cat];
                    const isApproved = tpl.status === "approved";
                    return (
                      <TableRow key={tpl.id}>
                        <TableCell style={{ fontWeight: 600 }}>{dir === "rtl" ? tpl.nameAr : tpl.nameEn}</TableCell>
                        <TableCell>
                          <Badge variant="outline" className={cm.className} style={{ fontSize: 11.5, gap: 5 }}>
                            <span style={{ width: 6, height: 6, borderRadius: 999, background: cm.dot, display: "inline-block", flexShrink: 0 }} />
                            {tm.categories[tpl.cat as keyof typeof tm.categories]}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <Badge
                            variant="outline"
                            className={isApproved ? "bg-emerald-50 text-emerald-700 border-emerald-200" : "bg-amber-50 text-amber-700 border-amber-200"}
                            style={{ fontSize: 11.5, gap: 5 }}
                          >
                            <span style={{ width: 6, height: 6, borderRadius: 999, background: isApproved ? "#10b981" : "#f59e0b", display: "inline-block", flexShrink: 0 }} />
                            {isApproved ? tm.approved : tm.pending}
                          </Badge>
                        </TableCell>
                        <TableCell style={{ fontWeight: 700 }}>{tpl.usage.toLocaleString()}</TableCell>
                        <TableCell>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="h-7 text-xs gap-1.5"
                            onClick={() => setPreviewId(previewId === tpl.id ? null : tpl.id)}
                          >
                            <AppIcon name="file-text" size={12} />
                            {tm.preview}
                          </Button>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </div>
          </div>

          {/* Preview Panel */}
          <div className="panel" style={{ padding: 24 }}>
            <div style={{ fontWeight: 700, fontSize: 14.5, marginBottom: 16 }}>{tm.preview}</div>
            {previewTpl ? (
              <div>
                <div style={{ fontWeight: 600, fontSize: 13.5, marginBottom: 14 }}>{dir === "rtl" ? previewTpl.nameAr : previewTpl.nameEn}</div>
                <div style={{ background: "#e5ddd5", borderRadius: 14, padding: 14 }}>
                  <div style={{ background: "white", borderRadius: "14px 14px 14px 4px", padding: "11px 14px", boxShadow: "0 1px 3px rgba(0,0,0,0.1)" }}>
                    <div style={{ fontSize: 12, fontWeight: 600, color: "#0f9f61", marginBottom: 5 }}>mohab bot</div>
                    <p style={{ margin: 0, fontSize: 13, lineHeight: 1.6, color: "#333" }}>
                      {dir === "rtl" ? previewTpl.bodyAr : previewTpl.bodyEn}
                    </p>
                    <div style={{ fontSize: 10, color: "#999", marginTop: 5, textAlign: "end" }}>10:30 ✓✓</div>
                  </div>
                </div>
                <div style={{ marginTop: 14, padding: "9px 13px", background: "rgba(20,86,204,0.05)", borderRadius: 10, fontSize: 12, color: "var(--muted-foreground)" }}>
                  {dir === "rtl" ? `الاستخدام: ${previewTpl.usage.toLocaleString()} مرة` : `Used: ${previewTpl.usage.toLocaleString()} times`}
                </div>
              </div>
            ) : (
              <div style={{ textAlign: "center", padding: "40px 20px", color: "var(--muted-foreground)" }}>
                <AppIcon name="message-square" size={38} />
                <p style={{ marginTop: 12, fontSize: 13.5 }}>{dir === "rtl" ? "اختر قالباً للمعاينة" : "Select a template to preview"}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </AppShell>
  );
}
