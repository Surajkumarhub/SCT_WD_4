/** @type {import('tailwindcss').Config} */
import defaultTheme from 'tailwindcss/defaultTheme'; 

export default {
  // This part is the key. It tells Tailwind to look in ALL relevant files.
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}", 
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', ...defaultTheme.fontFamily.sans],
      },
      colors: {
        darkBg: '#1a1d29',
        darkCard: '#272a38',
        lightCard: '#f0f3f8',
        accentBlue: '#5e81f4',
        accentBlueHover: '#4a6edb',
        mediumPriority: '#ffe0b2',
        mediumPriorityText: '#fb8c00',
        overdueRed: '#ef5350',
        overdueBg: '#fbe9e7'
      }
    },
  },
  plugins: [],
}