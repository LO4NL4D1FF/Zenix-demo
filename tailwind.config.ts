import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        primary: '#0EA5E9',
        'light-sky': '#7DD3FC',
        navy: '#1E3A8A',
        'bg-secondary': '#F7F7F7',
        'text-primary': '#1E3A8A',
        'text-secondary': '#777777',
        success: '#10B981',
        warning: '#F59E0B',
        error: '#EF4444',
      },
      fontFamily: {
        sans: ['Nunito', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

export default config;
