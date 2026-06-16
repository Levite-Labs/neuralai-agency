/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        neural: {
          black: '#080808',
          'black-200': '#0f0f0f',
          'black-400': '#141414',
          violet: '#7c3aed',
          'violet-light': '#a78bfa',
          gray: {
            900: '#111111',
            800: '#1a1a1a',
            700: '#2a2a2a',
            600: '#4a4a4a',
            500: '#6b6b6b',
            400: '#9ca3af',
            300: '#d1d5db',
          },
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
    },
  },
  plugins: [],
};
