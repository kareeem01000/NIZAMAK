"use client";

import { useLang } from "@/lib/language";
import { GlobeIcon } from "../icons";

export function LanguageSwitcher({ compact = false }: { compact?: boolean }) {
  const { lang, setLang } = useLang();
  const other = lang === "ar" ? "en" : "ar";

  return (
    <button
      onClick={() => setLang(other)}
      aria-label={
        lang === "ar"
          ? "Switch to English"
          : "التبديل إلى العربية"
      }
      className="inline-flex items-center gap-1.5 rounded-full border border-navy-200 bg-white/60 px-3 py-2 text-sm font-semibold text-navy-800 transition-all hover:border-accent-400 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-500"
    >
      <GlobeIcon className="h-4 w-4" />
      <span className={compact ? "hidden sm:inline" : ""}>
        {other === "ar" ? "عربي" : "EN"}
      </span>
    </button>
  );
}
