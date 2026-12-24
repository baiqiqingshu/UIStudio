import type { FlowchartShapeStyle, FlowchartTheme, FlowchartThemeOverrides } from './types'

const terminal = { width: 24, height: 24 }
export const yunlongSymbolSizes = {
  activity: undefined,
  decision: { width: 32, height: 44 },
  start: terminal,
  end: terminal
}
export const yunlongCaptionGap = 10

const gradients = {
  activity: ['#ffe8d0', '#fff3e6', '#fffefe'],
  decision: ['#97d077', '#b9e0a3', '#dff1d4']
} as const

// Theme consumers get ordinary CSS colors. Only the SVG renderer needs paint servers.
const activity: FlowchartShapeStyle = {
  fill: gradients.activity[1],
  stroke: '#808080',
  textColor: '#333333',
  fontFamily: 'Microsoft YaHei, PingFang SC, Noto Sans CJK SC, Arial, sans-serif',
  fontSize: 14,
  fontWeight: 400,
  lineWidth: 1,
  radius: 3
}
const caption = { ...activity, textColor: '#555555' }

export const yunlongTheme: FlowchartTheme = {
  background: '#ffffff',
  fontFamily: activity.fontFamily,
  fontSize: activity.fontSize,
  activity,
  decision: { ...caption, fill: gradients.decision[1], stroke: '#7f9a70' },
  start: { ...caption, fill: '#4d4d4d', stroke: '#4d4d4d' },
  end: { ...caption, fill: '#67ab9f', stroke: '#b3b3b3', lineWidth: 1.5 },
  region: {
    fill: '#ffe8d0',
    stroke: activity.stroke,
    titleColor: activity.textColor,
    textColor: caption.textColor
  },
  edge: {
    stroke: '#262626',
    textColor: activity.textColor,
    lineWidth: 1,
    dashed: false,
    arrow: true
  }
}

export function createYunlongPaint(theme: FlowchartThemeOverrides, idPrefix: string) {
  const prefix = idPrefix.replace(/[^A-Za-z0-9_-]/g, '') || 'uis-flow'
  const fills = Object.entries(gradients)
    .map(
      ([kind, [from, mid, to]]) =>
        `<linearGradient id="${prefix}-${kind}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${from}"/><stop offset="0.5" stop-color="${mid}"/><stop offset="1" stop-color="${to}"/></linearGradient>`
    )
    .join('')
  const shadow = `<filter id="${prefix}-shadow" x="-10%" y="-10%" width="125%" height="135%" color-interpolation-filters="sRGB"><feDropShadow dx="2" dy="2" stdDeviation="0.25" flood-color="#000000" flood-opacity="0.18"/></filter>`
  return {
    defs: `<defs>${fills}${shadow}</defs>`,
    shadow: ` filter="url(#${prefix}-shadow)"`,
    fill(kind: keyof typeof gradients, resolved: string, local?: string) {
      // Even an explicit choice of the middle stop requests a solid fill.
      return local !== undefined || theme[kind]?.fill !== undefined
        ? resolved
        : `url(#${prefix}-${kind})`
    }
  }
}
