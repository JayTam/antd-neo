# ADR-0011 手动准备版本和发布 npm 包

- 状态为提案，随工作流合并生效
- 日期为 2026-12-13
- 替代 ADR-0009 中关于自动发布、PR 标签发包和旧包清单的决策，沿用 ADR-0010 的令牌鉴权

## 背景

维护者需要独立决定何时更新版本、何时向 npm 发布。旧工作流将两种操作交给同一个按钮，空的 changeset 队列会直接走发布分支。仓库重新从 beta 起步，首批包已经有预发布版本号，但尚未进入 Changesets 预发布模式。只依靠默认 npm 标签会让预发布版本占用 `latest`。

## 决策

- `version.yml` 只创建版本 PR。保留 Changesets 的独立版本、预发布状态和 CHANGELOG 生成逻辑。版本 PR 合并后也需要单独触发发布。
- `publish.yml` 只接受手动运行，默认演练。beta、latest 和 canary 使用显式 npm 标签。移除 PR 标签发包入口，避免用发布凭据执行 PR 中的代码。
- 复用 CI 的 lint、测试和构建。用 pnpm 将工作区依赖解析到 tarball 中，检查入口、依赖、待处理变更和 npm 版本后执行 dry-run。只有显式选择发布，才能在独立的 `release` 环境将同一次运行的构件按依赖顺序交给 npm CLI，禁用生命周期脚本。
- 只有显式选择的只读鉴权检查和上传步骤注入 `NPM_TOKEN`。使用原生 npm CLI 为以后迁移 Trusted Publishing 留出空间，首次建包和 npm 侧绑定仍需维护者配置。

## 影响

发布时会重新跑 CI。npm 上传和 GitHub Release 无法作为单个事务完成，重复运行跳过已存在的包版本。故障恢复和日常操作见[发布指南](../../.changeset/README.md)。
