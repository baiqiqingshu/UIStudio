<script setup lang="ts">
import { computed, nextTick, ref, useTemplateRef, watch } from 'vue'
import {
  FLOWCHART_LIMITS,
  FlowchartDiagram,
  defaultFlowchartPreset,
  resolveFlowchartOptions,
  resolveFlowchartTheme,
  type FlowchartData,
  type FlowchartHandle,
  type FlowchartLayoutOptions,
  type FlowchartNodeType,
  type FlowchartPreset,
  type FlowchartThemeOverrides
} from '@ui-studio/vue-diagrams'

const diagram = useTemplateRef<FlowchartHandle>('diagram')
const data = ref<FlowchartData>({
  version: 1,
  title: '采购审批流程',
  regions: [
    { id: 'applicant', label: '申请部门', description: '填写品名与数量' },
    { id: 'finance', label: '财务部门', description: '核对科目与可用额度' },
    { id: 'purchasing', label: '采购部门', description: '确认供应商与交期' }
  ],
  nodes: [
    { id: 'start', type: 'start', label: '开始' },
    { id: 'request', type: 'activity', regionId: 'applicant', label: '填写采购申请' },
    { id: 'review', type: 'activity', regionId: 'finance', label: '审核采购申请' },
    { id: 'budget', type: 'decision', regionId: 'finance', label: '预算通过？' },
    { id: 'order', type: 'activity', regionId: 'purchasing', label: '创建采购订单' },
    { id: 'end', type: 'end', label: '结束' }
  ],
  edges: [
    { id: 'begin', source: 'start', target: 'request' },
    { id: 'submit', source: 'request', target: 'review' },
    { id: 'check', source: 'review', target: 'budget' },
    { id: 'approve', source: 'budget', target: 'order', label: '通过' },
    { id: 'return', source: 'budget', target: 'request', targetPort: 'bottom', label: '退回修改' },
    { id: 'finish', source: 'order', target: 'end' }
  ]
})

const presets: Record<FlowchartPreset, string> = {
  yunlong: '云龙',
  mono: '黑白',
  ocean: '海洋',
  classic: '经典',
  forest: '森林',
  sunset: '落日',
  midnight: '午夜'
}
const fonts = {
  微软雅黑: 'Microsoft YaHei, 微软雅黑, sans-serif',
  宋体: 'SimSun, 宋体, serif',
  黑体: 'SimHei, 黑体, sans-serif',
  楷体: 'KaiTi, 楷体, serif',
  苹方: 'PingFang SC, 苹方, sans-serif'
}
const nodeTypes: Record<FlowchartNodeType, string> = {
  activity: '活动', decision: '判断', start: '开始', end: '结束'
}
const nodeColors = { fill: '填色', stroke: '边线颜色', textColor: '文字颜色' }
const regionColors = {
  fill: '表头填色', stroke: '边框颜色', titleColor: '标题颜色', textColor: '说明颜色'
}
const edgeColors = { stroke: '连线颜色', textColor: '标注颜色' }
const nodeRanges = [
  { key: 'lineWidth', label: '边线粗细', min: 0.5, max: 8, step: 0.1, unit: 'px' },
  { key: 'fontSize', label: '分类字号', min: 10, max: 32, step: 1, unit: 'px' },
  { key: 'fontWeight', label: '字重', min: 100, max: 900, step: 100, unit: '' },
  { key: 'radius', label: '活动圆角', min: 0, max: 40, step: 1, unit: 'px' }
] as const
const layoutRanges = [
  { key: 'nodeWidth', label: '节点宽度', min: 160, max: 360, unit: 'px' },
  { key: 'rowGap', label: '行距', min: 48, max: 200, unit: 'px' },
  { key: 'regionGap', label: '跨泳道留白', min: 48, max: 200, unit: 'px' },
  { key: 'maxNodesPerColumn', label: '列容量', min: 1, max: 20, unit: '个/列' }
] as const
const preset = ref<FlowchartPreset>(defaultFlowchartPreset)
const theme = ref<FlowchartThemeOverrides>({})
const options = ref<Partial<FlowchartLayoutOptions>>({ showTitle: true })
const style = computed(() => resolveFlowchartTheme(preset.value, theme.value))
const layout = computed(() => resolveFlowchartOptions(options.value))
const nodeType = ref<FlowchartNodeType>('activity')
const shape = computed(() => style.value[nodeType.value])
const savedBackground = ref<string>()
const transparent = computed(() => style.value.background === 'transparent')
const background = computed(() =>
  transparent.value
    ? (savedBackground.value ?? resolveFlowchartTheme(preset.value).background)
    : style.value.background
)
const changed = computed(() =>
  Object.keys(theme.value).length > 0 || !options.value.showTitle || Object.keys(options.value).length > 1
)

// 只合并用户改过的字段。写回解析后的 fill 会把云龙渐变改为实色。
function patch<K extends FlowchartNodeType | 'region' | 'edge'>(part: K, values: FlowchartThemeOverrides[K]) {
  theme.value = { ...theme.value, [part]: { ...theme.value[part], ...values } }
}
function clearTheme() {
  savedBackground.value = undefined
  theme.value = {}
}
function resetStyle() {
  clearTheme()
  options.value = { showTitle: true }
}
function toggleBackground() {
  if (!transparent.value) {
    savedBackground.value = theme.value.background
    theme.value.background = 'transparent'
  } else if (savedBackground.value) {
    theme.value.background = savedBackground.value
  } else {
    delete theme.value.background
  }
}
function setFont(event: Event) {
  const family = read(event)
  if (family) theme.value.fontFamily = family
  else delete theme.value.fontFamily
}
function checked(event: Event) {
  return (event.currentTarget as HTMLInputElement).checked
}
function read(event: Event) {
  return (event.currentTarget as HTMLInputElement | HTMLSelectElement).value
}

// 原位编辑会替换整份数据。只记住选择的 ID，每次从当前数据取文字。
type TextSource = { title?: string; label?: string; description?: string }
function field(id: string, name: string, source: TextSource, key: keyof TextSource = 'label') {
  return { id, name, text: source[key], set: (value: string) => (source[key] = value) }
}
const fields = computed(() => {
  const flow = data.value
  return [
    field('title', '流程图标题', flow, 'title'),
    ...flow.nodes.map((node) => field(`node:${node.id}`, `节点 · ${node.label}`, node)),
    ...(flow.regions ?? []).flatMap((region) => [
      field(`region:${region.id}`, `分区 · ${region.label}`, region),
      field(`description:${region.id}`, `分区说明 · ${region.label}`, region, 'description')
    ]),
    ...flow.edges.map((edge, i) => field(`edge:${edge.id ?? i}`, `连线标注 · ${edge.label}`, edge))
  ].filter((item) => item.id === 'title' || item.text)
})
const selected = ref('title')
const target = computed(
  () => fields.value.find((item) => item.id === selected.value) ?? fields.value[0]!
)
const draft = ref<string>()
const text = computed(() => draft.value ?? target.value.text ?? '')

function editText(event: Event) {
  if ((event as InputEvent).isComposing) return
  const input = event.currentTarget as HTMLInputElement
  // 原生 maxlength 按 UTF-16 码元而非 Unicode 码点计数。
  const next = Array.from(input.value).slice(0, FLOWCHART_LIMITS.labelLength).join('')
  if (input.value !== next) input.value = next
  draft.value = next
}
function commitText() {
  if (draft.value?.trim()) target.value.set(draft.value)
  draft.value = undefined
}
function finishText(event: KeyboardEvent) {
  if (event.isComposing || event.keyCode === 229) return
  event.preventDefault()
  if (event.key === 'Escape') draft.value = undefined
  else if (!text.value.trim()) return
  const input = event.currentTarget as HTMLInputElement
  input.blur()
}

function scriptValue(value: unknown) {
  return JSON.stringify(value, null, 2).replace(/</g, '\\u003c')
}
function vueCode() {
  return `<script setup lang="ts">
import { ref } from 'vue'
import {
  FlowchartDiagram,
  type FlowchartData,
  type FlowchartLayoutOptions,
  type FlowchartThemeOverrides
} from '@ui-studio/vue-diagrams'

const data = ref<FlowchartData>(${scriptValue(data.value)})
const preset = ${scriptValue(preset.value)}
const theme: FlowchartThemeOverrides = ${scriptValue(theme.value)}
const options: Partial<FlowchartLayoutOptions> = ${scriptValue(options.value)}
<\/script>

<template>
  <FlowchartDiagram
    v-model:data="data"
    editable
    :preset="preset"
    :theme="theme"
    :options="options"
  />
</template>
`
}

const busy = ref(false)
const feedback = ref('')
const failed = ref(false)
const manualText = ref('')
const manualField = useTemplateRef<HTMLTextAreaElement>('manualField')
watch(
  [data, preset, theme, options],
  () => {
    feedback.value = ''
    manualText.value = ''
  },
  { deep: true }
)

function reportError(error: unknown, prefix = '') {
  failed.value = true
  feedback.value = prefix + (error instanceof Error ? error.message : String(error))
}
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
    reportError(error, `${label}失败：`)
  } finally {
    busy.value = false
    await nextTick()
    if (trigger instanceof HTMLElement && document.activeElement === document.body) {
      trigger.focus({ preventScroll: true })
    }
  }
}
function copy(key: 'Vue 代码' | '数据') {
  return run(`复制 ${key}`, async () => {
    const content = key === '数据' ? JSON.stringify(data.value, null, 2) : vueCode()
    const success = `已复制 ${key}`
    try {
      if (typeof navigator.clipboard?.writeText === 'function') {
        await navigator.clipboard.writeText(content)
        return success
      }
    } catch {
      // file:// 下可能无法使用剪贴板 API，继续尝试选区复制。
    }
    manualText.value = content
    await nextTick()
    manualField.value?.focus()
    manualField.value?.select()
    try {
      if (manualField.value && document.execCommand('copy')) {
        manualText.value = ''
        return success
      }
    } catch {
      // 保留已选中的文本，供手动复制。
    }
    throw new Error('浏览器限制自动复制，请手动复制下方文本。')
  })
}
function download(format: 'svg' | 'png') {
  const name = format.toUpperCase()
  return run(`下载 ${name}`, async () => {
    if (!diagram.value) throw new Error('图表尚未加载，请稍后重试。')
    await diagram.value.download({ format })
    return `已发起 ${name} 下载`
  })
}
</script>

<template>
  <section class="flowchart-example" aria-label="分区流程图示例">
    <header>
      <div>
        <h1>分区流程图</h1>
        <p>
          点击标题、节点、分区文字、连线或标注即可编辑。回车或点击别处保存，Esc 撤销。
          <span class="pan-hint">左右滑动查看全图。</span>
        </p>
      </div>
      <div class="actions" role="group" aria-label="复制与下载">
        <button type="button" class="primary" :disabled="busy" @click="copy('Vue 代码')">
          复制 Vue 代码
        </button>
        <button type="button" :disabled="busy" @click="copy('数据')">复制数据</button>
        <button type="button" :disabled="busy" @click="download('svg')">下载 SVG</button>
        <button type="button" :disabled="busy" @click="download('png')">下载 PNG</button>
      </div>
    </header>
    <p role="status" :class="{ error: failed }">{{ feedback }}</p>
    <textarea
      v-if="manualText"
      ref="manualField"
      :value="manualText"
      aria-label="待手动复制的文本"
      rows="6"
      readonly
      spellcheck="false"
    />

    <div class="workspace">
      <section class="canvas" aria-label="流程图预览" tabindex="0">
        <FlowchartDiagram
          ref="diagram"
          class="diagram"
          v-model:data="data"
          editable
          :preset="preset"
          :theme="theme"
          :options="options"
          @error="reportError"
        />
      </section>
      <aside aria-label="流程图设置">
        <div class="row heading">
          <h2>流程图设置</h2>
          <button
            type="button"
            class="reset"
            title="恢复当前预设的样式和默认布局，保留文字"
            :disabled="!changed"
            @click="resetStyle"
          >
            重置样式
          </button>
        </div>
        <details open>
          <summary>文字编辑</summary>
          <label>
            编辑对象
            <select :value="target.id" @change="selected = read($event)">
              <option v-for="item in fields" :key="item.id" :value="item.id">
                {{ item.name }}
              </option>
            </select>
          </label>
          <label>
            <span class="row">
              文字内容
              <span v-if="text.trim()" aria-hidden="true">
                {{ Array.from(text).length }} / {{ FLOWCHART_LIMITS.labelLength }}
              </span>
              <span v-else class="error" role="alert">不能为空</span>
            </span>
            <input
              type="text"
              required
              :value="text"
              :aria-invalid="!text.trim()"
              @input="editText"
              @compositionend="editText"
              @blur="commitText"
              @keydown.enter="finishText"
              @keydown.esc="finishText"
            />
          </label>
        </details>

        <details open>
          <summary>整体样式</summary>
          <label class="select-row">
            样式预设
            <select v-model="preset" @change="clearTheme">
              <option v-for="(name, key) in presets" :key="key" :value="key">{{ name }}</option>
            </select>
          </label>
          <label class="select-row">
            字体族
            <select :value="theme.fontFamily ?? ''" @change="setFont">
              <option value="">跟随预设</option>
              <option v-for="(font, name) in fonts" :key="name" :value="font">{{ name }}</option>
            </select>
          </label>
          <label class="range">
            节点字号
            <input
              type="range"
              min="10"
              max="32"
              :value="style.fontSize"
              @input="theme.fontSize = Number(read($event))"
            />
            <span>{{ style.fontSize }} px</span>
          </label>
          <div class="pair">
            <label class="row">
              画布背景
              <input
                type="color"
                :value="background"
                :disabled="transparent"
                @input="theme.background = read($event)"
              />
            </label>
            <label class="row">
              透明背景
              <input type="checkbox" :checked="transparent" @change="toggleBackground" />
            </label>
            <label class="row">
              显示标题
              <input type="checkbox" v-model="options.showTitle" />
            </label>
          </div>
        </details>

        <details open>
          <summary>节点样式</summary>
          <label class="select-row">
            开始形状
            <select
              :value="layout.startShape"
              @change="options.startShape = read($event) as FlowchartLayoutOptions['startShape']"
            >
              <option value="dot">实心圆点</option>
              <option value="ring">带环圆点</option>
              <option value="pill">胶囊形</option>
            </select>
          </label>
          <label class="select-row">
            结束形状
            <select
              :value="layout.endShape"
              @change="options.endShape = read($event) as FlowchartLayoutOptions['endShape']"
            >
              <option value="dot">实心圆点</option>
              <option value="ring">带环圆点</option>
              <option value="pill">胶囊形</option>
            </select>
          </label>
          <label class="select-row">
            节点分类
            <select v-model="nodeType">
              <option v-for="(name, key) in nodeTypes" :key="key" :value="key">{{ name }}</option>
            </select>
          </label>
          <div class="pair">
            <label v-for="(name, key) in nodeColors" :key="key" class="row">
              {{ name }}
              <input
                type="color"
                :value="shape[key]"
                @input="patch(nodeType, { [key]: read($event) })"
              />
            </label>
          </div>
          <template v-for="item in nodeRanges" :key="item.key">
            <label v-if="item.key !== 'radius' || nodeType === 'activity'" class="range">
              {{ item.label }}
              <input
                type="range"
                :min="item.min"
                :max="item.max"
                :step="item.step"
                :value="shape[item.key]"
                @input="patch(nodeType, { [item.key]: Number(read($event)) })"
              />
              <span>{{ shape[item.key] }} {{ item.unit }}</span>
            </label>
          </template>
        </details>

        <details>
          <summary>泳道样式</summary>
          <label class="select-row">
            表头对齐
            <select
              :value="layout.regionHeaderAlign"
              @change="options.regionHeaderAlign = read($event) as FlowchartLayoutOptions['regionHeaderAlign']"
            >
              <option value="left">靠左</option>
              <option value="center">居中</option>
              <option value="right">靠右</option>
            </select>
          </label>
          <div class="pair">
            <label v-for="(name, key) in regionColors" :key="key" class="row">
              {{ name }}
              <input
                type="color"
                :value="style.region[key]"
                @input="patch('region', { [key]: read($event) })"
              />
            </label>
          </div>
        </details>

        <details>
          <summary>连线样式</summary>
          <div class="pair">
            <label v-for="(name, key) in edgeColors" :key="key" class="row">
              {{ name }}
              <input
                type="color"
                :value="style.edge[key]"
                @input="patch('edge', { [key]: read($event) })"
              />
            </label>
          </div>
          <label class="range">
            线宽
            <input
              type="range"
              min="0.5"
              max="8"
              step="0.1"
              :value="style.edge.lineWidth"
              @input="patch('edge', { lineWidth: Number(read($event)) })"
            />
            <span>{{ style.edge.lineWidth }} px</span>
          </label>
          <div class="pair">
            <label class="row">
              虚线
              <input
                type="checkbox"
                :checked="style.edge.dashed"
                @change="patch('edge', { dashed: checked($event) })"
              />
            </label>
            <label class="row">
              箭头
              <input
                type="checkbox"
                :checked="style.edge.arrow"
                @change="patch('edge', { arrow: checked($event) })"
              />
            </label>
          </div>
        </details>

        <details>
          <summary>布局设置</summary>
          <label class="select-row">
            连线交叉
            <select
              :value="layout.edgeCrossing"
              @change="options.edgeCrossing = read($event) === 'plain' ? 'plain' : 'bridge'"
            >
              <option value="bridge">跨线桥</option>
              <option value="plain">普通交叉</option>
            </select>
          </label>
          <label v-for="item in layoutRanges" :key="item.key" class="range">
            {{ item.label }}
            <input
              type="range"
              :min="item.min"
              :max="item.max"
              :value="layout[item.key]"
              @input="options[item.key] = Number(read($event))"
            />
            <span>{{ layout[item.key] }} {{ item.unit }}</span>
          </label>
          <label class="select-row">
            起止对齐
            <select
              :value="layout.terminalPlacement"
              @change="options.terminalPlacement = read($event) as FlowchartLayoutOptions['terminalPlacement']"
            >
              <option value="aligned">居中对齐</option>
              <option value="left">靠左对齐</option>
              <option value="auto">自动排布</option>
            </select>
          </label>
          <label class="row">
            优化节点对齐
            <input
              type="checkbox"
              :checked="layout.optimizeAlignment"
              @change="options.optimizeAlignment = checked($event)"
            />
          </label>
        </details>
      </aside>
    </div>
  </section>
</template>

<style scoped>
.flowchart-example {
  max-width: 1600px;
  margin-inline: auto;
  padding: clamp(12px, 2vw, 32px);
  background: #fff;
  color: #1c2e46;
  font: 14px/1.5 'Microsoft YaHei', 'PingFang SC', sans-serif;
  font-variant-numeric: tabular-nums;
  accent-color: #1d5bd6;
  caret-color: #1d5bd6;
}
header, .actions, .row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}
header {
  flex-wrap: wrap;
  gap: 16px;
}
h1, h2, p {
  margin: 0;
}
h1 {
  font-size: 24px;
}
h2 {
  font-size: 16px;
}
p, .row span {
  color: #52647c;
  font-size: 13px;
}
p {
  margin-top: 6px;
}
.pan-hint {
  display: none;
}
[role='status'], .reset {
  color: #1d5bd6;
  overflow-wrap: anywhere;
}
.error, .row .error {
  color: #b42318;
}
button, input, select, textarea {
  box-sizing: border-box;
  min-width: 0;
  margin: 0;
  font: inherit;
  color: inherit;
}
button, select, textarea, input[type='text'], input[type='color'] {
  padding: 7px 11px;
  border: 1px solid #d9e2ee;
  border-radius: 6px;
  background: #fff;
}
button, select, input:not([type='text']) {
  cursor: pointer;
}
button:hover:not(:disabled) {
  background: #edf4ff;
  color: #1d5bd6;
  border-color: #1d5bd6;
}
button.primary {
  background: #1d5bd6;
  border-color: #1d5bd6;
  color: #fff;
  font-weight: 600;
}
button.primary:hover:not(:disabled) {
  background: #174bab;
  color: #fff;
}
button.reset {
  padding: 4px 6px;
  border-color: transparent;
}
button:disabled, input:disabled {
  cursor: not-allowed;
  opacity: 0.55;
}
:focus-visible {
  outline: 2px solid #1d5bd6;
  outline-offset: 2px;
}
::selection {
  background: #d8e7ff;
  color: #1c2e46;
}
select, input[type='text'], textarea {
  width: 100%;
}
textarea {
  margin-top: 8px;
  font: 13px/1.5 monospace;
  resize: vertical;
}
.workspace {
  display: grid;
  grid-template-columns: minmax(0, 1fr) clamp(310px, 25vw, 360px);
  border-top: 1px solid #d9e2ee;
  margin-top: 16px;
}
.canvas {
  overflow: auto;
  scrollbar-color: #52647c #edf4ff;
}
.diagram {
  width: fit-content;
  min-width: 820px;
  max-width: 100%;
  margin-inline: auto;
}
label, .pair {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 5px;
}
aside {
  min-width: 0;
  padding-inline: 16px 10px;
  border-left: 1px solid #d9e2ee;
  scrollbar-color: #52647c #edf4ff;
}
@media (min-width: 1161px) {
  aside {
    position: sticky;
    top: 0;
    align-self: start;
    max-height: max(320px, 100svh - 185px);
    overflow-y: auto;
    overscroll-behavior: contain;
    scrollbar-gutter: stable;
  }
  .heading {
    position: sticky;
    top: 0;
    background: #fff;
    z-index: 1;
  }
  aside :focus-visible {
    scroll-margin-top: 60px;
  }
}
.heading {
  padding-block: 9px;
}
details {
  border-top: 1px solid #d9e2ee;
}
summary {
  padding: 10px 6px;
  cursor: pointer;
  font-weight: 600;
}
summary:hover, details[open] > summary {
  color: #1d5bd6;
  background: #edf4ff;
}
details[open] {
  padding-bottom: 12px;
}
details > label, .pair {
  margin: 9px 4px 0;
}
.pair {
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px 16px;
  align-items: center;
}
.select-row, .range {
  grid-template-columns: 5em minmax(0, 1fr);
  align-items: center;
}
.range {
  grid-template-columns: 5em minmax(0, 1fr) 4.5em;
}
.range span {
  color: #52647c;
  text-align: right;
  font-size: 13px;
}
aside select, aside input[type='text'] {
  padding: 5px 8px;
  min-height: 34px;
}
input[type='checkbox'] {
  width: 18px;
  height: 18px;
}
input[type='range'] {
  width: 100%;
  height: 26px;
}
input[type='color'] {
  width: 42px;
  height: 34px;
  padding: 3px;
}
@media (max-width: 1160px) {
  .workspace {
    grid-template-columns: minmax(0, 1fr);
  }
  aside {
    padding-inline: 0;
    border-left: 0;
    border-top: 1px solid #d9e2ee;
  }
}
@media (max-width: 855px) {
  .pan-hint {
    display: inline;
  }
}
@media (max-width: 620px) {
  h1 {
    font-size: 20px;
  }
  .actions {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    width: 100%;
  }
  button, aside input[type='text'], aside select {
    min-height: 44px;
  }
  input[type='text'], select {
    font-size: 16px;
  }
}
</style>
