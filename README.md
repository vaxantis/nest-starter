# DevNest Starter

A starter kit for SaaS products, built with Next.js, Postgres and Tailwind CSS.

It is being built in phases. The foundation is done: the app, the database, the tests and
CI. [PROGRESS.md](PROGRESS.md) shows what comes next.

## Run it

You need Node.js 22 or newer. You don't need any accounts, keys or a database server.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

The first time the app needs the database, it creates an embedded one in `.data/pglite`.
To change a setting, copy `.env.example` to `.env.local`. Every variable is explained there.

## Check it

```bash
npm run typecheck
npm test
DATABASE_URL=pglite:memory:// npm run build
```

`npm run lint` checks the code style. The tests use a database in memory, so they never
touch your local data.

## Change the database

1. Edit `db/schema.ts`.
2. Run `npm run db:generate` to write a migration to `db/migrations`.
3. Commit both.

The local database applies new migrations when it opens, so restart `npm run dev`. On
Vercel, the `vercel-build` script applies them before each build.

## If the local database breaks

This can happen when the dev server was killed. Stop the server, delete the `.data/pglite`
folder and start again. The folder holds development data only.
