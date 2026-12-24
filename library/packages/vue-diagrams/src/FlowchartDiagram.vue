<script setup lang="ts">
import { computed, nextTick, ref, shallowRef, useId, watch } from 'vue'
import { renderFlowchartSvg } from './flowchart/svg'
import { defaultFlowchartPreset } from './flowchart/themes'
import { layoutFlowchart } from './flowchart/layout'
import { textTarget } from './flowchart/edit'
import { exportSvgImage, downloadSvgImage } from './export'
import type { ExportOptions } from './types'
import type {
  FlowchartData,
  FlowchartPreset,
  FlowchartThemeOverrides,
  FlowchartLayoutOptions,
  FlowchartHandle
} from './flowchart/types'
const props = withDefaults(
  defineProps<{
    data: FlowchartData
    preset?: FlowchartPreset
    theme?: FlowchartThemeOverrides
    options?: Partial<FlowchartLayoutOptions>
    editable?: boolean
  }>(),
  { preset: defaultFlowchartPreset, theme: () => ({}), options: () => ({}) }
)
const emit = defineEmits<{
  error: [error: Error]
  exported: [blob: Blob]
  'update:data': [data: FlowchartData]
}>()
const idPrefix = `uis-flow-${useId()}`
const result = computed(() => {
  try {
    return {
      svg: renderFlowchartSvg(props.data, props.preset, props.theme, props.options, idPrefix),
      error: null
    }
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
const input = ref<HTMLTextAreaElement | null>(null)
const draft = ref('')
const editing = shallowRef<{
  label: string
  text: string
  apply: (value: string) => FlowchartData
  left: number
  top: number
  width: number
}>()
watch(
  [() => props.editable, () => props.data, () => result.value.svg],
  () => { editing.value = undefined }
)
async function beginEdit(event: MouseEvent) {
  if (
    !props.editable ||
    !(event.target instanceof Element) ||
    !(event.currentTarget instanceof HTMLElement)
  ) return
  const field = textTarget(event.target, props.data)
  if (!field) return
  const host = event.currentTarget.getBoundingClientRect()
  const bounds = field.element.getBoundingClientRect()
  const onPath = field.element.hasAttribute('data-edge-source')
  const x = (onPath ? event.clientX : bounds.left + bounds.width / 2) - host.left
  const y = (onPath ? event.clientY : bounds.top + bounds.height / 2) - host.top
  const width = Math.min(240, Math.max(0, host.width - 8))
  const left = Math.max(4, Math.min(x - width / 2, host.width - width - 4))
  const top = Math.max(2, Math.min(y - 26, host.height - 54))
  draft.value = field.text
  editing.value = { label: field.label, text: field.text, apply: field.apply, left, top, width }
  await nextTick()
  input.value?.focus({ preventScroll: true })
  input.value?.select()
}
function finishEdit() {
  const field = editing.value
  editing.value = undefined
  if (!field || draft.value === field.text) return
  const value = draft.value.trim()
  if (value === field.text) return
  try {
    const next = field.apply(value)
    layoutFlowchart(next, props.preset, props.theme, props.options)
    emit('update:data', next)
  } catch (error) {
    emit('error', error instanceof Error ? error : new Error(String(error)))
  }
}
function editKey(event: KeyboardEvent) {
  if (event.isComposing || event.keyCode === 229) return
  if (event.key === 'Escape') {
    event.preventDefault()
    event.stopPropagation()
    editing.value = undefined
  } else if (event.key === 'Enter' && !event.shiftKey) {
    event.preventDefault()
    finishEdit()
  }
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
    await downloadSvgImage(getSvg(), { filename: 'flowchart', ...options })
  } catch (error) {
    emit('error', error as Error)
    throw error
  }
}
defineExpose<FlowchartHandle>({ getSvg, exportImage, download })
</script>
<template>
  <div
    class="flowchart-diagram"
    :style="editable ? { position: 'relative' } : undefined"
    :data-editable="editable || undefined"
  >
    <div v-if="result.error" role="alert" style="padding: 24px; color: #b42318">
      {{ result.error.message }}
    </div>
    <div v-else @click="beginEdit" v-html="result.svg" />
    <textarea
      v-if="editing"
      ref="input"
      v-model="draft"
      :aria-label="editing.label"
      rows="2"
      style="position:absolute;z-index:1;box-sizing:border-box;height:52px;resize:none;background:#fff;color:#182d48;border:1px solid #1d5bd6;border-radius:6px;outline:2px solid #a9c8ff;padding:5px 8px;font:14px/20px 'Microsoft YaHei', sans-serif;box-shadow:0 4px 12px #13295120"
      :style="{ left: editing.left + 'px', top: editing.top + 'px', width: editing.width + 'px' }"
      @blur="finishEdit"
      @keydown="editKey"
    />
  </div>
</template>
