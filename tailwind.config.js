/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        /**
         * The palette is lifted straight off Pat's own salon.
         *
         * Her backdrop is a wall of pink cherry-blossom, her sign reads "Hair
         * Palace" in gold, and there's a deep burgundy rose in the flower wall.
         * So `rose` is a true sakura pink (the primary — a hair PALACE should
         * read girly-glam before anything else), `champagne` is her gold, `wine`
         * is that burgundy rose, `lilac` a soft orchid from the wisteria in the
         * wall, and `plum` is the ink so nothing is pure grey-black.
         *
         * Token names are shared with the wider REACHLY component kit; only the
         * values are hers. Deliberately far from LauLau's espresso-and-gold and
         * from DaB's cooler rose — three sites, three unmistakable looks.
         */
        shell: {
          50: '#fffdfc',
          100: '#fff7f5',
          200: '#ffedf1',
          300: '#fcdfe8',
        },
        rose: {
          50: '#fff1f5',
          100: '#ffe2eb',
          200: '#fdc6d8',
          300: '#f8a4c1',
          400: '#f279a6',
          500: '#e85592',
          600: '#d13a7b',
          700: '#ac2a63',
        },
        plum: {
          900: '#2c0f22',
          800: '#3d1830',
          700: '#52233f',
          600: '#6f3557',
          500: '#8f5174',
          400: '#b07d9a',
          300: '#cda3bb',
        },
        lilac: {
          200: '#ece0fb',
          300: '#d4bff3',
          400: '#b493ea',
          500: '#9670dc',
        },
        coral: {
          300: '#ffc0a6',
          400: '#ff9575',
          500: '#f56f47',
        },
        wine: {
          500: '#9c2044',
          600: '#7a1636',
        },
        /** Her gold. Richer than DaB's — this is the "Palace" in the name. */
        champagne: {
          200: '#f7eccf',
          300: '#e9cf94',
          400: '#d3ac5c',
          500: '#b98f39',
        },
      },
      fontFamily: {
        display: ['"Fraunces"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      /**
       * The colour/opacity modifier (`border-plum-900/12`) resolves against this
       * scale, and Tailwind's default jumps 5 → 10 → 20. On a pale page the
       * hairlines that hold the layout together live between 6% and 15%, so
       * those steps are added rather than rounded to something heavier.
       */
      opacity: {
        6: '0.06',
        8: '0.08',
        12: '0.12',
        15: '0.15',
        65: '0.65',
        70: '0.7',
        85: '0.85',
        97: '0.97',
      },
      boxShadow: {
        petal: '0 24px 60px -28px rgba(209, 58, 123, 0.45)',
        lift: '0 30px 70px -32px rgba(44, 15, 34, 0.34)',
        gold: '0 20px 50px -26px rgba(185, 143, 57, 0.5)',
        inset: 'inset 0 1px 0 rgba(255,255,255,0.7)',
      },
      backgroundImage: {
        'petal-mesh':
          'radial-gradient(at 10% 6%, rgba(253,198,216,0.6) 0px, transparent 55%), radial-gradient(at 90% 2%, rgba(212,191,243,0.42) 0px, transparent 50%), radial-gradient(at 74% 92%, rgba(233,207,148,0.3) 0px, transparent 55%)',
      },
      keyframes: {
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        float: {
          '0%,100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-9px)' },
        },
        pulseRing: {
          '0%': { transform: 'scale(0.9)', opacity: '0.6' },
          '100%': { transform: 'scale(1.75)', opacity: '0' },
        },
        /** The gloss that sweeps the logo tile — braids and wigs are all about shine. */
        glint: {
          '0%,72%': { transform: 'translateX(-160%) skewX(-18deg)' },
          '100%': { transform: 'translateX(260%) skewX(-18deg)' },
        },
        sway: {
          '0%,100%': { transform: 'rotate(-5deg)' },
          '50%': { transform: 'rotate(5deg)' },
        },
      },
      animation: {
        shimmer: 'shimmer 3.5s linear infinite',
        float: 'float 7s ease-in-out infinite',
        pulseRing: 'pulseRing 2.2s ease-out infinite',
        glint: 'glint 4.5s ease-in-out infinite',
        sway: 'sway 5s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
