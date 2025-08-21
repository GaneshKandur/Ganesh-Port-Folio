/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        brandNavy: "#0f172a",
        pillBlue: "#e0edff",
        pillViolet: "#efe6ff",
        pillGreen: "#e7f8ef",
        pillRose: "#ffe7ef"
      },
      boxShadow: { card: "0 10px 22px -10px rgba(15, 23, 42, 0.20)" },
      borderRadius: { pill: "999px" }
    },
  },
  plugins: [require('@tailwindcss/typography')],
}
