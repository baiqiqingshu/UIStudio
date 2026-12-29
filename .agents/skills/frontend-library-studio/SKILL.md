---
name: frontend-library-studio
description: "在 Vue 3.5 中接入 @ui-studio/vue-diagrams 云龙分区流程图或鱼骨图（因果图、石川图），原位编辑流程图文字、调整样式、离线预览、复制 Vue 代码与数据、导出图片。Use for editable regional flowcharts, Vue fishbone / Ishikawa diagrams, style controls, offline preview, SFC integration and SVG/PNG export with Frontend Library Studio."
---

# 接入流程图与鱼骨图

优先交付 **Vue 3.5 单文件组件**。使用成品包和下列模板，不引用仓库源码、工作台或其样式，不在新项目重新搭一套控件。

## 预览与安装

1. 双击本技能目录的 [index.html](./index.html)，无需服务器或网络。默认打开[流程图](./index.html#flowchart)，顶部可切换到[鱼骨图](./index.html#fishbone)。[Examples.vue](./assets/Examples.vue) 负责导航，同一页面内切换保留两张图的修改。刷新或关闭前，点「复制 Vue 代码」，将含当前数据和样式的组件粘贴到 `.vue` 文件，也可复制数据 JSON 或下载 SVG / PNG。
2. 先找随技能或发布附件提供的 `ui-studio-vue-diagrams-1.6.0.tgz`。若只有 [Frontend Library Studio](https://github.com/baiqiqingshu/UIStudio) 仓库，在 `library/` 下依次执行 `npm ci`、`npm run build` 和 `npm run pack:lib`，从仓库根目录的 `dist/` 取安装包。把安装包放到已有 Vue 项目根目录，运行 `npm install ./ui-studio-vue-diagrams-1.6.0.tgz`。项目需有 `vue@^3.5.0`；不要假设组件包已发布到公共注册表。
3. 只需要图表时粘贴复制的组件。要保留文字、样式、复制和下载控件，按图表类型复用下列宿主，无需引入导航。

## 分区流程图：默认云龙

[FlowchartExample.vue](./assets/FlowchartExample.vue) 是完整的采购审批示例，只依赖 Vue 和成品包。最小可编辑组件：

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { FlowchartDiagram, type FlowchartData } from '@ui-studio/vue-diagrams'

const data = ref<FlowchartData>({
  version: 1,
  title: '采购申请审核',
  regions: [{ id: 'finance', label: '财务部门', description: '核对可用额度' }],
  nodes: [
    { id: 'start', type: 'start', label: '开始' },
    { id: 'review', type: 'activity', regionId: 'finance', label: '审核采购申请' },
    { id: 'end', type: 'end', label: '结束' }
  ],
  edges: [
    { source: 'start', target: 'review' },
    { source: 'review', target: 'end', label: '通过' }
  ]
})
</script>

<template>
  <FlowchartDiagram v-model:data="data" editable :options="{ showTitle: true, regionHeaderAlign: 'center' }" />
</template>
```

- `editable` 开启原位编辑。点击标题、节点、分区名称或说明可改文字，点击连线或标注可改连线文字。回车或失焦提交，Esc 撤销。`update:data` 返回校验后的完整 `FlowchartData`，`v-model:data` 据此替换 `data.value`。外部控件和保存操作都应读取最新数据；用 `@error` 提示错误。只读展示用 `:data="data"` 并移除 `editable`。
- 离线示例中，在「泳道样式 → 表头对齐」设置泳道名称和说明的水平对齐。Vue 中用 `options.regionHeaderAlign`，可选 `'left'`（默认）、`'center'` 或 `'right'`。要调整起止节点位置，请改用 `options.terminalPlacement`。
- 所有主题默认用实心圆点表示开始、带环圆点表示结束。`options.startShape` 和 `options.endShape` 分别控制开始和结束形状，均可设为 `'dot'`（实心圆点）、`'ring'`（带环圆点）或 `'pill'`（胶囊形）。离线示例中可在「节点样式」分别选择「开始形状」和「结束形状」，颜色等按节点分类设置。
- `FlowchartDiagram` 和流程图示例默认都用 `defaultFlowchartPreset`（`yunlong`，云龙），也可传 `preset` 选择 `ocean`、`classic`、`forest`、`sunset`、`midnight`、`mono`。两种图均可使用 `mono`（黑白），白底、灰阶线条和深灰文字。用 `theme` 传 `FlowchartThemeOverrides` 覆盖样式，不改 `flowchartThemes.yunlong` 等内置对象。流程图的节点设置按活动、判断、开始、结束分别生效。可调画布、字体、线宽、字重、活动圆角、泳道表头与说明、连线标注、虚线和箭头；布局设置包含跨线桥、间距、列容量和对齐。切换预设清除样式覆盖，保留布局和文字；复制 Vue 代码携带当前数据、预设、主题和布局。宿主「重置样式」时清空样式覆盖，保留数据。
- `validateFlowchart` 要求 `version: 1`，最多 200 个节点、400 条边、30 个分区。文字非空且最多 120 个 Unicode 码点，不需要的可选文字字段可省略。ID 同类唯一，边必须引用已有节点。`start` / `end` 各最多一个且不设 `regionId`；`activity` / `decision` 可归入已有分区。

## 鱼骨图：宿主持有状态，面板双向绑定

完整宿主是 [FishboneExample.vue](./assets/FishboneExample.vue)，与 [FishboneStylePanel.vue](./assets/FishboneStylePanel.vue) 放在同一目录。也可在鱼骨图页点「复制带面板示例」和「复制面板源码」只接入样式控制。「复制样式配置」输出 `{ preset, theme }` JSON。鱼骨图面板不用于流程图。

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
- 保存 `{ preset, theme }`，不要修改内置预设。面板用 `resolveTheme` 展示实际值，替换覆盖对象，切预设时清空覆盖。鱼骨图有 `industrial` 工艺图纸、`print` 黑白印刷、`ink` 黑白鱼骨、`report` 质量报告及上述六种通用预设，不用 `yunlong`。
- 鱼骨图离线示例默认展示 `ink`：黑白标准鱼形、扇形尾、渐细主骨和分支、鱼鳍标签、圆点，字号 17 px、线宽 2.1 px。方框鱼头用 `print`。`FishboneDiagram` 未传预设时仍为 `ocean`。
- `theme.headWidth` 取 240–960，省略即自动；`background: 'transparent'` 可与 `backgroundPattern`（`plain` / `grid` / `dots`）及 `patternColor` 组合。用单色数组如 `branchColors: ['#194f89']` 统一同级分支。
- `theme.colorStrategy` 默认 `'branch'`（按分类）；设为 `'level'` 时各分支同层同色。`theme.levelColors` 从第 1 层（鱼头）起依次对应，超出循环，省略时用 `branchColors`。节点数据的 `color` 优先于两种策略，只作用于该节点，不向子节点继承；根节点 `color` 不改变主骨。面板的「色彩策略」切换按层级后可编辑 1–12 个层级色。示例中点击节点可改色或「恢复默认」，颜色随复制的数据与 Vue 代码带出。
- 默认支持拖动和双指缩放，`@view-change` 返回 `{ x, y, scale }`；`zoomTo` 接收 0.5–4 的绝对倍数，`:interactive="false"` 关闭交互。视图变换不裁切导出的完整图。
- 节点回调由原生 `click` 事件冒泡触发，`@node-click="onNodeClick"` 与 `:node-click="onNodeClick"` 二选一。回调参数为 `{ node, id?, label, path, role: 'head' | 'category' | 'cause', depth, level, parent, category }`。`path` 是从根节点开始的索引数组（根为 `[]`，分类为 `[i]`，原因为 `[i, j, ...]`），另有 `level`（`depth + 1`，鱼头为 1），点击标签、分类色块、原因卡片或骨刺连接线均可触发；拖动超过 5 像素不会误触发。
- 复制和下载直接复用完整宿主的按钮与处理函数，例如 `@click="copy('样式配置')"`、`@click="download('png')"`。剪贴板被拒绝时先尝试选区复制，失败则保留可供手动复制的文本。
- 仅宿主的「复制面板源码」用 Vite 的 `./FishboneStylePanel.vue?raw`；面板本身不依赖 `?raw`。不支持该导入时，移除这项导入、对应的 `sources` 条目及按钮。

## 导出、SSR 与无构建环境

- 两种图实例都提供 `getSvg()`、`exportImage({ format })`（返回 `Promise<Blob>`）和 `download({ format })`。支持 `svg`、`png`、`jpeg`、`webp`；位图倍率 0.1–4，单边最多 16384 像素、总计最多 3200 万像素。超限时减小倍率或用 SVG。
- SSR 直接调用 `renderFishboneSvg(data, preset, theme)` 或 `renderFlowchartSvg(data, preset, theme, options)` 得到 SVG 字符串，传实际值而非 `ref`。位图、下载和剪贴板操作留在浏览器。
- 仅无打包工具的旧页面才考虑原生 script：先加载 Vue 3.5 全局版，再加载 `dist/vue-diagrams/vue-diagrams.global.js`（`Vue` → `UIStudioVueDiagrams`）。不要为此另写一份 HTML 示例。
