<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { renderFishboneSvg } from './svg'
import { exportSvgImage, downloadSvgImage } from './export'
import { fishboneThemes } from './themes'
import { useFishboneView } from './useFishboneView'
import type {
  FishboneNode,
  FishboneNodeInfo,
  FishboneNodeRole,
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
    nodeClick?: (info: FishboneNodeInfo) => void
  }>(),
  { preset: 'ocean', theme: () => ({}), interactive: true }
)
const emit = defineEmits<{
  error: [error: Error]
  exported: [blob: Blob]
  'view-change': [view: FishboneView]
  'node-click': [info: FishboneNodeInfo]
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

const hovering = ref(false)
let press: { x: number; y: number; element: Element | null; moved: boolean } | null = null

function nodeElement(target: EventTarget | null) {
  return target instanceof Element ? target.closest('[data-node-path]') : null
}

function resolveNode(element: Element): FishboneNodeInfo | null {
  const raw = element.getAttribute('data-node-path') ?? ''
  const path = raw ? raw.split('.').map(Number) : []
  if (path.some((index) => !Number.isInteger(index) || index < 0)) return null
  let node: FishboneNode | undefined = props.data
  let parent: FishboneNode | null = null
  for (const index of path) {
    parent = node ?? null
    node = node?.children?.[index]
    if (!node) return null
  }
  const role: FishboneNodeRole =
    path.length === 0 ? 'head' : path.length === 1 ? 'category' : 'cause'
  return {
    node,
    id: node.id,
    label: node.label,
    path,
    role,
    depth: path.length,
    parent,
    category: path.length ? (props.data.children?.[path[0]!] ?? null) : null
  }
}

function onPointerDown(event: PointerEvent) {
  if (event.button !== 0) return
  press = {
    x: event.clientX,
    y: event.clientY,
    element: nodeElement(event.target),
    moved: false
  }
}

function onPointerMove(event: PointerEvent) {
  if (press && !press.moved && Math.hypot(event.clientX - press.x, event.clientY - press.y) > 5)
    press.moved = true
  hovering.value = !dragging.value && !press && !!nodeElement(event.target)
}

function onPointerUp() {
  const current = press
  press = null
  if (!current || current.moved || !current.element) return
  const info = resolveNode(current.element)
  if (!info) return
  emit('node-click', info)
  props.nodeClick?.(info)
}

function onPointerCancel() {
  press = null
  hovering.value = false
}

function onPointerLeave() {
  press = null
  hovering.value = false
}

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
            cursor: dragging ? 'grabbing' : hovering ? 'pointer' : 'grab',
            touchAction: 'none',
            userSelect: 'none'
          }
        : hovering
          ? { cursor: 'pointer' }
          : undefined
    "
    @pointerdown="onPointerDown"
    @pointermove="onPointerMove"
    @pointerup="onPointerUp"
    @pointercancel="onPointerCancel"
    @pointerleave="onPointerLeave"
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
