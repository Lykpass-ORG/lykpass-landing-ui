# Screenshots of the app, for the landing page

`npm run screenshots` photographs the real app (`../lykpass-client`) in light and dark, in en, fr, de and es,
and writes `public/shots/<name>-<light|dark>-<lang>.webp` (phones 780×1688, desktops 2160×1350).

- It needs Node 20+, Edge or Chrome (`BROWSER_PATH` to point at one) and the app's `node_modules`. No API, no database, no Docker.
- It starts what isn't running (`mock-api.mjs` on :8787, the app's dev server on :3100) and stops what it started.
- It takes the shots the website shows (`src/lib/shots.ts`); `-- --all` adds the spare ones (`m-home`, `m-receipt`, `m-ticket-door`, ...).
- Some of it: `npm run screenshots -- --only m-event,d-payouts --lang de --theme dark` (`--out <folder>` to try things elsewhere).
- The app elsewhere: `LYKPASS_CLIENT_DIR=/path/to/lykpass-client npm run screenshots`.
- `fixtures.mjs` is the fake world (Sunbird Live, its events, orders, payouts), in all four languages; dates follow the day you run it.
- `mock-api.mjs` answers `/api/v1` with it. A call it doesn't know is logged as `[mock] MISSING …` and answered empty: add it there.
- `capture.mjs` has the list of shots (`SHOTS`): address, who is signed in, what to scroll to. A line starting with `!` needs a look.
