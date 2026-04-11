/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          navy: "#0f3557",
          "navy-deep": "#0a2844",
          sky: "#1cb0e7",
          "sky-dark": "#0f9ad1",
          "sky-soft": "#e0f4fc",
          mist: "#f1f5f9",
          line: "#e2e8f0",
          "cool-gray": "#94a3b8",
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
        "hero-mesh":
          "radial-gradient(circle at 18% 22%, rgba(28,176,231,0.14) 0%, transparent 42%), radial-gradient(circle at 82% 18%, rgba(15,53,87,0.08) 0%, transparent 40%), radial-gradient(circle at 50% 100%, rgba(148,163,184,0.12) 0%, transparent 45%)",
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
          "0%, 100%": { opacity: "0.5" },
          "50%": { opacity: "1" },
        },
      },
    },
  },
  plugins: [],
};
