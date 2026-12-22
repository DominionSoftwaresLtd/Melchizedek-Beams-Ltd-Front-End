/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Royal navy — taken from the logo seal
        primary: {
          DEFAULT: '#0B2556',
          dark:    '#011A42',
          light:   '#1C3F7A',
          50:      '#EEF2FA',
        },
        // Seal gold — DEFAULT/dark are deepened so text on light backgrounds stays readable;
        // `light` is the exact logo gold, used on navy and for primary buttons.
        secondary: {
          DEFAULT: '#B8860B',
          dark:    '#8C6508',
          light:   '#F0B523',
          50:      '#FDF6E3',
        },
        accent: {
          DEFAULT: '#E8EEF8',
          dark:    '#C9D5EB',
        },
        cream: {
          DEFAULT: '#FAF9F5',
          dark:    '#F2EFE6',
        },
        ink: '#06122B',
        neutral: {
          DEFAULT: '#374151',
          light:   '#6B7280',
          dark:    '#1F2937',
        },
      },
      fontFamily: {
        sans:    ['Poppins', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
        display: ['"Playfair Display"', 'Georgia', 'Cambria', 'serif'],
        serif:   ['"Playfair Display"', 'Georgia', 'serif'],
      },
      boxShadow: {
        soft:  '0 1px 2px rgba(1,26,66,0.04), 0 4px 16px -4px rgba(1,26,66,0.08)',
        lift:  '0 2px 4px rgba(1,26,66,0.05), 0 18px 40px -12px rgba(1,26,66,0.22)',
        glow:  '0 10px 30px -10px rgba(240,181,35,0.55)',
      },
      borderRadius: {
        '4xl': '2rem',
      },
      keyframes: {
        'fade-up': {
          '0%':   { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'slow-zoom': {
          '0%':   { transform: 'scale(1.08)' },
          '100%': { transform: 'scale(1)' },
        },
        progress: {
          '0%':   { transform: 'scaleX(0)' },
          '100%': { transform: 'scaleX(1)' },
        },
        'spin-slow': {
          '0%':   { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
        'bounce-soft': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%':      { transform: 'translateY(6px)' },
        },
      },
      animation: {
        'fade-up':     'fade-up 0.8s cubic-bezier(0.22,1,0.36,1) both',
        'slow-zoom':   'slow-zoom 2.4s cubic-bezier(0.22,1,0.36,1) both',
        'bounce-soft': 'bounce-soft 2s ease-in-out infinite',
        'spin-slow':   'spin-slow 40s linear infinite',
        'spin-reverse': 'spin-slow 40s linear infinite reverse',
        progress:      'progress 7s linear forwards',
      },
    },
  },
  plugins: [],
};
