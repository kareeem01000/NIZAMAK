"use client";

import { useLang } from "@/lib/language";
import { SectionHeading } from "./core/SectionHeading";
import { Reveal } from "./core/Reveal";
import { IDEAS } from "@/data/content";
import { ArrowIcon } from "./icons";

const ICONS = ["🏭", "🍽️", "🛒", "🏢", "🏥", "🤝"];

export function Ideas() {
  const { t } = useLang();
  return (
    <section id="examples" className="section relative bg-navy-50/40">
      <div className="container-x">
        <SectionHeading
          eyebrow={t("أفكار بنقدر نحولها لأنظمة", "Ideas we can turn into systems")}
          title={
            <>
              {t("أفكار مشتغالة", "Working ideas")}
              <span className="text-accent-600"> {t("عشان شغلك.", "for your business.")}</span>
            </>
          }
          description={t(
            "دي أمثلة على أنواع الأنظمة اللي بنبنيها من الصفر — وكل واحد بيتعدل بالكامل على حسب احتياجك.",
            "These are examples of the systems we build from scratch — each fully adapted to your needs."
          )}
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {IDEAS.map((idea, i) => (
            <Reveal key={idea.ar} delay={(i % 3) * 0.08}>
              <div className="group relative h-full overflow-hidden rounded-2xl border border-navy-100 bg-white p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-accent-200 hover:shadow-card">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy-50 text-2xl">
                  {ICONS[i]}
                </span>
                <h3 className="mt-5 text-lg font-bold text-navy-950">{t(idea.ar, idea.en)}</h3>
                <p className="mt-2 text-navy-600">{t(idea.descAr, idea.descEn)}</p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-accent-600">
                  {t("مثال", "Example")}
                  <ArrowIcon className="h-4 w-4 -scale-x-100 rtl:scale-x-100" />
                </span>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-8">
          <p className="text-center text-sm text-navy-500">
            {t(
              "ده مجرد مثال بسيط — لو عندك فكرة تانية، احكيلنا وهنقدرها.",
              "This is just a simple example — if you have another idea, tell us and we'll build it."
            )}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
