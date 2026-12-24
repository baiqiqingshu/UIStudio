---
name: frontend-library-studio
description: "在 Vue 3 中接入 @ui-studio/vue-diagrams 鱼骨图（因果图、石川图）或分区流程图，复用样式控制面板，离线预览、复制 Vue 代码、缩放与导出图片。Use for Vue fishbone / Ishikawa diagrams, regional flowcharts, style controls, offline preview, SFC integration and SVG/PNG export with Frontend Library Studio."
---

# 接入鱼骨图与流程图

优先交付 **Vue 3.5 单文件组件**。使用成品包和下列模板，不引用仓库源码、工作台或其样式，不在新项目重新搭一套控件。

## 预览与安装

1. 双击本技能目录的 [index.html](./index.html)，无需服务器或网络。编辑示例标题、调整样式后，点「复制 Vue 代码」得到含当前数据和样式的独立 `.vue` 文件。「复制样式配置」输出 `{ preset, theme }` JSON；也可复制面板源码、数据 JSON、SVG 或下载 SVG / PNG。
2. 先找随技能或发布附件提供的 `ui-studio-vue-diagrams-1.4.0.tgz`。若只有 [Frontend Library Studio](https://github.com/baiqiqingshu/UIStudio) 仓库，在 `library/` 下依次执行 `npm ci`、`npm run build` 和 `npm run pack:lib`，从仓库根目录的 `dist/` 取安装包。把安装包放到已有 Vue 项目根目录，运行 `npm install ./ui-studio-vue-diagrams-1.4.0.tgz`。项目需有 `vue@^3.5.0`；不要假设组件包已发布到公共注册表。
3. 只展示图时直接粘贴复制的组件。需要样式控制时，点「复制带面板示例」得到带双向绑定的 Vue 宿主，再用「复制面板源码」将 [FishboneStylePanel.vue](./assets/FishboneStylePanel.vue) 放在宿主同目录。要完整的预览、复制和下载按钮，可直接使用 [FishboneExample.vue](./assets/FishboneExample.vue) 作为宿主。

## 推荐写法：宿主持有状态，面板双向绑定

```vue
<script setup lang="ts">
import { ref, useTemplateRef } from 'vue'
import {
  FishboneDiagram,
  type FishboneHandle,
  type FishboneNode,
  type FishbonePreset,
  type FishboneTheme
} from '@ui-studio/vue-diagrams'
import FishboneStylePanel from './FishboneStylePanel.vue'

const diagram = useTemplateRef<FishboneHandle>('diagram')
const data: FishboneNode = {
  label: '机加工尺寸超差',
  children: [
    { label: '刀具', children: [{ label: '刀尖磨损未补偿' }] },
    { label: '装夹', children: [{ label: '定位面未清洁' }] }
  ]
}
const preset = ref<FishbonePreset>('ink')
const theme = ref<Partial<FishboneTheme>>({})
const scale = ref(1)
function zoom(delta: number) {
  diagram.value?.zoomTo(Math.min(4, Math.max(0.5, scale.value + delta)))
}
</script>

<template>
  <FishboneDiagram
    ref="diagram"
    :data="data"
    :preset="preset"
    :theme="theme"
    @view-change="scale = $event.scale"
  />
  <button type="button" @click="zoom(-0.25)">缩小</button>
  {{ Math.round(scale * 100) }}%
  <button type="button" @click="zoom(0.25)">放大</button>
  <button type="button" @click="diagram?.resetView()">复位</button>
  <FishboneStylePanel v-model:preset="preset" v-model:theme="theme" />
</template>
```

- 用业务数据替换示例。`validateTree` 校验非空 `label`、可选 `id` 和递归 `children`；含根最多 500 个节点、12 层，不可循环或复用节点引用。根标题最多 500 个 Unicode 码点，其余标签最多 120 个。
- 保存 `{ preset, theme }`，不要修改内置预设。面板用 `resolveTheme` 展示实际值，替换覆盖对象，切预设时清空覆盖。鱼骨图有 `industrial` 工艺图纸、`print` 黑白印刷、`ink` 黑白鱼骨、`report` 质量报告及下列五种通用预设。
- 离线示例默认展示 `ink`：黑白标准鱼形、扇形尾、渐细主骨和分支、鱼鳍标签、圆点，字号 17 px、线宽 2.1 px。方框鱼头用 `print`。库未传预设时仍为 `ocean`。
- `theme.headWidth` 取 240–960，省略即自动；`background: 'transparent'` 可与 `backgroundPattern`（`plain` / `grid` / `dots`）及 `patternColor` 组合。用单色数组如 `branchColors: ['#194f89']` 统一同级分支。
- 默认支持拖动和双指缩放，`@view-change` 返回 `{ x, y, scale }`；`zoomTo` 接收 0.5–4 的绝对倍数，`:interactive="false"` 关闭交互。视图变换不裁切导出的完整图。
- 复制和下载直接复用完整宿主的按钮与处理函数，例如 `@click="copy('样式配置')"`、`@click="download('png')"`。剪贴板被拒绝时先尝试选区复制，失败则保留可供手动复制的文本。
- 仅宿主的「复制面板源码」用 Vite 的 `./FishboneStylePanel.vue?raw`；面板本身不依赖 `?raw`。不支持该导入时，移除这项导入、对应的 `sources` 条目及按钮。

## 分区流程图

```vue
<script setup lang="ts">
import { FlowchartDiagram, type FlowchartData } from '@ui-studio/vue-diagrams'

const flow: FlowchartData = {
  version: 1,
  regions: [{ id: 'qa', label: '质量检验' }],
  nodes: [
    { id: 'in', type: 'start', label: '送检' },
    { id: 'check', type: 'activity', regionId: 'qa', label: '检验首件' },
    { id: 'out', type: 'end', label: '记录结果' }
  ],
  edges: [{ source: 'in', target: 'check' }, { source: 'check', target: 'out' }]
}
</script>

<template>
  <FlowchartDiagram :data="flow" preset="ocean" />
</template>
```

流程图只用 `ocean`、`classic`、`forest`、`sunset`、`midnight`，不套用鱼骨图面板。`validateFlowchart` 限制为 200 个节点、400 条边、30 个区域，标签最多 120 个码点。ID 同类唯一，边必须引用已有节点。`start` / `end` 各最多一个且不设 `regionId`；`activity` / `decision` 可归入已有区域。

## 导出、SSR 与无构建环境

- 两种图实例都提供 `getSvg()`、`exportImage({ format })`（返回 `Promise<Blob>`）和 `download({ format })`。支持 `svg`、`png`、`jpeg`、`webp`；位图倍率 0.1–4，单边最多 16384 像素、总计最多 3200 万像素。超限时减小倍率或用 SVG。
- SSR 直接调用 `renderFishboneSvg(data, preset, theme)` 或 `renderFlowchartSvg(flow, preset, theme, options)` 得到 SVG 字符串，传实际值而非 `ref`。位图、下载和剪贴板操作留在浏览器。
- 仅无打包工具的旧页面才考虑原生 script：先加载 Vue 3.5 全局版，再加载 `dist/vue-diagrams/vue-diagrams.global.js`（`Vue` → `UIStudioVueDiagrams`）。不要为此另写一份 HTML 示例。
