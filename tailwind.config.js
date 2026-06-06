/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Cinzel"', 'serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
      },
      colors: {
        navy: {
          950: '#05080f',
          900: '#0a0f1f',
          800: '#0f172a',
          700: '#162447',
          600: '#1e2a5a',
        },
        gold: {
          300: '#fde68a',
          400: '#facc15',
          500: '#eab308',
          600: '#ca8a04',
          700: '#a16207',
          glow: '#fff3b0',
        },
        emerald: {
          500: '#10b981',
          600: '#059669',
        },
        copper: '#b45309',
        silver: '#cbd5e1',
      },
      boxShadow: {
        'glow-gold': '0 0 24px rgba(250, 204, 21, 0.55), 0 0 48px rgba(202, 138, 4, 0.35)',
        'glow-gold-lg': '0 0 48px rgba(250, 204, 21, 0.7), 0 0 96px rgba(202, 138, 4, 0.45)',
        'glow-emerald': '0 0 24px rgba(16, 185, 129, 0.55)',
        'glow-silver': '0 0 18px rgba(203, 213, 225, 0.45)',
        'inset-gold': 'inset 0 0 24px rgba(250, 204, 21, 0.35)',
      },
      backgroundImage: {
        'gold-gradient':
          'linear-gradient(135deg, #fde68a 0%, #facc15 35%, #ca8a04 65%, #fde68a 100%)',
        'gold-shimmer':
          'linear-gradient(120deg, rgba(255,255,255,0) 0%, rgba(255,243,176,0.6) 50%, rgba(255,255,255,0) 100%)',
        'navy-radial':
          'radial-gradient(ellipse at top, #162447 0%, #0a0f1f 55%, #05080f 100%)',
      },
      keyframes: {
        float: {
          '0%,100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        tumble: {
          '0%': { transform: 'rotate(0deg) translateY(0)' },
          '50%': { transform: 'rotate(180deg) translateY(-30px)' },
          '100%': { transform: 'rotate(360deg) translateY(0)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        'pulse-glow': {
          '0%,100%': { boxShadow: '0 0 20px rgba(250,204,21,0.4)' },
          '50%': { boxShadow: '0 0 50px rgba(250,204,21,0.85)' },
        },
        'tassel-swing': {
          '0%,100%': { transform: 'rotate(-12deg)' },
          '50%': { transform: 'rotate(12deg)' },
        },
        'slow-spin': {
          to: { transform: 'rotate(360deg)' },
        },
        twinkle: {
          '0%,100%': { opacity: '0.2', transform: 'scale(0.8)' },
          '50%': { opacity: '1', transform: 'scale(1.2)' },
        },
      },
      animation: {
        float: 'float 4s ease-in-out infinite',
        tumble: 'tumble 8s linear infinite',
        shimmer: 'shimmer 3s linear infinite',
        'pulse-glow': 'pulse-glow 2.4s ease-in-out infinite',
        'tassel-swing': 'tassel-swing 2.6s ease-in-out infinite',
        'slow-spin': 'slow-spin 18s linear infinite',
        twinkle: 'twinkle 3s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
