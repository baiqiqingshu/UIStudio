<script setup lang="ts">
import { computed, ref } from 'vue'
import {
  fishboneAppearanceOptions,
  resolveTheme,
  type FishboneAppearance,
  type FishbonePreset,
  type FishboneTheme
} from '@ui-studio/vue-diagrams'

const preset = defineModel<FishbonePreset>('preset', { required: true })
const theme = defineModel<Partial<FishboneTheme>>('theme', { required: true })

const presets: Record<FishbonePreset, string> = {
  industrial: '工艺图纸',
  mono: '黑白',
  print: '黑白印刷',
  ink: '黑白鱼骨',
  report: '质量报告',
  ocean: '海洋',
  classic: '经典',
  forest: '森林',
  sunset: '落日',
  midnight: '午夜'
}
type Pattern = NonNullable<FishboneTheme['backgroundPattern']>
const patterns: Record<Pattern, string> = { plain: '纯色', grid: '网格', dots: '点阵' }
const colors = {
  spineColor: '主线颜色',
  textColor: '正文颜色',
  headBackground: '鱼头底色',
  headTextColor: '鱼头字色'
} as const
const parts: Record<keyof FishboneAppearance, string> = {
  headStyle: '鱼头形状',
  tailStyle: '鱼尾形状',
  spineStyle: '主骨形状',
  boneStyle: '分支形状',
  categoryStyle: '分类标签',
  causeStyle: '原因标记'
}
const shapes: Record<FishboneAppearance[keyof FishboneAppearance], string> = {
  fish: '标准鱼头',
  slim: '细长鱼头',
  shark: '鲨鱼',
  roundfish: '圆头鱼',
  carp: '鲤鱼',
  sunfish: '太阳鱼',
  triangle: '三角形',
  rounded: '圆角矩形',
  label: '标签',
  fork: '叉形',
  fan: '扇形',
  crescent: '月牙',
  chevron: '折角',
  tapered: '渐细',
  vertebrae: '椎节',
  double: '双线',
  line: '单线',
  curved: '弧线',
  jointed: '关节',
  straight: '直线',
  fin: '鱼鳍',
  pill: '胶囊',
  ribbon: '飘带',
  outline: '描边',
  dot: '圆点',
  card: '方框',
  underline: '下划线'
}

// 用合并后的值展示控件，只把用户改过的字段写回宿主。
const current = computed(() => resolveTheme(preset.value, theme.value))
const branchColor = computed(() => current.value.branchColors[0] ?? current.value.spineColor)
const transparent = computed(() => current.value.background === 'transparent')
const lastBackground = ref<string>()
const background = computed(() =>
  transparent.value
    ? (lastBackground.value ?? resolveTheme(preset.value).background)
    : current.value.background
)

const levelMode = computed(() => current.value.colorStrategy === 'level')
const levelPalette = computed(() => current.value.levelColors ?? current.value.branchColors)
const defaultLevelColors = ['#194f89', '#12605e', '#924635', '#635391']

function read(event: Event) {
  return (event.currentTarget as HTMLInputElement | HTMLSelectElement).value
}
function update(patch: Partial<FishboneTheme>) {
  theme.value = { ...theme.value, ...patch }
}
function clear(key: keyof FishboneTheme) {
  const next = { ...theme.value }
  delete next[key]
  theme.value = next
}
function resetStyle() {
  lastBackground.value = undefined
  theme.value = {}
}
function selectPreset(event: Event) {
  preset.value = read(event) as FishbonePreset
  resetStyle()
}
function toggleBackground() {
  if (!transparent.value) {
    lastBackground.value = theme.value.background
    update({ background: 'transparent' })
  } else if (lastBackground.value !== undefined) {
    update({ background: lastBackground.value })
  } else {
    clear('background')
  }
}
function selectStrategy(event: Event) {
  const colorStrategy = read(event) as NonNullable<FishboneTheme['colorStrategy']>
  update(
    colorStrategy === 'level' && !current.value.levelColors
      ? { colorStrategy, levelColors: [...defaultLevelColors] }
      : { colorStrategy }
  )
}
function setLevelColor(index: number, color: string) {
  const levelColors = [...levelPalette.value]
  levelColors[index] = color
  update({ levelColors })
}
function addLevelColor() {
  const colors = levelPalette.value
  update({ levelColors: [...colors, defaultLevelColors[colors.length % 4]!] })
}
function changeWidth(event: Event) {
  const input = event.currentTarget as HTMLInputElement
  // 数字框允许暂时留空、逐位输入；提交时再纠正超出范围的值。
  if (event.type === 'input' && (!input.value || !input.validity.valid)) return
  const width = Number.isFinite(input.valueAsNumber)
    ? Math.max(240, Math.min(960, Math.round(input.valueAsNumber)))
    : (theme.value.headWidth ?? 320)
  input.value = String(width)
  if (width !== theme.value.headWidth) update({ headWidth: width })
}
</script>

<template>
  <section class="style-panel" aria-label="鱼骨图样式">
    <header>
      <h2>样式设置</h2>
      <button type="button" title="恢复当前预设的默认样式" @click="resetStyle">重置样式</button>
    </header>

    <div class="group">
      <label class="row">
        样式预设
        <select :value="preset" @change="selectPreset">
          <option v-for="(name, key) in presets" :key="key" :value="key">{{ name }}</option>
        </select>
      </label>
      <div class="pair">
        <label>
          背景颜色
          <input
            type="color"
            :value="background"
            :disabled="transparent"
            @input="update({ background: read($event) })"
          />
        </label>
        <label>
          透明背景
          <input type="checkbox" :checked="transparent" @change="toggleBackground" />
        </label>
        <label>
          底纹
          <select
            :value="current.backgroundPattern"
            @change="update({ backgroundPattern: read($event) as Pattern })"
          >
            <option v-for="(name, key) in patterns" :key="key" :value="key">{{ name }}</option>
          </select>
        </label>
        <label>
          底纹颜色
          <input
            type="color"
            :value="current.patternColor"
            :disabled="current.backgroundPattern === 'plain'"
            @input="update({ patternColor: read($event) })"
          />
        </label>
      </div>
    </div>

    <div class="group">
      <label class="row">
        鱼头宽度
        <select
          :value="theme.headWidth === undefined ? 'auto' : 'manual'"
          @change="read($event) === 'auto' ? clear('headWidth') : update({ headWidth: 320 })"
        >
          <option value="auto">自动适配</option>
          <option value="manual">手动设置</option>
        </select>
      </label>
      <div v-if="theme.headWidth !== undefined" class="width-controls">
        <input
          type="range"
          aria-label="调整鱼头宽度"
          min="240"
          max="960"
          :value="theme.headWidth"
          @input="changeWidth"
        />
        <input
          type="number"
          aria-label="鱼头宽度（像素）"
          min="240"
          max="960"
          :value="theme.headWidth"
          @input="changeWidth"
          @change="changeWidth"
        />
        px
      </div>
      <label class="row">
        字号
        <input
          type="range"
          min="10"
          max="40"
          :value="current.fontSize"
          @input="update({ fontSize: Number(read($event)) })"
        />
        <span>{{ current.fontSize }} px</span>
      </label>
      <label class="row">
        线宽
        <input
          type="range"
          min="0.1"
          max="12"
          step="0.1"
          :value="current.lineWidth"
          @input="update({ lineWidth: Number(read($event)) })"
        />
        <span>{{ current.lineWidth }} px</span>
      </label>
    </div>

    <div class="group">
      <div class="pair">
        <label v-for="(name, key) in colors" :key="key">
          {{ name }}
          <input type="color" :value="current[key]" @input="update({ [key]: read($event) })" />
        </label>
      </div>
      <label class="row">
        色彩策略
        <select :value="levelMode ? 'level' : 'branch'" @change="selectStrategy">
          <option value="branch">按分支</option>
          <option value="level">按层级</option>
        </select>
      </label>
      <template v-if="levelMode">
        <div class="pair">
          <label v-for="(color, index) in levelPalette" :key="index">
            第 {{ index + 1 }} 层
            <input type="color" :value="color" @input="setLevelColor(index, read($event))" />
          </label>
        </div>
        <div class="branches">
          <button type="button" :disabled="levelPalette.length >= 12" @click="addLevelColor">
            添加层级
          </button>
          <button
            type="button"
            :disabled="levelPalette.length <= 1"
            @click="update({ levelColors: levelPalette.slice(0, -1) })"
          >
            删除末层
          </button>
        </div>
      </template>
      <div v-else class="branches">
        <label>
          统一分支颜色
          <input
            type="color"
            :value="branchColor"
            @input="update({ branchColors: [read($event)] })"
          />
        </label>
        <button
          v-if="current.branchColors.length > 1"
          type="button"
          @click="update({ branchColors: [branchColor] })"
        >
          全部用此色
        </button>
        <button v-else-if="theme.branchColors" type="button" @click="clear('branchColors')">
          恢复分支配色
        </button>
      </div>
    </div>

    <details>
      <summary>高级外观</summary>
      <div class="pair">
        <label v-for="(name, key) in parts" :key="key">
          {{ name }}
          <select :value="current[key]" @change="update({ [key]: read($event) })">
            <option v-for="shape in fishboneAppearanceOptions[key]" :key="shape" :value="shape">
              {{ shapes[shape] }}
            </option>
          </select>
        </label>
      </div>
    </details>
  </section>
</template>

<style scoped>
.style-panel,
.style-panel * {
  box-sizing: border-box;
}
.style-panel {
  min-width: 0;
  color: #293646;
  background: #fff;
  border: 1px solid #d5dee5;
  border-radius: 8px;
  font: 14px/1.5 'DM Sans', 'Microsoft YaHei', 'PingFang SC', sans-serif;
  font-variant-numeric: tabular-nums;
  accent-color: #138b7c;
}
header,
label,
.branches,
.width-controls {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  min-width: 0;
}
header {
  padding: 10px 16px;
}
h2 {
  margin: 0;
  font-size: 16px;
  font-weight: 600;
}
.group,
details {
  border-top: 1px solid #e2e8ed;
  padding: 14px 16px;
}
.group,
.pair {
  display: grid;
  gap: 10px 20px;
}
.pair {
  grid-template-columns: repeat(2, minmax(0, 1fr));
}
.row {
  display: grid;
  grid-template-columns: 5em minmax(0, 1fr) auto;
}
.row select {
  grid-column: 2 / -1;
}
.row span {
  min-width: 4em;
  text-align: right;
  color: #495d6f;
}
button,
input,
select {
  min-width: 0;
  margin: 0;
  font: inherit;
  color: inherit;
  cursor: pointer;
}
input:not([type='checkbox']),
select {
  height: 34px;
}
select,
input[type='number'],
input[type='color'] {
  background: #fff;
  border: 1px solid #c7d2db;
  border-radius: 5px;
  padding: 0 6px;
}
select {
  flex: 1;
}
input[type='checkbox'] {
  width: 18px;
  height: 18px;
}
input[type='range'] {
  flex: 1;
  width: 100%;
}
input[type='number'] {
  width: 5em;
  cursor: text;
}
input[type='color'] {
  width: 44px;
  padding: 3px;
}
input[type='color']::-webkit-color-swatch-wrapper {
  padding: 0;
}
input[type='color']::-webkit-color-swatch {
  border-radius: 2px;
  border: 1px solid #29364626;
}
input:disabled {
  cursor: not-allowed;
  opacity: 0.45;
}
button {
  padding: 6px 0;
  border: 0;
  background: none;
  color: #087466;
  font-size: 13px;
  font-weight: 600;
}
button:hover:not(:disabled) {
  text-decoration: underline;
}
button:disabled {
  cursor: not-allowed;
  opacity: 0.45;
}
details {
  padding-block: 0;
}
summary {
  padding-block: 14px;
  cursor: pointer;
  font-weight: 600;
}
details .pair {
  padding-bottom: 16px;
}
details label {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 4px;
}
:focus-visible {
  outline: 2px solid #138b7c;
  outline-offset: 3px;
}
</style>
