import { AppShell } from "@/components/app-shell";
import { AppIcon } from "@/components/icons";
import { TopbarButtons } from "@/components/app-ui";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { KnowledgeBase } from "./knowledge-base";
import { InstructionsEditor } from "./instructions-editor";

export default function AiTrainingPage() {
  return (
    <AppShell
      title="تدريب المساعد"
      subtitle="صمّم شخصية المساعد وقواعده التشغيلية بلغة واضحة ومباشرة."
      actions={<TopbarButtons />}
    >
      <div className="section-grid rtl">
        <div className="grid-2-1">
          {/* Left column: Tabs */}
          <Tabs defaultValue="instructions" dir="rtl">
            <TabsList className="mb-4 w-full justify-start">
              <TabsTrigger value="instructions" className="gap-2">
                <AppIcon name="sparkles" size={14} />
                تعليمات الذكاء الاصطناعي
              </TabsTrigger>
              <TabsTrigger value="knowledge" className="gap-2">
                <AppIcon name="file-up" size={14} />
                قاعدة المعرفة
              </TabsTrigger>
            </TabsList>

            <TabsContent value="instructions">
              <InstructionsEditor />
            </TabsContent>

            <TabsContent value="knowledge">
              <KnowledgeBase />
            </TabsContent>
          </Tabs>

          {/* Right column: status + tips */}
          <div className="section-grid">
            {/* Status hero card */}
            <section className="panel hero-card" style={{ padding: 28 }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 18 }}>
                <Badge variant="outline" style={{ background: "rgba(255,255,255,0.12)", color: "white", border: "none" }}>
                  جاهزية الأوامر
                </Badge>
                <span
                  style={{
                    width: 12, height: 12, borderRadius: 999,
                    background: "#66ff8e",
                    boxShadow: "0 0 12px rgba(102,255,142,0.8)"
                  }}
                />
              </div>
              <div style={{ fontFamily: "var(--font-headline)", fontSize: "2.5rem", fontWeight: 800 }}>
                نشط
              </div>
              <p style={{ color: "rgba(255,255,255,0.78)", marginBottom: 20 }}>
                المساعد يتبع التعليمات الحالية وتم تحسين الاستجابة وفق البنية الجديدة.
              </p>
              <Separator style={{ background: "rgba(255,255,255,0.15)", marginBottom: 16 }} />
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                {[
                  { label: "رسالة اليوم", value: "1,284" },
                  { label: "دقة الرد", value: "97.4%" },
                ].map(s => (
                  <div key={s.label}>
                    <div style={{ fontSize: "1.3rem", fontWeight: 800 }}>{s.value}</div>
                    <div style={{ fontSize: 12, color: "rgba(255,255,255,0.62)" }}>{s.label}</div>
                  </div>
                ))}
              </div>
            </section>

            {/* Tips */}
            <section className="panel" style={{ padding: 24 }}>
              <h3 style={{ marginTop: 0, fontFamily: "var(--font-headline)" }}>نصائح للتدريب الفعال</h3>
              <div style={{ display: "grid", gap: 14 }}>
                {[
                  "كن محدداً جداً في تحديد دور المساعد.",
                  "استخدم أمثلة قصيرة توضح شكل الإجابة المثالية.",
                  "حدد بوضوح ما الذي يجب على المساعد تجنبه."
                ].map((tip, index) => (
                  <div key={tip} style={{ display: "flex", gap: 12, alignItems: "start" }}>
                    <div style={{
                      width: 28, height: 28, borderRadius: 999,
                      background: "var(--secondary-soft)", color: "var(--secondary)",
                      display: "grid", placeItems: "center", fontWeight: 800, flexShrink: 0
                    }}>
                      {index + 1}
                    </div>
                    <p style={{ margin: 0 }} className="muted">{tip}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* CTA */}
            <section className="panel" style={{ padding: 24 }}>
              <div style={{ display: "flex", gap: 12, alignItems: "start" }}>
                <AppIcon name="sparkles" size={18} />
                <div>
                  <h3 style={{ marginTop: 0, fontFamily: "var(--font-headline)" }}>
                    هل تحتاج أتمتة مخصصة؟
                  </h3>
                  <p className="muted">
                    يمكن ربط المساعد بأنظمتك الداخلية وقواعد البيانات عبر مسار تكامل لاحق.
                  </p>
                  <Button variant="outline" size="sm">تحدث مع خبير تقني</Button>
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
