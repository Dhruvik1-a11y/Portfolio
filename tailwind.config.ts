import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        void: "#0A0D12",
        panel: "#12161F",
        "panel-raised": "#1A2029",
        ink: "#E9EDF3",
        slate: "#8992A3",
        "slate-dim": "#5B6472",
        amber: {
          DEFAULT: "#E6A93A",
          soft: "#F0C374",
          dim: "#8A6423",
        },
        circuit: {
          DEFAULT: "#5C8DEF",
          soft: "#8FB0F5",
        },
        sage: {
          DEFAULT: "#7FB89A",
          soft: "#A6D0BA",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      backgroundImage: {
        "grid-fade":
          "linear-gradient(to bottom, rgba(233,237,243,0.06) 1px, transparent 1px), linear-gradient(to right, rgba(233,237,243,0.06) 1px, transparent 1px)",
      },
      backgroundSize: {
        grid: "40px 40px",
      },
      keyframes: {
        blink: {
          "0%, 49%": { opacity: "1" },
          "50%, 100%": { opacity: "0" },
        },
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        blink: "blink 1s step-start infinite",
        "fade-up": "fade-up 0.6s ease-out forwards",
      },
      maxWidth: {
        content: "1180px",
      },
    },
  },
  plugins: [],
};

export default config;
