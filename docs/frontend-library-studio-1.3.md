# Frontend Library Studio 1.3 实施方案

> 历史版本记录。1.4.0 起请参阅 [Vue Diagrams 更名说明](vue-diagrams.md) 和 [当前工程命令](project-layout.md)。

实施前依据：当前仓库的 Vue 源码、Vite 配置、包清单和发布脚本。项目英文名为 Frontend Library Studio，保留 `@ui-studio/fishbone` 的消费端导入名和工作台的本地存储键，避免已有集成或数据失效。

## 目录与交付

- `packages/fishbone/` 仅负责库的源码与构建，独立生成 `dist/fishbone/`。该目录是可单独复制、`npm pack` 的成品包，含 ESM、CommonJS、浏览器全局 `FishboneVue`、声明、JSON Schema 和许可。Vue 由使用方提供。
- `demo/web/` 承接原 Vue 工作台，仅依赖成品包，不再通过 Vite 或 TypeScript 别名访问库源码。工作台产物和库产物分开。
- 根目录的 npm 工作区仅统一依赖、构建与检查。`npm run pack:lib` 按需把安装包写到 `dist/`，不放在仓库根目录或 `dist/fishbone/` 包内。日常运行不需要保留 `.tgz`。
- `.agents/skills/frontend-library-studio/` 以 Vue 3 单文件组件为首选接入方式，附可复用样式面板和示例代码。单 HTML 直接放在 skill 内，从同一套 Vue 示例和本地构建生成，可离线打开；不在 demo 下重复维护。提供复制 Vue 代码、配置、数据、SVG、重置、缩放和导出操作。

## 鱼骨图

- 将拖动、滚轮缩放、触控和复位收进 `FishboneDiagram`，默认开启；`interactive=false` 用于静态嵌入。视图变化只影响预览，导出和 SSR 保留完整 SVG。工作台复用这套交互。
- 保留 `theme.background`，新增 `backgroundPattern`（`plain`、`grid`、`dots`）和 `patternColor`。支持透明底、自定义颜色及切换，背景随图导出。
- 在原五套样式上增加 `industrial`、`print`、`ink`、`report`。所有预设让同级分支等色等权，显式传入 `branchColors` 才按业务配色；流程图仍使用自己的五套样式。
- `ink`（黑白鱼骨）按用户提供的样式加入内置预设：白底纯色、黑色线条与文字、自动宽度标准鱼头、扇形尾、渐细主骨与分支、鱼鳍标签和圆点，字号 17 px、线宽 2.1 px。离线示例首选 `ink`；原 `print` 保留方框鱼头，未指定预设时库仍使用 `ocean`。截图的 80% 仅是预览倍率。
- 根问题上限提高到 500 个 Unicode 码点，其他节点保持 120。鱼头按文本和轮廓自适应，`theme.headWidth` 可手动指定 240 到 960 像素；留出鱼骨和文字空间，预览、编辑与导出一致。

## 验收与发布

按用户要求不新增测试代码。核对独立包、Vue 工作台和 skill 单文件在桌面与窄屏下的行为，并同步使用文档。目标版本 `v1.3.0`，通过现有 GitHub 仓库交付安装包及离线示例，不假定 npm 公共注册表已发布。

## 已实现的接入路径

![黑白鱼骨预设、Vue 复制入口与样式面板](./skill-preview.png)

1. [打开离线示例](../.agents/skills/frontend-library-studio/index.html)，选择工业主题、底纹和鱼头尺寸。点「复制 Vue 代码」得到保留当前问题数据和样式的展示组件；复制 SVG 或下载图片得到完整图，不是视口截图。
2. 将 `ui-studio-fishbone-1.3.0.tgz` 放到消费项目，运行 `npm install ./ui-studio-fishbone-1.3.0.tgz`。没有安装包时，在本仓库根目录用 `npm run pack:lib` 从 [成品目录](../dist/fishbone) 打包。安装包输出在 `dist/` 下。
3. 需要交互式设置区时，可用「复制带面板示例」和「复制面板源码」获取两份 Vue 代码，也可复制 [样式面板](../.agents/skills/frontend-library-studio/assets/FishboneStylePanel.vue) 和 [Vue 宿主](../.agents/skills/frontend-library-studio/assets/FishboneExample.vue)。宿主用 `v-model:preset`、`v-model:theme` 接收设置，持久化时保存 `{ preset, theme }`。面板不依赖工作台样式。只展示时不必引入面板。

| 入口                                 | 作用                                                             |
| ------------------------------------ | ---------------------------------------------------------------- |
| `npm run build:lib`                  | 从 `packages/fishbone` 生成 `dist/fishbone`，保留 Vue 为外部依赖 |
| `npm run dev` / `npm run build:demo` | 使用成品库开发或构建工作台，页面产物位于 `demo/web/dist/`        |
| `npm run build:skill`                | 将 Vue 全局版、当前库和编译后的示例内联到 skill 的 `index.html`  |
| `npm run build`                      | 先构建库，再生成工作台和离线示例                                 |

已在工作台选用黑白鱼骨，并在离线页来回切换 `print` 与 `ink`。离线页复制 `ink` 样式得到 `{"preset":"ink","theme":{}}`，无需再逐项设置外观。根目录下的库成品和单文件示例均不包含预览的平移缩放状态。

修改库源码后先刷新成品；不要直接编辑生成的 JS、声明或单 HTML。`npm run check` 已通过类型检查、既有单元检查、三种入口构建和 ESM / CommonJS / Vue SSR 验证。完整示例和边界见 [接入 skill](../.agents/skills/frontend-library-studio/SKILL.md)。
