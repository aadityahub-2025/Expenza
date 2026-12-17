/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        brand: {
          indigo: "#6366f1",
          indigoDark: "#4f46e5",
          purple: "#8b5cf6",
          violet: "#a855f7",
          emerald: "#10b981",
          rose: "#f43f5e",
          pink: "#ec4899",
          amber: "#f59e0b",
          navy: "#070b1a",
          dark: "#090d20",
          card: "#141634",
        },
      },
      fontFamily: {
        sans: ["Poppins", "sans-serif"],
      },
      boxShadow: {
        glass: "0 20px 50px rgba(4, 6, 22, 0.42)",
        "glow-violet": "0 0 36px rgba(139, 92, 246, 0.32)",
        "glow-emerald": "0 0 28px rgba(16, 185, 129, 0.22)",
        "glow-pink": "0 0 28px rgba(236, 72, 153, 0.22)",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0", transform: "translateY(10px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};
