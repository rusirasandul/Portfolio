/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          950: '#0a0a0c',
          900: '#101014',
          850: '#15151a',
          800: '#1c1c22',
          700: '#272730',
        },
        accent: {
          DEFAULT: '#c9a96e',
          light: '#e2c792',
          dark: '#a8874c',
        },
        champagne: {
          DEFAULT: '#c9a96e',
          light: '#e5cfa3',
          muted: '#9e8250',
        },
        iris: '#c9a96e',
        sky: {
          glow: '#e2c792',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      boxShadow: {
        glow: '0 16px 40px -14px rgba(201, 169, 110, 0.28)',
        'glow-sm': '0 8px 24px -8px rgba(201, 169, 110, 0.22)',
        card: '0 18px 45px -20px rgba(0, 0, 0, 0.75)',
      },
      backgroundImage: {
        'grid-faint':
          "linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.03) 1px, transparent 1px)",
        'radial-fade':
          'radial-gradient(ellipse 80% 60% at 50% 0%, rgba(201,169,110,0.08), transparent 70%)',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        'float-slow': {
          '0%, 100%': { transform: 'translate(0px, 0px)' },
          '50%': { transform: 'translate(14px, -14px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '200% center' },
          '100%': { backgroundPosition: '-200% center' },
        },
      },
      animation: {
        float: 'float 7s ease-in-out infinite',
        'float-slow': 'float-slow 14s ease-in-out infinite',
        shimmer: 'shimmer 8s linear infinite',
      },
    },
  },
  plugins: [],
}
