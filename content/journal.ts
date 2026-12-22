type Block = string | { heading: string };

type Article = { slug: string; title: string; summary: string; date: string; seed: number; body: Block[] };

/** Your articles, newest first. A plain text is a paragraph, { heading } is a title in between. */
export const articles: Article[] = [
  {
    slug: "make-it-yours",
    title: "Make this site yours in an afternoon",
    summary: "Where the words, colours and pictures live, and what to change first.",
    date: "2026-12-22",
    seed: 14,
    body: [
      "You don’t have to change everything at once. Start with the things people notice first, put the site online, and improve it from there.",
      { heading: "Start with the words" },
      "Open site.ts. The name, the contact details and the text of every main page are in that one file. The sample text tells you what belongs in each spot.",
      { heading: "Then pick a colour" },
      "Use the colour picker on the home page to try a few. When you like one, copy the four lines and paste them over the same lines in app/globals.css.",
      { heading: "Add your work last" },
      "Projects live in content/work.ts and articles in content/journal.ts. Copy a block, change the text, and the new page appears by itself.",
    ],
  },
  {
    slug: "write-like-you-talk",
    title: "Write like you talk",
    summary: "Four small habits that make any website easier to read.",
    date: "2026-12-22",
    seed: 31,
    body: [
      "Most people skim. They decide in a few seconds whether a page is for them, so the words have to work quickly.",
      { heading: "Read it out loud" },
      "If you stumble over a sentence, so will your reader. Cut it in two.",
      { heading: "Say it to one person" },
      "Picture someone you know and write to them. “You” is a better word than “our customers”.",
      { heading: "Put the answer first" },
      "Begin with what people came for. The background can follow for those who want it.",
      { heading: "Swap big words for facts" },
      "Anyone can call their work high quality. Say what you do that makes it so.",
    ],
  },
  {
    slug: "use-your-own-photos",
    title: "Use your own photos",
    summary: "The tile artwork is a good start. A real photo is better.",
    date: "2026-12-22",
    seed: 22,
    body: [
      "The patterns on this site are drawn in code, so every page has a picture from day one. When you have photos, use those.",
      { heading: "Daylight does most of the work" },
      "Stand near a window and switch off the lamps. A recent phone is good enough.",
      { heading: "Show the real thing" },
      "Your hands, your desk, the finished work. People can tell a stock photo from a real one.",
      { heading: "How to swap them in" },
      "Put the photo in a folder called public. Then replace a Mosaic in the page with the Image component from Next.js, and describe the photo in its alt text.",
    ],
  },
];

export function formatDate(date: string) {
  return new Date(date).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
}
