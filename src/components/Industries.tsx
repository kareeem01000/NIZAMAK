"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useLang } from "@/lib/language";
import { SectionHeading } from "./core/SectionHeading";
import { Reveal } from "./core/Reveal";
import { INDUSTRIES } from "@/data/content";
import { ArrowIcon, CogIcon } from "./icons";

export function Industries() {
  const { t } = useLang();
  const reduce = useReducedMotion();
  const [active, setActive] = useState(INDUSTRIES[0]);

  return (
    <section id="industries" className="section relative bg-navy-950 overflow-hidden">
      <div className="absolute inset-0 grid-overlay opacity-40" />
      <div className="absolute -top-20 end-1/4 h-80 w-80 rounded-full bg-accent-600/15 blur-[120px]" />

      <div className="container-x relative">
        <SectionHeading
          dark
          eyebrow={t("حلولنا", "Our solutions")}
          title={
            <>
              {t("مش مهم شغلك إيه...", "It doesn't matter what your work is...")}
              <span className="text-accent-400">
                {" "}
                {t("المهم إن النظام يتعمل مخصوص ليه.", "what matters is a system built for it.")}
              </span>
            </>
          }
          description={t(
            "اختار نوع الشغلك وشوف موديولات النظام اللي بنبنيها مخصوص ليه.",
            "Choose your business type and see the modules we build specifically for it."
          )}
        />

        <Reveal className="mt-12">
          <div className="flex flex-wrap justify-center gap-2.5">
            {INDUSTRIES.map((ind) => (
              <button
                key={ind.id}
                onClick={() => setActive(ind)}
                aria-pressed={active.id === ind.id}
                className={`inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-sm font-semibold transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-400 ${
                  active.id === ind.id
                    ? "border-accent-500 bg-accent-500 text-white shadow-glow"
                    : "border-white/15 bg-white/5 text-navy-200 hover:border-accent-400/50 hover:bg-white/10 hover:text-white"
                }`}
              >
                <span>{ind.emoji}</span>
                {t(ind.ar, ind.en)}
              </button>
            ))}
          </div>
        </Reveal>

        <div className="mx-auto mt-10 max-w-4xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, y: -10 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur sm:p-8"
            >
              <div className="mb-5 flex items-center justify-between border-b border-white/10 pb-4">
                <p className="text-lg font-bold text-white">
                  {active.emoji} {t(active.ar, active.en)}
                </p>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-accent-500/20 px-3 py-1 text-xs font-semibold text-accent-200">
                  <CogIcon className="h-3.5 w-3.5" />
                  {t("مخصّص ليك", "Custom for you")}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                {active.modules.map((m, i) => (
                  <div key={m.ar} className="flex items-center gap-2.5">
                    <span className="rounded-xl border border-white/10 bg-navy-900/80 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:border-accent-400/50">
                      {t(m.ar, m.en)}
                    </span>
                    {i < active.modules.length - 1 && (
                      <ArrowIcon className="h-4 w-4 shrink-0 text-accent-400" />
                    )}
                  </div>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
