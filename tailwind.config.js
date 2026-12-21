/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        primary: { DEFAULT: '#00d4ff', 500: '#00d4ff', 400: '#38e8ff', 600: '#0ea5e9' },
        dark: { DEFAULT: '#050d1a', 50: '#0a1628', 100: '#0d1f38' },
      },
      animation: {
        spin: 'spin 8s linear infinite',
      },
    },
  },
  plugins: [],
};
