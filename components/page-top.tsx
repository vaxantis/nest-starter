import { Clouds, Sky } from "./sky";

type PageTopProps = { title: string; intro: string; children?: React.ReactNode };

/** The top of every page: a title and a line of text in the sky. */
export function PageTop({ title, intro, children }: PageTopProps) {
  return (
    <Sky>
      <Clouds />
      <div className="wrap pb-10 pt-36 md:pb-14 md:pt-44">
        <h1 className="title-xl mx-auto max-w-[16ch]">{title}</h1>
        <p className="mx-auto mt-6 max-w-[36rem] text-balance text-lg leading-relaxed md:text-xl md:leading-relaxed">{intro}</p>
        {children}
      </div>
    </Sky>
  );
}
