/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: '#111111',
          soft: '#1B1B1B',
          lighter: '#232323',
        },
        paper: '#F5F3EE',
        lime: {
          DEFAULT: '#C7FF5E',
        },
        violet: {
          brand: '#7656FF',
        },
        muted: '#A5A5A5',
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      letterSpacing: {
        tightest: '-0.04em',
      },
    },
  },
  plugins: [],
};
