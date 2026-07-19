# Agent Guide — @workbench/vue

Instructions for AI coding agents (Claude Code, etc.) working in this repository.

This package is the **Vue UI kit** of the Workbench family — the renderer
counterpart of [`@workbench/framework`](https://github.com/miclaymon/files-workbench-framework),
extracted from the [Files Workbench](https://github.com/miclaymon/files-workbench)
monolith (see that repo's `PLAN.md`). It is consumed there via a local install
(`npm install ../../workbench-ui-vue` → a `file:` symlink). React and Solid kits
(`@workbench/react`, `@workbench/solid`) are planned siblings implementing the
same framework contract.

## What this package is (and is not)

**Is**: presentational and interaction components that render
`@workbench/framework` stores — the registry-driven surfaces (views, sections,
tabs, status widgets, modals), the overlay services (lightbox, peek), and the
layout/editor-grid trees — plus the generic interaction composables and the
theming CSS (design tokens).

**Is not**: app logic. No fetches, no filesystem, no persistence, no
app-domain components (directory views, file trees, preview panels live in the
consuming app or its plugins). Components stay props-in / events-out or bind to
the injected host — if a change needs app state, thread it as a prop/event or
read it through `viewCtx`.

## Layout (`src/`)

| Path | Contents |
|---|---|
| `index.js` | Public surface — every component exported **named by its SFC name**, plus the composables and utils. Export names are load-bearing (consumers bind by name). Keep it in sync when adding files. |
| `components/WorkbenchApp.vue` | The composition root: takes a `workbench` prop (a `createWorkbench()` instance), `provide`s it and its host (`viewCtx`) to the tree, renders the app's chrome via the default slot, and owns the registry-driven overlay surfaces (`ModalHost`, `LightboxHost`, `PeekHost`). |
| `components/layout/` | `ViewContainer` + the recursive `SplitViewArea` / `SplitView` / `SplitSectionArea` / `SplitSection` hierarchy, `ViewContentHost` (renders registry entries by id against `viewCtx`), `ViewActions`, `ViewTabStrip`, `ViewDropOverlay`, `Sash`. |
| `components/editor/` | `Editor`, `GridView` (recursive split grid), `EditorGroup` (tab strip + active tab content), `TabContentHost` (tab `kind` → registered tab view; forwards parent listeners via `$attrs`), `EditorDropOverlay`. |
| `components/shell/` | `TitleBar` (+ window/layout controls), `MenuBar`, `ActivityBar`, `StatusBar` (registry-driven widget host — no props), `PrimarySideBar` / `SecondarySideBar` / `BottomPanel` (resizable panes over `useSideBar`), `CommandCenter`, `AppHistory`, and the notification stack (`NotificationPanel` → `NotificationItem` → `NotificationJobGroup` → `NotificationOperation`). |
| `components/ui/` | `ContextMenu`, `FloatingMenu`, `Tooltip`, `CommandPalette`, `ModalEditor` (shared modal chrome), `ModalHost` (renders the active registered `ModalView`). |
| `components/` (root) | `LightboxHost`, `PeekHost` (render the framework overlay services), `ResolvedIcon` (renders `{ type, icon }` descriptors: `url`/`file.path` → `<img>`, `component`, `svg.path` → inline SVG), `PendingValue`. |
| `composables/` | Interaction primitives: `useDrag`, `useRightClickDrag`, `useTreeDrag`, `useEditorDnd`, `useViewDrag` (+ `DRAG_MIME`/`SECTION_DRAG_MIME`), `useClickDebounce`, `useHoverPreview`, `useSideBar`, `useStackResize`. No business logic. |
| `utils/` | `time.js` (`isoDuration`, `humanAgo`, …), `popupPosition.js` (`calcPopupPosition`), `uuid.js` (`uuidv4`). |
| `styles/workbench.css` | Design tokens (CSS custom properties), base resets, scrollbars, utility classes, `@layer` declarations. Exported as `@workbench/vue/styles/workbench.css`; the consuming app imports it globally and applies theme JSONs over the variables at runtime. |

## Contracts with the framework and host app

- Registry-bound content (`ViewContentHost`, `TabContentHost`, `StatusBar`
  widgets, `ViewActions`) binds against the injected **`viewCtx`** — the
  activity host provided by `WorkbenchApp` (or by the app before it adopts
  `WorkbenchApp`). Registry `props(ctx)` / `on(ctx)` receive it.
- `ModalHost` takes the host as a prop; `LightboxHost`/`PeekHost` read the
  framework overlay stores directly.
- Everything else is props-in / events-out; events bubble unchanged to the app's
  assembly root (see the app repo's AGENTS.md for the event-chain convention).

## The symlinked-package rules (critical)

- **Never run `npm install` in this repo.** A local `node_modules` would shadow
  the consuming app's `vue` (and friends) through the `file:` symlink — two Vue
  instances break `provide`/`inject` and reactivity silently.
- The consuming Vite app must dedupe the kit's bare imports to its own copies:
  `resolve.dedupe: ['vue', '@vue/reactivity', '@mdi/js', '@workbench/framework']`.
  If you add a new bare dependency here, declare it as a peerDependency **and**
  add it to the app's dedupe list.
- The package ships raw SFC source (no build); the consuming app's
  `@vitejs/plugin-vue` compiles it.

## Conventions

(Shared with the app repo — see its AGENTS.md for the full list.)

- `<script setup>` + plain JS with JSDoc; no comments unless the WHY is
  non-obvious.
- Scoped styles with native CSS nesting; container queries (not media queries)
  for panel-size adaptation; `:deep()` sparingly.
- All colors via the CSS custom properties from `styles/workbench.css`.
- `user-select: none` on interactive chrome.
- Components re-emit child events transparently; business logic stays in the
  consuming app's assembly root.

## Verifying changes

No test suite yet — verify through the consuming app (symlink means edits are
picked up live by its dev server):

```bash
cd ../files-workbench-app/client
npx vite build        # catches unresolved imports/exports
npm run dev           # exercise: panels, splits, menus, palette, modals, drags
```
