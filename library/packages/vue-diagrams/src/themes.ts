import type {
  FishboneAppearance,
  FishbonePreset,
  FishboneTheme,
  ResolvedFishboneTheme
} from './types'
import { fishboneAppearanceOptions, HEAD_WIDTH_LIMITS } from './appearance'

function definePreset(theme: FishboneTheme & FishboneAppearance): ResolvedFishboneTheme {
  return { ...theme, backgroundPattern: 'plain', patternColor: theme.spineColor }
}

export const fishboneThemes: Record<FishbonePreset, ResolvedFishboneTheme> = {
  ocean: definePreset({
    headStyle: 'fish',
    tailStyle: 'fork',
    spineStyle: 'tapered',
    boneStyle: 'curved',
    categoryStyle: 'fin',
    causeStyle: 'dot',
    background: '#ffffff',
    spineColor: '#334155',
    branchColors: ['#176f67'],
    textColor: '#334155',
    mutedColor: '#475569',
    headBackground: '#edf6f5',
    headTextColor: '#246f65',
    fontFamily: 'Inter, "Microsoft YaHei", "PingFang SC", sans-serif',
    fontSize: 14,
    lineWidth: 2,
    nodeRadius: 10
  }),
  mono: definePreset({
    headStyle: 'rounded',
    tailStyle: 'chevron',
    spineStyle: 'line',
    boneStyle: 'straight',
    categoryStyle: 'outline',
    causeStyle: 'underline',
    background: '#ffffff',
    spineColor: '#2d3142',
    branchColors: ['#2d3142', '#4f5d75', '#8a94a6', '#5a6580', '#b8bfca'],
    textColor: '#2d3142',
    mutedColor: '#4f5d75',
    headBackground: '#ffffff',
    headTextColor: '#2d3142',
    fontFamily: '"Microsoft YaHei", sans-serif',
    fontSize: 14,
    lineWidth: 1.2,
    nodeRadius: 6
  }),
  classic: definePreset({
    headStyle: 'rounded',
    tailStyle: 'chevron',
    spineStyle: 'line',
    boneStyle: 'straight',
    categoryStyle: 'outline',
    causeStyle: 'underline',
    background: '#ffffff',
    spineColor: '#27272a',
    branchColors: ['#3f3f46'],
    textColor: '#27272a',
    mutedColor: '#52525b',
    headBackground: '#f4f4f5',
    headTextColor: '#27272a',
    fontFamily: '"Microsoft YaHei", sans-serif',
    fontSize: 14,
    lineWidth: 2,
    nodeRadius: 3
  }),
  forest: definePreset({
    headStyle: 'fish',
    tailStyle: 'fan',
    spineStyle: 'double',
    boneStyle: 'curved',
    categoryStyle: 'pill',
    causeStyle: 'dot',
    background: '#f8fcf7',
    spineColor: '#365b3c',
    branchColors: ['#356642'],
    textColor: '#34533b',
    mutedColor: '#47604a',
    headBackground: '#eaf2e6',
    headTextColor: '#49683d',
    fontFamily: '"Microsoft YaHei", sans-serif',
    fontSize: 14,
    lineWidth: 2.5,
    nodeRadius: 12
  }),
  sunset: definePreset({
    headStyle: 'fish',
    tailStyle: 'crescent',
    spineStyle: 'tapered',
    boneStyle: 'tapered',
    categoryStyle: 'ribbon',
    causeStyle: 'card',
    background: '#fffbf7',
    spineColor: '#854b43',
    branchColors: ['#924635'],
    textColor: '#704f4a',
    mutedColor: '#76564e',
    headBackground: '#fbe9df',
    headTextColor: '#99634e',
    fontFamily: '"Microsoft YaHei", sans-serif',
    fontSize: 14,
    lineWidth: 2,
    nodeRadius: 18
  }),
  midnight: definePreset({
    headStyle: 'shark',
    tailStyle: 'fork',
    spineStyle: 'vertebrae',
    boneStyle: 'jointed',
    categoryStyle: 'fin',
    causeStyle: 'card',
    background: '#18212e',
    spineColor: '#cbd5e1',
    branchColors: ['#9ddadc'],
    textColor: '#e2e8f0',
    mutedColor: '#cbd5e1',
    headBackground: '#26384a',
    headTextColor: '#b4d8d3',
    fontFamily: '"Microsoft YaHei", sans-serif',
    fontSize: 14,
    lineWidth: 2,
    nodeRadius: 10
  }),
  industrial: definePreset({
    headStyle: 'label',
    tailStyle: 'chevron',
    spineStyle: 'double',
    boneStyle: 'straight',
    categoryStyle: 'outline',
    causeStyle: 'dot',
    background: '#f7faff',
    spineColor: '#163f71',
    branchColors: ['#194f89'],
    textColor: '#173653',
    mutedColor: '#28496b',
    headBackground: '#e6f0fd',
    headTextColor: '#163f71',
    fontFamily: '"Microsoft YaHei", sans-serif',
    fontSize: 17,
    lineWidth: 2,
    nodeRadius: 0
  }),
  print: definePreset({
    headStyle: 'label',
    tailStyle: 'chevron',
    spineStyle: 'line',
    boneStyle: 'straight',
    categoryStyle: 'outline',
    causeStyle: 'underline',
    background: '#ffffff',
    spineColor: '#000000',
    branchColors: ['#000000'],
    textColor: '#000000',
    mutedColor: '#000000',
    headBackground: '#ffffff',
    headTextColor: '#000000',
    fontFamily: '"Microsoft YaHei", sans-serif',
    fontSize: 16,
    lineWidth: 1.6,
    nodeRadius: 2
  }),
  ink: definePreset({
    headStyle: 'fish',
    tailStyle: 'fan',
    spineStyle: 'tapered',
    boneStyle: 'tapered',
    categoryStyle: 'fin',
    causeStyle: 'dot',
    background: '#ffffff',
    spineColor: '#000000',
    branchColors: ['#000000'],
    textColor: '#000000',
    mutedColor: '#000000',
    headBackground: '#ffffff',
    headTextColor: '#000000',
    fontFamily: '"Microsoft YaHei", sans-serif',
    fontSize: 17,
    lineWidth: 2.1,
    nodeRadius: 2
  }),
  report: definePreset({
    headStyle: 'rounded',
    tailStyle: 'chevron',
    spineStyle: 'line',
    boneStyle: 'straight',
    categoryStyle: 'pill',
    causeStyle: 'card',
    background: '#ffffff',
    spineColor: '#124f52',
    branchColors: ['#12605e'],
    textColor: '#193d40',
    mutedColor: '#36585a',
    headBackground: '#e9f5f3',
    headTextColor: '#124f52',
    fontFamily: '"Microsoft YaHei", sans-serif',
    fontSize: 16,
    lineWidth: 2,
    nodeRadius: 12
  })
}

// SVG paint servers can reference other documents; theme colors must be local.
export function isColor(value: unknown) {
  return typeof value === 'string' && value.trim() !== '' && !/url\s*\(/i.test(value)
}

export function resolveTheme(
  preset: FishbonePreset = 'ocean',
  custom: Partial<FishboneTheme> = {}
): ResolvedFishboneTheme {
  if (typeof preset !== 'string' || !Object.prototype.hasOwnProperty.call(fishboneThemes, preset))
    throw new Error(`未知样式：${String(preset)}`)
  if (!custom || typeof custom !== 'object' || Array.isArray(custom))
    throw new Error('theme 必须为对象')
  const base = fishboneThemes[preset]
  const overrides = Object.fromEntries(
    Object.entries(custom).filter(([, value]) => value !== undefined)
  ) as Partial<FishboneTheme>
  const theme = { ...base, ...overrides }
  if (overrides.patternColor === undefined) theme.patternColor = theme.spineColor
  if (!Array.isArray(theme.branchColors) || !theme.branchColors.length)
    throw new Error('branchColors 至少需要一种颜色')
  theme.branchColors = [...theme.branchColors]
  if (!theme.branchColors.every(isColor)) throw new Error('branchColors 包含无效颜色')
  if (theme.colorStrategy !== undefined && !['branch', 'level'].includes(theme.colorStrategy))
    throw new Error('colorStrategy 必须为 branch / level')
  if (theme.levelColors !== undefined) {
    if (!Array.isArray(theme.levelColors) || !theme.levelColors.length)
      throw new Error('levelColors 至少需要一种颜色')
    theme.levelColors = [...theme.levelColors]
    if (!theme.levelColors.every(isColor)) throw new Error('levelColors 包含无效颜色')
  }
  for (const key of Object.keys(
    fishboneAppearanceOptions
  ) as (keyof typeof fishboneAppearanceOptions)[]) {
    if (!(fishboneAppearanceOptions[key] as readonly unknown[]).includes(theme[key]))
      throw new Error(`${key} 不支持样式：${String(theme[key])}`)
  }
  if (!['plain', 'grid', 'dots'].includes(theme.backgroundPattern))
    throw new Error('backgroundPattern 必须为 plain / grid / dots')
  for (const key of [
    'background',
    'spineColor',
    'patternColor',
    'textColor',
    'mutedColor',
    'headBackground',
    'headTextColor'
  ] as const) {
    if (!isColor(theme[key])) throw new Error(`${key} 必须是非空的本地颜色字符串`)
  }
  if (typeof theme.fontFamily !== 'string' || !theme.fontFamily.trim())
    throw new Error('fontFamily 必须是非空字符串')
  const { headWidth } = theme
  const { min, max } = HEAD_WIDTH_LIMITS
  if (
    headWidth !== undefined &&
    (!Number.isFinite(headWidth) || headWidth < min || headWidth > max)
  )
    throw new Error(`headWidth 必须是 ${min}–${max} 之间的有限数值`)
  for (const key of ['fontSize', 'lineWidth', 'nodeRadius'] as const) {
    if (!Number.isFinite(theme[key]) || theme[key] < (key === 'nodeRadius' ? 0 : 0.1))
      throw new Error(`${key} 必须是有效正数`)
  }
  if (theme.fontSize > 40 || theme.lineWidth > 12 || theme.nodeRadius > 40)
    throw new Error('字体最大为 40，线宽最大为 12，圆角最大为 40')
  return theme
}
