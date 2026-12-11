/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          deep: '#040B16',
          primary: '#071426',
          royal: '#14315B',
          secondary: '#10243D',
          card: '#13243A',
        },
        gold: {
          champagne: '#D6B56D',
          metallic: '#E7CB8B',
          pale: '#FAF0CA',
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
        'gold-glow': '0 0 28px rgba(214, 181, 109, 0.18)',
        'gold-subtle': '0 0 18px rgba(214, 181, 109, 0.12)',
        'card-luxury': '0 20px 50px rgba(3, 9, 19, 0.58)',
      },
    },
  },
  plugins: [],
};
