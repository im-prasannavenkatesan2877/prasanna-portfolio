/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          primary: '#071426',
          secondary: '#10243D',
          card: '#13243A',
        },
        gold: {
          champagne: '#D6B56D',
        },
        ivory: {
          warm: '#F5F0E6',
        },
        steel: {
          secondary: '#C4D0DE',
          supporting: '#8FA8C8',
          border: '#283B53',
        },
      },
      fontFamily: {
        display: ['"Michroma"', 'sans-serif'],
        sans: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        script: ['"Dancing Script"', 'cursive'],
      },
      boxShadow: {
        'gold-glow': '0 0 28px rgba(214, 181, 109, 0.16)',
        'gold-subtle': '0 0 16px rgba(214, 181, 109, 0.1)',
        'card-luxury': '0 20px 50px rgba(3, 9, 19, 0.55)',
      },
    },
  },
  plugins: [],
};
