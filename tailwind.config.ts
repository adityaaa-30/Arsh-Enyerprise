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
        // New Arsh Enterprise Palette
        navy: "#07111F",
        charcoal: "#15171A",
        blue: {
          brand: "#174EA6",
          light: "#2563EB",
          pale: "#EFF6FF",
        },
        green: {
          brand: "#62C554",
          dark: "#3D8B37",
          pale: "#F0FBF0",
        },
        offwhite: "#F5F5F0",
        softgrey: "#E9EAEC",
        darktext: "#0D1117",
        // Legacy aliases kept for admin panel
        brand: {
          dark: "#07111F",
          card: "#131B2E",
          cardBorder: "#1E2D4A",
          green: "#62C554",
          greenHover: "#3D8B37",
          greenLight: "#F0FBF0",
          greenDark: "#3D8B37",
          blue: "#174EA6",
          blueDark: "#0284C7",
          navy: "#07111F",
          slate: "#64748B",
        },
      },
      fontFamily: {
        display: ["Space Grotesk", "system-ui", "sans-serif"],
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      fontSize: {
        "display-2xl": ["clamp(3.5rem, 8vw, 8rem)", { lineHeight: "0.95", letterSpacing: "-0.03em" }],
        "display-xl": ["clamp(2.5rem, 6vw, 6rem)", { lineHeight: "1", letterSpacing: "-0.025em" }],
        "display-lg": ["clamp(2rem, 4vw, 4rem)", { lineHeight: "1.05", letterSpacing: "-0.02em" }],
        "display-md": ["clamp(1.5rem, 3vw, 2.75rem)", { lineHeight: "1.1", letterSpacing: "-0.015em" }],
      },
      boxShadow: {
        "card-hover": "0 20px 60px -15px rgba(0, 0, 0, 0.15)",
        "blue-glow": "0 0 30px -8px rgba(23, 78, 166, 0.4)",
        "green-glow": "0 0 20px -5px rgba(98, 197, 84, 0.3)",
        // Legacy
        glow: "0 0 25px -5px rgba(98, 197, 84, 0.25)",
        glowBlue: "0 0 25px -5px rgba(23, 78, 166, 0.3)",
        card: "0 10px 30px -10px rgba(0, 0, 0, 0.5)",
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
          "50%": { transform: "translateY(-12px)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
