"use client";

import { useEffect, useState } from "react";
import { Cover } from "@/components/cover";
import { site as config } from "@/site";

type Site = { name: string; title: string; text: string; accent: string };

/** Made-up businesses, to show how different the same site can feel. */
const examples: Record<string, Site> = {
  Bakery: { name: "Crumb", title: "Fresh bread, every day", text: "Gone by noon.", accent: config.accent },
  Studio: { name: "Plot", title: "Houses with good light", text: "Careful buildings.", accent: "#FF7AB8" },
  "Bike shop": { name: "Spoke", title: "We fix what rattles", text: "Walk in, ride out.", accent: "#FFC400" },
  Pool: { name: "Lane 4", title: "Swim before breakfast", text: "Open from 6:30.", accent: "#38B6FF" },
};

const accents = [...new Set(Object.values(examples).map((example) => example.accent))];

/** A small copy of site.ts that you can type in, next to the site it makes. */
export function LiveEditor() {
  const [site, setSite] = useState(examples.Bakery);
  const [chosen, setChosen] = useState("Bakery");

  // The colour is for trying out: the site gets its own back when you leave this page.
  useEffect(() => () => document.documentElement.style.setProperty("--accent", config.accent), []);

  function change(next: Partial<Site>) {
    setSite({ ...site, ...next });
    if (next.accent) document.documentElement.style.setProperty("--accent", next.accent);
  }

  return (
    <div>
      <div role="group" aria-label="Example" className="flex flex-wrap justify-center gap-1 pb-5">
        {Object.entries(examples).map(([label, example]) => (
          <button
            key={label}
            type="button"
            aria-pressed={chosen === label}
            onClick={() => {
              setChosen(label);
              change(example);
            }}
            className="h-10 rounded-md px-4 text-[15px] text-muted transition-colors hover:text-ink aria-pressed:bg-ink aria-pressed:text-white"
          >
            {label}
          </button>
        ))}
      </div>

      <div className="grid overflow-hidden rounded-xl border border-ink/15 bg-paper shadow-[0_1px_2px_rgb(0_0_0/0.06),0_24px_48px_-24px_rgb(0_0_0/0.22)] lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <div className="flex min-w-0 flex-col border-line bg-mist max-lg:border-b lg:border-r">
          <div className="flex h-11 items-center border-b border-line px-5 font-mono text-[13px]">site.ts</div>
          <div className="flex flex-1 flex-col justify-center overflow-x-auto py-5 font-mono text-base leading-[2.15] lg:text-[15px] lg:leading-[2.6]">
            <Line n={1}>
              <span className="text-muted">export const</span> site = {"{"}
            </Line>
            <Line n={2}>
              <Text name="name" value={site.name} onChange={(name) => change({ name })} />
            </Line>
            <Line n={3}>
              <Text name="title" value={site.title} onChange={(title) => change({ title })} />
            </Line>
            <Line n={4}>
              <Text name="text" value={site.text} onChange={(text) => change({ text })} />
            </Line>
            <Line n={5}>
              &nbsp;&nbsp;accent: &quot;{site.accent}&quot;,
            </Line>
            <Line n={6}>{"};"}</Line>
          </div>
          <div className="flex items-center gap-2 border-t border-line px-5 py-4">
            {accents.map((accent) => (
              <button
                key={accent}
                type="button"
                aria-label={`Colour ${accent}`}
                aria-pressed={site.accent === accent}
                onClick={() => change({ accent })}
                className="size-9 shrink-0 rounded-md border-2 border-transparent bg-clip-content p-0.5 aria-pressed:border-ink"
                style={{ backgroundColor: accent }}
              />
            ))}
            <span className="ml-2 text-[15px] text-muted">Type in the file, or pick a colour</span>
          </div>
        </div>

        <Preview site={site} />
      </div>
    </div>
  );
}

function Line({ n, children }: { n: number; children: React.ReactNode }) {
  return (
    <div className="flex whitespace-pre">
      <span aria-hidden="true" className="w-7 shrink-0 select-none pr-2 text-right text-ink/35 sm:w-12 sm:pr-4">
        {n}
      </span>
      <div>{children}</div>
    </div>
  );
}

function Text({ name, value, onChange }: { name: string; value: string; onChange: (value: string) => void }) {
  return (
    <label>
      &nbsp;&nbsp;{name}: &quot;
      <input
        aria-label={`Example ${name}`}
        value={value}
        maxLength={34}
        spellCheck={false}
        onChange={(event) => onChange(event.target.value)}
        className="rounded-sm bg-accent/20 outline-offset-0 hover:bg-accent/30"
        style={{ width: `${Math.max(3, value.length)}ch` }}
      />
      &quot;,
    </label>
  );
}

function Preview({ site }: { site: Site }) {
  return (
    <div className="flex min-w-0 flex-col">
      <div className="flex h-11 items-center gap-1.5 border-b border-line px-5">
        <span className="size-2.5 rounded-full bg-line" />
        <span className="size-2.5 rounded-full bg-line" />
        <span className="size-2.5 rounded-full bg-line" />
      </div>
      <div className="flex items-center justify-between gap-6 px-6 py-4 text-sm">
        <span className="min-w-0 break-words font-semibold">{site.name || "Your name"}</span>
        <span aria-hidden="true" className="flex gap-4 text-muted">
          <span>Work</span>
          <span>About</span>
          <span>Contact</span>
        </span>
      </div>
      <div className="px-6 pb-8 pt-6 text-center">
        <p className="mx-auto max-w-[12ch] text-balance break-words text-[2.5rem] font-semibold leading-[1] tracking-[-0.045em] sm:text-5xl">
          {site.title || "Your title"}
        </p>
        <p className="mt-3 break-words text-muted">{site.text}</p>
        <span className="mt-5 inline-block rounded-md bg-accent px-4 py-2 text-sm font-medium">Say hello</span>
      </div>
      <div aria-hidden="true" className="grid min-h-48 flex-1 grid-cols-[2fr_1fr] overflow-hidden border-t border-line">
        <Cover word={site.name} look="accent" className="" />
        <div className="grid grid-rows-2">
          <div className="bg-ink" />
          <div className="bg-accent/25" />
        </div>
      </div>
    </div>
  );
}
