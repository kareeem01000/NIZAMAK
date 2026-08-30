import type { Metadata, Viewport } from "next";

export const SITE = {
  name: "نظامك",
  englishName: "NIZAMAK",
  phone: "0100088930",
  phoneIntl: "201000088930",
  whatsapp:
    "https://wa.me/201000088930?text=%D8%A7%D8%AD%D8%AA%D8%A7%D8%AC%20%D9%86%D8%B8%D8%A7%D9%85%20%D9%85%D8%AE%D8%B5%D8%B5%20%D9%84%D8%B4%D8%BA%D9%84%D9%8A",
  title: "نظامك | برامج وأنظمة مخصصة لبزنسك",
  description:
    "نظامك بنصمم ونطور برامج وأنظمة مخصصة 100% حسب طبيعة شغلك — من برامج المحلات والمطاعم والمصانع إلى ERP وCRM وPOS والمواقع والتطبيقات.",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://nizamak.com"),
  title: SITE.title,
  description: SITE.description,
  keywords: [
    "برامج مخصصة",
    "تصميم برامج",
    "برامج شركات",
    "ERP مصر",
    "برنامج حسابات",
    "برنامج مخازن",
    "برنامج مبيعات",
    "POS",
    "CRM",
    "برنامج HR",
    "تصميم ERP",
    "برامج للمصانع",
    "برامج للمطاعم",
    "برامج للمحلات",
    "شركة برمجيات مصر",
    "تطوير برامج",
  ],
  authors: [{ name: SITE.englishName }],
  openGraph: {
    title: SITE.title,
    description: SITE.description,
    type: "website",
    locale: "ar_EG",
  },
  twitter: {
    card: "summary_large_image",
    title: SITE.title,
    description: SITE.description,
  },
};

export const viewport: Viewport = {
  themeColor: "#0b1526",
  width: "device-width",
  initialScale: 1,
};
