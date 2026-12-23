/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Source Sans 3"', 'system-ui', 'sans-serif'],
        display: ['"Bricolage Grotesque"', 'system-ui', 'sans-serif'],
      },
      colors: {
        ink: 'var(--ink)',
        paper: 'var(--paper)',
        mist: 'var(--mist)',
        gray: 'var(--gray)',
        line: 'var(--line)',
        amber: 'var(--amber)',
        'dark-surface': 'var(--dark-surface)',
        'dark-ink': 'var(--dark-ink)',
        'dark-muted': 'var(--dark-muted)',
        'dark-subtle': 'var(--dark-subtle)',
        'dark-border': 'var(--dark-border)',
        'dark-rule': 'var(--dark-rule)',
        'dark-stream': 'var(--dark-stream)',
      },
    },
  },
  plugins: [],
};
