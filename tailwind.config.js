/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        label: ['system-ui', 'Roboto', 'Arial', 'sans-serif'],
        body: ['system-ui', 'Roboto', 'Arial', 'sans-serif'],
        sans: ['"Playfair Display"', 'serif'],
      },
      colors: {
        brand: {
          900: '#110A0D',
          800: '#190308',
          700: '#390A1A',
          600: '#3F2A32',
          500: '#4C343E',
          400: '#583F4A',
          300: '#651A39',
          charcoal: '#1a1a1a',
          gray: '#555555',
          red: '#cf0a2c',
        },
        accent: {
          red: '#F73B3B',
          orange: '#FF5340',
          purple: '#8787E0',
        },
        surface: {
          100: '#FFFFFF',
          200: '#FFFAFC',
          300: '#FFF8F4',
          400: '#FFF7FA',
          500: '#FFE8DB',
          600: '#F1EAED',
        },
        text: {
          primary: '#1A1A1A',
          secondary: '#26171D',
          muted: '#3F2A32',
          subtle: '#987C87',
          'on-dark': '#FFF7FA',
          white: '#FFFFFF',
        },
      },
      maxWidth: {
        container: '1000px',
      },
      spacing: {
        'section-top': '88px',
        'section-bottom': '104px',
      },
    },
  },
  plugins: [],
}
