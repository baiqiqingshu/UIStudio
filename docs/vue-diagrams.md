# Vue Diagrams 1.4.0 更名实施方案

1. 将库源码和交付目录分别迁至 `library/packages/vue-diagrams/`、`dist/vue-diagrams/`，同步工作区、打包入口和 Git 跟踪规则。
2. 包名改为 `@ui-studio/vue-diagrams`，浏览器全局对象改为 `UIStudioVueDiagrams`。不提供旧名别名，保留鱼骨图、流程图各自的组件、方法和数据格式。
3. 同步 Demo、技能、离线示例、现有检查及使用文档，重新构建库和安装包，核对导入路径。

## 从 1.3.x 升级

用发布附件 `ui-studio-vue-diagrams-1.4.0.tgz` 安装新包，将原来指向 `@ui-studio/fishbone` 的导入切换到新包，确认没有旧引用后移除旧依赖。

```ts
import { FishboneDiagram, FlowchartDiagram } from '@ui-studio/vue-diagrams'
```

流程图 Schema 的导入路径为 `@ui-studio/vue-diagrams/schema`。不使用构建工具时，在 Vue 之后加载 `dist/vue-diagrams/vue-diagrams.global.js`，从 `UIStudioVueDiagrams` 读取组件。
