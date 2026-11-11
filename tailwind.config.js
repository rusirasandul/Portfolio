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
          950: '#05070d',
          900: '#090c15',
          850: '#0e1320',
          800: '#131a2b',
          700: '#1b2438',
        },
        /* Iron Man Hot-Rod Crimson & Gold + Arc Reactor Cyan */
        accent: {
          DEFAULT: '#e11d2f',
          light: '#fbbf24',
          dark: '#991b1b',
        },
        stark: {
          red: '#e11d2f',
          crimson: '#b91c1c',
          gold: '#fbbf24',
          amber: '#f59e0b',
          arc: '#00f0ff',
          cyan: '#38bdf8',
        },
        iris: '#f59e0b',
        sky: {
          glow: '#00f0ff',
        },
      },
      fontFamily: {
        sans: ['Rajdhani', 'Inter', 'system-ui', 'sans-serif'],
        display: ['Orbitron', '"Space Grotesk"', 'Inter', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      boxShadow: {
        glow: '0 0 42px -8px rgba(225, 29, 47, 0.65), 0 0 22px -6px rgba(251, 191, 36, 0.45)',
        'glow-sm': '0 0 22px -5px rgba(0, 240, 255, 0.5)',
        'arc-glow': '0 0 38px -4px rgba(0, 240, 255, 0.75)',
        card: '0 10px 34px -12px rgba(0, 0, 0, 0.8), 0 0 24px -12px rgba(0, 240, 255, 0.22)',
      },
      backgroundImage: {
        'grid-faint':
          "linear-gradient(to right, rgba(0,240,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(0,240,255,0.06) 1px, transparent 1px)",
        'radial-fade':
          'radial-gradient(ellipse 80% 60% at 50% 0%, rgba(225,29,47,0.16), transparent 70%)',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-14px)' },
        },
        'float-slow': {
          '0%, 100%': { transform: 'translate(0px, 0px)' },
          '50%': { transform: 'translate(20px, -20px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '200% center' },
          '100%': { backgroundPosition: '-200% center' },
        },
        'pulse-ring': {
          '0%': { transform: 'scale(0.9)', opacity: '0.5' },
          '50%': { transform: 'scale(1.1)', opacity: '0.2' },
          '100%': { transform: 'scale(0.9)', opacity: '0.5' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'spin-slow': {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
        'spin-reverse': {
          '0%': { transform: 'rotate(360deg)' },
          '100%': { transform: 'rotate(0deg)' },
        },
        'hud-scan': {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(1000%)' },
        },
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        'float-slow': 'float-slow 12s ease-in-out infinite',
        shimmer: 'shimmer 6s linear infinite',
        'pulse-ring': 'pulse-ring 3s ease-in-out infinite',
        marquee: 'marquee 30s linear infinite',
        'spin-slow': 'spin-slow 24s linear infinite',
        'spin-reverse': 'spin-reverse 18s linear infinite',
        'hud-scan': 'hud-scan 8s linear infinite',
      },
    },
  },
  plugins: [],
}
