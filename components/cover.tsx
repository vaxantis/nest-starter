const looks = {
  accent: "bg-accent text-ink",
  ink: "bg-ink text-accent",
  tint: "bg-accent/25 text-ink",
  paper: "dots text-ink",
};

export type CoverLook = keyof typeof looks;

type CoverProps = { word: string; look: CoverLook; className?: string };

/** A word in huge letters, cut off at the bottom. It stands in for a photo until you have one. */
export function Cover({ word, look, className = "aspect-[3/2]" }: CoverProps) {
  return (
    <div aria-hidden="true" className={`relative ${looks[look]} ${className}`}>
      <div className="absolute inset-0 overflow-hidden [container-type:size]">
        <span
          className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-[26%] whitespace-nowrap pr-[0.07em] font-bold leading-none tracking-[-0.07em]"
          style={{ fontSize: `min(${Math.round(140 / Math.max(3, word.length))}cqw, 105cqh)` }}
        >
          {word}
        </span>
      </div>
    </div>
  );
}
