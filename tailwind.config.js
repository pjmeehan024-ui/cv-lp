/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts}'],
  theme: {
    extend: {
      colors: {
        'bg-primary': '#09090b',
        'bg-secondary': '#141416',
        'text-primary': '#fafafa',
        'text-secondary': '#71717a',
        accent: '#3b82f6',
        'accent-hover': '#60a5fa',
      },
      fontFamily: {
        display: ['"Clash Display"', 'sans-serif'],
        body: ['"IBM Plex Sans"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
    },
  },
  plugins: [],
}
