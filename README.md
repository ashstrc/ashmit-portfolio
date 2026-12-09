# Midnight Aurora — Ashmit Kumar

**V4.8.0 Stable release checkpoint** · React, Vite, WebGL and browser-based engineering experiments.

A personal software engineering and AI portfolio with a cinematic first-visit entrance, dual elemental themes, professional credentials, interactive technical demonstrations and a local Node backend.

## Local development

Use a Node.js version supported by the locked Vite version (Node 22.12+ on the 22.x line, or a compatible later supported version). From a checkout:

```bash
npm ci
npm run check
npm run dev
```

Open the URL printed by Vite (normally http://localhost:5173). Development proxies API requests to the local backend.

## Production verification

```bash
npm run build
npm run report:bundle
npm start
```

Open http://localhost:4173. Stop the server with Ctrl+C. The Node server serves generated route HTML and the analytics/guestbook APIs. Use the [release checklist](docs/releases/4.8.0.md) for acceptance.

## Features

- The Awakening: first-visit entrance, silent by default, skippable.
- Thunder and water visual themes, optional companions, synthesized Ryoku Radio, reduced-motion controls.
- Searchable Project Explorer with nine curated entries, eight technical case studies, resume, certificate previews, engineering laboratory, skill universe, journal and evolution archive.
- Professional homepage with sampled public GitHub activity and aggregate traffic reporting.

## GitHub Pages (static public site)

The intended free public URL is `https://ashstrc.github.io/`. Keep this repository as the source. A separate public `ashstrc.github.io` repository runs the workflow in `deploy/pages.yml`, builds the public source `main`, runs tests, and deploys only the verified static output. See [one-time setup and verification](docs/GITHUB-PAGES.md). The Pages build keeps the frontend routes and browser features; an optional Cloudflare Worker + D1 enables public aggregate analytics, otherwise analytics and guestbook show explicit unavailable notices. The normal Node build remains unchanged.

## Deployment and privacy

Set `SITE_URL` at build time to the actual public HTTPS origin before deploying an indexable production build. Without it, builds intentionally use noindex and omit the sitemap. Do not configure a preview with the production origin. Serve generated route HTML before any SPA fallback. Static-only hosting does not provide the persistent Node APIs; the Node deployment needs writable persistent storage and a single instance for its local JSON-backed counters and guestbook. Configure guestbook moderation as documented in the repository before enabling it publicly.

Analytics counts page views, not unique visitors; automated traffic can inflate counts. No raw IP, referrer or cookie identifiers are stored by the counter. Guestbook messages require moderation. Theme, motion, entrance and discovery preferences are local to the visitor's browser. Optional GitHub activity fetches use public API requests.

Review the public resume, credentials, project links and project status before sharing. Private projects, incomplete implementations and historical screenshots are not represented as production deployments. No formal WCAG conformance or measured Core Web Vitals claim is made.

## Documentation

See [changelog](CHANGELOG.md), [release verification](docs/releases/4.8.0.md), [SEO](docs/SEO.md), [accessibility](docs/ACCESSIBILITY.md), [performance](docs/PERFORMANCE.md), [assets](docs/ASSETS.md), [mobile](docs/MOBILE.md), [entrance](docs/AWAKENING.md), [analytics](docs/ANALYTICS.md), [credentials](docs/CREDENTIALS.md) [home hub](docs/HOME-HUB.md) and [showcases](docs/SHOWCASES.md).
