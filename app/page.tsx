import Link from "next/link";
import { CopyCommand } from "@/components/copy-command";
import { LiveEditor } from "@/components/live-editor";
import { PageThumb } from "@/components/page-thumb";
import { site } from "@/site";

const pages = [{ label: "Home", href: "/" }, ...site.nav, { label: "Contact", href: "/contact" }];

const heading = "text-balance text-[clamp(2rem,4.2vw,3.25rem)] font-semibold leading-[1.02] tracking-[-0.045em]";

export default function HomePage() {
  return (
    <div className="mx-auto max-w-[1200px] md:border-x md:border-line">
      <section className="px-5 pb-16 pt-20 text-center md:px-8 md:pt-28">
        <h1 className="mx-auto max-w-[13ch] text-balance text-[clamp(3rem,7.6vw,6rem)] font-semibold leading-[0.95] tracking-[-0.055em]">
          Start with a finished website
        </h1>
        <p className="mx-auto mt-6 max-w-[34rem] text-balance text-lg text-muted md:text-xl">
          Seven pages in Next.js, free to use. Change one file, put it online and get on with your day.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a
            href={site.repo}
            className="flex h-12 items-center rounded-md bg-accent px-6 font-medium text-ink transition-colors hover:bg-ink hover:text-white"
          >
            Get the code
          </a>
          <CopyCommand command={`npx create-next-app -e ${site.repo}`} />
        </div>
      </section>

      <section aria-label="Try it" className="border-t border-line bg-[radial-gradient(rgb(var(--ink)/0.14)_1px,transparent_1px)] [background-size:16px_16px] px-4 pb-14 pt-8 md:px-8 md:pb-20">
        <LiveEditor />
      </section>

      <section className="border-t border-line">
        <div className="px-5 py-16 text-center md:px-8 md:py-24">
          <h2 className={heading}>Every page you need, none you don’t</h2>
          <ul className="mt-12 grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-4 lg:grid-cols-7">
            {pages.map((page) => (
              <li key={page.href} className="max-sm:last:col-span-2 max-sm:last:mx-auto max-sm:last:w-[calc(50%-0.5rem)]">
                <Link href={page.href} className="group block text-[15px] font-medium">
                  <PageThumb name={page.label} />
                  <span className="mt-3 block">{page.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="grid border-t border-line text-center max-lg:divide-y lg:grid-cols-3 lg:divide-x divide-line">
          <Feature title="Write once, get a page" text="Add a project or an article to a list. Its page, its link and its place in the sitemap follow.">
            <div className="w-full max-w-[17rem] font-mono text-[13px]">
              <div className="rounded-md bg-ink px-4 py-3 text-white">slug: &quot;first-loaf&quot;</div>
              <div className="mx-auto h-6 w-px bg-ink" />
              <div className="rounded-md border border-ink/15 bg-paper px-4 py-3">
                /journal/<span className="bg-accent/25">first-loaf</span>
              </div>
            </div>
          </Feature>
          <Feature title="Sharp on every screen" text="Built for phones first, checked from 320 pixels up to a wide desktop.">
            <div className="flex items-end">
              <div className="h-28 w-44 rounded-md border border-ink/20 bg-paper p-2.5">
                <div className="h-1.5 w-1/2 bg-ink" />
                <div className="mt-2 grid h-[4.75rem] grid-cols-3 gap-1.5">
                  <div className="col-span-2 bg-accent" />
                  <div className="bg-ink/15" />
                </div>
              </div>
              <div className="-ml-6 h-24 w-12 rounded-md border border-ink/20 bg-paper p-1.5 shadow-[0_0_0_3px_rgb(var(--mist))]">
                <div className="h-1.5 w-2/3 bg-ink" />
                <div className="mt-1.5 h-10 bg-accent" />
                <div className="mt-1.5 h-4 bg-ink/15" />
              </div>
            </div>
          </Feature>
          <Feature title="Nothing to sign up for" text="No accounts, no keys and no database. Copy it and it runs.">
            <ul className="space-y-2 text-2xl font-medium tracking-[-0.03em]">
              {["Database", "API keys", "Monthly bill"].map((item) => (
                <li key={item} className="text-ink">
                  <s className="decoration-accent decoration-2">{item}</s>
                </li>
              ))}
            </ul>
          </Feature>
        </div>
      </section>

      <section className="border-t border-line px-5 py-16 text-center md:px-8 md:py-24">
        <h2 className={heading}>Online in three steps</h2>
        <ol className="mt-12 grid gap-10 md:grid-cols-3 md:gap-6">
          <Step n={1} title="Copy it" text="One command puts the whole site on your computer." code="npx create-next-app" />
          <Step n={2} title="Make it yours" text="Your name, your words and your colour." code="site.ts" />
          <Step n={3} title="Put it online" text="Push it to GitHub and import it on Vercel." code="git push" />
        </ol>
      </section>

      <section className="border-t border-line bg-accent px-5 py-20 text-center text-ink md:px-8 md:py-28">
        <p className="text-[clamp(7rem,22vw,17rem)] font-semibold leading-[0.8] tracking-[-0.07em]">€0</p>
        <h2 className="mx-auto mt-8 max-w-[30rem] text-balance text-xl font-medium md:text-2xl">
          Use it for yourself or for a client. Change it, sell what you make with it, keep all the money.
        </h2>
        <a
          href={site.repo}
          className="mt-8 inline-flex h-12 items-center rounded-md bg-ink px-6 font-medium text-white transition-colors hover:bg-white hover:text-ink"
        >
          Get the code
        </a>
      </section>
    </div>
  );
}

function Feature({ title, text, children }: { title: string; text: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col">
      <div aria-hidden="true" className="flex h-56 items-center justify-center bg-mist px-5">
        {children}
      </div>
      <div className="px-6 pb-10 pt-7">
        <h3 className="text-xl font-semibold tracking-[-0.03em]">{title}</h3>
        <p className="mx-auto mt-2 max-w-[22rem] text-balance text-muted">{text}</p>
      </div>
    </div>
  );
}

function Step({ n, title, text, code }: { n: number; title: string; text: string; code: string }) {
  return (
    <li>
      <span aria-hidden="true" className="mx-auto flex size-9 items-center justify-center rounded-md bg-accent font-semibold">
        {n}
      </span>
      <h3 className="mt-4 text-xl font-semibold tracking-[-0.03em]">{title}</h3>
      <p className="mx-auto mt-2 max-w-[20rem] text-balance text-muted">{text}</p>
      <code className="mt-4 inline-block rounded-md border border-line bg-mist px-3 py-1.5 text-sm">{code}</code>
    </li>
  );
}
