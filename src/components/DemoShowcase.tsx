"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useLang } from "@/lib/language";
import { SectionHeading } from "./core/SectionHeading";
import { Reveal } from "./core/Reveal";
import { DEMO_TABS } from "@/data/content";

export function DemoShowcase() {
  const { t } = useLang();
  const reduce = useReducedMotion();
  const [active, setActive] = useState(DEMO_TABS[0]);

  const current = DEMO_TABS.find((d) => d.id === active.id)!;

  return (
    <section id="product" className="section relative overflow-hidden bg-navy-950">
      <div className="absolute inset-0 grid-overlay opacity-40" />
      <div className="absolute -top-24 start-1/3 h-96 w-96 rounded-full bg-accent-600/15 blur-[130px]" />

      <div className="container-x relative">
        <SectionHeading
          dark
          eyebrow={t("جرّب النظام", "See the product")}
          title={
            <>
              {t("واجهة بسيطة...", "A clean interface...")}
              <span className="text-accent-400">
                {" "}
                {t("بس تقدر بكل حاجة.", "that does everything.")}
              </span>
            </>
          }
          description={t(
            "أنظمة بتعرض شغلك بوضوح، وتخلي كل بياناتك قدامك في لمحة. ده شكل بعض الشاشات اللي بنبنيها.",
            "Systems that show your work clearly and put all your data at a glance. Here's a preview of screens we build."
          )}
        />

        <Reveal className="mt-10">
          <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-center gap-2">
            {DEMO_TABS.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActive(tab)}
                aria-pressed={active.id === tab.id}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-400 ${
                  active.id === tab.id
                    ? "bg-accent-500 text-white shadow-glow"
                    : "border border-white/15 bg-white/5 text-navy-200 hover:bg-white/10 hover:text-white"
                }`}
              >
                {t(tab.ar, tab.en)}
              </button>
            ))}
          </div>
        </Reveal>

        <Reveal className="mt-8">
          <div className="mx-auto max-w-4xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={reduce ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? undefined : { opacity: 0, y: -12 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="rounded-2xl border border-white/10 bg-navy-900/80 p-2 shadow-2xl backdrop-blur"
              >
                <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3" dir="ltr">
                  <span className="h-3 w-3 rounded-full bg-rose-400/80" />
                  <span className="h-3 w-3 rounded-full bg-amber-400/80" />
                  <span className="h-3 w-3 rounded-full bg-emerald-400/80" />
                </div>
                <DemoScreen
                  labelAr={current.metricLabelAr}
                  labelEn={current.metricLabelEn}
                  metric={`${current.metric}`}
                  name={current.id}
                />
              </motion.div>
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function DemoScreen({
  metric,
  labelAr,
  labelEn,
  name,
}: {
  metric: string;
  labelAr: string;
  labelEn: string;
  name: string;
}) {
  const { t, lang } = useLang();
  return (
    <div
      className="rounded-b-2xl bg-white p-4 sm:p-6"
      dir={lang === "ar" ? "rtl" : "ltr"}
    >
      <div className="mb-4 flex items-center justify-between border-b border-navy-100 pb-3">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-accent-50 px-3 py-1 text-xs font-bold text-accent-700">
          {t(
            `نظامك — ${labelAr}`,
            `Nizamak — ${labelEn}`
          )}
        </span>
        <span className="text-xs text-navy-400">{t("بحث", "Search")}</span>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <div className="space-y-3 lg:col-span-1">
          <div className="rounded-xl bg-navy-50 p-4 text-center">
            <p className="text-xs font-medium text-navy-500">{t(labelAr, labelEn)}</p>
            <p className="mt-1 text-2xl font-bold text-navy-950" dir="ltr">
              {metric}
            </p>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <MiniStat pos label="▲" value="+12%" />
            <MiniStat neg label="▼" value="+3%" />
          </div>
        </div>

        <div className="flex items-center justify-center rounded-xl border border-dashed border-navy-200 bg-navy-50/40 p-6 lg:col-span-2">
          <div className="w-full">
            <p className="mb-3 text-sm font-semibold text-navy-700">{t(name, name)}</p>
            <div className="space-y-2">
              {[86, 64, 92, 71, 55, 78, 63, 40].map((w, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="h-2 flex-1 overflow-hidden rounded-full bg-navy-100">
                    <motion.div
                      initial={false}
                      animate={{ width: `${w}%` }}
                      transition={{ delay: i * 0.04 }}
                      className="h-full rounded-full bg-gradient-to-r from-accent-400 to-accent-600"
                    />
                  </div>
                  <span className="w-8 text-end text-xs font-semibold text-navy-400" dir="ltr">
                    {w}%
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function MiniStat({
  pos,
  neg,
  label,
  value,
}: {
  pos?: boolean;
  neg?: boolean;
  label: string;
  value: string;
}) {
  return (
    <div
      className={`rounded-xl border p-3 ${
        pos
          ? "border-emerald-200 bg-emerald-50"
          : neg
          ? "border-navy-100 bg-navy-50"
          : "border-navy-100 bg-navy-50"
      }`}
    >
      <p className="text-xs text-navy-500" dir="ltr">
        {label}
      </p>
      <p
        className={`mt-0.5 text-lg font-bold ${
          pos ? "text-emerald-600" : "text-navy-700"
        }`}
        dir="ltr"
      >
        {value}
      </p>
    </div>
  );
}
