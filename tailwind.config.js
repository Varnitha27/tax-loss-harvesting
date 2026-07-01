/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          950: '#0B0F14',
          900: '#10151C',
          800: '#161D27',
          700: '#1E2733',
        },
        harvest: {
          blue: '#1348F5',
          blueDeep: '#0B2FB8',
          mint: '#2FD98A',
          coral: '#FF5C5C',
          sand: '#F5F2EA',
        }
      },
      fontFamily: {
        display: ['"Fraunces"', 'serif'],
        sans: ['"Inter"', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'monospace'],
      },
      borderRadius: {
        xl2: '1.25rem',
      }
    },
  },
  plugins: [],
}
