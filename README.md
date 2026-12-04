# Ashmit Kumar — Portfolio Website

A responsive React + Vite portfolio featuring projects, skills, experience, and contact links.

## Run locally (Arch Linux / any system with Node.js)

```bash
cd ashmit-portfolio
npm install
npm run dev
```

Open the localhost URL shown in the terminal (typically http://localhost:5173).

## Production build

```bash
npm run build
npm run preview
```

The production site is generated in `dist/`.

## Customize before publishing

- Update project descriptions, skill lists, project URLs, and contact details in `src/main.jsx`.
- Replace `public/ashmit-photo.png` with a higher-quality portrait if desired (the supplied image is a screenshot, including a border/overlay).
- POXY and Rakshak are intentionally marked without invented repository links; add their actual public URLs when ready.
- The contact email is currently `ashmitkstrc2004@gmail.com`.
- Review all public-facing claims and project readiness before sharing with recruiters.

## Publish for free

Push this project to GitHub and connect the repository to Vercel. For Vite projects the build command is `npm run build` and output directory is `dist`. Alternatively deploy `dist/` as a static site with a hosting provider.

This is a standalone portfolio, not connected to any account or deployment yet.

## Routing
React Router uses clean URLs. Configure your production host to rewrite unknown paths to index.html (SPA fallback). Vite handles this locally.

## V4 Midnight Aurora
Run `npm install && npm run dev`. For real page-view counts run `npm run build && npm start` in a separate terminal (port 4173); dev proxies API requests there. Counts are anonymous daily page views, not unique visitors, stored in visits.json; no IPs or cookies collected by this counter. Public endpoint can be inflated by bots; not suitable for audited metrics. Deploy to a Node host with persistent disk for durable counts. Static hosting does not provide the API. GitHub calendar depends on ghchart.rshah.org; profile link remains available. Add your verified resume as public/resume.pdf and rebuild. Certification gallery is intentionally empty pending supplied evidence. Other projects retain existing descriptions; no invented screenshots. The landscape is original SVG artwork. 
