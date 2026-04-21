"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";

const DEFAULT_INSTRUCTIONS = `أنت مساعد حجوزات لشركة TravelNexus.
يجب أن تكون ودوداً ومهنياً.
إذا سأل العميل عن سياسة الإلغاء، اشرح الشروط بوضوح ثم اقترح الخطوة التالية.
لا تُظهر بيانات داخلية أو أسعار غير مؤكدة.`;

export function InstructionsEditor() {
  const [value, setValue] = useState(DEFAULT_INSTRUCTIONS);
  const [saved, setSaved] = useState(true);

  function handleSave() {
    setSaved(true);
    toast.success("تم حفظ التعليمات بنجاح", {
      description: "سيطبّق المساعد التعليمات الجديدة فوراً.",
    });
  }

  return (
    <section className="panel" style={{ padding: 24 }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20 }}>
        <div>
          <h2 style={{ margin: 0, fontFamily: "var(--font-headline)" }}>تعليمات الذكاء الاصطناعي</h2>
          <p className="muted" style={{ margin: "4px 0 0", fontSize: 13 }}>
            {saved ? "آخر حفظ: منذ دقيقتين" : "يوجد تغييرات غير محفوظة"}
          </p>
        </div>
        <Badge style={{ background: "#e5edff", color: "var(--primary)", border: "none" }}>
          Live Prompting
        </Badge>
      </div>

      <label htmlFor="instructions" style={{ display: "block", marginBottom: 10, fontWeight: 700, fontSize: 14 }}>
        اكتب التعليمات البرمجية للمساعد هنا:
      </label>

      <Textarea
        id="instructions"
        value={value}
        onChange={(e) => { setValue(e.target.value); setSaved(false); }}
        className="min-h-[280px] resize-y text-sm leading-relaxed"
        style={{ fontFamily: "var(--font-body)", direction: "rtl" }}
      />

      <div style={{ marginTop: 16, display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16 }}>
        <span className="muted" style={{ fontSize: 13 }}>يتم تطبيق التغييرات مباشرة بعد الحفظ</span>
        <div style={{ display: "flex", gap: 10 }}>
          <Button variant="outline" size="sm" onClick={() => { setValue(DEFAULT_INSTRUCTIONS); setSaved(true); }}>
            إعادة تعيين
          </Button>
          <Button size="sm" onClick={handleSave} disabled={saved}>
            حفظ التغييرات
          </Button>
        </div>
      </div>
    </section>
  );
}
