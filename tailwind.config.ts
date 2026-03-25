// tailwind.config.ts
import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './hooks/**/*.{ts,tsx}'],
  theme: {
    extend: {
      // ── Màu sắc Joguman ──
      colors: {
        cream: '#FFF8F0',
        'warm-white': '#FFFDF9',
        'joguman-brown': '#4A3728',
        'joguman-tan': '#7A5C4A',
        'text-dark': '#2A1F1A',
        'text-mid': '#5C4A3A',
        'text-light': '#9C8070',
        'accent-orange': '#FF7A3D',
        'accent-pink': '#FF6B9D',
        'accent-purple': '#7B5EA7',
        'accent-teal': '#2AB8A0',
        'accent-yellow': '#FFD96B',
        'cheek-pink': '#FF9E7A',
      },
      // ── Font ──
      fontFamily: {
        display: ['var(--font-display)', 'cursive'],
        body: ['var(--font-body)', 'sans-serif'],
      },
      // ── Keyframes ──
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0) rotate(-1.5deg)' },
          '50%': { transform: 'translateY(-18px) rotate(1.5deg)' },
        },
        pulse: {
          '0%, 100%': { opacity: '0.4' },
          '50%': { opacity: '1' },
        },
        twinkle: {
          '0%, 100%': { opacity: '0.2', transform: 'scale(0.8) rotate(0deg)' },
          '50%': { opacity: '0.8', transform: 'scale(1.1) rotate(15deg)' },
        },
      },
      animation: {
        float: 'float 3s ease-in-out infinite',
        pulse: 'pulse 1.8s ease-in-out infinite',
        twinkle: 'twinkle 2.5s ease-in-out infinite',
      },
      // ── Letter spacing custom ──
      letterSpacing: {
        logo: '0.2em',
        hint: '0.25em',
      },
      // ── Perspective cho logo flip effect ──
      perspective: {
        DEFAULT: '400px',
      },
    },
  },
  plugins: [],
}

export default config
