/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#050505', // The deep pitch black
        surface: '#111111',    // Slightly lighter for cards/sections
        primary: '#ffffff',
        accent: '#333333'      // For borders and subtle lines
      },
      fontFamily: {
        // Sazabi relies heavily on a clean, geometric sans-serif
        sans: ['Inter', 'system-ui', 'sans-serif'], 
      }
    },
  },
  plugins: [],
}