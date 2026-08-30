import type { Metadata, Viewport } from "next";
import { IBM_Plex_Sans_Arabic, Inter } from "next/font/google";
import { LanguageProvider } from "@/lib/language";
import { SITE } from "./site";
import "./globals.css";

const arabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-arabic",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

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
    card: "summary",
    title: SITE.title,
    description: SITE.description,
  },
};

export const viewport: Viewport = {
  themeColor: "#0b1526",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ar" dir="rtl" className={`${arabic.variable} ${inter.variable}`}>
      <body className="antialiased">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
