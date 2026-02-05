/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#4A90E2',
        success: '#7ED321',
        warning: '#F5A623',
        danger: '#D0021B',
        text: {
          primary: '#2C3E50',
          secondary: '#7F8C8D',
        },
        accent: {
          blue: '#E8F4FD',
          orange: '#FFF4E6',
          ice: '#F0F9FF',
        },
      },
    },
  },
  plugins: [],
}
