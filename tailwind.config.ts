import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          50: "#f0f5fb",
          100: "#dce7f4",
          200: "#bfd1e9",
          300: "#93b1d8",
          400: "#5f8bc2",
          500: "#3a6da8",
          600: "#2b5588",
          700: "#24466e",
          800: "#1c3454",
          900: "#122238",
          950: "#0b1526",
        },
        accent: {
          50: "#eef6ff",
          100: "#d9eaff",
          200: "#bcdcff",
          300: "#8ec7ff",
          400: "#59a8ff",
          500: "#3387fc",
          600: "#1f68ea",
          700: "#1750cf",
          800: "#1a41a7",
          900: "#1b3a84",
        },
        gold: {
          300: "#e8c37f",
          400: "#d9ae5e",
          500: "#c9983f",
          600: "#a97b2f",
        },
      },
      fontFamily: {
        arabic: ["var(--font-arabic)", "Tajawal", "system-ui", "sans-serif"],
        sans: ["var(--font-sans)", "Inter", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 10px 40px -12px rgba(11, 21, 38, 0.18)",
        card: "0 20px 50px -20px rgba(11, 21, 38, 0.25)",
        glow: "0 0 0 1px rgba(51, 135, 252, 0.15), 0 18px 60px -18px rgba(51, 135, 252, 0.5)",
      },
      animation: {
        "fade-up": "fadeUp 0.7s cubic-bezier(0.22, 1, 0.36, 1) both",
        "float-slow": "floatSlow 7s ease-in-out infinite",
        "float-med": "floatMed 5.5s ease-in-out infinite",
        "pulse-line": "pulseLine 3s ease-in-out infinite",
        "spin-slow": "spin 24s linear infinite",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        floatSlow: {
          "0%,100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-12px)" },
        },
        floatMed: {
          "0%,100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" },
        },
        pulseLine: {
          "0%,100%": { opacity: "0.25" },
          "50%": { opacity: "0.7" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
