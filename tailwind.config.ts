import type { Config } from 'tailwindcss'

export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        apple: {
          bg: '#F5F5F7',
          card: '#FFFFFF',
          promoted: '#FFF8E7',
          'promoted-hover': '#FFF0CC',
          primary: '#1D1D1F',
          secondary: '#86868B',
          tertiary: '#AEAEB2',
          accent: '#0071E3',
          'accent-hover': '#0060C0',
          warning: '#FF9F0A',
          divider: '#D2D2D7',
          'divider-subtle': '#E8E8ED',
        },
      },
    },
  },
  plugins: [],
} satisfies Config
