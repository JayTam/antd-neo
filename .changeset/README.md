# 手动发版

合并 PR、推送到 `main` 或添加标签都不会发包。两个工作流只接受手动触发，请在 GitHub Actions 的 **Run workflow** 中选择 `main`。

| 目标 | 工作流 | 选项 | 结果 |
| --- | --- | --- | --- |
| 准备版本 | [version](../.github/workflows/version.yml) | `beta` 或 `latest` | 创建或更新版本 PR，不访问 npm 发布凭据 |
| 预检现有版本 | [publish](../.github/workflows/publish.yml) | `dry-run`（默认）和目标渠道 | 列出版本、生成安装包并模拟发布 |
| 只读检查 | [publish](../.github/workflows/publish.yml) | `check-access`（忽略渠道） | 在 release 环境验证 npm 身份、组织成员资格和可见包权限 |
| 确认发布 | [publish](../.github/workflows/publish.yml) | `publish` 和目标渠道 | 重新验证当前提交，发布本次验证的安装包 |

## 首次发 beta

`@antd-neo/schema-render` 和 `antd-neo` 已设为 `1.0.0-beta.1`。没有待处理的 changeset 时，直接在 **publish** 选择 `dry-run` 和 `beta`。查看运行摘要中的提交、包名、版本及跳过项。安装包和 `plan.json` 保存在 `npm-packages` 构件中，保留 7 天。

确定版本和代码后，在同一个提交上重新运行 **publish**，选择 `publish` 和 `beta`。若两次之间 `main` 有变化，请先重新演练。发布期间若 `main` 在核对前已更新，任务会停止。

```bash
pnpm add antd-neo@beta
```

## 后续版本

1. 功能或修复 PR 中运行 `pnpm changeset`，选择受影响的包、语义化版本级别并填写用户可读的变更说明。随 PR 提交生成的 Markdown 文件。
2. 合并业务 PR 后，维护者按需运行 **version**。选择 `beta` 继续预发布，选择 `latest` 将 beta 转正或准备下一个稳定版。两种选择共用 `changeset-release/main` 分支，重新运行会更新同一份 PR。
3. 核对版本 PR 的版本号、CHANGELOG、依赖和锁文件，合并后按上面的步骤演练和发布。无待处理变更时不会重复递增 beta。Changesets 在预发布期保留已消费的文件，由 `.changeset/pre.json` 跟踪，转正时清理。
4. `latest` 只接受稳定版。两个包独立版本，先发渲染器，再发主包。已发布的相同版本会跳过。beta 和稳定版按 `包名@版本号` 创建 GitHub Release。

## 临时预览

使用 **publish** 的 `canary` 渠道预览 `main`（可以有未处理的 changeset）。每次运行生成 `0.0.0-canary.<run_id>.<attempt>`，主包精确绑定本次渲染器。演练与实际发布的运行编号不同。只更新 npm 的 `canary` 标签，不改仓库版本、CHANGELOG 或 Git 标签。PR 的文档预览继续用 Vercel。

## 配置与恢复

- 在仓库 **Settings → Actions → General** 允许 GitHub Actions 创建 PR。版本工作流使用内置 `GITHUB_TOKEN`。若自动创建的 PR 没有触发检查，合并前请人工核对。实际发布会重新执行 lint、测试和构建。
- 在 **Settings → Environments → release** 配置 `NPM_TOKEN`，需要公开发布两个包的权限，包含 `@antd-neo` 组织下的包。建议将环境限制到 `main` 并按需加审核人。演练无需此密钥。手动运行 `check-access` 可在摘要里查看权限检查结果。首次建包前可能没有权限记录，只读查询无法证明令牌能创建新包或通过双因素验证。
- 若部分包上传成功，先核对 npm 版本和标签，再完整重跑 **publish**，让工作流重新查询已发布版本。不要只重跑失败的上传任务。若 npm 已成功而 GitHub Release 未创建，请按原提交和版本单独补建 Release。
- 本地可运行 `pnpm test:release`。验证 beta 安装包可执行 `pnpm build` 后运行 `node scripts/release/pack.mjs beta "$(mktemp -d)"`，该脚本只做 npm 只读查询和 dry-run。

设计背景见 [ADR-0011](../docs/adr/0011-manual-release.md)。
