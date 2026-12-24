import { textWidth } from '../layout'
import { wrapLabel } from './text'
import {
  defaultFlowchartPreset,
  mergeStyle,
  resolveFlowchartOptions,
  resolveFlowchartTheme,
  resolveNodeStyle,
  terminalShape
} from './themes'
import { yunlongCaptionGap, yunlongSymbolSizes } from './yunlong'
import { validateFlowchart } from './validate'
import { routeFlowchartEdges } from './router'
import type {
  FlowchartData,
  FlowchartPreset,
  FlowchartThemeOverrides,
  FlowchartLayoutOptions,
  FlowchartPlacedNode,
  FlowchartPlacedRegion,
  FlowchartLayout,
  FlowchartNode,
  FlowchartShapeStyle
} from './types'

interface Cell {
  node: FlowchartNode
  column: number
  row: number
  initialRow: number
}
function fitNodeText(
  node: FlowchartNode,
  style: FlowchartShapeStyle,
  options: FlowchartLayoutOptions,
  preset: FlowchartPreset
) {
  const { nodeWidth: width, maxNodeHeight: maxHeight } = options
  const terminal = terminalShape(node.type, options)
  const decision = node.type === 'decision'
  const symbol =
    (terminal && terminal !== 'pill') || (decision && preset === 'yunlong')
      ? yunlongSymbolSizes[node.type]
      : undefined
  const ellipse = node.shape === 'ellipse'
  // Outside captions occupy only the upper right quadrant, leaving both port axes clear.
  const factor = symbol || decision ? 2 : ellipse ? 1.6 : 1
  const inset = symbol ? yunlongCaptionGap * 2 : terminal ? 22 : decision || ellipse ? 28 : 32
  const minimum = symbol?.height ?? (terminal ? 44 : decision ? 90 : ellipse ? 72 : 64)
  const textWidthLimit = symbol
    ? (width - symbol.width) / 2 - yunlongCaptionGap * 2
    : width * (decision ? 0.47 : ellipse ? 0.68 : 0.8)
  let fontSize = style.fontSize
  let lines = wrapLabel(node.label, textWidthLimit, fontSize)
  const requiredHeight = () =>
    Math.ceil(Math.max(minimum, lines.length * fontSize * 1.45 * factor + inset))
  while (
    fontSize > 10 &&
    (requiredHeight() > maxHeight ||
      (symbol && lines.some((line) => textWidth(line, fontSize) > textWidthLimit)))
  ) {
    fontSize = Math.max(10, fontSize - 1)
    lines = wrapLabel(node.label, textWidthLimit, fontSize)
  }
  const capacity = Math.max(1, Math.floor((maxHeight - inset) / (fontSize * 1.45 * factor)))
  if (lines.length > capacity) {
    lines = lines.slice(0, capacity)
    let last = lines.at(-1)!
    while (last && textWidth(last + '…', fontSize) > textWidthLimit)
      last = Array.from(last).slice(0, -1).join('')
    lines[lines.length - 1] = last + '…'
  }
  const height = Math.min(maxHeight, requiredHeight())
  return { symbol, lines, height, style: { ...style, fontSize } }
}
export function regionHeaderPosition(
  region: FlowchartPlacedRegion,
  align: FlowchartLayoutOptions['regionHeaderAlign']
) {
  const { x, width } = region.lane ?? region
  return {
    x: align === 'center' ? x + width / 2 : align === 'right' ? x + width - 26 : x + 26,
    anchor: align === 'center' ? 'middle' : align === 'right' ? 'end' : 'start'
  }
}

export function regionTextMetrics(preset: FlowchartPreset, fontSize: number) {
  if (preset !== 'yunlong')
    return { titleSize: 16, titleStep: 23, descriptionSize: 12, descriptionStep: 18 }
  const descriptionSize = Math.max(10, fontSize - 2)
  return {
    titleSize: fontSize,
    titleStep: Math.ceil(fontSize * 1.45),
    descriptionSize,
    descriptionStep: Math.ceil(descriptionSize * 1.45)
  }
}
function orderNodes(nodes: FlowchartNode[], edges: FlowchartData['edges']): FlowchartNode[] {
  const local = new Set(nodes.map((node) => node.id)),
    incoming = new Map(nodes.map((node) => [node.id, 0]))
  const links = edges.filter(
    (edge) => edge.source !== edge.target && local.has(edge.source) && local.has(edge.target)
  )
  for (const edge of links) incoming.set(edge.target, incoming.get(edge.target)! + 1)
  const sort = (a: FlowchartNode, b: FlowchartNode) =>
    (a.order ?? nodes.indexOf(a)) - (b.order ?? nodes.indexOf(b))
  const ready = nodes.filter((node) => incoming.get(node.id) === 0).sort(sort),
    output: FlowchartNode[] = []
  while (ready.length) {
    const node = ready.shift()!
    output.push(node)
    for (const edge of links.filter((edge) => edge.source === node.id)) {
      incoming.set(edge.target, incoming.get(edge.target)! - 1)
      if (incoming.get(edge.target) === 0) {
        ready.push(nodes.find((item) => item.id === edge.target)!)
        ready.sort(sort)
      }
    }
  }
  // Cyclic subgraphs retain stable input ordering; routing handles their feedback edges.
  return [...output, ...nodes.filter((node) => !output.includes(node)).sort(sort)]
}
function optimizeRows(columns: Cell[][], edges: FlowchartData['edges'], rows: number) {
  const byId = new Map(columns.flat().map((cell) => [cell.node.id, cell]))
  const neighbors = new Map(columns.flat().map((cell) => [cell, [] as Cell[]]))
  for (const edge of edges) {
    const a = byId.get(edge.source),
      b = byId.get(edge.target)
    if (!a || !b || a.column === b.column) continue
    neighbors.get(a)!.push(b)
    neighbors.get(b)!.push(a)
  }
  const adjustable = columns
    .filter((column) => column.length && column.length < rows)
    .map((column) => [...column].sort((a, b) => a.initialRow - b.initialRow))
  function cost(cell: Cell, row: number) {
    let value = Math.abs(row - cell.initialRow) / (rows * rows)
    for (const other of neighbors.get(cell)!) {
      const distance = Math.abs(row - other.row)
      value += Math.abs(cell.column - other.column) === 1 && distance ? rows + distance : distance
    }
    return value
  }
  function align(column: Cell[]) {
    // A cell's row is its index plus the number of gaps above it. Nondecreasing
    // gap counts guarantee strict row order, including bottom-up snake columns.
    const gaps = rows - column.length
    let costs = Array<number>(gaps + 1).fill(0)
    const choices = column.map((cell, index) => {
      let best = 0
      const next: number[] = []
      const choice: number[] = []
      for (let gap = 0; gap <= gaps; gap++) {
        const total = costs[gap]! + cost(cell, index + gap)
        if (!gap || total < next[gap - 1]!) best = gap
        choice.push(best)
        next.push(best === gap ? total : next[gap - 1]!)
      }
      costs = next
      return choice
    })
    let gap = gaps
    let changed = false
    for (let i = column.length - 1; i >= 0; i--) {
      gap = choices[i]![gap]!
      const cell = column[i]!
      if (cell.row !== i + gap) {
        changed = true
        cell.row = i + gap
      }
    }
    return changed
  }
  for (let pass = 0; pass < 4; pass++) {
    let changed = false
    for (const column of pass % 2 ? [...adjustable].reverse() : adjustable) {
      if (align(column)) changed = true
    }
    if (!changed) break
  }
}

/** Deterministic, DOM-free region grid layout with connection-aware row refinement. */
export function layoutFlowchart(
  data: FlowchartData,
  preset: FlowchartPreset = defaultFlowchartPreset,
  overrides: FlowchartThemeOverrides = {},
  layoutOptions: Partial<FlowchartLayoutOptions> = {}
): FlowchartLayout {
  validateFlowchart(data)
  const theme = resolveFlowchartTheme(preset, overrides)
  const configured = resolveFlowchartOptions(layoutOptions)
  const annotations = data.edges
    .filter((edge) => edge.label)
    .map((edge) => {
      const lines = wrapLabel(edge.label!, 120, 12)
      return {
        edge,
        height: lines.length * 17.4 + 8,
        width: Math.max(...lines.map((line) => textWidth(line, 12))) + 16
      }
    })
  const labelHeight = Math.max(0, ...annotations.map((item) => item.height))
  const labelWidth = Math.max(0, ...annotations.map((item) => item.width))
  // Requested gaps are lower bounds; long annotations reserve their own space.
  const options = {
    ...configured,
    nodeWidth: Math.min(configured.nodeWidth, configured.maxNodeWidth),
    rowGap: Math.max(configured.rowGap, labelHeight + 18),
    columnGap: Math.max(configured.columnGap, labelWidth + 20),
    regionGap: Math.max(configured.regionGap, labelWidth - 32)
  }
  const pinned = options.terminalPlacement !== 'auto'
  const start = pinned ? data.nodes.find((node) => node.type === 'start') : undefined
  const end = pinned ? data.nodes.find((node) => node.type === 'end') : undefined
  const normal = data.nodes.filter((node) => node !== start && node !== end)
  const regions = data.regions ?? []
  const ungrouped = normal.filter((node) => !node.regionId)
  const groups = [
    ...(ungrouped.length ? [{ region: undefined, nodes: ungrouped }] : []),
    ...regions.map((region) => ({
      region,
      nodes: normal.filter((node) => node.regionId === region.id)
    }))
  ]
  const nonempty = groups
    .filter((group) => group.nodes.length)
    .map((group) => group.nodes.length)
    .sort((a, b) => a - b)
  const typicalRows = nonempty.length ? nonempty[Math.floor((nonempty.length - 1) / 2)]! : 1
  const capacity = Math.max(
    1,
    Math.min(
      options.maxNodesPerColumn,
      options.balanceRegions ? Math.max(3, typicalRows) : options.maxNodesPerColumn
    )
  )
  let columnIndex = 0
  const columns: Cell[][] = []
  const preparedGroups = groups.map((group) => {
    const sorted = orderNodes(group.nodes, data.edges)
    const count = Math.max(1, Math.ceil(sorted.length / capacity))
    const localColumns: Cell[][] = []
    for (let c = 0; c < count; c++) {
      const chunk = sorted.slice(c * capacity, (c + 1) * capacity)
      const cells = chunk.map((node, row) => ({
        node,
        column: columnIndex,
        row: c % 2 ? capacity - 1 - row : row,
        initialRow: c % 2 ? capacity - 1 - row : row
      }))
      localColumns.push(cells)
      columns.push(cells)
      columnIndex++
    }
    return { ...group, count, cells: localColumns.flat() }
  })
  const rows = Math.max(1, ...columns.flat().map((cell) => cell.row + 1))
  if (options.optimizeAlignment) optimizeRows(columns, data.edges, rows)
  const fitted = new Map(
    data.nodes.map((node) => [
      node.id,
      fitNodeText(
        node,
        resolveNodeStyle(node, theme, overrides, preset, options),
        options,
        preset
      )
    ])
  )
  const nodeHeight = (node: FlowchartNode) => fitted.get(node.id)!.height
  const rowHeights = Array<number>(rows).fill(64)
  for (const cell of columns.flat())
    rowHeights[cell.row] = Math.max(rowHeights[cell.row]!, nodeHeight(cell.node))
  let gridHeight = 0
  const rowCenters = rowHeights.map((height, index) => {
    if (index) gridHeight += options.rowGap
    const center = gridHeight + height / 2
    gridHeight += height
    return center
  })
  const groupPadding = regions.length ? 26 : 0
  const groupWidth = (count: number) =>
    count * options.nodeWidth + (count - 1) * options.columnGap + groupPadding * 2
  const contentWidth = preparedGroups.length
    ? preparedGroups.reduce((sum, group) => sum + groupWidth(group.count), 0) +
      (preparedGroups.length - 1) * options.regionGap
    : options.nodeWidth
  const width = contentWidth + options.padding * 2
  const titleBand =
    data.title && options.showTitle
      ? wrapLabel(data.title, contentWidth, 18).length * 26 + 22
      : 0
  const terminalGap = Math.max(48, labelHeight + 18)
  const startBand = start ? nodeHeight(start) + terminalGap : 0
  const regionTop = options.padding + titleBand + startBand
  let cursorX = options.padding
  const placedRegions: FlowchartPlacedRegion[] = []
  const positions: { cells: Cell[]; x: number }[] = []
  const header = regionTextMetrics(preset, theme.fontSize)
  let headerHeight = regions.length ? 44 : 0
  for (const group of preparedGroups)
    if (group.region) {
      const textLimit = groupWidth(group.count) - 52
      headerHeight = Math.max(
        headerHeight,
        wrapLabel(group.region.label, textLimit, header.titleSize).length * header.titleStep +
          (group.region.description
            ? wrapLabel(group.region.description, textLimit, header.descriptionSize).length *
              header.descriptionStep
            : 0) +
          28
      )
    }
  // Horizontal annotations can extend above the first or below the last row.
  const cellsById = new Map(columns.flat().map((cell) => [cell.node.id, cell]))
  let topGap = regions.length ? 28 : 0
  let bottomGap = groupPadding
  for (const { edge, height } of annotations) {
    const source = cellsById.get(edge.source)
    const target = cellsById.get(edge.target)
    if (!source || !target || source.row !== target.row) continue
    const halfHeight = height / 2 + 8
    const center = rowCenters[source.row]!
    topGap = Math.max(topGap, halfHeight - center)
    bottomGap = Math.max(bottomGap, halfHeight - (gridHeight - center))
  }
  const gridTop = headerHeight + topGap
  const regionHeight = gridTop + gridHeight + bottomGap
  for (const group of preparedGroups) {
    const width = groupWidth(group.count)
    positions.push({ cells: group.cells, x: cursorX + groupPadding })
    if (group.region)
      placedRegions.push({
        region: group.region,
        x: cursorX,
        y: regionTop,
        width,
        height: regionHeight,
        style: mergeStyle(theme.region, group.region.style),
        titleLines: wrapLabel(group.region.label, width - 52, header.titleSize),
        descriptionLines: group.region.description
          ? wrapLabel(group.region.description, width - 52, header.descriptionSize)
          : [],
        headerHeight,
        columns: group.count
      })
    cursorX += width + options.regionGap
  }
  let left = placedRegions[0]?.x ?? 0
  placedRegions.forEach((region, index) => {
    const next = placedRegions[index + 1]
    const end = region.x + region.width
    const right = next ? (end + next.x) / 2 : end
    region.lane = { x: left, y: region.y, width: right - left, height: region.height }
    left = right
  })
  const nodeY = regionTop + gridTop
  const placedNodes: FlowchartPlacedNode[] = []
  function placeNode(node: FlowchartNode, x: number, y: number, row: number, column: number) {
    const { height, style, lines, symbol } = fitted.get(node.id)!
    const placed: FlowchartPlacedNode = {
      node,
      x,
      y,
      width: options.nodeWidth,
      height,
      style,
      lines,
      row,
      column
    }
    if (symbol)
      placed.symbol = {
        x: x + placed.width / 2 - symbol.width / 2,
        y: y + height / 2 - symbol.height / 2,
        ...symbol
      }
    placedNodes.push(placed)
  }
  for (const position of positions) {
    const firstColumn = position.cells[0]?.column ?? 0
    for (const cell of position.cells) {
      placeNode(
        cell.node,
        position.x + (cell.column - firstColumn) * (options.nodeWidth + options.columnGap),
        nodeY + rowCenters[cell.row]! - nodeHeight(cell.node) / 2,
        cell.row,
        cell.column
      )
    }
  }
  const normalBottom = preparedGroups.length
    ? regionTop + regionHeight
    : options.padding + titleBand + startBand
  const terminalX =
    options.terminalPlacement === 'left'
      ? options.padding + groupPadding
      : (width - options.nodeWidth) / 2
  if (start) placeNode(start, terminalX, options.padding + titleBand, -1, -1)
  if (end) placeNode(end, terminalX, normalBottom + terminalGap, rows, -1)
  const height = Math.max(
    180,
    normalBottom + (end ? terminalGap + nodeHeight(end) : 0) + options.padding
  )
  const headerBlocks = placedRegions.map((region) => {
    const { x, anchor } = regionHeaderPosition(region, options.regionHeaderAlign)
    const width = Math.max(
      0,
      ...region.titleLines.map((line) => textWidth(line, header.titleSize)),
      ...region.descriptionLines.map((line) => textWidth(line, header.descriptionSize))
    )
    return {
      x: anchor === 'middle' ? x - width / 2 : anchor === 'end' ? x - width : x,
      y: (region.lane ?? region).y,
      width,
      // A first-row top port stem ends 10px below the header.
      height: region.headerHeight - 4
    }
  })
  const placedEdges = routeFlowchartEdges(
    placedNodes,
    placedRegions,
    headerBlocks,
    data.edges,
    width,
    height,
    theme
  )
  return {
    width,
    height,
    nodes: placedNodes,
    regions: placedRegions,
    edges: placedEdges,
    theme,
    options
  }
}
