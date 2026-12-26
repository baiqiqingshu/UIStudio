import { layoutFishbone, type DiagramLayout } from './layout'
import type { FishboneNode, FishbonePreset, FishboneTheme } from './types'
import { escapeXml } from './xml'
import { paintFishbone } from './paint'
export { escapeXml } from './xml'

function paintBackgroundPattern({ width, height, theme }: DiagramLayout): string {
  const { backgroundPattern: pattern, patternColor } = theme
  if (pattern === 'plain') return ''

  // Limit each axis to 512 subpaths even for very large exported diagrams.
  const step = Math.max(24, Math.ceil(Math.max(width, height) / 512))
  const firstX = Math.min(step, width) / 2
  const firstY = Math.min(step, height) / 2
  const segments: string[] = []
  for (let y = firstY; y < height; y += step)
    segments.push(`M${pattern === 'dots' ? firstX : 0} ${y}H${width}`)
  if (pattern === 'grid') {
    for (let x = firstX; x < width; x += step) segments.push(`M${x} 0V${height}`)
  }
  const stroke =
    pattern === 'dots'
      ? `stroke-width="2.5" stroke-opacity=".2" stroke-linecap="round" stroke-dasharray="0 ${step}"`
      : 'stroke-width="1" stroke-opacity=".1"'
  return `<path data-background-pattern="${pattern}" d="${segments.join('')}" fill="none" stroke="${escapeXml(patternColor)}" ${stroke}/>`
}

/** Pure renderer; also usable in SSR without a DOM. */
export function renderFishboneSvg(
  data: FishboneNode,
  preset: FishbonePreset = 'ocean',
  custom: Partial<FishboneTheme> = {}
): string {
  const layout = layoutFishbone(data, preset, custom)
  const { width, height, theme } = layout
  const geometry = paintFishbone(layout)
  const labels = layout.labels
    .map(
      (l) =>
        `<text x="${l.x}" y="${l.y}" fill="${escapeXml(l.color)}" font-size="${l.size}" font-weight="${l.weight}" text-anchor="${l.anchor}"${l.node ? ` data-node-path="${l.node.path.join('.')}" data-node-role="${l.node.role}"` : ''}>${l.lines.map((text, i) => `<tspan x="${l.x}" dy="${i === 0 ? 0 : l.size * 1.4}">${escapeXml(text)}</tspan>`).join('')}</text>`
    )
    .join('')
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="${escapeXml(data.label)}" style="display:block;max-width:100%;height:auto;max-height:100%" font-family="${escapeXml(theme.fontFamily)}"><title>${escapeXml(data.label)} — 鱼骨图</title><rect data-background="true" width="${width}" height="${height}" fill="${escapeXml(theme.background)}"/>${paintBackgroundPattern(layout)}${geometry}${labels}</svg>`
}
