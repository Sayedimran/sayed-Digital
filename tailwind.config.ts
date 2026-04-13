import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        inter: ["var(--font-inter)"],
        orbitron: ["var(--font-orbitron)"],
      },
      colors: {
        background: {
          primary: "#050505",
          secondary: "#0a0a14",
          card: "rgba(255,255,255,0.032)",
          cardHover: "rgba(0,229,255,0.055)",
        },
        cyan: {
          DEFAULT: "#00e5ff",
          dim: "rgba(0,229,255,0.15)",
          glow: "rgba(0,229,255,0.25)",
          border: "rgba(0,229,255,0.12)",
          borderHover: "rgba(0,229,255,0.35)",
        },
        brand: {
          blue: "#0055ff",
          purple: "#7c3aed",
        },
      },
      animation: {
        "glow-pulse": "glow-pulse 2s ease-in-out infinite",
        float: "float 3s ease-in-out infinite",
        blink: "blink 1s step-end infinite",
      },
      keyframes: {
        "glow-pulse": {
          "0%, 100%": {
            textShadow: "0 0 20px rgba(0,229,255,0.4)",
          },
          "50%": {
            textShadow:
              "0 0 60px rgba(0,229,255,0.8), 0 0 100px rgba(0,229,255,0.4)",
          },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-15px)" },
        },
        blink: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0" },
        },
      },
      backdropBlur: {
        xl: "24px",
      },
      boxShadow: {
        "glow-cyan":
          "0 0 40px rgba(0,229,255,0.2), 0 0 80px rgba(0,229,255,0.08)",
        "glow-btn": "0 4px 30px rgba(0,229,255,0.25)",
      },
    },
  },
  plugins: [],
};

export default config;
