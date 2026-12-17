/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{html,js,svelte,ts}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Editor chrome palette. The CV preview never uses these: it is
        // driven by cvStore colors so it always matches the printed output.
        // The neutral tokens are CSS variables (see app.css), so editor dark
        // mode swaps them in one place and components need no `dark:` classes.
        ink: 'var(--ink)',
        muted: 'var(--muted)',
        paper: 'var(--panel)',
        sand: 'var(--soft)',
        desk: 'var(--desk)',
        line: { DEFAULT: 'var(--line)', soft: 'var(--line)', strong: 'var(--line-strong)' },
        // brand = the indigo that marks selection and focus.
        brand: { DEFAULT: '#4338CA', dark: 'var(--brand-text)', light: '#A5B4FC', tint: 'var(--brand-tint)' },
        warn: 'var(--warn)',
        good: 'var(--good)',
        night: { DEFAULT: '#0F1113', panel: '#1A1D21', line: '#343840', text: '#EDEEEA', muted: '#A3A8B0' },
      },
      fontFamily: {
        'display': ['Plus Jakarta Sans', 'Inter', 'sans-serif'],
        'mono': ['ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
        'inter': ['Inter', 'sans-serif'],
        'roboto': ['Roboto', 'sans-serif'],
        'lato': ['Lato', 'sans-serif'],
        'poppins': ['Poppins', 'sans-serif'],
        'opensans': ['Open Sans', 'sans-serif']
      },
    },
  },
  plugins: [],
}
