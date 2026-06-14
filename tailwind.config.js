/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: '1.25rem',
        sm: '1.5rem',
        lg: '2rem',
      },
      screens: {
        '2xl': '1200px',
      },
    },
    extend: {
      colors: {
        bg: 'hsl(var(--bg) / <alpha-value>)',
        surface: 'hsl(var(--surface) / <alpha-value>)',
        'surface-2': 'hsl(var(--surface-2) / <alpha-value>)',
        line: 'hsl(var(--line) / <alpha-value>)',
        ink: {
          DEFAULT: 'hsl(var(--ink) / <alpha-value>)',
          muted: 'hsl(var(--ink-muted) / <alpha-value>)',
          faint: 'hsl(var(--ink-faint) / <alpha-value>)',
        },
        brass: {
          DEFAULT: 'hsl(var(--brass) / <alpha-value>)',
          deep: 'hsl(var(--brass-deep) / <alpha-value>)',
        },
        accent: 'hsl(var(--accent) / <alpha-value>)',
      },
      fontFamily: {
        display: ['Oswald', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        tightest: '-0.04em',
        widee: '0.18em',
        widest: '0.25em',
      },
      maxWidth: {
        prose: '68ch',
      },
      // Custom low-opacity steps used for hairline borders/dividers
      opacity: {
        8: '0.08',
        12: '0.12',
      },
      borderColor: {
        DEFAULT: 'hsl(var(--line) / 0.6)',
      },
      boxShadow: {
        soft: '0 1px 0 0 hsl(var(--line) / 0.5), 0 18px 40px -24px rgba(0,0,0,0.7)',
        lift: '0 24px 60px -28px rgba(0,0,0,0.85)',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.6s cubic-bezier(0.22, 1, 0.36, 1) both',
      },
    },
  },
  plugins: [],
}
