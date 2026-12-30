import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: ["./src/**/*.{ts,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        bg: {
          DEFAULT: "#F5F6FB",
          dark: "#05060F",
        },
        ink: {
          DEFAULT: "#0E1022",
          dark: "#E8EAF6",
        },
        accent: {
          DEFAULT: "#6D4AFF",
          dark: "#9D8CFF",
        },
        muted: {
          DEFAULT: "#4A4F66",
          dark: "#9AA0B8",
        },
        line: {
          DEFAULT: "#DCDFEA",
          dark: "#1C2035",
        },
        card: {
          DEFAULT: "#FFFFFF",
          dark: "#0C0E1C",
        },
        neon: {
          cyan: "#22D3EE",
          pink: "#F472B6",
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
