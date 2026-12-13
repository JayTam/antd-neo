# Changesets

本仓库用 [Changesets](https://github.com/changesets/changesets) 管理版本与 CHANGELOG。详见 `docs/adr/0008-release-execution-chain.md` 与 `docs/adr/0009-github-ci-cd-release.md`。

## 添加一个 changeset

任意 PR 里执行（本地）：

```bash
pnpm changeset
```

按交互提示选择：

- 影响哪些包（空格多选）
- bump 级别（major / minor / patch）
- 给使用者看的 changelog 说明文字

会在 `.changeset/` 下生成一个随机名 markdown 文件，随该 PR 一起提交。

## 发布

正式发版由维护者在 GitHub Actions 中选择 `publish` 工作流，在 `main` 分支手动触发。合并到 `main` 不会自动发布。

1. 有待处理的 changeset 时，工作流创建或更新「Version Packages」PR。核对版本号与 CHANGELOG 后合并。
2. 确认准备发布时，再次手动触发工作流。没有待处理的 changeset 时，工作流会直接运行 `pnpm changeset publish`，发布 npm 上尚不存在的版本。首次发布已有版本号的包时也适用。

## beta / 预览发布

给 PR 添加 `snapshot` 标签会触发同一个 `publish` 工作流的 `canary` 任务。该任务使用 npm 的 `canary` 标签。

## 版本治理

2 个包（`antd-neo`、`@antd-neo/schema-render`）均为**独立版本**，未配 `fixed`/`linked` group。内部依赖（如有）按 `updateInternalDependencies: patch` 跟随 patch bump。`@jaytam/ms-flow` / `@jaytam/ms-gantt` 已在 Phase A0 从 workspace 移除。
