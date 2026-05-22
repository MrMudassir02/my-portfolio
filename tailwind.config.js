/** @type {import('tailwindcss').Config} */
export default {
  // Use 'class' strategy so our html.light / html.dark tokens work
  darkMode: "class",
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        darkBg: "#0d0d0d",
        accent: "var(--accent)",
        accentHover: "var(--accent-hover)",
      },
      fontFamily: {
        sans: ["Poppins", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};