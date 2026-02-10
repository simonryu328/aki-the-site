import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        cream: "var(--cream)",
        "cream-muted": "var(--cream-muted)",
      },
      fontFamily: {
        sans: ["var(--font-jetbrains-mono)", "ui-monospace", "monospace"],
        display: ["var(--font-vt323)", "monospace"],
      },
      keyframes: {
        twinkle: {
          "0%, 100%": { opacity: "0.25", transform: "scale(1)" },
          "50%": { opacity: "1", transform: "scale(1.1)" },
        },
        "twinkle-slow": {
          "0%, 100%": { opacity: "0.15" },
          "50%": { opacity: "0.6" },
        },
        "drift-slow": {
          "0%, 100%": { transform: "translate(0, 0)" },
          "25%": { transform: "translate(2px, -3px)" },
          "50%": { transform: "translate(-1px, 2px)" },
          "75%": { transform: "translate(3px, 1px)" },
        },
      },
      animation: {
        twinkle: "twinkle var(--twinkle-duration, 3s) var(--twinkle-delay, 0s) infinite",
        "twinkle-slow": "twinkle-slow var(--twinkle-duration, 4s) var(--twinkle-delay, 0s) infinite",
        "drift-slow": "drift-slow 9s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
export default config;
