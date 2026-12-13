import assert from 'node:assert/strict';
import semver from 'semver';

export const packages = [
  { dir: 'packages/schema-render', name: '@antd-neo/schema-render', file: 'schema-render.tgz' },
  { dir: '.', name: 'antd-neo', file: 'antd-neo.tgz' },
];

export async function registryInfo(name, request = fetch) {
  const url = 'https://registry.npmjs.org/' + name.replace('/', '%2f');
  const response = await request(url, { signal: AbortSignal.timeout(15000) });
  const info = await response.json();
  if (response.status === 404 && info.error === 'Not found')
    return { versions: {}, 'dist-tags': {} };
  assert(
    response.ok && info.name === name && info.versions && info['dist-tags'],
    `无法核实 ${name} 的 npm 状态 (HTTP ${response.status})`,
  );
  return info;
}

export function planRelease(channel, manifests, registry, pending) {
  assert(['beta', 'latest', 'canary'].includes(channel), '未知的发布渠道');
  if (channel !== 'canary')
    assert(!pending, '存在未处理的 changeset，请先运行 version 并合并版本 PR');
  const [renderer, root] = manifests;
  const range = root.dependencies[renderer.name];
  assert(semver.satisfies(renderer.version, range), `主包内的渲染器依赖无效 ${range}`);
  if (channel === 'canary') {
    assert.equal(range, root.version, 'canary 必须锁定本次预览的渲染器');
    assert.equal(renderer.version, root.version);
  } else {
    assert.equal(range, '^' + renderer.version, '安装包的渲染器依赖与工作区版本不一致');
  }

  return packages.map(({ name, file }, i) => {
    const pkg = manifests[i];
    assert.equal(pkg.name, name);
    const { version } = pkg;
    assert(semver.valid(version) === version && !pkg.private, `无法发布 ${name}@${version}`);
    const info = registry[i];
    const exists = Object.hasOwn(info.versions, version);
    const pre = semver.prerelease(version);
    // beta 主包可以继续使用已发布的稳定子包，反向依赖会让 latest 引入预发布版本。
    const allowed = pre
      ? channel !== 'latest' && pre[0] === channel
      : channel === 'latest' || (channel === 'beta' && exists);
    assert(allowed, `${name}@${version} 与渠道 ${channel} 不匹配`);
    const current = info['dist-tags'][channel];
    if (!exists && current)
      assert(semver.gt(version, current), `禁止回退 ${name} 的 ${channel} 标签`);
    return { name, file, version, exists };
  });
}
