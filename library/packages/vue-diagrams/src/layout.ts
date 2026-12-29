import { validateTree } from './tree'
import { resolveTheme } from './themes'
import { bonePoint, fishHeadMetrics } from './appearance'
import type { FishboneNode, FishboneTheme, FishbonePreset, ResolvedFishboneTheme } from './types'
export interface DiagramNodeRef {
  path: number[]
  role: 'head' | 'category' | 'cause'
  level: number
}
export interface DiagramLine {
  kind: 'spine' | 'bone' | 'cause' | 'connector'
  x1: number
  y1: number
  x2: number
  y2: number
  color: string
  width: number
  opacity?: number
  node?: DiagramNodeRef
}
export interface DiagramLabel {
  x: number
  y: number
  lines: string[]
  color: string
  size: number
  weight: number
  anchor: 'start' | 'middle'
  node?: DiagramNodeRef
}
export interface DiagramBox {
  kind: 'head' | 'category' | 'cause'
  direction?: number
  x: number
  y: number
  width: number
  height: number
  fill: string
  stroke: string
  radius: number
  node?: DiagramNodeRef
}
export interface DiagramLayout {
  width: number
  height: number
  lines: DiagramLine[]
  labels: DiagramLabel[]
  boxes: DiagramBox[]
  theme: ResolvedFishboneTheme
}
export function textWidth(value: string, size: number): number {
  return Array.from(value).reduce((width, char) => {
    const factor = /[MW@%]/.test(char)
      ? 1
      : /[A-Z]/.test(char)
        ? 0.78
        : /[\u0000-\u00ff]/.test(char)
          ? 0.65
          : 1.05
    return width + factor * size
  }, 0)
}
export function wrapLabel(value: string, maxWidth: number, size: number): string[] {
  const lines: string[] = []
  let line = ''
  for (const char of value) {
    if (char === '\n' || (line && textWidth(line + char, size) > maxWidth)) {
      lines.push(line)
      line = char === '\n' ? '' : char
    } else line += char
  }
  lines.push(line)
  return lines
}
interface Row {
  node: FishboneNode
  depth: number
  parent: number
  path: number[]
  text: string[]
  offset: number
}
export function layoutFishbone(
  data: FishboneNode,
  preset: FishbonePreset = 'ocean',
  custom: Partial<FishboneTheme> = {}
): DiagramLayout {
  validateTree(data)
  const theme = resolveTheme(preset, custom)
  const { fontSize: size } = theme
  const leading = size * 1.4
  const categories = (data.children ?? []).map((node, index) => {
    const rows: Row[] = []
    let offset = 0,
      maxDepth = 0
    const visit = (child: FishboneNode, depth: number, parent: number, path: number[]) => {
      const text = wrapLabel(child.label, 210, size),
        rowIndex = rows.length
      rows.push({ node: child, depth, parent, path, text, offset })
      offset += text.length * leading + 20
      maxDepth = Math.max(maxDepth, depth)
      child.children?.forEach((item, index) => visit(item, depth + 1, rowIndex, [...path, index]))
    }
    node.children?.forEach((child, index) => visit(child, 0, -1, [index]))
    return { node, index, rows, span: Math.max(145, offset + 60), width: 400 + maxDepth * 20 }
  })
  const topSpan = Math.max(145, ...categories.filter((c) => c.index % 2 === 0).map((c) => c.span))
  const bottomSpan = Math.max(
    145,
    ...categories.filter((c) => c.index % 2 === 1).map((c) => c.span)
  )
  const titleSize = size + 1
  const titleSpace = Math.max(
    78,
    ...categories.map((c) => wrapLabel(c.node.label, 230, titleSize).length * titleSize * 1.4 + 48)
  )
  const headSize = size + 3
  const headLabelWidth = Math.max(
    ...data.label.split('\n').map((text) => textWidth(text, headSize))
  )
  const headMetrics = fishHeadMetrics(theme.headStyle, theme.headWidth, headLabelWidth)
  const headText = wrapLabel(data.label, headMetrics.textWidth, headSize)
  const headHeight = Math.max(
    headMetrics.minHeight,
    (headText.length * headSize * 1.4 + 12) / headMetrics.textHeightRatio
  )
  const spineY = Math.max(titleSpace + topSpan, headHeight / 2 + 20)
  const height = Math.max(spineY + bottomSpan + titleSpace, spineY + headHeight / 2 + 20)
  const lanes: number[] = []
  for (let i = 0; i < Math.ceil(categories.length / 2); i++)
    lanes.push(Math.max(categories[i * 2]?.width ?? 0, categories[i * 2 + 1]?.width ?? 0))
  const width = Math.max(850, lanes.reduce((sum, item) => sum + item, 0) + headMetrics.width + 130)
  const headX = width - headMetrics.width - 16
  const causeWidth = theme.lineWidth * 0.65
  const palette = theme.levelColors ?? theme.branchColors
  const accent = (node: FishboneNode, level: number) =>
    node.color ??
    (theme.colorStrategy === 'level' ? palette[(level - 1) % palette.length] : undefined)
  const lines: DiagramLine[] = [],
    labels: DiagramLabel[] = [],
    boxes: DiagramBox[] = []
  const line = (
    x1: number,
    y1: number,
    x2: number,
    y2: number,
    color: string,
    thickness: number,
    kind: DiagramLine['kind'] = 'connector',
    node?: DiagramNodeRef
  ) => lines.push({ x1, y1, x2, y2, color, width: thickness, opacity: 1, kind, node })
  line(
    74,
    spineY,
    headX + headMetrics.width * 0.22,
    spineY,
    theme.spineColor,
    theme.lineWidth + 1,
    'spine'
  )
  for (const category of categories) {
    const lane = Math.floor(category.index / 2)
    const start = 100 + lanes.slice(0, lane).reduce((sum, item) => sum + item, 0),
      laneWidth = lanes[lane]!
    const direction = category.index % 2 === 0 ? -1 : 1,
      span = direction === -1 ? topSpan : bottomSpan
    const anchorX = start + laneWidth - 18,
      tipX = anchorX - 135,
      tipY = spineY + direction * span
    const branchColor = theme.branchColors[category.index % theme.branchColors.length]!
    const color = accent(category.node, 2) ?? branchColor
    const categoryRef: DiagramNodeRef = { path: [category.index], role: 'category', level: 2 }
    line(anchorX, spineY, tipX, tipY, color, theme.lineWidth, 'bone', categoryRef)
    const title = wrapLabel(category.node.label, 230, titleSize),
      titleHeight = title.length * titleSize * 1.4 + 32
    const boxY = direction === -1 ? tipY - titleHeight - 8 : tipY + 8
    const boxWidth = Math.max(110, Math.min(294, textWidth(category.node.label, titleSize) + 64))
    boxes.push({
      kind: 'category',
      direction,
      x: tipX - boxWidth / 2,
      y: boxY,
      width: boxWidth,
      height: titleHeight,
      fill: theme.background,
      stroke: color,
      radius: theme.nodeRadius,
      node: categoryRef
    })
    labels.push({
      x: tipX,
      y: boxY + titleSize + 16 + (theme.categoryStyle === 'fin' ? direction * 6 : 0),
      lines: title,
      color,
      size: titleSize,
      weight: 600,
      anchor: 'middle',
      node: categoryRef
    })
    const regionTop = direction === -1 ? tipY + 26 : spineY + 30
    const positions = category.rows.map((row) => ({
      x: start + row.depth * 20,
      y: regionTop + row.offset
    }))
    category.rows.forEach((row, rowIndex) => {
      const pos = positions[rowIndex]!,
        y = pos.y + row.text.length * leading + 3
      const level = row.path.length + 2
      const rowColor = accent(row.node, level)
      const color = rowColor ?? branchColor
      const causeRef: DiagramNodeRef = {
        path: [category.index, ...row.path],
        role: 'cause',
        level
      }
      labels.push({
        x: pos.x + 5,
        y: pos.y + size,
        lines: row.text,
        color: rowColor ?? (row.depth === 0 ? theme.textColor : theme.mutedColor),
        size,
        weight: 500,
        anchor: 'start',
        node: causeRef
      })
      if (row.parent === -1) {
        const rib = bonePoint(
          anchorX,
          spineY,
          tipX,
          tipY,
          Math.abs(y - spineY) / span,
          theme.boneStyle
        )
        const labelWidth = Math.max(...row.text.map((t) => textWidth(t, size)))
        if (theme.causeStyle === 'card')
          boxes.push({
            kind: 'cause',
            x: pos.x - 2,
            y: pos.y - 6,
            width: labelWidth + 18,
            height: row.text.length * leading + 12,
            fill: theme.background,
            stroke: color,
            radius: Math.min(theme.nodeRadius, 8),
            node: causeRef
          })
        line(
          theme.causeStyle === 'card' ? pos.x + labelWidth + 16 : pos.x,
          y,
          rib.x,
          y,
          color,
          causeWidth,
          'cause',
          causeRef
        )
      } else {
        const parent = positions[row.parent]!,
          parentRow = category.rows[row.parent]!
        const parentY = parent.y + parentRow.text.length * leading + 3,
          connectorX = pos.x - 10
        line(connectorX, parentY, connectorX, y, color, causeWidth, 'connector', causeRef)
        line(
          connectorX,
          y,
          pos.x + Math.max(...row.text.map((t) => textWidth(t, size))) + 8,
          y,
          color,
          causeWidth,
          'connector',
          causeRef
        )
      }
    })
  }
  const rootColor = accent(data, 1)
  const headStroke = ['rounded', 'label'].includes(theme.headStyle)
    ? theme.spineColor
    : theme.headTextColor
  boxes.push({
    kind: 'head',
    x: headX,
    y: spineY - headHeight / 2,
    width: headMetrics.width,
    height: headHeight,
    fill: theme.headBackground,
    stroke: rootColor ?? headStroke,
    radius: theme.headStyle === 'label' ? theme.nodeRadius : theme.nodeRadius + 4,
    node: { path: [], role: 'head', level: 1 }
  })
  labels.push({
    x: headX + headMetrics.width * headMetrics.textCenter,
    y:
      spineY +
      headHeight * (headMetrics.textY - 0.5) -
      (headText.length - 1) * headSize * 0.7 +
      headSize * 0.3,
    lines: headText,
    color: rootColor ?? theme.headTextColor,
    size: headSize,
    weight: 600,
    anchor: 'middle',
    node: { path: [], role: 'head', level: 1 }
  })
  return { width, height, lines, labels, boxes, theme }
}
