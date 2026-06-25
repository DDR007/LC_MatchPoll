# Match Day Poll — Netlify version

A one-page voting site for the Life Sound vs Life Media match. Votes are stored
centrally so everyone sees the same live totals, which refresh on their own every
few seconds. Each person gets one vote that locks after they tap.

## What's inside
- `index.html` — the page (design + voting UI)
- `netlify/functions/get-votes.mjs` — returns the current tally
- `netlify/functions/vote.mjs` — records one vote and returns the new tally
- `netlify.toml` — tells Netlify where the functions live
- `package.json` — the one dependency the functions need (`@netlify/blobs`)

The vote count lives in **Netlify Blobs**, a key-value store built into Netlify.
When deployed on Netlify it configures itself — no API keys, no database to set up.

## Deploy (recommended: Git)
This path matters because Netlify needs to run `npm install` so the functions get
their dependency. A plain drag-and-drop of the folder skips that step and the
functions won't work.

1. Put this folder in a new GitHub repo (or GitLab/Bitbucket).
2. In Netlify: **Add new site → Import an existing project**, pick the repo.
3. Build command: leave blank. Publish directory: `.` (a dot).
4. Deploy. That's it.

### Alternative: Netlify CLI
```
npm install
npm install -g netlify-cli
netlify deploy --build --prod
```

## Resetting the votes (before the real event)
Testing will leave some votes in the store. To start fresh:
- In the Netlify dashboard → your site → **Blobs**, open the `matchday` store and
  delete the `tally` key. Next load starts at 0 / 0.

## A few honest notes
- **One vote per browser.** The lock is remembered in the visitor's browser. It
  stops normal double-voting. A determined person could clear their browser data
  and vote again — fine for a friendly church poll, not ballot-grade security.
- **Live, not instant.** Totals update for everyone every ~6 seconds, no manual
  refresh. If you ever want the bar to move the very instant someone taps, that's
  the Firebase realtime version — ask and I'll build it.
- **The poster still says 9AM.** The "9AM" and venue text are baked into the
  poster image at the top. The details strip below it shows the correct 3PM / iRest.
  Send me the editable poster (or ask) and I'll fix the artwork too.
