/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        showroom: {
          black: '#0B0B0B',
          charcoal: '#151515',
          surface: '#202020',
          gold: '#C9A45C',
          goldLight: '#E0C58A',
          cream: '#F5F2EA',
          muted: '#AAA69D',
          border: '#34312B',
        },
        /* Preserved k_H Restaurant tokens — isolated to [data-brand="restaurant"] */
        kh: {
          black: 'var(--kh-bg-canvas)',
          charcoal: 'var(--kh-surface-1)',
          elevated: 'var(--kh-surface-2)',
          red: 'var(--kh-red)',
          redHover: 'var(--kh-red-hover)',
          yellow: 'var(--kh-yellow)',
          cream: 'var(--kh-text-primary)',
          muted: 'var(--kh-text-muted)',
          border: 'var(--kh-border-subtle)',
          borderStrong: 'var(--kh-border-strong)',
          chefBlue: 'var(--kh-chef-blue)',
        },
      },
      fontFamily: {
        showroomDisplay: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        showroomSans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        display: ['Syne', '"Plus Jakarta Sans"', 'sans-serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        urdu: ['"Noto Nastaliq Urdu"', 'Tahoma', 'serif'],
      },
    },
  },
  plugins: [],
};
