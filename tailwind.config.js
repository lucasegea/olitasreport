/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#eff6ff',
          100: '#dbeafe',
          200: '#bfdbfe',
          300: '#93c5fd',
          400: '#60a5fa',
          500: '#3b82f6',
          600: '#2563eb',
          700: '#1d4ed8',
          800: '#1e40af',
          900: '#1e3a8a'
        },
        bg: {
          DEFAULT: '#0B0F19',
          subtle: '#111827'
        },
        text: {
          base: '#E5E7EB',
          muted: '#9CA3AF'
        },
        accent: {
          cyan: '#38BDF8',
          violet: '#A78BFA',
          green: '#34D399',
          amber: '#FBBF24'
        }
      },
      boxShadow: {
        soft: '0 10px 30px rgba(0,0,0,.35)'
      },
      backdropBlur: {
        xs: '2px'
      }
    }
  },
  darkMode: 'class',
  plugins: []
}


