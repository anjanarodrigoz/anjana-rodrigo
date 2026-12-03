import type { Config } from "tailwindcss"

/** Colours are taken from the YouTube channel art: orange, navy and cream. */
export default {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        orange: "#FD5401",
        flame: "#FF7A1A",
        navy: "#00164D",
        cream: "#FDEED8",
        paper: "#FFF9F0",
        ink: "#0B1433",
      },
      fontFamily: {
        display: ['"Bricolage Grotesque"', "system-ui", "sans-serif"],
        sans: ['"Instrument Sans"', "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
} satisfies Config
