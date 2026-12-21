# Air Parsiana

An independent portfolio redesign by Sahar Pak, inspired by [Air Parsiana](https://www.airparsiana.com/). Flight data and bookings are simulated.

## Run independently

```sh
npm ci
npm run dev
npm run lint
npm run typecheck
npm run build
```

Open the local address shown by Next.js. The independent export is in `out/`. GitHub Pages hosts the project at `/portfolio/air-parsian/`. The portfolio's Vercel deployment directs `/air-parsian/` to this same public build.

## Design and scene

- `reference/` adapts the supplied Air Parsiana concept. `app/FlightControl.tsx` loads the browser-only WebGL application.
- `app/reference.css` uses the official Air Parsiana palette, including navy `#090F1B`, surface blue `#13213C`, gold `#C89759` and light silver `#E7E9EC`. The assets and palette are shared by the Persian and English views.
- The daytime imagery is [NASA Blue Marble: Next Generation](https://commons.wikimedia.org/wiki/File:World.topo.2004-04.png). A single fixed canvas holds the starfield, Earth, great-circle flight routes and the cabin cutaway. Drag the cabin view to orbit the aircraft. The camera moves toward Earth as the user scrolls into the routes section. Destination selection is also available through keyboard-focusable controls.
- Lite mode uses smaller textures and a lower rendering resolution. Both modes render directly to the canvas with atmospheric lighting in the globe shader. Reduced motion cuts between scenes. The 2D mode keeps the route list, destination brief and demo booking available.
- Useful test URLs are `?2d&noboot` and `?lang=en&motion=reduce&noboot`.
- Earth, night, normal, clouds and specular maps are WebP derivatives of the supplied texture pack, attributed there to [Three.js planet textures](https://github.com/mrdoob/three.js/tree/dev/examples/textures/planets). The star field uses [NASA Scientific Visualization Studio Deep Star Maps 2020](https://svs.gsfc.nasa.gov/4851/).
