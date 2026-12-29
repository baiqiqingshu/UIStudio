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
const pointers = new Set<number>()
let press: { x: number; y: number; element: Element | null } | null = null
let pending: { id: number; element: Element | null; time: number } | null = null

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
    level: path.length + 1,
    parent,
    category: path.length ? (props.data.children?.[path[0]!] ?? null) : null
  }
}

function onPointerDown(event: PointerEvent) {
  if (event.button !== 0) return
  pending = null
  pointers.add(event.pointerId)
  press =
    pointers.size === 1
      ? { x: event.clientX, y: event.clientY, element: nodeElement(event.target) }
      : null
}

function checkDistance(event: PointerEvent) {
  if (press && Math.hypot(event.clientX - press.x, event.clientY - press.y) > 5) press = null
}

function onPointerMove(event: PointerEvent) {
  if (pointers.has(event.pointerId)) checkDistance(event)
  hovering.value = !dragging.value && !pointers.size && !!nodeElement(event.target)
}

function onPointerEnd(event: PointerEvent) {
  hovering.value = false
  if (event.type === 'pointerleave' && viewport.value?.hasPointerCapture?.(event.pointerId)) return
  if (!pointers.delete(event.pointerId)) return
  checkDistance(event)
  // Capture can retarget click to the viewport. A null element suppresses this gesture's click.
  pending = {
    id: event.pointerId,
    element: event.type === 'pointerup' ? press?.element ?? null : null,
    time: event.timeStamp
  }
  press = null
}

function onClick(event: MouseEvent) {
  const last = pending
  pending = null
  if (pointers.size || event.button !== 0) return
  const related =
    last &&
    Math.abs(event.timeStamp - last.time) < 400 &&
    (!('pointerId' in event) || event.pointerId === last.id)
  if (related && !last.element) return
  const element = nodeElement(event.target) ?? (related ? last.element : null)
  if (!element || !viewport.value?.contains(element)) return
  const info = resolveNode(element)
  if (!info) return
  emit('node-click', info)
  props.nodeClick?.(info)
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
    @pointerup="onPointerEnd"
    @pointercancel="onPointerEnd"
    @pointerleave="onPointerEnd"
    @lostpointercapture="onPointerEnd"
    @click="onClick"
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
