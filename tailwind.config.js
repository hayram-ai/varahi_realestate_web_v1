/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#f1f2ff',
          100: '#e3e5ff',
          200: '#c9ccff',
          300: '#a6aafa',
          400: '#7c81e8',
          500: '#555bd0',
          600: '#3c42ad',
          700: '#30358e',
          800: '#292d72',
          900: '#25285d',
        },
        accent: {
          50: '#fff1f1',
          100: '#ffe0e0',
          200: '#ffc7c7',
          300: '#ffa0a0',
          400: '#fb6c6c',
          500: '#ef3c3c',
          600: '#dc2626',
          700: '#b91c1c',
          800: '#991b1b',
          900: '#7f1d1d',
        },
        ink: {
          50: '#f4f5fb',
          100: '#e8eaf4',
          200: '#d1d5e7',
          300: '#aeb4d0',
          400: '#828bad',
          500: '#626b91',
          600: '#4d5578',
          700: '#3d4461',
          800: '#303650',
          900: '#242941',
          950: '#171b30',
        },
      },
      spacing: {
        18: '4.5rem',
      },
    },
  },
  plugins: [],
};
