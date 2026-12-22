# Progress

The full plan is in [docs/build-plan.md](docs/build-plan.md). One phase per session: start
with the first phase that isn't ticked.

## Phases

- [x] Phase 1: Repository and foundation
- [ ] Phase 2: Accounts, sign-in, workspaces and roles
- [ ] Phase 3: Email
- [ ] Phase 4: Admin studio and UI kit
- [ ] Phase 5: Protection
- [ ] Phase 6: Files, jobs and status
- [ ] Phase 7: Public site shell and rebranding
- [ ] Phase 8: Billing with Stripe (only when Milan says so)
- [ ] Phase 9: Buyer docs and developer experience
- [ ] Phase 10: Selling
- [ ] Phase 11: Launch

## Decisions by Milan

These win over docs/build-plan.md where they differ.

- 2026-12-22: **Next.js 16**, not 15. Security updates for 15 are reported to end on
  31 January 2027. In Next 16, `middleware.ts` is called `proxy.ts`, and `next lint` no
  longer exists, so `npm run lint` runs ESLint directly.
- 2026-12-22: **Buyers get a separate, clean repository** in phase 10, without the build
  plan, this file or the commit history.
- 2026-12-22: `vaxantis/DevNest` may be read as a technical example. Read only, and never
  copy its content.
- 2026-12-22: The repository is `vaxantis/nest-starter`. The plan says `devnest-starter`.

## Assumptions

- The package name is still `devnest-starter`, as in the plan.
- TypeScript stays on 6.0, because the Next.js ESLint rules don't support 7 yet.
- `db:migrate` and `db:seed` run `tsx` with `--conditions=react-server`. Without it, the
  `server-only` guard in `db/index.ts` stops the scripts.
- `typecheck` runs `next typegen` first, so it also works before the first build.
- On Vercel, a build without `DATABASE_URL` fails on purpose.
- The database itself refuses emails with capital letters, as a safety net against double
  accounts.
- `package.json` has an `overrides` entry for `esbuild`. `drizzle-kit` pulls in an old
  version with a known security problem.

## Session log

- 2026-12-22, phase 1: app, database client, schema and first migration, tests, security
  headers, style tokens, placeholder home page and CI. Not tried yet: a real Neon database
  and a deploy to Vercel.
