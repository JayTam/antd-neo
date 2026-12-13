---
title: 从 2.x 迁移到 1.0 Beta
order: 3
toc: content
group:
  title: 开始使用
  order: 1
---

# 从 Antd-MS 2.x 迁移到 Antd Neo 1.0 Beta

全新 **Antd Neo** 从 `1.0.0-beta.1` 起步（暂未发布 1.0 正式版），正式启用独立开源品牌 **Antd Neo**（主包 `antd-neo`，子包组织 `@antd-neo/*`），并完成底层架构向 **Ant Design 6** 与 **React 18+** 的全面升级，移除 Less 编译期主题定制依赖，转向原生 CSS-in-JS Design Token 体系。

## 升级前检查清单

| 依赖项                | 旧版 2.x（`@jaytam/antd-ms`） | 新版 1.0 Beta（`antd-neo`） |
| --------------------- | ----------------------------- | --------------------------- |
| `react` / `react-dom` | `>= 16.9.0`                   | `>= 18.0.0`                 |
| `antd`                | `4.x`                         | `^6.0.0`                    |
| `@ant-design/icons`   | `4.x`                         | `^6.0.0`                    |
| `react-router-dom`    | `5.x / 6.x`                   | `^6.30.0`                   |

## 步骤一：切换包名并升级依赖

```bash
pnpm add antd-neo@beta antd@^6.0.0 @ant-design/icons@^6.0.0 react-router-dom@^6.30.0
```

直接使用 Schema 渲染器的项目请改用 `@antd-neo/schema-render@beta`。原独立图标库已移除，请按图标含义改用 `@ant-design/icons`，自定义 SVG 使用其默认导出的 `Icon`。

```diff
- import { MsAddOutlined } from '@jaytam/icons';
- import { SchemaRender } from '@jaytam/schema-render';
+ import { PlusOutlined } from '@ant-design/icons';
+ import { SchemaRender } from '@antd-neo/schema-render';
```

## 步骤二：组件前缀 `Ms*` → `Neo*`（破坏性变更）

Antd Neo 统一使用 **`Neo*`** 前缀，**不再提供 `Ms*` 兼容别名**。所有组件、类型与主题导出均需改名，规则是把前缀 `Ms` 直接替换为 `Neo`：

```diff
- import { MsConfigProvider, MsTable, MsForm, antdMsTheme } from '@jaytam/antd-ms';
- import type { MsTableColumns, MsFormProps } from '@jaytam/antd-ms';
+ import { NeoConfigProvider, NeoTable, NeoForm, antdNeoTheme } from 'antd-neo';
+ import type { NeoTableColumns, NeoFormProps } from 'antd-neo';
```

| 旧名称 | 新名称 |
| --- | --- |
| `MsXxx`（组件，如 `MsTable`、`MsCodeEditor`） | `NeoXxx`（如 `NeoTable`、`NeoCodeEditor`） |
| `MsXxxProps` / `MsXxxColumns` / `MsXxxActionType` 等类型 | `NeoXxxProps` / `NeoXxxColumns` / `NeoXxxActionType` |
| `antdMsTheme` / `AntdMsTheme` | `antdNeoTheme` / `AntdNeoTheme` |
| `MsIpRef` / `MsRulesConfigProps` | `NeoIpRef` / `NeoRulesConfigProps` |

可借助一行命令批量替换业务代码（替换后请人工复核 diff）：

```bash
grep -rlE '\bMs[A-Z]|antdMsTheme|@jaytam/antd-ms' src | xargs perl -pi -e 's/(?<![A-Za-z])Ms(?=[A-Z])/Neo/g; s/antdMsTheme/antdNeoTheme/g; s/AntdMsTheme/AntdNeoTheme/g; s#\@jaytam/antd-ms#antd-neo#g'
```

> `columns` / `valueType` 等 Schema 字段取值（如 `'select'`、`'digit'`）不带前缀，**无需修改**。

### CSS 类名 `ms-*` → `neo-*`

组件渲染出的自定义类名前缀同步由 `ms-` 改为 `neo-`，如果业务中对这些类名做了样式覆盖或 DOM 查询，需要一并替换：

| 旧类名 | 新类名 |
| --- | --- |
| `.ms-table`、`.ms-table-filter`、`.ms-table-content` | `.neo-table`、`.neo-table-filter`、`.neo-table-content` |
| `.ms-form`、`.ms-form-list`、`.ms-query-form` | `.neo-form`、`.neo-form-list`、`.neo-query-form` |
| `.ms-field`、`.ms-title`、`.ms-status`、`.ms-actions` | `.neo-field`、`.neo-title`、`.neo-status`、`.neo-actions` |
| `.ms-page`、`.ms-layout`、`.ms-descriptions` | `.neo-page`、`.neo-layout`、`.neo-descriptions` |
| `.ms-devops-layout` | `.neo-devops-layout` |

规则统一为把开头的 `ms-` 替换为 `neo-`。Ant Design 原生类名（`.ant-*`）不受影响。

## 步骤三：移除旧版 Less 主题注入

在 2.x（Ant Design 4）时代，需要在 `global.less` 中引入 `~antd/dist/antd.less` 并在构建配置里注入 `modifyVars`。迁移到 Antd Neo 1.0 Beta 后，请执行以下清理：

1. **删除**样式文件中的 `@import '~antd/dist/antd.less';`；
2. **删除** `config.ts` / `webpack` 中关于 `modifyVars` 的 `less-loader` 配置；
3. **改用**运行时 `getAntdTheme()` 与 `NeoConfigProvider` 注入 Design Token：

```tsx | pure
// Antd Neo 1.0 Beta 推荐写法（纯运行时，无需 Less 编译）
import { NeoConfigProvider, getAntdTheme } from 'antd-neo';

const theme = getAntdTheme();

export default function Root({ children }: { children: React.ReactNode }) {
  return (
    <NeoConfigProvider
      theme={{
        ...theme,
        token: {
          ...theme.token,
          colorPrimary: '#0066FF',
        },
      }}
    >
      {children}
    </NeoConfigProvider>
  );
}
```

## 步骤四：核对国际化文件导入路径

Antd Neo 规范化了 ESM 产物目录为 `es/`，请将旧的 `/esm/` 路径更新为 `antd-neo/es/locale/*`：

```diff
- import enMs from '@jaytam/antd-ms/esm/locale/en_US';
+ import enNeo from 'antd-neo/es/locale/en_US';
```

## 步骤五：检查静态反馈方法上下文

Ant Design 6 中静态调用 `message.success` / `Modal.confirm` 默认无法感知外层动态主题。`NeoConfigProvider` 默认开启 `withApp={true}`，会自动使用 `App` 组件包裹子树；在业务组件内部推荐配合 `App.useApp()` 使用，以确保暗色模式与自定义主题色生效。

## 常见问题

- **Q：原项目中仍在使用 `MsTable` / `MsForm` 或 `designToken` 怎么办？** `Ms*` 兼容别名已移除，请按 [步骤二](#步骤二组件前缀-ms--neo破坏性变更) 统一替换为 `Neo*`；`designToken` 导出仍保留，新代码优先推荐 Ant Design 6 的 `theme.useToken()`。
- **Q：组件级 API 有破坏性变更吗？** `columns` 与 `valueType` 契约保持高度向后兼容；Ant Design 原生透传属性（如 `Modal` 的 `visible` → `open`、`Dropdown` 的 `overlay` → `menu`）请遵循 Ant Design 5/6 升级规范调整。
