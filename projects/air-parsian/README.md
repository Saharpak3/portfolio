# Air Parsian

A fictional airline concept by Sahar Pak. Flights, weather and booking are simulated. The form does not reserve a real flight or collect payment.

## Run

```sh
npm ci
npm run dev
npm run lint
npm run typecheck
npm run build
```

Open the Local address printed by Next.js. The independent export is in `out/`. The parent portfolio mounts it at `/air-parsian/` on Vercel and `/portfolio/air-parsian/` on GitHub Pages. To test the integrated export, run the parent project's `npm run build` and `npm run preview`. The parent also exposes `npm run build:pages` and `npm run test:air`.

## Scenes and palette

- `components/Journey.tsx` owns a single sticky R3F Canvas. It renders each visible scene through a Drei View sized to the corresponding layout slot.
- `WindowScene` uses a procedural cloud shader and oval framing. `OrbitScene` blends day and night Earth textures, separate clouds and a Fresnel atmosphere. `InteriorScene` builds a first-person procedural cabin, with Economy and Business layouts and four interactive details.
- `app/globals.css` defines the navy, gold, white and silver palette. Start with `--deep`, `--navy`, `--surface`, `--gold`, `--ink` and `--silver`.
- `data/i18n.ts` contains localized interface copy. `data/flights.ts` contains the demo routes. Zustand stores language, route selection, cabin class, sound and Lite mode.
- Controls are available without WebGL. Lite mode reduces Earth texture resolution, camera draw density and pixel ratio, and omits HDRI. Reduced-motion mode avoids animated camera transitions and smooth scrolling.

## Assets

Earth surface, night, normal, clouds and specular maps are WebP derivatives of the supplied asset pack, attributed there to [Three.js planet textures](https://github.com/mrdoob/three.js/tree/dev/examples/textures/planets). The full-resolution Earth maps are at most 3072 pixels wide, with separate 768-pixel Lite maps.

The desktop star field uses [Deep Star Maps 2020 from NASA's Scientific Visualization Studio](https://svs.gsfc.nasa.gov/4851/). Cabin lighting uses [Studio Small 08 by Poly Haven](https://polyhaven.com/a/studio_small_08), at 1K. The WebGL fallback images are renderings of this project's scenes.

A cabin GLB was absent from the attachments. The site uses a procedural interior. A potential source for a future lightened, attributed model is [A detail airplane cabin on Sketchfab](https://sketchfab.com/3d-models/a-detail-airplane-cabin-blender-7d175b0d6c6e4075b9a3648000174f8b).
