/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // New "Clean Water & Freshness" color palette
        primary: {
          50: '#F8FCFF',   // ледяной белый (main background)
          100: '#F8FCFF',
          200: '#F8FCFF',
          300: '#F8FCFF',
          400: '#F8FCFF',
          500: '#0EA5E9',  // водяной голубой (main accent)
          600: '#0EA5E9',
          700: '#0EA5E9',
          800: '#0F172A',  // темно-синий (dark text)
          900: '#0F172A',
        },
        secondary: {
          50: '#E0F2FE',   // небесно-голубой (secondary background)
          100: '#E0F2FE',
          200: '#E0F2FE',
          300: '#E0F2FE',
          400: '#E0F2FE',
          500: '#E0F2FE',
          600: '#E0F2FE',
          700: '#E0F2FE',
          800: '#E0F2FE',
          900: '#E0F2FE',
        },
        accent: {
          50: '#10B981',   // мятный (freshness accent)
          100: '#10B981',
          200: '#10B981',
          300: '#10B981',
          400: '#10B981',
          500: '#10B981',
          600: '#10B981',
          700: '#10B981',
          800: '#10B981',
          900: '#10B981',
        },
        lemon: {
          50: '#FDE047',   // лимонный (lemon accent)
          100: '#FDE047',
          200: '#FDE047',
          300: '#FDE047',
          400: '#FDE047',
          500: '#FDE047',
          600: '#FDE047',
          700: '#FDE047',
          800: '#FDE047',
          900: '#FDE047',
        },
        dark: {
          50: '#0F172A',   // темно-синий (dark text)
          100: '#0F172A',
          200: '#0F172A',
          300: '#0F172A',
          400: '#0F172A',
          500: '#0F172A',
          600: '#0F172A',
          700: '#0F172A',
          800: '#0F172A',
          900: '#0F172A',
        },
        light: {
          50: '#64748B',   // серо-голубой (light text)
          100: '#64748B',
          200: '#64748B',
          300: '#64748B',
          400: '#64748B',
          500: '#64748B',
          600: '#64748B',
          700: '#64748B',
          800: '#64748B',
          900: '#64748B',
        },
        white: '#FFFFFF',  // белый (for cards)
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        heading: ['Poppins', 'sans-serif'],
      },
      borderRadius: {
        'xl': '1rem',
        '2xl': '1.5rem',
        '3xl': '2rem',
      },
      boxShadow: {
        'soft': '0 4px 6px -1px rgba(0, 0, 0, 0.05), 0 2px 4px -1px rgba(0, 0, 0, 0.03)',
        'soft-lg': '0 10px 15px -3px rgba(0, 0, 0, 0.05), 0 4px 6px -2px rgba(0, 0, 0, 0.03)',
        'soft-xl': '0 20px 25px -5px rgba(0, 0, 0, 0.05), 0 10px 10px -5px rgba(0, 0, 0, 0.02)',
        // Custom water-themed shadows
        'water': '0 10px 25px -5px rgba(14, 165, 233, 0.15), 0 10px 10px -5px rgba(14, 165, 233, 0.1)',
        'water-lg': '0 20px 25px -5px rgba(14, 165, 233, 0.2), 0 10px 10px -5px rgba(14, 165, 233, 0.15)',
      }
    },
  },
  plugins: [],
}