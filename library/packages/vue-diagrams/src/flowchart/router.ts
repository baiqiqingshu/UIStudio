import type {
  FlowchartBox,
  FlowchartPoint,
  FlowchartPlacedNode,
  FlowchartPort,
  FlowchartPlacedEdge,
  FlowchartEdge,
  FlowchartTheme,
  FlowchartPlacedRegion
} from './types'
import { textWidth } from '../layout'
import { wrapLabel } from './text'
import { mergeStyle } from './themes'

const CLEARANCE = 12
function inside(p: FlowchartPoint, b: FlowchartBox) {
  return (
    p.x > b.x - CLEARANCE &&
    p.x < b.x + b.width + CLEARANCE &&
    p.y > b.y - CLEARANCE &&
    p.y < b.y + b.height + CLEARANCE
  )
}
export function segmentHitsBox(
  a: FlowchartPoint,
  b: FlowchartPoint,
  box: FlowchartBox,
  clearance = 0
): boolean {
  const left = box.x - clearance,
    right = box.x + box.width + clearance,
    top = box.y - clearance,
    bottom = box.y + box.height + clearance
  if (a.x === b.x)
    return a.x > left && a.x < right && Math.max(a.y, b.y) > top && Math.min(a.y, b.y) < bottom
  if (a.y === b.y)
    return a.y > top && a.y < bottom && Math.max(a.x, b.x) > left && Math.min(a.x, b.x) < right
  return true
}
function intersects(a: FlowchartBox, b: FlowchartBox) {
  return a.x < b.x + b.width && a.x + a.width > b.x && a.y < b.y + b.height && a.y + a.height > b.y
}
function port(node: FlowchartPlacedNode, side: Exclude<FlowchartPort, 'auto'>) {
  const cx = node.x + node.width / 2,
    cy = node.y + node.height / 2
  function onAxis(box: FlowchartBox, offset = 0) {
    if (side === 'left') return { x: box.x - offset, y: cy }
    if (side === 'right') return { x: box.x + box.width + offset, y: cy }
    if (side === 'top') return { x: cx, y: box.y - offset }
    return { x: cx, y: box.y + box.height + offset }
  }
  const boundary = onAxis(node)
  return { point: node.symbol ? onAxis(node.symbol) : boundary, boundary, stem: onAxis(node, 18) }
}
function hasPath(outgoing: Map<string, string[]>, start: string, goal: string) {
  const seen = new Set([start])
  for (const id of seen)
    for (const next of outgoing.get(id) ?? []) {
      if (next === goal) return true
      seen.add(next)
    }
  return false
}
function choosePorts(
  a: FlowchartPlacedNode,
  b: FlowchartPlacedNode,
  edge: FlowchartEdge,
  outgoing: Map<string, string[]>
): [Exclude<FlowchartPort, 'auto'>, Exclude<FlowchartPort, 'auto'>] {
  let source: Exclude<FlowchartPort, 'auto'>, target: Exclude<FlowchartPort, 'auto'>
  if (a.node.id === b.node.id) {
    source = 'right'
    target = 'bottom'
  } else if (a.node.type === 'start') {
    source = 'bottom'
    target = 'top'
  } else if (b.node.type === 'end') {
    source = 'bottom'
    target = 'top'
  } else if (a.x + a.width / 2 === b.x + b.width / 2) {
    if (a.y > b.y && hasPath(outgoing, edge.target, edge.source)) {
      source = target = edge.sourcePort === 'left' || edge.targetPort === 'left' ? 'left' : 'right'
    } else {
      source = a.y < b.y ? 'bottom' : 'top'
      target = a.y < b.y ? 'top' : 'bottom'
    }
  } else {
    source = a.x < b.x ? 'right' : 'left'
    target = a.x < b.x ? 'left' : 'right'
  }
  const fixedSource = edge.sourcePort && edge.sourcePort !== 'auto',
    fixedTarget = edge.targetPort && edge.targetPort !== 'auto'
  if (fixedSource) source = edge.sourcePort as Exclude<FlowchartPort, 'auto'>
  if (fixedTarget) target = edge.targetPort as Exclude<FlowchartPort, 'auto'>
  // When only one self-loop port is fixed, keep its automatic counterpart distinct.
  if (a.node.id === b.node.id && source === target) {
    if (!fixedTarget) target = source === 'right' ? 'bottom' : 'right'
    else if (!fixedSource) source = target === 'right' ? 'bottom' : 'right'
  }
  return [source, target]
}
class Heap {
  private values: { state: number; score: number }[] = []
  push(item: { state: number; score: number }) {
    const a = this.values
    a.push(item)
    let i = a.length - 1
    while (i > 0) {
      const parent = (i - 1) >> 1
      if (a[parent]!.score <= item.score) break
      a[i] = a[parent]!
      i = parent
    }
    a[i] = item
  }
  pop() {
    const a = this.values,
      first = a[0],
      last = a.pop()
    if (!first || !last || !a.length) return first
    let i = 0
    while (i * 2 + 1 < a.length) {
      let child = i * 2 + 1
      if (child + 1 < a.length && a[child + 1]!.score < a[child]!.score) child++
      if (a[child]!.score >= last.score) break
      a[i] = a[child]!
      i = child
    }
    a[i] = last
    return first
  }
}
function simplify(points: FlowchartPoint[]): FlowchartPoint[] {
  const output: FlowchartPoint[] = []
  for (const point of points) {
    const last = output.at(-1),
      before = output.at(-2)
    if (last && last.x === point.x && last.y === point.y) continue
    if (
      before &&
      last &&
      ((before.x === last.x && last.x === point.x) || (before.y === last.y && last.y === point.y))
    )
      output.pop()
    output.push(point)
  }
  return output
}

/** Grid A* searches visible orthogonal channels around inflated node and header bounds. */
export function routeFlowchartEdges(
  nodes: FlowchartPlacedNode[],
  regions: FlowchartPlacedRegion[],
  edges: FlowchartEdge[],
  width: number,
  height: number,
  theme: FlowchartTheme
): FlowchartPlacedEdge[] {
  // New ports, channel costs or an earlier label can consume the only viable space.
  // Retry the original routing and placement together in that case.
  return (
    route(nodes, regions, edges, width, height, theme, true) ??
    route(nodes, regions, edges, width, height, theme, false)!
  )
}

function route(
  nodes: FlowchartPlacedNode[],
  regions: FlowchartPlacedRegion[],
  edges: FlowchartEdge[],
  width: number,
  height: number,
  theme: FlowchartTheme,
  optimize: boolean
): FlowchartPlacedEdge[] | undefined {
  const byId = new Map(nodes.map((node) => [node.node.id, node]))
  const lanes = regions.map((region) => region.lane ?? region)
  const headers = lanes.map(({ x, y, width }, i) => ({
    x,
    y,
    width,
    height: regions[i]!.headerHeight
  }))
  // Only allow narrow vertical channels beside shared borders. With the minimum
  // gap, centered text has at least 22 + 48 / 4 = 34px of inner side padding.
  const headerBlocks = headers.map(({ x, y, width, height }, i) => {
    const left = i ? CLEARANCE + 14 : 0
    const right = i + 1 < headers.length ? CLEARANCE + 14 : 0
    // A first-row top port stem ends 10px below the header.
    return { x: x + left, y, width: width - left - right, height: height - 4 }
  })
  const obstacles: FlowchartBox[] = [...nodes, ...headerBlocks]
  const outgoing = new Map<string, string[]>()
  if (optimize)
    for (const { source, target } of edges) {
      const targets = outgoing.get(source) ?? []
      targets.push(target)
      outgoing.set(source, targets)
    }
  const prepared = edges.map((edge) => {
    const a = byId.get(edge.source)!,
      b = byId.get(edge.target)!,
      [sourceSide, targetSide] = choosePorts(a, b, edge, outgoing)
    return { edge, from: port(a, sourceSide), to: port(b, targetSide) }
  })
  const xs = new Set<number>([12, width - 12]),
    ys = new Set<number>([12, height - 12])
  for (const { x } of lanes.slice(1)) {
    xs.add(x - CLEARANCE)
    xs.add(x + CLEARANCE)
  }
  for (const box of obstacles) {
    xs.add(box.x - 18)
    xs.add(box.x + box.width + 18)
    xs.add(box.x + box.width / 2)
    ys.add(box.y - 18)
    ys.add(box.y + box.height + 18)
    ys.add(box.y + box.height / 2)
  }
  for (const { from, to } of prepared)
    for (const point of [from.stem, to.stem]) {
      xs.add(point.x)
      ys.add(point.y)
    }
  const xValues = [...xs].sort((a, b) => a - b),
    yValues = [...ys].sort((a, b) => a - b)
  const xIndex = new Map(xValues.map((x, index) => [x, index])),
    yIndex = new Map(yValues.map((y, index) => [y, index]))
  const nx = xValues.length,
    ny = yValues.length,
    size = nx * ny
  const blocked = new Uint8Array(size)
  for (let yi = 0; yi < ny; yi++)
    for (let xi = 0; xi < nx; xi++) {
      const point = { x: xValues[xi]!, y: yValues[yi]! }
      if (obstacles.some((box) => inside(point, box))) blocked[yi * nx + xi] = 1
    }
  type Step = { index: number; direction: number; distance: number; key: string; border: number }
  const neighbors = new Map<number, Step[]>()
  const usage = new Map<string, number>()
  // Bits 1 and 2 record straight horizontal and vertical passages, not bends.
  const crossings = new Uint8Array(size)
  function borderCost(a: FlowchartPoint, b: FlowchartPoint) {
    const horizontal = a.y === b.y
    const line = horizontal ? a.y : a.x
    const lo = horizontal ? Math.min(a.x, b.x) : Math.min(a.y, b.y)
    const hi = horizontal ? Math.max(a.x, b.x) : Math.max(a.y, b.y)
    let cost = 0
    for (const r of lanes) {
      const near = horizontal ? r.y : r.x
      const far = near + (horizontal ? r.height : r.width)
      const distance = Math.min(Math.abs(line - near), Math.abs(line - far))
      const start = horizontal ? r.x : r.y
      const end = start + (horizontal ? r.width : r.height)
      const overlap = Math.min(hi, end) - Math.max(lo, start)
      if (overlap <= 0) continue
      const baseline = r.y + regions[0]!.headerHeight
      if (horizontal && line > r.y - CLEARANCE && line < baseline + 8) return Infinity
      if (!horizontal && lo < baseline && distance < CLEARANCE) return Infinity
      if (!horizontal && distance < 8) return Infinity
      if (optimize && distance < CLEARANCE)
        cost = Math.max(cost, overlap * (1 - distance / CLEARANCE))
    }
    return cost
  }
  const pointAt = (index: number) => ({
    x: xValues[index % nx]!,
    y: yValues[Math.floor(index / nx)]!
  })
  function adjacent(index: number) {
    if (neighbors.has(index)) return neighbors.get(index)!
    const xi = index % nx,
      yi = Math.floor(index / nx),
      point = pointAt(index)
    const candidates = [
      [xi - 1, yi, 1],
      [xi + 1, yi, 1],
      [xi, yi - 1, 2],
      [xi, yi + 1, 2]
    ]
    const result: Step[] = []
    for (const [x, y, direction] of candidates) {
      if (x! < 0 || y! < 0 || x! >= nx || y! >= ny) continue
      const next = y! * nx + x!,
        nextPoint = pointAt(next)
      if (
        blocked[next] ||
        obstacles.some((box) => segmentHitsBox(point, nextPoint, box, CLEARANCE))
      )
        continue
      result.push({
        index: next,
        direction: direction!,
        border: borderCost(point, nextPoint),
        distance: Math.abs(point.x - nextPoint.x) + Math.abs(point.y - nextPoint.y),
        key: `${Math.min(index, next)}:${Math.max(index, next)}`
      })
    }
    neighbors.set(index, result)
    return result
  }
  const routed: FlowchartPlacedEdge[] = []
  for (const { edge, from, to } of prepared) {
    const start = yIndex.get(from.stem.y)! * nx + xIndex.get(from.stem.x)!,
      goal = yIndex.get(to.stem.y)! * nx + xIndex.get(to.stem.x)!
    const distances = new Float64Array(size * 3).fill(Infinity),
      previous = new Int32Array(size * 3).fill(-1)
    const heap = new Heap(),
      initial = start * 3
    distances[initial] = 0
    heap.push({ state: initial, score: 0 })
    let final = -1
    while (true) {
      const item = heap.pop()
      if (!item) break
      const index = Math.floor(item.state / 3),
        direction = item.state % 3,
        point = pointAt(index)
      const heuristic = Math.abs(point.x - to.stem.x) + Math.abs(point.y - to.stem.y)
      if (item.score > distances[item.state]! + heuristic + 0.001) continue
      if (index === goal) {
        final = item.state
        break
      }
      for (const next of adjacent(index)) {
        const state = next.index * 3 + next.direction
        const score =
          distances[item.state]! +
          next.distance +
          (direction && direction !== next.direction ? 22 : 0) +
          (direction === next.direction && (crossings[index]! & (3 - direction)) ? 60 : 0) +
          next.border +
          (usage.get(next.key) ?? 0) * (next.distance * 0.7 + 14)
        if (score < distances[state]!) {
          distances[state] = score
          previous[state] = item.state
          const nextPoint = pointAt(next.index)
          heap.push({
            state,
            score: score + Math.abs(nextPoint.x - to.stem.x) + Math.abs(nextPoint.y - to.stem.y)
          })
        }
      }
    }
    if (final < 0 && optimize) return undefined
    if (final < 0)
      throw new Error(
        `无法为 ${edge.source} → ${edge.target} 找到避障路径，请增大节点/区域间距或调整连接端口`
      )
    const path: FlowchartPoint[] = []
    let state = final
    let leaving = 0
    while (state >= 0) {
      const index = Math.floor(state / 3)
      const entering = state % 3
      if (optimize && entering === leaving) crossings[index] = crossings[index]! | entering
      leaving = entering
      path.push(pointAt(index))
      const prev = previous[state]!
      if (prev >= 0) {
        const previousIndex = Math.floor(prev / 3),
          key = `${Math.min(index, previousIndex)}:${Math.max(index, previousIndex)}`
        usage.set(key, (usage.get(key) ?? 0) + 1)
      }
      state = prev
    }
    path.reverse()
    // Sample label positions only on the part of the path outside the full node boxes.
    const points = simplify([from.boundary, ...path, to.boundary])
    const style = mergeStyle(theme.edge, edge.style)
    routed.push({ edge, points, style })
  }
  const occupied = [...nodes, ...headers]
  for (const placed of routed) {
    const { edge } = placed
    if (!edge.label) continue
    const lines = wrapLabel(edge.label, 120, 12)
    const box = findLabel(placed, lines, routed, occupied, width, height, optimize)
    if (!box) {
      if (optimize) return undefined
      throw new Error(
        `连线 ${edge.source} → ${edge.target} 标注空间不足，请缩短标注或增大布局间距`
      )
    }
    placed.label = { ...box, lines }
    occupied.push(box)
  }
  routed.forEach(({ points }, i) => {
    const { from, to } = prepared[i]!
    points[0] = from.point
    points[points.length - 1] = to.point
  })
  return routed
}

function findLabel(
  placed: FlowchartPlacedEdge,
  lines: string[],
  routed: FlowchartPlacedEdge[],
  occupied: FlowchartBox[],
  width: number,
  height: number,
  optimize: boolean
) {
  const labelWidth = Math.max(...lines.map((line) => textWidth(line, 12))) + 16
  const labelHeight = lines.length * 17 + 8
  const segments = placed.points
    .slice(1)
    .map((b, i) => {
      const a = placed.points[i]!
      return { a, b, length: Math.abs(a.x - b.x) + Math.abs(a.y - b.y) }
    })
    .sort((s, t) => t.length - s.length)

  function candidate(a: FlowchartPoint, b: FlowchartPoint, fraction: number, offset: number) {
    const box = {
      x: a.x + (b.x - a.x) * fraction - labelWidth / 2,
      y: a.y + (b.y - a.y) * fraction - labelHeight / 2 + offset,
      width: labelWidth,
      height: labelHeight
    }
    if (
      box.x >= 4 &&
      box.y >= 4 &&
      box.x + box.width <= width - 4 &&
      box.y + box.height <= height - 4 &&
      !occupied.some((item) => intersects(box, item))
    )
      return box
    return undefined
  }
  function clear(box: FlowchartBox, anchor: FlowchartPoint) {
    for (const route of routed) {
      const { points, style } = route
      const tip = points.at(-1)!
      if (style.arrow && segmentHitsBox(tip, tip, box, 10)) return false
      for (let i = 1; i < points.length; i++) {
        const a = points[i - 1]!,
          b = points[i]!
        if (route === placed && a === anchor) continue
        if (segmentHitsBox(a, b, box, 5)) return false
      }
    }
    return true
  }

  // Try on-line positions first, leaving room at bends and arrowheads.
  if (optimize) {
    const longest = segments.slice(0, 6)
    for (const { a, b } of longest)
      for (const fraction of [0.5, 0.3, 0.7, 0.15, 0.85]) {
        const box = candidate(a, b, fraction, 0)
        if (box && clear(box, a)) return box
      }
    // Short captions can sit beside a busy horizontal run; keep wrapped text anchored.
    if (lines.length === 1)
      for (const { a, b } of longest) {
        if (a.y !== b.y) continue
        for (const offset of [-labelHeight / 2 - 6, labelHeight / 2 + 6]) {
          const box = candidate(a, b, 0.5, offset)
          if (box && clear(box, a)) return box
        }
      }
  }

  // Keep the original candidate order as a fallback in crowded diagrams.
  for (const { a, b } of segments)
    for (const fraction of [0.5, 0.3, 0.7])
      for (const offset of [0, -labelHeight - 6, labelHeight + 6]) {
        const box = candidate(a, b, fraction, offset)
        if (box) return box
      }
  return undefined
}
