import { escapeXml } from '../svg'
import { wrapLabel } from './text'
import { crossingPaths } from './crossings'
import { layoutFlowchart, regionTextMetrics } from './layout'
import { defaultFlowchartPreset } from './themes'
import { createYunlongPaint, yunlongCaptionGap } from './yunlong'
import type {
  FlowchartBox,
  FlowchartData,
  FlowchartPreset,
  FlowchartThemeOverrides,
  FlowchartLayoutOptions,
  FlowchartPlacedNode,
  FlowchartPlacedEdge
} from './types'

function spans(lines: string[], x: number, step: number): string {
  return lines
    .map((line, i) => `<tspan x="${x}" dy="${i ? step : 0}">${escapeXml(line)}</tspan>`)
    .join('')
}
function nodeSvg(placed: FlowchartPlacedNode, paint?: ReturnType<typeof createYunlongPaint>): string {
  const { style, node, lines, symbol } = placed
  const { x, y, width, height } = symbol ?? placed
  const cx = x + width / 2,
    cy = y + height / 2
  const kind = node.type
  const terminal = kind === 'start' || kind === 'end'
  const fill = paint && !terminal ? paint.fill(kind, style.fill, node.style?.fill) : style.fill
  const stroke = `stroke="${escapeXml(style.stroke)}" stroke-width="${style.lineWidth}"`
  const attributes = `fill="${escapeXml(fill)}" ${stroke}${paint && !terminal ? paint.shadow : ''}`
  let geometry: string
  if (kind === 'decision')
    geometry = `<polygon points="${cx},${y} ${x + width},${cy} ${cx},${y + height} ${x},${cy}" ${attributes}/>`
  else if (symbol && kind === 'start')
    geometry = `<circle cx="${cx}" cy="${cy}" r="${width / 2}" ${attributes}/>`
  else if (symbol && kind === 'end') {
    const innerRadius = width / 2 - Math.max(4, style.lineWidth / 2 + 2)
    geometry = `<circle cx="${cx}" cy="${cy}" r="${width / 2}" fill="#ffffff" ${stroke}/><circle cx="${cx}" cy="${cy}" r="${innerRadius}" fill="${escapeXml(fill)}"/>`
  } else if (node.shape === 'ellipse')
    geometry = `<ellipse cx="${cx}" cy="${cy}" rx="${width / 2}" ry="${height / 2}" ${attributes}/>`
  else
    geometry = `<rect x="${x}" y="${y}" width="${width}" height="${height}" rx="${terminal ? height / 2 : style.radius}" ${attributes}/>`
  const step = style.fontSize * 1.45
  const textX = symbol ? x + width + yunlongCaptionGap : cx
  const textY = symbol
    ? cy - yunlongCaptionGap - lines.length * step + style.fontSize
    : cy - (lines.length - 1) * style.fontSize * 0.725 + style.fontSize * 0.35
  const label = `<text x="${textX}" y="${textY}" text-anchor="${symbol ? 'start' : 'middle'}" fill="${escapeXml(style.textColor)}" font-family="${escapeXml(style.fontFamily)}" font-size="${style.fontSize}" font-weight="${style.fontWeight}">${spans(lines, textX, step)}</text>`
  return `<g data-node-id="${escapeXml(node.id)}" data-node-type="${node.type}"><title>${escapeXml(node.label)}</title>${geometry}${label}</g>`
}
function arrowSvg(edge: FlowchartPlacedEdge, yunlong: boolean, bounds: FlowchartBox[]): string {
  const { points, style } = edge
  const stroke = escapeXml(style.stroke)
  let arrow = ''
  if (style.arrow && points.length > 1) {
    const tip = points.at(-1)!,
      previous = points.at(-2)!,
      size = 7 + style.lineWidth
    const dx = Math.sign(tip.x - previous.x),
      dy = Math.sign(tip.y - previous.y)
    const baseX = tip.x - dx * size,
      baseY = tip.y - dy * size
    const first = `${baseX + dy * size * 0.45},${baseY - dx * size * 0.45}`,
      last = `${baseX - dy * size * 0.45},${baseY + dx * size * 0.45}`
    const pad = yunlong ? style.lineWidth / 2 : 0
    const halfWidth = Math.abs(dy) * size * 0.45,
      halfHeight = Math.abs(dx) * size * 0.45
    bounds.push({
      x: Math.min(tip.x, baseX - halfWidth) - pad,
      y: Math.min(tip.y, baseY - halfHeight) - pad,
      width: Math.abs(dx) * size + 2 * (halfWidth + pad),
      height: Math.abs(dy) * size + 2 * (halfHeight + pad)
    })
    arrow = yunlong
      ? `<polyline points="${first} ${tip.x},${tip.y} ${last}" fill="none" stroke="${stroke}" stroke-width="${style.lineWidth}" stroke-linejoin="round" stroke-linecap="round"/>`
      : `<polygon points="${tip.x},${tip.y} ${first} ${last}" fill="${stroke}"/>`
  }
  return arrow
}
function edgeSvg(
  edge: FlowchartPlacedEdge,
  index: number,
  yunlong: boolean,
  path: string,
  mask: string,
  arrow: string
): string {
  const { style } = edge
  const stroke = escapeXml(style.stroke)
  const dash = style.dashed ? ` stroke-dasharray="${yunlong ? '4 3' : '6 5'}"` : ''
  return `<g data-edge-source="${escapeXml(edge.edge.source)}" data-edge-target="${escapeXml(edge.edge.target)}" data-edge-index="${index}"><path d="${path}"${mask} fill="none" stroke="${stroke}" stroke-width="${style.lineWidth}" stroke-linejoin="round" stroke-linecap="round"${dash}/>${arrow}</g>`
}
/** Standalone SVG renderer; supports SSR and the shared PNG/JPEG/WebP/SVG exporter. */
export function renderFlowchartSvg(
  data: FlowchartData,
  preset: FlowchartPreset = defaultFlowchartPreset,
  theme: FlowchartThemeOverrides = {},
  options: Partial<FlowchartLayoutOptions> = {},
  idPrefix = 'uis-flow'
): string {
  const layout = layoutFlowchart(data, preset, theme, options)
  const yunlong = preset === 'yunlong'
  const prefix = idPrefix.replace(/[^A-Za-z0-9_-]/g, '') || 'uis-flow'
  const paint = yunlong ? createYunlongPaint(theme, prefix) : undefined
  const title = data.title ?? '流程图'
  const titleWeight = yunlong ? 400 : 600
  const header = regionTextMetrics(preset, layout.theme.fontSize)
  const dividers: string[] = []
  const columns = layout.regions
    .map((region, index) => {
      const { x, y, width, height } = region.lane ?? region
      const align = layout.options.regionHeaderAlign ?? 'left'
      const cx = align === 'center' ? x + width / 2 : align === 'right' ? x + width - 26 : x + 26
      const anchor = align === 'center' ? 'middle' : align === 'right' ? 'end' : 'start'
      const titleHeight = region.titleLines.length * header.titleStep
      const textHeight = titleHeight + region.descriptionLines.length * header.descriptionStep
      const top = y + (region.headerHeight - textHeight) / 2
      const titleY = top + header.titleStep / 2 + header.titleSize * 0.35
      const descriptionY =
        top + titleHeight + header.descriptionStep / 2 + header.descriptionSize * 0.35
      const box = `<rect x="${x}" y="${y}" width="${width}" height="${region.headerHeight}" fill="${escapeXml(region.style.fill)}"/>`
      if (index)
        dividers.push(`<path d="M${x} ${y}v${height}" stroke="${escapeXml(region.style.stroke)}"/>`)
      const label = `<text data-region-field="label" x="${cx}" y="${titleY}" font-size="${header.titleSize}" font-weight="${titleWeight}" fill="${escapeXml(region.style.titleColor)}">${spans(region.titleLines, cx, header.titleStep)}</text>`
      const description = region.descriptionLines.length
        ? `<text data-region-field="description" x="${cx}" y="${descriptionY}" font-size="${header.descriptionSize}" fill="${escapeXml(region.style.textColor)}">${spans(region.descriptionLines, cx, header.descriptionStep)}</text>`
        : ''
      return `<g data-region-id="${escapeXml(region.region.id)}" text-anchor="${anchor}">${box}${label}${description}</g>`
    })
    .join('')
  let regions = ''
  const first = layout.regions[0]
  const last = layout.regions.at(-1)
  if (first && last) {
    const { x, y, height } = first.lane ?? first
    const end = last.lane ?? last
    const width = end.x + end.width - x
    const stroke = escapeXml(first.style.stroke)
    regions = `<g data-swimlane-pool="true">${columns}<g fill="none" stroke="${stroke}" stroke-width="1"><rect x="${x}" y="${y}" width="${width}" height="${height}"/><path d="M${x} ${y + first.headerHeight}h${width}"/>${dividers.join('')}</g></g>`
  }
  const arrowBounds: FlowchartBox[] = []
  const arrows = layout.edges.map((edge) => arrowSvg(edge, yunlong, arrowBounds))
  const paths = crossingPaths(layout, arrowBounds)
  const masks: string[] = []
  const area = `x="0" y="0" width="${layout.width}" height="${layout.height}"`
  const edges = layout.edges
    .map((edge, index) => {
      const path = paths[index]!
      let mask = ''
      if (path.masks.length) {
        const id = `${prefix}-crossing-${index}`
        const cuts = path.masks
          .map(
            ({ data, width }) =>
              `<path d="${data}" fill="none" stroke="black" stroke-width="${width}"/>`
          )
          .join('')
        masks.push(
          `<mask id="${id}" maskUnits="userSpaceOnUse" maskContentUnits="userSpaceOnUse" ${area}><rect ${area} fill="white"/>${cuts}</mask>`
        )
        mask = ` mask="url(#${id})"`
      }
      return edgeSvg(edge, index, yunlong, path.data, mask, arrows[index]!)
    })
    .join('')
  const maskDefs = masks.length ? `<defs>${masks.join('')}</defs>` : ''
  const nodes = layout.nodes.map((node) => nodeSvg(node, paint)).join('')
  const labels = layout.edges
    .map((edge, index) => {
      const { label } = edge
      if (!label) return ''
      const cx = label.x + label.width / 2
      const border = yunlong
        ? ''
        : ` stroke="${escapeXml(layout.theme.region.stroke)}" stroke-width=".7"`
      const box = `<rect x="${label.x}" y="${label.y}" width="${label.width}" height="${label.height}" rx="${yunlong ? 4 : 5}" fill="${escapeXml(layout.theme.background)}"${border}/>`
      const text = `<text x="${cx}" y="${label.y + 16}" font-size="12" text-anchor="middle" fill="${escapeXml(edge.style.textColor)}">${spans(label.lines, cx, 17)}</text>`
      return `<g data-edge-label="${escapeXml(edge.edge.label!)}" data-edge-index="${index}">${box}${text}</g>`
    })
    .join('')
  const padding = layout.options.padding
  const heading =
    data.title && layout.options.showTitle
      ? `<text data-flow-title="true" x="${padding}" y="${padding + 18}" font-size="18" font-weight="${titleWeight}" fill="${escapeXml(layout.theme.region.titleColor)}">${spans(wrapLabel(data.title, layout.width - padding * 2, 18), padding, 26)}</text>`
      : ''
  const font = yunlong ? ` font-size="${layout.theme.fontSize}" font-weight="400"` : ''
  const background = `<rect data-background="true" width="${layout.width}" height="${layout.height}" fill="${escapeXml(layout.theme.background)}"/>`
  const empty = !data.nodes.length
    ? `<text x="${layout.width / 2}" y="${layout.height / 2}" text-anchor="middle" fill="${escapeXml(layout.theme.region.textColor)}">暂无节点，请添加活动或判断</text>`
    : ''
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${layout.width}" height="${layout.height}" viewBox="0 0 ${layout.width} ${layout.height}" role="img" aria-label="${escapeXml(title)}" style="display:block;max-width:100%;height:auto" font-family="${escapeXml(layout.theme.fontFamily)}"${font}><title>${escapeXml(title)} — 流程图</title>${paint?.defs ?? ''}${maskDefs}${background}${heading}${regions}${edges}${nodes}${labels}${empty}</svg>`
}
