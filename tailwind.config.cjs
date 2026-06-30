/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{astro,css,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        brand: {
          navy: '#1d225d',
          dark: '#202455',
          primary: '#333B79',
          muted: '#6B719C',
          blue: '#217BCC',
          light: '#F0F2FA',
          sand: '#D4C4B0',
          gold: '#DFC88B',
          earth: '#A38A69',
        },
      },
      fontFamily: {
        sans: ['var(--font-outfit)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        serif: ['var(--font-playfair)', 'Georgia', 'serif'],
      },
      maxWidth: {
        page: '1400px',
      },
    },
  },
  plugins: [require('@tailwindcss/typography')],
};
