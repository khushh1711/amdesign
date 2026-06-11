/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Pure, minimal color palette. No default Tailwind colors should be used.
        studio: {
          black: '#0A0A0A',      // Deep void black, not quite #000
          white: '#FAFAFA',      // Gallery wall white, easier on the eyes than #FFF
          gray: {
            light: '#E5E5E5',    // Plaster / light concrete
            DEFAULT: '#8A8A8A',  // Neutral architectural gray
            dark: '#1A1A1A',     // Charcoal / Steel
          }
        }
      },
      fontFamily: {
        // We will rely on a highly geometric or grotesque sans-serif. 
        // Think 'Helvetica Neue', 'Inter', or 'Manrope'. 
        sans: ['"Inter"', 'system-ui', 'sans-serif'], 
        // For large, elegant displays if needed (optional, keeping it purely sans is often more modern)
        display: ['"Helvetica Neue"', '"Inter"', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        // Standard tailwind tracking isn't wide enough for the "editorial" look.
        'tight-heading': '-0.02em', // For massive hero text
        'nav': '0.15em',            // Standard architectural spacing
        'editorial': '0.3em',       // Extreme tracking for sub-labels and the logo
      },
      transitionTimingFunction: {
        // The secret to "expensive" animations is custom cubic-beziers. 
        // This is a dramatic, smooth 'ease-out' that slows down gracefully at the end.
        'cinema': 'cubic-bezier(0.16, 1, 0.3, 1)', 
        'smooth': 'cubic-bezier(0.65, 0, 0.35, 1)',
      },
      transitionDuration: {
        '400': '400ms',
        '800': '800ms',
        '1200': '1200ms', // For slow page loads or background crossfades
      },
      height: {
        'svh': '100svh', // Modern viewport height that respects mobile browser bars
      }
    },
  },
  plugins: [],
}