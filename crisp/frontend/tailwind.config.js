/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}"
  ],
  theme: {
    extend: {
      colors: {
        'accent': '#D3FD50',
        'accent-dark': '#B8E040',
        'dark-bg': '#000000',
        'card-bg': '#0a0a0a',
        'glass': 'rgba(10, 10, 10, 0.6)',
      },
      fontFamily: {
        'lausanne': ['Lausanne', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        'shower': ['Shower', 'serif'],
      },
      fontSize: {
        'hero': ['6rem', { lineHeight: '1', letterSpacing: '-0.02em' }],
        'display': ['4.5rem', { lineHeight: '1.1', letterSpacing: '-0.02em' }],
      },
      backdropBlur: {
        'xs': '2px',
      }
    }
  },
  plugins: []
}
