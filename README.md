# Nest Starter

A simple, good-looking starter website for whatever you make. Three pages (home, about and
contact), built with Next.js and Tailwind CSS. No accounts, keys or database needed.

## Run it

You need Node.js 22 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Make it yours

- **Words, name and contact details:** `site.ts`. Every text on the main pages is in there.
- **Colours:** the list at the top of `app/globals.css`. Change `--brand`, `--brand-hover`
  and the two tints, and the artwork follows.
- **Logo:** `components/header.tsx`, and `app/icon.svg` for the browser tab. The picture for
  shared links, `app/opengraph-image.tsx`, has its own copy of the logo and the colours.
- **Artwork:** `<Mosaic seed={7} … />`. Another number gives another picture. Replace it with
  your own photos whenever you like.

## Put it online

Import the repository on [Vercel](https://vercel.com/new) and press Deploy. There is nothing
to configure. Hosting somewhere else? Set `url` in `site.ts`.
