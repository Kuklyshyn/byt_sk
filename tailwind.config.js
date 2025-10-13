/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./components/**/*.{js,vue,ts}",
    "./layouts/**/*.vue",
    "./pages/**/*.vue",
    "./plugins/**/*.{js,ts}",
    "./app.vue",
    "./error.vue",
  ],
  theme: {
    extend: {
      colors: {
        // OLX Brand Colors
        "primary-teal": "#002f34",
        "primary-orange": "#ff6b35",
        "light-gray": "#f7f8f9",
        "medium-gray": "#7f8b8d",
        "dark-gray": "#2c3e50",
        "success-green": "#27ae60",
        "error-red": "#e74c3c",

        // Extend default colors with OLX palette
        teal: {
          900: "#002f34",
        },
        orange: {
          500: "#ff6b35",
          600: "#e55a2b",
        },
      },
      fontFamily: {
        sans: [
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "Roboto",
          "Helvetica Neue",
          "Arial",
          "sans-serif",
        ],
      },
      fontSize: {
        price: ["1.25rem", { lineHeight: "1.75rem", fontWeight: "700" }],
      },
      spacing: {
        18: "4.5rem",
        88: "22rem",
      },
      screens: {
        xs: "475px",
      },
      minHeight: {
        touch: "44px",
      },
      minWidth: {
        touch: "44px",
      },
      boxShadow: {
        card: "0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)",
        "card-hover":
          "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)",
      },
    },
  },
  plugins: [],
};
