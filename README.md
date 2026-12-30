# PRODid CMS

Payload CMS for the PRODid architecture studio site. The public website stays in `prodid-web`. This app is the content admin and API.

Runtime: Cloudflare Workers, using Payload's official Cloudflare path (OpenNext).
Database: Cloudflare D1.
Uploads: Cloudflare R2 through `@payloadcms/storage-r2`.
Password hashing uses `auth.passwordHashIterations: 100000`. Workers reject Payload's default 600000 PBKDF2 iterations.

`wrangler.jsonc` binds the `prodid-cms` D1 database. Local commands use Wrangler's local D1 and R2 copies (`remote: false`). Set `PAYLOAD_CLOUDFLARE_REMOTE=true` and `"remote": true` only when talking to the deployed D1 database.

## Prerequisites

- Node.js 20.9 or newer
- npm
- Wrangler, installed with the project

## Local setup

```bash
npm install
cp .env.example .env
cp .dev.vars.example .dev.vars
```

Set `PAYLOAD_SECRET` in both files to a long random string:

```bash
openssl rand -base64 32
```

Create the local D1 schema and seed inventory content:

```bash
npm run migrate
npm run seed
npm run dev
```

- CMS: http://localhost:3000
- Admin: http://localhost:3000/admin

Local D1 and R2 bindings are simulated by Wrangler in `.wrangler/state`. Production uses the deployed D1 database and R2 bucket.

## Content

Collections: Projects, Team members, Awards, Media, Users.

Globals: Site Settings, Header, Navigation, Footer, Contact, Practice, Projects page, Journal, Robots.txt.

Seed copies strings and images from the current site inventory, including `public/favicon.svg`. Figma placeholders and Lorem stay as they are.

Page SEO fields: `seoTitle`, `seoDescription`, `canonicalUrl`, `robotsIndex`, `robotsFollow`, `ogImage`. Projects also have `includeInSitemap`. Site Settings holds site name, default description, and default social image. `/sitemap.xml` and `/robots.txt` read those fields.

## Checks

```bash
npm run lint
npm run typecheck
npm run build
npm run build:cloudflare
```

Workers cannot run `sharp`, so Media crop, focal point, and image sizes are off.

## Generate types

```bash
npm run generate:types
npm run generate:importmap
```
