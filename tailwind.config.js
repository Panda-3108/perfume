/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        charcoal: {
          DEFAULT: '#171717',
          light: '#262626',
          dark: '#0F0F0F'
        },
        ivory: {
          DEFAULT: '#FAF8F4',
          dark: '#F4EFE6',
          light: '#FFFDFB'
        },
        gold: {
          DEFAULT: '#C4A46A',
          light: '#D8BE8A',
          dark: '#AA8A50',
          muted: '#C4A46A20'
        },
        beige: {
          DEFAULT: '#E8DDCB',
          light: '#F2ECE1',
          dark: '#D5C5AC'
        },
        luxury: {
          gray: '#F3F3F3',
          border: '#EAE6DF',
          accent: '#8C7355'
        }
      },
      fontFamily: {
        serif: ['"Playfair Display"', '"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Inter"', '"DM Sans"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'luxury': '0 10px 30px -10px rgba(23, 23, 23, 0.08)',
        'luxury-hover': '0 20px 40px -15px rgba(196, 164, 106, 0.25)',
        'card': '0 4px 20px -2px rgba(23, 23, 23, 0.05)',
      }
    },
  },
  plugins: [],
}

