/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'feb': {
          50: '#f7f5f0',
          100: '#ede6d6',
          200: '#dccbad',
          300: '#c7aa7a',
          400: '#b89058',
          500: '#a87b4a',
          600: '#8e633e',
          700: '#734d34',
          800: '#5f4030',
          900: '#4f372d',
          950: '#2d1c16',
        },
        'militar': {
          50: '#f4f5f0',
          100: '#e6e8db',
          200: '#cfd3ba',
          300: '#b0b892',
          400: '#929e6f',
          500: '#758354',
          600: '#5b6740',
          700: '#475034',
          800: '#3a412d',
          900: '#2d3324',
          950: '#171b11',
        },
        'dourado': {
          50: '#fdfaed',
          100: '#f9f0cc',
          200: '#f3df95',
          300: '#ecca5d',
          400: '#e6b836',
          500: '#d69b20',
          600: '#b87a19',
          700: '#935918',
          800: '#7a471b',
          900: '#683c1c',
          950: '#3c1f0c',
        },
        'pergaminho': '#faf6f0',
        'arquivo': '#f5f0e8',
      },
      fontFamily: {
        'display': ['"Playfair Display"', 'Georgia', 'serif'],
        'body': ['"Inter"', 'system-ui', 'sans-serif'],
        'mono': ['"JetBrains Mono"', 'monospace'],
      },
      backgroundImage: {
        'papel-texture': "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23d4c5a9' fill-opacity='0.08'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")",
      },
      animation: {
        'fade-in': 'fadeIn 1.2s ease-out forwards',
        'slide-up': 'slideUp 0.8s ease-out forwards',
        'slow-zoom': 'slowZoom 20s ease-in-out infinite alternate',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(40px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slowZoom: {
          '0%': { transform: 'scale(1)' },
          '100%': { transform: 'scale(1.05)' },
        },
      },
    },
  },
  plugins: [],
}