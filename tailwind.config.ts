import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        space: {
          50: "#f4f6fb",
          100: "#e3e7f0",
          200: "#c8cfdf",
          300: "#a4afc6",
          400: "#7c89ad",
          500: "#5e6b8f",
          600: "#4a5676",
          700: "#3c455f",
          800: "#2b3247",
          900: "#1a1f2e",
          950: "#05060a"
        },
        surface: "rgba(15, 23, 42, 0.55)",
        muted: "#8b9bb4",
        neon: {
          cyan: "#22d3ee",
          violet: "#a78bfa",
          magenta: "#e879f9"
        }
      },
      fontFamily: {
        sans: ["var(--font-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"]
      },
      boxShadow: {
        "neon-cyan": "0 0 20px rgba(34, 211, 238, 0.45), 0 0 60px rgba(34, 211, 238, 0.15)",
        "neon-violet": "0 0 20px rgba(167, 139, 250, 0.45), 0 0 60px rgba(167, 139, 250, 0.15)"
      },
      backgroundImage: {
        "grid-radial":
          "radial-gradient(ellipse 80% 50% at 50% 0%, rgba(34, 211, 238, 0.12), transparent 50%), radial-gradient(ellipse 60% 40% at 100% 100%, rgba(167, 139, 250, 0.1), transparent 45%)"
      },
      container: {
        center: true,
        padding: "1rem",
        screens: {
          "2xl": "1280px"
        }
      },
      keyframes: {
        "hero-pulsar": {
          "0%, 100%": { opacity: "0.35", transform: "scale(0.9)" },
          "50%": { opacity: "1", transform: "scale(1)" }
        },
        "hero-orbit-drift": {
          from: { transform: "rotate(0deg)" },
          to: { transform: "rotate(360deg)" }
        }
      },
      animation: {
        "hero-pulsar": "hero-pulsar 2.2s ease-in-out infinite",
        "hero-orbit": "hero-orbit-drift 14s linear infinite"
      }
    }
  },
  plugins: []
};

export default config;
