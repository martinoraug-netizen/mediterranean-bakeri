import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: "1.25rem",
        sm: "1.5rem",
        lg: "2rem",
      },
      screens: {
        "2xl": "1280px",
      },
    },
    extend: {
      colors: {
        cream: {
          50: "#FBF7F1",
          100: "#F6EFE3",
          200: "#EFE2CC",
          300: "#E4D0AE",
        },
        sand: {
          50: "#F9F4EC",
          100: "#F2E9D8",
          200: "#E6D4B1",
          300: "#D9BD8A",
        },
        olive: {
          50: "#F1F3EA",
          100: "#DDE2C9",
          200: "#B8C293",
          300: "#8E9C5F",
          400: "#6E7C44",
          500: "#566332",
          600: "#414C24",
          700: "#2F3819",
        },
        terracotta: {
          50: "#FBEFE8",
          100: "#F5D9C8",
          200: "#E7AE92",
          300: "#D88564",
          400: "#C66744",
          500: "#B25234",
          600: "#923F26",
          700: "#6E2E1B",
        },
        cocoa: {
          50: "#F5EFE9",
          100: "#E7D8C9",
          200: "#C7A98E",
          300: "#9C7A5C",
          400: "#74553E",
          500: "#553D2A",
          600: "#3D2B1D",
          700: "#291C13",
          800: "#1B1209",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-fraunces)", "Georgia", "serif"],
      },
      borderRadius: {
        "4xl": "2rem",
      },
      boxShadow: {
        soft: "0 10px 40px -10px rgba(85, 61, 42, 0.18)",
        glow: "0 20px 60px -15px rgba(178, 82, 52, 0.35)",
      },
      backgroundImage: {
        "grain":
          "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.5'/%3E%3C/svg%3E\")",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.8s ease-out forwards",
        marquee: "marquee 40s linear infinite",
        shimmer: "shimmer 3s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
