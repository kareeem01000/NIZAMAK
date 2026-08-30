"use client";

import { useLang } from "@/lib/language";
import { SectionHeading } from "./core/SectionHeading";
import { Reveal } from "./core/Reveal";
import { SERVICES } from "@/data/content";
import {
  CubeIcon,
  LayersIcon,
  DatabaseIcon,
  UsersIcon,
  ChartIcon,
  CogIcon,
  SparkIcon,
  GlobeIcon,
  TapIcon,
  ArrowIcon,
} from "./icons";

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  erp: LayersIcon,
  pos: TapIcon,
  inventory: DatabaseIcon,
  accounting: CogIcon,
  hr: UsersIcon,
  crm: CubeIcon,
  automation: SparkIcon,
  web: GlobeIcon,
  custom: ChartIcon,
};

export function Services() {
  const { t } = useLang();
  return (
    <section id="services" className="section relative bg-white">
      <div className="container-x">
        <SectionHeading
          eyebrow={t("خدماتنا", "Our services")}
          title={
            <>
              {t("بنبني أي نظام", "We build any system")}
              <span className="text-accent-600"> {t("تحتاجه شغلك.", "your work needs.")}</span>
            </>
          }
          description={t(
            "من حل صغير لحد منصة متكاملة — كل خدمة بننفذها مخصوص على حسب احتياجك.",
            "From a small solution to a complete platform — every service is executed specifically for your needs."
          )}
        />

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, i) => {
            const Icon = ICON_MAP[service.icon];
            return (
              <Reveal key={service.arTitle} delay={(i % 3) * 0.08}>
                <div className="group relative h-full overflow-hidden rounded-2xl border border-navy-100 bg-white p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-accent-200 hover:shadow-card">
                  <div className="absolute -end-8 -top-8 h-24 w-24 rounded-full bg-accent-50 opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-100" />
                  <span className="relative flex h-12 w-12 items-center justify-center rounded-xl bg-navy-950 text-accent-400 transition-all duration-300 group-hover:bg-accent-500 group-hover:text-white group-hover:shadow-glow">
                    <Icon className="h-6 w-6" />
                  </span>
                  <h3 className="relative mt-5 text-lg font-bold text-navy-950">
                    {t(service.arTitle, service.enTitle)}
                  </h3>
                  <p className="relative mt-2 text-navy-600">{t(service.arDesc, service.enDesc)}</p>
                  <span className="relative mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-accent-600 opacity-0 transition-all duration-300 group-hover:opacity-100">
                    {t("اعرف أكتر", "Learn more")}
                    <ArrowIcon className="h-4 w-4 -scale-x-100 rtl:scale-x-100" />
                  </span>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
