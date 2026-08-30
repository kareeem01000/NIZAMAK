"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useLang } from "@/lib/language";
import { NAV_LINKS, WHATSAPP_URL } from "@/data/content";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { WhatsAppIcon, MenuIcon, CloseIcon, ArrowIcon } from "../icons";

function Logo({ compact }: { compact?: boolean }) {
  const { t } = useLang();
  return (
    <Link
      href="#home"
      className="group flex items-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-500 rounded-lg"
      aria-label="نظامك NIZAMAK"
    >
      <span className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-navy-950 text-accent-400 shadow-soft transition-transform group-hover:scale-105">
        <span className="text-xl font-bold leading-none">{t("ن", "N")}</span>
        <span className="absolute -inset-0.5 -z-10 rounded-xl border border-accent-400/30" />
      </span>
      {!compact && (
        <span className="flex flex-col leading-none">
          <span className="text-xl font-bold text-navy-950">نظامك</span>
          <span className="text-[0.65rem] font-semibold uppercase tracking-[0.25em] text-accent-600">
            Nizamak
          </span>
        </span>
      )}
    </Link>
  );
}

export function Header() {
  const { t, lang } = useLang();
  const reduce = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <motion.header
      initial={reduce ? false : { y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 top-0 z-50"
    >
      <div
        className={`transition-all duration-300 ${
          scrolled
            ? "glass border-b border-navy-100 shadow-[0_10px_40px_-18px_rgba(11,21,38,0.25)]"
            : "bg-transparent"
        }`}
      >
        <nav
          className={`container-x flex items-center justify-between gap-4 transition-all duration-300 ${
            scrolled ? "py-2.5" : "py-4"
          }`}
          aria-label="التنقل الرئيسي"
        >
          <Logo compact={scrolled} />

          <div className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.id}
                href={`#${link.id}`}
                className="rounded-full px-3.5 py-2 text-[0.95rem] font-medium text-navy-700 transition-colors hover:bg-navy-50 hover:text-navy-950"
              >
                {t(link.ar, link.en)}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-2.5">
            <div className="hidden md:block">
              <LanguageSwitcher />
            </div>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-sm font-semibold text-emerald-700 transition-all hover:border-emerald-300 hover:bg-emerald-100"
            >
              <WhatsAppIcon className="h-4 w-4" />
              {t("واتساب", "WhatsApp")}
            </a>
            <Link
              href="#contact"
              className="hidden md:inline-flex items-center gap-2 rounded-full bg-accent-500 px-5 py-2.5 text-sm font-semibold text-white shadow-soft transition-all hover:bg-accent-600 hover:shadow-glow active:scale-95"
            >
              {t("اطلب نظامك", "Start your system")}
              <ArrowIcon className="h-4 w-4 -scale-x-100 rtl:scale-x-100" />
            </Link>

            <button
              onClick={() => setOpen(true)}
              aria-label="فتح القائمة / Open menu"
              className="lg:hidden inline-flex h-11 w-11 items-center justify-center rounded-xl border border-navy-200 bg-white/70 text-navy-900"
            >
              <MenuIcon className="h-5 w-5" />
            </button>
          </div>
        </nav>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-navy-950/40 backdrop-blur-sm lg:hidden"
            onClick={() => setOpen(false)}
          >
            <motion.div
              initial={reduce ? false : { x: lang === "ar" ? "100%" : "-100%" }}
              animate={{ x: 0 }}
              exit={reduce ? undefined : { x: lang === "ar" ? "100%" : "-100%" }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className={`absolute top-0 bottom-0 ${
                lang === "ar" ? "right-0" : "left-0"
              } flex w-[300px] flex-col bg-white shadow-2xl`}
            >
              <div className="flex items-center justify-between border-b border-navy-100 px-5 py-4">
                <Logo />
                <button
                  onClick={() => setOpen(false)}
                  aria-label="إغلاق / Close"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-navy-800 hover:bg-navy-50"
                >
                  <CloseIcon className="h-5 w-5" />
                </button>
              </div>
              <div className="flex flex-col gap-1 px-4 py-4">
                {NAV_LINKS.map((link) => (
                  <Link
                    key={link.id}
                    href={`#${link.id}`}
                    onClick={() => setOpen(false)}
                    className="flex items-center justify-between rounded-xl px-4 py-3 text-base font-medium text-navy-800 transition-colors hover:bg-navy-50"
                  >
                    {t(link.ar, link.en)}
                    <ArrowIcon className="h-4 w-4 -scale-x-100 rtl:scale-x-100 text-navy-300" />
                  </Link>
                ))}
              </div>
              <div className="mt-auto flex flex-col gap-2.5 border-t border-navy-100 px-5 py-5">
                <div className="md:hidden">
                  <LanguageSwitcher />
                </div>
                <Link
                  href="#contact"
                  onClick={() => setOpen(false)}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-accent-500 px-5 py-3.5 font-semibold text-white shadow-soft transition-all hover:bg-accent-600"
                >
                  {t("اطلب نظامك", "Start your system")}
                </Link>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setOpen(false)}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-5 py-3.5 font-semibold text-white transition-colors hover:bg-[#1ebe5b] sm:hidden"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  {t("واتساب", "WhatsApp")}
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
