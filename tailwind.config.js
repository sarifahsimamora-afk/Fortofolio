/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#2c67ed',
          50: '#edf4ff',
          100: '#dbe7fe',
          200: '#bed3fe',
          300: '#91b8fd',
          400: '#5d92fa',
          500: '#2c67ed',
          600: '#1d48e0',
          700: '#1836cb',
          800: '#192ea4',
          900: '#192a81',
          950: '#101b4f',
        },
        space: {
          void: '#010409',
          deep: '#030712',
          dark: '#060b1b',
          card: 'rgba(9, 16, 36, 0.75)',
          surface: '#0b1329',
          border: 'rgba(44, 103, 237, 0.22)',
          accent: '#38bdf8',
        }
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
      boxShadow: {
        'glow-sm': '0 0 12px rgba(44, 103, 237, 0.4)',
        'glow-md': '0 0 25px rgba(44, 103, 237, 0.55)',
        'glow-lg': '0 0 45px rgba(44, 103, 237, 0.7)',
        'glow-cyan': '0 0 25px rgba(56, 189, 248, 0.5)',
        'glow-inner': 'inset 0 0 15px rgba(44, 103, 237, 0.3)',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'float-delayed': 'float 6s ease-in-out 3s infinite',
        'pulse-glow': 'pulseGlow 3s ease-in-out infinite',
        'spin-slow': 'spin 20s linear infinite',
        'spin-reverse': 'spinReverse 25s linear infinite',
        'meteor': 'meteor 5s linear infinite',
        'shimmer': 'shimmer 2.5s infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-15px)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.4', transform: 'scale(1)' },
          '50%': { opacity: '0.8', transform: 'scale(1.05)' },
        },
        spinReverse: {
          '0%': { transform: 'rotate(360deg)' },
          '100%': { transform: 'rotate(0deg)' },
        },
        shimmer: {
          '100%': { transform: 'translateX(100%)' },
        },
        meteor: {
          '0%': { transform: 'rotate(215deg) translateX(0)', opacity: '1' },
          '70%': { opacity: '1' },
          '100%': { transform: 'rotate(215deg) translateX(-800px)', opacity: '0' },
        }
      }
    },
  },
  plugins: [],
}
