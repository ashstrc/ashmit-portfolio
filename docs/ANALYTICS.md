# Portfolio analytics

The dashboard reads aggregate page views from the included Node server at /api/visits?range=7|30|90. It is not a unique visitor counter. Daily totals use UTC and include the current partial day. The prior comparison is the immediately preceding equal-length interval. No previous views means no percentage baseline.

Storage: visits.json by default; override ANALYTICS_FILE with a persistent writable path. Existing date-to-count files are read as legacy totals with unknown page attribution, and converted to v2 on the next successful write. Back up the file before deployment. Writes are serialized and atomically renamed; run a single Node process per storage file. Corrupt files disable analytics rather than overwriting history. Do not commit the file. Static-only deployments cannot serve the API.

Tracking stores bounded predefined page labels, never raw paths, query strings, cookies, visitor IDs or IP addresses. The same file can contain development and production traffic if shared. For separate environments set ANALYTICS_FILE to distinct persistent files outside the public build. Bots and fabricated requests may affect counts: basic request validation and a global 240-post/minute limit are not bot detection. Reverse proxy/host logs are independent from this module.

Verification: npm run check; open /analytics in both themes, switch date ranges, navigate between pages, refresh and check page counts. Test an empty isolated file and a legacy fixture; verify persisted counts after restart. The dashboard includes accessible daily data and an explicit unavailable state.

## Public GitHub Pages analytics (optional)

With an explicitly configured Cloudflare Worker origin, the Pages build reuses the dashboard and sends only normalized path values to the Worker. The Worker maps registered routes to predefined categories and stores UTC day/category counts in D1. No cookie, IP address, referrer, visitor identifier, raw path or user agent is stored by this application. Cloudflare independently handles network requests. Counts start when the new D1 service is activated; local historical counts are not imported. A database-enforced 5,000-event daily ceiling, small request bodies and exact allowed origin bound abuse, but a spoofed origin or bots can still inflate or exhaust counts; this is not authentication or audited unique-visitor measurement. Cloudflare Free quotas may make data temporarily unavailable. See `docs/PUBLIC-ANALYTICS.md` for setup.
