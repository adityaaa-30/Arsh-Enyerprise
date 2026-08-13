import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Bright Light-First Palette matching Arsh Enterprise Logo
        brand: {
          blue: "#174EA6",
          blueDark: "#0D1B34",
          blueLight: "#2563EB",
          blueIce: "#EFF6FF",
          green: "#62C554",
          greenDark: "#2E7D32",
          greenPale: "#F0FBF0",
          navy: "#07111F",
          slate: "#64748B",
        },
        navy: "#07111F",
        darkblue: "#0D1B34",
        offwhite: "#F8FAFC",
        iceblue: "#EEF4F8",
        softmint: "#F3F7F5",
        darktext: "#0D1B34",
        mutedtext: "#475569",
        lightborder: "#E2E8F0",
      },
      fontFamily: {
        display: ["Space Grotesk", "system-ui", "sans-serif"],
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      fontSize: {
        "display-2xl": ["clamp(3rem, 7vw, 7rem)", { lineHeight: "0.98", letterSpacing: "-0.03em" }],
        "display-xl": ["clamp(2.25rem, 5.5vw, 5.5rem)", { lineHeight: "1", letterSpacing: "-0.025em" }],
        "display-lg": ["clamp(1.75rem, 3.5vw, 3.5rem)", { lineHeight: "1.05", letterSpacing: "-0.02em" }],
        "display-md": ["clamp(1.35rem, 2.5vw, 2.5rem)", { lineHeight: "1.1", letterSpacing: "-0.015em" }],
      },
      boxShadow: {
        "card-light": "0 10px 40px -10px rgba(13, 27, 52, 0.08)",
        "card-hover": "0 20px 50px -12px rgba(23, 78, 166, 0.15)",
        "blue-glow": "0 0 30px -5px rgba(23, 78, 166, 0.2)",
        "navbar-light": "0 4px 20px -2px rgba(13, 27, 52, 0.05)",
      },
      animation: {
        "scroll-line": "scrollLine 2s ease-in-out infinite",
        "float": "float 6s ease-in-out infinite",
      },
      keyframes: {
        scrollLine: {
          "0%": { transform: "scaleY(0)", transformOrigin: "top" },
          "50%": { transform: "scaleY(1)", transformOrigin: "top" },
          "51%": { transform: "scaleY(1)", transformOrigin: "bottom" },
          "100%": { transform: "scaleY(0)", transformOrigin: "bottom" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
