/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        cynbit: {
          surface: '#f7fafa',
          card:    '#ffffff',
          border:  '#e2ecec',
          teal:    '#006067',
          teal2:   '#007a82',
          ink:     '#111827',
          muted:   '#4b5563',
          warm:    '#fde68a',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      animation: {
        'fade-in':    'fadeIn 0.45s ease-out',
        'slide-up':   'slideUp 0.55s ease-out',
        'pulse-teal': 'pulseTeal 2.2s ease-in-out infinite',
      },
      keyframes: {
        fadeIn:    { from: { opacity: '0' }, to: { opacity: '1' } },
        slideUp:   { from: { opacity: '0', transform: 'translateY(20px)' }, to: { opacity: '1', transform: 'translateY(0)' } },
        pulseTeal: { '0%,100%': { boxShadow: '0 0 0 0 rgba(0,96,103,0.28)' }, '50%': { boxShadow: '0 0 0 10px rgba(0,96,103,0)' } },
      },
    },
  },
  plugins: [],
}
