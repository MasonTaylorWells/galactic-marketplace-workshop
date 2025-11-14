/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Space-themed color palette
        'space-dark': '#0a0e27',
        'space-darker': '#050812',
        'space-blue': '#1e3a8a',
        'space-purple': '#6d28d9',
        'neon-cyan': '#06b6d4',
        'neon-purple': '#a855f7',
        'neon-pink': '#ec4899',
        'plasma-blue': '#3b82f6',
        'plasma-purple': '#8b5cf6',
      },
      fontFamily: {
        'space': ['"Space Mono"', 'monospace'],
        'orbitron': ['"Orbitron"', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-space': 'linear-gradient(135deg, #0a0e27 0%, #1e3a8a 50%, #6d28d9 100%)',
        'gradient-neon': 'linear-gradient(90deg, #06b6d4 0%, #a855f7 50%, #ec4899 100%)',
        'gradient-plasma': 'linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%)',
      },
      animation: {
        'pulse-glow': 'pulse-glow 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 3s ease-in-out infinite',
        'shimmer': 'shimmer 2s linear infinite',
      },
      scale: {
        '98': '0.98',
        '102': '1.02',
      },
      keyframes: {
        'pulse-glow': {
          '0%, 100%': {
            opacity: '1',
            boxShadow: '0 0 20px rgba(6, 182, 212, 0.7)',
          },
          '50%': {
            opacity: '0.8',
            boxShadow: '0 0 40px rgba(168, 85, 247, 0.9)',
          },
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        'shimmer': {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      boxShadow: {
        'glow': '0 0 20px rgba(6, 182, 212, 0.5)',
        'glow-lg': '0 0 40px rgba(168, 85, 247, 0.6)',
        'neon': '0 0 5px theme("colors.neon-cyan"), 0 0 20px theme("colors.neon-cyan")',
      },
    },
  },
  plugins: [],
}
