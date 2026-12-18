# The Journey: Monu's portfolio

A single-page portfolio built with Next.js (App Router, static export), TypeScript, Tailwind CSS v4 and Framer Motion (`motion`).
The centrepiece is a hand-painted map whose dashed route draws itself as you scroll.

**All text lives in [`src/data/content.ts`](src/data/content.ts).** Edit it without touching any component.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run lint
npm run build    # static site written to ./out
```

To preview the build locally: `npx serve out`.

## Replace the placeholders

- `public/images/me.jpg`: your photo (a portrait around 4:5, ~800×1000 px works well)
- `public/resume.pdf`: your résumé
- Every `<...>` value in `src/data/content.ts` (search for `<`)

## Deploy

### Vercel
Import the repo in Vercel. It detects Next.js, runs `npm run build` and serves `out/`. No settings needed.
(Or `npx vercel` from the project folder.)

### GitHub Pages
1. Push to GitHub, then go to **Settings → Pages → Source** and choose **GitHub Actions**.
2. `.github/workflows/deploy-pages.yml` builds and deploys on every push to `main`.
   It sets `NEXT_PUBLIC_BASE_PATH=/<repo-name>` so assets resolve under `https://<user>.github.io/<repo-name>/`.
   For a `<user>.github.io` repo or a custom domain, set it to an empty string.

### Any static host (Netlify, Cloudflare Pages, S3, nginx…)
Run `npm run build` and upload the contents of `out/`. Build command `npm run build`, publish directory `out`.

## Structure

```
src/app/                  layout.tsx (fonts, filters), page.tsx, globals.css (theme tokens)
src/components/           Navbar, Hero, Work, Projects, Skills, Exploring, Contact, TheEnd, Reveal
src/components/Journey/   Journey (section), JourneyMap (scroll logic), RoutePath, Stop, Marker,
                          Landscape (painted scenery), geometry.ts (route layout maths)
src/components/illustrations/  Home, School, College, Office, PaperTexture, WatercolorFilters
src/data/content.ts       all content
```

## Notes

- The journey route maps the viewport position to a point on the path (a lookup table built with `getPointAtLength`),
  so the line is drawn to about 62% down the screen. Per-frame work only writes a mask dash offset and the marker transform.
- `prefers-reduced-motion`: every animation renders in its final state (full route, all stops, no floating).
- Desktop and mobile use different route layouts (left-right winding vs. a narrower zig-zag), chosen with a media query.
