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
          emerald: "#10B981",
          emeraldLight: "#34D399",
          emeraldDark: "#059669",
          income: "#22C55E",
          expense: "#F87171",
          warning: "#FBBF24",
          dark: "#0B0F19",
          secondaryDark: "#111827",
          card: "#151D2B",
          light: "#F8FAFC",
          lightBorder: "#E2E8F0",
        },
      },
      fontFamily: {
        sans: ["Poppins", "sans-serif"],
      },
      boxShadow: {
        bento: "0 1px 2px rgba(15, 23, 42, 0.04), 0 8px 24px rgba(15, 23, 42, 0.04)",
        "bento-dark": "0 1px 0 rgba(255, 255, 255, 0.04) inset, 0 12px 32px rgba(0, 0, 0, 0.28)",
        "emerald-subtle": "0 8px 24px rgba(16, 185, 129, 0.18)",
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
