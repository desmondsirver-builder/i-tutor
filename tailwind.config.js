/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    screens: {
      sm: '480px',
      md: '768px',
      lg: '1024px',
      xl: '1280px',
      '2xl': '1536px',
    },
    extend: {
      colors: {
        navy: '#3C4664',
        teal: '#009CA1',
        amber: '#F0A93A',
        offwhite: '#FAFAF8',
        ink: '#23283A',
        mascot: {
          green: '#4F9D6E',
          blue: '#7C93E0',
          coral: '#F0788A',
          yellow: '#F4C244',
          orange: '#E8834A',
          lavender: '#9B8AC4',
        },
      },
      fontFamily: {
        display: ['Poppins', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      maxWidth: {
        content: '1440px',
      },
      keyframes: {
        idleDrift: {
          '0%, 100%': { transform: 'translateY(0) rotate(0deg)' },
          '50%': { transform: 'translateY(-6px) rotate(1deg)' },
        },
        driftSlow: {
          '0%, 100%': { transform: 'translate(0, 0)' },
          '50%': { transform: 'translate(20px, -30px)' },
        },
      },
      animation: {
        idle: 'idleDrift 6s ease-in-out infinite',
        'idle-slow': 'idleDrift 8s ease-in-out infinite',
        drift: 'driftSlow 16s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
