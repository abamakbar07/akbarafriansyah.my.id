# akbarafriansyah.my.id

The personal site of Muhamad Akbar Afriansyah — "warehouse ops by day, code by night". Built with Next.js (App Router) and Tailwind CSS; essays and project case studies are MDX files in `content/`.

## Design

- **Concept:** a shipping manifest / spec sheet — monospaced field labels, ledger-style rows, a barcode, and a single safety-orange signal colour.
- **Themes:** "Day shift" (light) and "Night shift" (dark). The first visit follows the system setting; the toggle in the header stores the choice in `localStorage` (`shift`). Colour tokens live in `styles/globals.css` as CSS variables and are exposed to Tailwind as `paper`, `surface`, `ink`, `muted`, `line`, `signal`.
- **Type:** Bricolage Grotesque (display), Instrument Sans (body), JetBrains Mono (labels), loaded with `next/font`.
- **Navigation:** header links on desktop; on every screen size, `⌘K` / `Ctrl+K` (or the *Menu* button) opens the command palette. `J` / `K` jump between sections on long pages.

## Editing content

| What | Where |
| --- | --- |
| Name, role, availability, email, socials, headline metrics, experience, toolkit | `content/profile.json` |
| Project case studies (`featured: true` sorts them first) | `content/projects/*.mdx` |
| Essays | `content/essays/*.mdx` |
| About / Now / Contact note / Quotes | `content/<page>/index.mdx` |

## Local development

```bash
pnpm install
pnpm dev
```

### Environment variables

The application reads a single environment variable that should be configured in both local and hosted environments:

| Variable | Purpose | Default |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Absolute URL used for metadata, social previews, and sitemap generation. | `https://akbarafriansyah.my.id` |

> Tip: when running locally you can set `NEXT_PUBLIC_SITE_URL=http://localhost:3000` to preview fully-qualified URLs in metadata.

## Profile API endpoint

The app exposes `GET /api/profile` as the single profile data endpoint used by server-rendered UI and external consumers.

### Response shape

The endpoint returns JSON from `content/profile.json` (with safe defaults when file content is missing or invalid):

- `name` (`string`) — full name shown on the profile card.
- `headline` (`string`) — role text shown in the role/company row.
- `company` (`string`) — company text paired with the headline.
- `location` (`string`) — location row on the Virtual ID Card.
- `bioShort` (`string`) — summary paragraph content.
- `tagline` (`string`) — highlighted motto on the home page.
- `socials` (`{ label: string; href: string; icon?: string }[]`) — contact/social links.
- `highlights` (`string[]`) — short expertise tags.
- `stats` (`{ label: string; value: string }[]`, optional) — optional profile statistics.
- `shortName`, `timezone`, `email`, `availability` (`string`) — used by the hero, contact page and footer clock.
- `metrics` (`{ label: string; value: string }[]`) — the headline numbers strip on the home page.
- `experience` (`{ role, company, period, points: string[] }[]`) — the track-record section.
- `toolkit` (`{ title, caption, items: string[] }[]`) — the "Day shift / Night shift" cards.

### Optional cache-control

`GET /api/profile` supports optional cache-control tuning through query parameters:

- `?cache=no-store` → sets `Cache-Control: no-store`
- `?cache=public&maxAge=300` → sets a public cache header with `max-age`, `s-maxage`, and `stale-while-revalidate`

## Production build

```bash
pnpm build
```

The command above runs the Next.js production build and validates MDX rendering, sitemap generation, and Open Graph image routes.

## Analytics & privacy

Plausible Analytics is loaded lazily via an inline loader that honours the browser’s “Do Not Track” preference. The tracker is only injected if DNT is not enabled, ensuring consent-friendly measurement without additional cookies.

## Deployment workflow

1. Create a new Vercel project and select “Import Git Repository”.
2. Point the project to this repository and keep the default build command (`pnpm build`) and output directory (`.vercel/output` handled automatically by Next.js).
3. Add the `NEXT_PUBLIC_SITE_URL` environment variable in the Vercel project settings for all environments (e.g., `https://akbarafriansyah.my.id`).
4. Trigger a production deployment by pushing to the `main` branch. Vercel will install dependencies with `pnpm`, build the Next.js app, and run the Edge OG image route automatically.
5. Once the build succeeds, connect the custom domain `akbarafriansyah.my.id` (or `akbarafriansyah.me`) from the Vercel dashboard and verify DNS settings. Vercel issues the TLS certificate automatically.

After DNS propagation completes you can verify the deployment by loading the site over HTTPS, confirming that page metadata resolves correctly, and that `/sitemap.xml`, `/robots.txt`, and `/api/og` respond as expected.
