"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useLang } from "@/lib/language";
import { SectionHeading } from "./core/SectionHeading";
import { Reveal } from "./core/Reveal";
import { FAQS } from "@/data/content";
import { ChevronIcon } from "./icons";

export function Faq() {
  const { t } = useLang();
  const reduce = useReducedMotion();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="section relative bg-white">
      <div className="container-x">
        <SectionHeading
          eyebrow={t("أسئلة شائعة", "FAQ")}
          title={
            <>
              {t("عندك أسئلة؟", "Have questions?")}
              <span className="text-accent-600"> {t("جاوبناها.", "We've got answers.")}</span>
            </>
          }
          description={t(
            "واجه أسئلة بتتكرر كتير. ولو سؤالك مش موجود، كلمنا واتساب وردنا هيجيلك.",
            "Common questions we hear often. If yours isn't here, WhatsApp us and we'll reply."
          )}
        />

        <div className="mx-auto mt-14 max-w-3xl space-y-3">
          {FAQS.map((faq, i) => {
            const open = openIndex === i;
            return (
              <Reveal key={faq.ar} delay={i * 0.04}>
                <div
                  className={`overflow-hidden rounded-2xl border transition-all duration-300 ${
                    open
                      ? "border-accent-200 bg-white shadow-soft"
                      : "border-navy-100 bg-navy-50/40"
                  }`}
                >
                  <button
                    onClick={() => setOpenIndex(open ? null : i)}
                    aria-expanded={open}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-start focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-500 sm:px-6"
                  >
                    <span className="font-semibold text-navy-950">{t(faq.ar, faq.en)}</span>
                    <motion.span
                      animate={{ rotate: open ? 180 : 0 }}
                      transition={{ duration: 0.3 }}
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${
                        open ? "bg-accent-500 text-white" : "bg-white text-navy-600 border border-navy-200"
                      }`}
                    >
                      <ChevronIcon className="h-4 w-4" />
                    </motion.span>
                  </button>
                  <AnimatePresence initial={false}>
                    {open && (
                      <motion.div
                        initial={reduce ? false : { height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                      >
                        <p className="px-5 pb-5 text-navy-600 sm:px-6">{t(faq.arA, faq.enA)}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
