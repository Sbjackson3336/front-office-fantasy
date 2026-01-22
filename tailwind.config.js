/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        midnight: "#0b132b",
        steel: "#1c2541",
        charcoal: "#3a506b",
        lightGray: "#b0c4de",
        softBlack: "#1a1a1a",
        primary: "#3a9ad9", // 👈 this line fixes your current error
      },
    },
  },
  plugins: [],
};
