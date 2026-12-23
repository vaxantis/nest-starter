# Nest Starter

A starter website for whatever you make, built with Next.js and Tailwind CSS. No accounts,
keys or database needed.

Seven pages: home, services, work, pricing, journal, about and contact. Every project and
every article also gets its own page.

## Run it

You need Node.js 22 or newer.

```bash
npx create-next-app -e https://github.com/vaxantis/nest-starter my-website
cd my-website
npm run dev
```

Cloned the repository instead? Run `npm install` first.

Open http://localhost:3000.

## Make it yours

- **Name, words, colour and contact details:** `site.ts`. The colour is `accent`. Text on top of
  it is black, so pick something light or vivid.
- **Projects and articles:** `content/work.ts` and `content/journal.ts`. Copy a block to add
  one, and its page appears by itself.
- **Home page:** it presents this starter. Change its words in `site.ts`, and take out the parts
  you don't need, such as the editor, in `app/page.tsx`.
- **Logo:** `components/header.tsx`, and `app/icon.tsx` for the browser tab.
- **Covers:** the big words that stand in for photos come from `components/cover.tsx`. Replace
  them with your own photos whenever you like.
- **Contact form:** it opens the visitor's own email app with the message filled in, so there
  is no server to set up.

## Put it online

Import the repository on [Vercel](https://vercel.com/new) and press Deploy. There is nothing
to configure. Hosting somewhere else? Set `url` in `site.ts`.

## License

[MIT](LICENSE). Use it for anything, also for paid work. Keep the license text with the code.
