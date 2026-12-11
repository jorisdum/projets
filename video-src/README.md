# Le Temps — prototype vidéo

A Vite + React + TypeScript implementation of the "Le Temps — prototype vidéo" design canvas.

This folder is the source of the site published from `../video/`.

```bash
cp -r ../video/media public/media   # the images and videos are kept only once, in ../video/media
npm install
npm run dev
```

The app opens on the iPhone prototype; other screens are at `?screen=<id>` (also reachable from the prototype's menu):

| id | Screen |
| --- | --- |
| `iphone`, `ipad`, `desktop` | Home and video experience (one component, `device` prop) |
| `article-augmente` | Article augmenté — studio de publication |
| `place-video` | Place de la vidéo |
| `desk-short` | Miniature vidéo · outil du desk |

## Iterations

The whole prototype is kept once per iteration in `src/iterations/itN/`, frozen as it was shown, so
earlier iterations stay viewable. The « Itération » menu at the bottom right switches between them and lists what
changed in each (`src/iterations.ts`). `?it=N&screen=…` opens a given iteration; without `it`, the
latest opens. To start a new iteration:

1. Download the design's `Main.dc.html` (and any new media into `public/media/<id>.<ext>`).
2. Generate the screen: `python3 tools/dc2react.py Main.dc.html src/iterations/itN/VideoPrototype VideoPrototype tools/dc2react_main_pre.py`,
   then format it with prettier (see the top of `tools/dc2react.py`). Copy unchanged screens from the previous iteration.
3. Add the iteration, with its list of changes, at the end of `ITERATIONS` in `src/iterations.ts`.
   If the design system changed, add its bundle as `public/ds/letempsdesignsystem_96fa2c/components/bundle-itN.js`
   and set `ds: 'bundle-itN.js'` on the iteration: each iteration loads the bundle it was built with.

## Layout

- `src/iterations/itN/<Screen>/<Screen>.jsx`: state and behaviour (a class component; `renderVals()` returns what the view needs).
- `src/iterations/itN/<Screen>/<Screen>.view.jsx`: the markup, a function of those values.
- `src/iterations/itN/<Screen>/<Screen>.css`: page-level styles and animations.
- `src/lib/dc.js`: the small base class and style helpers the screens share.
- `src/design-system/ds.ts`: loads the Le Temps design system bundle and exposes its components as `DS.Button`, `DS.Glyph`, …
- `public/ds/letempsdesignsystem_96fa2c/`: the design system (tokens, fonts, component bundle, sample images).
- `public/media/`: images and videos used by the prototype.

Links between screens in the design (`href="PlaceVideo.dc.html"`) are mapped to `?screen=` routes in `src/App.tsx`.
Fixed-size screens shrink to fit the window.

## Deploying

```bash
npm run build
rm -rf ../video && cp -r dist ../video
```

Then commit and push `main`; GitHub Pages publishes the repository's `main` branch
(`https://jorisdum.github.io/projets/video/`). The build uses a relative base, so any path works.

## Offline archive

```bash
npm run build:offline
```

Writes `dist-offline/`: a folder that opens by double-clicking `index.html` (no server, no internet).
Everything is bundled into one classic script because browsers refuse JavaScript modules on `file://` pages.
Zip the folder to archive it.
