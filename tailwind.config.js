/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./*.html'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['"Space Grotesk"', '"Plus Jakarta Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif']
      },
      colors: {
        ink: {
          50:  '#f8f7ff',
          100: '#eeeafd',
          900: '#0b0820',
          950: '#06041a'
        }
      },
      boxShadow: {
        pop: '0 25px 50px -12px rgba(76, 29, 149, 0.25), 0 0 0 1px rgba(255,255,255,0.7) inset',
        chunky: '0 8px 0 0 rgba(124, 58, 237, 0.5), 0 20px 40px -8px rgba(236, 72, 153, 0.4)'
      },
      animation: {
        'blob-slow': 'blob 18s ease-in-out infinite',
        'blob-mid':  'blob 14s ease-in-out infinite reverse',
        'gradient-pan': 'gradient-pan 8s ease infinite'
      },
      keyframes: {
        blob: {
          '0%, 100%': { transform: 'translate(0px, 0px) scale(1)' },
          '33%':      { transform: 'translate(40px, -30px) scale(1.1)' },
          '66%':      { transform: 'translate(-30px, 30px) scale(0.95)' }
        },
        'gradient-pan': {
          '0%, 100%': { 'background-position': '0% 50%' },
          '50%':      { 'background-position': '100% 50%' }
        }
      }
    }
  },
  plugins: []
};
