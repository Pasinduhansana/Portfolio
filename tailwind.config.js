/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "system-ui", "-apple-system", "sans-serif"],
      },
      colors: {
        brand: {
          orange: "#f97316",
          dark: "#0c0a08",
          warm: "#1a1510",
        },
      },
    },
  },
  plugins: [],
};
