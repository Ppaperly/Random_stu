/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        accent: {
          50: '#fff3ee',
          100: '#ffe4d8',
          500: '#f26b4b',
          600: '#de5638',
          700: '#b94029',
        },
      },
      boxShadow: {
        card: '0 20px 60px rgba(74, 56, 45, 0.10)',
      },
    },
  },
  plugins: [],
}
