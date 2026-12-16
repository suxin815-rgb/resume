/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ivory: {
          50: '#FDFBF7',
          100: '#F7F3EC',
          200: '#EDE6DA',
          300: '#DDD2C0',
        },
        ink: {
          900: '#1F1D1A',
          700: '#44403C',
          500: '#78716C',
          400: '#A8A29E',
        },
        terracotta: {
          DEFAULT: '#8C5A3C',
          light: '#B58463',
          soft: '#F4ECE4',
        },
        sage: {
          DEFAULT: '#4F6D5E',
          soft: '#ECF2EE',
        },
      },
      fontFamily: {
        serif: ['"Playfair Display"', '"Noto Serif SC"', 'Georgia', 'serif'],
        sans: ['"Inter"', '"Noto Sans SC"', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        mono: ['"JetBrains Mono"', '"Fira Code"', 'monospace'],
      },
    },
  },
  plugins: [],
}
