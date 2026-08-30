"use client";

import { Reveal } from "./core/Reveal";
import { useLang } from "@/lib/language";
import { TRUST_ITEMS } from "@/data/content";
import { CheckIcon, ClockIcon, ShieldIcon, LayersIcon } from "./icons";

const ICONS = [CheckIcon, ClockIcon, ShieldIcon, LayersIcon];

export function TrustStrip() {
  const { t } = useLang();
  return (
    <section className="relative -mt-px bg-white py-10 sm:py-12">
      <div className="container-x">
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
          {TRUST_ITEMS.map((item, i) => {
            const Icon = ICONS[i];
            return (
              <Reveal key={item.arTitle} delay={i * 0.08}>
                <div className="group flex items-start gap-3.5 rounded-2xl border border-navy-100 bg-navy-50/40 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-accent-200 hover:bg-white hover:shadow-soft">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-navy-900 text-accent-400 transition-colors group-hover:bg-accent-500 group-hover:text-white">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-bold text-navy-950">{t(item.arTitle, item.enTitle)}</p>
                    <p className="mt-0.5 text-sm text-navy-600">{t(item.arDesc, item.enDesc)}</p>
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
