/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'primary': '#2D68C4',
        'primary-container': '#1F56A7',
        'secondary': '#28C940',
        'secondary-container': '#A5F3B4',
        'tertiary': '#001C29',
        'surface': '#F9F9FF',
        'surface-low': '#EEF0F8',
        'surface-high': '#E7EEFF',
        'surface-lowest': '#FFFFFF',
        'on-background': '#2D68C4',
        'on-surface-variant': '#444444',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      boxShadow: {
        'structural': '0 32px 48px rgba(0,25,56,0.05)',
        'structural-hover': '0 40px 60px rgba(0,25,56,0.08)',
      },
      letterSpacing: {
        'steel': '-0.02em',
      },
      animation: {
        'fade-in-up': 'fadeInUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'slide-in': 'slideInLeft 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards',
      },
      keyframes: {
        fadeInUp: {
          '0%': { opacity: 0, transform: 'translateY(30px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
        slideInLeft: {
          '0%': { opacity: 0, transform: 'translateX(-30px)' },
          '100%': { opacity: 1, transform: 'translateX(0)' },
        },
      }
    },
  },
  plugins: [],
}
