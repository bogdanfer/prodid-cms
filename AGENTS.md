# Agent instructions

PRODid CMS is the Payload admin and API for the PRODid studio site. The public frontend lives in `prodid-web` and is not wired to this CMS yet.

## Hosting

- Runtime: Cloudflare Workers via OpenNext, matching Payload 3.90.2 `with-cloudflare-d1`.
- Database: Cloudflare D1 (`@payloadcms/db-d1-sqlite`).
- Uploads: Cloudflare R2 (`@payloadcms/storage-r2`).
- Do not add Vercel, Neon, Postgres, or the S3 adapter.

## Content

Keep inventory strings and Figma placeholders unchanged. Do not invent studio copy, team names, portraits, or social URLs.

Collections: `projects`, `team-members`, `awards`, `media`, `users`.
Globals: `site-settings`, `header`, `navigation`, `footer`, `contact`, `practice`, `projects-page`, `journal`.

Do not add Rise Apart SEO fields until a mapping check.

## Commands

```bash
npm install
npm run migrate
npm run seed
npm run dev
npm run lint
npm run typecheck
npm run build
npm run build:cloudflare
npm run generate:types
npm run generate:importmap
npm run migrate:create
```
