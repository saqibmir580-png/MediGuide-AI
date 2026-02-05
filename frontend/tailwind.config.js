/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#0EA5E9', // Sky 500
          dark: '#0284C7', // Sky 600
        },
        secondary: {
          DEFAULT: '#10B981', // Emerald 500
        },
        dark: {
          DEFAULT: '#0F172A', // Slate 900
          card: '#1E293B', // Slate 800
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
