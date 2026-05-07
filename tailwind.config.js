/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // These match the Dr Pepper brand exactly
        'pepper-red': '#711F25',
        'pepper-dark': '#4D1419',
        'pepper-gold': '#F2C75C',
      },
      animation: {
        // This links to the marquee code in your index.css
        'marquee': 'marquee 30s linear infinite',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
    },
  },
  plugins: [],
}