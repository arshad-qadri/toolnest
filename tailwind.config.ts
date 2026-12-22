import type { Config } from 'tailwindcss'

const config: Config = {
  darkMode: ['class'],
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      fontFamily: { sans: ['var(--font-inter)', 'Arial', 'sans-serif'] },
      colors: { ink: '#0b1220', brand: '#3158f5', violet: '#7848e8' },
      boxShadow: { soft: '0 18px 50px rgba(28, 39, 76, .08)' },
    },
  },
  plugins: [],
}

export default config
