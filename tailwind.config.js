/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Cormorant Garamond"', 'serif'],
      },
      colors: {
        brand: {
          charcoal: '#1a1a1a',
          gray: '#555555',
          red: '#cf0a2c'
        }
      }
    },
  },
  plugins: [],
}
