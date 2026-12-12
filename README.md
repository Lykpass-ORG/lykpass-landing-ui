# lykpass-landing-ui

The public website for Lykpass (lykpass.com): what the product does for people going out and for
organizers, with the help center and the legal pages. The app itself is `lykpass-client`
(app.lykpass.com); every button here leads into it.

Next.js (App Router), Tailwind CSS v4, Lenis smooth scroll. English, French, German and Spanish; light and dark.

## Pages

| Address | What it is |
| --- | --- |
| `/[lang]` | Home: the attendee flow, the organizer tools, where Lykpass is open, FAQ |
| `/[lang]/attendees` | Everything for people going out |
| `/[lang]/organizers` | Everything for organizers, and what it costs |
| `/[lang]/help` | The help center, searchable (read from the API) |
| `/[lang]/terms`, `/[lang]/privacy` | The legal documents in force (read from the API) |

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
```

## Configure

Copy `.env.example` to `.env.local` (and set the same variables in your host, e.g. Vercel).

- `NEXT_PUBLIC_SITE_URL`: the production origin used for canonical URLs, the sitemap, robots.txt, hreflang, Open Graph and JSON-LD. Defaults to `https://lykpass.com`.
- `NEXT_PUBLIC_APP_URL`: the web app every button opens. Defaults to `https://app.lykpass.com`.
- `NEXT_PUBLIC_API_URL`: the Lykpass API (`…/api/v1`), the same one the app uses. The terms, the privacy policy,
  the help center and the list of countries are read from it on the server and cached (`src/lib/api.ts`), so
  the website never keeps its own copy of them. Without it, or while the API is down, the legal pages point to
  the app, the help page shows the short FAQ from the dictionary, and the countries block shows no number.

## Design

The website wears the app's design system ("ticket stock", `lykpass-client/app/assets/css/main.css`): the
same paper, ink and orange, the same radii, Barlow Condensed for display, Geist for text, Geist Mono for the
small printed labels, and the ticket's perforation as the signature. Tokens and our own classes are in
`src/app/globals.css`; classes of ours live in `@layer components` so a Tailwind utility always wins.

## Screenshots

Every product picture is a real screenshot of the app, filled with sample data, in both themes and all four
languages: `public/shots/<name>-<light|dark>-<lang>.webp`. `src/components/Shot.tsx` shows the one that
matches the page. To retake them after the app changes:

```bash
npm run screenshots
```

See `scripts/screenshots/README.md`. It runs the app against a small fake API on this machine: no real API,
no database, nothing to sign in to. A new shot is one line in `capture.mjs` and one name in `src/lib/shots.ts`.

## Content notes

- Every event, organizer, price and ticket in the screenshots is sample data, and the page says so.
- Text is in `src/i18n/dictionaries/{en,fr,de,es}.ts`; `en.ts` is the source and the others must have the same keys (the types enforce it).
- No numbers, logos or quotes we can't stand behind: the count of countries comes from the API.

## Boris, the AI assistant

Boris is the character that marks AI in Lykpass: a shaded, egg-shaped orange head with pill eyes, a smile, a little blush and a polka-dot party hat.

- In the code: `src/components/Boris.tsx` (`thinking`, `track`, `grounded`, `delay`). Animations live in `globals.css` under `.boris-*` and stop for reduced-motion users.
- Standalone files: `public/brand/boris.svg` (self-animating) and `public/brand/boris-static.svg`.
