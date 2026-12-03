# Deployment

PrivateLifeTracker has two deployable pieces: the static starter in the repository root and the React tracker in `frontend/`. The React build uses relative asset paths (`base: './'`), so it works from a sub-path or a domain root.

## Vercel (React tracker)

`vercel.json` is included:

- Install: `npm install --prefix frontend`
- Build: `npm run build`
- Output: `frontend/dist`

Import the repository in Vercel and keep the defaults from `vercel.json`, or run `npx vercel` from the repository root.

## GitHub Pages

The bundled workflow (`.github/workflows/deploy-pages.yml`) publishes the root static starter. To publish the React tracker instead:

1. Add a step after checkout: `actions/setup-node@v4` with Node 22, then `npm install` and `npm run build`.
2. Change the upload step `path` to `frontend/dist`.
3. Set **Settings → Pages → Source** to **GitHub Actions**.

The site is served at `https://<user>.github.io/PrivateLifeTracker/`.

## PWA notes

The tracker ships `frontend/public/manifest.webmanifest` and a theme colour so browsers can show an installable, standalone app. The root starter additionally has a service worker (`sw.js`) for offline caching; the React tracker does not register one.

## Security headers

Data never leaves the browser. On Vercel you may add a `Content-Security-Policy` such as `default-src 'self'; img-src 'self' data:; style-src 'self' 'unsafe-inline'` via `vercel.json` headers.
