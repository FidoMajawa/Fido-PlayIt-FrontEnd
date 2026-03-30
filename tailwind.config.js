/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        dark: '#121212',
        darker: '#000000',
        light: '#b3b3b3',
        primary: '#1DB954',
      }
    },
  },
  plugins: [],
}
