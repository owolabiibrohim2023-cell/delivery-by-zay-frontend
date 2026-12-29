/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#0B0B0B', // primary black
        coal: '#171717', // secondary black
        paper: '#FFFFFF',
        mist: '#F7F5F0', // warm cream
        ghost: '#F1F1F1', // light grey
        brand: '#D6A52D', // gold
        'brand-light': '#E9BF55',
        'brand-deep': '#85600E',
        cream: '#F7F5F0',
      },
      fontFamily: {
        sans: ['Poppins', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['Poppins', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      boxShadow: {
        card: '0 1px 2px rgba(11,11,11,.06), 0 12px 32px -16px rgba(11,11,11,.18)',
        lift: '0 24px 48px -24px rgba(11,11,11,.35)',
      },
      maxWidth: {
        shell: '1400px',
      },
    },
  },
  plugins: [],
};
