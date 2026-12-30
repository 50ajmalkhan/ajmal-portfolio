import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: ["./src/**/*.{ts,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        bg: {
          DEFAULT: "#030508",
          dark: "#030508",
        },
        ink: {
          DEFAULT: "#E6FBFF",
          dark: "#E6FBFF",
        },
        accent: {
          DEFAULT: "#00E5FF",
          dark: "#00E5FF",
        },
        muted: {
          DEFAULT: "#8AA4B0",
          dark: "#8AA4B0",
        },
        line: {
          DEFAULT: "#12303B",
          dark: "#12303B",
        },
        card: {
          DEFAULT: "#07111A",
          dark: "#07111A",
        },
        neon: {
          cyan: "#00E5FF",
          mint: "#7CFFB2",
          pink: "#FF3D71",
          violet: "#8B7CFF",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["var(--font-grotesk)", "var(--font-inter)", "sans-serif"],
        mono: ["var(--font-jetbrains)", "ui-monospace", "monospace"],
      },
      maxWidth: {
        content: "72rem",
      },
      animation: {
        "fade-in": "fadeIn 0.6s ease-out",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0", transform: "translateY(8px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
