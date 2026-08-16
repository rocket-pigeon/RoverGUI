/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'background': '#1a202c', // This is your custom color. Change it to what you need!
        'button': '#e2e8f0',     // Example: A light gray. Change as needed.
      }
    },
  },
  plugins: [],
}