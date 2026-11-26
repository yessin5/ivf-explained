# Project Folder Structure Blueprint — The IVF Dictionary

> **Historical snapshot.** This document records the original flat layout observed on **2026-11-26**. The project now uses `src/`, `scripts/`, `assets/` and `docs/`; see [`README.md`](../README.md) for the current tree and [`ARCHITECTURE.md`](./ARCHITECTURE.md) for runtime design.

This document was the definitive guide to how files and folders were organised in `ivf-explained`, what each location was for, and how to extend the project without breaking its conventions. For the current structure and change side effects, see the two documents linked above.

## Blueprint settings used

| Setting | Value | Reason |
| --- | --- | --- |
| Project type | Auto-detected → **Node.js + vanilla browser ES modules** | `package.json` with `"type": "module"` and zero dependencies; browser `.js` modules |
| Monorepo | Auto-detected → **No** | One `package.json`, one app, no workspace config |
| Microservices | Auto-detected → **No** | No services, Dockerfiles, or inter-service config |
| Frontend | Auto-detected → **Yes** | HTML shell, CSS, WebGL graph, vendored assets |
| Visualization | ASCII tree, depth 3 | Fits the deliberately flat layout |
| Generated folders/files | Included | `index.html` is generated; `.agents/` is tool-managed |
| File counts | Included | See §6 |
| Templates | Included | See §10 |

---

## 1. Structural Overview

### What was detected

- **Node.js, ESM, zero runtime dependencies** (`package.json`: only `start` and `build` scripts; `type: module`). No `node_modules`, lockfile, bundler, TypeScript, or test runner is present.
- **Frontend**: a static single-page app using native ES modules, a single stylesheet, canvas/WebGL rendering through vendored Three.js, and native `<dialog>`-style modals.
- **Backend**: only a tiny zero-dependency static file server (`server.mjs`) for local viewing. There is no application API; term data is static and runtime edits live in `localStorage`.
- **Not a monorepo and not microservices**: there is one project root, one `package.json`, and no workspace/service orchestration files.
- **Tooling subtree**: `.agents/skills/` holds nine installed agent skills with metadata tracked by `skills-lock.json` at the root. It is not part of the shipped app.

### Organising principle

The project uses a **flat, concern-named module namespace** at the root rather than directories per feature or layer. Every first-party source file sits at the root and is named after the one thing it owns:

- **Content and geometry**: `data.js` (the 74 terms, 7 sections, lookup maps) and `layout.js` (fixed node coordinates and degree values).
- **State layer**: `store.js` owns mutation, persistence and subscription for the seed data.
- **Presentation layer**: `app.js` owns every interactive behaviour; `styles.css` owns every visual rule.
- **Build and delivery**: `index.template.html` is the HTML source, `build.mjs` generates `index.html`, `server.mjs` serves the folder.
- **Assets**: vendored third-party code/fonts are isolated under `vendor/`; first-party icons and manifest stay at the root.

Two outputs come from the same term data: a **generated, screen-reader/SEO article** embedded in `index.html`, and a **client-side 3D graph** assembled at runtime by `app.js`. This dual output is the main architectural driver behind the file split.

Repeating patterns:

- `data.js` and `layout.js` are both "source of truth" tables with derived indexes (`termById`/`sectionById`, `layoutByTerm`).
- `app.js` functions are grouped by concern using banner comments rather than separate files (DOM/state → graph → panel/search/editor → boot).
- `styles.css` is similarly sectioned with `/* ── … ── */` banners and media-query blocks.
- State in the DOM is expressed with `data-*` attributes, so CSS drives visual state while `app.js` only sets attributes.

---

## 2. Directory Visualization

ASCII tree to depth 3, including generated and tool-managed paths. Counts are immediate files in that directory (see §6).

```
ivf-explained/                          # project root — 16 files, no .git directory
│
├── README.md                           # run instructions, interactions, medical note
├── ARCHITECTURE.md                     # maintainer guide: ownership, data flow, invariants
├── Project_Folders_Structure_Blueprint.md  # this document
│
├── package.json                        # name, type: module, start/build scripts; no deps
├── skills-lock.json                    # versions/hashes for the 9 installed agent skills
│
├── data.js                             # source: site copy, 7 sections, 74 terms, indexes
├── layout.js                           # source: fixed [x,y,z] coordinates, inDegree, sectionLayout
├── store.js                            # mutable localStorage-backed layer over data/layout
├── app.js                              # Three.js graph, search, panel, editor, URL state, boot
│
├── index.template.html                 # HTML shell + <!--ARTICLE--> placeholder (source)
├── index.html                          # GENERATED: template + hidden SEO article (do not hand-edit)
├── styles.css                          # all styling, one file, sectioned by concern
│
├── build.mjs                           # Node build: data.js + template → index.html
├── server.mjs                          # Node static server (default port 4173)
│
├── manifest.webmanifest                # PWA manifest
├── icon.svg                            # app icon
├── opengraph-image.svg                 # social preview image
│
├── vendor/                             # third-party code — 2 files; never edited by hand
│   ├── three.module.js                 # Three.js ES module imported by app.js
│   ├── three.core.js                   # Three.js companion module (imported by three.module.js)
│   └── fonts/                          # 3 files
│       ├── JetBrainsMono-Regular.ttf
│       ├── JetBrainsMono-Medium.ttf
│       └── OFL.txt                     # font licence
│
└── .agents/                            # agent tooling, not shipped to browsers
    └── skills/                         # 9 skill directories, 23 files total
        ├── code-review/                # SKILL.md + agents/openai.yaml
        ├── codebase-design/            # SKILL.md + DEEPENING.md + DESIGN-IT-TWICE.md + agents/
        ├── domain-modeling/            # SKILL.md + ADR-FORMAT.md + GLOSSARY-FORMAT.md + agents/
        ├── grill-me/                   # SKILL.md + agents/
        ├── grilling/                   # SKILL.md + agents/
        ├── implement/                  # SKILL.md + agents/
        ├── improve-codebase-architecture/  # SKILL.md + HTML-REPORT.md + agents/
        ├── retro/                      # SKILL.md + agents/
        └── to-spec/                    # SKILL.md + agents/
```

No `node_modules/`, `dist/`, `build/`, `test/`, `coverage/`, or `.github/` directory exists. There are no auto-generated build directories; the only generated artifact is the tracked root file `index.html`.

---

## 3. Key Directory Analysis

### Project root (`.`)

The root *is* the source tree. It mixes first-party modules, docs, configuration, generated output and entry assets. Because there are no nested source folders, **module name is the primary navigation mechanism**. Files are grouped below by role, not by folder.

#### UI project structure (detected)

- **Component organisation** — there is no `components/` directory. The UI is one module, `app.js`, internally grouped by banner comments: `DOM + state`, shader/geometry helpers, graph construction and events, panel rendering, search, dialogs/editor, fallback, loader, `boot()`. Add a new interaction as a new function in the matching region rather than creating a framework-style component folder; if `app.js` grows unwieldy, split out a root-level single-purpose module (see §9).
- **State management** — `state` in `app.js` holds transient UI state (selected id, query, result index, colour/sound flags, dialog flag, readiness). Durable domain state lives in `store.js`, which mutates the *same* imported `terms`/`termById`/`layoutByTerm` objects in place and notifies subscribers. Never copy or replace those objects outside the store.
- **Routing** — no router. Deep links are `?term=<slug>` and `&colors=1`, read in `boot()` and mirrored with `history.replaceState()` in `setUrl()`.
- **API integration** — no HTTP API. Content comes from `data.js`; writes go through `store.js` to `localStorage` under `ivf-dictionary:data:v1`. Source URLs in terms/sections are external citation links only.
- **Assets** — first-party icons/manifest are at the root; third-party code and fonts are isolated in `vendor/`. Font faces are declared at the top of `styles.css` and point into `vendor/fonts/`.
- **Styles** — `styles.css` is a single ~1,037-line file with ten commented sections: tokens/fonts, loader, app shell, search, controls, hint/credit, about dialog, term panel, WebGL fallback, responsive bottom sheet, CRUD/editor, plus `@media` blocks. Visual state is keyed off `data-*` attributes on elements generated by `app.js`.

#### Node.js-specific structure (detected)

- `package.json` declares ESM (`"type": "module"`) for both browser `.js` and Node `.mjs` files; there are no dependencies to install.
- `build.mjs` and `server.mjs` use only Node built-ins (`node:fs/promises`, `node:path`, `node:http`, `node:url`) and both resolve paths from `resolve('.')`, so **run them from the project root**.
- npm scripts are the only task definitions: `npm start` → `node server.mjs`, `npm run build` → `node build.mjs`.

### `vendor/`

Third-party, vendored verbatim: `three.module.js` and its companion `three.core.js` (about 2.0 MB combined) plus `fonts/`. Nothing in here is first-party source; do not reformat, patch in place, or add a package manager to replace it. If an upgrade is needed, replace the files and re-check the renderer constants in `app.js`.

### `vendor/fonts/`

JetBrains Mono Regular and Medium TTFs, plus `OFL.txt` (licence). Referenced by `@font-face` in `styles.css` and awaited via `document.fonts.load()` before label textures are drawn in `app.js`.

### `.agents/skills/`

Nine installed agent skills, each in its own directory with `SKILL.md` and `agents/openai.yaml`; three skills add format/reference markdown files. Versions, sources, commits and hashes are recorded in root-level `skills-lock.json`. This tree is maintained by agent tooling and is independent of the web app's build and runtime. Adding or removing a skill here should update the lockfile through the tooling, not by hand.

---

## 4. File Placement Patterns

| File type | Where it goes | Notes |
| --- | --- | --- |
| Configuration | `package.json` (scripts/module type), `manifest.webmanifest` (PWA), `skills-lock.json` (tooling versions) | No `.env` or environment config currently exists |
| Site copy, sections, term definitions | `data.js` | Term shape: `{ id, term, section, def, prose, usage, related, source }`; inline links use `[[id\|label]]` |
| Lookup indexes | Built in `data.js`, mirrored/synchronised in `store.js`, derived again in `app.js` (`flatIndex`) | `flatIndex` depends on array order; rebuild after store changes |
| Coordinates and node degree | `layout.js` | Fixed `layout` array → `layoutByTerm` map; `sectionLayout` is reference-only today |
| Domain mutations / persistence | `store.js` | All create/edit/delete/link operations, validation, symmetry and `inDegree` maintenance |
| Interaction and rendering | `app.js` | Graph, picking, panel, search, editor, dialogs, URL state, fallback, `boot()` |
| Visual rules | `styles.css` | Add a commented section for a new concern; keep responsive rules near their section or in the existing `@media` blocks |
| HTML structure / metadata | `index.template.html` | Add IDs here when `app.js` needs new DOM; keep `<!--ARTICLE-->` intact |
| Generated HTML | `index.html` | Produced by `npm run build`; never edit by hand |
| Build/deployment scripts | `build.mjs`, `server.mjs` at root | Keep dependency-free and root-relative |
| Third-party assets | `vendor/` (code), `vendor/fonts/` (font + licence) | Include licence files when adding assets |
| Documentation | `README.md` (users), `ARCHITECTURE.md` (maintainers), this blueprint (structure) | Keep them from duplicating each other |
| Tests | **No location exists yet** — proposed `test/*.test.js` (see §10) | Pure modules (`data.js`, `layout.js`) are directly importable under `node --test` |
| Agent skills | `.agents/skills/<name>/SKILL.md` (+ `agents/openai.yaml`, optional reference docs) | Track in `skills-lock.json` |

---

## 5. Naming and Organization Conventions

**Files and folders**

- All first-party source files are lowercase, single words: `app.js`, `data.js`, `store.js`, `layout.js`, `styles.css`, `build.mjs`, `server.mjs`.
- `.mjs` is used for Node-only scripts; `.js` for browser modules and data tables. Both are ESM.
- Hyphens are used for slash-free identifiers and asset-like names (`manifest.webmanifest`, `opengraph-image.svg`, kebab-case term ids such as `inner-cell-mass`).
- Skill directories use the external skill name verbatim (`improve-codebase-architecture/`), with uppercase `SKILL.md` as required by the skill format.

**JavaScript**

- `camelCase` for functions and variables (`rebuildIndexes`, `buildGraphScene`, `flatIndex`); `SCREAMING_SNAKE_CASE` for module constants (`STORAGE_KEY`, `GRAPH_FOV`, `SECTION_COLORS`).
- Term ids are lowercase slugs, stable and unique; `slugify()`/`uniqueId()` in `store.js` generate new ones.
- Large files are divided by `/* ── name ── */` banner comments, with helper functions declared near the feature they serve.
- Helpers named `esc()` exist in both `build.mjs` and `app.js` (the latter also escapes apostrophes for attributes); never interpolate raw term data into `innerHTML`.

**CSS**

- BEM-style names: block `.panel`, element `.panel__slide`, modifier-ish suffix `.control--colors`.
- Kebab-case custom properties (`--panel-paper`, `--ink`, `--hair`) and `data-*` state attributes (`data-open`, `data-panel`, `data-phase`, `data-shift`, `data-hiding`).
- Section banners precede each logical group; breakpoints are `@media (max-width: 799px)`, `@media (max-width: 520px)` and `@media (prefers-reduced-motion: reduce)`.

**Organisational patterns**

- Co-location by responsibility, not by feature directory: a change to one concern usually touches exactly one root file.
- Domain ids flow across `data.js` → `layout.js` → `store.js` → `app.js`; keeping ids identical is the integration contract.
- Generated output is separated from its source (`index.template.html` → `index.html`).

---

## 6. Navigation and Development Workflow

### Entry points

1. `index.html` — what the browser loads; contains the generated hidden article and the module script tag (`app.js?v=crud1`).
2. `index.template.html` — the editable source of that shell; the `<!--ARTICLE-->` marker is the injection point.
3. `app.js` → `boot()` at the last line — start here to trace runtime order: load store → rebuild indexes → panel shell → URL params → font → graph/fallback → loader → deep link.
4. `data.js` and `layout.js` — start here for content or positioning changes.
5. `ARCHITECTURE.md` §8 — the existing change playbook and invariants.

### Common tasks

| Task | Where to work |
| --- | --- |
| Change a definition, example, source or link | `data.js`; then run `npm run build` |
| Add a term | `data.js` (id + fields), optionally `layout.js` for a fixed position, then rebuild; verify `[[links]]` and `related` ids |
| Reposition a node or change its size/fade | `layout.js` only (browser graph) |
| Change add/edit/delete/link semantics or storage format | `store.js`; bump/version `STORAGE_KEY` if the shape changes |
| Change interaction, search, panel, editor or deep links | `app.js` |
| Change appearance or responsive layout | `styles.css`; add markup IDs in `index.template.html` if needed and rebuild |
| Change metadata, controls or HTML shell | `index.template.html`; then rebuild |
| Change how the site is served | `server.mjs` |
| Replace Three.js or the font | `vendor/` (and check renderer constants in `app.js`) |

### Dependency flow

```
build.mjs ──imports──> data.js ──> (reads) index.template.html ──writes──> index.html
server.mjs ──serves──> every file above

app.js ──imports──> vendor/three.module.js ──> vendor/three.core.js
       ──imports──> data.js ──┐
       ──imports──> layout.js ┤
       ──imports──> store.js ─┴──imports──> data.js + layout.js
       ──reads────> DOM ids declared in index.template.html / index.html
       ──uses─────> styles.css (loaded by HTML), localStorage, URL query params
```

Notes: `store.js` mutates the imported data objects rather than cloning them; `app.js` subscribes once and rebuilds indexes, graph, panel and search in one pass. Adding a new root module means adding an explicit `import` in `app.js` (or `build.mjs`) — there is no barrel file or auto-discovery.

### Content statistics

| Path | Files | Notes |
| --- | --- | --- |
| Project root | 16 (+ this blueprint) | All first-party app source, docs, config and generated HTML |
| `vendor/` | 2 | ~2.0 MB minified Three.js modules |
| `vendor/fonts/` | 3 | ~0.53 MB fonts + OFL licence |
| `.agents/skills/` | 23 | 9 skills; 9 `SKILL.md`, 9 `openai.yaml`, 5 reference docs |
| **Total** | **44** | Before this blueprint was added; no `node_modules` |

Line distribution across the 13 root text files (~4,175 lines total):

| File | Lines | Share |
| --- | ---: | ---: |
| `app.js` | 1,499 | ~36% |
| `styles.css` | 1,037 | ~25% |
| `data.js` | 634 | ~15% |
| `store.js` | 277 | ~7% |
| `index.html` (generated) | 195 | ~5% |
| `ARCHITECTURE.md` | 151 | ~4% |
| `layout.js` | 100 | ~2% |
| `index.template.html` | 82 | ~2% |
| `skills-lock.json` | 68 | ~2% |
| `server.mjs` / `README.md` / `build.mjs` / `package.json` | 44 / 46 / 31 / 11 | <5% combined |

Complexity is concentrated in three files: `app.js`, `styles.css` and `data.js` account for roughly 76% of first-party text. `index.html` is generated, so its 195 lines should not be counted as hand-maintained code.

---

## 7. Build and Output Organization

- **Build configuration**: `package.json` scripts; `npm run build` executes `build.mjs`, which imports `sections` and `terms`, escapes text (`& < > "`), renders a hidden `<article id="main-content">` with one `<section>` and `<dl>` per category, swaps it into the `<!--ARTICLE-->` placeholder in `index.template.html`, and writes `index.html`. It logs the term/section counts.
- **Working directory**: both `build.mjs` and `server.mjs` use `resolve('.')`; run them from the project root (the npm scripts do this automatically).
- **Output structure**: there is no `dist/` or `build/` folder. `index.html` at the root is the deliverable; everything else is served as-is.
- **Development vs production**: no build variants or environment flags. `server.mjs` sends `cache-control: no-cache` so edits appear immediately; `index.template.html` uses a query string (`?v=crud1`) on the module script as a simple cache-busting convention — bump it if browsers keep serving a stale `app.js`.
- **Serving**: `npm start` (default port 4173, override via argument or `PORT`). Path traversal is rejected, directories resolve to `index.html`, and a MIME map covers html/js/mjs/css/json/webmanifest/svg/image/font types. Static hosting of the folder works; opening `index.html` via `file://` does not (ES module imports are blocked).
- **Runtime vs build data**: browser edits are saved only in `localStorage`; they never rewrite `index.html`. Rebuild from `data.js` to bake changes into the article.

---

## 8. Technology-Specific Organization

### Node.js / ESM

- `"type": "module"` in `package.json`; both `.js` and `.mjs` use `import`/`export`.
- Node scripts are deliberately tiny (31 and 44 lines) and use built-ins only; no framework, no config files, no dependency install step.
- `build.mjs` is the only file-writing script; `server.mjs` is the only long-running process.
- There is no `.NET`, Java, Python or Flutter structure in this repository, so those conventions do not apply.

### Vanilla frontend

- Browser modules are loaded directly from `index.html` (`<script type="module" src="./app.js">`); no import map or bundler.
- Three.js is vendored, not packaged; `app.js` imports `./vendor/three.module.js` by relative path.
- There are no UI component files, no state library, no router, and no frontend test harness — browser behaviour is concentrated in `app.js` and styled entirely by `styles.css`.

---

## 9. Extension and Evolution

### Extension points

- **New vocabulary**: add a term object to `data.js`; add a fixed coordinate to `layout.js` only if placement matters; let `ensurePosition()` in `store.js` place it otherwise. Rebuild the article.
- **New visual theme or colour mode**: extend tokens in `styles.css` `:root` / colour-mode block and mirror any node colours in `app.js` (`SECTION_COLORS`, `syncColorMode()`).
- **New interaction**: add a function in the matching `app.js` region, wire it to an element id that must exist in `index.template.html`, add CSS state hooks via `data-*`, then rebuild.
- **New skill/tooling**: add `.agents/skills/<name>/SKILL.md` (plus `agents/openai.yaml`) and update `skills-lock.json` through the tooling.
- **New asset**: place third-party assets under `vendor/` with licence text; first-party icons at the root.

### Scalability patterns

- The flat root scales while each concern has one owner. If `app.js` outgrows ~2,000 lines, split along its existing banner boundaries into root modules such as `graph.js`, `panel.js`, `search.js` and `editor.js`, imported by a slim `app.js` that keeps `boot()` and shared `state`. Do not introduce a `src/` folder unless the whole team agrees — it would break every relative import and the build scripts' root assumptions.
- Keep term count/position tables append-only in spirit: reordering `terms` changes `flatIndex` and section edge chains, and renaming an id needs a migration for saved `localStorage` data.
- New nodes are placed deterministically (averaged neighbours plus a hash-based jitter), so extending the graph remains reproducible.

### Refactoring patterns

- Move one concern at a time and preserve exported names; `app.js`, `store.js` and `build.mjs` import each other by exact paths.
- After any store change, re-run the `subscribe()` path mentally: indexes must be rebuilt, stale selections cleared, graph/panel/search refreshed.
- When changing the saved data shape, extend `load()` validation or bump `STORAGE_KEY`; otherwise old local data can break the app.
- When adding generated markup, keep both escaping helpers (`esc()` in `build.mjs` and in `app.js`) in sync.

---

## 10. Structure Templates

These templates are adapted to a flat, framework-free project; there are no component folders or service directories.

### New term (content feature)

```
data.js          → append { id, term, section, def, prose, usage, related, source }
layout.js        → optional ['id', [x, y, z], inDegree] entry in the matching section block
index.html       → regenerated by `npm run build` (never edit directly)
```

Check: unique slug, `[[links]]` and `related` ids exist, relationship symmetry is maintained by the store, then run `npm run build`.

### New UI feature / "component"

```
app.js           → new functions in the relevant banner section (graph / panel / search / editor)
index.template.html → new element ids, markup hooks and (if needed) metadata
styles.css       → new `/* ── Feature name ── */` block with BEM-style classes/data-* states
app.js           → wire element ids from the `ui` map and add state keys to `state` if needed
```

Then run `npm run build` because the HTML shell changed.

### New store/service module

```
<name>.js        → root-level module with named exports; import data.js/layout.js if domain data is needed
app.js           → add a named import; call through the store's subscribe/emit pattern for mutations
```

No registration file exists. If the module owns persisted data, use the existing `STORAGE_KEY` conventions and keep validation defensive in `load()`.

### New test structure (proposed — no tests exist today)

```
test/
├── data.test.js      # term shape, unique ids, [[link]] targets, section membership
├── layout.test.js    # every term has a finite 3-number position; inDegree is numeric
└── store.test.js     # with a localStorage stub: symmetry, slug uniqueness, validation
```

Add `"test": "node --test test/*.test.js"` to `package.json`. `data.js` and `layout.js` are pure and importable in Node; `store.js` needs a small `localStorage` stub because it is browser-facing.

### New agent skill

```
.agents/skills/<name>/
├── SKILL.md
└── agents/openai.yaml
skills-lock.json      → add/update the entry via the skill tooling
```

---

## 11. Structure Enforcement

- **Current validation**: lightweight and conventional. `npm run build` is the only automated structural step and prints term/section counts; the HTML shell, module imports and CSS class/data-attribute names are checked only by running the app and by review. There is no linter, formatter, type checker, CI pipeline or structure test in the repository.
- **Documentation practices**: [`README.md`](../README.md) documents user-facing behaviour, [`ARCHITECTURE.md`](./ARCHITECTURE.md) documents ownership, data flow and invariants, and this blueprint documents placement/naming. Structural decisions are recorded by editing these files; there is no ADR directory in the app itself (the `ADR-FORMAT.md` reference belongs to the installed `domain-modeling` skill).
- **Invariants that act as guardrails**: unique/stable ids; symmetric `related` links with matching `inDegree`; array order feeding `flatIndex`; escaped markup before `innerHTML`; generated `index.html` never hand-edited; zero runtime dependencies; saved edits remain browser-local.
- **Recommended lightweight enforcement if the project grows**: a `npm test` script with `node:test` for the data/layout invariants above; a pre-build check that every `[[id|label]]` and `related` id resolves; and a short `CONTRIBUTING` note in `README.md` pointing to this blueprint.

---

## Maintaining this blueprint

- Update this document whenever a root file is added/removed/renamed, a folder is introduced, a naming convention changes, or the build/serve flow changes.
- Keep §2 and §6 counts accurate: recount with `find . -type f | wc -l` and refresh the line table with `wc -l *.js *.mjs *.css *.html *.json *.md`.
- Cross-check §3 ownership against the "File | Owns | Edit it when" table in `ARCHITECTURE.md`; if they disagree, update both.
- **Last updated: 2026-11-26** (based on the structure present that day; 44 files before this blueprint was added).
