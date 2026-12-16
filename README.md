# akbarafriansyah.my.id

A single-page personal site for Muhamad Akbar Afriansyah: name, title, and links. Built with Next.js (App Router) and Tailwind CSS. Light and dark mode follow the visitor's system setting.

The name animates in letter by letter (letters hop when hovered), and a kinetic-typography background of oversized words slides past in rows. All motion is pure CSS and stops for visitors who prefer reduced motion.

### Easter eggs

Visitors can click the letters of the name, or just type, to spell hidden words. Each word triggers something:

| Word | What happens |
| --- | --- |
| `HAI` | A 👋 shower, and the email link lights up |
| `DARK` / `DAY` | Switches the page to dark or light for this visit |
| `AKBAR` | The name does a wave, with confetti |
| `RFID` | A scanner beam sweeps the page: "1 × Akbar scanned, in stock" |
| `BASH` | Opens a small fake terminal (`help`, `whoami`, `ls skills`, `sudo hire akbar`…) |
| `MAKAN` | It rains Indonesian food |

Finding all seven gives a final celebration. The *hidden words* button (bottom right) shows hints, and progress is saved in `localStorage`. The word list and hints are in `lib/easter-eggs.ts`, and the effects are in `app/components/name-game.tsx`. Every letter of a new word must appear in the name, and there is no E, O, T or P.

## Editing

Everything on the page comes from `content/profile.json`:

| Field | Shown as |
| --- | --- |
| `name` | Page heading |
| `headline` | Title under the name (an `&` is shown in the accent colour) |
| `keywords` | Words used in the moving typography background |
| `links` (`{ label, href, display }[]`) | The link list, in order. `display` is the text on the right; leave it out to show the URL. |

To add or remove a link, edit the `links` array. No code changes are needed.

## Local development

```bash
pnpm install
pnpm dev
```

| Variable | Purpose | Default |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Absolute URL used for metadata, the share image and the sitemap. | `https://akbarafriansyah.my.id` |

## Routes

- `/`: the page.
- `/opengraph-image`, `/twitter-image`: generated share image (name and title).
- `/api/profile`: the profile JSON, for external consumers. It supports `?cache=no-store` or `?cache=public&maxAge=300`.
- `/sitemap.xml`, `/robots.txt`.
- The old section URLs (`/about`, `/projects/*`, `/essays/*`, `/now`, `/contact`, `/quotes`) redirect to `/` (see `next.config.js`).

## Analytics

Plausible is loaded lazily and only when the browser's "Do Not Track" setting is off.

## Deployment

Deployed on Vercel from `main` with the default build command (`pnpm build`). Set `NEXT_PUBLIC_SITE_URL` for all environments.
