"use client";

import { WhatsAppIcon } from "./icons";
import { WHATSAPP_URL } from "@/data/content";

export function FloatingWhatsApp() {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="تواصل عبر واتساب / Contact on WhatsApp"
      className="group fixed bottom-6 end-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_18px_50px_-12px_rgba(37,211,102,0.7)] transition-all duration-300 hover:scale-110 hover:bg-[#1ebe5b] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2"
    >
      <WhatsAppIcon className="h-7 w-7 transition-transform duration-300 group-hover:rotate-6" />
      <span className="pointer-events-none absolute inset-0 -z-10 animate-ping rounded-full bg-[#25D366] opacity-20" />
    </a>
  );
}
