---
'antd-neo': major
---

移除 `NeoIcon` 文档页和页面查询参数会话：

- 删除 `NeoIcon` 文档与组件总览入口。通用图标直接使用 `@ant-design/icons`，自定义 SVG 使用 `NeoSvg`，iconfont 使用 `NeoIconFont`。
- 删除 `usePageSession`。`NeoPage` 在 `pageAutoBack` 下仍返回父级路由，不再读写 `neoPageUrlParams`。
