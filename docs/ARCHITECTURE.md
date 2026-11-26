# How the code works

This document explains the design of The IVF Dictionary for people who maintain it. It describes what each part owns, how data moves through the system, and which changes have side effects elsewhere. For how to run the app and use its controls, see [`README.md`](../README.md).

The project is deliberately small and dependency-free: Three.js and the font are vendored, and the only Node scripts are a static server and a page generator. That simplicity is why there are no framework conventions to lean on — the flow below is the convention.

## 1. The shape of the project

The codebase produces two things from the same term data:

1. **A static, generated article** inside `index.html`. It is visually hidden (`sr-only`) but present in the HTML for search engines and screen readers.
2. **A client-side 3D graph**, built at runtime by `src/app.js` from the same terms plus fixed coordinates.

| File | Owns | Edit it when |
| --- | --- | --- |
| `src/data.js` | Site copy, 7 sections, 74 terms, `termById` and `sectionById` indexes | Definitions, links, examples, sources, new terms |
| `src/layout.js` | Fixed node coordinates and `inDegree`; section centroids/radii | You want a term to appear in a specific place |
| `src/store.js` | Mutable state over `src/data.js`/`src/layout.js`, localStorage persistence, subscriptions | Add/edit/delete semantics or saved-data format changes |
| `src/app.js` | Three.js scene, search, term panel, editor, URL state, fallback | Any interactive behaviour |
| `scripts/build.mjs` | Generates the hidden article in `index.html` | Build pipeline or escaping rules change |
| `src/index.template.html` | HTML shell, metadata, loader, controls, panel placeholder | Structure or metadata changes |
| `index.html` | **Generated output** at the repository root | Never by hand; run `npm run build` |
| `scripts/server.mjs` | Zero-dependency static server for local viewing | Serving rules or MIME types change |
| `src/styles.css` | Paper-and-ink design, loader, panel drawer, mobile sheet, dialogs | Visual or responsive changes |
| `vendor/`, `assets/` | Vendored Three.js, font and first-party static assets | Replacing an asset |

The project groups files by role rather than by feature: browser code lives in `src/`, Node tooling in `scripts/`, static assets in `assets/`, maintainer docs in `docs/`, and the generated entry point stays at the root so GitHub Pages can serve it directly. There is no bundler, package installation step, or framework lifecycle. Browser modules import each other directly, and Node runs the two `.mjs` scripts with built-in modules only.

## 2. Two sources of truth: terms and positions

`src/data.js` exports `site`, `sections`, `terms`, `termById` and `sectionById`. A term has this shape:

```js
{
  id: 'blastocyst',
  term: 'Blastocyst',
  section: 'basics',
  def: 'A short, plain-English definition.',
  prose: 'A longer explanation with [[embryo|inline links]] to other terms.',
  usage: ['Patient question', 'Clinic answer'],
  related: ['embryo', 'implantation'],
  source: 'https://…'
}
```

The `[[id|label]]` syntax in `prose` and `usage` is a lightweight internal link format. It is interpreted by the UI, not by Markdown.

`src/layout.js` is the second source of truth. It stores each term's exact `[x, y, z]` coordinates and an `inDegree` value copied from the reference graph. Those numbers are not recalculated: they deliberately preserve the original constellation. `inDegree` also drives circle radius, label size and depth fade in the renderer. The module builds `layoutByTerm` (a `Map` from id to coordinates plus degree) from the `layout` array.

`sectionLayout` holds section centroids and radii. It is currently reference data — nothing in `src/app.js` consumes it — so changing it has no visible effect today.

Three indexes matter:

- `termById` — built in `src/data.js`, kept in sync by `src/store.js` after edits.
- `layoutByTerm` — positions and degrees, also mutated by `src/store.js`.
- `flatIndex` — inside `src/app.js`, maps each term id to its position in the `terms` array. Line geometry addresses nodes by that array index, so **array order is significant**.

## 3. Build time: writing the static article

`scripts/build.mjs` imports `sections` and `terms` from `src/data.js`, escapes text, and assembles a hidden `<article id="main-content">` containing one section per category and a `<dl>` of term names and short definitions. It then reads `src/index.template.html`, replaces the `<!--ARTICLE-->` placeholder with that article, and writes `index.html`.

Consequences worth remembering:

- Run `npm run build` after any change to `src/data.js`, otherwise the static article goes stale.
- Runtime edits made through the editor are **not** written back to `index.html`. They live only in the browser's localStorage.
- The escaping rules are narrow: `scripts/build.mjs` escapes `& < > "` for text nodes. `src/app.js` has its own `esc()` helper that also escapes apostrophes, because it interpolates values into attributes. Keep both when adding new generated markup; never inject raw data into `innerHTML`.
- `src/index.template.html` is the source for the head metadata, skip link, loader, app shell and module script. `index.html` is the generated artefact.

## 4. Runtime state: `src/store.js`

`src/store.js` does not copy the seed data. It mutates the same `terms` objects and `layoutByTerm` entries that `src/app.js` imports, then notifies subscribers so the graph and panel can refresh. That is why modules can keep importing `terms` and `termById` directly.

Persistence uses one localStorage key, `ivf-dictionary:data:v1`. `persist()` writes a version, a timestamp, a copy of every term (including its `related` array) and the current coordinates. `load()` reverses it defensively: it checks for a non-empty term array, rebuilds `termById`, coerces unknown sections to `basics`, drops duplicate ids and dangling or self-referential links, removes layout entries for terms that no longer exist, and accepts only finite three-number coordinates.

Two invariants are maintained here:

- **Symmetry.** `setRelated()`, `addRelationship()` and `removeRelationship()` always update both ends of an edge. Because some seed links are one-sided, `relationshipsOf()` takes the union of both directions so the editor shows every real connection and removing one works from either side. `inDegree` is left untouched: it is the reference graph's connectivity weight, not `related.length`.
- **Stable placement.** New terms get positions from `ensurePosition()`, which averages the coordinates of related terms (or same-section terms as a fallback) and adds a small deterministic jitter derived from a hash of the term id. Nothing about new nodes is random.

`createTerm()` slugifies the name, resolves collisions with a numeric suffix, normalises input, adds the term, sets its relationships, persists and emits. `updateTerm()` and `deleteTerm()` follow the same pattern; deletion also removes reverse links and the layout entry. `reset()` removes the storage key and reloads the page — there is no in-app undo.

`subscribe()` registers callbacks and `emit()` calls each one, isolating failures so one bad listener cannot stop the rest. `src/app.js` uses this single subscription to rebuild indexes, clear a selection that no longer exists, rebuild the graph, reselect the current term and refresh search.

Use the exported store functions for changes. Adding a key directly to `termById` or editing `related` in place will not persist, notify listeners, or maintain symmetry.

## 5. The graph: `src/app.js`

`boot()` sets the runtime order:

1. `loadStore()` restores saved data, if any.
2. `rebuildIndexes()` recomputes `flatIndex`.
3. The panel shell is rendered, and `?term=` / `&colors=1` URL parameters are read.
4. The graph font is awaited so label textures use the intended typeface.
5. `createGraph()` builds the WebGL scene. If it throws, `showFallback()` replaces the graph with a plain list of terms.
6. The loader animation plays, then is removed.
7. A deep-linked term is opened silently.

`createGraph()` creates a `WebGLRenderer`, a perspective camera (50° field of view), and a `Group`, then calls `buildGraphScene()`, attaches pointer events and starts `animate()`.

`computeLayout()` combines two things: positions looked up from `layoutByTerm` (falling back to the origin) and edges from `buildEdges()`. Edges are the unique union of every term's `related` links **plus** a chain through the terms of each section in array order, closed into a loop. That chain is what gives each section its visible thread even when definitions do not cross-link.

Node visuals are canvas-generated label textures drawn as sprites. A custom shader fades nodes and labels with camera depth; `inDegree` controls size. Edges are held in a hidden `baseLines` buffer plus `activeLines`, an instanced set of camera-facing ribbons. `updateLinePositions()` rewrites the active endpoints every frame so they follow the nodes' drift, revealing only links incident to the selected term and orienting them outwards. A shared phase uniform drives a pulse along each ribbon and a matching rim highlight on the related nodes; `prefers-reduced-motion` freezes the pulse into a steady line. Because buffers are indexed by `flatIndex`, inserting or reordering terms must go through the store so indexes are rebuilt.

Interaction is intentionally manual rather than OrbitControls: pointer drag rotates the group with inertia, scroll/pinch zooms, and a raycaster picks node sprites (label sprites opt out of raycasting). Selecting a term stops the slow idle rotation and restarts the link pulses. `animate()` advances rotation, damping, fades and the pulse phase. `setUrl()` mirrors the selected term and colour mode into the URL with `history.replaceState()`.

If WebGL is unavailable, `showFallback()` hides the graph canvas and appends a two-column list of every term with section labels. The panel, search and editor still work because they do not depend on the renderer.

## 6. Panels, search and editing

`markup()` parses `[[id|label]]` links and renders only those whose target id exists in `termById`; every other fragment is escaped. `termMarkdown()` produces a plain-text version for copy/share by stripping the link syntax.

`selectTerm()` is the hub for the reading UI. It swaps panel slides with enter/exit phases, updates the pager and related-term tags, shifts the graph sideways on wide screens, applies highlight styles, writes the URL, and plays a quiet WebAudio click (`blip()`) unless sound is muted. `closePanel()` clears the selection and resumes rotation.

Search filters on term name, short definition and section name, groups results by section (up to six per section), and calls `applyGraphStyles()` so non-matching nodes fade. `/` focuses the field, arrow keys move the highlighted result, Enter opens it, and Escape closes the panel or clears the query.

The `+` control and a term's Edit action call `openEditor()`, which builds a modal form with term, section, short and full definitions, patient/clinic lines, a source URL, and a chip list of connections. Submitting calls `createTerm()` or `updateTerm()`. Delete goes through `requestDelete()`, which confirms before calling `deleteTerm()`. All of those write through `src/store.js`; the subscription at the end of `src/app.js` then refreshes indexes, graph, panel and search in one pass.

## 7. Presentation and delivery

`src/styles.css` carries the paper-and-ink palette as custom properties, the loader animation, the desktop panel drawer, and a bottom-sheet layout below 800px. It also has a `prefers-reduced-motion` block and styles for the dialogs and fallback list. Because the panel is CSS-driven through `data-*` attributes, most visual changes can be made without touching `src/app.js`.

`src/index.template.html` defines the document shell: metadata and Open Graph tags, a skip link targeting the generated `#main-content`, the loader, the app container, the control buttons, the empty `<aside class="panel">`, the `<!--ARTICLE-->` placeholder and the module script.

`scripts/server.mjs` serves the folder with no dependencies, defaulting to port 4173 (override with an argument or `PORT`). It maps common extensions to content types, normalises the requested path, rejects paths that escape the root, resolves directories to `index.html`, and sends `no-cache` so edits show up immediately. Opening `index.html` via `file://` does not work because the browser blocks module imports from that scheme.

`vendor/three.module.js` and `vendor/three.core.js` are the vendored renderer; `vendor/fonts/` holds JetBrains Mono and its licence. The manifest, icon and Open Graph image live in `assets/`.

## 8. Change playbook and invariants

| If you change… | Also do… |
| --- | --- |
| A definition, example or source in `src/data.js` | Run `npm run build`; check that `[[links]]` point to existing ids |
| A new term | Give it an entry in `src/layout.js` if placement matters; check `related` links; run `npm run build` |
| Coordinates or `inDegree` in `src/layout.js` | Nothing else — these affect the browser graph only |
| The stored data shape in `src/store.js` | Bump `STORAGE_KEY` or extend `load()` validation, or old saved data may break |
| Graph constants or node geometry in `src/app.js` | Recheck `fitCamera()` fade distances and label sizes |
| `src/index.template.html` | Run `npm run build`, since `index.html` is regenerated from it |
| `src/styles.css` or `scripts/server.mjs` | Nothing else; no build step is involved |

Invariants to preserve:

- Every relationship is stored on both terms and points to existing ids.
- Ids are unique and stable. Renaming an existing id needs a migration for already-saved localStorage data.
- Generated data is escaped before entering HTML; use `esc()` or `markup()` rather than raw interpolation.
- The project stays dependency-free. Prefer vendoring an asset to adding a runtime package.
- Saved edits are browser-local. Never expect them to appear in the generated article.
- The order of `terms` feeds `flatIndex` and section edge chains; reorder deliberately and rebuild indexes after any store change.

## 9. Out of scope

This document does not repeat the run instructions, interaction table or medical disclaimer in [`README.md`](../README.md), and it does not describe Three.js internals. Those files are the places to look for that information.
