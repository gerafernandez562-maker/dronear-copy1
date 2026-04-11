/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        night: {
          950: "#05080f",
          900: "#0a0f1a",
          850: "#0d1424",
          800: "#111b2e",
          700: "#1a2740",
        },
        accent: {
          blue: "#2d7ff9",
          cyan: "#22d3ee",
          green: "#34d399",
          mint: "#6ee7b7",
        },
      },
      fontFamily: {
        sans: [
          "DM Sans",
          "system-ui",
          "-apple-system",
          "Segoe UI",
          "Roboto",
          "sans-serif",
        ],
        display: [
          "Outfit",
          "DM Sans",
          "system-ui",
          "sans-serif",
        ],
      },
      backgroundImage: {
        "grid-fade":
          "linear-gradient(to bottom, rgba(5,8,15,0.2), rgba(5,8,15,0.95)), radial-gradient(ellipse 80% 50% at 50% -20%, rgba(45,127,249,0.25), transparent)",
        "hero-mesh":
          "radial-gradient(circle at 20% 30%, rgba(45,127,249,0.15) 0%, transparent 45%), radial-gradient(circle at 80% 20%, rgba(52,211,153,0.12) 0%, transparent 40%), radial-gradient(circle at 50% 80%, rgba(34,211,238,0.08) 0%, transparent 50%)",
      },
      animation: {
        "float-slow": "float 8s ease-in-out infinite",
        "pulse-soft": "pulseSoft 4s ease-in-out infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-12px)" },
        },
        pulseSoft: {
          "0%, 100%": { opacity: "0.4" },
          "50%": { opacity: "0.8" },
        },
      },
    },
  },
  plugins: [],
};
