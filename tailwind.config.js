/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        finland: {
          50: '#eef5fb',
          100: '#d7e8f6',
          200: '#b3d3ee',
          300: '#7fb6e2',
          400: '#4a94d1',
          500: '#2578bb',
          600: '#175fa0',
          700: '#0f4d86',
          800: '#0b3d6b',
          900: '#082d4f',
          950: '#051d33',
        },
        snow: '#f7fafc',
        frost: '#e6eef5',
      },
      fontFamily: {
        sans: ['Inter', 'Segoe UI', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 2px rgba(8,45,79,0.06), 0 8px 24px -12px rgba(8,45,79,0.18)',
        lift: '0 2px 4px rgba(8,45,79,0.08), 0 18px 40px -18px rgba(8,45,79,0.28)',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(6px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'soft-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.35s ease-out both',
        'soft-in': 'soft-in 0.25s ease-out both',
      },
    },
  },
  plugins: [],
}
