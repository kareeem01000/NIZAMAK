"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useLang } from "@/lib/language";
import { SectionHeading } from "./core/SectionHeading";
import { Reveal } from "./core/Reveal";
import { IDEA_BEFORE, IDEA_AFTER } from "@/data/content";
import { XIcon, CheckIcon, ArrowIcon } from "./icons";

export function FromIdeaToSystem() {
  const { t } = useLang();
  const reduce = useReducedMotion();
  const [after, setAfter] = useState(false);

  const list = after ? IDEA_AFTER : IDEA_BEFORE;

  return (
    <section id="about" className="section relative bg-navy-50/40">
      <div className="container-x">
        <SectionHeading
          eyebrow={t("الفكرة للنظام", "From idea to system")}
          title={
            <>
              {t("أي فكرة عندك...", "Any idea you have...")}
              <span className="text-accent-600">
                {" "}
                {t("نقدر نحولها لنظام.", "we can turn it into a system.")}
              </span>
            </>
          }
          description={t(
            "نظامك مجبركش تغيّر شغلك عشان يتناسب مع البرنامج. بالعكس — البرنامج بيتصمم عشان يناسب شغلك.",
            "We don't force you to change your work to fit software. Instead — the software is designed to fit your work."
          )}
        />

        <Reveal className="mt-12">
          <div className="relative mx-auto max-w-4xl overflow-hidden rounded-3xl border border-navy-100 bg-white p-5 shadow-card sm:p-8">
            <div className="relative">
              {/* toggle */}
              <div className="mx-auto mb-8 flex w-fit items-center rounded-full border border-navy-200 bg-navy-50 p-1">
                {[
                  { key: false, label: t("قبل", "Before") },
                  { key: true, label: t("بعد", "After") },
                ].map((opt) => (
                  <button
                    key={String(opt.key)}
                    onClick={() => setAfter(opt.key)}
                    aria-pressed={after === opt.key}
                    className={`relative rounded-full px-6 py-2.5 text-sm font-semibold transition-colors ${
                      after === opt.key ? "text-white" : "text-navy-600 hover:text-navy-900"
                    }`}
                  >
                    {after === opt.key && (
                      <motion.span
                        layoutId="idea-toggle"
                        transition={{ type: "spring", stiffness: 350, damping: 30 }}
                        className={`absolute inset-0 rounded-full ${
                          opt.key ? "bg-accent-500" : "bg-navy-800"
                        }`}
                      />
                    )}
                    <span className="relative">{opt.label}</span>
                  </button>
                ))}
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={String(after)}
                  initial={reduce ? false : { opacity: 0, x: after ? -30 : 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={reduce ? undefined : { opacity: 0, x: after ? 30 : -30 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                >
                  <p
                    className={`mb-5 text-center text-lg font-bold ${
                      after ? "text-emerald-600" : "text-rose-500"
                    }`}
                  >
                    {after
                      ? t("بعد نظامك", "WITH your NIZAMAK system")
                      : t("قبل نظامك", "WITHOUT NIZAMAK")}
                  </p>

                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                    {list.map((item, i) => (
                      <motion.div
                        key={item.ar}
                        initial={reduce ? false : { opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.05 }}
                        className={`flex items-center gap-3 rounded-2xl border p-4 ${
                          after
                            ? "border-emerald-200 bg-emerald-50/60 text-navy-900"
                            : "border-navy-100 bg-navy-50/50 text-navy-700"
                        }`}
                      >
                        <span
                          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${
                            after ? "bg-emerald-500 text-white" : "bg-rose-100 text-rose-500"
                          }`}
                        >
                          {after ? (
                            <CheckIcon className="h-4 w-4" />
                          ) : (
                            <XIcon className="h-4 w-4" />
                          )}
                        </span>
                        <span className="font-semibold">{t(item.ar, item.en)}</span>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>

              <p className="mt-8 flex items-center justify-center gap-2 text-center text-lg font-bold text-navy-950">
                {t("البرنامج بيتصمم عشان يناسب شغلك.", "The software is designed to fit your work.")}
                <ArrowIcon className="h-5 w-5 text-accent-500" />
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
