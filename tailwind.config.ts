import type { Config } from 'tailwindcss'

const config: Config = {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{vue,ts,js,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui'],
      },
      colors: {
        text: {
          primary: 'var(--text-primary)',
          secondary: 'var(--text-secondary)',
          tertiary: 'var(--text-tertiary)',
          inverted: 'var(--text-inverted)',
        },
        bg: {
          base: 'var(--bg-base)',
          primary: 'var(--bg-primary)',
          card: 'var(--bg-card)',
          border: 'var(--bg-card-border)',
        },
        state: {
          accent: 'var(--accent)',
          'accent--hover': 'var(--accent-hover)',
          control: 'var(--control)',
          'control--hover': 'var(--control-hover)',
        },
      },
      borderRadius: {
        sm: 'var(--radius-sm)',
        md: 'var(--radius-md)',
        lg: 'var(--radius-lg)',
      },
      boxShadow: {
        card: 'var(--shadow-card)',
        'card--hover': 'var(--shadow-card-hover)',
        fav: 'var(--shadow-fav)',
        'fav--hover': 'var(--shadow-fav-hover)',
      },
      fontSize: {
        'card-title': ['var(--fs-card-title)', { lineHeight: 'var(--lh-card-title)' }],
        'card-subtitle': ['var(--fs-card-subtitle)', { lineHeight: 'var(--lh-card-subtitle)' }],
        'card-rating': ['var(--fs-card-rating)', { lineHeight: 'var(--lh-card-rating)' }],
        'card-link': ['var(--fs-card-link)', { lineHeight: 'var(--lh-card-link)' }],
      },
    },
  },
  plugins: [],
}

export default config
