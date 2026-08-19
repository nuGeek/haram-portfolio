/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: 'rgb(var(--color-bg-rgb) / <alpha-value>)',
          light: 'rgb(var(--color-surface-rgb) / <alpha-value>)',
          lighter: 'rgb(var(--color-surface-alt-rgb) / <alpha-value>)',
        },
        slate: {
          DEFAULT: 'var(--color-text-muted)',
          light: 'var(--color-text-light)',
          lightest: 'var(--color-text-lightest)',
        },
        green: {
          DEFAULT: 'rgb(var(--color-accent-rgb) / <alpha-value>)',
          tint: 'var(--color-accent-tint)',
        },
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['Calibre', 'Inter', 'ui-sans-serif', 'sans-serif'],
      },
      maxWidth: {
        layout: '80rem',
        content: '48rem',
        prose: '42rem',
      },
      spacing: {
        gutter: 'clamp(1.5rem, 6vw, 5rem)',
        'gutter-lg': 'clamp(2.5rem, 10vw, 8rem)',
      },
      boxShadow: {
        card: '0 10px 30px -15px var(--color-shadow)',
        elevated: '0 20px 40px -20px var(--color-shadow-elevated)',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-out forwards',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
};
