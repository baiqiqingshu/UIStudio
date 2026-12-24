import type { FlowchartData } from './types'

interface TextTarget {
  label: string
  text: string
  element: Element
  apply: (value: string) => FlowchartData
}

export function textTarget(target: Element, data: FlowchartData): TextTarget | undefined {
  const element = target.closest('[data-node-id],[data-region-field],[data-edge-index],[data-flow-title]')
  if (!element) return
  const id = element.getAttribute('data-node-id')
  if (id !== null) {
    const node = data.nodes.find((item) => item.id === id)
    if (!node) return
    return {
      label: '编辑节点文字',
      text: node.label,
      element: element.querySelector('text') ?? element,
      apply: (value) => ({
        ...data,
        nodes: data.nodes.map((item) => item === node ? { ...item, label: value } : item)
      })
    }
  }
  const field = element.getAttribute('data-region-field')
  if (field === 'label' || field === 'description') {
    const regionId = element.closest('[data-region-id]')?.getAttribute('data-region-id')
    const region = data.regions?.find((item) => item.id === regionId)
    if (!region) return
    return {
      label: field === 'label' ? '编辑区域名称' : '编辑区域说明',
      text: region[field] ?? '',
      element,
      apply: (value) => ({
        ...data,
        regions: data.regions?.map((item) => {
          if (item !== region) return item
          return field === 'label' ? { ...item, label: value } : { ...item, description: value || undefined }
        })
      })
    }
  }
  if (element.hasAttribute('data-edge-index')) {
    const index = Number(element.getAttribute('data-edge-index'))
    const edge = data.edges[index]
    if (!edge) return
    return {
      label: '编辑连线标注',
      text: edge.label ?? '',
      element,
      apply: (value) => ({
        ...data,
        edges: data.edges.map((item, i) => i === index ? { ...item, label: value || undefined } : item)
      })
    }
  }
  if (element.hasAttribute('data-flow-title')) {
    return {
      label: '编辑流程图标题',
      text: data.title ?? '',
      element,
      apply: (value) => ({ ...data, title: value || undefined })
    }
  }
}
