/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        nexa: {
          black: '#050505',
          dark: '#111111',
          accent: '#9333ea', /* Strong purple */
          light: '#ffffff',
        }
      },
      animation: {
        float: 'float 4s ease-in-out infinite',
        glow: 'glow 2s ease-in-out infinite',
        'pulse-soft': 'pulse-soft 3s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        glow: {
          '0%, 100%': { boxShadow: '0 0 10px rgba(147, 51, 234, 0.4)' },
          '50%': { boxShadow: '0 0 25px rgba(147, 51, 234, 0.8)' },
        },
        'pulse-soft': {
          '0%, 100%': { opacity: '1', transform: 'scale(1)' },
          '50%': { opacity: '0.8', transform: 'scale(1.02)' },
        }
      }
    },
  },
  plugins: [],
}
