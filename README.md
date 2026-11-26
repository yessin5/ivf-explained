# The IVF Dictionary

A plain-English dictionary of IVF treatment vocabulary, presented as an interactive 3D knowledge graph — modelled on [The AI Coding Dictionary](https://www.aicodingdictionary.com/).

## Run it

```bash
npm start
```

Then open <http://localhost:4173>. Requires Node.js (18+ recommended), but **no `npm install`** — Three.js and the JetBrains Mono font are vendored in `vendor/` (font licence in `vendor/fonts/OFL.txt`). This works on Windows, macOS and Linux.

Alternatively, serve the folder with any static server (e.g. `python3 -m http.server 8000`, or `python -m http.server 8000` on Windows, where the `python3` alias is often absent). Opening `index.html` directly via `file://` will not work on any platform because the app uses JavaScript modules.

## Project layout

```
index.html            Generated entry point (kept at the root for GitHub Pages)
src/                  Browser modules and stylesheet
  app.js              Three.js graph, search, term panel, editor, URL state, fallback
  data.js             74 terms across 7 sections, with lookup maps
  layout.js           Fixed node coordinates and connectivity values
  store.js            localStorage-backed mutations and subscriptions
  styles.css          Paper-and-ink design, loader, panel and dialogs
  index.template.html HTML shell used by the build script
scripts/              Zero-dependency Node tooling
  build.mjs           Regenerates index.html from the template and term data
  server.mjs          Static server for local viewing
assets/               Icon, web manifest and Open Graph image
vendor/               Vendored Three.js and JetBrains Mono (with licence)
docs/                 Maintainer docs: architecture and a historical folder snapshot
```

Nothing is installed or bundled: the browser imports the modules in `src/` directly. See [`docs/ARCHITECTURE.md`](./docs/ARCHITECTURE.md) for ownership, data flow and change side effects.

## How it works

- **`src/data.js`** — the 74 terms across 7 sections. Each term has a short definition, a longer definition (with `[[term-id|label]]` inline links), an example clinic exchange, related terms and a source URL.
- **`scripts/build.mjs`** — regenerates `index.html` from `src/index.template.html` plus a server-rendered, screen-reader-friendly article containing every definition. Run `npm run build` after editing `src/data.js`.
- **`src/layout.js`** — exact node coordinates, connectivity values and section centres copied from the reference graph, with the few IVF-only terms placed beside close relatives.
- **`src/store.js`** — the mutable, localStorage-backed data layer. It wraps the seed data in `src/data.js`, keeps `related` links symmetric, generates positions for new nodes, and notifies `src/app.js` to rebuild the graph after changes.
- **`src/app.js`** — the Three.js graph (reference-derived node positions, perspective camera, depth-shaded dark circles with small uppercase mono labels, drag to rotate, unlimited scroll zoom), search, term panel, keyboard navigation, URL state and the WebGL fallback.
- **`src/styles.css`** — the paper-and-ink editorial design, loading sequence and responsive bottom sheet.

## Interactions

| Action | What it does |
| --- | --- |
| Drag the graph | Rotate the constellation |
| Scroll / pinch | Zoom |
| Click a term | Open its entry and animate pulses along the links to related terms |
| Search (or press `/`) | Filter the graph and jump to a term |
| `←` / `→` | Browse previous / next term while an entry is open |
| `Esc` | Close the entry or clear the search |
| Palette button | Switch to the blue theme (white nodes and labels), or back to paper |
| Sound button | Mute the interface clicks |
| `+` button | Add a term |
| Edit / Delete in an entry | Edit or remove a term |
| Editor's "Connects to" list | Add or remove relationships |

Runtime edits are saved to `localStorage` under `ivf-dictionary:data:v1` and survive reloads. They do **not** rewrite the generated SEO article in `index.html` — run `npm run build` to bake the current data into it. To discard all edits, delete that localStorage key (or use your browser's site-data settings) and reload.

Entries can be linked directly with `?term=slug` (for example `?term=blastocyst`) and section colours with `&colors=1`.

## Medical note

This is an educational vocabulary project, not medical advice. Treatment decisions belong to you and your clinical team. Definitions link out to authoritative sources (HFEA, NHS, ASRM) where possible.
