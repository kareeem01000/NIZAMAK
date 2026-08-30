"use client";

import { useLang } from "@/lib/language";
import { SectionHeading } from "./core/SectionHeading";
import { Reveal } from "./core/Reveal";
import { WHY_ITEMS } from "@/data/content";
import {
  SparkIcon,
  CogIcon,
  LayersIcon,
  UsersIcon,
  ShieldIcon,
  ChartIcon,
} from "./icons";

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  custom: SparkIcon,
  scratch: CogIcon,
  scalable: LayersIcon,
  easy: UsersIcon,
  support: ShieldIcon,
  focused: ChartIcon,
};

export function WhyNizamak() {
  const { t } = useLang();
  return (
    <section id="why" className="section relative overflow-hidden bg-white">
      <div className="absolute -start-20 top-20 h-72 w-72 rounded-full bg-accent-50 blur-3xl" />
      <div className="container-x relative">
        <SectionHeading
          eyebrow={t("ليه نظامك؟", "Why NIZAMAK?")}
          title={
            <>
              {t("ليه تختار", "Why choose")}
              <span className="text-accent-600"> {t("نظامك؟", "NIZAMAK?")}</span>
            </>
          }
          description={t(
            "لأن شغلك مش بيشتغل زي أي حد تاني، فمش بيستاهل برنامج زي أي حد تاني.",
            "Because your business doesn't work like anyone else's, so it deserves more than a generic program."
          )}
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {WHY_ITEMS.map((item, i) => {
            const Icon = ICON_MAP[item.icon];
            return (
              <Reveal key={item.arTitle} delay={(i % 3) * 0.08}>
                <div className="group flex h-full gap-4 rounded-2xl border border-navy-100 bg-white p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-accent-200 hover:shadow-card">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-navy-50 text-navy-900 transition-all duration-300 group-hover:bg-accent-500 group-hover:text-white group-hover:shadow-glow">
                    <Icon className="h-6 w-6" />
                  </span>
                  <div>
                    <h3 className="font-bold text-navy-950">{t(item.arTitle, item.enTitle)}</h3>
                    <p className="mt-1.5 text-navy-600">{t(item.arDesc, item.enDesc)}</p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
