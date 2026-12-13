import assert from 'node:assert/strict';
import test from 'node:test';
import { packages, planRelease, registryInfo } from './plan.mjs';

const beta = '1.0.0-beta.1';
const stable = '1.0.0';
const canary = '0.0.0-canary.1234.1';
function manifests(version, renderer = version, range = '^' + renderer) {
  return [
    { name: packages[0].name, version: renderer },
    { name: packages[1].name, version, dependencies: { [packages[0].name]: range } },
  ];
}
function published(version, tags = {}) {
  return { versions: version ? { [version]: {} } : {}, 'dist-tags': tags };
}
const empty = [published(), published()];

test('首次发布按渲染器、主包的顺序执行', () => {
  for (const [channel, version] of [
    ['beta', beta],
    ['latest', stable],
  ]) {
    const plan = planRelease(channel, manifests(version), empty, false);
    assert.deepEqual(
      plan.map((pkg) => pkg.name),
      ['@antd-neo/schema-render', 'antd-neo'],
    );
    assert(plan.every((pkg) => !pkg.exists));
  }
});

test('部分成功后可以重试，重复发布跳过已有版本', () => {
  for (const done of [1, 2]) {
    const registry = packages.map((_, i) => published(i < done ? beta : undefined));
    const plan = planRelease('beta', manifests(beta), registry, false);
    assert.equal(plan.filter((pkg) => !pkg.exists).length, 2 - done);
  }
});

test('阻止误发、标签回退和未消费的 changeset', () => {
  for (const version of [beta, canary, '1.0.0-latest.1']) {
    assert.throws(() => planRelease('latest', manifests(version), empty), /不匹配/);
  }
  assert.throws(() => planRelease('latest', manifests(stable, beta), empty), /不匹配/);
  assert.throws(() => planRelease('beta', manifests(stable), empty), /不匹配/);
  assert.throws(() => planRelease('beta', manifests(beta), empty, true), /changeset/);
  const registry = [published('1.1.0', { latest: '1.1.0' }), published()];
  assert.throws(() => planRelease('latest', manifests(stable), registry), /回退/);
});

test('拒绝转正后仍依赖旧 beta 的安装包', () => {
  assert.throws(
    () => planRelease('latest', manifests(stable, stable, '^' + beta), empty),
    /不一致/,
  );
});

test('独立版本允许 beta 依赖已发布的稳定渲染器', () => {
  const registry = [published(stable), published()];
  const plan = planRelease('beta', manifests('1.1.0-beta.0', stable), registry);
  assert.deepEqual(
    plan.map((pkg) => pkg.exists),
    [true, false],
  );
});

test('canary 可预览待处理变更且必须精确引用同一批次', () => {
  assert.equal(planRelease('canary', manifests(canary, canary, canary), empty, true).length, 2);
  assert.throws(() => planRelease('canary', manifests(canary), empty), /锁定/);
  assert.throws(
    () => planRelease('canary', manifests(canary, canary, 'workspace:*'), empty),
    /依赖无效/,
  );
});

test('仅接受 npm 明确返回的包不存在响应，其他查询失败终止流程', async () => {
  const query = (status, error) =>
    registryInfo('antd-neo', async () => Response.json({ error }, { status }));
  assert.deepEqual(await query(404, 'Not found'), published());
  await assert.rejects(query(404, 'unknown'), /无法核实/);
  await assert.rejects(query(503, 'busy'), /无法核实/);
});
