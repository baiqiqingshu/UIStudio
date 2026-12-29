# Frontend Library Studio

前端库工作室。Vue 3 鱼骨图与流程图支持交互预览、结构化数据、纯 SVG 渲染和图片导出。

**1.6.0 鱼骨图配色**：`theme.colorStrategy` 可选 `'branch'`（默认，按分类）或 `'level'`（同层同色；鱼头第 1 层，分类第 2 层）。层级色取 `theme.levelColors`，省略时用 `branchColors`，超出数量循环。节点 `color` 优先于两种策略，只作用于该节点，不向子节点继承。点击回调新增 `level`。示例页点击节点即可改色或恢复默认。

**1.5.0 流程图**：默认使用云龙主题。需要沿用旧配色时显式传 `preset="ocean"`；鱼骨图默认值不变。两种图均新增 `preset="mono"`（黑白），流程图按部门绘制连续共边泳道。

**升级到 1.4.0**：旧用户需将项目依赖和导入语句中的 `@ui-studio/fishbone` 改为 `@ui-studio/vue-diagrams`。

- **想直接体验或复制代码**：下载并打开 [skill 内的单文件示例](.agents/skills/frontend-library-studio/index.html)。Vue 和图表库都已内联，离线可用。默认打开流程图，可切换至鱼骨图。
- **接入已有 Vue 项目**：优先使用 [Vue 样式面板](.agents/skills/frontend-library-studio/assets/FishboneStylePanel.vue) 和 [完整示例](.agents/skills/frontend-library-studio/assets/FishboneExample.vue)，无需重新制作背景、鱼头、线条等设置界面。[Agent 接入指引](.agents/skills/frontend-library-studio/SKILL.md)。
- **可编辑流程图**：使用 [流程图 Vue 示例](.agents/skills/frontend-library-studio/assets/FlowchartExample.vue)。只读展示用 `<FlowchartDiagram :data="flow" />`；启用编辑用 `<FlowchartDiagram v-model:data="flow" editable />`，`flow` 为可写的 `ref<FlowchartData>`。
- **只要库**：取 [dist/vue-diagrams](dist/vue-diagrams) 或安装发行版的 `.tgz`。不依赖工作台或源码目录。

[更名与接入说明](docs/vue-diagrams.md) · [工程目录与命令](docs/project-layout.md)

## 开发工作台

使用 Node.js 22.12+ 和 npm。`library/` 与 `demo/` 各自安装依赖。首次开发从仓库根目录开始，先构建库，再安装工作台：

```sh
cd library
npm ci
npm run build        # 仅构建库，输出到仓库根目录的 dist/vue-diagrams

cd ../demo
npm ci
npm run typecheck
npm run build        # 构建工作台，输出到 demo/dist
npm run dev          # http://127.0.0.1:5173
```

工作台以 `file:../dist/vue-diagrams` 消费成品，不使用源码别名。修改 `library/packages/vue-diagrams/` 后，在 `library/` 下重新运行 `npm run build`，再刷新工作台。

以下命令均在 `library/` 下执行。运行浏览器检查前需已在 `demo/` 安装依赖：

```sh
npm run build:skill  # 用当前成品库和技能中的 Vue 文件生成离线 HTML
npm run pack:lib     # 将成品库打包到仓库根目录的 dist/
npm run check        # 构建库和技能，执行库类型检查、单元检查及 ESM/CJS/SSR 验证
npx playwright install chromium
npm run test:e2e     # 自动启动 ../demo 并执行浏览器检查
```

离线 HTML 由脚本生成，请编辑 `.agents/skills/frontend-library-studio/assets/*.vue`，不要手改打包结果。

![演示工作台](docs/preview.png)

## Demo 功能

- **流程图工作台**：活动（方形 / 椭圆）、菱形判断、带标注的区域、箭头折线与分支回流；结构编辑和 JSON 编辑均可用。
- 点击图中的节点、标题、区域文字或连线标注开始编辑。回车或失焦提交，Shift + 回车换行，Esc 取消。校验失败时保留原图；图内标题默认隐藏，仍可从外部修改。
- 区域横排、区域内竖排、密集区域分列、连接关系优化行对齐；默认开始置顶、结束置底，纵向对齐。
- `options.regionHeaderAlign` 控制泳道名称和说明的水平对齐：`'left'`（默认）、`'center'` 或 `'right'`，不影响起止节点位置。离线示例中可在「泳道样式 → 表头对齐」调整。
- 流程图可配置每列节点上限、布局策略，按图形类型调整颜色、文字字体、字号及字重。独立自动保存，不覆盖鱼骨图数据。
- 流程图标题默认隐藏，支持标题开关、图形最大宽高和区域间距设置；可选择无背景并导出透明图片。
- 两种工作台均支持粘贴色值、系统调色盘和 30 种精选颜色；鱼头支持浅色细描边的弧面、开口、高身三角与细长轮廓，并提供可点击预览。

直接访问 http://127.0.0.1:5173/#flowchart ，或使用顶部图表选择器 / 左侧入口切换。

流程图接口详见 [结构化数据 v1 与 Vue 接入](docs/flowchart-data.md)，机读格式为 [JSON Schema](dist/vue-diagrams/schema/flowchart.schema.json)。`FlowchartDiagram`、`renderFlowchartSvg` 和 `layoutFlowchart` 均从 `@ui-studio/vue-diagrams` 导出。

![流程图工作台](docs/flowchart-preview.png)

鱼骨图工作台：

- 三组示例：产品质量分析（6M）、项目延期复盘、用户流失分析。
- 结构编辑：修改名称（失焦后应用）、添加任意层子节点、删除节点、折叠分支。
- JSON 编辑：粘贴或修改完整树结构，点击「应用数据」后校验。错误输入不会覆盖当前图表。
- 十套鱼骨图主题，包含黑白、工艺图纸、黑白印刷、黑白鱼骨和质量报告。
- 画布缩放、全屏、数据概览、JSON 下载、图片导出倍率与质量设置。
- 自动保存到当前浏览器的 localStorage，刷新后恢复；「重置示例」恢复选中的内置示例。
- Vue 集成代码展示和复制；桌面及移动端响应式布局。

## 在其他 Vue 项目中安装

在 `library/` 下构建库后运行 `npm run pack:lib`，从仓库根目录的 `dist/` 取安装包。也可直接使用发布附件。将安装包放到使用方的项目根目录后运行：

```sh
npm install ./ui-studio-vue-diagrams-1.6.0.tgz
```

需要 Vue `^3.5.0`。包内有 ESM、CommonJS、TypeScript 声明及浏览器全局脚本。Vue 是 peer dependency，库本身不打包 Vue，无需额外引入 CSS。原生页面先引入 Vue 3 完整全局版，再加载 `dist/vue-diagrams/vue-diagrams.global.js`，导出位于 `window.UIStudioVueDiagrams`。推荐写法是 Vue 单文件组件：

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { FishboneDiagram } from '@ui-studio/vue-diagrams'
import type { FishboneNode, FishboneHandle } from '@ui-studio/vue-diagrams'

const diagram = ref<FishboneHandle | null>(null)
const data: FishboneNode = {
  label: '项目交付延期',
  children: [
    { label: '需求', children: [{ label: '需求变更', children: [{ label: '缺少变更评估' }] }] },
    { label: '资源', children: [{ label: '人力不足' }] }
  ]
}
async function save() {
  await diagram.value?.download({ format: 'png', scale: 2, filename: '项目分析' })
}
</script>

<template>
  <FishboneDiagram
    ref="diagram"
    :data="data"
    preset="industrial"
    :theme="{ fontSize: 16, headWidth: 440, backgroundPattern: 'plain' }"
    @error="console.error"
  />
  <button @click="save">下载 PNG 图片</button>
</template>
```

全局安装：

```ts
import VueDiagrams from '@ui-studio/vue-diagrams'
app.use(VueDiagrams)
```

## 组件 API

| Prop          | 类型                     | 默认值  | 说明                                                                                               |
| ------------- | ------------------------ | ------- | -------------------------------------------------------------------------------------------------- |
| `data`        | `FishboneNode`           | 必传    | 根节点为问题，一级节点为原因分类，后续节点为分层原因                                               |
| `preset`      | `FishbonePreset`         | `ocean` | `ocean` / `classic` / `forest` / `sunset` / `midnight` / `industrial` / `print` / `ink` / `report` / `mono` |
| `theme`       | `Partial<FishboneTheme>` | `{}`    | 覆盖当前主题中的任意样式项                                                                         |
| `interactive` | `boolean`                | `true`  | 拖动、缩放等交互；`false` 用于静态嵌入                                                             |
| `nodeClick`   | `(info: FishboneNodeInfo) => void` | — | 节点回调由原生 `click` 事件冒泡触发，`@node-click` 与 `:node-click` 二选一 |

需要传统鱼形黑白图时，直接写 `<FishboneDiagram :data="data" preset="ink" />`。黑白鱼骨（`ink`）使用白底黑线、17 px 字号和 2.1 px 线宽，鱼头宽度自动适配；黑白印刷（`print`）保留方框鱼头和直线分支。

```ts
interface FishboneNode {
  id?: string
  label: string
  children?: FishboneNode[]
}

interface FishboneTheme {
  background: string
  spineColor: string
  branchColors: string[]
  textColor: string
  mutedColor: string
  headBackground: string
  headTextColor: string
  fontFamily: string
  fontSize: number
  lineWidth: number
  nodeRadius: number
  headWidth?: number
  backgroundPattern?: 'plain' | 'grid' | 'dots'
  patternColor?: string
}
```

颜色可传 CSS 颜色值。`theme.background` 控制底色，透明底使用 `'transparent'`；`backgroundPattern` 可选 `plain`（默认）、`grid`、`dots`，图案色用 `patternColor` 设置。需要完全透明时同时使用 `plain`。导出按原始 SVG 保留图案，`ExportOptions.background` 只覆盖底色。

默认主题同层分支等色；黑白（`mono`）使用五级灰色，其他主题也可传入多色 `branchColors` 循环分配。`headWidth` 省略时按文字和轮廓自动确定，设置时范围为 240–960 像素。`fontSize` 上限 40、`lineWidth` 上限 12、`nodeRadius` 上限 40。所有鱼骨图主题均可独立覆盖下列造型。

![鱼头造型](docs/head-styles.png)

| 造型字段        | 可选值                                                                                          | 说明                                                             |
| --------------- | ----------------------------------------------------------------------------------------------- | ---------------------------------------------------------------- |
| `headStyle`     | `fish` / `slim` / `shark` / `roundfish` / `carp` / `sunfish` / `triangle` / `rounded` / `label` | 弧面、细长、开口、高身圆角三角、水滴、扇面、极简三角、胶囊、方框 |
| `tailStyle`     | `fork` / `fan` / `crescent` / `chevron`                                                         | 双叉、扇形、月牙、折线鱼尾                                       |
| `spineStyle`    | `tapered` / `vertebrae` / `double` / `line`                                                     | 流线脊骨、分节脊椎、双线、单线                                   |
| `boneStyle`     | `curved` / `tapered` / `jointed` / `straight`                                                   | 弧形、渐细、关节、直线骨刺                                       |
| `categoryStyle` | `fin` / `pill` / `ribbon` / `outline`                                                           | 根节点下一级分类的鱼鳍、胶囊、丝带、描边标签                     |
| `causeStyle`    | `dot` / `card` / `underline`                                                                    | 分类下第一层原因的圆点、卡片、下划线连接                         |

```vue
<FishboneDiagram
  :data="data"
  preset="ocean"
  :theme="{
    headStyle: 'fish',
    tailStyle: 'fan',
    spineStyle: 'vertebrae',
    boneStyle: 'curved',
    categoryStyle: 'fin',
    causeStyle: 'card'
  }"
/>
```

所有造型使用独立 SVG 路径绘制，不依赖外部图片、CSS、滤镜或全局 ID；预览与四种图片导出使用相同几何。弧形及关节骨刺的原因连接点跟随曲线计算，长文字自动换行。

鱼头默认采用浅色填充、细描边和深色文字，与各分类的配色保持协调。`slim` 为原有细长风格的改进版本；高身轮廓提供更多面积。文字会避开眼睛、鱼鳃及嘴部缺口。选择器与轮廓预览均支持切换，色块与文字颜色仍可独立调整。

| Ref 方法                | 返回值          | 说明                              |
| ----------------------- | --------------- | --------------------------------- |
| `getSvg()`              | `string`        | 获取独立 SVG 源码                 |
| `exportImage(options?)` | `Promise<Blob>` | 生成图片 Blob，方便上传或自行处理 |
| `download(options?)`    | `Promise<void>` | 生成图片并触发浏览器下载          |
| `zoomTo(scale)`         | `void`          | 0.5–4 倍，中心缩放                |
| `resetView()`           | `void`          | 复位至 100%                       |

| 导出参数     | 默认值     | 说明                                       |
| ------------ | ---------- | ------------------------------------------ |
| `format`     | `png`      | `png` / `jpeg` / `webp` / `svg`            |
| `filename`   | `fishbone` | 文件名，自动追加扩展名、清理非法文件名字符 |
| `scale`      | `2`        | 位图尺寸倍率，范围 0.1–4，SVG 始终为矢量   |
| `quality`    | `0.92`     | JPEG / WebP 编码质量，范围 0–1             |
| `background` | 图表背景   | 导出背景覆盖；透明 JPEG 自动垫白           |

事件：`error(Error)` 在数据、主题或导出失败时触发；`exported(Blob)` 在 `exportImage()` 成功时触发；`node-click(FishboneNodeInfo)` 在点击鱼头、原因分类或原因节点时触发。导出异常仍会 reject，调用方应捕获。拖动平移、滚轮或双指缩放，Shift + 滚轮横移，双击复位。`view-change` 事件提供 `{ x, y, scale }`。`:interactive="false"` 适合静态文档，预览缩放不改变导出内容。

节点点击返回 `FishboneNodeInfo`，包含 `node`（原始节点对象）、`id`、`label`、`path`（从根节点开始的索引路径，如 `[0, 2]`）、`role`（`head` / `category` / `cause`）、`depth`、`parent` 与 `category`（所属一级分类）。拖动超过 5 像素后释放不会误触发点击。

```vue
<FishboneDiagram :data="data" @node-click="(info) => console.log(info.path, info.label)" />
```

## 独立渲染与服务端

```ts
import { renderFishboneSvg, validateTree, exportSvgImage } from '@ui-studio/vue-diagrams'

validateTree(data)
const svg = renderFishboneSvg(data, 'forest', { fontSize: 16 })
// 浏览器端将 SVG 编码成图片
const blob = await exportSvgImage(svg, { format: 'webp', quality: 0.9 })
```

`renderFishboneSvg` 为不依赖 DOM 的纯函数，支持服务端渲染。标签与样式属性均进行 XML 转义。`exportSvgImage` / `downloadSvgImage` 也可独立导入；位图编码与下载需要浏览器。

## 数据与图片边界

- 支持最多 **500 个节点、12 层、根问题 500 个 Unicode 码点、其他标签 120 个码点**，防止异常数据导致布局失控；拒绝循环和重复对象引用。
- 长文字自动换行，布局随节点数量增高、随分类数量和深度增宽。根节点没有 children 时仍能显示问题。
- 大图建议使用 SVG；位图每边最多 16,384 像素、总计最多 3,200 万像素，超出时提示降低倍率。
- PNG / JPEG / WebP 使用浏览器原生 Canvas 编码；浏览器不支持某种格式时明确报错。JPEG 不支持透明度。
- 字体使用当前系统字体；跨设备显示可能有少量差异。导出会等待浏览器字体就绪，SVG 文件保留字体族而不嵌入字体。

## 目录与根文件

`library/` 和 `demo/` 是独立的 npm 项目，各自维护 `package.json` 和 `package-lock.json`。把工作台单独取出时，需保留相对位置的成品目录，或改为安装发布包。

| 目录                                      | 用途                                                    |
| ----------------------------------------- | ------------------------------------------------------- |
| `library/packages/vue-diagrams/`          | 图表库源码、类型、Schema 和独立构建配置                 |
| `dist/vue-diagrams/`                      | 可单独交付的库，含模块、浏览器脚本、类型声明和包说明    |
| `demo/`                                   | 工作台；`demo/dist/` 是工作台的网页构建结果，不是库     |
| `.agents/skills/frontend-library-studio/` | Agent 接入说明、可复用 Vue 面板和离线单 HTML            |
| `library/scripts/`                        | 生成离线示例和鱼头预览，验证成品包                      |
| `library/tests/`                          | 现有单元与浏览器检查                                    |
| `docs/`                                   | 实施说明、数据格式和预览图                              |
| `.github/workflows/`                      | 推送或发起 PR 时自动检查                                |

CI 先在 `library/` 安装依赖并运行 `npm run check`，再在 `demo/` 安装依赖、构建并检查类型，最后回到 `library/` 执行浏览器检查。

本地 `node_modules/`、`test-results/` 和 `*.tgz` 不随 Git 交付。运行工作台或离线示例不需要本地保留安装包。

MIT License。
