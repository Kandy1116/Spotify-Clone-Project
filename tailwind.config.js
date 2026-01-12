/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        spotify: {
          bg: '#121212',
          panel: '#181818',
          hover: '#2a2a2a',
          green: '#1DB954'
        }
      }
    }
  },
  plugins: []
}
