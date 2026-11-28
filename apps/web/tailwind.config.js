/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: { 50: '#F5F0EB', 100: '#E8DDD4', 200: '#D1BBAF', 300: '#B39483', 400: '#9A7661', 500: '#8B6B4A', 600: '#7A5C3F', 700: '#6D5238', 800: '#543E2A', 900: '#3D2E1F' },
        secondary: { 50: '#EFF3F6', 100: '#DDE6EF', 200: '#BBCCDF', 300: '#94A9CA', 400: '#6B84B0', 500: '#4A6596', 600: '#3D5A7B', 700: '#2D4A6B', 800: '#243A54', 900: '#1A2A3D' },
        gold: { 100: '#FEF7E0', 200: '#FDEBBF', 300: '#FCDB8A', 400: '#FAC85A', 500: '#E8B33A', 600: '#C9A84C', 700: '#A68A3E' },
        module: { quran: '#2D4A6B', toolkit: '#2E7D32', certificate: '#C9A84C', matrimony: '#B85C7A', archive: '#6D5238', admin: '#4A5568' }
      },
      fontFamily: {
        sans: ['IBM Plex Sans', 'Inter', 'system-ui', 'sans-serif'],
        arabic: ['Amiri Quran', 'Amiri', 'serif'],
        urdu: ['Noto Nastaliq Urdu', 'Noto Naskh Arabic', 'serif'],
        mono: ['IBM Plex Mono', 'monospace'],
      },
      spacing: { '1': '4px', '2': '8px', '3': '12px', '4': '16px', '5': '20px', '6': '24px', '8': '32px', '10': '40px', '12': '48px', '16': '64px' },
    },
  },
  plugins: [require('@tailwindcss/typography')],
}
