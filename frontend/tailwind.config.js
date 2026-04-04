/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#0b0f17',
        surface: '#111827',
        'surface-2': '#151d2a',
        primary: '#8b5cf6',
        secondary: '#3b82f6',
        'text-1': '#ffffff',
        'text-2': '#9ca3af',
        'text-muted': '#6b7280',
        border: 'rgba(255, 255, 255, 0.06)'
      },
      fontFamily: {
        inter: ['Inter', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.25s ease-out forwards',
        'hover-lift': 'hoverLift 0.25s forwards',
        'typing': 'typing 1s infinite',
        'ring-draw': 'ringDraw 1.5s ease-out forwards',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        hoverLift: {
          '100%': { transform: 'translateY(-4px)', borderColor: 'rgba(255,255,255,0.1)' }
        },
        typing: {
          '0%, 100%': { opacity: '0.3' },
          '50%': { opacity: '1' }
        },
        ringDraw: {
          '0%': { strokeDashoffset: '283' },
          '100%': { strokeDashoffset: 'var(--target-offset)' },
        }
      },
    },
  },
  plugins: [],
}
