# 鱼骨图原生点击（1.5.4）

## 实施方案

1. 1.5.3 在 `pointerup` 直接回调，单独派发 DOM `click` 不会通知宿主。改为在图表容器代理 `click`，统一触发节点回调。
2. 视口捕获指针时，使用按下时记录的节点定位；过滤空白、拖动、取消和多指操作。保留现有缩放、平移和导出行为。
3. 保留 `@node-click` 事件和 `:node-click` 回调属性，复用 `FishboneNodeInfo`，无需调用方迁移。更新发布包及离线示例。

## 接入

```vue
<FishboneDiagram :data="data" @node-click="onNodeClick" />
```

`onNodeClick(info)` 可用 `info.node` 读取业务节点，用 `info.id` 或从根开始的索引数组 `info.path` 定位节点。`info.role` 区分鱼头（`head`）、分类（`category`）和原因（`cause`）；另有 `label`、`depth`、`parent` 和 `category`。

1.5.4 已将回调移至原生 `click`，直接向节点派发可冒泡的 `click` 也可触发。移动超过 5 像素不触发回调。也可改用 `:node-click="onNodeClick"`；两种方式只需绑定一种，否则同一处理函数会执行两次。
