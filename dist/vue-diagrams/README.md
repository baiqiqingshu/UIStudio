# @ui-studio/vue-diagrams

Frontend Library Studio 的 Vue 3 图表库。鱼骨图提供十套预设和 PNG / JPEG / WebP / SVG 导出。安装 `ui-studio-vue-diagrams-1.6.0.tgz` 后按下例使用。

同时提供 `FlowchartDiagram`，支持活动 / 判断、区域分组、正交箭头连线、按连接优化的自动布局与多列分拆。输入格式为 `{ version: 1, nodes, regions?, edges }`。完整数据接口文档见仓库 `docs/flowchart-data.md`，包内 `schema/flowchart.schema.json` 提供 JSON Schema，可通过 `@ui-studio/vue-diagrams/schema` 访问。

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { FlowchartDiagram } from '@ui-studio/vue-diagrams'
import type { FlowchartData, FlowchartHandle } from '@ui-studio/vue-diagrams'
const chart = ref<FlowchartHandle | null>(null)
const flowData = ref<FlowchartData>({
  version: 1,
  regions: [{ id: 'team', label: '处理区域', description: '业务办理' }],
  nodes: [
    { id: 'start', type: 'start', label: '开始' },
    { id: 'task', type: 'activity', label: '处理任务', regionId: 'team' },
    { id: 'check', type: 'decision', label: '通过？', regionId: 'team' },
    { id: 'end', type: 'end', label: '结束' }
  ],
  edges: [
    { source: 'start', target: 'task' },
    { source: 'task', target: 'check' },
    { source: 'check', target: 'end', label: '是' },
    { source: 'check', target: 'task', label: '否', sourcePort: 'right', targetPort: 'right' }
  ]
})
</script>
<template>
  <FlowchartDiagram
    ref="chart"
    v-model:data="flowData"
    editable
    :options="{ maxNodesPerColumn: 5, terminalPlacement: 'aligned' }"
  />
  <button @click="chart?.download({ format: 'png', scale: 2 })">下载流程图</button>
</template>
```

流程图的 `defaultFlowchartPreset` 是 `yunlong`（云龙）。Vue、`renderFlowchartSvg`、`layoutFlowchart` 和 `resolveFlowchartTheme` 省略预设时都使用云龙。也可指定 `ocean`、`classic`、`forest`、`sunset`、`midnight` 或 `mono`（黑白）。主题与单个元素的显式 `fill` 可分别覆盖同类或单个图形的默认渐变。

组件默认只读，使用 `:data="flowData"` 即可。启用 `editable` 时，点击节点、可见标题、分区标题或说明、连线或标注即可修改文字。回车或失焦提交，Shift + 回车换行，Esc 取消。`update:data` 返回新的完整数据，不直接修改传入的对象。名称不可为空；清空可选标注会移除该文字。校验失败触发 `error`，编辑框不进入导出图。

流程图 Ref 同样提供 getSvg / exportImage / download；支持 `renderFlowchartSvg` 和 `layoutFlowchart` 纯函数及 Vue SSR。全局安装会注册两种组件。

流程图 `options` 可设置 `showTitle`（默认 false）、`maxNodeWidth`（默认 360）、`maxNodeHeight`（默认 320）、`regionGap`（默认 56）。图形尺寸超过上限时，文字先缩小再省略；全文保留在节点提示中。无背景使用 `theme.background: 'transparent'`。

`options.regionHeaderAlign` 控制泳道名称和说明的水平对齐：`'left'`（默认）、`'center'` 或 `'right'`。离线示例中可在「泳道样式 → 表头对齐」调整。起止节点位置由 `options.terminalPlacement` 单独控制。

所有主题默认用实心圆点表示开始、带环圆点表示结束。`options.startShape` 和 `options.endShape` 分别控制开始和结束形状，均可设为 `'dot'`（实心圆点）、`'ring'`（带环圆点）或 `'pill'`（胶囊形）。离线示例中可在「节点样式」分别选择「开始形状」和「结束形状」，颜色等按节点分类设置。

```vue
<script setup>
import { ref } from 'vue'
import { FishboneDiagram } from '@ui-studio/vue-diagrams'
const diagram = ref(null)
const data = {
  label: '项目延期',
  children: [
    { label: '需求', children: [{ label: '变更频繁' }] },
    { label: '资源', children: [{ label: '人力不足' }] }
  ]
}
</script>
<template>
  <FishboneDiagram
    ref="diagram"
    :data="data"
    preset="industrial"
    :theme="{ fontSize: 16, headWidth: 440 }"
  />
  <button @click="diagram.download({ format: 'png', scale: 2 })">下载</button>
</template>
```

Vue `^3.5.0`，无需引入 CSS。支持 ESM、CommonJS、类型声明和浏览器脚本 `vue-diagrams.global.js`（先加载提供 `Vue` 的全局脚本，库暴露 `UIStudioVueDiagrams`）。

鱼骨图必传 `data: FishboneNode`，支持 `preset`、`theme: Partial<FishboneTheme>` 和 `interactive`。预设有 `ocean`（默认）、`classic`、`forest`、`sunset`、`midnight`、`mono`（黑白），另有工业工艺图 `industrial`、黑白印刷 `print`、黑白鱼骨 `ink`、质量报告 `report`；后四种仅适用于鱼骨图。`mono` 采用五级灰色分支，其它预设可用 `branchColors` 指定分色。

选用 `preset="ink"` 可直接得到白底、黑字黑线的标准鱼头、扇形鱼尾、渐细主骨与分支、鱼鳍分类和圆点标记。默认字号 17 px、线宽 2.1 px，鱼头自动适宽。

`theme.background` 设置底色，`backgroundPattern` 选 `plain`（默认）、`grid`、`dots`，`patternColor` 指定图案颜色。透明无图案使用 `{ background: 'transparent', backgroundPattern: 'plain' }`。`headWidth` 为 240–960 像素，不传时按内容自动确定。

默认拖拽移动、滚轮或双指缩放，双击复位。`:interactive="false"` 关闭交互。鱼骨图 Ref 可调用 `zoomTo(1.25)`、`resetView()`，监听 `view-change` 接收 `{ x, y, scale }`。视图变化不影响整图导出。

点击鱼头、原因分类或原因节点（标签、卡片、骨刺与连接线）时，原生 `click` 事件冒泡触发节点回调。`@node-click` 与 `:node-click` 二选一。回调参数为 `FishboneNodeInfo`：`{ node, id?, label, path, role: 'head' | 'category' | 'cause', depth, level, parent, category }`，其中 `path` 是从根节点开始的索引路径，如 `[0, 2]`；`depth` 根为 0，`level` 为 `depth + 1`。SVG 节点元素带 `data-node-level`。拖动超过 5 像素不会触发点击，节点悬停时显示手型光标。

### 层级配色与单节点颜色

```ts
const theme = { colorStrategy: 'level', levelColors: ['#194f89', '#12605e', '#924635', '#635391'] }
const data = { label: '问题', children: [{ label: '原因', color: '#b42318' }] }
```

- `colorStrategy: 'branch'`（默认）按分类顺序循环 `branchColors`。`'level'` 让所有分支的同层节点同色：鱼头为第 1 层，分类第 2 层，原因从第 3 层起。
- `levelColors` 依次对应第 1、2、3… 层，超出数量循环；省略时用 `branchColors`。
- 优先级：节点 `color` > 层级色（仅 `level` 模式）> 原有分支与文字颜色。`color` 只作用于该节点的文字和连线、卡片、圆点，不向子节点继承。根节点颜色作用于鱼头文字、轮廓和细节，不改变主骨。
- 颜色须为非空的本地颜色字符串，不接受 `url()`。

`theme` 可独立覆盖六项 SVG 造型：

- `headStyle`: `fish` / `slim` / `shark` / `roundfish` / `carp` / `sunfish` / `triangle` / `rounded` / `label`
- `tailStyle`: `fork` / `fan` / `crescent` / `chevron`
- `spineStyle`: `tapered` / `vertebrae` / `double` / `line`
- `boneStyle`: `curved` / `tapered` / `jointed` / `straight`
- `categoryStyle`: `fin` / `pill` / `ribbon` / `outline`（一级分类）
- `causeStyle`: `dot` / `card` / `underline`（分类下第一层原因）

造型可任意组合，随 PNG / JPEG / WebP / SVG 一起导出。`FishboneAppearance` 类型和 `fishboneAppearanceOptions` 可供外部界面集成使用。

鱼头以浅色填充和细描边协调分支配色；`slim` 保留细长风格，`roundfish` / `carp` / `sunfish` / `triangle` 提供较高的大面积轮廓。眼睛使用小圆点，鱼鳃使用轻淡曲线；开口类型的嘴部融入轮廓。可通过 `headBackground` / `headTextColor` 调整鱼头和文字配色。

Ref：`getSvg(): string`、`exportImage(options): Promise<Blob>`、`download(options): Promise<void>`。

导出选项：`format: 'png' | 'jpeg' | 'webp' | 'svg'`（默认 png）、`scale: 0.1–4`（默认 2）、`quality: 0–1`（默认 0.92）、`filename`、`background`。

事件：`error(Error)`、`exported(Blob)`（调用 exportImage 成功后）、`node-click(FishboneNodeInfo)`。

也提供不依赖 DOM 的 `renderFishboneSvg(data, preset?, theme?)` 纯渲染函数，用于服务端；浏览器可用 `exportSvgImage` / `downloadSvgImage` 对生成的 SVG 做导出。

数据节点 `{ id?: string, label: string, color?: string, children?: FishboneNode[] }`。最多 500 节点、12 层，根问题最多 500 个 Unicode 码点，其他标签最多 120 个码点。CSS 颜色、字体族、字体大小、线宽、圆角、分支色均可覆盖。位图最大 32M 像素，超大图使用 SVG。

MIT License。
