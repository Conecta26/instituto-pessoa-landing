import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./sections/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        navy: "#071A35",
        "navy-2": "#0D2B5E",
        sky: "#4DA3FF",
        gold: "#C8A86B",
        porcelain: "#F6F4EF",
        mist: "#E7EDF6",
        graphite: "#1F2A37",
        "soft-gray": "#8A8F9A"
      },
      fontFamily: {
        sans: ["var(--font-inter)", "Inter", "system-ui", "sans-serif"],
        serif: ["var(--font-cormorant)", "Cormorant Garamond", "Georgia", "serif"]
      },
      boxShadow: {
        soft: "0 24px 80px rgba(7, 26, 53, 0.12)",
        glow: "0 18px 70px rgba(77, 163, 255, 0.18)"
      }
    }
  },
  plugins: []
};

export default config;
