/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#eff6ff',
          100: '#dbeafe',
          200: '#bfdbfe',
          300: '#93c5fd',
          400: '#60a5fa',
          500: '#3b82f6',
          600: '#1e40af',
          700: '#1e3a8a',
          800: '#172554',
          900: '#0f172a',
        },
        gold: {
          50: '#fdfbf7',
          100: '#f9f3e3',
          200: '#f0e4c3',
          300: '#e5d19e',
          400: '#d4b978',
          500: '#c4a457',
          600: '#a88a3d',
          700: '#8a6d32',
          800: '#6f562b',
          900: '#5c4726',
        },
        navy: {
          50: '#f4f7fb',
          100: '#e6edf5',
          200: '#cedcea',
          300: '#a8c4db',
          400: '#7aa5c6',
          500: '#5488b3',
          600: '#3f709a',
          700: '#365c81',
          800: '#2e4b6b',
          900: '#1a2d4d',
          950: '#0d1a2d',
        },
      },
      fontFamily: {
        serif: ['Playfair Display', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
