/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      // Official A2Z Aaradhya logo color tokens
      colors: {
        brand: {
          primary:   '#166B82',   // Logo – deep ocean teal
          secondary: '#9ED6CD',   // Logo – soft mint teal
          dark:      '#0B3B48',   // Dark ink for headings
          deeper:    '#07242D',   // Footer/ultra-dark
          mid:       '#0F5265',   // Mid-tone for hover states
          light:     '#EBF7F6',   // Soft teal background tint
          gold:      '#D97706',   // Warm amber (offer highlights)
        },
      },
      fontFamily: {
        // Plus Jakarta Sans → exact clean geometric font matching reference
        heading: ['"Plus Jakarta Sans"', 'sans-serif'],
        body: ['"Plus Jakarta Sans"', 'sans-serif'],
        jakarta: ['"Plus Jakarta Sans"', 'sans-serif'],
        sans: ['"Plus Jakarta Sans"', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
