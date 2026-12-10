# Evelyn Yosiana: Portfolio

Personal portfolio: projects, experience, education, publications and awards.

**Live:** https://evelynnn04.github.io/portfolio/

Built with React, TypeScript, Vite, Tailwind CSS v4 and GSAP.

## Develop

```sh
pnpm install
pnpm dev        # http://localhost:5173/portfolio/
pnpm build      # type-check, build, then write per-project pages, sitemap and robots.txt
pnpm lint
```

Every push to `main` builds and deploys to GitHub Pages (`.github/workflows/deploy.yml`).

## Where things live

| Path | What |
| --- | --- |
| `src/data/` | All content: projects, experiences, education, publications, awards |
| `src/components/sections/` | One component per home page section |
| `src/pages/` | Home page and project page |
| `src/index.css` | Theme colors, panels, buttons, tooltip, shimmer and background glow |
| `source-images/` | Original screenshots and photos (not deployed) |
| `public/` | Files served as-is: web-sized images, icons, favicon, link-preview image |
| `scripts/` | Build and asset helpers (below) |

## Adding or changing a project

1. Add or edit its entry in `src/data/projects.ts`.
2. Put original screenshots in `source-images/projects/<project-id>/`, then make the web copies:
   ```sh
   py -3 scripts/optimize_images.py
   ```
   This writes `<name>.webp` (gallery) and `<name>.thumb.webp` (cards) under `public/projects/<project-id>/`.
   Reference the `.webp` path in `projects.ts`, e.g. `"/projects/<project-id>/<name>_1.webp"`.
3. Regenerate the project page color themes, taken from each project's logo or photos:
   ```sh
   py -3 scripts/extract_project_colors.py
   ```

## Scripts

| Script | What it does |
| --- | --- |
| `scripts/optimize_images.py` | Makes WebP images from `source-images/` into `public/` |
| `scripts/extract_project_colors.py` | Picks a seed color per project into `src/data/projectColors.ts` |
| `scripts/prerender-routes.mjs` | Runs after `vite build`: a static page per project for search engines and link previews, `sitemap.xml`, `robots.txt`, `404.html` |
