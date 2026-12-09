# Free GitHub Pages deployment

Source stays in `ashstrc/ashmit-portfolio`. The separate public user-site repository `ashstrc/ashstrc.github.io` serves the root domain, so existing absolute asset URLs and BrowserRouter routes work without a base-path migration. No paid domain or cross-repository deployment credentials are needed. The workflow checks out public source main, runs tests and the Pages build, then deploys only the verified dist artifact. The deploy job alone receives Pages write and OIDC permissions.

## Local checks

Run `npm ci && npm run check && npm run build:pages`. Use `npm run preview` to inspect the Pages build, including direct `/projects/traceforce/`, resume, analytics and guestbook routes. The Pages build disables analytics requests unless an optional public analytics Worker origin is configured, and disables guestbook forms; the normal build and Node backend are preserved. Do not use the production SITE_URL for unrelated preview builds. Review the already-public resume and credential assets before publication.

## One-time activation

After the source changes merge into main, create the public repository named exactly `ashstrc.github.io` under `ashstrc` (do not overwrite an existing repository). Initialize it with a README on main. In that repository's Settings → Pages, choose GitHub Actions as the publishing source. Copy `deploy/pages.yml` from the source repository to `.github/workflows/deploy.yml` in the site repository's main branch. The initial push triggers the deployment. No personal access token needs to be saved in Actions.

The workflow also runs manually and twice hourly (at minutes 17 and 47 UTC) to pick up source main changes. Scheduled runs may be delayed by GitHub, and inactive public repositories can have their schedules disabled after 60 days; re-enable the workflow or run it manually. This is periodic synchronization, not an instant cross-repository push trigger. If the workflow template changes later, update the copy in the site repository.

## Live acceptance

Confirm the workflow succeeds and the environment URL is https://ashstrc.github.io/. Check homepage, projects, direct TraceForce route and refresh, both themes, mobile layout, resume and certificates, labs, developer terminal, analytics/guestbook static notices, robots.txt and sitemap.xml. Verify unknown routes show 404. The site does not run Node or store shared data. GitHub activity is still fetched from the public GitHub API subject to its limits. Persistent analytics and moderated guestbook remain available in the original Node deployment, not on Pages. No claim of live deployment until the workflow and public URLs are verified.

To enable live public analytics without moving the site, see [Cloudflare Worker setup](PUBLIC-ANALYTICS.md). Guestbook still requires a separate backend.
