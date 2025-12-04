/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,ts}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: [
          'var(--font-source-sans-3)',
          '-apple-system',
          'BlinkMacSystemFont',
          '"Segoe UI"',
          'Roboto',
          '"Helvetica Neue"',
          'Arial',
          'sans-serif',
        ],
      },
      fontSize: {
        // LinkedIn font sizes
        'xs': ['12px', { lineHeight: '1.33', letterSpacing: '0.01em' }],
        'sm': ['14px', { lineHeight: '1.43', letterSpacing: '0.01em' }],
        'base': ['16px', { lineHeight: '1.5', letterSpacing: '0' }],
        'lg': ['18px', { lineHeight: '1.56', letterSpacing: '-0.01em' }],
        'xl': ['20px', { lineHeight: '1.4', letterSpacing: '-0.01em' }],
        '2xl': ['24px', { lineHeight: '1.33', letterSpacing: '-0.01em' }],
        '3xl': ['28px', { lineHeight: '1.29', letterSpacing: '-0.02em' }],
        '4xl': ['32px', { lineHeight: '1.25', letterSpacing: '-0.02em' }],
        '5xl': ['40px', { lineHeight: '1.2', letterSpacing: '-0.02em' }],
      },
      fontWeight: {
        light: '300',
        normal: '400',
        medium: '500',
        semibold: '600',
        bold: '700',
        extrabold: '800',
        black: '900',
      },
      letterSpacing: {
        tighter: '-0.02em',
        tight: '-0.01em',
        normal: '0',
        wide: '0.01em',
        wider: '0.02em',
      },
    },
  },
  plugins: [require("daisyui")],
  daisyui: {
    themes: ["corporate"],
  },
}
