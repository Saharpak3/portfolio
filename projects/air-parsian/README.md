# Air Parsian

An independent, fictional airline concept with simulated flights, weather and booking. No reservation or payment is processed.

## Run locally

```sh
npm ci
npm run dev
```

Open the Local address shown by Next.js. Use `npm run lint`, `npm run typecheck` and `npm run build` to verify the project. Next.js exports the standalone site to `out/`. Deploy that directory as static files or import this folder into a Next.js hosting project.

From the parent portfolio, run `npm run build` then `npm run preview` to test both sites. Use `npm run build:pages` for GitHub Pages. The parent portfolio builds and mounts this same project under `/air-parsian/`, or `/portfolio/air-parsian/` for GitHub Pages. Standalone builds use the root path. Set `AIR_PARSIAN_BASE_PATH` at build time if you are hosting it in another subdirectory.

## Content and design

- `data/i18n.ts` contains Persian and English interface text.
- `data/flights.ts` contains the mock destinations and telemetry.
- `app/globals.css` contains the color variables. The palette starts with `--base`, `--maroon`, `--primary`, `--teal` and `--warning`.
- `components/Globe.tsx` controls globe framing, route animation, bloom and Lite-mode point density.
- `components/Cabin.tsx` contains the procedural model. The class controls work without the 3D canvas.
- `node scripts/generate-map.mjs` regenerates the cached points from World Atlas (Natural Earth data) using topojson-client. The map points are committed so the site can render without fetching a live mapping service.

Click an airport or use the destination list, drag the globe, or press the arrow keys or WASD to rotate the overview. Press Escape to restore the overview and 1?4 to move to the main sections. Lite mode disables bloom and reduces point density and pixel ratio. Reduced motion disables camera flights, idle rotation and animated aircraft markers.

