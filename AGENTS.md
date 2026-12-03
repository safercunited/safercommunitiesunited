# Safer Communities United — guide for coding agents

Community website for Keystone–Odessa (Hillsborough County, Florida).
Read this before changing anything. Humans: see [README.md](README.md).

## Stack

- Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, ESLint.
- Hosting: Vercel, functions in `sin1` (`vercel.json`). **A push to `main` deploys production.**
- No database: every page is prerendered from the copy in `src/content/`.
- Forms: emailed through Resend when `FORMS_MODE=live`; nothing is stored.

## Commands

```sh
npm ci
npm run dev          # http://127.0.0.1:3000
npm run lint
npm run typecheck
npm run build        # also builds the web images first (scripts/build-web-assets.mjs)
```

Run `lint`, `typecheck` and `build` before handing work back.

## Layout

```text
src/app/(site)/        public pages (Home, Issues and its three topics, The Facts, The Proposal, Take Action)
src/app/api/forms/     form endpoint (/api/forms/[form])
src/components/<page>/ sections of each page; layout/ for header and footer
src/content/*.ts       the website copy, one file per page (site.ts: menu, footer, notices)
src/lib/               image and form helpers
assets/                source images; public/assets/ and src/content/assets.generated.json are generated
```

## Rules

- Never commit `.env*` files or print secrets (`RESEND_API_KEY`).
- Do not commit or push unless the owner asks; `main` is production.
- Keep the approved design: change copy in `src/content/`, not by redesigning sections.
- Third-party code and fonts need a line in [docs/THIRD_PARTY_NOTICES.md](docs/THIRD_PARTY_NOTICES.md).

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
