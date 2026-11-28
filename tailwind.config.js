/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        plum: {
          950: "#170a22",
          900: "#241031",
          800: "#3a1c4e",
          700: "#4a2a63",
        },
        lavender: {
          200: "#e9d5ff",
          300: "#d8b4fe",
          400: "#c084fc",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "-apple-system", "Segoe UI", "Roboto", "sans-serif"],
      },
    },
  },
  plugins: [],
};
