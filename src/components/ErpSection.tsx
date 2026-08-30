"use client";

import { useLang } from "@/lib/language";
import { SectionHeading } from "./core/SectionHeading";
import { Reveal } from "./core/Reveal";
import { DashboardMock } from "./DashboardMock";
import { ERP_MODULES } from "@/data/content";
import { LayersIcon, ArrowIcon, CheckIcon } from "./icons";

export function ErpSection() {
  const { t } = useLang();
  return (
    <section id="solutions" className="section relative overflow-hidden bg-white">
      <div className="container-x">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="order-2 lg:order-1">
            <SectionHeading
              align="start"
              eyebrow={t("أنظمة المؤسسات", "Enterprise systems")}
              title={
                <>
                  {t("كبر شغلك من غير", "Grow your business without")}
                  <span className="text-accent-600">
                    {" "}
                    {t("ما تكبر الفوضى.", "the chaos growing.")}
                  </span>
                </>
              }
              description={t(
                "ERP متكامل بيدير كل أقسام شركتك من منصة واحدة — مبيعات، مشتريات، مخزون، حسابات، وموظفين.",
                "A full ERP managing every department from one platform — sales, purchasing, inventory, accounting and staff."
              )}
              className="max-w-none"
            />

            <Reveal className="mt-8">
              <div className="flex flex-wrap gap-2">
                {ERP_MODULES.map((m, i) => (
                  <span
                    key={m.ar}
                    className="inline-flex items-center gap-1.5 rounded-full border border-navy-200 bg-navy-50 px-3.5 py-2 text-sm font-semibold text-navy-800 transition-colors hover:border-accent-300 hover:bg-white"
                  >
                    <CheckIcon className="h-3.5 w-3.5 text-accent-500" />
                    {t(m.ar, m.en)}
                  </span>
                ))}
              </div>
            </Reveal>

            <Reveal className="mt-8">
              <div className="flex items-start gap-4 rounded-2xl border border-navy-100 bg-navy-50/50 p-5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-navy-900 text-accent-400">
                  <LayersIcon className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-bold text-navy-950">{t("كل حاجة في مكان واحد", "Everything in one place")}</p>
                  <p className="mt-1 text-sm text-navy-600">
                    {t(
                      "مفيش أكتر من برنامج لكل قسم — نظام واحد، بيانات واحدة، تقارير واحدة.",
                      "No more one program per department — one system, one set of data, one set of reports."
                    )}
                  </p>
                </div>
              </div>
            </Reveal>
          </div>

          <Reveal className="order-1 lg:order-2" delay={0.1}>
            <div className="relative">
              <div className="absolute -inset-6 rounded-[2rem] bg-gradient-to-tr from-accent-100 via-white to-accent-50 opacity-60 blur-xl" />
              <DashboardMock />
              <span className="absolute -start-3 top-6 flex items-center gap-1.5 rounded-full bg-navy-950 px-3.5 py-2 text-xs font-bold text-white shadow-card">
                <LayersIcon className="h-4 w-4 text-accent-400" />
                {t("ERP متكامل", "Full ERP")}
              </span>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
