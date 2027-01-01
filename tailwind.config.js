/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    './index.html',
    './*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './pages/**/*.{ts,tsx}',
    './context/**/*.{ts,tsx}',
    './data/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: '#d96b43', // Terracota cálido
        secondary: '#78716c', // Stone 500
        accent: '#f43f5e', // Rose 500
        background: '#fafaf9', // Stone 50
        surface: '#ffffff',
        stone: {
          850: '#1f1c1a',
        },
        teal: {
          50: '#fdf6f3',
          100: '#fbeae3',
          200: '#f6d3c5',
          300: '#eeb39c',
          400: '#e48a68',
          500: '#d96b43',
          600: '#c2542e',
          700: '#a14223',
          800: '#853821',
          900: '#6e311f',
          950: '#3b160c',
        },
      },
      fontFamily: {
        sans: ['"Google Sans"', 'sans-serif'],
        serif: ['Montserrat', 'sans-serif'],
        heading: ['Montserrat', 'sans-serif'],
        brand: ['Montserrat', 'sans-serif'],
      },
      boxShadow: {
        xs: '0 1px 2px 0 rgb(0 0 0 / 0.05)',
      },
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [],
};
