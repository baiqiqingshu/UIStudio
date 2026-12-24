import type { FlowchartBox, FlowchartLayout, FlowchartPoint } from './types'

interface Segment {
  owner: number
  a: FlowchartPoint
  b: FlowchartPoint
  horizontal: boolean
  hits: Hit[]
}
interface Hit {
  distance: number
  under: Segment
}
interface DisplayPath {
  data: string
  masks: { data: string; width: number }[]
}

const xy = (point: FlowchartPoint) => `${point.x} ${point.y}`
const inside = (v: number, a: number, b: number) =>
  v > Math.min(a, b) + 0.01 && v < Math.max(a, b) - 0.01

/** Only the later edge bridges. Never insert the display vertices into the route. */
export function crossingPaths(layout: FlowchartLayout, arrows: FlowchartBox[]): DisplayPath[] {
  const { edges, nodes, regions, options } = layout
  const paths: DisplayPath[] = edges.map(({ points }) => ({
    data: points.map((point, i) => `${i ? 'L' : 'M'}${xy(point)}`).join(' '),
    masks: []
  }))
  if (options.edgeCrossing === 'plain') return paths

  const obstacles: FlowchartBox[] = [
    ...nodes,
    ...regions.map((region) => {
      const { x, y, width } = region.lane ?? region
      return { x, y, width, height: region.headerHeight }
    }),
    ...edges.flatMap(({ label }) => (label ? [label] : [])),
    ...arrows
  ]
  const horizontal: Segment[] = []
  const vertical: Segment[] = []
  const routes = edges.map(({ points }, owner) => {
    const segments: Segment[] = []
    for (let i = 1; i < points.length; i++) {
      const a = points[i - 1]!,
        b = points[i]!
      const segment: Segment = { owner, a, b, horizontal: a.y === b.y, hits: [] }
      segments.push(segment)
      if (segment.horizontal ? a.x === b.x : a.x !== b.x) continue // Zero length or diagonal.
      for (const under of segment.horizontal ? vertical : horizontal) {
        if (under.owner === owner) continue
        const h = segment.horizontal ? segment : under
        const v = segment.horizontal ? under : segment
        if (!inside(v.a.x, h.a.x, h.b.x) || !inside(h.a.y, v.a.y, v.b.y)) continue
        const distance = segment.horizontal ? Math.abs(v.a.x - a.x) : Math.abs(h.a.y - a.y)
        segment.hits.push({ distance, under })
      }
      const bucket = segment.horizontal ? horizontal : vertical
      bucket.push(segment)
    }
    return segments
  })

  routes.forEach((segments, index) => {
    if (!segments.some((segment) => segment.hits.length)) return
    const parts = [`M${xy(segments[0]!.a)}`]
    for (const segment of segments) {
      appendBridges(parts, segment, paths, layout, obstacles)
      parts.push(`L${xy(segment.b)}`)
    }
    paths[index]!.data = parts.join(' ')
  })
  return paths
}

function appendBridges(
  parts: string[],
  segment: Segment,
  paths: DisplayPath[],
  layout: FlowchartLayout,
  obstacles: FlowchartBox[]
) {
  const { a, b, horizontal, owner, hits } = segment
  if (!hits.length) return
  const width = layout.edges[owner]!.style.lineWidth
  const dx = Math.sign(b.x - a.x),
    dy = Math.sign(b.y - a.y)
  const length = Math.hypot(b.x - a.x, b.y - a.y)
  const at = (d: number) => ({ x: a.x + dx * d, y: a.y + dy * d })
  const radius = hits.reduce(
    (r, hit) => Math.max(r, layout.edges[hit.under.owner]!.style.lineWidth + 2),
    Math.max(6, width + 2)
  )
  const clusters: Hit[][] = []
  for (const hit of hits.sort((left, right) => left.distance - right.distance)) {
    const last = clusters.at(-1)
    if (last && hit.distance - last.at(-1)!.distance < radius * 2 + 2) last.push(hit)
    else clusters.push([hit])
  }
  for (const cluster of clusters) {
    const first = cluster[0]!.distance,
      last = cluster.at(-1)!.distance
    const r = Math.min(radius, first - 1, length - last - 1)
    const pad = width / 2 + 1.5
    if (cluster.some(({ under }) => r < pad + layout.edges[under.owner]!.style.lineWidth / 2))
      continue
    const begin = at(first - r),
      end = at(last + r)
    const rx = (last - first) / 2 + r
    for (const sweep of [1, 0]) {
      // Check the entire half-ellipse envelope, including the transparent clearance.
      const sign = sweep ? -1 : 1
      const x = begin.x - dy * sign * r,
        y = begin.y + dx * sign * r
      const left = Math.min(begin.x, end.x, x) - pad
      const right = Math.max(begin.x, end.x, x) + pad
      const top = Math.min(begin.y, end.y, y) - pad
      const bottom = Math.max(begin.y, end.y, y) + pad
      if (
        obstacles.some(
          (box) =>
            box.x < right && box.x + box.width > left && box.y < bottom && box.y + box.height > top
        )
      )
        continue
      const arc = `A${rx} ${r} ${horizontal ? 0 : 90} 0 ${sweep} ${xy(end)}`
      parts.push(`L${xy(begin)} ${arc}`)
      for (const under of new Set(cluster.map((hit) => hit.under.owner))) {
        paths[under]!.masks.push({ data: `M${xy(begin)} ${arc}`, width: width + 3 })
      }
      break
    }
  }
}
