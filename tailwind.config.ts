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
        // Near-black base
        base: {
          950: "#080809",
          900: "#0d0d10",
          800: "#141418",
          700: "#1c1c22",
          600: "#26262f",
          500: "#32323d",
        },
        // Violet accent scale
        accent: {
          50:  "#f5f3ff",
          100: "#ede9fe",
          200: "#ddd6fe",
          300: "#c4b5fd",
          400: "#a78bfa",
          500: "#8b5cf6",
          600: "#7c3aed",
          700: "#6d28d9",
          800: "#5b21b6",
          900: "#4c1d95",
        },
        // Neutral muted
        muted: {
          DEFAULT: "#6b7280",
          light: "#9ca3af",
        },
      },
      fontFamily: {
        display: ["var(--font-cabinet)", "system-ui", "sans-serif"],
        body: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      spacing: {
        // 8pt grid extensions
        "18": "4.5rem",
        "22": "5.5rem",
        "26": "6.5rem",
        "30": "7.5rem",
      },
      letterSpacing: {
        tighter: "-0.04em",
        tight: "-0.02em",
        wide: "0.08em",
        wider: "0.16em",
        widest: "0.24em",
      },
      fontSize: {
        "7xl": ["4.5rem", { lineHeight: "1.05", letterSpacing: "-0.03em" }],
        "8xl": ["6rem",   { lineHeight: "1",    letterSpacing: "-0.04em" }],
        "9xl": ["8rem",   { lineHeight: "0.95", letterSpacing: "-0.05em" }],
      },
      animation: {
        marquee:       "marquee 28s linear infinite",
        "marquee-rev": "marquee-rev 28s linear infinite",
        "spin-slow":   "spin 12s linear infinite",
        "pulse-glow":  "pulse-glow 2.5s ease-in-out infinite",
        "float":       "float 6s ease-in-out infinite",
      },
      keyframes: {
        marquee: {
          "0%":   { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
        "marquee-rev": {
          "0%":   { transform: "translateX(-50%)" },
          "100%": { transform: "translateX(0%)" },
        },
        "pulse-glow": {
          "0%, 100%": { boxShadow: "0 0 20px 4px rgba(139,92,246,0.3)" },
          "50%":       { boxShadow: "0 0 40px 12px rgba(139,92,246,0.6)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%":       { transform: "translateY(-20px)" },
        },
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic":  "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
        "noise":           "url('/noise.svg')",
      },
    },
  },
  plugins: [],
};
export default config;
