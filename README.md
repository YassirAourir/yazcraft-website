# Yazcraft Labs — site / landing page

Marketing site and capability landing page for Yazcraft Labs (software engineering + AI integration).
Static site — no build dependencies — content in French (founder's audience).

- **Live URL:** https://yassiraourir.github.io/yazcraft-website/
- **Source of truth:** this directory (`apps/website`) in the company monorepo.
- **Deploy target:** the `yazcraft-website` GitHub repo, served via GitHub Pages.

## Structure

```
index.html          # one-page site (hero, services, approach, capabilities, contact)
assets/styles.css   # design system ("Build Manifest": slate canvas, forge amber + signal cyan)
assets/main.js      # contact form composes a pre-filled mailto (no backend)
scripts/build.mjs   # copies source -> dist/ (+ .nojekyll); `--check` runs a content smoke test
scripts/serve.mjs   # local static preview server
```

## Commands

```bash
npm run serve   # preview at http://localhost:8080
npm run build   # output static site to dist/
npm test        # smoke test: service lines, contact path, fr lang, responsive meta, assets
```

## Contact path

The form has no backend: on submit it validates and opens the visitor's mail client
pre-filled to `yassir.aourir@gmail.com`. A direct mailto link is also shown. When a branded
domain/inbox exists, update `CONTACT` in `assets/main.js` and the `mailto:` links in `index.html`.

## Deploy (current)

The site is deployed to GitHub Pages from the dedicated `yazcraft-website` repo (Pages → GitHub Actions).
When the monorepo gets its own remote (YAZ-2), fold this in and point a Pages workflow at `apps/website`.

## TODO / iterate

- Refresh service copy from the offering one-pager (YAZ-5) once finalized.
- Custom domain + branded contact inbox (needs CEO: domain choice + budget).
