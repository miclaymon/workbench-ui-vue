// @workbench/vue — public surface.
//
// Vue components + interaction composables that render @workbench/framework
// stores. Components are exported by their SFC name; import them named:
//   import { ViewContainer, FloatingMenu, useSideBar } from '@workbench/vue'
//
// The consuming app must dedupe 'vue' (Vite: resolve.dedupe) so the kit shares
// the app's single Vue instance through the file: symlink.

// Layout system
export { default as Sash } from './components/layout/Sash.vue'
export { default as SplitSection } from './components/layout/SplitSection.vue'
export { default as SplitSectionArea } from './components/layout/SplitSectionArea.vue'
export { default as SplitView } from './components/layout/SplitView.vue'
export { default as SplitViewArea } from './components/layout/SplitViewArea.vue'
export { default as ViewActions } from './components/layout/ViewActions.vue'
export { default as ViewContainer } from './components/layout/ViewContainer.vue'
export { default as ViewContentHost } from './components/layout/ViewContentHost.vue'
export { default as ViewDropOverlay } from './components/layout/ViewDropOverlay.vue'
export { default as ViewTabStrip } from './components/layout/ViewTabStrip.vue'

// Editor grid
export { default as Editor } from './components/editor/Editor.vue'
export { default as EditorDropOverlay } from './components/editor/EditorDropOverlay.vue'
export { default as EditorGroup } from './components/editor/EditorGroup.vue'
export { default as GridView } from './components/editor/GridView.vue'
export { default as TabContentHost } from './components/editor/TabContentHost.vue'

// Shell chrome
export { default as ActivityBar } from './components/shell/ActivityBar.vue'
export { default as AppHistory } from './components/shell/AppHistory.vue'
export { default as BottomPanel } from './components/shell/BottomPanel.vue'
export { default as CommandCenter } from './components/shell/CommandCenter.vue'
export { default as MenuBar } from './components/shell/MenuBar.vue'
export { default as NotificationItem } from './components/shell/NotificationItem.vue'
export { default as NotificationJobGroup } from './components/shell/NotificationJobGroup.vue'
export { default as NotificationOperation } from './components/shell/NotificationOperation.vue'
export { default as NotificationPanel } from './components/shell/NotificationPanel.vue'
export { default as PrimarySideBar } from './components/shell/PrimarySideBar.vue'
export { default as SecondarySideBar } from './components/shell/SecondarySideBar.vue'
export { default as StatusBar } from './components/shell/StatusBar.vue'
export { default as TitleBar } from './components/shell/TitleBar.vue'
export { default as TitleBarLayoutControls } from './components/shell/TitleBarLayoutControls.vue'
export { default as TitleBarWindowControls } from './components/shell/TitleBarWindowControls.vue'

// Floating UI
export { default as CommandPalette } from './components/ui/CommandPalette.vue'
export { default as ContextMenu } from './components/ui/ContextMenu.vue'
export { default as FloatingMenu } from './components/ui/FloatingMenu.vue'
export { default as ModalEditor } from './components/ui/ModalEditor.vue'
export { default as ModalHost } from './components/ui/ModalHost.vue'
export { default as Tooltip } from './components/ui/Tooltip.vue'

// Composition root
export { default as WorkbenchApp } from './components/WorkbenchApp.vue'

// Hosts & primitives
export { default as LightboxHost } from './components/LightboxHost.vue'
export { default as PeekHost } from './components/PeekHost.vue'
export { default as PendingValue } from './components/PendingValue.vue'
export { default as ResolvedIcon } from './components/ResolvedIcon.vue'

// Interaction composables
export { useClickDebounce } from './composables/useClickDebounce.js'
export { useDrag } from './composables/useDrag.js'
export { useDragAndDrop } from './composables/useDragAndDrop.js'
export { TAB_MIME, useEditorDnd, dropRegion, regionToSide } from './composables/useEditorDnd.js'
export { useHoverPreview } from './composables/useHoverPreview.js'
export { useRightClickDrag } from './composables/useRightClickDrag.js'
export { useSideBar } from './composables/useSideBar.js'
export { useStackResize } from './composables/useStackResize.js'
export { useTreeDrag } from './composables/useTreeDrag.js'
export { DRAG_MIME, SECTION_DRAG_MIME, useViewDrag } from './composables/useViewDrag.js'

// Utils
export { calcPopupPosition } from './utils/popupPosition.js'
export { isoDuration, humanAgo, isoDurationMs, humanDurationMs, clockTime } from './utils/time.js'
export { uuidv4 } from './utils/uuid.js'
