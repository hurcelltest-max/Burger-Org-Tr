/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          primary: '#E11D48', // Rose 600 - Burger Red
          secondary: '#FB923C', // Orange 400 - Bun Orange
          accent: '#18181B', // Zinc 900 - Charcoal
          gold: '#FACC15', // Yellow 400 - Cheese
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Outfit', 'sans-serif'],
      },
      backgroundImage: {
        'burger-pattern': "url('/burger-pattern.svg')",
      }
    },
  },
  plugins: [],
}
