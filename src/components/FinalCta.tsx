"use client";

import { useLang } from "@/lib/language";
import { Button } from "./core/Button";
import { Reveal } from "./core/Reveal";
import { WhatsAppIcon, PhoneIcon, ArrowIcon } from "./icons";
import { PHONE, WHATSAPP_URL } from "@/data/content";

export function FinalCta() {
  const { t } = useLang();
  return (
    <section id="contact" className="relative overflow-hidden bg-navy-950 py-20 sm:py-28">
      <div className="absolute inset-0 grid-overlay opacity-40" />
      <div className="absolute -top-24 start-1/4 h-80 w-80 rounded-full bg-accent-600/20 blur-[120px]" />
      <div className="absolute bottom-0 end-1/4 h-80 w-80 rounded-full bg-accent-500/15 blur-[100px]" />

      <div className="container-x relative">
        <Reveal>
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-sm font-medium text-accent-200 backdrop-blur">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent-400" />
              {t("جاهزين نبدأ معاك", "Ready to start with you")}
            </span>

            <h2 className="mt-6 text-4xl font-bold leading-[1.15] text-white sm:text-5xl lg:text-6xl">
              {t("عندك فكرة؟", "Got an idea?")}
              <span className="mt-2 block bg-gradient-to-l from-accent-300 via-accent-400 to-accent-500 bg-clip-text text-transparent">
                {t("خلّيها نظام.", "Make it a system.")}
              </span>
            </h2>

            <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-navy-200">
              {t(
                "احكيلنا شغلك محتاج إيه، وإحنا نحوله لحل برمجي معمول مخصوص ليك.",
                "Tell us what your work needs, and we'll turn it into a software solution built for you."
              )}
            </p>

            <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
              <Button href={WHATSAPP_URL} variant="primary" external className="text-lg px-8 py-4">
                {t("ابدأ مشروعك", "Start your project")}
                <ArrowIcon className="h-5 w-5 -scale-x-100 rtl:scale-x-100" />
              </Button>
              <Button href={WHATSAPP_URL} variant="whatsapp" external className="text-lg px-8 py-4">
                <WhatsAppIcon className="h-5 w-5" />
                {t("تواصل واتساب", "Message on WhatsApp")}
              </Button>
            </div>

            <a
              href={`tel:${PHONE}`}
              className="mt-8 inline-flex items-center gap-2.5 text-navy-200 transition-colors hover:text-white"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5">
                <PhoneIcon className="h-4 w-4 text-accent-300" />
              </span>
              <span className="text-xl font-semibold tracking-wide" dir="ltr">
                {PHONE}
              </span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
