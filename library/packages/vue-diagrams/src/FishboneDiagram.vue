<script setup lang="ts">
import { computed, watch } from 'vue'
import { renderFishboneSvg } from './svg'
import { exportSvgImage, downloadSvgImage } from './export'
import { fishboneThemes } from './themes'
import { useFishboneView } from './useFishboneView'
import type {
  FishboneNode,
  FishbonePreset,
  FishboneTheme,
  ExportOptions,
  FishboneHandle,
  FishboneView
} from './types'

const props = withDefaults(
  defineProps<{
    data: FishboneNode
    preset?: FishbonePreset
    theme?: Partial<FishboneTheme>
    interactive?: boolean
  }>(),
  { preset: 'ocean', theme: () => ({}), interactive: true }
)
const emit = defineEmits<{
  error: [error: Error]
  exported: [blob: Blob]
  'view-change': [view: FishboneView]
}>()
const result = computed(() => {
  try {
    const svg = renderFishboneSvg(props.data, props.preset, props.theme)
    const color = props.theme.background ?? fishboneThemes[props.preset].background
    const background = color === 'none' || color === 'transparent' ? undefined : color
    return { svg, background, error: null }
  } catch (error) {
    return { svg: '', error: error instanceof Error ? error : new Error(String(error)) }
  }
})
watch(
  () => result.value.error,
  (error) => {
    if (error) emit('error', error)
  },
  { immediate: true }
)
const enabled = computed(() => props.interactive && !result.value.error)
const { viewport, view, dragging, resetView, zoomTo } = useFishboneView(enabled, (next) =>
  emit('view-change', next)
)

function getSvg() {
  if (result.value.error) throw result.value.error
  return result.value.svg
}
async function exportImage(options?: ExportOptions) {
  try {
    const blob = await exportSvgImage(getSvg(), options)
    emit('exported', blob)
    return blob
  } catch (error) {
    emit('error', error as Error)
    throw error
  }
}
async function download(options?: ExportOptions) {
  try {
    await downloadSvgImage(getSvg(), options)
  } catch (error) {
    emit('error', error as Error)
    throw error
  }
}
defineExpose<FishboneHandle>({ getSvg, exportImage, download, resetView, zoomTo })
</script>

<template>
  <div
    ref="viewport"
    class="fishbone-diagram"
    style="min-width: 0; min-height: 0; overflow: hidden"
    :style="
      enabled && viewport
        ? {
            backgroundColor: result.background,
            cursor: dragging ? 'grabbing' : 'grab',
            touchAction: 'none',
            userSelect: 'none'
          }
        : undefined
    "
  >
    <div v-if="result.error" role="alert" style="padding: 24px; color: #b42318">
      {{ result.error.message }}
    </div>
    <div
      v-else
      class="fishbone-canvas"
      style="
        display: flex;
        align-items: center;
        justify-content: center;
        width: 100%;
        height: 100%;
        transform-origin: center center;
      "
      :style="{
        transform: enabled ? `translate(${view.x}px, ${view.y}px) scale(${view.scale})` : undefined
      }"
      v-html="result.svg"
    />
  </div>
</template>
