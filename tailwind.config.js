/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        gold:     { DEFAULT: '#C8922A', light: '#F0B84A', pale: '#FFF4E6' },
        dark:     { DEFAULT: '#1A1A2E', deep: '#0F0F1E' },
        cream:    '#FAF7F0',
      },
      fontFamily: {
        sans:    ['"DM Sans"', 'sans-serif'],
        display: ['"Playfair Display"', 'serif'],
      },
    }
  },
  plugins: []
}
