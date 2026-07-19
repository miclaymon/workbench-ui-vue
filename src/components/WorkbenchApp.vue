<template>
  <slot />
  <ModalHost :host="workbench.host" />
  <LightboxHost />
  <PeekHost />
</template>

<script setup>
// The composition root binding a Workbench instance (@workbench/framework's
// createWorkbench) to the Vue tree. It provides the instance and its host as
// the binding context all registry-driven kit content injects (`viewCtx`), and
// renders the registry-driven overlay surfaces that need no app wiring: the
// modal editor host, the lightbox, and the peek popup.
//
// The app composes the rest of the chrome (title bar, activity bar, panes,
// editor, status bar, floating menus) in the default slot — slot content is a
// child of this component at runtime, so `inject('viewCtx')` / inject('workbench')
// resolve here even though the templates compile in the app's scope.
import { provide } from 'vue'
import ModalHost from './ui/ModalHost.vue'
import LightboxHost from './LightboxHost.vue'
import PeekHost from './PeekHost.vue'

const props = defineProps({
  workbench: { type: Object, required: true },
})

provide('viewCtx', props.workbench.host)
provide('workbench', props.workbench)
</script>
