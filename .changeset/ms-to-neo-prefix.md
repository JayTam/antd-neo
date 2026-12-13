---
'antd-neo': major
---

将组件前缀从 `Ms` 统一为 `Neo`（破坏性变更）：

- 移除全部 `Ms*` 兼容导出（如 `MsTable`、`MsForm`、`MsTableColumns`）以及 `antdMsTheme` / `AntdMsTheme`，请改用对应的 `Neo*` / `antdNeoTheme` / `AntdNeoTheme`。
- 组件渲染的自定义 CSS 类名前缀由 `ms-` 改为 `neo-`（如 `.ms-table` → `.neo-table`），依赖这些类名的样式覆盖需要同步调整。
- `columns` / `valueType` 等 Schema 契约不变。

迁移步骤见文档「从 Antd-MS 2.x 迁移到 Antd Neo 1.0 Beta」。
