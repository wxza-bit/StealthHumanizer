import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        dark: {
          50: 'var(--d50)',
          100: 'var(--d100)',
          200: 'var(--d200)',
          300: 'var(--d300)',
          400: 'var(--d400)',
          500: 'var(--d500)',
          600: 'var(--d600)',
          700: 'var(--d700)',
          800: 'var(--d800)',
          900: 'var(--d900)',
          950: 'var(--d950)',
        },
        accent: {
          50: 'var(--ink)',
          100: 'var(--ink)',
          200: 'var(--ink)',
          300: 'var(--ink)',
          400: 'var(--ink)',
          500: 'var(--ink)',
          600: 'var(--ink-strong)',
          700: 'var(--ink)',
          800: 'var(--ink)',
          900: 'var(--ink)',
          950: 'var(--ink)',
        },
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'slide-up': 'slideUp 0.3s ease-out',
        'fade-in': 'fadeIn 0.3s ease-out',
      },
      keyframes: {
        slideUp: {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}

export default config
