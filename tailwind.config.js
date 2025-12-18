/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        'handwriting': ['"Special Elite"', 'monospace'],
        'gothic': ['"Black Ops One"', 'cursive'],
        'title': ['"Cinzel"', 'serif'],
      },
      colors: {
        'death-black': '#0a0a0a',
        'paper': '#f0e6d2',
      }
    },
  },
  plugins: [],
}
