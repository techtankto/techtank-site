# TechTank TO — Website Redesign

A Next.js (App Router) implementation of [techtankto.com](https://www.techtankto.com/),
Toronto's volunteer-run tech community website. The redesign moves away from a
flat "link-tree" layout toward a conversion-oriented onboarding hub that funnels
visitors into specific roles — attendee, speaker, host, sponsor, or organizer.

Specs live in [`docs/prd/`](./docs/prd/); the Next.js site lives in [`apps/web/`](./apps/web), the scrapers live in [`apps/scraper/`](./apps/scraper), and shared schemas and types live in [`packages/shared/`](./packages/shared).
The initial UI scaffold was generated from the PRD via v0 —
[original prompt and generation](https://v0.app/chat/website-generation-from-prd-eLek8w4RJMh).

House standards (process, writing, nextjs, components, data, testing, performance,
accessibility, seo, git) are supplied by the [harness-skills](https://github.com/tkodev/harness-skills)
library, vendored at [`.agents/skills/`](./.agents/skills/) (`.claude/skills/` symlinks to
it) and loaded automatically by any skill-aware coding agent.

## Stack

- [Next.js 16](https://nextjs.org/) (App Router, Turbopack)
- React 19 + TypeScript
- [Tailwind CSS 4](https://tailwindcss.com/)
- [shadcn/ui](https://ui.shadcn.com/) component pattern (`components.json` config)
- [class-variance-authority](https://cva.style/) (CVA) for type-safe component variants
- [Radix UI primitives](https://www.radix-ui.com/) (via `@radix-ui/react-slot`)
- [lucide-react](https://lucide.dev/) for icons
- Inter + Space Grotesk via `next/font`
- pnpm 10 for package management

## Getting started

Requirements: Node.js 20+ and [pnpm](https://pnpm.io/) 10.

```bash
pnpm install
pnpm dev
```

Then open <http://localhost:3000>.

### Environment Variables

Some features require environment variables to function correctly. Copy `apps/web/.env.example` to `apps/web/.env.local` and populate the values:

| Variable           | What it is                                                                                          |
| ------------------ | --------------------------------------------------------------------------------------------------- |
| `LUMA_CALENDAR_ID` | The Luma calendar ID (e.g. `cal-...`) used to fetch upcoming and past events on the `/events` page. |

See `apps/scraper/src/instagram/README.md` and `apps/scraper/src/luma/README.md` for scraper environment variables.

### Scripts

| Command              | What it does                        |
| -------------------- | ----------------------------------- |
| `pnpm dev`           | Start the dev server with Turbopack |
| `pnpm build`         | Production build                    |
| `pnpm start`         | Serve the production build          |
| `pnpm lint`          | Lint with oxlint                    |
| `pnpm type:check`    | Type-check with tsc (no emit)       |
| `pnpm format`        | Format the repo with oxfmt          |
| `pnpm format:check`  | Check formatting without writing    |
| `pnpm db:start`      | Start the local Supabase stack      |
| `pnpm db:stop`       | Stop the local Supabase stack       |
| `pnpm db:reset`      | Reapply migrations + seed           |
| `pnpm db:migrate`    | Push Supabase migrations to remote  |
| `pnpm deploy:vercel` | Deploy the web app to Vercel prod   |

### Backend (Supabase)

The app's dynamic features — a task board (`/tasks`) and its organizer
back office (`/admin/tasks`) — are backed by Supabase Postgres under
[`db/`](./db); Slack notifications run in the app's server actions. The
rest of the app runs without it.

Requires [Docker](https://www.docker.com/). The Supabase CLI is pinned
as a devDependency, so use the `pnpm db:*` scripts rather than a global
install (an older global CLI will silently ignore parts of
`config.toml`).

```bash
pnpm db:start                                   # boots Postgres, Studio, etc.
cp apps/web/.env.example apps/web/.env.local    # then paste the anon key from db:start output
cp db/.env.example db/.env                      # Slack OIDC credentials
pnpm dev
```

The local stack runs on its own port block (`5452x`, `project_id =
"techtank"`) so it never collides with any other local Supabase stack.
Studio is at <http://localhost:54523>.

**Everything is browsable without signing in.** Applying for a task and
the admin back office need an account. Locally that is an email and a
password, with no Slack app to register; see below. In production it is
always Slack.

### Signing in locally, without Slack

`pnpm db:start` seeds an organizer, so the whole task board works on a
fresh clone:

```text
organizer@localhost / localdev
```

Sign in at <http://localhost:3000/admin> for the back office, or from the
apply panel on any task. The seeded account is in the `admins` allowlist,
so it reaches `/admin/tasks`; a second account you sign up yourself will
not, which is the same rule production follows.

Two things make this local-only:

- The email provider is enabled in `db/supabase/config.toml`, which
  configures the CLI's Docker stack and never the hosted project. The
  hosted project is configured in the Supabase dashboard.
- The form only renders when `NODE_ENV` is `development` **and**
  `NEXT_PUBLIC_SLACK_TEAM_ID` is unset. `next build` always sets
  `NODE_ENV=production`, so every Vercel deployment, preview included,
  shows Slack.

Set `NEXT_PUBLIC_SLACK_TEAM_ID` and the sign-in goes back to Slack, which
is how to exercise the real flow locally.

Editing `db/supabase/config.toml` needs `pnpm db:stop && pnpm db:start`.
`pnpm db:reset` reapplies migrations and the seed but does not re-read
that file.

## Slack + Supabase setup

Set this up when you need to exercise the real sign-in, the apply
receipt, or the organizer alert. Local development does not require it.

Slack is the only identity in production — it's how applicants prove
they're in the community and how organizers sign in. One Slack
app ([api.slack.com/apps](https://api.slack.com/apps) → _Create New App_)
carries all of it; note its **Client ID / Secret** (_Basic Information_)
and your **workspace / team ID** (`T…`, from _About this workspace_). Then:

1. **Sign in with Slack** — enable it on the Slack app (scopes `openid`,
   `profile`, `email`). In Supabase (_Authentication → Providers → Slack
   (OIDC)_) enable it and paste the Client ID / Secret; locally put them in
   `db/.env`. Add your app callback (`…/auth/callback`) to
   _Authentication → URL Configuration_.
2. **OAuth redirect URL** — the Slack app and Supabase must agree on it
   exactly. Locally that needs HTTPS (Slack rejects `http://localhost`):
   run `ngrok http 54521` and set both the Slack app's _Redirect URLs_ and
   `SLACK_OIDC_REDIRECT_URI` in `db/.env` to
   `https://<tunnel>/auth/v1/callback` (a free ngrok URL changes on every
   restart). In production it's the hosted project's own
   `https://<ref>.supabase.co/auth/v1/callback` — no tunnel, no override.
3. **Bot** (_OAuth & Permissions → Bot Token Scopes_): `chat:write`,
   `im:write`, `mpim:write` — the 1:1 and group DMs open a channel before
   posting. Name it **Tanky**, install it, and copy the `xoxb-…` **Bot
   User OAuth Token**. Add an **Incoming Webhook** on the organizers'
   channel for the alert.
4. **Secrets** — `db/.env`: `SLACK_OIDC_CLIENT_ID/SECRET`. `apps/web/.env.local`:
   `NEXT_PUBLIC_SUPABASE_URL/ANON_KEY`, `NEXT_PUBLIC_SLACK_TEAM_ID`,
   `SLACK_WEBHOOK_URL`, `SLACK_BOT_TOKEN`, `PUBLIC_SITE_URL`. Hosted: OIDC
   creds in the Supabase dashboard, everything else in Vercel.
5. **Lock the workspace** — `NEXT_PUBLIC_SLACK_TEAM_ID` only pre-selects
   the workspace on the consent screen; the database is the real gate. Set
   it, or the check stays disabled (fails open):

   ```sql
   update public.app_settings set value = 'T…' where key = 'slack_team_id';
   ```

6. **Add yourself as an organizer** — allowlist by email (matched on first
   sign-in, so it must be your Slack email):

   ```sql
   insert into public.admins (email) values ('you@example.com');
   ```

See [`AGENTS.md`](./AGENTS.md) for the backend conventions.

## Project structure

The tree below doubles as a route map: the repo is a pnpm workspace monorepo with the Next.js site in `apps/web/`, the scrapers in `apps/scraper/`, and shared schemas and types in `packages/shared/`. Each directory under `apps/web/app/` is a route, annotated with its purpose. Folders in parentheses (e.g. `(site)`) are route groups: they scope a shared layout without adding a URL segment.

```
.
├── apps/web/                         # @techtank/web — Next.js App Router site
│   ├── app/                          # Next.js App Router routes
│   │   ├── layout.tsx                # Root layout (fonts, SEO, theme provider)
│   │   ├── (site)/                   # Public site route group (no URL segment)
│   │   │   ├── layout.tsx            # Site chrome (header, footer)
│   │   │   ├── page.tsx              # /                    Social-proof-driven home
│   │   │   ├── about/                # /about               Values & community manifesto
│   │   │   ├── events/               # /events              Upcoming (Luma) + past event timeline
│   │   │   ├── get-involved/         # /get-involved        Onboarding hub (shared layout)
│   │   │   │   ├── speak-or-facilitate/# /speak-or-facilitate Speaker/facilitator intake
│   │   │   │   ├── host/             #   /host              Host intake
│   │   │   │   ├── sponsor/          #   /sponsor           Sponsor intake
│   │   │   │   ├── organizer/        #   /organizer         Organizer intake
│   │   │   │   ├── digital/          #   /get-involved/digital Digital team guidelines
│   │   │   │   └── donate/           #   /donate            (via next.config rewrites) Interac e-transfer donation info
│   │   │   ├── form/                 # /form/*              Owned intake forms
│   │   │   │   ├── speak/            #   /form/speak        Speaker/facilitator proposal form
│   │   │   │   ├── host/             #   /form/host         Host inquiry form
│   │   │   │   ├── sponsor/          #   /form/sponsor      Sponsor & tool sponsor form
│   │   │   │   ├── organizer/        #   /form/organizer    Organizer team inquiry form
│   │   │   │   └── general/          #   /form/general      General contact form
│   │   │   ├── tasks/                # /tasks               Public board of tasks to pick up + apply
│   │   │   ├── legal/                # /legal               Legal documents (shared layout)
│   │   │   │   ├── terms-of-service/ #   /terms-of-service
│   │   │   │   ├── privacy-policy/   #   /privacy-policy
│   │   │   │   └── code-of-conduct/  #   /code-of-conduct
│   │   │   └── resources/            # /resources
│   │   │       ├── media-kit/        #   /resources/media-kit     Brand assets + fast facts
│   │   │       └── design-system/    #   /resources/design-system  Brand guidelines — design tokens & component reference
│   │   ├── admin/                    # /admin               Organizer back office (Supabase auth)
│   │   │   ├── layout.tsx            # Admin chrome + auth gate
│   │   │   ├── login/                #   /admin/login       Sign in with Slack
│   │   │   └── tasks/                #   /admin/tasks       Manage tasks + applicants
│   │   ├── api/health/               # /api/health          Database health check + Supabase keepalive
│   │   ├── auth/callback/            #   /auth/callback     Slack OAuth callback
│   │   └── globals.css
│   ├── components/
│   │   ├── layout/                   # Header, Footer
│   │   ├── ui/                       # Reusable UI (buttons, cards, sections, etc.)
│   │   ├── forms/                    # Owned intake form shell and field layouts
│   │   ├── contribution/             # Public contribution-board UI
│   │   ├── admin/                    # Admin back-office UI
│   │   └── auth/                     # Admin login form
│   ├── constants/                    # Structured data (events, sponsors, board vocabulary)
│   ├── hooks/                        # Reusable React hooks (useMutation)
│   ├── utils/                        # Helpers (theme, Supabase clients)
│   ├── proxy.ts                      # Admin session refresh + route guard
│   ├── public/                       # Static assets (images, downloads, social media dumps)
│   ├── assets/fonts/                 # Build-only files, not served (OG image title font)
│   ├── next.config.ts
│   └── tsconfig.json
├── apps/scraper/                     # @techtank/scraper — Luma + Instagram CLI scrapers
│   └── src/
│       ├── luma/                     # Luma archive scraper
│       └── instagram/                # Instagram Graph API scraper
├── packages/shared/                  # @techtank/shared — shared schemas, visibility rules, retention helpers, types
│   └── src/
│       ├── luma/                     # Luma API schemas, visibility rules, LumaEvent type
│       └── instagram/                # Instagram post types and media retention helpers
├── db/                               # Supabase — config, migrations, seed
├── docs/prd/                         # Product requirements pipeline (01-brief → 06-plan)
├── .agents/skills/                   # Vendored house-standard skills (copied, portable)
├── .claude/skills/                   # Same skills (symlinked to .agents/skills/)
└── pnpm-workspace.yaml
```

See [`docs/prd/03-solution.md`](./docs/prd/03-solution.md) for the full route map and
shared-layout conventions, and the rest of [`docs/prd/`](./docs/prd/) for product intent,
design tokens, architecture, and the delivery plan.

## Deployment

The site deploys to [Vercel](https://vercel.com/) with the Vercel project Root Directory set to `apps/web` (or manually via `pnpm deploy:vercel` after linking the project). Search engine indexing is
enabled site-wide via the `robots` metadata in
[`apps/web/app/layout.tsx`](./apps/web/app/layout.tsx).

### Deploying the backend

Vercel deploys the whole app; the Supabase-backed features (`/tasks` and
`/admin/tasks`) additionally need the Supabase project deployed.

```bash
pnpm exec supabase link --project-ref <ref> --workdir db
pnpm db:migrate
```

Then finish the production wiring: configure Slack for prod (the redirect
URL is the hosted project's `https://<ref>.supabase.co/auth/v1/callback` —
no tunnel); set `NEXT_PUBLIC_SUPABASE_URL/ANON_KEY` and
`NEXT_PUBLIC_SLACK_TEAM_ID`, plus `SLACK_WEBHOOK_URL`, `SLACK_BOT_TOKEN`,
and `PUBLIC_SITE_URL`, in Vercel (read at request time — if missing,
the task routes error rather than show an empty board); and set
`app_settings.slack_team_id` + seed the first organizer in the production
DB (steps 5–6 above). A missing notification secret degrades to a log
line: applications still record, but **nobody is told about them**.

### Keeping Supabase awake

Free-tier Supabase projects pause after a week of low database activity.
[`.github/workflows/supabase-keepalive.yml`](./.github/workflows/supabase-keepalive.yml)
pings `GET /api/health` (`apps/web/app/api/health/route.ts`) twice daily (and on manual
`workflow_dispatch`). The route runs an uncached anonymous `SELECT` against
`contribution_tasks` using Vercel's production Supabase env vars, so no extra
GitHub Actions secrets are required. If a scheduled run fails, the workflow
opens or updates a single GitHub issue.

GitHub automatically disables scheduled workflows on public repositories after
60 days with no commits; re-enable the workflow in the Actions tab if the repo
goes idle that long.

## Contributing

See [`CONTRIBUTING.md`](./CONTRIBUTING.md) for contribution guidelines, team
onboarding, and the roadmap.

## Contributors

This redesign was built by TechTank TO volunteers who gave their time to a
community they believe in. Thank you to everyone who shipped it 💙

- [Tony Ko](https://github.com/tkodev)
- [Rohan Villoth](https://github.com/RohanVilloth)
- [Justin Bento](https://github.com/Justin-Bento)
- [Jacky Tea](https://github.com/jackytea)
- [John Malapit](https://github.com/johnmal-dev)
- [Danyal Imran](https://github.com/imRanDan)
- [Niki Fereidooni](https://github.com/nfereidooni)
- [Danny Kim](https://github.com/0916dhkim)
- [Batstone Christyanton](https://github.com/batstonechristyanton)
- [Miller Gonzalez](https://github.com/Millertaker)
- [Taehyeon Kim](https://github.com/1234tgk)
- [Jyle Vergara](https://github.com/jylevergara)
- [Nana Ogasawara](https://github.com/cureseven)

And a heartfelt thank you to everyone who built and stewarded earlier versions
of techtankto.com. This redesign stands on the foundation, inspiration, and
lessons you left behind.

## License

[MIT](./LICENSE.md) — see the file for details.
