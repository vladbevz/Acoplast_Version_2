import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Token: rgb(var / <alpha-value>) enables bg-rose-vif/50 etc.
        'rose-vif':    'rgb(var(--color-rose-vif) / <alpha-value>)',
        'vert-olive':  'rgb(var(--color-vert-olive) / <alpha-value>)',
        'anthracite':  'rgb(var(--color-anthracite) / <alpha-value>)',
        'blanc-casse': 'rgb(var(--color-blanc-casse) / <alpha-value>)',
      },
      fontFamily: {
        barlow: ['var(--font-barlow)', 'system-ui', 'sans-serif'],
        inter:  ['var(--font-inter)', 'system-ui', 'sans-serif'],
      },
      animation: {
        'pulse-slow': 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
    },
  },
  plugins: [],
}

export default config
