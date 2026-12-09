/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          50: '#f0f4fa',
          100: '#dce5f2',
          200: '#b9cbe5',
          300: '#8da9d4',
          400: '#5c82bf',
          500: '#3963a8',
          600: '#284b89',
          700: '#1f3b6e',
          800: '#172c54',
          900: '#0f1d3a',
          950: '#091226',
        },
        brand: {
          50: '#eff6ff',
          100: '#dbeafe',
          200: '#bfdbfe',
          300: '#93c5fd',
          400: '#60a5fa',
          500: '#3b82f6',
          600: '#2563eb',
          700: '#1d4ed8',
          800: '#1e40af',
          900: '#1e3a8a',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 3px 0 rgba(15, 29, 58, 0.06), 0 1px 2px -1px rgba(15, 29, 58, 0.06)',
        elevated: '0 10px 25px -5px rgba(15, 29, 58, 0.08), 0 8px 10px -6px rgba(15, 29, 58, 0.04)',
      },
    },
  },
  plugins: [],
};
