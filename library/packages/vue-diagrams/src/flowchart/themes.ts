import { fishboneThemes } from '../themes'
import { yunlongTheme } from './yunlong'
import type {
  FlowchartNode,
  FlowchartNodeType,
  FlowchartPreset,
  FlowchartTheme,
  FlowchartThemeOverrides,
  FlowchartShapeStyle,
  FlowchartLayoutOptions
} from './types'

export const defaultFlowchartPreset: FlowchartPreset = 'yunlong'
type PalettePreset = Exclude<FlowchartPreset, 'yunlong' | 'mono'>

const shape = (
  fill: string,
  stroke: string,
  textColor: string,
  fontFamily: string
): FlowchartShapeStyle => ({
  fill,
  stroke,
  textColor,
  fontFamily,
  fontSize: 15,
  fontWeight: 500,
  lineWidth: 1.5,
  radius: 10
})

// Activity and decision (fill, stroke, text), then region (fill, text).
const palettes = {
  ocean: ['#f0f9f7', '#a3d5cb', '#246f65', '#fff7e6', '#e3bd72', '#886225', '#f1f5fa', '#94a3b8'],
  classic: ['#ffffff', '#a1a1aa', '#3f3f46', '#f4f4f5', '#71717a', '#3f3f46', '#fafafa', '#71717a'],
  forest: ['#f1f7ed', '#a6c292', '#49683d', '#faf6df', '#c4b174', '#756435', '#f5f9f0', '#89a38a'],
  sunset: ['#fff1e9', '#e9b7a0', '#99634e', '#fff5d9', '#e8c581', '#9c7937', '#fff8f3', '#b99c94'],
  midnight: ['#263d46', '#54857e', '#d7f7ed', '#4a402c', '#ae9667', '#ffe9b1', '#202c3a', '#94a3b8']
} as const satisfies Record<PalettePreset, readonly string[]>

const paletteThemes = Object.fromEntries(
  (Object.keys(palettes) as PalettePreset[]).map((key) => {
    const source = fishboneThemes[key]
    const p = palettes[key]
    const dark = key === 'midnight'
    return [
      key,
      {
        background: source.background,
        fontFamily: source.fontFamily,
        fontSize: 15,
        activity: shape(p[0], p[1], p[2], source.fontFamily),
        decision: shape(p[3], p[4], p[5], source.fontFamily),
        start: shape(
          dark ? '#1c6f61' : '#148b78',
          dark ? '#6cc9ad' : '#148b78',
          source.textColor,
          source.fontFamily
        ),
        end: shape(
          dark ? '#8393a8' : '#526477',
          dark ? '#8393a8' : '#526477',
          source.textColor,
          source.fontFamily
        ),
        region: {
          fill: p[6],
          stroke: dark ? '#42546b' : '#dfe8ed',
          titleColor: source.textColor,
          textColor: p[7]
        },
        edge: {
          stroke: dark ? '#9eb5c9' : '#8a9eaf',
          textColor: dark ? '#ccdce9' : '#677d90',
          lineWidth: 1.6,
          dashed: false,
          arrow: true
        }
      } satisfies FlowchartTheme
    ]
  })
) as Record<PalettePreset, FlowchartTheme>

const monoActivity: FlowchartShapeStyle = {
  ...shape('#ffffff', '#2d3142', '#2d3142', '"Microsoft YaHei", sans-serif'),
  fontSize: 14,
  lineWidth: 1.2,
  radius: 6
}

const monoTheme: FlowchartTheme = {
  background: '#ffffff',
  fontFamily: monoActivity.fontFamily,
  fontSize: monoActivity.fontSize,
  activity: monoActivity,
  decision: { ...monoActivity, fill: '#f0f2f5' },
  start: { ...monoActivity, fill: '#2d3142' },
  end: { ...monoActivity, fill: '#2d3142' },
  region: {
    fill: '#f0f2f5',
    stroke: '#8a94a6',
    titleColor: '#2d3142',
    textColor: '#4f5d75'
  },
  edge: {
    stroke: '#4f5d75',
    textColor: '#4f5d75',
    lineWidth: 1.2,
    dashed: false,
    arrow: true
  }
}

export const flowchartThemes: Record<FlowchartPreset, FlowchartTheme> = {
  yunlong: yunlongTheme,
  mono: monoTheme,
  ...paletteThemes
}

export function validateStyle(style: unknown, kind: 'shape' | 'region' | 'edge'): void {
  if (!style || typeof style !== 'object' || Array.isArray(style)) throw new Error('样式必须为对象')
  const strings =
    kind === 'shape'
      ? ['fill', 'stroke', 'textColor', 'fontFamily']
      : kind === 'region'
        ? ['fill', 'stroke', 'titleColor', 'textColor']
        : ['stroke', 'textColor']
  const ranges: Record<string, [number, number]> =
    kind === 'shape'
      ? { fontSize: [10, 32], fontWeight: [100, 900], lineWidth: [0.5, 8], radius: [0, 40] }
      : kind === 'edge'
        ? { lineWidth: [0.5, 8] }
        : {}
  for (const [key, value] of Object.entries(style)) {
    if (value === undefined) continue
    if (strings.includes(key)) {
      if (typeof value !== 'string' || !value.trim() || value.length > 200)
        throw new Error(`${key} 必须是长度不超过 200 的非空字符串`)
    } else if (key in ranges) {
      const [min, max] = ranges[key]!
      if (typeof value !== 'number' || !Number.isFinite(value) || value < min || value > max)
        throw new Error(`${key} 必须在 ${min}–${max} 之间`)
    } else if (kind === 'edge' && ['dashed', 'arrow'].includes(key)) {
      if (typeof value !== 'boolean') throw new Error(`${key} 必须为布尔值`)
    } else throw new Error(`未知样式字段：${key}`)
  }
}
export function resolveFlowchartTheme(
  preset: FlowchartPreset = defaultFlowchartPreset,
  overrides: FlowchartThemeOverrides = {}
): FlowchartTheme {
  const base = flowchartThemes[preset]
  if (!base) throw new Error(`未知流程图主题：${preset}`)
  if (!overrides || typeof overrides !== 'object' || Array.isArray(overrides))
    throw new Error('theme 必须为对象')
  const theme = structuredCopy(base)
  for (const [key, value] of Object.entries(overrides)) {
    if (value === undefined) continue
    if (['activity', 'decision', 'start', 'end', 'region', 'edge'].includes(key)) {
      validateStyle(value, key === 'region' ? 'region' : key === 'edge' ? 'edge' : 'shape')
      Object.assign(theme[key as 'activity'], clean(value as object))
    } else if (key === 'background' || key === 'fontFamily') {
      if (typeof value !== 'string' || !value.trim() || value.length > 200)
        throw new Error(`${key} 必须为非空字符串`)
      theme[key] = value
    } else if (key === 'fontSize') {
      if (typeof value !== 'number' || !Number.isFinite(value) || value < 10 || value > 32)
        throw new Error('fontSize 必须在 10–32 之间')
      theme.fontSize = value
    } else throw new Error(`未知主题字段：${key}`)
  }
  for (const kind of ['activity', 'decision', 'start', 'end'] as const) {
    theme[kind].fontFamily = overrides[kind]?.fontFamily ?? theme.fontFamily
    theme[kind].fontSize = overrides[kind]?.fontSize ?? theme.fontSize
  }
  return theme
}
function clean(value: object) {
  return Object.fromEntries(Object.entries(value).filter(([, item]) => item !== undefined))
}
export function mergeStyle<T extends object>(base: T, overrides?: Partial<T>): T {
  return overrides ? { ...base, ...clean(overrides) } : { ...base }
}

function pillTextColor(fill: string): string {
  const color = fill.trim().toLowerCase()
  const hex = /^#([\da-f]{3,4}|[\da-f]{6}|[\da-f]{8})$/.exec(color)?.[1]
  const rgb = hex
    ? (hex.length <= 4 ? hex.replace(/./g, '$&$&') : hex)
        .match(/../g)!
        .map((channel) => parseInt(channel, 16))
    : /^rgba?\(/.test(color)
      ? color.match(/[\d.]+%?/g)?.map((v) => parseFloat(v) * (v.endsWith('%') ? 2.55 : 1))
      : undefined
  if (!rgb || rgb.length < 3) return color === 'black' ? '#ffffff' : '#2d3142'
  const brightness = rgb[0]! * 0.299 + rgb[1]! * 0.587 + rgb[2]! * 0.114
  return brightness < 128 ? '#ffffff' : '#2d3142'
}

export function resolveNodeStyle(
  node: FlowchartNode,
  theme: FlowchartTheme,
  overrides: FlowchartThemeOverrides,
  preset: FlowchartPreset,
  options: FlowchartLayoutOptions
): FlowchartShapeStyle {
  const kind = node.type
  const style = mergeStyle(theme[kind], node.style)
  if (terminalShape(kind, options) !== 'pill') return style

  const customFill = node.style?.fill ?? overrides[kind]?.fill
  const customText = node.style?.textColor ?? overrides[kind]?.textColor
  // Preserve the original palette pill colors without using pale fills for symbols.
  if (kind === 'end' && preset !== 'mono' && preset !== 'yunlong') {
    const dark = preset === 'midnight'
    style.stroke = node.style?.stroke ?? overrides.end?.stroke ?? (dark ? '#8393a8' : '#b9c6d5')
    if (customFill === undefined) {
      style.fill = dark ? '#38485c' : '#edf1f6'
      style.textColor = customText ?? (dark ? '#dfe7f0' : '#526477')
      return style
    }
  }
  style.textColor = customText ?? pillTextColor(style.fill)
  return style
}
function structuredCopy<T>(value: T): T {
  return JSON.parse(JSON.stringify(value))
}

export const defaultFlowchartOptions: FlowchartLayoutOptions = {
  showTitle: false,
  maxNodesPerColumn: 5,
  nodeWidth: 220,
  maxNodeWidth: 360,
  maxNodeHeight: 320,
  columnGap: 64,
  rowGap: 54,
  regionGap: 56,
  regionHeaderAlign: 'left',
  padding: 40,
  optimizeAlignment: true,
  balanceRegions: true,
  terminalPlacement: 'aligned',
  startShape: 'dot',
  endShape: 'ring',
  edgeCrossing: 'bridge'
}
export function terminalShape(kind: FlowchartNodeType, options: FlowchartLayoutOptions) {
  if (kind === 'start') return options.startShape
  if (kind === 'end') return options.endShape
  return undefined
}
export function resolveFlowchartOptions(
  overrides: Partial<FlowchartLayoutOptions> = {}
): FlowchartLayoutOptions {
  if (!overrides || typeof overrides !== 'object' || Array.isArray(overrides))
    throw new Error('布局参数必须为对象')
  const options = { ...defaultFlowchartOptions, ...clean(overrides) }
  const ranges = {
    maxNodesPerColumn: [1, 20],
    nodeWidth: [160, 360],
    maxNodeWidth: [120, 600],
    maxNodeHeight: [64, 600],
    columnGap: [48, 200],
    rowGap: [48, 200],
    regionGap: [48, 200],
    padding: [32, 120]
  }
  for (const [key, value] of Object.entries(options)) {
    if (key in ranges) {
      const [min, max] = ranges[key as keyof typeof ranges]!
      if (
        typeof value !== 'number' ||
        !Number.isFinite(value) ||
        value < min! ||
        value > max! ||
        !Number.isInteger(value)
      )
        throw new Error(`${key} 必须是 ${min}–${max} 的整数`)
    } else if (['showTitle', 'optimizeAlignment', 'balanceRegions'].includes(key)) {
      if (typeof value !== 'boolean') throw new Error(`${key} 必须为布尔值`)
    } else if (key === 'regionHeaderAlign') {
      if (value !== 'left' && value !== 'center' && value !== 'right')
        throw new Error('regionHeaderAlign 必须为 left / center / right')
    } else if (key === 'edgeCrossing') {
      if (value !== 'bridge' && value !== 'plain')
        throw new Error('edgeCrossing 必须为 bridge / plain')
    } else if (key === 'startShape' || key === 'endShape') {
      if (value !== 'dot' && value !== 'ring' && value !== 'pill')
        throw new Error(`${key} 必须为 dot / ring / pill`)
    } else if (key === 'terminalPlacement') {
      if (!['aligned', 'left', 'auto'].includes(String(value)))
        throw new Error('terminalPlacement 必须为 aligned / left / auto')
    } else throw new Error(`未知布局参数：${key}`)
  }
  return options
}
