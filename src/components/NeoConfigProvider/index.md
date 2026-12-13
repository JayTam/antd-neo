---
title: NeoConfigProvider
subtitle: 全局配置
description: 为组件提供统一的全局化配置。
toc: content
order: 100
group:
  title: 通用
---

## 何时使用

NeoConfigProvider 使用 React 的 context 特性，只需在应用外围包裹一次即可全局生效。

```tsx | pure
import { NeoConfigProvider } from 'antd-neo';
import React from 'react';

// ...
const Demo: React.FC = () => (
  <NeoConfigProvider>
    <App />
  </NeoConfigProvider>
);

export default Demo;
```

## 代码演示

<code src="./__demo__/sentry.tsx"></code>

<code src="./__demo__/iconfont.tsx"></code>

## API

| 参数 | 说明 | 类型 | 默认值 | 版本号 |
| --- | --- | --- | --- | --- |
| storeNameSpace | 持久化命名空间，有些组件有持久化功能，期望基于用户隔离，这里将 userId 作为命名空间可解决该问题 | `string` | - |
| iconScriptUrl | 额外的 icon 资源 | `string \| string[]` | - |
| locale | 国际化文案 | `LocaleType` | 中文包资源 | 2.24.0 |
| sentryInfo | sentry 相关配置 | `SentryInterface` | - |
| resourceApiVersion | 资源接口版本号（历史业务字段配置；resourceTags / presetResourceTags 已移除） | `v1 \| v2` | v1 |
| pageAutoBack | 是否开启 NeoPage 返回按钮自动返回功能 | `boolean` | - | 2.21.12 |
| prefixCls | 透传 antd `ConfigProvider` 的组件类名前缀 | `string` | `ant` | 升级 Phase A |
| theme | antd v5+ Design Token（`ConfigProvider.theme`）；未传时默认 `antdNeoTheme`。antd4 下仅存入 context，不注入 | `AntdNeoTheme \| object` | `antdNeoTheme` | 升级 Phase A |
| withApp | antd≥5 时是否用 `App` 包裹（静态 message/modal 走上下文）；antd4 忽略 | `boolean` | `true` | 升级 Phase A |

### SentryInterface

| 参数 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| dsns | 业务系统传入方式 | `dsns: { 'online-sentry-dsn': string, 'offline-sentry-dsn': string }` | - |
| devEnable | 在联调环境开启 | `boolean` | false |
| ...sentryInfo | sentry 配置 | <a href="https://docs.sentry.io/platforms/javascript/guides/react/" target="_blank">sentry</a> | - |

## 项目使用

在 layout.tsx 中使用，不要在 app.tsx 中使用，理由如下：

NeoModal/NeoDrawer 是在 NeoConfigProvider 组件中渲染的。umi app.tsx 的 rootContainer 是在 react-router 的上层，所以会导致弹窗中无法使用路由相关功能，将 NeoConfigProvider 注册移动到布局层就可以。

```tsx | pure
// SecurityLayout.tsx
import { NeoConfigProvider, NeoLayout } from 'antd-neo';
import { Outlet } from 'umi';

function SecurityLayout() {
  return (
    <NeoConfigProvider>
      <NeoLayout>
        <Outlet />
      </NeoLayout>
    </NeoConfigProvider>
  );
}

export default SecurityLayout;
```
