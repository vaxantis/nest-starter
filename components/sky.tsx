/** A blue sky with flat clouds. It opens every page, and closes most of them. */
export function Sky({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <section className={`on-sky relative isolate overflow-hidden bg-brand text-center text-white ${className}`}>
      {children}
      <CloudBank />
    </section>
  );
}

/** Loose clouds that drift slowly. They keep clear of the text in the middle. */
export function Clouds() {
  return (
    <div aria-hidden="true" className="absolute inset-0 -z-10">
      <Cloud className="drift left-[3%] top-[24%] w-44 max-lg:hidden" />
      <Cloud className="drift-slow right-[4%] top-[17%] w-56 max-lg:hidden" />
      <Cloud className="drift-slow left-[11%] top-[58%] w-28 max-xl:hidden" />
      <Cloud className="drift right-[13%] top-[55%] w-24 max-xl:hidden" />
    </div>
  );
}

function Cloud({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 200 100" className={`absolute fill-white ${className}`}>
      <path d="M30 100A30 30 0 0 1 30 40A28 28 0 0 1 62 30A48 48 0 0 1 152 49A28.5 28.5 0 1 1 170 100Z" />
    </svg>
  );
}

/** The bank of clouds along the bottom, which runs over into the white page. */
function CloudBank() {
  const back = [[40, 70], [170, 95], [330, 75], [470, 110], [640, 80], [800, 70], [960, 105], [1120, 80], [1270, 100], [1410, 75]];
  const front = [[0, 72], [120, 68], [240, 88], [360, 70], [480, 76], [600, 68], [720, 92], [840, 72], [960, 68], [1080, 84], [1200, 70], [1320, 78], [1440, 72]];

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1440 150"
      preserveAspectRatio="xMidYMax slice"
      className="-mb-px block h-28 w-full md:h-40"
    >
      <g className="fill-brand-tint-strong">
        {back.map(([x, r]) => (
          <circle key={x} cx={x} cy={140} r={r} />
        ))}
      </g>
      <g className="fill-paper">
        {front.map(([x, r]) => (
          <circle key={x} cx={x} cy={150} r={r} />
        ))}
        <rect y={125} width={1440} height={25} />
      </g>
    </svg>
  );
}
