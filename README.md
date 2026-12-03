# Safer Communities United

Website for Safer Communities United, Keystone–Odessa. It explains the community's key issues (roads and
safety, water and septic, growth and daily life), shows the evidence behind them and compares the two plans and
invites residents to take action.

| | Address |
|---|---|
| Website | https://safer-communities-united.vercel.app |

---

## Changing the website

All text and images live in the code. To change them, edit the files below and push to `main`; Vercel publishes
the new version within a few minutes.

| To change | Edit |
|---|---|
| Text on a page | `src/content/<page>.ts` (home, issues, roads, water, growth, evidence, comparison, action) |
| Menu, footer and notices | `src/content/site.ts` |
| An image | Replace the file in `assets/` (same name), or add a new one and point the content file at it |
| Layout of a page | `src/components/<page>/` and the page's `.css` file in `src/app/(site)/` |
| Site-wide colors and fonts | `src/app/globals.css` |
| The Take Action forms | `src/lib/forms.ts`, `src/components/action/forms.tsx`, `src/app/api/forms/[form]/route.ts` |

---

## How the project is organized

```text
src/                        The website
  app/(site)/               Public pages: Home, Issues (+ Roads & Safety, Water & Septic, Growth & Daily Life),
                            The Facts (/evidence), The Proposal (/comparison), Take Action
  app/api/forms/            Receives the Take Action forms and emails them
  components/               Building blocks of each page (header, footer, sections)
  content/                  The website text, one file per page
  lib/                      Shared logic: images and forms
assets/                     Original images; resized for the web automatically at build time
scripts/                    build-web-assets (prepares images)
docs/                       Licenses of the fonts and components used (keep these)
```

| File | Purpose |
|---|---|
| `AGENTS.md`, `CLAUDE.md` | Guide for developers and AI coding assistants. |
| `.env.example` | The list of settings the site needs, without real values. |
| `package.json`, `package-lock.json` | Software the site uses and its commands; the lock file pins exact versions. |
| `vercel.json` | Hosting settings: server region (Singapore). |
| `next.config.ts` | Framework settings, such as redirects from old page addresses. |
| `.gitignore` | Files that must never be uploaded (passwords, personal notes, temporary files). |
| `tsconfig.json`, `eslint.config.mjs`, `postcss.config.mjs`, `components.json`, `next-env.d.ts` | Settings for the code tools. |

### Where things are stored

| What | Where |
|---|---|
| Pages and images | Vercel (served from a fast global network) |
| Form submissions | Not stored: emailed to the team only (Resend) |

The site has no database: every page is built ahead of time and served as is.

---

## For developers

Requires Node.js 20.9 or later.

```sh
npm ci
cp .env.example .env.local   # then fill in the values
npm run dev                  # http://127.0.0.1:3000
```

```sh
npm run lint
npm run typecheck
npm run build
```

### Deployment

Every push to `main` is deployed to production by Vercel. Set these under Vercel → Settings → Environment
Variables:

| Variable | Purpose |
|---|---|
| `FORMS_MODE`, `RESEND_API_KEY`, `FORMS_SENDER`, `FORMS_RECIPIENT` | Take Action forms by email (`FORMS_MODE=live` to send) |

Rules for changes: [AGENTS.md](AGENTS.md). Licenses: [docs/THIRD_PARTY_NOTICES.md](docs/THIRD_PARTY_NOTICES.md).
