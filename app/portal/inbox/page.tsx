"use client";

import { useState } from "react";
import { AppShell } from "@/components/app-shell";
import { AppIcon } from "@/components/icons";
import { useLanguage } from "@/components/language-provider";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

const conversations = [
  { id: 1, name: "أحمد عبدالله",  nameEn: "Ahmed Abdullah",      phone: "+966501234567", lastMsg: "أريد حجز رحلة إلى دبي",       lastMsgEn: "I want to book a trip to Dubai",      time: "09:42", unread: 3, botHandling: true,  online: true  },
  { id: 2, name: "سارة الفارسي",  nameEn: "Sara Al-Farsi",        phone: "+966559876543", lastMsg: "ما هي أسعار باقات العمرة؟",   lastMsgEn: "What are Umrah package prices?",      time: "09:15", unread: 0, botHandling: false, online: false },
  { id: 3, name: "محمد الزهراني", nameEn: "Mohammed Al-Zahrani",  phone: "+966543210987", lastMsg: "هل يمكن إلغاء الحجز؟",        lastMsgEn: "Can the booking be cancelled?",        time: "أمس",   unread: 1, botHandling: true,  online: false },
  { id: 4, name: "نورة العتيبي",  nameEn: "Noura Al-Otaibi",      phone: "+966566543210", lastMsg: "شكراً جزيلاً على المساعدة",   lastMsgEn: "Thank you so much for the help",      time: "أمس",   unread: 0, botHandling: false, online: true  },
  { id: 5, name: "خالد المطيري",  nameEn: "Khaled Al-Mutairi",    phone: "+966501112233", lastMsg: "متى يكون الحجز جاهزاً؟",     lastMsgEn: "When will the booking be ready?",     time: "الإثنين",unread: 0, botHandling: true,  online: false },
];

const chatMessages = [
  { from: "client", text: "السلام عليكم، أريد حجز رحلة إلى دبي لشخصين",    textEn: "Hello, I want to book a trip to Dubai for 2 persons",               time: "09:30" },
  { from: "bot",    text: "وعليكم السلام! يسعدني مساعدتك. رحلة جوية أم باقة شاملة؟", textEn: "Hello! Happy to help. Flights only or full package?",              time: "09:30" },
  { from: "client", text: "باقة شاملة من فضلك",                              textEn: "A full package please",                                               time: "09:31" },
  { from: "bot",    text: "ممتاز! لدينا عدة باقات. ما هو التاريخ المناسب؟",   textEn: "Excellent! We have several packages. What date works for you?",       time: "09:31" },
  { from: "client", text: "أريد في شهر مايو تقريباً",                        textEn: "Around May",                                                          time: "09:40" },
  { from: "bot",    text: "سأحولك لأحد موظفينا لتأكيد التفاصيل. انتظر قليلاً.", textEn: "I'll transfer you to an agent to confirm details. Please wait.",   time: "09:41" },
];

const avatarGradients = [
  "linear-gradient(135deg,#1456cc,#3b82f6)",
  "linear-gradient(135deg,#0f9f61,#34d399)",
  "linear-gradient(135deg,#7c3aed,#a78bfa)",
  "linear-gradient(135deg,#c05a12,#fb923c)",
  "linear-gradient(135deg,#0891b2,#22d3ee)",
];

export default function InboxPage() {
  const { t, dir } = useLanguage();
  const ix = t.inbox;
  const [activeId, setActiveId] = useState(1);
  const [message, setMessage] = useState("");
  const [activeTab, setActiveTab] = useState("all");

  const active = conversations.find(c => c.id === activeId)!;

  return (
    <AppShell title={ix.title} subtitle={ix.subtitle}>
      <div className="panel" style={{ padding: 0, overflow: "hidden", height: "calc(100vh - 160px)", display: "flex" }}>

        {/* ── Sidebar: Conversation List ── */}
        <div style={{ width: 300, borderInlineEnd: "1px solid var(--border)", display: "flex", flexDirection: "column", flexShrink: 0 }}>
          {/* Tabs */}
          <div style={{ padding: "10px 12px", borderBottom: "1px solid var(--border)" }}>
            <Tabs value={activeTab} onValueChange={setActiveTab} dir={dir as "rtl" | "ltr"}>
              <TabsList className="w-full h-8">
                <TabsTrigger value="all" className="flex-1 text-xs">{ix.allChats}</TabsTrigger>
                <TabsTrigger value="unread" className="flex-1 text-xs gap-1">
                  {ix.unread}
                  <span style={{ background: "var(--primary)", color: "white", borderRadius: 999, fontSize: 9, fontWeight: 700, padding: "1px 5px", lineHeight: 1.6 }}>4</span>
                </TabsTrigger>
                <TabsTrigger value="archived" className="flex-1 text-xs">{ix.archived}</TabsTrigger>
              </TabsList>
            </Tabs>
          </div>

          {/* Search */}
          <div style={{ padding: "10px 12px", borderBottom: "1px solid var(--border)" }}>
            <div style={{ position: "relative" }}>
              <span style={{ position: "absolute", insetInlineStart: 10, top: "50%", transform: "translateY(-50%)", display: "flex", pointerEvents: "none" }}>
                <AppIcon name="search" size={13} className="muted" />
              </span>
              <Input placeholder={t.common.search} className="h-8 text-xs" style={{ paddingInlineStart: 30 }} />
            </div>
          </div>

          {/* List */}
          <div style={{ overflowY: "auto", flex: 1 }}>
            {conversations.map((conv, idx) => (
              <button
                key={conv.id}
                type="button"
                onClick={() => setActiveId(conv.id)}
                style={{
                  width: "100%", padding: "12px 14px", border: "none",
                  borderBottom: "1px solid var(--border)", textAlign: "start",
                  background: conv.id === activeId ? "rgba(20,86,204,0.06)" : "transparent",
                  borderInlineStart: `3px solid ${conv.id === activeId ? "var(--primary)" : "transparent"}`,
                  cursor: "pointer", transition: "background 0.15s",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <div style={{ position: "relative", flexShrink: 0 }}>
                    <div style={{
                      width: 38, height: 38, borderRadius: 999,
                      background: avatarGradients[idx % avatarGradients.length],
                      color: "white", display: "grid", placeItems: "center",
                      fontWeight: 700, fontSize: 14,
                    }}>
                      {(dir === "rtl" ? conv.name : conv.nameEn).charAt(0)}
                    </div>
                    {conv.online && (
                      <span style={{ position: "absolute", bottom: 1, insetInlineEnd: 1, width: 9, height: 9, borderRadius: 999, background: "#22c55e", border: "2px solid white" }} />
                    )}
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 2 }}>
                      <span style={{ fontWeight: 600, fontSize: 13 }}>{dir === "rtl" ? conv.name : conv.nameEn}</span>
                      <span style={{ fontSize: 10.5, color: "var(--muted-foreground)" }}>{conv.time}</span>
                    </div>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 6 }}>
                      <span style={{ fontSize: 11.5, color: "var(--muted-foreground)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                        {dir === "rtl" ? conv.lastMsg : conv.lastMsgEn}
                      </span>
                      {conv.unread > 0 && (
                        <span style={{ background: "var(--primary)", color: "white", borderRadius: 999, minWidth: 17, height: 17, display: "grid", placeItems: "center", fontSize: 9.5, fontWeight: 700, flexShrink: 0, padding: "0 4px" }}>
                          {conv.unread}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* ── Chat Area ── */}
        <div style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0 }}>
          {/* Chat Header */}
          <div style={{ padding: "14px 20px", borderBottom: "1px solid var(--border)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <div style={{ width: 38, height: 38, borderRadius: 999, background: avatarGradients[activeId % avatarGradients.length], color: "white", display: "grid", placeItems: "center", fontWeight: 700, fontSize: 14 }}>
                {(dir === "rtl" ? active.name : active.nameEn).charAt(0)}
              </div>
              <div>
                <div style={{ fontWeight: 700, fontSize: 14.5 }}>{dir === "rtl" ? active.name : active.nameEn}</div>
                <div style={{ fontSize: 11.5, color: active.online ? "#22c55e" : "var(--muted-foreground)", display: "flex", alignItems: "center", gap: 4 }}>
                  {active.online && <span style={{ width: 6, height: 6, borderRadius: 999, background: "#22c55e", display: "inline-block" }} />}
                  {active.online ? ix.online : ix.offline}
                </div>
              </div>
            </div>
            <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
              <Badge
                variant="outline"
                className={active.botHandling ? "bg-blue-50 text-blue-700 border-blue-200" : "bg-emerald-50 text-emerald-700 border-emerald-200"}
                style={{ fontSize: 11.5, gap: 5 }}
              >
                <AppIcon name={active.botHandling ? "brain-circuit" : "badge-check"} size={11} />
                {active.botHandling ? ix.botHandling : ix.agentHandling}
              </Badge>
              <Button variant="outline" size="sm" className="h-8 text-xs gap-1.5">
                {active.botHandling ? ix.takeOver : ix.handToBot}
              </Button>
            </div>
          </div>

          {/* Messages */}
          <div style={{
            flex: 1, overflowY: "auto", padding: "20px",
            display: "flex", flexDirection: "column", gap: 10,
            background: "var(--surface-soft)",
          }}>
            {chatMessages.map((msg, i) => {
              const isClient = msg.from === "client";
              const alignEnd = (isClient && dir === "ltr") || (!isClient && dir === "rtl");
              return (
                <div key={i} style={{ display: "flex", justifyContent: alignEnd ? "flex-end" : "flex-start" }}>
                  <div style={{
                    maxWidth: "68%", padding: "9px 13px", borderRadius: 14,
                    background: msg.from === "bot" ? "var(--primary)" : "white",
                    color: msg.from === "bot" ? "white" : "var(--text)",
                    boxShadow: "0 1px 4px rgba(0,0,0,0.07)",
                    borderEndStartRadius: !isClient && dir === "ltr" ? 4 : 14,
                    borderEndEndRadius: isClient && dir === "ltr" ? 4 : 14,
                  }}>
                    {msg.from === "bot" && (
                      <div style={{ fontSize: 9.5, opacity: 0.75, marginBottom: 3, display: "flex", alignItems: "center", gap: 3 }}>
                        <AppIcon name="brain-circuit" size={9} /> AI Bot
                      </div>
                    )}
                    <div style={{ fontSize: 13.5, lineHeight: 1.55 }}>{dir === "rtl" ? msg.text : msg.textEn}</div>
                    <div style={{ fontSize: 10, opacity: 0.55, marginTop: 3, textAlign: "end" }}>{msg.time}</div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Message Input */}
          <div style={{ padding: "12px 16px", borderTop: "1px solid var(--border)", display: "flex", gap: 10, alignItems: "center", background: "white" }}>
            <Input
              value={message}
              onChange={e => setMessage(e.target.value)}
              placeholder={ix.typeMessage}
              className="h-9 text-sm flex-1"
              onKeyDown={e => { if (e.key === "Enter") setMessage(""); }}
            />
            <Button size="sm" className="h-9 gap-1.5 px-4" onClick={() => setMessage("")}>
              <AppIcon name="send" size={14} />
              {ix.send}
            </Button>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
