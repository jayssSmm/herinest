/** @type {import('tailwindcss').Config} */

// Colours that change between light and dark are defined as CSS variables
// (RGB triplets) in src/index.css and referenced here, so existing utilities
// like `text-navy` or `bg-skyfill` adapt automatically. The <alpha-value>
// placeholder keeps opacity modifiers (e.g. `bg-card/95`) working.
const v = (name) => `rgb(var(--${name}) / <alpha-value>)`

module.exports = {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  darkMode: "class",
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "sans-serif"],
      },
      colors: {
        page: v("page"),
        card: v("card"),
        logo: v("logo"),
        link: {
          DEFAULT: v("link"),
          hover: v("link-hover"),
        },
        navy: {
          DEFAULT: v("navy"),
          dark: "#16204A",
          text: "#111827",
        },
        orange: {
          DEFAULT: "#F5821F",
          light: v("orange-light"),
        },
        brand: {
          blue: "#2563EB",
          "blue-hover": "#1D4ED8",
        },
        success: {
          DEFAULT: "#16A34A",
          light: v("success-light"),
          text: v("success-text"),
        },
        star: "#F59E0B",
        muted: v("muted"),
        body: v("body"),
        surface: {
          hero: v("surface-hero"),
          light: v("surface-light"),
          banner: v("surface-banner"),
        },
        border: {
          light: v("border-light"),
        },
        purple: {
          DEFAULT: v("purple"),
          light: v("purple-light"),
        },
        pink: {
          DEFAULT: v("pink"),
          light: v("pink-light"),
        },
        skyfill: {
          DEFAULT: v("skyfill"),
          hover: v("skyfill-hover"),
        },
      },
      borderRadius: {
        xl2: "16px",
        card: "20px",
      },
      boxShadow: {
        card: "var(--shadow-card)",
        "card-hover": "var(--shadow-card-hover)",
      },
    },
  },
  plugins: [],
}
