/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Darkish-light palette driven by CSS variables for easy theming
        brand: {
          DEFAULT: 'var(--color-brand-500)',
          500: 'var(--color-brand-500)',
          600: 'var(--color-brand-600)',
          700: 'var(--color-brand-700)',
        },
        surface: 'var(--color-surface)',
        'muted-text': 'var(--color-muted)',
        'app-bg': 'var(--color-bg)'
      },
    },
  },
  plugins: [],
};
