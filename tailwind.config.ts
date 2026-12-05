import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#102A43',
          deep: '#0B1F33',
          secondary: '#183B56',
          light: '#1E4976',
        },
        gold: {
          DEFAULT: '#D6AD60',
          light: '#E8C97A',
          dark: '#B8923F',
        },
        blue: {
          light: '#EAF2F8',
        },
        text: {
          main: '#243447',
          secondary: '#68788A',
        },
        border: '#E2E8F0',
        surface: '#F5F8FC',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Poppins', 'Inter', 'sans-serif'],
      },
      boxShadow: {
        card: '0 2px 12px rgba(16,42,67,0.08)',
        'card-hover': '0 8px 32px rgba(16,42,67,0.14)',
        nav: '0 1px 0 rgba(16,42,67,0.08)',
      },
      backgroundImage: {
        'hero-pattern': "linear-gradient(rgba(11,31,51,0.72), rgba(11,31,51,0.72))",
      },
    },
  },
  plugins: [],
}

export default config
