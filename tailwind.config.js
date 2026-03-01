/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        yellow: '#F5C518',
        black:  '#0A0A0A',
        iron:   '#141414',
        steel:  '#1E1E1E',
        smoke:  '#2A2A2A',
        chalk:  '#B0B0B0',
      },
      fontFamily: {
        display: ['"Bebas Neue"', 'Impact', 'sans-serif'],
        body:    ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
