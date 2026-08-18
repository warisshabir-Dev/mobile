import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#0F1C2E",
          light: "#16273D",
          lighter: "#1E3450",
        },
        parchment: {
          DEFAULT: "#FBF7EE",
          dim: "#F1EBDC",
        },
        highlighter: {
          DEFAULT: "#E8A33D",
          soft: "#F2C877",
        },
        chalk: {
          DEFAULT: "#5C9884",
          deep: "#3F6E5E",
        },
        rust: "#C4573B",
      },
      fontFamily: {
        display: ["var(--font-fraunces)", "serif"],
        body: ["var(--font-source-serif)", "serif"],
        sans: ["var(--font-inter)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      backgroundImage: {
        "rule-lines":
          "repeating-linear-gradient(to bottom, transparent, transparent 34px, rgba(15,28,46,0.08) 35px)",
      },
    },
  },
  plugins: [],
};
export default config;
