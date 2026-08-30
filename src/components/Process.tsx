"use client";

import { useLang } from "@/lib/language";
import { SectionHeading } from "./core/SectionHeading";
import { Reveal } from "./core/Reveal";
import { PROCESS_STEPS } from "@/data/content";

const ACCENTS = [
  "from-accent-400 to-accent-500",
  "from-navy-400 to-navy-600",
  "from-emerald-400 to-emerald-600",
  "from-amber-400 to-amber-600",
  "from-rose-400 to-rose-600",
];

export function Process() {
  const { t } = useLang();
  return (
    <section id="process" className="section relative bg-navy-50/40">
      <div className="container-x">
        <SectionHeading
          eyebrow={t("طريقة الشغل", "How we work")}
          title={
            <>
              {t("من أول فكرة...", "From the first idea...")}
              <span className="text-accent-600"> {t("لحد النظام شغال.", "to a working system.")}</span>
            </>
          }
          description={t(
            "خطوات واضحة وبسيطة، بنبدأ فيها من فهم شغلك ونخلص لما نحولها لك لنظام جاهز.",
            "Clear, simple steps — starting with understanding your work and ending with a ready system."
          )}
        />

        <div className="relative mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
          <div className="absolute top-10 end-[10%] start-[10%] hidden h-px bg-gradient-to-r from-accent-200 via-navy-200 to-accent-200 lg:block" />
          {PROCESS_STEPS.map((step, i) => (
            <Reveal key={step.ar} delay={i * 0.1}>
              <div className="group relative flex h-full flex-col rounded-3xl border border-navy-100 bg-white p-6 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-card">
                <span
                  className={`inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${ACCENTS[i]} text-lg font-bold text-white shadow-soft`}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-5 text-lg font-bold text-navy-950">{t(step.ar, step.en)}</h3>
                <p className="mt-2 text-sm leading-relaxed text-navy-600">
                  {t(step.arDesc, step.enDesc)}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
