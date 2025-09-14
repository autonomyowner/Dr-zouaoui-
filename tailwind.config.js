/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Wood premium brown tones
        wood: {
          50: '#faf8f5',
          100: '#f5f0e8',
          200: '#e8ddd0',
          300: '#d4c4b0',
          400: '#b8a088',
          500: '#9c7c5f',
          600: '#8b6f47',
          700: '#6b5538',
          800: '#4a3c26',
          900: '#2d2417',
        },
        // Gold luxury tones
        gold: {
          50: '#fffdf7',
          100: '#fff9e6',
          200: '#fff2cc',
          300: '#ffe699',
          400: '#ffd966',
          500: '#ffcc33',
          600: '#e6b800',
          700: '#cc9900',
          800: '#b38600',
          900: '#996600',
        },
        // Clean white tones
        cream: {
          50: '#fefefe',
          100: '#fdfdfd',
          200: '#fafafa',
          300: '#f7f7f7',
          400: '#f0f0f0',
          500: '#e8e8e8',
          600: '#d6d6d6',
          700: '#b8b8b8',
          800: '#9a9a9a',
          900: '#7c7c7c',
        }
      },
      fontFamily: {
        'elegant': ['Playfair Display', 'serif'],
        'modern': ['Inter', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-elegant': 'linear-gradient(to bottom right, var(--tw-gradient-stops))',
      },
    },
  },
  plugins: [],
} 