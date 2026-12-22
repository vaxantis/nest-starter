import type { Config } from "tailwindcss";

/**
 * Design tokens. The colour values are CSS variables in app/globals.css.
 * Names describe roles, not hues, so a rebrand only changes the values.
 */
const color = (name: string) => `rgb(var(--${name}) / <alpha-value>)`;

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: color("ink"),
        muted: color("muted"),
        subtle: color("subtle"),
        paper: color("paper"),
        mist: color("mist"),
        raised: color("raised"),
        stage: color("stage"),
        line: color("line"),
        edge: color("edge"),
        accent: color("accent"),
        brand: {
          DEFAULT: color("brand"),
          hover: color("brand-hover"),
          tint: color("brand-tint"),
          "tint-strong": color("brand-tint-strong"),
        },
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-geist-mono)", "ui-monospace", "monospace"],
      },
      borderRadius: {
        control: "12px",
        card: "16px",
        panel: "20px",
      },
    },
  },
  plugins: [],
};

export default config;
