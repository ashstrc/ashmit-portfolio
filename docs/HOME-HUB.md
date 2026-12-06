# Homepage professional hub

The homepage's cinematic hero and selected projects are unchanged. The lower section now includes a static wrapping technology stack, public repository activity, explicit project status, professional profile navigation and exploration cards. It replaces the third-party contribution-calendar image and duplicate plain links.

GitHub activity fetches at most five recent commits each from two public repositories, sorts their committer dates and shows the latest five combined. This is a sampled repository timeline, not the user's contribution graph or a full commit count. Successful responses are cached in browser memory for five minutes. Timeout, partial response and unavailable states are explicit. No token or private repository is queried; visitors' browsers contact the public GitHub API.

Project statuses are editorial metadata in src/home-hub-data.js. Update them as projects progress; do not imply an unfinished project is released. Verify both themes, mobile layouts, all seven navigation cards, GitHub links, rate-limit/timeout handling, and npm run check.