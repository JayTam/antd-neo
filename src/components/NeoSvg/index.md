---
title: NeoSvg
subtitle: 本地图标
toc: content
order: 1
group:
  title: 通用
demo:
  cols: 2
hideImport: true
---

## 何时使用

- 通用操作使用 [Ant Design 图标](https://ant.design/components/icon-cn/)。
- 自定义 SVG 使用 [Icon 的 component 属性](/components/neo-svg)。
- 批量加载 Iconfont 图标使用 [NeoIconFont](/components/neo-icon-font)。

## 代码演示

<code src="./__demo__/basic.tsx"></code>

## API

| 参数      | 说明                                           | 类型               | 默认值 |
| --------- | ---------------------------------------------- | ------------------ | ------ |
| component | 通常是一个渲染根标签为 `<svg>` 的 `React` 组件 | IconComponentProps | -      |
| rotate    | 图标旋转角度（IE9 无效）                       | number             | -      |
| spin      | 是否有旋转动画                                 | boolean            | false  |
| style     | 设置图标的样式，例如 `fontSize` 和 `color`     | CSSProperties      | -      |
