---
'antd-neo': major
---

移除仍绑在旧业务系统上的配置：

- 删除 `resourceApiVersion`。资源标签接口已经不在库内。
- 删除 `sentryInfo` 和 `@sentry/react`。`NeoLayout` 仍用本地错误边界展示原有兜底页。
- `NeoIconFont` 不再内置 DevOps / Demo 图标脚本，只使用 `iconScriptUrl`。
- `resetDepsParmaKeys` 默认改为 `[]`，不再按 `region` / `regionCode` 重置筛选。
