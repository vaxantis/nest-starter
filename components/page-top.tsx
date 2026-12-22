type PageTopProps = { title: string; intro: string; children?: React.ReactNode };

/** The title at the top of a page. */
export function PageTop({ title, intro, children }: PageTopProps) {
  return (
    <section className="border-b border-line px-5 py-20 text-center md:px-8 md:py-28">
      <h1 className="title-xl mx-auto max-w-[14ch]">{title}</h1>
      <p className="mx-auto mt-6 max-w-[34rem] text-balance text-lg text-muted md:text-xl">{intro}</p>
      {children}
    </section>
  );
}
