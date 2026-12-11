/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bsa: {
          primary: '#4A0E17',
          navy: '#4A0E17',
          'navy-dark': '#2F070D',
          'navy-light': '#6E1A27',
          secondary: '#A67721',
          accent: '#DFBA62',
          yellow: '#DFBA62',
          'yellow-hover': '#CCA347',
          green: '#8F2233',
          'green-hover': '#741928',
          red: '#B21E2B',
          gold: '#B9934F',
          'bg-light': '#FAF5EB',
          'bg-neutral': '#FCF9F2',
          warmwhite: '#FCF9F2',
          softgray: '#F5EFE4',
          darktext: '#240A0E',
          muted: '#664D51'
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        heading: ['"Playfair Display"', 'serif'],
        body: ['Inter', 'sans-serif']
      },
      boxShadow: {
        'bsa-subtle': '0 4px 20px -2px rgba(74, 14, 23, 0.08)',
        'bsa-card': '0 8px 30px -4px rgba(74, 14, 23, 0.12)',
        'bsa-elevated': '0 12px 40px -8px rgba(74, 14, 23, 0.16)',
        'bsa-soft': '0 6px 24px -4px rgba(74, 14, 23, 0.10)',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: 0 },
          '100%': { opacity: 1 },
        },
        slideUp: {
          '0%': { opacity: 0, transform: 'translateY(20px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        }
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-out forwards',
        'slide-up': 'slideUp 0.6s ease-out forwards',
      }
    },
  },
  plugins: [],
}
