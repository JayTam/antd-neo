# ADR-0012 组件前缀从 Ms 统一到 Neo

- 状态为提案，随重命名 PR 合并生效
- 日期为 2026-12-13
- 收紧 #20 中「`Neo*` 主导出 + `Ms*` 兼容别名并存」的过渡方案

## 背景

组件库已更名为 Antd Neo（主包 `antd-neo`），#20 增加了 `Neo*` 导出，但源码目录、内部标识符、文档路由和渲染出的 CSS 类名仍然使用 `Ms` / `ms-` 前缀，`Ms*` 兼容别名也继续对外暴露。这样一来，同一个组件有两套名字，文档、示例和类名的品牌也不一致。主包当前处于 `1.0.0-beta`，破坏性变更的成本最低。

## 决策

- 源码目录、文件名、组件、类型、hooks、上下文等内部标识符统一由 `Ms*` / `ms*` 改为 `Neo*` / `neo*`。
- 移除全部 `Ms*` 与 `antdMsTheme` / `AntdMsTheme` 兼容导出，只保留 `Neo*`。
- 组件渲染出的自定义 CSS 类名前缀由 `ms-` 改为 `neo-`，文档路由（如 `/components/neo-table`）随目录名变化。
- 仓库内部路径别名 `@jaytam/antd-ms` 删除，统一使用 `antd-neo`。
- Schema 契约（`columns` / `valueType` 取值）不带前缀，保持不变。
- 本地持久化库名 `localforage` 的 `DB_NAME = 'ms'` 保持不变，避免用户已保存的列设置丢失。
- CHANGELOG、既有 ADR、research 文档与 antd 6 迁移文档记录的是历史事实，不做改写。

## 影响

这是破坏性变更：业务方需要把 `Ms*` 导入替换为 `Neo*`，并把对 `.ms-*` 类名的样式覆盖替换为 `.neo-*`。迁移步骤和批量替换脚本见[迁移指南](../../src/docs/guide/migration.md)。目录重命名单独成一个提交，并已加入 `.git-blame-ignore-revs`。
