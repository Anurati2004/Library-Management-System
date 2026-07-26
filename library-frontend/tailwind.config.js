/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Library "card catalog" palette
        ink: '#1B2A41',       // deep navy - sidebar / headings
        'ink-light': '#2C4160',
        brass: '#B8863B',     // warm brass accent - active states, stamps
        'brass-light': '#D9AE63',
        parchment: '#F5EFE2', // page background
        paper: '#FFFDF8',     // card / surface background
        sage: '#4C6B57',      // success / available
        rust: '#9C4221',      // danger / overdue / fine
        ink50: '#E8ECF1',
      },
      fontFamily: {
        display: ['"Source Serif 4"', 'Georgia', 'serif'],
        body: ['"Inter"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 2px rgba(27, 42, 65, 0.06), 0 1px 3px rgba(27, 42, 65, 0.08)',
      },
    },
  },
  plugins: [],
}
