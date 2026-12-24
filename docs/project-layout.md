# 工程拆分实施记录

## 实施方案

1. 保留 `.agents/skills/` 自动发现路径、`dist/vue-diagrams/` 交付路径和 `docs/`。根目录只额外保留 README、许可证、Git 元数据与 GitHub Actions 必需的配置。
2. 将原工作区、`packages/`、脚本、现有检查和工具配置移到 `library/`。库构建仍输出根目录成品，离线技能仍从成品生成。本地归档跟随工程移动，不删除、不发布。
3. 将 `demo/web/` 提升为 `demo/`，独立维护 npm 清单、锁文件和 TypeScript 配置。只依赖 `file:../dist/vue-diagrams`，不引用库源码。
4. 分别安装和构建两个项目，调整 CI 和使用说明，检查离线技能、库打包和仓库根目录。沿用 GitHub Release 发布方式，不发布到 npm 注册表。

## 1.5.0 工程命令

根目录不再是 npm 工程。`library/` 与 `demo/` 各自维护清单、锁文件和依赖。旧版说明中的根目录命令和 `demo/web/` 路径以本页为准。

| 用途 | 从仓库根目录执行 |
| --- | --- |
| 安装并构建库 | `npm --prefix library ci`，然后 `npm --prefix library run build` |
| 启动工作台 | `npm --prefix demo ci`，然后 `npm --prefix demo run dev` |
| 生成工作台静态页面 | `npm --prefix demo run build`，输出 `demo/dist/` |
| 生成离线示例 | `npm --prefix library run build:skill`，更新技能目录内的 `index.html` |
| 打包库 | `npm --prefix library run pack:lib`，输出 `dist/ui-studio-vue-diagrams-1.5.0.tgz` |

仓库已包含 `dist/vue-diagrams/`，只使用工作台时无需安装库开发依赖。修改库源码后先重建成品，再重新构建工作台或离线示例。单独复制工作台时，保留同级 `dist/vue-diagrams/` 或将本地依赖换成发行包。

旧工作区依赖与历史归档已移至本机 `library/temp/_archive/`，由 Git 和格式化工具忽略，不进入发布包。旧依赖中的工作区链接指向迁移前的路径，请按新锁文件安装，不要复用旧依赖目录。
