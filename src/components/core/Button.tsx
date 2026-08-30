"use client";

import Link from "next/link";
import { useLang } from "@/lib/language";
import type { ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost" | "whatsapp" | "dark";

interface ButtonProps {
  href: string;
  children: ReactNode;
  variant?: Variant;
  external?: boolean;
  className?: string;
  onClick?: () => void;
  ariaLabel?: string;
}

export function Button({
  href,
  children,
  variant = "primary",
  external = false,
  className = "",
  onClick,
  ariaLabel,
}: ButtonProps) {
  const { t } = useLang();

  const styles: Record<Variant, string> = {
    primary: [
      "bg-accent-500 text-white",
      "hover:bg-accent-600 hover:shadow-glow",
      "active:scale-[0.98]",
      "shadow-soft",
    ].join(" "),
    secondary: [
      "bg-white text-navy-900 border border-navy-200",
      "hover:border-accent-400 hover:bg-navy-50",
      "active:scale-[0.98]",
    ].join(" "),
    ghost: [
      "text-navy-700 hover:text-navy-950",
      "hover:bg-navy-50",
    ].join(" "),
    whatsapp: [
      "bg-[#25D366] text-white",
      "hover:bg-[#1ebe5b] hover:shadow-[0_18px_50px_-18px_rgba(37,211,102,0.6)]",
      "active:scale-[0.98]",
    ].join(" "),
    dark: [
      "bg-navy-900 text-white",
      "hover:bg-navy-950 hover:shadow-soft",
      "active:scale-[0.98]",
    ].join(" "),
  };

  const content = (
    <span className="inline-flex items-center justify-center gap-2 leading-none">
      {children}
    </span>
  );

  const cls = `group inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-base font-semibold transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-500 focus-visible:ring-offset-2 ${styles[variant]} ${className}`;

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={cls}
        aria-label={ariaLabel ?? t("افتح الرابط", "Open link")}
      >
        {content}
      </a>
    );
  }

  return (
    <Link
      href={href}
      className={cls}
      onClick={onClick}
      aria-label={ariaLabel}
    >
      {content}
    </Link>
  );
}
