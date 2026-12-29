<script setup lang="ts">
import { computed, nextTick, ref, useTemplateRef, watch } from 'vue'
import {
  FishboneDiagram,
  fishboneThemes,
  layoutFishbone,
  resolveTheme,
  TREE_LIMITS,
  type FishboneHandle,
  type FishboneNode,
  type FishboneNodeInfo,
  type FishbonePreset,
  type FishboneTheme,
  type FishboneView
} from '@ui-studio/vue-diagrams'
import FishboneStylePanel from './FishboneStylePanel.vue'
import panelSource from './FishboneStylePanel.vue?raw'

const diagram = useTemplateRef<FishboneHandle>('diagram')
const preset = ref<FishbonePreset>('ink')
const theme = ref<Partial<FishboneTheme>>({})
const styleKey = 'ui-studio:offline:fishbone:style:v1'
try {
  const stored = localStorage.getItem(styleKey)
  if (stored) {
    const saved = JSON.parse(stored)
    if (Object.prototype.hasOwnProperty.call(fishboneThemes, saved.preset)) {
      resolveTheme(saved.preset, saved.theme)
      preset.value = saved.preset
      theme.value = saved.theme ?? {}
    }
  }
} catch {
  // 缓存失效或浏览器禁用存储时使用默认样式。
}

const data = ref<FishboneNode>({
  label: '机加工尺寸超差',
  children: [
    {
      label: '机床与刀具',
      children: [
        { label: '刀尖磨损未补偿' },
        { label: '主轴热伸长' },
        { label: '丝杠反向间隙过大' },
        { label: '刀柄锥面夹有切屑' }
      ]
    },
    {
      label: '装夹定位',
      children: [
        { label: '定位面未清洁' },
        { label: '定位销磨损' },
        { label: '夹紧力过大导致变形' },
        { label: '薄壁处支撑不足' }
      ]
    },
    {
      label: '加工工艺',
      children: [
        { label: '精加工余量不均' },
        { label: '刀具补偿值录入错误' },
        { label: '进给过快引起让刀' },
        { label: '冷却液未覆盖切削区' }
      ]
    },
    {
      label: '测量方法',
      children: [
        { label: '量具使用前未校零' },
        { label: '工件未冷却即测量' },
        { label: '测量基准与图纸不符' },
        { label: '测头未对准工件轴线' }
      ]
    }
  ]
})

const selectedPath = ref<number[] | null>(null)
watch(data, () => {
  selectedPath.value = null
})
function nodeAt(path: number[]) {
  return path.reduce((node, index) => node.children![index]!, data.value)
}
const selected = computed(() => {
  const path = selectedPath.value
  if (!path) return null
  const node = nodeAt(path)
  const layout = layoutFishbone(data.value, preset.value, theme.value)
  const match = (item: { node?: { path: number[] } }) =>
    item.node?.path.join('.') === path.join('.')
  const color = node.color ?? layout.boxes.find(match)?.stroke ?? layout.lines.find(match)!.color
  return { node, level: path.length + 1, color }
})
function onNodeClick(info: FishboneNodeInfo) {
  selectedPath.value = info.path
}
function setNodeColor(event: Event) {
  selected.value!.node.color = (event.currentTarget as HTMLInputElement).value
}
function resetNodeColor() {
  delete selected.value!.node.color
}

const title = ref(data.value.label)
const titleLength = computed(() => Array.from(title.value).length)
function editTitle(event: Event) {
  if ((event as InputEvent).isComposing) return
  const input = event.currentTarget as HTMLInputElement
  // maxlength 计算 UTF-16 码元；库限制的是 Unicode 码点。
  const next = Array.from(input.value).slice(0, TREE_LIMITS.headLabelLength).join('')
  if (input.value !== next) input.value = next
  title.value = next
  if (next.trim()) data.value.label = next
}

const scale = ref(1)
function onViewChange(view: FishboneView) {
  scale.value = view.scale
}
function zoom(delta: number) {
  diagram.value?.zoomTo(Math.min(4, Math.max(0.5, scale.value + delta)))
}
function getDiagram() {
  if (!diagram.value) throw new Error('图表尚未加载')
  return diagram.value
}

// JSON 中的文本不能提前结束生成的 SFC 脚本块。
function scriptValue(value: unknown) {
  return JSON.stringify(value, null, 2).replace(/</g, '\\u003c')
}
function vueCode(withPanel = false) {
  const panelImport = withPanel ? "import FishboneStylePanel from './FishboneStylePanel.vue'\n" : ''
  const controls = withPanel
    ? '\n  <FishboneStylePanel v-model:preset="preset" v-model:theme="theme" />'
    : ''
  return `<script setup lang="ts">
import { ref } from 'vue'
import {
  FishboneDiagram,
  type FishboneNode,
  type FishbonePreset,
  type FishboneTheme
} from '@ui-studio/vue-diagrams'
${panelImport}
const data: FishboneNode = ${scriptValue(data.value)}
const preset = ref<FishbonePreset>(${scriptValue(preset.value)})
const theme = ref<Partial<FishboneTheme>>(${scriptValue(theme.value)})
<\/script>

<template>
  <FishboneDiagram :data="data" :preset="preset" :theme="theme" />${controls}
</template>
`
}
const sources = {
  'Vue 代码': vueCode,
  带面板示例: () => vueCode(true),
  样式配置: () => JSON.stringify({ preset: preset.value, theme: theme.value }, null, 2),
  面板源码: () => panelSource,
  数据: () => JSON.stringify(data.value, null, 2),
  SVG: () => getDiagram().getSvg()
}

watch([preset, theme], () => {
  try {
    localStorage.setItem(styleKey, sources.样式配置())
  } catch {
    // 离线页面无法写入存储时仍可编辑和复制。
  }
})

const busy = ref(false)
const feedback = ref('')
const failed = ref(false)
const manualText = ref('')
const manualField = useTemplateRef<HTMLTextAreaElement>('manualField')

async function run(label: string, action: () => Promise<string>) {
  if (busy.value) return
  const trigger = document.activeElement
  busy.value = true
  failed.value = false
  manualText.value = ''
  feedback.value = `正在${label}…`
  try {
    feedback.value = await action()
  } catch (error) {
    failed.value = true
    feedback.value = `${label}失败：${error instanceof Error ? error.message : String(error)}`
  } finally {
    busy.value = false
    await nextTick()
    if (manualText.value) manualField.value?.scrollIntoView?.({ block: 'nearest' })
    else if (trigger instanceof HTMLElement && document.activeElement === document.body) {
      trigger.focus({ preventScroll: true })
    }
  }
}

function selectText() {
  manualField.value?.focus({ preventScroll: true })
  manualField.value?.select()
}
function copy(key: keyof typeof sources) {
  return run(`复制 ${key}`, async () => {
    const text = sources[key]()
    if (!text) throw new Error('没有可复制的内容')
    const success =
      key === '带面板示例'
        ? '已复制带面板示例。请同时复制面板源码，文件名为 FishboneStylePanel.vue。'
        : `已复制 ${key}`
    try {
      if (typeof navigator.clipboard?.writeText === 'function') {
        await navigator.clipboard.writeText(text)
        return success
      }
    } catch {
      // file:// 或权限策略可能拒绝剪贴板 API，继续尝试选区复制。
    }
    manualText.value = text
    await nextTick()
    selectText()
    try {
      if (manualField.value && document.execCommand('copy') === true) {
        manualText.value = ''
        return success
      }
    } catch {
      // 不支持命令时保留文本框，供用户手动复制。
    }
    throw new Error('浏览器限制自动复制，请选中下方文本手动复制。')
  })
}
function download(format: 'svg' | 'png') {
  const name = format.toUpperCase()
  return run(`下载 ${name}`, async () => {
    await getDiagram().download({ format })
    return `已发起 ${name} 下载`
  })
}
</script>

<template>
  <section class="fishbone-example" aria-label="鱼骨图配置示例">
    <header class="heading">
      <div class="heading-text">
        <svg class="brand-mark" viewBox="0 0 40 40" aria-hidden="true">
          <rect width="40" height="40" rx="11" fill="#138b7c" />
          <path
            d="M8 20h23M13 11l7 9-7 9M23 12l6 8-6 8"
            fill="none"
            stroke="white"
            stroke-width="2.4"
            stroke-linecap="round"
          />
        </svg>
        <h1>鱼骨图样式预览</h1>
        <span>制造质量分析示例</span>
      </div>
      <button class="primary" type="button" :disabled="busy" @click="copy('Vue 代码')">
        复制 Vue 代码
      </button>
    </header>

    <div class="workspace">
      <div class="preview">
        <section class="sheet" aria-label="鱼骨图预览">
          <label class="title">
            鱼头标题
            <input
              type="text"
              required
              :value="title"
              :aria-invalid="!title.trim()"
              @input="editTitle"
              @compositionend="editTitle"
              @blur="title = data.label"
            />
            <span v-if="title.trim()" aria-hidden="true">
              {{ titleLength }} / {{ TREE_LIMITS.headLabelLength }}
            </span>
            <span v-else class="error">不能为空</span>
          </label>
          <div class="zoom" role="group" aria-label="视图控制">
            <button type="button" aria-label="缩小" :disabled="scale <= 0.5" @click="zoom(-0.25)">
              −
            </button>
            <span>{{ Math.round(scale * 100) }}%</span>
            <button type="button" aria-label="放大" :disabled="scale >= 4" @click="zoom(0.25)">
              +
            </button>
            <button type="button" @click="diagram?.resetView()">复位</button>
          </div>
          <div class="canvas">
            <FishboneDiagram
              ref="diagram"
              class="diagram"
              :data="data"
              :preset="preset"
              :theme="theme"
              @view-change="onViewChange"
              @node-click="onNodeClick"
            />
          </div>
          <span class="hint"><span class="long-hint">拖动平移，滚轮或</span>双指缩放</span>
          <div class="downloads" role="group" aria-label="下载完整图">
            <button type="button" :disabled="busy" @click="download('svg')">下载 SVG</button>
            <button type="button" :disabled="busy" @click="download('png')">下载 PNG</button>
          </div>
        </section>

        <div v-if="selected" class="node-editor" role="group" aria-label="节点设置">
          <strong>{{ selected.node.label }}</strong>
          <span>第 {{ selected.level }} 层</span>
          <label>
            节点颜色
            <input type="color" :value="selected.color" @input="setNodeColor" />
          </label>
          <button
            type="button"
            :disabled="selected.node.color === undefined"
            @click="resetNodeColor"
          >
            恢复默认
          </button>
          <button type="button" @click="selectedPath = null">关闭</button>
        </div>

        <div class="copies" role="group" aria-label="复制样式、源码或图表内容">
          <button type="button" :disabled="busy" @click="copy('带面板示例')">复制带面板示例</button>
          <button type="button" :disabled="busy" @click="copy('面板源码')">复制面板源码</button>
          <button type="button" :disabled="busy" @click="copy('样式配置')">复制样式配置</button>
          <button type="button" :disabled="busy" @click="copy('数据')">复制数据</button>
          <button type="button" :disabled="busy" @click="copy('SVG')">复制 SVG</button>
        </div>
        <p class="feedback" role="status" :class="{ error: failed }">{{ feedback }}</p>
        <div v-if="manualText" class="manual">
          <textarea
            ref="manualField"
            :value="manualText"
            aria-label="待手动复制的文本"
            rows="6"
            readonly
            spellcheck="false"
          />
          <button type="button" @click="selectText">全选文本</button>
        </div>
      </div>

      <FishboneStylePanel v-model:preset="preset" v-model:theme="theme" />
    </div>
  </section>
</template>

<style scoped>
.fishbone-example,
.fishbone-example * {
  box-sizing: border-box;
}
.fishbone-example {
  min-height: 100svh;
  padding: clamp(12px, 2vw, 32px);
  background: #f6f8fa;
  color: #293646;
  font:
    14px/1.5 'DM Sans',
    'Microsoft YaHei',
    'PingFang SC',
    sans-serif;
  font-variant-numeric: tabular-nums;
}
.heading,
.workspace {
  max-width: 1600px;
  margin-inline: auto;
}
.heading,
.heading-text,
.title,
.zoom,
.downloads,
.copies {
  display: flex;
  align-items: center;
  gap: 10px;
}
.heading {
  justify-content: space-between;
  margin-bottom: 18px;
}
.brand-mark {
  width: 34px;
  height: 34px;
  flex-shrink: 0;
}
.heading-text {
  gap: 16px;
  align-items: center;
  color: #596b7c;
}
h1 {
  margin: 0;
  color: #293646;
  font-size: 24px;
  line-height: 1.35;
  font-weight: 600;
}
.workspace {
  display: grid;
  grid-template-columns: minmax(0, 1fr) clamp(320px, 25vw, 356px);
  align-items: start;
  gap: 18px;
}
.preview {
  min-width: 0;
}
.sheet {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  grid-template-areas:
    'title zoom'
    'canvas canvas'
    'hint downloads';
  align-items: center;
  gap: 13px;
  padding-block: 13px;
  background: #fff;
  border: 1px solid #d5dee5;
  border-radius: 8px;
}
button,
input,
textarea {
  min-height: 36px;
  padding: 6px 12px;
  border: 1px solid #c7d2db;
  border-radius: 5px;
  background: #fff;
  color: inherit;
  font: inherit;
}
button {
  cursor: pointer;
  white-space: nowrap;
  font-weight: 500;
}
button:hover:not(:disabled) {
  color: #09695f;
  border-color: #138b7c;
  background: #f1faf8;
}
button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
button.primary {
  padding: 9px 16px;
  border-color: #0f7c6f;
  background: #0f7c6f;
  color: #fff;
  font-weight: 600;
}
button.primary:hover:not(:disabled) {
  background: #09695f;
  color: #fff;
}
:focus-visible {
  outline: 2px solid #138b7c;
  outline-offset: 3px;
}
.title {
  grid-area: title;
  min-width: 0;
  white-space: nowrap;
  margin-left: 16px;
}
.title input {
  min-width: 0;
  flex: 1;
}
.title span,
.hint {
  font-size: 13px;
  color: #596b7c;
}
.zoom,
.downloads {
  justify-self: end;
  margin-right: 16px;
  gap: 8px;
}
.zoom {
  grid-area: zoom;
}
.zoom button[aria-label] {
  padding: 0;
  width: 36px;
  font-size: 19px;
}
.zoom span {
  width: 3em;
  text-align: center;
}
.canvas {
  grid-area: canvas;
  width: 100%;
  aspect-ratio: 2 / 1;
  min-height: 210px;
  max-height: clamp(330px, 100svh - 270px, 610px);
  border-block: 1px solid #dce4eb;
}
.diagram {
  width: 100%;
  height: 100%;
}
.hint {
  grid-area: hint;
  margin-left: 16px;
  text-wrap: balance;
}
.downloads {
  grid-area: downloads;
}
.node-editor {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
  margin-top: 14px;
  padding: 10px 16px;
  background: #fff;
  border: 1px solid #d5dee5;
  border-radius: 8px;
}
.node-editor strong {
  min-width: 0;
  overflow-wrap: anywhere;
}
.node-editor span {
  margin-right: auto;
  color: #596b7c;
}
.node-editor label {
  display: flex;
  align-items: center;
  gap: 8px;
}
.node-editor input {
  width: 48px;
  padding: 3px;
}
.copies {
  flex-wrap: wrap;
  margin-top: 14px;
}
.feedback {
  margin: 10px 0 0;
  color: #087466;
  overflow-wrap: anywhere;
}
.feedback.error,
.title .error {
  color: #a02c20;
}
.manual textarea {
  display: block;
  width: 100%;
  margin: 8px 0;
  font: 13px/1.5 monospace;
  resize: vertical;
}
@media (max-width: 940px) {
  .workspace {
    grid-template-columns: minmax(0, 1fr);
  }
}
@media (max-width: 600px) {
  .heading {
    margin-bottom: 12px;
  }
  .heading-text {
    display: grid;
    grid-template-columns: auto minmax(0, 1fr);
    gap: 2px 8px;
    font-size: 13px;
  }
  .brand-mark {
    grid-row: span 2;
  }
  .long-hint {
    display: none;
  }
  .copies button:first-child {
    grid-column: 1 / -1;
  }
  h1 {
    font-size: 20px;
  }
  .sheet {
    grid-template-areas:
      'title title'
      'canvas canvas'
      'hint zoom'
      'downloads downloads';
    gap: 10px;
  }
  .title {
    margin-inline: 12px;
    gap: 6px;
  }
  .title input {
    font-size: 16px;
    padding-inline: 8px;
  }
  .hint {
    margin-left: 12px;
  }
  .zoom {
    margin-right: 12px;
    gap: 5px;
  }
  .downloads,
  .copies {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 8px;
  }
  .downloads {
    margin-inline: 12px;
    justify-self: stretch;
  }
  button {
    min-height: 44px;
  }
}
@media (max-width: 355px) {
  .brand-mark {
    display: none;
  }
  .heading-text {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
