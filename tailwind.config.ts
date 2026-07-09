import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        base: "var(--color-base)",
        panel: "var(--color-panel)",
        ink: "var(--color-ink)",
        muted: "var(--color-muted)",
        blue: {
          DEFAULT: "var(--color-blue)",
          soft: "var(--color-blue-soft)",
        },
        violet: {
          DEFAULT: "var(--color-violet)",
          soft: "var(--color-violet-soft)",
        },
        line: "var(--color-line)",
      },
      fontFamily: {
        display: [
          "'Space Grotesk'",
          "-apple-system",
          "'SF Pro Display'",
          "system-ui",
          "sans-serif",
        ],
        body: ["'Inter'", "-apple-system", "'SF Pro Text'", "system-ui", "sans-serif"],
        mono: ["'JetBrains Mono'", "'SF Mono'", "ui-monospace", "monospace"],
      },
      backdropBlur: {
        xs: "2px",
      },
      keyframes: {
        drift: {
          "0%, 100%": { transform: "translate(0,0) scale(1)" },
          "50%": { transform: "translate(20px,-30px) scale(1.05)" },
        },
        count: {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
        shine: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
      animation: {
        drift: "drift 14s ease-in-out infinite",
        "drift-slow": "drift 20s ease-in-out infinite",
        shine: "shine 3.5s linear infinite",
      },
    },
  },
  plugins: [],
};
export default config;
