import type { Config } from "tailwindcss";

/** Colours are CSS variables: the accent comes from site.ts, the rest from app/globals.css. */
const color = (name: string) => `color-mix(in srgb, var(--${name}) calc(<alpha-value> * 100%), transparent)`;

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  /** No hover colours that stick after a tap on a phone. */
  future: { hoverOnlyWhenSupported: true },
  theme: {
    extend: {
      colors: {
        ink: color("ink"),
        muted: color("muted"),
        paper: color("paper"),
        mist: color("mist"),
        line: color("line"),
        accent: color("accent"),
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-geist-mono)", "ui-monospace", "monospace"],
      },
    },
  },
  plugins: [],
};

export default config;
