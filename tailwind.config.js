/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Lavender 3D Futurism palette
        lavender: {
          soft: '#EAE5FA',
          light: '#F0ECFF',
        },
        violet: {
          deep: '#8656DB',
          gradient: '#A45BF0',
        },
        electric: {
          blue: '#4350EA',
        },
        lime: {
          accent: '#B9F326',
        },
        ink: {
          deep: '#11111D',
          muted: '#77798A',
        },
        // Preserved tokens exclusively for the untouched Projects section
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
        // Redesigned futuristic typography system
        heading: ['"Sora"', 'system-ui', 'sans-serif'],
        body: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        // Preserved exclusively for the untouched Projects section
        display: ['"Michroma"', 'sans-serif'],
        sans: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'lavender-card': '0 18px 44px rgba(67, 80, 234, 0.08), 0 4px 16px rgba(17, 17, 29, 0.04)',
        'lavender-float': '0 24px 60px rgba(134, 86, 219, 0.16), 0 8px 24px rgba(17, 17, 29, 0.06)',
        'violet-glow': '0 14px 36px rgba(134, 86, 219, 0.28)',
        // Preserved shadows for untouched Projects section
        'gold-glow': '0 0 28px rgba(214, 181, 109, 0.16)',
        'gold-subtle': '0 0 16px rgba(214, 181, 109, 0.1)',
        'card-luxury': '0 20px 50px rgba(3, 9, 19, 0.55)',
      },
    },
  },
  plugins: [],
};
