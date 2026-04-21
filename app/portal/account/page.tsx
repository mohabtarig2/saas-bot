"use client";

import Link from "next/link";
import { AppShell } from "@/components/app-shell";
import { AppIcon } from "@/components/icons";
import { useLanguage } from "@/components/language-provider";

export default function AccountPage() {
  const { locale } = useLanguage();
  const isArabic = locale === "ar";

  const requiredItems = [
    {
      label: isArabic ? "توثيق البريد المهني" : "Business email verification",
      status: isArabic ? "مكتمل" : "Done",
      color: "#0f9f61",
      bg: "rgba(15,159,97,0.08)"
    },
    {
      label: isArabic ? "ربط واتساب الأساسي" : "Primary WhatsApp linked",
      status: isArabic ? "نشط" : "Active",
      color: "#1456cc",
      bg: "rgba(20,86,204,0.08)"
    },
    {
      label: isArabic ? "موافقة العميل على الرسائل" : "Client messaging consent",
      status: isArabic ? "يحتاج مراجعة" : "Needs review",
      color: "#c05a12",
      bg: "rgba(192,90,18,0.08)"
    },
    {
      label: isArabic ? "تفعيل الدخول الثنائي" : "Two-factor authentication",
      status: isArabic ? "مطلوب" : "Required",
      color: "#7c3aed",
      bg: "rgba(124,58,237,0.08)"
    }
  ];

  return (
    <AppShell
      title={isArabic ? "الحساب والملف الشخصي" : "Account & Profile"}
      subtitle={
        isArabic
          ? "عدّل بيانات الوكيل، تفضيلات العميل، والعناصر المطلوبة لإبقاء الحساب جاهزًا للتشغيل."
          : "Update agent details, client preferences, and required items to keep the account production-ready."
      }
      actions={
        <>
          <Link className="button-secondary" href="/notifications">
            <AppIcon name="bell" size={16} />
            {isArabic ? "عرض الإشعارات" : "View Notifications"}
          </Link>
          <button className="button-primary" type="button">
            <AppIcon name="sparkles" size={16} />
            {isArabic ? "حفظ التغييرات" : "Save Changes"}
          </button>
        </>
      }
    >
      <div className="section-grid">
        <section className="panel" style={{ padding: 28 }}>
          <div style={{ display: "flex", justifyContent: "space-between", gap: 20, alignItems: "center", flexWrap: "wrap" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
              <img src="/avatar-agent.svg" alt="Profile" className="profile-avatar profile-avatar-xl" />
              <div>
                <h2 style={{ margin: 0, fontFamily: "var(--font-headline)" }}>
                  {isArabic ? "محمد الحربي" : "Mohammed Al-Harbi"}
                </h2>
                <p className="muted" style={{ margin: "6px 0 0" }}>
                  {isArabic ? "وكيل أول • مسؤول الحسابات المميزة" : "Senior Agent • Premium account manager"}
                </p>
              </div>
            </div>
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
              <span className="badge" style={{ background: "rgba(15,159,97,0.08)", color: "#0f9f61" }}>
                {isArabic ? "الحساب نشط" : "Account Active"}
              </span>
              <span className="badge" style={{ background: "rgba(20,86,204,0.08)", color: "#1456cc" }}>
                {isArabic ? "آخر تحديث اليوم" : "Updated Today"}
              </span>
            </div>
          </div>
        </section>

        <div className="grid-2-1">
          <div className="section-grid">
            <section className="panel" style={{ padding: 28 }}>
              <div style={{ marginBottom: 22 }}>
                <h3 style={{ margin: 0, fontFamily: "var(--font-headline)" }}>
                  {isArabic ? "بيانات الوكيل" : "Agent Details"}
                </h3>
                <p className="muted" style={{ margin: "8px 0 0" }}>
                  {isArabic ? "المعلومات الأساسية التي تظهر داخل النظام وسجل المراسلات." : "Core information shown across the workspace and conversation records."}
                </p>
              </div>

              <div className="form-grid two">
                <label className="account-field">
                  <span>{isArabic ? "الاسم الكامل" : "Full Name"}</span>
                  <input defaultValue={isArabic ? "محمد الحربي" : "Mohammed Al-Harbi"} />
                </label>
                <label className="account-field">
                  <span>{isArabic ? "المسمى الوظيفي" : "Role Title"}</span>
                  <input defaultValue={isArabic ? "وكيل أول" : "Senior Agent"} />
                </label>
                <label className="account-field">
                  <span>{isArabic ? "البريد الإلكتروني" : "Email Address"}</span>
                  <input defaultValue="m.harbi@mohabbot.com" />
                </label>
                <label className="account-field">
                  <span>{isArabic ? "رقم العمل" : "Work Phone"}</span>
                  <input defaultValue="+966 50 444 1199" dir="ltr" />
                </label>
                <label className="account-field">
                  <span>{isArabic ? "المنطقة" : "Region"}</span>
                  <select defaultValue={isArabic ? "الرياض" : "Riyadh"}>
                    <option>{isArabic ? "الرياض" : "Riyadh"}</option>
                    <option>{isArabic ? "جدة" : "Jeddah"}</option>
                    <option>{isArabic ? "الدمام" : "Dammam"}</option>
                  </select>
                </label>
                <label className="account-field">
                  <span>{isArabic ? "لغة الواجهة" : "Interface Language"}</span>
                  <select defaultValue={isArabic ? "العربية" : "Arabic"}>
                    <option>{isArabic ? "العربية" : "Arabic"}</option>
                    <option>{isArabic ? "الإنجليزية" : "English"}</option>
                  </select>
                </label>
              </div>

              <label className="account-field" style={{ marginTop: 18 }}>
                <span>{isArabic ? "نبذة مهنية قصيرة" : "Short Professional Bio"}</span>
                <textarea
                  rows={4}
                  defaultValue={
                    isArabic
                      ? "أدير الحجوزات الخاصة وطلبات العملاء ذوي الأولوية، مع متابعة مباشرة لتجربة واتساب والردود الحرجة."
                      : "I manage premium bookings and high-priority clients, with direct ownership of WhatsApp experience and critical replies."
                  }
                />
              </label>
            </section>

            <section className="panel" style={{ padding: 28 }}>
              <div style={{ marginBottom: 22 }}>
                <h3 style={{ margin: 0, fontFamily: "var(--font-headline)" }}>
                  {isArabic ? "بيانات العميل الافتراضية" : "Client Account Defaults"}
                </h3>
                <p className="muted" style={{ margin: "8px 0 0" }}>
                  {isArabic ? "البيانات المرجعية التي تستخدم أثناء فتح ملف عميل جديد أو تعديل ملف قائم." : "Reference values used when creating or editing a client account."}
                </p>
              </div>

              <div className="form-grid two">
                <label className="account-field">
                  <span>{isArabic ? "اسم جهة الاتصال" : "Primary Contact Name"}</span>
                  <input defaultValue={isArabic ? "سارة الفارسي" : "Sara Al-Farsi"} />
                </label>
                <label className="account-field">
                  <span>{isArabic ? "رقم الجوال" : "Mobile Number"}</span>
                  <input defaultValue="+966 55 987 6543" dir="ltr" />
                </label>
                <label className="account-field">
                  <span>{isArabic ? "بريد الفواتير" : "Billing Email"}</span>
                  <input defaultValue="sara@clientmail.com" />
                </label>
                <label className="account-field">
                  <span>{isArabic ? "القناة المفضلة" : "Preferred Channel"}</span>
                  <select defaultValue={isArabic ? "واتساب" : "WhatsApp"}>
                    <option>{isArabic ? "واتساب" : "WhatsApp"}</option>
                    <option>{isArabic ? "اتصال هاتفي" : "Phone Call"}</option>
                    <option>{isArabic ? "بريد إلكتروني" : "Email"}</option>
                  </select>
                </label>
                <label className="account-field">
                  <span>{isArabic ? "لغة العميل" : "Client Language"}</span>
                  <select defaultValue={isArabic ? "العربية" : "Arabic"}>
                    <option>{isArabic ? "العربية" : "Arabic"}</option>
                    <option>{isArabic ? "الإنجليزية" : "English"}</option>
                  </select>
                </label>
                <label className="account-field">
                  <span>{isArabic ? "فئة العميل" : "Client Tier"}</span>
                  <select defaultValue={isArabic ? "VIP" : "VIP"}>
                    <option>VIP</option>
                    <option>{isArabic ? "عادي" : "Standard"}</option>
                    <option>{isArabic ? "شركة" : "Corporate"}</option>
                  </select>
                </label>
              </div>

              <label className="account-field" style={{ marginTop: 18 }}>
                <span>{isArabic ? "ملاحظات أو متطلبات خاصة" : "Notes or Special Requirements"}</span>
                <textarea
                  rows={4}
                  defaultValue={
                    isArabic
                      ? "يفضل التواصل مساءً، ويحتاج نسخًا واضحة من تفاصيل الرحلة والفاتورة عبر واتساب والبريد."
                      : "Prefers evening communication and needs clean copies of trip details and invoices over WhatsApp and email."
                  }
                />
              </label>
            </section>
          </div>

          <div className="section-grid">
            <section className="panel" style={{ padding: 24 }}>
              <h3 style={{ marginTop: 0, fontFamily: "var(--font-headline)" }}>
                {isArabic ? "الوصول والأمان" : "Access & Security"}
              </h3>
              <div style={{ display: "grid", gap: 14 }}>
                {[
                  isArabic ? "السماح بالدخول من جهازين كحد أقصى" : "Allow access from up to two devices",
                  isArabic ? "إرسال تنبيه عند تبديل جلسة واتساب" : "Alert on WhatsApp session changes",
                  isArabic ? "طلب مراجعة قبل الحملات المرسلة للعملاء" : "Require review before outbound client campaigns"
                ].map((label, index) => (
                  <label key={label} style={{ display: "flex", gap: 10, alignItems: "start" }}>
                    <input type="checkbox" defaultChecked={index !== 2} style={{ marginTop: 3, accentColor: "var(--primary)" }} />
                    <span style={{ lineHeight: 1.6 }}>{label}</span>
                  </label>
                ))}
              </div>
            </section>

            <section className="panel" style={{ padding: 24 }}>
              <h3 style={{ marginTop: 0, fontFamily: "var(--font-headline)" }}>
                {isArabic ? "العناصر المطلوبة" : "Required Items"}
              </h3>
              <div style={{ display: "grid", gap: 12 }}>
                {requiredItems.map((item) => (
                  <div
                    key={item.label}
                    style={{
                      padding: 14,
                      borderRadius: 18,
                      background: item.bg,
                      display: "flex",
                      justifyContent: "space-between",
                      gap: 12,
                      alignItems: "center"
                    }}
                  >
                    <span style={{ fontWeight: 600 }}>{item.label}</span>
                    <span className="badge" style={{ background: "rgba(255,255,255,0.8)", color: item.color }}>
                      {item.status}
                    </span>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
