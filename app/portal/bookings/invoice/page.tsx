"use client";

import { AppShell } from "@/components/app-shell";
import { AppIcon } from "@/components/icons";
import { useLanguage } from "@/components/language-provider";
import Link from "next/link";

const invoiceItems = [
  { descAr: "تذاكر طيران ذهاب وإياب - دبي", descEn: "Round-trip flights - Dubai", qty: 2, unit: 1800 },
  { descAr: "فندق 5 نجوم - 5 ليالي", descEn: "5-Star Hotel - 5 nights", qty: 1, unit: 3500 },
  { descAr: "نقل المطار", descEn: "Airport Transfer", qty: 2, unit: 200 },
  { descAr: "تأمين السفر", descEn: "Travel Insurance", qty: 2, unit: 150 },
];

export default function InvoicePage() {
  const { t, dir } = useLanguage();
  const iv = t.invoice;

  const subtotal = invoiceItems.reduce((s, i) => s + i.qty * i.unit, 0);
  const tax = subtotal * 0.15;
  const grand = subtotal + tax;

  return (
    <AppShell title={iv.title} subtitle={iv.subtitle}
      actions={
        <div style={{ display: "flex", gap: 10 }}>
          <Link href="/bookings"><button className="button-secondary" style={{ padding: "10px 16px", fontSize: 13 }}>← {t.common.back}</button></Link>
          <button className="button-secondary" style={{ padding: "10px 16px", fontSize: 13 }}>
            <AppIcon name="download" size={15} />
            {iv.downloadPdf}
          </button>
          <button className="button-primary" style={{ padding: "10px 18px", fontSize: 13 }}>
            <AppIcon name="file-text" size={15} />
            {iv.printInvoice}
          </button>
        </div>
      }
    >
      <div style={{ maxWidth: 860, margin: "0 auto" }}>
        <div className="panel" style={{ padding: 48 }}>
          {/* Invoice Header */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 40 }}>
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
                <div style={{ width: 48, height: 48, borderRadius: 14, background: "linear-gradient(145deg,#1456cc,#0d45a8)", color: "white", display: "grid", placeItems: "center" }}>
                  <AppIcon name="sparkles" size={22} />
                </div>
                <div>
                  <div style={{ fontWeight: 800, fontSize: 20 }}>{t.brand}</div>
                  <div className="muted" style={{ fontSize: 12 }}>{t.brandTagline}</div>
                </div>
              </div>
              <div className="muted" style={{ fontSize: 13, lineHeight: 1.8 }}>
                {dir === "rtl" ? "المملكة العربية السعودية، الرياض" : "Riyadh, Saudi Arabia"}<br />
                +966 50 000 0000<br />
                info@mohabbot.com
              </div>
            </div>
            <div style={{ textAlign: dir === "rtl" ? "start" : "end" }}>
              <div style={{ fontSize: 32, fontWeight: 900, color: "var(--primary)", marginBottom: 8 }}>
                {iv.invoiceNo} #INV-2026-0042
              </div>
              <div style={{ display: "grid", gap: 6 }}>
                <div style={{ fontSize: 13 }}>
                  <span className="muted">{iv.issueDate}: </span>
                  <span style={{ fontWeight: 600 }}>Apr 15, 2026</span>
                </div>
                <div style={{ fontSize: 13 }}>
                  <span className="muted">{iv.dueDate}: </span>
                  <span style={{ fontWeight: 600 }}>May 1, 2026</span>
                </div>
                <span className="badge" style={{ background: "rgba(210,59,59,0.1)", color: "#d23b3b", fontSize: 12, marginTop: 4 }}>
                  {iv.unpaid}
                </span>
              </div>
            </div>
          </div>

          {/* Bill To */}
          <div style={{ background: "var(--surface-soft)", borderRadius: 20, padding: "20px 24px", marginBottom: 32 }}>
            <div className="muted" style={{ fontSize: 12, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 10 }}>{iv.billTo}</div>
            <div style={{ fontWeight: 800, fontSize: 18, marginBottom: 4 }}>{dir === "rtl" ? "أحمد عبدالله" : "Ahmed Abdullah"}</div>
            <div className="muted" style={{ fontSize: 13 }}>+966 50 123 4567 · ahmed@email.com</div>
          </div>

          {/* Items Table */}
          <table style={{ width: "100%", borderCollapse: "collapse", marginBottom: 32 }}>
            <thead>
              <tr style={{ borderBottom: "2px solid var(--border)" }}>
                {[iv.item, iv.qty, iv.unitPrice, iv.total].map(h => (
                  <th key={h} style={{ padding: "12px 0", textAlign: h === iv.total || h === iv.unitPrice ? "end" : "start", fontSize: 12, color: "var(--muted)", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {invoiceItems.map((item, i) => (
                <tr key={i} style={{ borderBottom: "1px solid var(--border)" }}>
                  <td style={{ padding: "16px 0", fontWeight: 500, fontSize: 14 }}>{dir === "rtl" ? item.descAr : item.descEn}</td>
                  <td style={{ padding: "16px 0", color: "var(--muted)", fontSize: 13 }}>{item.qty}</td>
                  <td style={{ padding: "16px 0", textAlign: "end", fontSize: 13 }}>{item.unit.toLocaleString()} SAR</td>
                  <td style={{ padding: "16px 0", textAlign: "end", fontWeight: 700 }}>{(item.qty * item.unit).toLocaleString()} SAR</td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Totals */}
          <div style={{ display: "flex", justifyContent: "flex-end" }}>
            <div style={{ minWidth: 280 }}>
              {[
                { label: iv.subtotal, value: subtotal },
                { label: iv.tax, value: tax },
              ].map(r => (
                <div key={r.label} style={{ display: "flex", justifyContent: "space-between", padding: "10px 0", borderBottom: "1px solid var(--border)" }}>
                  <span className="muted" style={{ fontSize: 14 }}>{r.label}</span>
                  <span style={{ fontWeight: 600 }}>{r.value.toLocaleString()} SAR</span>
                </div>
              ))}
              <div style={{ display: "flex", justifyContent: "space-between", padding: "16px 0", background: "var(--surface-soft)", borderRadius: 12, marginTop: 8, paddingInline: 16 }}>
                <span style={{ fontWeight: 800, fontSize: 16 }}>{iv.grandTotal}</span>
                <span style={{ fontWeight: 900, fontSize: 18, color: "var(--primary)" }}>{grand.toLocaleString()} SAR</span>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div style={{ marginTop: 48, paddingTop: 24, borderTop: "1px solid var(--border)", textAlign: "center" }}>
            <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 8 }}>{iv.thankYou} 🙏</div>
            <div className="muted" style={{ fontSize: 13 }}>www.mohabbot.com · info@mohabbot.com</div>
          </div>
        </div>

        <div style={{ display: "flex", justifyContent: "center", marginTop: 20 }}>
          <button className="button-primary" style={{ padding: "14px 32px", fontSize: 15 }}>
            {iv.markPaid}
          </button>
        </div>
      </div>
    </AppShell>
  );
}
