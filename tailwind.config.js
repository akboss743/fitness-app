/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        glass: 'rgba(255, 255, 255, 0.1)',
        clay: {
          50: '#faf9f7',
          100: '#f5f3f0',
          200: '#e8e4de',
          300: '#d4cdc3',
        },
        warmup: '#ff8c42',
        recovery: '#4a90d9',
        injury: '#e63946',
      },
      backdropBlur: {
        glass: '16px',
      },
      borderRadius: {
        clay: '20px',
      },
    },
  },
  plugins: [],
}
