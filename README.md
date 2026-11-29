# GO HERITAGE

A cinematic Karnataka tourism site — plain HTML, CSS and JavaScript, no build step.

## Run locally

```bash
npm install
npm start
```

Opens at http://localhost:3000 (serves `go-heritage.html`).

## Structure

- `go-heritage.html` — homepage (inline styles/scripts, SVG Karnataka district map)
- `map.html` — full interactive 3D map (MapLibre + Three.js)
- `pages/` — district heritage guides (`vijayanagara.html`, `mysuru.html`, …)
- `responsive.css` — shared responsive rules
- `karnataka-mask.geojson` — state outline used by the 3D map
- `images/`, `videos/` — local media
- `server.js` — Express dev server (port 3000)
- `vercel.json` — Vercel rewrite (`/` → `/go-heritage.html`)
