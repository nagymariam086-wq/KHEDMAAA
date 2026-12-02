/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        khedma: {
          deep: '#35205B',
          secondary: '#52317F',
          main: '#7046A5',
          accent: '#9672C8',
          soft: '#B99BE5',
          bg: '#F2EDFA',
          text: '#24202D',
          muted: '#777080',
          border: '#E9E2F1',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', '"Cairo"', 'system-ui', 'sans-serif'],
        arabic: ['"Cairo"', '"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 4px 20px -2px rgba(53, 32, 91, 0.06), 0 2px 6px -1px rgba(53, 32, 91, 0.04)',
        'card-hover': '0 14px 30px -4px rgba(53, 32, 91, 0.14), 0 4px 12px -2px rgba(112, 70, 165, 0.08)',
        glow: '0 0 0 4px rgba(150, 114, 200, 0.22)',
      },
      keyframes: {
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        pop: {
          '0%': { transform: 'scale(1)' },
          '40%': { transform: 'scale(1.25)' },
          '100%': { transform: 'scale(1)' },
        },
      },
      animation: {
        'fade-in-up': 'fadeInUp 0.28s ease-out forwards',
        pop: 'pop 0.3s ease-out',
      },
    },
  },
  plugins: [],
};
