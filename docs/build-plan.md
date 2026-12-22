> **Read [PROGRESS.md](../PROGRESS.md) too.** Milan changed some decisions after writing this
> plan (Next.js 16, the repository name, how buyers get the code). Where the two differ,
> PROGRESS.md wins. The rest of this file is the original plan, unchanged.

# Your job: build "DevNest Starter", a paid Next.js starter kit for SaaS products

Read this whole message before you do anything. It assumes you know nothing about the
people, the product or the decisions, so it spells out every step. When something here is
unclear or turns out to be wrong, stop and ask instead of guessing.

## 0. How to work with me

- I am **Milan Pinto da Silva**, founder and CEO of **DevNest**, a small software studio that
  builds websites, web apps and SaaS products for clients. DevNest is owned by **Pinto
  Holdings**. You are building a product that DevNest will sell.
- **Talk to me in Dutch.** Write all code, comments, commit messages, docs and UI text in English.
- Explain what you did in plain words: what changed, what you checked, what I need to do.
  Keep it short. No jargon without a one-line explanation.
- This build is spread over several sessions. **One phase per session** (section 9). At the
  start of every session, read `docs/build-plan.md` and `PROGRESS.md` in the repository (both
  are created in phase 1) and continue with the first phase that isn't ticked.
- When you need me (to create something, set a key, choose something), say exactly what to
  click, step by step, in Dutch. Then wait.

## 1. What the product is

**DevNest Starter** (working name "Nest Starter") is a starter kit: a complete, tested
Next.js codebase that a buyer copies to start their own SaaS product. Everything every SaaS
needs is already built, so the buyer only writes their own product.

The pitch: *"You write the product. The rest ships in the box."*

What's in the box:

1. **Sign-in by email code.** No passwords. A one-time 6-digit code arrives by email.
   Sessions per device, and sign-out everywhere.
2. **Workspaces, teams and roles.** A customer creates a workspace and invites colleagues by
   email. Roles per workspace: owner, admin, member. Every server action checks permissions.
3. **Postgres with Drizzle.** A typed schema and migrations that run on deploy. Local work
   and tests use an embedded database (PGlite), so there is nothing to install.
4. **Admin studio.** A private dashboard for the buyer's own staff, on a secret path they
   choose. Everyone else gets a normal 404 page.
5. **Email, logged.** Templates for sign-in codes, invites and alerts, sent through Resend
   (or SMTP), with a record of every email in the database.
6. **Activity log.** Who changed what and when, on every record.
7. **Protection built in.** Rate limits on sign-in and forms, a spam check, security
   headers, and hold-to-confirm buttons for anything destructive.
8. **Files, jobs and status.** Private file uploads, scheduled jobs, and an uptime monitor
   that opens and closes incidents by itself.

Who buys it: founders starting a SaaS, and agencies or freelancers who rebuild the same
sign-in and admin for every client. DevNest also uses it to start its own client projects.

There is a drawing of the concept on a design canvas:
https://claude.ai/artifact/21uc3fok4dYZzNAAVcjXoC. If you have tools to read Claude
artifacts, you may look at it. You don't need it to do the work.

## 2. Decisions already made

Don't reopen these unless I ask.

| Topic | Decision |
|---|---|
| Name | **DevNest Starter**. Package and repo name: `devnest-starter`. |
| Price | **Not decided.** Wherever a price appears, write `[PRICE]`. |
| License | Commercial, **per product**, any number of developers. |
| Open source | No. Paid only. |
| Billing (Stripe) | **Not in v1.** It comes later as phase 8, only when I say so. |
| Workspaces | Yes: owner, admin and member per workspace. |
| Selling | Through a merchant of record that handles EU VAT (Lemon Squeezy, Paddle or Polar). Chosen later; not your job now. |
| Delivery | Buyers get an invite to a private GitHub repo. A `create-devnest-starter` CLI comes later. |
| Repository | A new **private** repo: `vaxantis/devnest-starter`. |

## 3. Rules you must always follow

1. **Never ask me for secrets in the chat.** That means API keys, passwords and tokens. I set
   them myself, in Vercel or in the environment settings. If I paste one by accident, don't
   repeat it, and tell me to replace (rotate) it.
2. **Never invent facts.** That means no made-up customers, testimonials, numbers, prices,
   company details or claims. Write a placeholder in square brackets (`[PRICE]`,
   `[COMPANY NAME]`, `[ADDRESS]`) and tell me what to fill in. Sample data in a seed script
   or a mockup image is fine if it is clearly sample data.
3. **Don't create the repository yourself.** If `vaxantis/devnest-starter` doesn't exist
   yet, ask me to create it. If you have a tool that shows me a "new repository" form, use
   that. Never create it with the GitHub API.
4. **Git:**
   - I want finished work on `main`. If your environment tells you to work on a specific
     branch, commit there, push that branch, and also push it to main:
     `git push origin <branch>:main`.
   - Commit in small steps, with clear English messages that say why.
   - Never force-push `main`.
   - Never commit `.env` files, `.data/` or anything with a secret in it.
5. **Everything must pass before you push:**
   - `npm run typecheck`
   - `npm test`
   - `npm run build`
   - from phase 1 on, CI on GitHub.
   If something fails, fix it or tell me plainly what fails, with the error lines.
6. **Stay in scope.** Do one phase per session. Don't touch other repositories. Don't add
   dependencies you don't need, and say why for each one you add.
7. **Security is part of every feature,** not an extra:
   - Validate all input on the server with zod.
   - Check permissions in every server action and route.
   - Store only hashes of codes and tokens.
   - Never log secrets or codes in production.
8. **Accessibility:** real `<button>`, `<a>`, `<label>` and `<input>` elements, visible focus
   styles, text contrast of at least 4.5:1, and everything usable with a keyboard.
9. **Style rules** (section 7) apply to every screen.

## 4. Before phase 1: checks you do yourself

1. Run `node -v`. It must be 22 or newer. If it isn't, tell me.
2. Run `git remote -v` to confirm you're in `vaxantis/devnest-starter`. If you're in no repo
   or another repo, stop and ask me.
3. If the repo is empty, phase 1 starts from scratch. If it already has code, read
   `PROGRESS.md` and continue from there.

## 5. Tech stack (use exactly this)

| Part | Choice |
|---|---|
| Framework | Next.js 15 (App Router), React 19 |
| Language | TypeScript, `strict: true` |
| Styling | Tailwind CSS 3.4, colours as CSS variables (section 7) |
| Fonts | Geist and Geist Mono (the `geist` npm package, through `next/font`) |
| Database | Postgres. Production: Neon, through `@neondatabase/serverless` and `drizzle-orm/neon-serverless`. Development and tests: PGlite (`@electric-sql/pglite`) through `drizzle-orm/pglite`. |
| ORM and migrations | `drizzle-orm` and `drizzle-kit`. Migrations live in `db/migrations`. |
| Validation | `zod` |
| Email | Resend's HTTP API through `fetch` (no SDK needed), or SMTP through `nodemailer` |
| Files | `@vercel/blob`, private access |
| Tests | Vitest, against PGlite in memory |
| Hosting | Vercel, with Vercel Cron |
| CI | GitHub Actions |

## 6. Target layout of the repository

```
app/
  (marketing)/            public pages: home, pricing, privacy, terms
  (auth)/sign-in/         customer sign-in (email, then code)
  app/                    the signed-in product area ("your product")
  admin/                  internal admin route; only reachable through the secret path
  api/files/              signed-in file download
  api/cron/               scheduled jobs
  sitemap.ts  robots.ts  og/route.tsx  not-found.tsx  layout.tsx  globals.css
components/
  ui/                     buttons, fields, cards, tables, empty states, hold-to-confirm
  admin/                  admin shell and navigation
  app/                    product-area shell, workspace switcher
db/
  schema.ts  index.ts  migrations/
server/                   server-only logic: auth, workspaces, email, activity,
                          rate-limit, uploads, monitor, errors, config
  actions/                server actions, grouped by area
lib/                      shared helpers that are safe in the browser
scripts/                  migrate.ts, seed.ts
tests/                    Vitest tests, setup.ts, stubs/
docs/                     build-plan.md (this prompt), buyer docs (phase 9)
starter.config.ts         one place for name, colours, logo, email sender, URLs
middleware.ts             secret admin path
PROGRESS.md               phase checklist and session log
```

Every file under `server/` starts with `import "server-only";`.

## 7. Style rules (DevNest's look; the buyer can rebrand it in `starter.config.ts`)

**Colours** (CSS variables in `globals.css`, exposed in `tailwind.config.ts`):

| Token | Hex | Used for |
|---|---|---|
| `ink` | `#0F0F11` | text |
| `muted` | `#52525B` | secondary text |
| `subtle` | `#6B6B76` | small labels and metadata |
| `paper` | `#FFFFFF` | page background |
| `mist` | `#F8F8F9` | alternate sections, sidebars |
| `raised` | `#F4F4F5` | hover backgrounds |
| `stage` | `#F1F1F3` | plates behind pictures |
| `line` | `#EAEAED` | hairline borders |
| `edge` | `#D4D4D8` | stronger borders |
| `brand` | `#2E62F0` | the one accent: primary buttons, links, focus ring |
| `brand-hover` | `#1D4ED8` | |
| `brand-tint` | `#EEF3FF` | |
| `brand-tint-strong` | `#DCE6FD` | |

Red, amber and green are used only for status (error, warning, success).

**Type:** Geist for everything, and Geist Mono only for code and metadata. Headings are
weight 600 with tight letter-spacing (-0.02em to -0.04em). Body text is about 16–17px.

**Shapes:** radius 12px for controls, 16px for cards and 20px for large panels. Borders are
1px `line`. Cards are flat: no shadow, or a very soft one.

**Never:**
- pill-shaped buttons or tags (round is only for avatars, status dots and toggle switches)
- gradients or glow effects
- coloured shadows
- emoji in the UI
- small "eyebrow" labels above headings
- headings that end in a period
- hype words ("revolutionary", "seamless", "supercharge")

**Theme:** light only.

**Buttons:**
- Primary: solid `brand`, white text.
- Secondary: white with a `line` border, and a `mist` background on hover.
- Sizes: 36px, 40px and 44px high. Touch targets are at least 44px on phones.

**Hold-to-confirm** (for every destructive action):
- The button runs only after a continuous hold of **1.2 seconds**. Pointer down or holding
  Space or Enter starts the hold.
- Letting go, the pointer leaving the button, or pressing Escape cancels it.
- While holding, a fill sweeps left to right across the button (`scale-x` from 0 to 1, linear
  over 1.2 seconds). On release it springs back in 200ms.
- A quick click does nothing destructive. It shows a small floating hint under the button:
  "Press and hold the button to confirm." The hint is absolutely positioned, so the button
  never moves.
- The hint is linked with `aria-describedby`.
- On touch: no long-press callout, and `touch-action: manipulation`.

## 8. Environment variables

Create `.env.example` with all of these and a comment for each. The app must run in
development with **none** of them set.

| Name | Needed in | What it is |
|---|---|---|
| `DATABASE_URL` | production | Neon connection string. Empty in development means PGlite in `.data/pglite`; `pglite:memory://` is an in-memory database (tests and builds). |
| `AUTH_SECRET` | production | At least 32 random characters. Used to hash sign-in codes. In development a fixed local value is used. |
| `APP_URL` | production | Public URL, without a trailing slash. |
| `ADMIN_PATH` | optional | Secret path of the admin studio: 4–64 characters, made of letters, digits, `-` and `_`, starting with a letter or digit. Empty means the admin studio is off. |
| `OWNER_EMAIL` | production | The person who is always staff owner. Their account is created on first sign-in. |
| `EMAIL_FROM` | production | Sender, for example `Acme <hello@acme.com>`. |
| `RESEND_API_KEY` | optional | Sends email through Resend. |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASSWORD` | optional | Sends email through SMTP when Resend isn't set. |
| `BLOB_READ_WRITE_TOKEN` | optional | Vercel Blob, for uploads. |
| `CRON_SECRET` | production | Vercel sends it as `Authorization: Bearer <secret>` to cron routes. |

## 9. The phases

Each phase ends with:
- the checks in its "Done when";
- `typecheck`, `test` and `build` green;
- a commit and push, with CI green;
- `PROGRESS.md` updated: tick the phase and add a dated line with what was done and what's
  left;
- a short report to me in Dutch.

### Phase 1: Repository and foundation

**Goal:** an app that installs, runs, tests and builds with no accounts and no keys.

1. Make sure the repo exists (rule 3) and is checked out.
2. Create the Next.js app in the repo root. Use TypeScript, the App Router, Tailwind and
   ESLint. Don't create a `src/` folder; use the `@/*` import alias. Pin Next 15 and
   React 19. If the generator installs Tailwind 4, replace it with Tailwind 3.4 and its
   `tailwind.config.ts` and `postcss.config.mjs`.
3. Add the dependencies from section 5. Remove anything the generator added that we don't use.
4. `tsconfig.json`: `strict: true`.
5. `package.json` scripts:
   - `dev`: `next dev`
   - `build`: `next build`
   - `vercel-build`: `npm run db:migrate && next build`
   - `start`: `next start`
   - `lint`: `next lint`
   - `typecheck`: `tsc --noEmit`
   - `test`: `vitest run`
   - `db:generate`: `drizzle-kit generate`
   - `db:migrate`: `tsx scripts/migrate.ts`
   - `db:seed`: `tsx scripts/seed.ts`
6. **Database client, `db/index.ts`:**
   - Export `getDb()`, which returns one shared connection per process. Keep it on
     `globalThis`, because Next.js can load the module twice in development.
   - If `DATABASE_URL` is set and doesn't start with `pglite:`, use Neon's `Pool` with
     `drizzle-orm/neon-serverless`.
   - If `DATABASE_URL` starts with `pglite:`, use PGlite in that folder, or in memory for
     `pglite:memory://`.
   - With no `DATABASE_URL` in development, use PGlite in `.data/pglite`.
   - With no `DATABASE_URL` in production, throw a clear error.
   - When using PGlite, run the migrations automatically on connect.
   - Import PGlite with a variable module name and `/* webpackIgnore: true */`, so it isn't
     bundled into production.
   - Add `.data/` to `.gitignore`.
   - Write in the README: if the local database breaks after the dev server was killed, delete
     `.data/pglite`. It is development data only.
7. **Schema, `db/schema.ts`:**
   - Use text ids made with `crypto.randomUUID()`, and timestamps with time zone.
   - In this phase, create only: `users`, `sessions`, `login_codes`, `rate_limits`,
     `settings`, `activity`, `email_log`. Their columns are in phases 2–5. Write the full
     columns now, so phase 2 doesn't need a migration for them.
   - Generate the first migration with `npm run db:generate`.
8. `scripts/migrate.ts`: runs the migrations against `DATABASE_URL`, used by `vercel-build`.
   `scripts/seed.ts` can stay empty until phase 9.
9. **Tests:**
   - `vitest.config.mts` uses the `@` alias, and maps `server-only` to an empty stub file in
     `tests/stubs/server-only.ts`.
   - `tests/setup.ts` sets `DATABASE_URL=pglite:memory://` and empties all tables between
     tests.
   - Write one test that inserts a user and reads it back.
10. **Security headers** in `next.config.ts`, on every route:
    - `Strict-Transport-Security: max-age=63072000; includeSubDomains; preload`
    - `X-Content-Type-Options: nosniff`
    - `Referrer-Policy: strict-origin-when-cross-origin`
    - `X-Frame-Options: DENY`
    - `Content-Security-Policy: frame-ancestors 'none'; base-uri 'self'; form-action 'self'`
    - `Permissions-Policy: camera=(), microphone=(), geolocation=(), browsing-topics=()`
11. **Style foundation:** the colour tokens, fonts and radii from section 7, and a plain
    placeholder home page that says the name and "Coming soon". No marketing copy yet.
12. **CI**, `.github/workflows/ci.yml`: on push and pull request, run Node 22, `npm ci`,
    `npm run typecheck`, `npm test`, and `DATABASE_URL=pglite:memory:// npm run build`.
13. Create `.env.example` (section 8).
14. Write a short `README.md`: what it is, how to run it (`npm install`, `npm run dev`), and
    how to run the tests.
15. **Save this whole prompt as `docs/build-plan.md`**, so later sessions can read it.
16. Create `PROGRESS.md` with a checklist of phases 1–11 and a "Session log" section.

**Done when:**
- `npm install && npm run dev` serves the home page with no `.env`;
- typecheck, test and build pass;
- CI is green on GitHub.

### Phase 2: Accounts, sign-in, workspaces and roles

**Goal:** customers sign in and work in workspaces; staff sign in to the admin studio.

**Data:**

- `users`:
  - `id`
  - `email`: unique, stored lowercase
  - `name`
  - `staff_role`: an enum of owner, admin or member, or null for customers
  - `active`: boolean, default true
  - `created_at`, `last_seen_at`
- `sessions`:
  - `id`: the SHA-256 hash of the cookie token
  - `user_id`: cascades on delete
  - `created_at`, `expires_at`, `last_used_at`, `revoked_at`
  - `ip`, `user_agent`: the user agent cut to 300 characters
- `login_codes`:
  - `id`, `email`, `code_hash`
  - `attempts`: default 0
  - `expires_at`, `consumed_at`, `created_at`
  - an index on (email, created_at)
- `workspaces`:
  - `id`, `name`
  - `slug`: unique
  - `created_by`, `created_at`
- `memberships`:
  - `workspace_id`, `user_id`
  - `role`: an enum of owner, admin or member
  - `created_at`
  - primary key (workspace_id, user_id)
- `invites`:
  - `id`, `workspace_id`, `email`, `role`, `token_hash`, `invited_by`
  - `expires_at`: 7 days after it is sent
  - `accepted_at`, `created_at`

**Sign-in by code** (`server/auth.ts`):

1. **Request a code:**
   - Normalise the email (trim, lowercase) and check its format.
   - Apply rate limits: 5 requests per email and 20 per IP, per 15 minutes.
   - Give the same answer whether or not the address has an account, so the form can't be
     used to find out who is registered.
   - Make a 6-digit code with `crypto.randomInt(0, 1_000_000)`, padded with zeros.
   - Store only `HMAC-SHA256(AUTH_SECRET, email + ":" + code)`. The code expires after
     10 minutes.
   - Email the code. In development, when email isn't configured, print it to the server
     console instead.
2. **Verify a code:**
   - Apply a rate limit of 30 per IP per 15 minutes.
   - Use the newest unconsumed, unexpired code for that email. Allow at most 5 attempts; count
     every wrong try.
   - Compare hashes with `timingSafeEqual`.
   - On success, mark the code consumed, then create the session.
3. **Session:**
   - Make a random 32-byte token and put it in an httpOnly cookie: `secure` in production,
     `sameSite: lax`, `path: /`, valid for 30 days.
   - Store only the token's SHA-256 hash, as the session id.
   - Update `last_used_at` at most once every few minutes.
4. **Sign out** revokes the current session. **Sign out everywhere** revokes all of the
   user's sessions.

**Who may sign in:**

- **Customers:** anyone, at `/sign-in`. The first successful sign-in creates the user and
  asks for a name and a first workspace name.
- **Staff:** users with a `staff_role`. `OWNER_EMAIL` always becomes staff owner on first
  sign-in. Staff sign in on the admin path (below) with the same code flow.

**Workspaces:**

- Each user can be in several workspaces. A workspace switcher lives in the `/app` header.
  Remember the last workspace in a cookie.
- **Owner:** everything. That includes deleting the workspace and handing ownership to
  another member.
- **Admin:** invite and remove members (not owners), change roles below owner, and edit
  workspace settings.
- **Member:** use the product.
- **Invites:**
  - Send an email with a link that holds a random token. Store only its hash. The link
    expires after 7 days.
  - Accepting needs a signed-in user whose email matches the invite.
  - Admins can resend or cancel an invite.
- A workspace must always keep at least one owner.

**Permissions in code:**

- `requireUser()` returns the signed-in user, or throws an `AuthError`.
- `requireMembership(workspaceId, minRole)` does the same for workspace roles.
- `requireStaff(permission)` does the same for staff. Staff owner and admin may manage
  staff, customers and settings; staff member is read-only.
- A `guarded()` wrapper for server actions:
  - It runs the check, then the action.
  - It turns `AuthError`, a `UserError` (a message meant for the person) and zod errors into
    `{ ok: false, error, fields }`.
  - It logs anything else and shows a general message.
  - It must call Next's `unstable_rethrow` first, so redirects and not-found still work.

**Secret admin path** (`middleware.ts`):

- `/<ADMIN_PATH>/...` is rewritten to the internal `/admin/...` route.
- Opening `/admin` directly shows the normal 404 page.
- Reject an `ADMIN_PATH` that clashes with a real top-level route.
- Admin responses get these headers:
  - `X-Robots-Tag: noindex, nofollow, noarchive`
  - `Referrer-Policy: same-origin`
  - `X-Frame-Options: DENY`
- Pass the slug to the app in a request header that the middleware sets, and remove that
  header from any outside request.

**Screens:**
- `/sign-in`: first the email, then a code field that takes six digits and pastes as a
  whole.
- `/app`: an empty dashboard for now, titled "Your product".
- `/app/settings/workspace`: name, members, invites, roles.
- `/app/account`: name, email, active sessions with device and last-used time, and sign out
  everywhere.
- Admin sign-in page.

**Tests:**
- right code, wrong code, expired code, too many attempts;
- the rate limits;
- unknown email gives the same response as a known one;
- session create, revoke and sign out everywhere;
- invite accept with a matching email, and refusal with another email;
- a member can't do an admin action;
- the last owner can't leave;
- the admin path: right path works, `/admin` is a 404, an invalid slug is ignored.

**Done when:** in development I can:
- sign in with the code from the console;
- create a workspace;
- invite a second address and accept as that user;
- see both sessions on the account page;
- reach the admin studio only on the right path.

### Phase 3: Email

1. `server/email/send.ts`:
   - `sendEmail({ to, subject, text, html, template, subjectType?, subjectId? })`.
   - Choose the provider: Resend if `RESEND_API_KEY` is set, else SMTP if the SMTP variables
     are set, else none.
   - With no provider in development, print the email to the console and log it as
     `skipped`.
   - With no provider in production, log it as `failed`, and make sign-in say plainly that
     email isn't set up.
2. `email_log` columns:
   - `id`, `to`, `template`, `subject`
   - `status`: sent, failed or skipped
   - `provider`, `provider_message_id`, `error`
   - `subject_type`, `subject_id`
   - `created_at`
   Every call writes a row.
3. `server/email/templates.ts` holds three templates: sign-in code, workspace invite and
   owner alert. Each returns `{ subject, text, html }`.
   - Simple HTML with inline styles and a plain-text version.
   - The sender name and colours come from `starter.config.ts`.
   - Escape every value that comes from a user.
4. **Tests:** each template renders and escapes HTML; provider selection; a failed send is
   logged.

**Done when:** the code email shows in the console in development, and the log has a row for
every send.

### Phase 4: Admin studio and UI kit

1. **UI kit** in `components/ui/`:
   - Button (primary, secondary, ghost and danger, in sizes sm, md and lg)
   - Field: label, hint and error, linked with `aria-describedby`
   - Input, Textarea, Select, Checkbox, Toggle
   - Card, Table (scrolls sideways on phones), EmptyState, Badge as plain text with a dot
     (not a pill), Toast for messages
   - HoldToConfirmButton (spec in section 7)
2. **Admin shell:**
   - A sidebar with the sections, a top bar with the signed-in person, and a sign-out
     button.
   - The main area on `mist`, with the sidebar on `paper`.
   - The active nav item has a `raised` background, not the accent colour.
3. **Admin pages:**
   - Overview: plain counts from the database, such as users, workspaces and emails today.
     No invented numbers.
   - Customers: a list with search, then a detail page with workspaces, sessions and
     activity, where you can deactivate the user.
   - Workspaces: a list, then a detail page.
   - Staff: invite by email, change role, remove, with hold-to-confirm.
   - Settings: a key/value table, with "allow new sign-ups" on by default.
   - Emails: the email log.
   - Activity: everything, newest first, with "load more".
   - Account: own sessions.
4. **Activity log** (`server/activity.ts`):
   - `logActivity({ subjectType, subjectId, actorId, kind, body })`. Columns: `id`,
     `subject_type`, `subject_id`, `actor_id` (nullable), `kind`, `body`, `created_at`.
   - Add an index on (subject_type, subject_id, created_at).
   - Call it from every action that changes data.
   - Show a timeline component on each detail page.
5. **Example resource, "Projects":** a `projects` table with `id`, `workspace_id`, `name`,
   `description`, `status`, `created_by`, `created_at` and `updated_at`.
   - In `/app`: a list, create, edit and delete (with hold-to-confirm), scoped to the current
     workspace, and logged.
   - This is the pattern buyers copy for their own features, so keep it clean and commented.
6. **Tests:** staff permissions; a project in workspace A can never be read or changed from
   workspace B; an activity row is written for each change.

**Done when:**
- staff owner can add staff and change roles;
- staff member can't open owner-only pages;
- a customer can create, edit and delete projects only in their own workspace;
- every change shows in the activity log.

### Phase 5: Protection

1. **Rate limit, `server/rate-limit.ts`:** a fixed-window counter in Postgres, done in one
   SQL statement so concurrent requests count correctly:
   ```sql
   insert into rate_limits (key, window_start, count) values ($key, now(), 1)
   on conflict (key) do update set
     count = case when rate_limits.window_start < now() - make_interval(secs => $window) then 1
                  else rate_limits.count + 1 end,
     window_start = case when rate_limits.window_start < now() - make_interval(secs => $window) then now()
                  else rate_limits.window_start end
   returning count
   ```
   It returns `{ ok: count <= limit, count, limit }`. Use it on sign-in, verify, invites
   and every public form.
2. **Spam check:** a helper for public forms. It rejects the form if a hidden "honeypot"
   field is filled in, or if the form was submitted within 2 seconds of loading. Reply to a
   bot as if the form succeeded.
3. **Errors:** `server/errors.ts` with `UserError(message, fields?)`.
4. **Cron routes:** a check that the request has `Authorization: Bearer <CRON_SECRET>`. Use
   a constant-time compare, and answer 401 otherwise.
5. **Tests:** the limits reset after the window; honeypot and timing; cron auth.

### Phase 6: Files, jobs and status

1. **Uploads (`server/uploads.ts`):**
   - Store files in private Vercel Blob.
   - Allow at most 4 MB, because larger request bodies fail on Vercel.
   - Keep an allow-list of file types.
   - Add a `files` table: `id`, `workspace_id`, `uploaded_by`, `pathname`, `name`, `type`,
     `size`, `created_at`.
   - `GET /api/files/[id]` streams the file only to a member of that workspace.
   - Without `BLOB_READ_WRITE_TOKEN` in development, store files in `.data/uploads`.
   - Add an attachment field to projects as the example.
2. **Jobs:**
   - Add `vercel.json` with a daily cron for `/api/cron/daily`. As an example, it deletes
     expired codes, sessions and invites.
   - Tell me in Dutch that Vercel's plans limit how often cron jobs can run. On the free plan,
     frequent checks need an outside scheduler that calls the route with the secret. Check
     Vercel's current limits before you state them.
3. **Status monitor:**
   - Add `checks` and `incidents` tables.
   - Checks: the site responds, the database answers, email is configured.
   - The route `/api/cron/status-check` runs them. A check that fails opens an incident and
     emails the owner. When it passes again, the incident closes.
   - A public `/status` page shows the current state and recent incidents.
4. **Tests:** a file can't be read by someone outside the workspace; a failing check opens
   exactly one incident; recovery closes it.

### Phase 7: Public site shell and rebranding

1. `starter.config.ts` holds:
   - product name, tagline and description
   - colours (accent and its hover)
   - logo text or an image path
   - email sender name
   - social links
   - legal entity placeholders: `[COMPANY NAME]`, `[ADDRESS]`, `[COUNTRY]`, `[CONTACT EMAIL]`
2. **Pages:** home (product pitch with placeholders), pricing (plans with `[PRICE]`), privacy
   and terms (templates with the placeholders, and a note at the top that the buyer must have
   them checked by someone qualified), sign-in link, footer.
3. **SEO:**
   - `sitemap.ts` and `robots.ts`; the admin path is never listed.
   - An OG image route.
   - `Organization` structured data from the config.
4. **Done when:** changing the config changes the name, colours and logo everywhere,
   including emails.

### Phase 8: Billing with Stripe (only when I say so)

Stripe Checkout and the customer portal; webhooks with signature verification; a plan field
on workspaces; plan checks in server actions; test mode end to end; tests for the webhook
handler.

### Phase 9: Buyer docs and developer experience

1. **README:** what's included, requirements, and setup in order:
   - clone, install, run locally with no accounts;
   - create a Neon database;
   - deploy to Vercel;
   - set the environment variables;
   - set up the Resend domain, Blob and cron.
2. **`docs/`:** one page each for environment variables, roles and permissions, adding a
   feature (walk through Projects), emails, files, jobs and status, rebranding, and security
   notes.
3. **`scripts/seed.ts`:** an owner, a sample workspace and sample projects, clearly marked as
   sample data.
4. **A "Deploy to Vercel" button** in the README.
5. **Done when:** someone who has never seen it can get it running from the README alone. I
   pick a person to try it.

### Phase 10: Selling (mostly outside this repo)

- `LICENSE.md`: a commercial per-product license, as a draft for me to have checked.
- The buyer delivery flow (repo invite) and the product page on DevNest's website are
  separate tasks. Don't do them here unless I ask.

### Phase 11: Launch

- A private beta with a few people I choose. Fix what they report.
- I announce it myself.

## 10. How to check your work in every phase

1. Run `npm run typecheck`, `npm test` and `DATABASE_URL=pglite:memory:// npm run build`.
2. For screens: start `npm run dev` and open the pages.
   - If a browser tool or Playwright is available, take screenshots at 1440px and 390px
     wide. Check that nothing overflows sideways, text is readable, and focus is visible.
   - Stop the dev server you started, by its process id.
3. Try the unhappy paths: wrong code, expired invite, member trying admin things, another
   workspace's id in the URL.
4. Tell me what you checked and what you couldn't check.

## 11. When you're stuck

- **A network host is blocked, a tool is missing, or you have no access to the repo:** say so
  in one line, say what I can do, and continue with what you can.
- **A decision isn't in this prompt:** pick the simplest safe option, write it in
  `PROGRESS.md` under "Assumptions", and tell me.
- **A test fails and you don't know why:** show me the failing lines, not a guess.

## 12. Optional reference

DevNest's own website (private repo `vaxantis/devnest`) already has a staff studio that does
much of phases 2–6:
- `server/auth.ts`, `server/actions/util.ts`, `middleware.ts` with `lib/dashboard-path.ts`
- `db/index.ts`, `server/rate-limit.ts`, `server/email/send.ts`, `server/activity.ts`
- `server/uploads.ts`, `app/api/files/route.ts`, `server/monitor.ts`
- `components/studio/action-button.tsx` (hold-to-confirm), `components/studio/ui.tsx`

If you have read access to that repo, you may read those files for ideas. Never copy
DevNest's own content (names, copy, leads, hiring, client work) into the starter. Everything
in this prompt is enough to build it without that repo.

---

Start now with section 4, then phase 1.
