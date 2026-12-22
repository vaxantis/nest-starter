# Nest Starter

A starter website for whatever you make, built with Next.js and Tailwind CSS. No accounts,
keys or database needed.

Seven pages: home, services, work, pricing, journal, about and contact. Every project and
every article also gets its own page.

## Run it

You need Node.js 22 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Make it yours

- **Words, name and contact details:** `site.ts`.
- **Projects and articles:** `content/work.ts` and `content/journal.ts`. Copy a block to add
  one, and its page appears by itself.
- **Colours:** try them with the picker on the home page, copy your favourite and paste it
  over the same four lines in `app/globals.css`. Remove the picker from `app/page.tsx` before
  you launch.
- **Logo:** `components/header.tsx`, and `app/icon.svg` for the browser tab. The picture for
  shared links, `app/opengraph-image.tsx`, has its own copy of the colours.
- **Artwork:** `<Mosaic seed={5} … />`. Another number gives another picture. Replace it with
  your own photos whenever you like.
- **Contact form:** it opens the visitor's own email app with the message filled in, so there
  is no server to set up.

## Put it online

Import the repository on [Vercel](https://vercel.com/new) and press Deploy. There is nothing
to configure. Hosting somewhere else? Set `url` in `site.ts`.
