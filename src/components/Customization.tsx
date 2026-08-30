"use client";

import { useLang } from "@/lib/language";
import { SectionHeading } from "./core/SectionHeading";
import { Reveal } from "./core/Reveal";
import { Button } from "./core/Button";
import { CUSTOM_ITEMS } from "@/data/content";
import { XIcon, CheckIcon, SparkIcon, ArrowIcon } from "./icons";

export function Customization() {
  const { t } = useLang();
  const against = CUSTOM_ITEMS.against;
  const forItems = CUSTOM_ITEMS.for;

  return (
    <section id="audience" className="section relative bg-navy-50/40">
      <div className="container-x">
        <SectionHeading
          eyebrow={t("100% مخصص", "100% Custom")}
          title={
            <>
              {t("مش إنت اللي تتأقلم مع البرنامج...", "You don't adapt to the software...")}
              <br />
              <span className="text-accent-600">
                {t("البرنامج هو اللي يتأقلم معاك.", "the software adapts to you.")}
              </span>
            </>
          }
          description={t(
            "البرنامج الجاهز بيجبرك تشتغل بطريقته. نظامك بيتعمل على طريقة شغلك.",
            "Ready-made software forces you to work its way. NIZAMAK is built around your way of working."
          )}
        />

        <div className="mx-auto mt-14 grid max-w-5xl gap-6 md:grid-cols-2">
          <Reveal>
            <div className="h-full rounded-3xl border border-navy-100 bg-white p-7 shadow-soft">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-rose-100 text-rose-500">
                  <XIcon className="h-5 w-5" />
                </span>
                <h3 className="text-lg font-bold text-navy-950">
                  {t("البرنامج الجاهز", "Generic Software")}
                </h3>
              </div>
              <ul className="mt-6 space-y-3.5">
                {against.ar.map((_, i) => (
                  <li key={i} className="flex items-center gap-3 text-navy-700">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-rose-100 text-rose-500">
                      <XIcon className="h-3.5 w-3.5" />
                    </span>
                    {t(against.ar[i], against.en[i])}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.12}>
            <div className="relative h-full overflow-hidden rounded-3xl border border-accent-200 bg-navy-950 p-7 text-white shadow-glow">
              <div className="absolute inset-0 grid-overlay opacity-30" />
              <div className="absolute -end-10 -top-10 h-40 w-40 rounded-full bg-accent-500/20 blur-3xl" />
              <div className="relative flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent-500 text-white shadow-glow">
                  <SparkIcon className="h-5 w-5" />
                </span>
                <h3 className="text-lg font-bold">
                  {t("نظامك", "NIZAMAK")}
                </h3>
              </div>
              <ul className="relative mt-6 space-y-3.5">
                {forItems.ar.map((_, i) => (
                  <li key={i} className="flex items-center gap-3 text-navy-100">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-emerald-500 text-white">
                      <CheckIcon className="h-3.5 w-3.5" />
                    </span>
                    {t(forItems.ar[i], forItems.en[i])}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        <Reveal className="mt-10 text-center">
          <Button href="#contact" variant="primary" className="text-lg px-8 py-4">
            {t("صمّم نظامك", "Design your system")}
            <ArrowIcon className="h-5 w-5 -scale-x-100 rtl:scale-x-100" />
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
