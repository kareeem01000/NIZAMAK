"use client";

import Link from "next/link";
import { useLang } from "@/lib/language";
import { NAV_LINKS, WHATSAPP_URL, PHONE } from "@/data/content";
import { WhatsAppIcon, PhoneIcon } from "./icons";

export function Footer() {
  const { t } = useLang();
  return (
    <footer className="border-t border-navy-100 bg-white">
      <div className="container-x py-12">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-navy-950 text-accent-400">
                <span className="text-xl font-bold leading-none">{t("ن", "N")}</span>
              </span>
              <div className="flex flex-col leading-none">
                <span className="text-xl font-bold text-navy-950">{t("نظامك", "Nizamak")}</span>
                <span className="text-[0.65rem] font-semibold uppercase tracking-[0.25em] text-accent-600">
                  NIZAMAK
                </span>
              </div>
            </div>
            <p className="mt-4 max-w-sm text-navy-600">
              {t("التكنولوجيا على مقاس شغلك.", "Technology sized to your business.")}
            </p>
            <p className="mt-2 max-w-sm text-sm text-navy-500">
              {t(
                "بنبني برامج وأنظمة مخصصة 100% — مش برنامج جاهز، ده نظامك إنت.",
                "We build 100% custom software — not a ready program, it's your own system."
              )}
            </p>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-navy-950">
              {t("روابط", "Links")}
            </h3>
            <ul className="mt-4 space-y-2.5">
              {NAV_LINKS.slice(0, 5).map((link) => (
                <li key={link.id}>
                  <Link href={`#${link.id}`} className="text-navy-600 transition-colors hover:text-accent-600">
                    {t(link.ar, link.en)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-navy-950">
              {t("تواصل معنا", "Contact")}
            </h3>
            <ul className="mt-4 space-y-3">
              <li>
                <a
                  href={`tel:${PHONE}`}
                  className="inline-flex items-center gap-2.5 text-navy-600 transition-colors hover:text-accent-600"
                >
                  <PhoneIcon className="h-4 w-4 text-accent-500" />
                  <span dir="ltr">{PHONE}</span>
                </a>
              </li>
              <li>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 text-navy-600 transition-colors hover:text-[#25D366]"
                >
                  <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
                  {t("واتساب", "WhatsApp")}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-navy-100 pt-6 sm:flex-row">
          <p className="text-sm text-navy-500">
            © 2026 {t("نظامك", "Nizamak")}. {t("جميع الحقوق محفوظة.", "All Rights Reserved.")}
          </p>
          <p className="text-sm text-navy-400">
            {t("مصنوع في مصر", "Made in Egypt")}
          </p>
        </div>
      </div>
    </footer>
  );
}
