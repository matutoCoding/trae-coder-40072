/** @type {import('tailwindcss').Config} */

export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    container: {
      center: true,
    },
    extend: {
      colors: {
        steel: {
          50: '#f5f6f7',
          100: '#e4e6e9',
          200: '#c9cdd3',
          300: '#a3aab5',
          400: '#77818f',
          500: '#5b6777',
          600: '#4d5767',
          700: '#424c5a',
          800: '#39404c',
          900: '#2a303b',
          950: '#1a1d23',
        },
        flame: {
          50: '#fff7ed',
          100: '#ffedd5',
          200: '#fed7aa',
          300: '#fdba74',
          400: '#fb923c',
          500: '#f97316',
          600: '#ea580c',
          700: '#c2410c',
          800: '#9a3412',
          900: '#7c2d12',
          950: '#431407',
        },
        coke: {
          50: '#fdf8f0',
          100: '#f5e6d0',
          200: '#e8c99a',
          300: '#d4a66a',
          400: '#b8864a',
          500: '#92400e',
          600: '#7a3509',
          700: '#632b08',
          800: '#4d2207',
          900: '#3a1a05',
          950: '#200f03',
        },
      },
      fontFamily: {
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
        sans: ['Noto Sans SC', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
