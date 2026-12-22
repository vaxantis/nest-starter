"use client";

import { useState } from "react";

/** White text stays readable on every one of these. */
const colours = [
  { name: "Sky", brand: "46 98 240", hover: "29 78 216", tint: "238 243 255", strong: "220 230 253" },
  { name: "Lilac", brand: "124 58 237", hover: "109 40 217", tint: "245 243 255", strong: "233 226 254" },
  { name: "Rose", brand: "200 30 90", hover: "165 20 72", tint: "255 241 245", strong: "254 220 231" },
  { name: "Clay", brand: "186 68 18", hover: "154 52 18", tint: "255 246 238", strong: "254 226 206" },
  { name: "Leaf", brand: "21 122 66", hover: "20 98 54", tint: "238 251 243", strong: "208 243 220" },
];

const asCss = (colour: (typeof colours)[number]) => ({
  "--brand": colour.brand,
  "--brand-hover": colour.hover,
  "--brand-tint": colour.tint,
  "--brand-tint-strong": colour.strong,
});

/** Lets people try a colour on the whole site, and copy it into app/globals.css. */
export function ColourPicker() {
  const [chosen, setChosen] = useState(colours[0]);
  const [message, setMessage] = useState("");

  function choose(colour: (typeof colours)[number]) {
    setChosen(colour);
    setMessage("");
    for (const [name, value] of Object.entries(asCss(colour))) {
      document.documentElement.style.setProperty(name, value);
    }
  }

  async function copy() {
    const lines = Object.entries(asCss(chosen)).map(([name, value]) => `${name}: ${value};`);
    try {
      await navigator.clipboard.writeText(lines.join("\n"));
      setMessage("Copied. Paste it over the same four lines in app/globals.css.");
    } catch {
      setMessage("Your browser didn’t allow copying.");
    }
  }

  return (
    <div className="flex flex-col items-center">
      <div role="group" aria-label="Colour" className="flex flex-wrap justify-center gap-2 sm:gap-4">
        {colours.map((colour) => (
          <button
            key={colour.name}
            type="button"
            aria-pressed={colour === chosen}
            onClick={() => choose(colour)}
            className="group flex w-14 flex-col items-center gap-3 rounded-control py-2 text-sm text-muted aria-pressed:font-medium aria-pressed:text-ink sm:w-20"
          >
            <span
              className="size-12 rounded-full ring-2 ring-transparent ring-offset-4 ring-offset-paper transition group-hover:ring-edge group-aria-pressed:ring-ink sm:size-16"
              style={{ backgroundColor: `rgb(${colour.brand})` }}
            />
            {colour.name}
          </button>
        ))}
      </div>
      <button
        type="button"
        onClick={copy}
        className="mt-8 h-11 rounded-control border border-line bg-paper px-5 font-medium transition-colors hover:bg-mist"
      >
        Copy this colour
      </button>
      <p role="status" className="mt-4 min-h-6 text-center text-muted">
        {message}
      </p>
    </div>
  );
}
