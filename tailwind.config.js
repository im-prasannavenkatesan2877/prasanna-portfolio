/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ivory: {
          warm: '#FAF8F5',
          cream: '#F8F5EF',
        },
        coral: {
          DEFAULT: '#F36C43',
          deep: '#EB603D',
          blush: '#FBE8E1',
        },
        ink: {
          dark: '#211D1A',
          muted: '#817A73',
        },
        mint: {
          soft: '#E5F7EE',
        },
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
        serif: ['"Instrument Serif"', 'Georgia', 'serif'],
      },
      boxShadow: {
        'coral-glow': '0 14px 36px rgba(243, 108, 67, 0.24)',
        'coral-soft': '0 10px 28px rgba(235, 96, 61, 0.14)',
        'warm-card': '0 16px 40px rgba(33, 29, 26, 0.06), 0 2px 10px rgba(33, 29, 26, 0.03)',
        'warm-float': '0 24px 56px rgba(33, 29, 26, 0.1), 0 6px 18px rgba(243, 108, 67, 0.08)',
      },
    },
  },
  plugins: [],
};
