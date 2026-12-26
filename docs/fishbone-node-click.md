# 鱼骨图节点点击实施方案（1.5.3）

1. 在布局与绘制层为鱼头、原因分类和原因节点（含标签、分类色块、原因卡片、骨刺与连接线）输出 `data-node-path` / `data-node-role` 标记。路径使用从根节点开始的索引数组（根 `[]`、分类 `[i]`、原因 `[i, j, ...]`），以点号连接写入属性。
2. `FishboneDiagram` 新增 `node-click` 事件与 `nodeClick` 回调 prop，回调参数为 `FishboneNodeInfo`：`{ node, id?, label, path, role, depth, parent, category }`。节点点击基于指针按下与抬起完成，位移超过 5 像素视为拖动平移，不触发点击；节点悬停显示手型光标。
3. 导出仍使用纯 SVG，不写入交互样式；`data-node-*` 属性随 SVG 保留，可用于外部定位或测试。
4. Demo 工作台接入 `@node-click`，在底部状态栏和提示条显示最近点击的节点。同步 README、库 README 与技能接入说明。
