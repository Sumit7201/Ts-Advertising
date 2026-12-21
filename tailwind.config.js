/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          primary: '#5624C8',
          secondary: '#7023D6',
          deep: '#4822B8',
          heading: '#100D26',
          body: '#171527',
          muted: '#57536A',
          lavender: '#F5F3FC',
          border: '#E8E5EF',
        },
      },
      fontFamily: {
        serif: ['"Source Serif 4"', 'Georgia', 'serif'],
        sans: ['"DM Sans"', 'system-ui', 'sans-serif'],
        logo: ['Oswald', 'sans-serif'],
      },
      maxWidth: {
        container: '1440px',
      },
    },
  },
  plugins: [],
};
