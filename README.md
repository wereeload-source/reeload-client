# reeload-client

Frontend for **Reeload**: the office web console (Admin, Sales, Operations, Accounts) and the reelmaker phone app, in one Next.js app built as a **fully static site** (plain HTML, JS and CSS in `out/`, servable from any static host or CDN).

Backend (NestJS API on Postgres): [`reeload-server`](https://github.com/wereeload-source/reeload-server). This app never talks to the database; every read and write goes through the API, which decides what each role may do.

## Stack

Next.js 16 (App Router, React 19, static export) · [HeroUI v3](https://heroui.com) components for every control · [Lucide](https://lucide.dev) icons · Tailwind CSS 4 · TanStack Query + Axios for server data · Zod 4 for form checks · Biome for lint and format · Vitest + Testing Library · direct-to-R2 resumable uploads.

The look follows the approved UI mockups ("Reeload – UI Mockups"): a light console on a grey page, a near-black sidebar for every office role (grouped by Overview, Work, People, Money, Admin; folds to an icon rail on desktop, opens as a drawer on phones), white cards, one red-orange accent (`#C93A06`), Space Grotesk headings, Inter text and JetBrains Mono for times, codes and money. Colours live in `src/app/globals.css` and are mapped onto HeroUI's theme tokens there.

## Getting started

```bash
pnpm install
cp .env.example .env.local     # NEXT_PUBLIC_API_URL = the reeload-server API (http://localhost:4000)
pnpm dev                       # http://localhost:3000
```

`NEXT_PUBLIC_API_URL` is the only setting. It is built into the JavaScript, so anyone can read it: put an address there, never a secret, and rebuild after changing it. The API's `FRONTEND_URL` must list this site's origin (CORS with cookies).

Start the API first (see reeload-server's README), then sign in with a seeded account such as `admin@reeload.test` or `reelmaker@reeload.test` (or the reelmaker's phone number `+919876500001`), with the starting password `Reeload@123`; the app then asks each account to choose its own (local development only). Open the reelmaker app on a phone or a narrow window.

| Command | What it does |
| --- | --- |
| `pnpm dev` | Develop on http://localhost:3000 |
| `pnpm build` | Write the static site to `out/`; upload that folder to your host |
| `pnpm lint` / `pnpm format` | Biome check / Biome format (`--write`) |
| `pnpm typecheck` | TypeScript |
| `pnpm test` | Unit and component tests (Vitest, jsdom, Testing Library) |

## Screens

| Path | Who | What |
| --- | --- | --- |
| `/login` | everyone | email or phone number + password |
| `/dashboard` | Admin | today, unassigned, money, price changes to approve, sales calls, activity |
| `/jobs`, `/jobs/new`, `/jobs/view?id=` | Admin, Sales, Ops | list and search; new job (confirm only with advance + consent); job page with advance, confirm, reschedule, price change, release, send back, extra time, check-in release, files, client links |
| `/assign` | Admin, Ops | unassigned queue, free / booked / on-leave reelmakers, assign, leave |
| `/calendar` | Admin, Sales, Ops | two weeks at a time |
| `/review` | Admin, Ops | check-ins waiting, work to check with due dates, extra time waiting |
| `/payments`, `/payments/receipt?id=` | Admin, Sales, Accounts | ledger, record payment (Admin, Accounts), CSV export, printable receipt |
| `/contacts` | Admin, Sales | call log by day |
| `/team` | Admin, Ops | reelmaker hours per month |
| `/users`, `/settings` | Admin | create, disable, reset password; retention, links, deadlines |
| `/account` | every office role | your details, change password |
| `/m`, `/m/shoot?id=`, `/m/hours`, `/m/account` | Reelmaker | requests (accept / decline), **Reached → WhatsApp code → two live photos → upload from Photos** (resumable), hours |
| `/d/#<token>` | client, no login | download page for a 7-day link (the token after `#` never reaches the web host) |

Pages about one record take its id from the query string (`src/lib/links.ts`), because a static site cannot build `/jobs/<id>` pages on request. The menu per role is in `src/lib/nav.ts`. It only hides what a role cannot use: the API enforces the real permissions.

## Layout

The layers and the rules for them are in [`.cursor/rules/architecture.mdc`](.cursor/rules/architecture.mdc). In short:

```
src/
  app/                         routes only: each page.tsx imports one screen; layouts render a shell
  components/
    {domain}/{feature}/        the screen (index.tsx) and its sections ({section}/index.tsx)
                               domains: auth, admin, jobs, ops, money, sales, reelmaker, public
    shared/{name}/             components used by several domains (DataTable, FormDialog, ActionButton, Loaded...)
    ui/                        small design-system pieces (Panel, Kpi, Chip, StatusChip, Facts, Columns...)
    layout/                    AppShell, Sidebar, TopHeader, ConsoleShell, ReelmakerShell
  hooks/{domain}/{feature}/    use-*.ts: one TanStack Query hook per read or write
  lib/
    api/                       Axios client, helpers, endpoints, query keys, typed functions per domain
    {domain}/                  pure helpers with tests (calendar, ledger, leave, filters...)
    validations/ errors/ url-state/
    types.ts, nav.ts, format.ts, links.ts, uploader.ts, job-form.ts
  test/                        Testing Library setup, a query-client renderer
```

## Security

- No Next.js server and no server actions: the browser talks to the API directly, and the API checks every call.
- Sign-in is two **httpOnly cookies** set by the API: `access_token` (15 minutes) and `refresh_token` (7 days, works once, rotates). Page scripts, `localStorage` and this app's code never see a token. The cookies' flags (`Secure`, `SameSite`, domain) are set in the API's `.env`.
- When a call comes back 401, the client refreshes once (calls made together share one refresh; browser tabs take turns), repeats the request once, and sends the person to `/login` if the refresh fails.
- In production, put the app and the API on the same site (for example `app.example.com` and `api.example.com`) with `COOKIE_SAME_SITE=lax`, or on different sites with `COOKIE_SAME_SITE=none` and `COOKIE_SECURE=true`. The API allows CORS only from its `FRONTEND_URL`.
- A static export cannot send response headers, so the security headers are in `public/_headers` (Netlify / Cloudflare Pages format). Set the same ones on any other host.
- After sign-in the app only redirects to its own paths (`safeNext`), so a crafted `?next=` link cannot send people elsewhere.
- Client download pages are `noindex` and send no Referer, and the link's token sits after the `#`, so it never reaches the web host's logs.
- Passwords are typed into the form and sent to the API, which hashes them. This app never stores them.

## MCP

`.mcp.json` registers the HeroUI MCP server (`@heroui/react-mcp`), so Claude Code and other MCP clients can look up HeroUI v3 components while working here. Restart Claude Code in this folder and run `/mcp` to confirm it is connected.
