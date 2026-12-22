/**
 * Artwork made of simple tiles, in the colours of the site.
 * Every seed gives a different picture that always stays the same.
 */
const shapes = [
  "M0 0H100A100 100 0 0 1 0 100Z", // quarter circle
  "M0 0A100 100 0 0 1 100 100A100 100 0 0 1 0 0Z", // leaf
  "M0 0H100A50 50 0 0 1 0 0Z", // half circle
  "M0 100A100 100 0 0 1 100 0V50A50 50 0 0 0 50 100Z", // arch
  "M0 0A50 50 0 0 0 100 0ZM0 50A50 50 0 0 0 100 50Z", // two bowls
  "M50 0A50 50 0 0 1 50 100A50 50 0 0 1 50 0Z", // circle
];

/** Background and shape colour of a tile. */
const colours = [
  ["fill-brand-tint-strong", "fill-brand"],
  ["fill-brand", "fill-paper"],
  ["fill-stage", "fill-ink"],
  ["fill-ink", "fill-brand-tint-strong"],
  ["fill-stage", "fill-brand"],
  ["fill-brand", "fill-ink"],
  ["fill-brand-tint", "fill-brand-tint-strong"],
];

/** A small random number generator, so the picture is the same on every visit. */
function random(seed: number) {
  let state = seed * 2654435761;
  return (max: number) => {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) % max;
  };
}

function makeTiles(seed: number, count: number) {
  const pick = random(seed);
  let last = -1;

  return Array.from({ length: count }, () => {
    const shape = shapes[pick(shapes.length)];
    let colour = pick(colours.length);
    if (colour === last) colour = (colour + 1) % colours.length;
    last = colour;
    const [background, foreground] = colours[colour];
    return { shape, background, foreground, turn: pick(4) * 90 };
  });
}

type MosaicProps = {
  seed: number;
  tiles: number;
  /** Sets the number of columns, for example "grid-cols-4". */
  className: string;
  /** Tiles after this number are left out on phones. */
  tilesOnPhone?: number;
};

export function Mosaic({ seed, tiles, className, tilesOnPhone = tiles }: MosaicProps) {
  return (
    <div aria-hidden="true" className={`grid overflow-hidden rounded-panel ${className}`}>
      {makeTiles(seed, tiles).map(({ shape, background, foreground, turn }, index) => (
        // Each tile is 1px larger than its cell, so no hairline shows between them.
        <svg
          key={index}
          viewBox="0 0 100 100"
          className={`tile -mb-px block w-[calc(100%+1px)] ${index >= tilesOnPhone ? "max-md:hidden" : ""}`}
        >
          <rect width="100" height="100" className={background} />
          <path
            d={shape}
            className={foreground}
            style={{ "--turn": `${turn}deg`, "--delay": `${(index % 12) * 40}ms` } as React.CSSProperties}
          />
        </svg>
      ))}
    </div>
  );
}
