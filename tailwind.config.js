/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        black: '#000000',
        graphite: '#1a1a1a',
        carbon: '#0f0f0f',
        'carbon-800': '#111111',
        'carbon-900': '#0a0a0a',
        'metallic-grey': '#4a4a4a',
        'electric-blue': '#00d4ff',
        chrome: '#c0c0c0',
        'chrome-200': '#a0a0a0',
        'chrome-300': '#e0e0e0',
        white: '#ffffff',
        'white-smoke': '#f5f5f5',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['Fira Code', 'monospace'],
        display: ['Bebas Neue', 'Inter', 'sans-serif'],
      },
      backgroundImage: {
        'carbon-fibre': `linear-gradient(45deg, 
          #0a0a0a 25%, 
          #111111 25%, 
          #111111 50%, 
          #0a0a0a 50%, 
          #0a0a0a 75%, 
          #111111 75%)`,
        'electric-gradient': 'linear-gradient(135deg, #00d4ff 0%, #0066cc 100%)',
        'chrome-gradient': 'linear-gradient(135deg, #c0c0c0 0%, #ffffff 50%, #c0c0c0 100%)',
        'dark-gradient': 'radial-gradient(ellipse at center, #0a0a0a 0%, #000000 100%)',
      },
      boxShadow: {
        'electric': '0 0 30px rgba(0, 212, 255, 0.3)',
        'electric-lg': '0 0 60px rgba(0, 212, 255, 0.4)',
        'chrome': 'inset 0 1px 0 rgba(255, 255, 255, 0.1), 0 4px 20px rgba(0, 0, 0, 0.3)',
        'premium': '0 20px 60px rgba(0, 0, 0, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.05)',
      },
      animation: {
        'pulse-slow': 'pulse 3s ease-in-out infinite',
        'float': 'float 6s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0.5deg)' },
          '50%': { transform: 'translateY(-20px) rotate(-0.5deg)' },
        },
        glow: {
          from: { boxShadow: '0 0 20px rgba(0, 212, 255, 0.3)' },
          to: { boxShadow: '0 0 40px rgba(0, 212, 255, 0.6), 0 0 60px rgba(0, 212, 255, 0.4)' },
        },
      },
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [],
}
