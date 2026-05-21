import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#ffffff',
        foreground: '#000000',
        primary: {
          DEFAULT: '#d4183d', // Primary CTA (red)
        },
        secondary: {
          DEFAULT: '#88c9f7', // Secondary Accent (light blue)
        },
        accent: {
          DEFAULT: '#030213', // Border/Accent (dark)
        },
        muted: {
          DEFAULT: '#ececf0', // Muted background/accent
        },
        border: {
          DEFAULT: '#030213', // Border (dark)
        }
      },
      fontFamily: {
        sans: ['ui-sans-serif', 'system-ui', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'Roboto', 'sans-serif'],
      },
      spacing: {
        xs: '3.5px',
        sm: '7px',
        md: '14px',
        lg: '21px', // Base spacing unit
        xl: '42px',
        '2xl': '56px',
        '3xl': '63px',
        '4xl': '70px',
        '5xl': '112px',
      },
      borderRadius: {
        subtle: '3px',
        'subtle-lg': '3.5px',
        'btn-sm': '6.75px',
        'btn-lg': '12.75px',
        'card-custom': '14px',
      },
      boxShadow: {
        'card': 'rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.1) 0px 4px 6px -4px',
      },
      fontSize: {
        'h1': ['63px', { lineHeight: '63px', letterSpacing: '-1.575px' }],
        'h2': ['42px', { lineHeight: '42px', letterSpacing: '-1.05px' }],
        'body-custom': ['15.75px', { lineHeight: '24.5px' }],
      }
    },
  },
  plugins: [],
};
export default config;
