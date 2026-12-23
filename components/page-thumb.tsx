/** Tiny drawings of the pages, one for each address. New pages borrow the one from the home page. */
const bar = "rounded-[1px] bg-ink";
const soft = "rounded-[1px] bg-ink/15";

const drawings: Record<string, React.ReactNode> = {
  "/": (
    <>
      <div className={`${bar} mx-auto h-1.5 w-3/5`} />
      <div className={`${bar} mx-auto mt-1 h-1.5 w-2/5`} />
      <div className="mx-auto mt-2 h-2 w-1/4 rounded-[1px] bg-accent" />
      <div className={`${soft} mt-3 flex-1`} />
    </>
  ),
  "/services": (
    <div className="grid flex-1 grid-rows-3 gap-1.5">
      {[0, 1, 2].map((row) => (
        <div key={row} className="grid grid-cols-2 gap-1.5">
          <div className={`${row === 1 ? "order-last bg-accent" : "bg-ink/15"} rounded-[1px]`} />
          <div className="self-center">
            <div className={`${bar} h-1`} />
            <div className={`${soft} mt-1 h-1 w-2/3`} />
          </div>
        </div>
      ))}
    </div>
  ),
  "/work": (
    <div className="grid flex-1 grid-cols-2 gap-1.5">
      <div className="rounded-[1px] bg-accent" />
      <div className={soft} />
      <div className={soft} />
      <div className={bar} />
    </div>
  ),
  "/pricing": (
    <div className="grid flex-1 grid-cols-3 items-end gap-1.5">
      <div className={`${soft} h-3/5`} />
      <div className="h-4/5 rounded-[1px] bg-accent" />
      <div className={`${soft} h-3/5`} />
    </div>
  ),
  "/journal": (
    <div className="flex flex-1 flex-col justify-between">
      {[3, 5, 4, 5].map((width, index) => (
        <div key={index} className="border-b border-ink/15 pb-1.5">
          <div className={index === 0 ? "h-1.5 rounded-[1px] bg-accent" : `${bar} h-1.5`} style={{ width: `${width * 18}%` }} />
        </div>
      ))}
    </div>
  ),
  "/about": (
    <>
      <div className="grid h-1/2 grid-cols-3 gap-1.5">
        <div className={soft} />
        <div className="rounded-[1px] bg-accent" />
        <div className={soft} />
      </div>
      <div className={`${bar} mt-3 h-1`} />
      <div className={`${soft} mt-1.5 h-1`} />
      <div className={`${soft} mt-1.5 h-1 w-3/4`} />
    </>
  ),
  "/contact": (
    <div className="mx-auto flex w-3/4 flex-1 flex-col gap-1.5">
      <div className="h-3 rounded-[1px] border border-ink/30" />
      <div className="flex-1 rounded-[1px] border border-ink/30" />
      <div className="h-3 rounded-[1px] bg-accent" />
    </div>
  ),
};

export function PageThumb({ href }: { href: string }) {
  return (
    <div aria-hidden="true" className="flex aspect-[4/5] flex-col rounded-md border border-ink/15 bg-paper p-3 transition-colors group-hover:border-ink">
      {drawings[href] ?? drawings["/"]}
    </div>
  );
}
