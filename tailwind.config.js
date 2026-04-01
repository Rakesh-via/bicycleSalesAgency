/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        brand: {
          50: '#fff4e8',
          100: '#ffe4c7',
          200: '#ffd09a',
          500: '#f28c28',
          600: '#d87416',
          700: '#b85d10',
        },
        accent: {
          100: '#d8f3ef',
          500: '#1f9d8b',
          600: '#167f71',
          700: '#10665b',
        },
        sand: {
          50: '#fffaf5',
          100: '#f8efe3',
          200: '#f1dfc8',
        },
        ink: {
          500: '#5f6470',
          600: '#4a4f5a',
          900: '#171c24',
        },
      },
    },
  },
  plugins: [],
}
