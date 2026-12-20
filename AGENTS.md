# Apartmány I&V – agent notes

Static Next.js App Router site (Czech only) for **Apartmány I&V (15+, bez domácích mazlíčků)**, Plzeň-Bolevec.

## Commands

```bash
npm install
npm run dev
npm run build   # output: out/
```

## Content

- Copy, contacts, apartments, FAQ: `lib/content.ts`
- Site URL / routes / metadata: `lib/site.ts` (`PageKey` + paths)
- Photos: `public/photos/{apt1,apt2,apt3,apt4,hero,okoli}/`
- Image dimensions: `lib/image-sizes.ts`

## Pages (CS)

- **Home** — one-page (hero → highlights → apartmány → ceník+řád → okolí → FAQ → rezervace/kontakt)
- **Apartments** — full photo galleries + lightbox (`/apartmany/`)
- **Privacy** — GDPR page

Shared chrome: `components/SiteChrome.tsx`. Apartments view: `components/pages/ApartmentsPage.tsx`.
Section anchors via `sectionHref()` / `apartmentHref()` in `lib/site.ts`.

## Env

Copy `.env.example` → `.env.local`:

- `NEXT_PUBLIC_WEB3FORMS_KEY` (preferred) or `NEXT_PUBLIC_FORM_ENDPOINT`

## Non-negotiables

- Guests aged 15 and over, no pets; no invented prices; phone/email only from `lib/content.ts`
- Ignore leftover `web/` folder (not part of this app)
- Domain: `apartmanyiv.cz` (`public/CNAME`, `SITE_URL`)

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
