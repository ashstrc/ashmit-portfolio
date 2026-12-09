# Public analytics for Midnight Aurora

The site remains on GitHub Pages. A separate Cloudflare Worker provides `/api/visits` with D1 aggregate persistence. Use a Cloudflare Workers Free account; do not enable paid usage. Free quotas and service terms are subject to change. The public dashboard counts observed page views, not visitors. No tracking of past public visits is possible. Existing local Node counts remain separate. The guestbook is not enabled by this change.

## Validate locally

`npm ci && npm run check && npm run build:pages`

The new tests exercise real SQLite queries via Node's built-in SQLite module (Node 22.12+ or Node 24), CORS, report windows, input validation, daily caps and optional endpoint configuration. They do not establish live D1 behavior; verify the deployed service below.

## One-time setup after merging

From the source repository root, log into your own Cloudflare account:

```bash
npx wrangler@4 login
npx wrangler@4 d1 create midnight-aurora-analytics
```

Use the database ID returned by Wrangler to make a local config from the template (the database ID is not a credential):

```bash
cp worker/wrangler.example.toml worker/wrangler.local.toml
```

Replace REPLACE_WITH_D1_DATABASE_ID in worker/wrangler.local.toml with the actual database UUID. Do not paste login tokens or credentials into chat. The local config is gitignored. Verify account, Free plan and database before applying:

```bash
npx wrangler@4 d1 migrations apply DB --remote --config worker/wrangler.local.toml
npx wrangler@4 deploy --config worker/wrangler.local.toml
```

Use the actual HTTPS workers.dev origin printed by deploy. Configure the public GitHub Actions repository variable `VITE_ANALYTICS_ORIGIN` in ashstrc/ashstrc.github.io (no API secret needed). Copy the latest deploy/pages.yml into the existing site's .github/workflows/deploy.yml, preserving the existing workflow history. Run Deploy Midnight Aurora manually or allow the workflow push to trigger it. Normal Node builds ignore the public endpoint.

## Verify deployment

Use curl with the exact Origin: https://ashstrc.github.io header to request the Worker URL /api/visits?range=7. Confirm a successful report with zeros for a new DB. Open the live homepage and TraceForce, then /analytics and Refresh. Confirm real totals and page categories, date range changes, refresh, mobile and both themes; blocking network requests must show the unavailable state. Test origin rejection and invalid payloads without generating substantial traffic. GitHub Pages deployment must be verified before sharing the dashboard.

## Operational boundaries

The app stores only UTC day, predefined page category and count. The public Worker rejects other origins, validates registered paths, limits JSON payloads to 1 KiB and atomically caps accepted events at 5,000 per UTC day. Origin checks do not authenticate clients, and a malicious client can spoof an origin, inflate counts or exhaust service quotas. There is no uniqueness measurement, bot filtering, cross-device identity or IP persistence in D1. Cloudflare infrastructure may process network metadata independently. Free-plan limits may reject requests; the UI does not invent counts. The 5,000 cap is an application safeguard, not a guarantee of quota availability. Disable the repo variable and redeploy to revert to the static notice.
