"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useLang } from "@/lib/language";
import { Button } from "./core/Button";
import { DashboardMock } from "./DashboardMock";
import { WhatsAppIcon, PhoneIcon, ArrowIcon } from "./icons";
import { PHONE, WHATSAPP_URL } from "@/data/content";

const FLOATERS = [
  { label: "ERP", pos: "top-[4%] left-[-4%]", delay: 0.1, anim: "animate-float-slow" },
  { label: "POS", pos: "top-[30%] left-[-12%]", delay: 0.4, anim: "animate-float-med" },
  { label: "Sales", pos: "top-[64%] left-[-8%]", delay: 0.25, anim: "animate-float-slow" },
  { label: "Inventory", pos: "top-[8%] right-[-8%]", delay: 0.3, anim: "animate-float-med" },
  { label: "Accounting", pos: "top-[38%] right-[-13%]", delay: 0.5, anim: "animate-float-slow" },
  { label: "HR", pos: "top-[70%] right-[-7%]", delay: 0.15, anim: "animate-float-med" },
  { label: "Analytics", pos: "bottom-[4%] left-[4%]", delay: 0.6, anim: "animate-float-med" },
];

export function Hero() {
  const { t } = useLang();
  const reduce = useReducedMotion();

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-navy-950 pt-28 pb-16 sm:pt-32 lg:pt-36 lg:pb-24"
    >
      {/* backgrounds */}
      <div className="absolute inset-0 grid-overlay opacity-40" />
      <div className="absolute -top-32 start-1/4 h-96 w-96 rounded-full bg-accent-600/20 blur-[120px]" />
      <div className="absolute bottom-0 start-2/3 h-80 w-80 rounded-full bg-accent-500/10 blur-[100px]" />
      <div className="absolute top-10 end-10 hidden h-64 w-64 rounded-full bg-accent-400/10 blur-[100px] lg:block" />

      <div className="container-x relative">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-8">
          {/* Text */}
          <div className="text-center lg:text-start">
            <motion.span
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-sm font-medium text-accent-200 backdrop-blur"
            >
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent-400" />
              {t("شركة برمجيات مصرية — حلول مخصصة", "Egyptian software company — custom solutions")}
            </motion.span>

            <motion.h1
              initial={reduce ? false : { opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 text-4xl font-bold leading-[1.15] text-white sm:text-5xl lg:text-6xl"
            >
              {t("مش بنبيعك برنامج جاهز...", "We don't sell you a ready-made program...")}
              <span className="mt-2 block">
                {t("بنبني لك", "We build you")}{" "}
                <span className="relative inline-block">
                  <span className="bg-gradient-to-l from-accent-300 via-accent-400 to-accent-500 bg-clip-text text-transparent">
                    {t("نظامك إنت", "Your OWN system")}
                  </span>
                  <svg
                    className="absolute -bottom-2 left-0 w-full text-accent-500/60"
                    viewBox="0 0 200 9"
                    fill="none"
                    preserveAspectRatio="none"
                  >
                    <path
                      d="M2 7C50 2 150 2 198 6"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </span>
            </motion.h1>

            <motion.p
              initial={reduce ? false : { opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="mt-7 text-lg leading-relaxed text-navy-200 sm:text-xl"
            >
              {t(
                "من برنامج بسيط لمحل صغير، لحد ERP متكامل لشركة أو مصنع — بنصمم ونطور الحل البرمجي بالكامل حسب طبيعة شغلك واحتياجاتك.",
                "From a simple system for a small shop to a full ERP for a company or factory — we design and build the entire solution around your work and needs."
              )}
            </motion.p>

            <motion.div
              initial={reduce ? false : { opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="mt-9 flex flex-wrap items-center justify-center gap-3 lg:justify-start"
            >
              <Button href="#contact" variant="primary" className="text-lg px-7 py-4">
                {t("ابدأ مشروعك", "Start your project")}
                <ArrowIcon className="h-5 w-5 -scale-x-100 rtl:scale-x-100" />
              </Button>
              <Button href={WHATSAPP_URL} variant="whatsapp" external className="text-lg px-7 py-4">
                <WhatsAppIcon className="h-5 w-5" />
                {t("كلّمنا على واتساب", "Talk to us on WhatsApp")}
              </Button>
            </motion.div>

            <motion.a
              href={`tel:${PHONE}`}
              initial={reduce ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="mt-6 inline-flex items-center gap-2.5 text-navy-200 transition-colors hover:text-white"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5">
                <PhoneIcon className="h-4 w-4 text-accent-300" />
              </span>
              <span className="text-xl font-semibold tracking-wide" dir="ltr">
                {PHONE}
              </span>
            </motion.a>
          </div>

          {/* Visual */}
          <motion.div
            initial={reduce ? false : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto w-full max-w-xl lg:max-w-none"
          >
            <div className="relative">
              {/* central dashboard */}
              <motion.div
                animate={reduce ? undefined : { y: [0, -6, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                className="relative rounded-2xl p-1.5 shadow-glow"
              >
                <div className="rounded-2xl border border-white/10 bg-white/10 p-1 backdrop-blur">
                  <DashboardMock dark />
                </div>
              </motion.div>

              {/* floating modules */}
              {FLOATERS.map((f) => (
                <div
                  key={f.label}
                  className={`absolute ${f.pos}`}
                  style={{ transform: "translateZ(0)" }}
                >
                  <motion.span
                    animate={reduce ? undefined : { y: [0, -7, 0] }}
                    transition={{
                      duration: f.anim === "animate-float-slow" ? 6 : 4.6,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: f.delay,
                    }}
                    className={`glass-dark inline-flex items-center gap-1.5 rounded-full border border-white/10 px-3.5 py-2 text-xs font-semibold text-white shadow-soft sm:text-sm`}
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-accent-400" />
                    {f.label}
                  </motion.span>
                </div>
              ))}

              {/* mobile app medallion */}
              <motion.div
                animate={reduce ? undefined : { rotate: [0, 6, 0], y: [0, -5, 0] }}
                transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -bottom-6 end-[10%] hidden rounded-2xl border border-white/10 bg-navy-900/90 px-4 py-3 shadow-card backdrop-blur sm:block"
              >
                <p className="text-xs font-semibold text-white">{t("Mobile App", "Mobile App")}</p>
                <div className="mt-1 flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-accent-400" />
                  <span className="h-2 w-2 rounded-full bg-emerald-400" />
                  <span className="h-2 w-2 rounded-full bg-amber-400" />
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* bottom fade */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-white to-transparent" />
    </section>
  );
}
