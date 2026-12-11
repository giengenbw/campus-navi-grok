# AI Change Log

This file records intentional product and code changes for future AI contributors. Add a dated entry when changing the UI system, data format, or export behavior.

## 2026-12-11 — Campus map and workspace UI refinement

- Replaced the default purple accent with a restrained blue and green token palette, and kept all four background themes readable across the location map and floor editor.
- Refined the desktop navigation rail with the Ziegler logo, a clearer active state, grouped campus metrics, and an autosave indicator.
- Reworked the site plan into a calm schematic campus map with road bands, status-coded building footprints, legible building labels, a location card, and floating zoom controls.
- Tightened the floor editor sidebars so the plan gets more room, while preserving the existing collapse and reopen controls.
- Updated the people directory with search, count tabs, responsive profile cards, and direct navigation to a person's place.
- The site map remains schematic and uses the existing campus coordinates; no external road or geolocation service was added.
- The standalone offline HTML is built from the same app sources, so regenerate/export it after these source changes to receive the updated UI.

## 2026-12-08 — Offline HTML keeps edits after close

- `Komplette Offline-App` now stamps `window.__CAMPUS_EXPORT_ID__` next to the embedded campus snapshot.
- Reopening that same file loads the browser cache for its export id, instead of always restoring the embedded snapshot. A newly exported file gets a new id, so it still opens with the data from export time and does not reuse another file's cache.
- The website editor continues to use `ziegler-campus-v2`. Offline files use `ziegler-campus-file-cache-v1`, keyed by export id (latest 12 files).
- If the browser blocks storage, the sidebar says `Nicht gespeichert` and a toast tells the user to export the offline app again before closing.
- Already downloaded HTML files still contain the old script. Users must export `Komplette Offline-App` once more; edits made in that new file persist across close and reopen on the same browser.

## 2026-12-07 — Professional palette and standalone HTML export

- Centralized Tailwind color, font, shadow, and focus-ring tokens in `src/styles.css` under `@theme`. Update the theme tokens there rather than adding one-off colors in JSX.
- Refined the default theme with a restrained Teams-inspired indigo accent, neutral surfaces, stronger borders, and a slate navigation rail. Existing blueprint, warm, and dark options remain supported.
- Added `src/lib/campus-html-export.ts`, which creates a self-contained German HTML snapshot of the campus map, buildings, floors, desks, rooms, and occupancy. The exported page includes responsive styling and a print / PDF action; it has no external runtime dependencies.
- Updated the data menu in `src/components/campus/app.tsx` to expose `Export als HTML` and `Datensicherung (JSON)` as separate actions. JSON remains the editable import/backup format. HTML is a static snapshot and is not an import format.
- Added shared visible keyboard focus styling and pointer cursors in `src/styles.css`.

## Contributor notes

- Keep palette changes in the CSS design tokens; preserve readable foreground/background contrast for each theme.
- If the campus data model changes, update the standalone HTML export and this log alongside the model change.
- Keep user-facing export labels and generated document language in German unless product requirements change.

## 2026-12-07 — Faster floor-plan editing

- Added explicit person add, save, and delete actions inside the selected desk / room inspector. The current model stores one person on a desk or room; people are not standalone map objects. Deleting a person clears that assignment.
- Added collapsible desktop Etagen and Details sidebars. Each remains available as a narrow reopen control when collapsed, giving the plan canvas the released width.
- Reduced the floating background theme switcher to a small palette button; expand it only when changing themes.

## 2026-12-07 — Full offline single-file app

- Added `offline.html` and `src/offline-entry.tsx` as a browser-only entry that mounts the same `CampusApp` and theme switcher without the server auth provider, router shell, or preview bridge. The editor's campus features remain the same client-side implementation.
- Added `vite.offline.config.ts` plus `scripts/build-offline-app.mjs` to bundle JavaScript and CSS into one self-contained HTML file. `predev` and `prebuild` regenerate the ignored `public/ziegler-campus-offline.html` template before the app starts or production build runs.
- The data menu's `Komplette Offline-App` action embeds the current campus snapshot in the downloaded file. The standalone file can be edited and re-exported; JSON import/export remains available.
- The campus store and theme switcher tolerate browsers that deny `file://` local storage. In that case the session remains editable and the user can re-export the complete HTML or use the JSON backup.
- If changing `CampusApp`, the campus data model, or styles, rebuild the offline template (`npm run build:offline`) when checking a running dev server; the regular dev startup and production build do this automatically.
- Fixed blank local-file startup by emitting the app bundle as a classic deferred IIFE script. A module script in a file opened through `file://` is not reliable across browsers; a normal script must also be deferred because the root element follows it in the document.
- Embedded campus bootstrap data now takes precedence over any older file-origin local storage snapshot, so a newly exported file opens with the data present at export time.
- A follow-up timing fix places the classic app script after the root container. `defer` is ignored for inline classic scripts, so keeping it in `<head>` caused React to mount before `#root` existed.
