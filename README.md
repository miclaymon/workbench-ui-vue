# @workbench/vue

The Vue UI kit for Workbench apps — the renderer counterpart of
[`@workbench/framework`](https://github.com/miclaymon/files-workbench-framework).
Components render the framework's reactive stores (view/section/status/modal
registries, overlay services, the split-grid layout tree); the host app composes
them and supplies app-specific content through those registries.

## Contents

- **Shell chrome** — `TitleBar` (+ window/layout controls), `MenuBar`,
  `ActivityBar`, `StatusBar` (registry-driven widget host), `PrimarySideBar`,
  `SecondarySideBar`, `BottomPanel`, `CommandCenter`, `AppHistory`, and the
  notification stack (`NotificationPanel` → `NotificationItem` →
  `NotificationJobGroup` → `NotificationOperation`).
- **Layout system** — `ViewContainer` + the recursive `SplitViewArea` /
  `SplitView` / `SplitSectionArea` / `SplitSection` hierarchy, `ViewContentHost`
  (renders registry entries by id), `ViewActions`, `ViewTabStrip`,
  `ViewDropOverlay`, `Sash`.
- **Editor grid** — `Editor`, `GridView` (recursive split grid), `EditorGroup`
  (tab strip + active tab content), `TabContentHost` (tab `kind` → registered
  tab view), `EditorDropOverlay`.
- **Floating UI** — `ContextMenu`, `FloatingMenu`, `Tooltip`, `CommandPalette`,
  `ModalEditor` / `ModalHost`, `LightboxHost`, `PeekHost`.
- **Primitives** — `ResolvedIcon` (renders framework icon descriptors),
  `PendingValue`.
- **Interaction composables** — the drag systems (`useDrag`, `useTreeDrag`,
  `useRightClickDrag`, `useEditorDnd`, `useViewDrag`), `useClickDebounce`,
  `useHoverPreview`, `useSideBar`, `useStackResize`.
- **Utils** — time formatting helpers, popup positioning, `uuidv4`.

Everything is exported named from the package root:

```js
import { ViewContainer, ContextMenu, useSideBar } from '@workbench/vue'
```

## Consuming from an app (local install)

```bash
npm install ../../workbench-ui-vue     # file: symlink
```

Because the package is symlinked and ships raw SFC source, the consuming Vite app
must resolve shared bare imports to its own copies:

```js
resolve: { dedupe: ['vue', '@vue/reactivity', '@mdi/js', '@workbench/framework'] }
```

Never run `npm install` inside this repo — a local `node_modules` would shadow
the host app's instances through the symlink.

## Status

Extracted from [Files Workbench](https://github.com/miclaymon/files-workbench)
(M3 of its multi-package refactor — see `PLAN.md` there). Styling currently
relies on the host app's global CSS custom properties (theme variables in its
`workbench.css`); a self-contained theme layer and a `<WorkbenchApp />`
composition root are planned next steps.
