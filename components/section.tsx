type SectionProps = { title: string; intro?: string; children: React.ReactNode };

/** A centred title with content below it. */
export function Section({ title, intro, children }: SectionProps) {
  return (
    <section className="wrap section">
      <div className="mx-auto max-w-[40rem] text-center">
        <h2 className="title-lg">{title}</h2>
        {intro && <p className="lede mt-5 text-balance">{intro}</p>}
      </div>
      <div className="mt-12 md:mt-16">{children}</div>
    </section>
  );
}
