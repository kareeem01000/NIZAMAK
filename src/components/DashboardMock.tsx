"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useLang } from "@/lib/language";

function AnimatedNumber({ value }: { value: string }) {
  return <span dir="ltr">{value}</span>;
}

function Sparkline({ up = true }: { up?: boolean }) {
  const points = up
    ? "0,18 20,16 40,20 60,12 80,14 100,6 120,9 140,3"
    : "0,6 20,9 40,5 60,12 80,9 100,16 120,13 140,19";
  return (
    <svg viewBox="0 0 140 24" className="h-6 w-full" preserveAspectRatio="none">
      <path
        d={`M ${points}`}
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function DashboardMock({
  dark = false,
  compact = false,
}: {
  dark?: boolean;
  compact?: boolean;
}) {
  const { t } = useLang();
  const reduce = useReducedMotion();
  const txt = dark ? "text-navy-100" : "text-navy-800";
  const sub = dark ? "text-navy-300" : "text-navy-500";
  const cardBg = dark ? "bg-white/5" : "bg-navy-50/70";
  const border = dark ? "border-white/10" : "border-navy-100";

  const bars = [38, 62, 45, 78, 55, 92, 70, 84, 60, 96, 75, 88, 66, 90, 58, 82, 72, 94, 68, 86];

  return (
    <div
      className={`rounded-2xl border p-3 shadow-card sm:p-4 ${
        dark ? "border-white/10 bg-navy-900" : "border-navy-100 bg-white"
      }`}
      dir="ltr"
    >
      <div className="flex items-center justify-between px-1 pb-3">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
        </div>
        <span className={`text-[0.7rem] font-semibold uppercase tracking-wider ${sub}`}>
          Nizamak {t("Dashboard", "Dashboard")}
        </span>
      </div>

      <div className="grid grid-cols-3 gap-2 sm:gap-3">
        <div className={`rounded-xl border p-2.5 sm:p-3 ${border} ${cardBg}`}>
          <p className={`text-[0.6rem] font-medium ${sub}`}>{t("مبيعات اليوم", "Today Sales")}</p>
          <motion.p
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            className={`mt-1 text-sm font-bold sm:text-lg ${dark ? "text-white" : "text-navy-950"}`}
          >
            <AnimatedNumber value="12,480" />
          </motion.p>
          <span className="mt-0.5 inline-flex items-center gap-1 text-[0.6rem] font-semibold text-emerald-500">
            ▲ 12%
          </span>
        </div>
        <div className={`rounded-xl border p-2.5 sm:p-3 ${border} ${cardBg}`}>
          <p className={`text-[0.6rem] font-medium ${sub}`}>{t("الفواتير", "Invoices")}</p>
          <motion.p
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            className={`mt-1 text-sm font-bold sm:text-lg ${dark ? "text-white" : "text-navy-950"}`}
          >
            <AnimatedNumber value="386" />
          </motion.p>
          <span className="mt-0.5 inline-flex items-center gap-1 text-[0.6rem] font-semibold text-emerald-500">
            ▲ 8%
          </span>
        </div>
        <div className={`rounded-xl border p-2.5 sm:p-3 ${border} ${cardBg}`}>
          <p className={`text-[0.6rem] font-medium ${sub}`}>{t("العملاء", "Customers")}</p>
          <motion.p
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            className={`mt-1 text-sm font-bold sm:text-lg ${dark ? "text-white" : "text-navy-950"}`}
          >
            <AnimatedNumber value="1,204" />
          </motion.p>
          <span className="mt-0.5 inline-flex items-center gap-1 text-[0.6rem] font-semibold text-emerald-500">
            ▲ 4%
          </span>
        </div>
      </div>

      <div className={`mt-2.5 rounded-xl border p-2.5 sm:p-3 ${border} ${cardBg}`}>
        <div className="flex items-center justify-between">
          <p className={`text-[0.6rem] font-medium ${sub}`}>{t("إيرادات الشهر", "Monthly Revenue")}</p>
          <span className="text-[0.7rem] font-bold text-accent-500">EGP</span>
        </div>
        <div className={`mt-1 text-accent-500`}>
          <Sparkline up />
        </div>
        <div className="mt-1 flex items-end gap-1">
          {bars.map((h, i) => (
            <motion.span
              key={i}
              initial={reduce ? false : { scaleY: 0 }}
              animate={{ scaleY: 1 }}
              transition={{
                delay: 0.4 + i * 0.02,
                duration: 0.5,
                ease: "easeOut",
              }}
              style={{ height: `${h * 0.45}px` }}
              className={`flex-1 origin-bottom rounded-sm bg-gradient-to-t ${
                dark ? "from-accent-500/40 to-accent-400" : "from-accent-400/60 to-accent-500"
              }`}
            />
          ))}
        </div>
      </div>

      {!compact && (
        <div className="mt-2.5 grid grid-cols-2 gap-2 sm:gap-3">
          <div className={`rounded-xl border p-2.5 sm:p-3 ${border} ${cardBg}`}>
            <p className={`text-[0.6rem] font-medium ${sub}`}>{t("أفضل صنف", "Top Item")}</p>
            <p className={`mt-1 text-xs font-semibold sm:text-sm ${dark ? "text-white" : "text-navy-950"}`}>
              {t("عصير طبيعي", "Fresh Juice")}
            </p>
            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-black/10">
              <motion.div
                initial={reduce ? false : { width: 0 }}
                animate={{ width: "82%" }}
                transition={{ delay: 0.6, duration: 0.8, ease: "easeOut" }}
                className="h-full rounded-full bg-accent-500"
              />
            </div>
          </div>
          <div className={`rounded-xl border p-2.5 sm:p-3 ${border} ${cardBg}`}>
            <p className={`text-[0.6rem] font-medium ${sub}`}>{t("الوضع", "Status")}</p>
            <div className="mt-1.5 space-y-1.5">
              <div className="flex items-center justify-between">
                <span className={`text-[0.6rem] ${sub}`}>POS</span>
                <span className="text-[0.6rem] font-bold text-emerald-500">●</span>
              </div>
              <div className="flex items-center justify-between">
                <span className={`text-[0.6rem] ${sub}`}>Inventory</span>
                <span className="text-[0.6rem] font-bold text-emerald-500">●</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
